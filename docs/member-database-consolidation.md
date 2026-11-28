# ONE SOR7ED MEMBER DATABASE

Owner decision, 28 November 2026: the website, button, extension and mobile app
must use one member database and one account. Notion is the CRM projection,
not another authentication system or source of member identity.

## Current state — not a completed migration

- The button/account API uses its own Postgres database through `DATABASE_URL`.
  It owns member IDs, WhatsApp connection state, partner memberships and saves.
- Planet Sorted still has a legacy Supabase Auth/profile database. Public pages
  redirect people to the button for membership, but the old signup API remains.
- The existing Notion reconciliation reads only the legacy Supabase accounts.
  It does not cover current button signups. A successful legacy sync is not
  evidence that a new button member appeared in Notion.
- Live Supabase audit: 25 legacy Auth records, 5 profiles, 21 saved items,
  0 tool runs and 0 assessment-history records. These are separate counts,
  not 25 verified/current members. The latest CRM run updated 7 contacts,
  skipped 18 removed/unavailable Notion pages and had 0 failures.
- Source button membership/save counts remain unverified: the connected Vercel
  tools did not provide a usable source database connection. No member data,
  production database settings, authentication or CRM pages have been migrated.

## Target

Use the existing SOR7ED Supabase project `wyxvbzbqbznqjftbgcxc` as the single
Postgres host. Keep the current button API as the only account authority and
preserve its existing login, member IDs and WhatsApp delivery/session rules.
Changing the database host does not require replacing button login with a new
Supabase Auth login or asking every customer to create another account.

Keep the canonical member/library tables in a dedicated, non-exposed schema
on that database. Existing `public.users` and `public.saved_items` have different
shapes from the button tables: pointing `DATABASE_URL` at Supabase and running
the current public-schema migrations would collide with existing data.
The schema move must cover Drizzle declarations, raw SQL, foreign keys,
triggers/functions, migration history, privileges and every API/worker reader.
Do not rely on session-level search_path with transaction pooling.

Planet Sorted remains public content/tools. Member operations go through the
central button/account API. Retire legacy signup writers after an account
recovery/migration path is tested. Keep legacy records read-only until mapped
and recovered; do not delete Supabase Auth records to force a cutover.

## Migration sequence

1. Obtain private source and target database access and run the read-only
   preflight below. Inventory every source table, function, index, trigger,
   sequence, ownership reference and migration. Confirm a restorable backup of
   both databases and test restore into an isolated database before cutover.
2. Prepare and test the private target schema and least-privilege runtime role.
   Do not expose account tables through anon/authenticated PostgREST. Verify
   ownership checks and RLS/privileges; API secrets stay server-side.
3. Copy the full button dataset preserving UUIDs, short IDs, saved destinations,
   consent/STOP states, connection timestamps, delivery action identities,
   partner limits, receipts and historical rows. Never replay sends or welcome
   messages. Do not copy Meta or Planet Sorted secrets between repositories.
4. Review legacy identity mappings using independently verified email/phone
   only. A name or unverified contact detail is not proof. Conflicting owners,
   duplicate legacy identities and UUID collisions need explicit resolution.
   Preserve legacy-to-canonical mapping, oldest signup dates and all referenced
   saved-item owners. Opt-out wins; do not inherit verification from guesses.
5. Reconcile Notion against canonical members, preserving manually edited CRM
   fields and existing page identities. Transfer tombstones so deleted contacts
   are not recreated. Show separate synced/skipped/failed counts and timestamp.
   Use the existing Notion integration through an authenticated server path;
   do not place its credentials in mobile/extension/browser code.
6. Pause account/save writers for the final snapshot, finish the delta copy,
   verify row totals and ownership/uniqueness constraints, and switch all
   readers/writers together. Verify sign-in, existing sessions, one save,
   WhatsApp state, STOP, history, deletion and CRM sync end to end.
7. Keep the old database read-only for recovery. Rollback must account for new
   writes made after cutover; simply pointing at an old snapshot would lose them.
   Remove it only after recovery and reconciliation are verified.

## Executable read-only preflight

Install the existing root workspaces. Configure the connections in the secure
execution environment; never paste them into chat, pass them as CLI arguments,
commit an env file or print them in build logs:

- `SOR7ED_SOURCE_DATABASE_URL`: current button Postgres, read-only role preferred.
- `SOR7ED_TARGET_DATABASE_URL`: existing Supabase Postgres, read-only role preferred.

Run `node scripts/member-database-preflight.mjs`. It uses repeatable-read,
read-only transactions with a statement timeout. It prints aggregate counts,
public table collisions and verified identity candidate/review totals only.
There is no apply/write mode. Its identity planner tests run with
`node --test scripts/member-consolidation-policy.test.mjs`.

Use a direct/session connection for migration tools. Supabase's transaction
pooler has session-state and prepared-statement limitations; runtime support
must be checked against the actual Drizzle/pg calls before selecting that pool.
Current reference: https://supabase.com/docs/guides/database/connecting-to-postgres

## Completion criteria

One live member store serves all products; old signup paths cannot create
parallel accounts; all existing IDs/saves/consent states survive; the Notion
job includes new button signups; and a newly created test member is verified
in the account and CRM without importing customer messages or sending test
WhatsApp messages to real customers. Until those checks pass, report the
work as preparation, not as a completed consolidation.
