-- Dedicated staging database only. This records consent, not access grants.
BEGIN;
CREATE TABLE everhold.consent_requests (
 id text PRIMARY KEY CHECK (id ~ '^[a-f0-9]{32}$'),
 owner_id text NOT NULL CHECK (owner_id ~ '^[a-f0-9]{64}$'),
 recipient_id text NOT NULL CHECK (recipient_id ~ '^[a-f0-9]{64}$' AND recipient_id <> owner_id),
 task_ref text NOT NULL CHECK (task_ref ~ '^[a-f0-9]{32}$'),
 status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','accepted','declined','revoked')),
 created_at timestamptz NOT NULL DEFAULT now(),
 expires_at timestamptz NOT NULL CHECK (expires_at > created_at AND expires_at <= created_at + interval '30 days'),
 updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX consent_owner_idx ON everhold.consent_requests(owner_id,created_at DESC);
CREATE INDEX consent_recipient_idx ON everhold.consent_requests(recipient_id,created_at DESC);
REVOKE ALL ON everhold.consent_requests FROM PUBLIC;
ALTER TABLE everhold.consent_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE everhold.consent_requests FORCE ROW LEVEL SECURITY;
CREATE POLICY consent_read ON everhold.consent_requests FOR SELECT TO everhold_runtime
 USING (nullif(current_setting('everhold.owner',true),'') IN (owner_id,recipient_id));
CREATE POLICY consent_create ON everhold.consent_requests FOR INSERT TO everhold_runtime
 WITH CHECK (owner_id = nullif(current_setting('everhold.owner',true),'') AND status='pending');
CREATE POLICY consent_update ON everhold.consent_requests FOR UPDATE TO everhold_runtime
 USING (nullif(current_setting('everhold.owner',true),'') IN (owner_id,recipient_id))
 WITH CHECK (nullif(current_setting('everhold.owner',true),'') IN (owner_id,recipient_id));
CREATE FUNCTION everhold.enforce_consent_transition() RETURNS trigger LANGUAGE plpgsql
 SET search_path = pg_catalog AS $$
 DECLARE actor text := nullif(current_setting('everhold.owner',true),'');
 BEGIN
  IF NEW.id<>OLD.id OR NEW.owner_id<>OLD.owner_id OR NEW.recipient_id<>OLD.recipient_id OR NEW.task_ref<>OLD.task_ref OR NEW.created_at<>OLD.created_at OR NEW.expires_at<>OLD.expires_at THEN
   RAISE EXCEPTION 'immutable consent fields' USING ERRCODE='42501';
  END IF;
  IF OLD.expires_at <= now() OR NOT coalesce(
     (actor=OLD.recipient_id AND OLD.status='pending' AND NEW.status IN ('accepted','declined'))
     OR (actor IN (OLD.owner_id,OLD.recipient_id) AND OLD.status IN ('pending','accepted') AND NEW.status='revoked'),false) THEN
   RAISE EXCEPTION 'invalid consent transition' USING ERRCODE='42501';
  END IF;
  NEW.updated_at := now();
  RETURN NEW;
 END $$;
REVOKE ALL ON FUNCTION everhold.enforce_consent_transition() FROM PUBLIC;
CREATE TRIGGER consent_transition BEFORE UPDATE ON everhold.consent_requests FOR EACH ROW EXECUTE FUNCTION everhold.enforce_consent_transition();
GRANT SELECT ON everhold.consent_requests TO everhold_runtime;
GRANT INSERT(id,owner_id,recipient_id,task_ref,expires_at) ON everhold.consent_requests TO everhold_runtime;
GRANT UPDATE(status) ON everhold.consent_requests TO everhold_runtime;
COMMIT;
