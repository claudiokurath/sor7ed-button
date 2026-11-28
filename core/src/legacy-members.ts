import type { PoolClient, Pool } from 'pg';
import { pool } from './client.js';

export type LegacyMember = {
  id: string; email: string | null; emailVerified: boolean; name: string;
  phone: string | null; phoneVerified: boolean; optedOut: boolean;
  lastInboundAt: string | null; signedUp: string;
  notionPageId: string | null; crmRemoved: boolean;
};
export type LegacySave = { id: string; userId: string | null; url: string; title: string; savedAt: string };
export type CurrentMember = { id: string; email: string | null; email_verified: boolean; whatsapp_number: string | null; whatsapp_verified: boolean };
const normalizedEmail = (value: string | null) => value?.trim().toLowerCase() || null;
const normalizedPhone = (value: string | null) => value?.replace(/\D/g, '') || null;

export const LEGACY_IMPORT_DDL = `
CREATE TABLE IF NOT EXISTS legacy_member_imports (
 source_id uuid PRIMARY KEY, member_id uuid REFERENCES users(id) ON DELETE SET NULL,
 verified_email text, imported_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS legacy_save_imports (
 source_id uuid PRIMARY KEY, saved_item_id uuid REFERENCES saved_items(id) ON DELETE SET NULL,
 unassigned_payload jsonb, imported_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS member_crm_sync (
 member_id uuid PRIMARY KEY, notion_page_id text, removed boolean NOT NULL DEFAULT false,
 synced_at timestamptz, last_error boolean NOT NULL DEFAULT false
);
CREATE OR REPLACE FUNCTION clear_deleted_legacy_contact() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN IF NEW.member_id IS NULL THEN NEW.verified_email := NULL; END IF; RETURN NEW; END $$;
REVOKE ALL ON FUNCTION clear_deleted_legacy_contact() FROM PUBLIC;
DROP TRIGGER IF EXISTS clear_deleted_legacy_contact ON legacy_member_imports;
CREATE TRIGGER clear_deleted_legacy_contact BEFORE UPDATE OF member_id ON legacy_member_imports
FOR EACH ROW EXECUTE FUNCTION clear_deleted_legacy_contact();
`;

/** Select only through independently verified identity. No changes, no guesses. */
export function memberDestination(legacy: LegacyMember, current: CurrentMember[]) {
  const email = normalizedEmail(legacy.email), phone = normalizedPhone(legacy.phone);
  const matching = current.filter(row =>
    (legacy.emailVerified && row.email_verified && email && normalizedEmail(row.email) === email) ||
    (legacy.phoneVerified && row.whatsapp_verified && phone && normalizedPhone(row.whatsapp_number) === phone));
  if (matching.length > 1) throw new Error('Conflicting verified identities');
  const target = matching[0];
  if (current.some(row => row.id === legacy.id && row.id !== target?.id)) throw new Error('Unproven member identity collision');
  if (current.some(row => row.id !== target?.id && (
    (email && normalizedEmail(row.email) === email) ||
    (legacy.phoneVerified && phone && normalizedPhone(row.whatsapp_number) === phone)))) throw new Error('Contact already belongs to another member');
  return target?.id ?? legacy.id;
}

async function existingMembers(client: PoolClient, ledger: boolean): Promise<CurrentMember[]> {
  const proof = ledger ? `EXISTS(SELECT 1 FROM legacy_member_imports l WHERE l.member_id=u.id AND lower(l.verified_email)=lower(u.email))` : 'false';
  const result = await client.query(`SELECT u.id,u.email,u.whatsapp_number,u.whatsapp_verified,
    (u.google_id IS NOT NULL OR ${proof}) AS email_verified FROM users u`);
  return result.rows;
}

export async function importLegacyMembers(members: LegacyMember[], saves: LegacySave[], apply: boolean, connectionPool: Pool = pool) {
  const client = await connectionPool.connect();
  try {
    await client.query(apply ? 'BEGIN' : 'BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY');
    await client.query("SET LOCAL statement_timeout = '30s'");
    if (apply) {
      await client.query("SELECT pg_advisory_xact_lock(hashtext('sor7ed-legacy-members-v1'))");
      await client.query(LEGACY_IMPORT_DDL);
      // Keep a concurrent signup from claiming a contact between check/insert.
      await client.query('LOCK TABLE users IN SHARE ROW EXCLUSIVE MODE');
    }
    const { rows: [schema] } = await client.query("SELECT to_regclass('public.legacy_member_imports') IS NOT NULL AS ready");
    const current = await existingMembers(client, schema.ready);
    const links = schema.ready ? (await client.query('SELECT source_id,member_id FROM legacy_member_imports')).rows : [];
    const destinations = new Map<string, string | null>();
    let created = 0, linked = 0, alreadyImported = 0, deleted = 0;
    for (const member of members) {
      const prior = links.find(row => row.source_id === member.id);
      if (prior) {
        destinations.set(member.id, prior.member_id);
        if (prior.member_id) alreadyImported++; else deleted++;
        continue;
      }
      const id = memberDestination(member, current);
      if ([...destinations.values()].includes(id)) throw new Error('Multiple legacy identities require review');
      const old = current.find(row => row.id === id);
      if (old) linked++; else created++;
      destinations.set(member.id, id);
      const email = normalizedEmail(member.email);
      const phone = member.phoneVerified ? normalizedPhone(member.phone) : null;
      if (apply) {
        if (!old) {
          await client.query(`INSERT INTO users(id,email,display_name,whatsapp_number,whatsapp_verified,
            whatsapp_opted_out_at,last_inbound_message_at,created_at) VALUES($1,$2,$3,$4,$5,$6,$7,$8)`,
          [id,email,member.name || null,phone,Boolean(phone),member.optedOut ? new Date() : null,
            phone ? member.lastInboundAt : null,member.signedUp]);
        } else {
          const samePhone = Boolean(phone && (!old.whatsapp_number || normalizedPhone(old.whatsapp_number) === phone));
          await client.query(`UPDATE users SET display_name=COALESCE(NULLIF(display_name,''),$2),
            whatsapp_opted_out_at=COALESCE(whatsapp_opted_out_at,$3),
            last_inbound_message_at=CASE WHEN $4 THEN GREATEST(last_inbound_message_at,$5::timestamptz) ELSE last_inbound_message_at END,
            email=COALESCE(email,$6),whatsapp_verified=CASE WHEN whatsapp_number IS NULL AND $7::text IS NOT NULL THEN true ELSE whatsapp_verified END,
            whatsapp_number=COALESCE(whatsapp_number,$7) WHERE id=$1`,
          [id,member.name || null,member.optedOut ? new Date() : null,samePhone,member.lastInboundAt,email,phone]);
        }
        await client.query('INSERT INTO legacy_member_imports(source_id,member_id,verified_email) VALUES($1,$2,$3)',
          [member.id,id,member.emailVerified ? email : null]);
        await client.query(`INSERT INTO member_crm_sync(member_id,notion_page_id,removed) VALUES($1,$2,$3)
          ON CONFLICT(member_id) DO UPDATE SET notion_page_id=COALESCE(member_crm_sync.notion_page_id,excluded.notion_page_id),
          removed=member_crm_sync.removed OR excluded.removed`,[id,member.notionPageId,member.crmRemoved]);
      }
      if (!old) current.push({id,email,email_verified:member.emailVerified,whatsapp_number:phone,whatsapp_verified:Boolean(phone)});
    }
    let importedSaves=0, archivedSaves=0, existingSaves=0;
    for (const save of saves) {
      if (schema.ready && (await client.query('SELECT 1 FROM legacy_save_imports WHERE source_id=$1',[save.id])).rowCount) { existingSaves++; continue; }
      const owner = save.userId ? destinations.get(save.userId) : null;
      let url: URL | null = null;
      try { const value=new URL(save.url); if (['http:','https:'].includes(value.protocol) && !value.username && !value.password) url=value; } catch { /* Archive unsafe/ownerless legacy content without opening it. */ }
      if (!owner || !url) {
        archivedSaves++;
        if (apply) await client.query('INSERT INTO legacy_save_imports(source_id,unassigned_payload) VALUES($1,$2)',[save.id,JSON.stringify(save)]);
        continue;
      }
      importedSaves++;
      if (apply) {
        const inserted=await client.query(`INSERT INTO saved_items(user_id,url,title,source,source_host,idempotency_key,delivery_status,delivery_reason,created_at)
          VALUES($1,$2,$3,'extension',$4,$5,'unknown','legacy_import_no_send',$6) RETURNING id`,
          [owner,save.url,save.title.slice(0,500) || url.hostname,url.hostname,'legacy_'+save.id,save.savedAt]);
        await client.query('INSERT INTO legacy_save_imports(source_id,saved_item_id) VALUES($1,$2)',[save.id,inserted.rows[0].id]);
      }
    }
    if (apply) await client.query('COMMIT'); else await client.query('ROLLBACK');
    return { applied:apply, members:members.length, created, linked, alreadyImported, deleted,
      saves:saves.length, importedSaves, archivedSaves, existingSaves, messagesSent:0 };
  } catch (error) { await client.query('ROLLBACK'); throw error; }
  finally { client.release(); }
}

export async function listMemberCrmContacts() {
  const { rows: [state] } = await pool.query("SELECT to_regclass('public.member_crm_sync') IS NOT NULL AS ready");
  if (!state.ready) throw new Error('Member import has not been initialized');
  const result=await pool.query(`SELECT u.id,u.email,u.display_name,u.whatsapp_number,u.whatsapp_verified,u.created_at,
    u.whatsapp_opted_out_at IS NOT NULL AS opted_out,
    (u.google_id IS NOT NULL OR EXISTS(SELECT 1 FROM legacy_member_imports l WHERE l.member_id=u.id AND lower(l.verified_email)=lower(u.email))) AS email_verified,
    c.notion_page_id,c.removed FROM users u LEFT JOIN member_crm_sync c ON c.member_id=u.id ORDER BY u.created_at,u.id LIMIT 501`);
  if (result.rows.length > 500) throw new Error('CRM requires pagination before syncing this member count');
  const deleted=await pool.query('SELECT c.member_id AS id,c.notion_page_id FROM member_crm_sync c LEFT JOIN users u ON u.id=c.member_id WHERE u.id IS NULL AND NOT c.removed');
  return {contacts:result.rows,deleted:deleted.rows};
}

export async function acknowledgeMemberCrm(id: string, pageId: string | null, removed: boolean, failed: boolean) {
  if (failed) {
    await pool.query(`INSERT INTO member_crm_sync(member_id,last_error) VALUES($1,true)
      ON CONFLICT(member_id) DO UPDATE SET last_error=true`,[id]);
  } else {
    await pool.query(`INSERT INTO member_crm_sync(member_id,notion_page_id,removed,synced_at,last_error) VALUES($1,$2,$3,now(),false)
      ON CONFLICT(member_id) DO UPDATE SET notion_page_id=COALESCE(excluded.notion_page_id,member_crm_sync.notion_page_id),
      removed=excluded.removed,synced_at=now(),last_error=false`,[id,pageId,removed]);
  }
}
