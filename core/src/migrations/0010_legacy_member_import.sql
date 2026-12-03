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
