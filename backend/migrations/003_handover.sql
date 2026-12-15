-- Coordination acknowledgment only. No authorization or vault access is granted.
BEGIN;
ALTER TABLE everhold.consent_requests
 ADD COLUMN handover_state text NOT NULL DEFAULT 'none' CHECK (handover_state IN ('none','requested','acknowledged','returned','cancelled')),
 ADD COLUMN handover_at timestamptz;
ALTER TABLE everhold.consent_requests ADD CONSTRAINT handover_timestamp_consistency CHECK ((handover_state='none')=(handover_at IS NULL));
CREATE OR REPLACE FUNCTION everhold.enforce_consent_transition() RETURNS trigger LANGUAGE plpgsql
 SET search_path = pg_catalog AS $$
 DECLARE actor text := nullif(current_setting('everhold.owner',true),'');
 BEGIN
  IF NEW.id<>OLD.id OR NEW.owner_id<>OLD.owner_id OR NEW.recipient_id<>OLD.recipient_id OR NEW.task_ref<>OLD.task_ref OR NEW.created_at<>OLD.created_at OR NEW.expires_at<>OLD.expires_at THEN
   RAISE EXCEPTION 'immutable consent fields' USING ERRCODE='42501';
  END IF;
  IF OLD.expires_at <= now() THEN
   RAISE EXCEPTION 'expired consent' USING ERRCODE='42501';
  END IF;
  IF NEW.status IS DISTINCT FROM OLD.status THEN
   IF NEW.handover_state IS DISTINCT FROM OLD.handover_state OR NOT coalesce(
      (actor=OLD.recipient_id AND OLD.status='pending' AND NEW.status IN ('accepted','declined'))
      OR (actor IN (OLD.owner_id,OLD.recipient_id) AND OLD.status IN ('pending','accepted') AND NEW.status='revoked'),false) THEN
    RAISE EXCEPTION 'invalid consent transition' USING ERRCODE='42501';
   END IF;
   IF NEW.status='revoked' AND OLD.handover_state IN ('requested','acknowledged') THEN
    NEW.handover_state:='cancelled';NEW.handover_at:=now();
   END IF;
  ELSIF NEW.handover_state IS DISTINCT FROM OLD.handover_state THEN
   IF OLD.status<>'accepted' OR NOT coalesce(
    (actor=OLD.owner_id AND OLD.handover_state='none' AND NEW.handover_state='requested')
    OR (actor=OLD.recipient_id AND OLD.handover_state='requested' AND NEW.handover_state='acknowledged')
    OR (actor=OLD.recipient_id AND OLD.handover_state='acknowledged' AND NEW.handover_state='returned')
    OR (actor IN (OLD.owner_id,OLD.recipient_id) AND OLD.handover_state IN ('requested','acknowledged') AND NEW.handover_state='cancelled'),false) THEN
    RAISE EXCEPTION 'invalid handover transition' USING ERRCODE='42501';
   END IF;
   NEW.handover_at:=now();
  ELSE
   RAISE EXCEPTION 'no transition' USING ERRCODE='42501';
  END IF;
  NEW.updated_at:=now();
  RETURN NEW;
 END $$;
GRANT UPDATE(handover_state) ON everhold.consent_requests TO everhold_runtime;
COMMIT;
