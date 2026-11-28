import { createRequire } from 'node:module';
import { planMemberConsolidation } from './member-consolidation-policy.mjs';

// Resolve the existing core dependency; no new database driver is installed.
const require = createRequire(new URL('../core/package.json', import.meta.url));
const { Client } = require('pg');

async function readSnapshot(connectionString, read) {
  const client = new Client({ connectionString, connectionTimeoutMillis: 15000 });
  try {
    await client.connect();
    await client.query('BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ READ ONLY');
    await client.query("SET LOCAL statement_timeout = '30s'");
    return await read(client);
  } finally {
    await client.query('ROLLBACK').catch(() => {});
    await client.end().catch(() => {});
  }
}

try {
  const source = process.env.SOR7ED_SOURCE_DATABASE_URL;
  const target = process.env.SOR7ED_TARGET_DATABASE_URL;
  if (!source || !target) throw new Error('missing_connection');
  const [button, legacy] = await Promise.all([
    readSnapshot(source, async db => {
      const members = await db.query(`SELECT id, email, google_id IS NOT NULL AS "emailVerified",
        whatsapp_number AS phone, whatsapp_verified AS "phoneVerified",
        whatsapp_opted_out_at IS NOT NULL AS "optedOut" FROM public.users`);
      const counts = await db.query(`SELECT (SELECT count(*)::int FROM public.users) AS members,
        (SELECT count(*)::int FROM public.saved_items) AS saved_items,
        (SELECT count(*)::int FROM public.collections) AS collections`);
      return { members: members.rows, counts: counts.rows[0] };
    }),
    readSnapshot(target, async db => {
      const members = await db.query(`SELECT a.id,
        CASE WHEN a.email LIKE '%@users.planetsorted.com' THEN NULL ELSE a.email END AS email,
        a.email_confirmed_at IS NOT NULL AND a.email NOT LIKE '%@users.planetsorted.com' AS "emailVerified",
        p.whatsapp_number AS phone, p.whatsapp_verified AS "phoneVerified",
        p.whatsapp_opted_out AS "optedOut"
        FROM auth.users a LEFT JOIN public.users p ON p.user_id = a.id`);
      const counts = await db.query(`SELECT (SELECT count(*)::int FROM auth.users) AS legacy_accounts,
        (SELECT count(*)::int FROM public.users) AS legacy_profiles,
        (SELECT count(*)::int FROM public.saved_items) AS saved_items`);
      const collisions = await db.query(`SELECT table_name FROM information_schema.tables
        WHERE table_schema = 'public' AND table_name IN ('users','saved_items','collections','partners') ORDER BY table_name`);
      return { members: members.rows, counts: counts.rows[0], collisions: collisions.rows.map(row => row.table_name) };
    }),
  ]);
  const plan = planMemberConsolidation(button.members, legacy.members);
  // Print aggregates only. No names, addresses, phone numbers, UUIDs, URLs,
  // session proofs or connection strings enter the report or CI logs.
  console.log(JSON.stringify({
    mode: 'read_only', source: button.counts, target: legacy.counts,
    public_table_collisions: legacy.collisions,
    verified_link_candidates: plan.filter(row => row.decision === 'link_candidate').length,
    requires_identity_review: plan.filter(row => row.decision === 'review').length,
    production_data_changed: false,
  }, null, 2));
} catch {
  console.error('Member database preflight could not finish. Check both secure database connections and schema access. No migration was performed.');
  process.exitCode = 1;
}
