import { randomUUID } from 'node:crypto'
import { Client } from '@notionhq/client'
import { relaySignature } from '../whatsapp/buttonRelayAuth'
import { createServiceClient } from '../supabase/server'
import { syncUserToCrm } from './syncUserToCrm'
import type { CrmContact } from './crmContact'

export async function buttonMemberOperation<T>(operation: object): Promise<T> {
  const secret = process.env.BUTTON_RELAY_SECRET
  if (!secret) throw new Error('Button member connection unavailable')
  const body = JSON.stringify(operation), timestamp = String(Date.now()), id = randomUUID()
  const response = await fetch('https://api.sor7ed.com/api/internal/legacy-members', {
    method: 'POST', body, redirect: 'error', cache: 'no-store',
    headers: { 'content-type': 'application/json', 'x-sor7ed-ts': timestamp, 'x-sor7ed-id': id,
      'x-sor7ed-signature': relaySignature(secret, 'legacy-members', timestamp, id, body) },
    signal: AbortSignal.timeout(90_000),
  })
  if (!response.ok) throw new Error('Button member operation was not accepted')
  return response.json()
}

export async function transferLegacyMembers(apply: boolean) {
  const admin = createServiceClient()
  const { data, error } = await admin.auth.admin.listUsers({ page: 1, perPage: 101 })
  if (error || data.users.length > 100) throw new Error('Legacy account export requires review')
  const [profiles, saved, crm] = await Promise.all([
    admin.from('users').select('user_id,first_name,whatsapp_number,whatsapp_verified,whatsapp_opted_out,last_inbound_at').limit(101),
    admin.from('saved_items').select('id,user_id,url,title,saved_at').limit(1001),
    admin.from('notion_crm_sync').select('user_id,notion_page_id,contact_hash').limit(101),
  ])
  if (profiles.error || saved.error || crm.error || profiles.data.length > 100 || saved.data.length > 1000 || crm.data.length > 100) throw new Error('Legacy export could not finish')
  const members = data.users.map(user => {
    const matches = profiles.data.filter(row => row.user_id === user.id)
    if (matches.length > 1) throw new Error('Legacy profile ownership requires review')
    const profile = matches[0], contact = crm.data.find(row => row.user_id === user.id)
    const rawPhone = profile?.whatsapp_number?.replace(/\D/g, '') || ''
    const phone = /^\d{7,15}$/.test(rawPhone) ? rawPhone : null
    return {
      id: user.id, email: user.email || null, emailVerified: Boolean(user.email_confirmed_at),
      name: String(profile?.first_name || user.user_metadata?.first_name || user.user_metadata?.full_name || '').slice(0,500),
      phone, phoneVerified: Boolean(profile?.whatsapp_verified && phone), optedOut: Boolean(profile?.whatsapp_opted_out),
      lastInboundAt: profile?.last_inbound_at ? new Date(profile.last_inbound_at).toISOString() : null,
      signedUp: new Date(user.created_at).toISOString(), notionPageId: contact?.notion_page_id || null,
      crmRemoved: Boolean(contact?.notion_page_id && contact.contact_hash === null),
    }
  })
  const saves = saved.data.map(row => ({id:row.id,userId:row.user_id,url:row.url,title:row.title || '',savedAt:new Date(row.saved_at || 0).toISOString()}))
  return buttonMemberOperation<Record<string, number | boolean>>({ operation:'import', apply, members, saves })
}

type ButtonCrmRow = {id:string;email:string|null;display_name:string|null;whatsapp_number:string|null;
  whatsapp_verified:boolean;email_verified:boolean;opted_out:boolean;created_at:string;notion_page_id:string|null;removed:boolean|null}

export async function reconcileButtonMembers() {
  const token = process.env.NOTION_CRM_SECRET || process.env.NOTION_SECRET
  if (!token) throw new Error('Notion CRM is unavailable')
  const notion = new Client({auth:token,timeoutMs:15000,logger:()=>{}})
  const databaseId = process.env.NOTION_CRM_DB_ID || '35e0d601-4acc-80ff-8761-c320c06835ee'
  const database = await notion.databases.retrieve({database_id:databaseId})
  if ('properties' in database && !database.properties['Button User ID']) {
    await notion.databases.update({database_id:databaseId,properties:{'Button User ID':{rich_text:{}}}})
  }
  const result = await buttonMemberOperation<{contacts:ButtonCrmRow[];deleted:{id:string;notion_page_id:string|null}[]}>({operation:'crm-list'})
  const counts = {synced:0,archived:0,deleted:0,failed:0}
  const started = Date.now()
  for (const row of result.contacts) {
    if (Date.now()-started > 210000) { counts.failed++; break }
    if (row.removed && !row.notion_page_id) { counts.archived++; continue }
    try {
      const phone = row.whatsapp_number?.replace(/\D/g,'')
      const contact: CrmContact = {userId:row.id,email:row.email,firstName:row.display_name || '',
        whatsappNumber:phone ? '+'+phone : null,whatsappVerified:row.whatsapp_verified,
        signedUp:new Date(row.created_at).toISOString(),confirmed:row.whatsapp_verified || row.email_verified,
        optedOut:row.opted_out,source:row.whatsapp_verified ? 'Phone' : 'Website'}
      const pageId = await syncUserToCrm(contact,{client:notion,databaseId,pageId:row.notion_page_id,
        identityProperty:'Button User ID',matchEmail:row.email_verified})
      await buttonMemberOperation({operation:'crm-ack',id:row.id,pageId,removed:pageId === null,failed:false})
      if (pageId) counts.synced++; else counts.archived++
    } catch {
      counts.failed++
      await buttonMemberOperation({operation:'crm-ack',id:row.id,pageId:null,removed:false,failed:true}).catch(()=>{})
    }
  }
  for (const row of result.deleted) {
    try {
      if (row.notion_page_id) await notion.pages.update({page_id:row.notion_page_id,archived:true})
      await buttonMemberOperation({operation:'crm-ack',id:row.id,pageId:row.notion_page_id,removed:true,failed:false})
      counts.deleted++
    } catch { counts.failed++ }
  }
  return counts
}
