import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire, Module } from 'node:module'
import { fileURLToPath } from 'node:url'
import { renderToStaticMarkup } from 'react-dom/server'
import ts from 'typescript'
import * as pendingSignup from './pendingSignup.ts'
import { buildConnectToken, CONNECT_TOKEN_TTL_SECONDS, verifyConnectToken } from '../crypto/tokens.ts'
import { matchesPendingSignInToken, signInTokenDigest } from '../whatsapp/signInLink.ts'
import { safeNext } from '../safeNext.ts'

const require = createRequire(import.meta.url)
const { NextRequest } = require('next/server')
const site = 'https://planetsorted.com'
const userId = '11111111-1111-4111-8111-111111111111'
const phone = '447700900900'
const details = { firstName: 'Member', email: 'member@example.invalid', countryCode: '44', phone: '7700900900', next: '/tools/brain-dump-sorter' }
const previousSecret = process.env.CONNECT_TOKEN_SECRET
const originalFetch = globalThis.fetch
process.env.CONNECT_TOKEN_SECRET = 'isolated-signup-test-secret'
globalThis.fetch = async () => { throw new Error('Unexpected network request in isolated signup tests') }
test.after(() => {
  if (previousSecret === undefined) delete process.env.CONNECT_TOKEN_SECRET
  else process.env.CONNECT_TOKEN_SECRET = previousSecret
  globalThis.fetch = originalFetch
})

function fixture({ users = [], profiles = [], sendFailure = false, emailFailure = sendFailure, emailThrow = false, createError = null, quota = { allowed: true }, quotaError = false } = {}) {
  const state = { users: structuredClone(users), profiles: structuredClone(profiles), sends: [], creates: [], updates: [], links: [], emails: [], profileWrites: [], syncs: [], sendFailure }
  const admin = {
    auth: { admin: {
      createUser: async attributes => {
        state.creates.push(structuredClone(attributes))
        if (createError) return { data: { user: null }, error: createError }
        if (state.users.some(user => user.email === attributes.email)) return { data: { user: null }, error: { code: 'email_exists', status: 422, message: 'A user with this email address has already been registered' } }
        const user = { id: userId, email: attributes.email, email_confirmed_at: null, confirmed_at: null, last_sign_in_at: null, user_metadata: attributes.user_metadata, app_metadata: attributes.app_metadata }
        state.users.push(structuredClone(user))
        return { data: { user: structuredClone(user) }, error: null }
      },
      getUserById: async id => ({ data: { user: structuredClone(state.users.find(user => user.id === id) ?? null) }, error: null }),
      updateUserById: async (id, attributes) => {
        state.updates.push({ id, attributes: structuredClone(attributes) })
        const user = state.users.find(user => user.id === id)
        Object.assign(user, structuredClone(attributes))
        return { data: { user: structuredClone(user) }, error: null }
      },
      generateLink: async attributes => {
        state.links.push(attributes)
        return { data: { properties: { hashed_token: 'fixture-login-hash' } }, error: null }
      },
    } },
    from: table => {
      assert.equal(table, 'users')
      const filters = []
      let changes
      const matching = () => state.profiles.filter(row => filters.every(([column, value]) => row[column] === value))
      const query = {
        select: () => query,
        eq: (column, value) => { filters.push([column, value]); return query },
        maybeSingle: async () => ({ data: structuredClone(matching()[0] ?? null), error: null }),
        update: values => { changes = values; return query },
        then: (resolve, reject) => {
          const rows = matching()
          if (changes) {
            state.profileWrites.push(structuredClone(changes))
            for (const row of rows) Object.assign(row, structuredClone(changes))
          }
          return Promise.resolve({ data: structuredClone(rows), error: null }).then(resolve, reject)
        },
        insert: async values => {
          state.profileWrites.push(structuredClone(values))
          state.profiles.push(structuredClone(values))
          return { error: null }
        },
      }
      return query
    },
  }
  function load(path) {
    const filename = fileURLToPath(new URL(path, import.meta.url))
    const compiled = ts.transpileModule(readFileSync(filename, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    }).outputText
    const routeModule = new Module(filename)
    routeModule.filename = filename
    routeModule.paths = Module._nodeModulePaths(fileURLToPath(new URL('../../', import.meta.url)))
    routeModule.require = id => {
      if (id === '@/lib/auth/signupRateLimit') return { reserveSignupSend: async () => { if (quotaError) throw new Error('fixture unavailable'); return quota } }
      if (id === '@/lib/supabase/server') return { createServerClient: () => admin }
      if (id === '@/lib/crypto/tokens') return { buildConnectToken, CONNECT_TOKEN_TTL_SECONDS, verifyConnectToken }
      if (id === '@/lib/auth/pendingSignup') return pendingSignup
      if (id === '@/lib/whatsapp/signInLink') return {
        matchesPendingSignInToken, signInTokenDigest,
        sendWhatsAppSignInLink: async (to, token) => {
          state.sends.push({ to, token })
          if (state.sendFailure) throw new Error('fixture provider failure')
        },
      }
      if (id === '@/lib/safeNext') return { safeNext }
      if (id === '@/lib/siteUrl') return { websiteSiteUrl: () => site }
      if (id === '@/lib/notion/syncCrmAccount') return { scheduleCrmSync: id => state.syncs.push(id) }
      if (id === '@supabase/supabase-js') return { createClient: () => ({ auth: { signInWithOtp: async attributes => { state.emails.push(attributes); if(emailThrow)throw new Error('fixture offline'); return { error: emailFailure ? {message:'fixture rejection'} : null } } } }) }
      if (id === 'next/headers') return { headers: async () => new Headers({ host: 'planetsorted.com' }) }
      if (id === 'next/navigation') return { redirect: location => { throw Object.assign(new Error('fixture redirect'), { location }) } }
      return require(id)
    }
    routeModule._compile(compiled, filename)
    return routeModule.exports
  }
  const start = load('../../app/api/auth/start/route.ts').POST
  const confirm = load('../../app/auth/whatsapp-confirm/page.tsx').default
  async function post(body = details, cookie) {
    return start(new NextRequest(`${site}/api/auth/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(cookie ? { Cookie: `${pendingSignup.PENDING_SIGNUP_COOKIE}=${cookie}` } : {}) },
      body: JSON.stringify(body),
    }))
  }
  async function confirmation(token = state.sends.at(-1)?.token) {
    try {
      const content = await confirm({ searchParams: Promise.resolve({ token }) })
      return { html: renderToStaticMarkup(content) }
    } catch (error) {
      if (error.location) return { location: error.location }
      throw error
    }
  }
  return { state, post, confirmation }
}

test('pre-fix pending tokens and mismatched or expired creation markers cannot attach an existing email identity', async () => {
  for (const failure of ['no-marker', 'user-metadata-marker', 'changed-phone', 'expired']) {
    const { token } = buildConnectToken(userId)
    const user = { id: userId, email: details.email, user_metadata: { first_name: 'Original' }, app_metadata: { pending_whatsapp_number: phone, pending_signin_token_digest: signInTokenDigest(token) } }
    const { marker } = pendingSignup.createPendingSignup(phone)
    if (failure === 'user-metadata-marker') user.user_metadata.pending_signup_identity = marker
    if (failure === 'changed-phone') user.app_metadata.pending_signup_identity = { ...marker, phone: '447700900901' }
    if (failure === 'expired') user.app_metadata.pending_signup_identity = { ...marker, expires_at: Date.now() - 1 }
    const { state, confirmation } = fixture({ users: [user] })
    const original = structuredClone(state.users)
    assert.match((await confirmation(token)).html, /Use email sign-in/, failure)
    assert.equal(state.profileWrites.length, 0, failure)
    assert.equal(state.links.length, 0, failure)
    assert.equal(state.updates.length, 0, failure)
    assert.deepEqual(state.users, original, failure)
  }
})

test('Planet Sorted cannot create accounts or dispatch signup messages, including old clients', async () => {
  const { state, post } = fixture()
  for (const payload of [details, { ...details, existingOnly: true }, {}, null]) {
    const response = await post(payload)
    assert.equal(response.status, 410)
    assert.equal((await response.json()).accountUrl, 'https://www.sor7ed.com/account')
  }
  for (const key of ['creates','updates','links','emails','profileWrites','syncs','sends']) assert.equal(state[key].length, 0)
})
