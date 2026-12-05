import { Client, isNotionClientError, APIErrorCode } from '@notionhq/client'
import type { PageObjectResponse } from '@notionhq/client/build/src/api-endpoints'
import type { CrmContact } from './crmContact'
import { newCrmStatus } from './crmContact'

const DEFAULT_CRM = '35e0d601-4acc-80ff-8761-c320c06835ee'
type WriterOptions = { client?: Client; pageId?: string | null; databaseId?: string; identityProperty?: 'Supabase User ID' | 'Button User ID'; matchEmail?: boolean }

export async function syncUserToCrm(contact: CrmContact, options: WriterOptions = {}): Promise<string | null> {
  const token = process.env.NOTION_CRM_SECRET || process.env.NOTION_SECRET
  if (!options.client && !token) throw new Error('CRM integration is not configured')
  const notion = options.client || new Client({ auth: token, timeoutMs: 15000, logger: () => {} })
  const databaseId = options.databaseId || process.env.NOTION_CRM_DB_ID || DEFAULT_CRM
  const identity = options.identityProperty || 'Supabase User ID'
  let existing: PageObjectResponse | undefined
  if (options.pageId) {
    let page
    try {
      page = await notion.pages.retrieve({ page_id: options.pageId })
    } catch (error) {
      if (!isNotionClientError(error) || error.code !== APIErrorCode.ObjectNotFound) throw error
      // An existing ledger identity must never be recreated when its page was
      // deleted or unshared. First prove the integration can still access CRM;
      // a lost database grant must remain a genuine operational failure.
      await notion.databases.retrieve({ database_id: databaseId })
      return null
    }
    if (!('properties' in page)) throw new Error('CRM record is unavailable')
    // A deliberate Notion deletion is a tombstone, not a request to recreate.
    if (page.archived || (page as PageObjectResponse & { in_trash?: boolean }).in_trash) return null
    existing = page
  } else {
    const byId = await notion.databases.query({ database_id: databaseId, page_size: 2,
      filter: { property: identity, rich_text: { equals: contact.userId } } })
    if (byId.results.length > 1) throw new Error('CRM identity conflict')
    const result = byId.results[0]
    if (result && result.object === 'page' && 'properties' in result) existing = result
    if (!existing && ((contact.email && options.matchEmail !== false) || (contact.whatsappNumber && contact.whatsappVerified))) {
      const or = [
        ...(contact.email && options.matchEmail !== false ? [{ property: 'Email', email: { equals: contact.email } }] : []),
        ...(contact.whatsappNumber && contact.whatsappVerified ? [
          { property: 'WhatsApp', phone_number: { equals: contact.whatsappNumber } },
          { property: 'WhatsApp', phone_number: { equals: contact.whatsappNumber.replace(/^\+/, '') } },
        ] : []),
      ]
      const legacy = await notion.databases.query({ database_id: databaseId, page_size: 2, filter: { or } })
      if (legacy.results.length > 1) throw new Error('CRM identity conflict')
      const match = legacy.results[0]
      if (match && match.object === 'page' && 'properties' in match) {
        const id = match.properties[identity]
        if (id?.type === 'rich_text' && id.rich_text.some(part => part.plain_text && part.plain_text !== contact.userId)) throw new Error('CRM identity conflict')
        existing = match
      }
    }
  }

  const existingIdentity = existing?.properties[identity]
  if (existingIdentity?.type === 'rich_text' && existingIdentity.rich_text.some(part => part.plain_text && part.plain_text !== contact.userId)) throw new Error('CRM identity conflict')
  const status = existing?.properties.Status
  const currentStatus = status?.type === 'select' ? status.select?.name : null
  const properties: Parameters<Client['pages']['create']>[0]['properties'] = {
    [identity]: { rich_text: [{ text: { content: contact.userId } }] },
    'Account Confirmed': { checkbox: contact.confirmed },
    'WhatsApp Verified': { checkbox: contact.whatsappVerified },
    'Last Synced': { date: { start: new Date().toISOString() } },
    'Signed Up': { date: { start: contact.signedUp } },
    ...(contact.firstName || !existing ? { Name: { title: [{ text: { content: contact.firstName || contact.email || contact.whatsappNumber || 'New member' } }] } } : {}),
    ...(contact.email || !existing ? { Email: { email: contact.email } } : {}),
    ...(contact.whatsappNumber ? { WhatsApp: { phone_number: contact.whatsappNumber } } : {}),
  }
  // Preserve manual acquisition source, notes, country and unsubscribe/bounce
  // decisions. Confirmation promotes only our Pending status.
  if (!existing) {
    properties.Source = { select: { name: contact.source } }
    properties.Status = { select: { name: newCrmStatus(contact) } }
  } else if (contact.optedOut || (currentStatus === 'Pending' && contact.confirmed)) {
    properties.Status = { select: { name: contact.optedOut ? 'Unsubscribed' : 'Active' } }
  }
  const page = existing
    ? await notion.pages.update({ page_id: existing.id, properties })
    : await notion.pages.create({ parent: { database_id: databaseId }, properties })
  return page.id
}
