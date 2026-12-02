# SOR7ED MEMBERS — EXISTING BUTTON DATABASE

Final owner direction, 28 November 2026: keep Planet Sorted and the button as
separate projects. Planet Sorted has no signup. A SOR7ED account includes the
button, extension, saved library and app. Retain the button database as the
single active member store; transfer legacy website members into it. Notion is
the CRM projection. This supersedes the earlier proposal to move the button
Postgres host into Supabase.

## Transfer

The existing Planet Sorted server has Supabase access and an authenticated
connection to the button API. Use that existing connection; no database password,
Meta secret or Notion token is copied between repositories or exposed to clients.

The `migrate-members.yml` workflow in planetsorted is manually invoked on main.
Its short-lived GitHub identity is bound to the exact workflow, branch, repository
and migration audience. The server then sends a purpose-bound HMAC request to
`POST /api/internal/legacy-members`. Browser cookies and partner keys cannot use
this private member channel. Responses and logs contain only aggregate counts.

Run mode `audit` first. It reads the target in a read-only transaction and makes
no schema changes. Mode `import` creates the three versioned internal tracking
tables from migration 0010, locks member writers for the transaction and imports
all records atomically. Conflicts roll back the full import. The custom migration
uses idempotent DDL, so the normal migrator can apply it after initialization.

Existing button IDs, names/contact edits, Google IDs and STOP flags are preserved.
Merge only independently verified email/phone identities. Imported emails remain
unverified unless source verification is known; only verified source phones gain
WhatsApp verification. Historical inbound times apply only to the same verified
phone. Import does not call delivery, enrichment, welcome, quota or reminder code.
Source records are retained as recovery data; this operation never deletes them.

Stable source-to-member/save ledgers make retries idempotent. Account and saved
item deletion retain identity tombstones, and deleted legacy email proofs are
cleared. Saves with no known owner or unsafe URLs are preserved in the internal
unassigned archive and never attached using a guessed phone/name. Assigned saves
use unknown historical delivery status and `legacy_import_no_send` reason.

## Notion

The existing CRM workflow now reads button members, including new signups, rather
than listing old Supabase Auth accounts. It retains original Notion page IDs,
adds a separate Button User ID property, preserves manual CRM fields and removed
pages, and acknowledges success/failure in the button database. Explicit Notion
restoration can resume syncing; the code never restores pages itself. Deleted
button accounts archive their linked CRM pages on the next reconciliation.
Legacy profile/login callbacks no longer enqueue the competing old CRM writer.

## Verify

Source audit: 25 Auth accounts, 5 profiles, 21 saves; 19 saves have known Auth
owners and 2 do not. These are source counts until production import is verified.

Tests cover real PostgreSQL audit/write isolation, identity conflicts, rollback,
opt-outs, tombstones, missing-owner archives, reruns and private API authentication.
CI uses a dedicated localhost fixture database, never DATABASE_URL.

After both services deploy: run audit, inspect aggregate results, run import,
rerun import to prove no duplicates, run CRM sync, and check Notion timestamps.
Confirm the Planet Sorted signup endpoint returns 410 with the SOR7ED account
URL and existing public signup/login pages redirect there. Verify ordinary button
sign-in and library access without sending messages to real customers.

The transfer is bounded at 100 source accounts and 1,000 saves. Canonical CRM
sync currently fails closed above 500 members and must be paginated before that
limit. Keep both caps visible rather than silently dropping records.

## Production evidence

Verified in production on 28 November 2026 at 16:43 UTC/London:

- Audit: 25 members, 24 new records, 1 verified existing-account link; 19 owned
  saves and 2 ownerless records. No writes occurred during audit.
- Import: 24 member records created, 1 linked; 19 saves entered member history,
  2 were preserved in the internal unassigned archive; 0 WhatsApp messages sent.
- Repeat import: 0 new members/saves, 25 already-imported members and all 21
  saves recognized. This proves retry idempotency against the live destination.
- Canonical Notion sync: 11 contacts updated, 18 removed pages preserved,
  0 failures. An existing Notion page was read back with its Button User ID and
  a new Last Synced timestamp. Specific member identification requires a signup
  email or WhatsApp number; a name-only search is insufficient.
- Planet Sorted's old signup POST returned 410 with the SOR7ED account URL.
  Source records remain intact for recovery, but are no longer the CRM job's
  member source. Planet Sorted and the button remain separate projects.

Evidence: planetsorted Actions runs 46166463565 (audit), 46166538283 (import),
46166646223 (repeat) and 46166648679 (canonical CRM). The first audit setup was
fixed in planetsorted PR 130; compact legacy Notion IDs were supported in
sor7ed-button PR 46 before any import was applied.
