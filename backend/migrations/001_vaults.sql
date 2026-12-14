-- Run exactly once as a dedicated migration owner, NOT everhold_runtime.
-- Provision everhold_runtime LOGIN separately with a secret manager.
BEGIN;
CREATE SCHEMA everhold;
REVOKE ALL ON SCHEMA everhold FROM PUBLIC;
CREATE TABLE everhold.vaults (
 owner_id text PRIMARY KEY CHECK (owner_id ~ '^[a-f0-9]{64}$'),
 revision text NOT NULL CHECK (revision ~ '^[a-f0-9]{32}$'),
 envelope jsonb NOT NULL CHECK (jsonb_typeof(envelope) = 'object' AND octet_length(envelope::text) <= 8388608 AND envelope->>'format' = 'everhold-local-vault-v1'),
 updated_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON TABLE everhold.vaults FROM PUBLIC;
ALTER TABLE everhold.vaults ENABLE ROW LEVEL SECURITY;
ALTER TABLE everhold.vaults FORCE ROW LEVEL SECURITY;
CREATE POLICY owner_only ON everhold.vaults FOR ALL TO everhold_runtime
 USING (owner_id = nullif(current_setting('everhold.owner', true), ''))
 WITH CHECK (owner_id = nullif(current_setting('everhold.owner', true), ''));
GRANT USAGE ON SCHEMA everhold TO everhold_runtime;
GRANT SELECT, INSERT, UPDATE, DELETE ON everhold.vaults TO everhold_runtime;
COMMIT;
