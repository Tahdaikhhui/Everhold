# Bridge staging gate

The typed BridgeClient implements explicit encrypted envelope upload/download with revision preconditions and opaque consent request transport. It is not imported or enabled in the public application. No credentials or remote endpoint are embedded.

## Integration contract

- Use a dedicated HTTPS origin with the browser app and the Go API behind the same trusted reverse proxy. The client does not accept end-user-entered server URLs. No cross-origin API access is enabled by default.
- Supply the access token from an independently reviewed identity session; never persist it in the transport, URL or service worker. The current Go backend requires RFC 7662 introspection, not arbitrary Supabase JWTs. Supabase Auth needs a verified integration adapter before use.
- Before downloading, require explicit user selection. Authenticate the returned encrypted envelope with the vault passphrase, validate its decrypted plan schema, preserve a local encrypted backup, then ask before replacing local records.
- Before uploading, require explicit confirmation. Read the current remote revision, compare versions and refuse to overwrite an unexpected revision. A 412 conflict or uncertain network outcome requires re-read and reconciliation, not automatic retry. The transport never replaces local storage.
- Consent responses are untrusted until schema validated by the future UI. No plaintext task titles, guardian contact data or vault keys travel through these endpoints. Consent does not grant data access. 
- Deployment requires a dedicated PostgreSQL database, migration owner and minimally privileged runtime role, HTTPS, compatible identity provider, restricted proxy, monitoring, quotas, revocation/recovery and reviewed retention. Existing user projects must not be reused.

## Host checklist

Compile with the supported Go toolchain using the locked modules. Run the service as a dedicated unprivileged operating-system user; configure a private environment file from a secret manager, never from repository credentials. Keep its listener on 127.0.0.1:8081 and restrict the external reverse proxy to /v1/vault, /v1/consents and /v1/consents/action. Publish the compiled static app separately. No public registration or sensitive records until external review.

Tests use synthetic requests and non-sensitive data, not a live provider. Integration, abuse protection, response schema validation in UI, actual handover, notifications and independent reviews are still release gates.

## Integrity release
The constructor requires an account reference obtained from a trusted authenticated bootstrap, not a user-entered identifier. The API sends X-Everhold-Account after verification; the client rejects successful, missing-record and conflict responses for another account. Consent responses are checked for membership, status, identifiers, timestamps, duplicates and action correlation. The API rejects duplicate, unknown, missing or case-variant JSON fields. The account reference is an isolation check, not a credential; a trusted bootstrap is still required. Do not enable transport for an unverified session.
The Bridge client also sends X-Everhold-Expected-Account on each request. The server rejects a supplied mismatched or repeated value before performing an operation. This header is optional for legacy direct API clients, and is never a substitute for token validation.

## Session and explicit review
GET /v1/session returns authenticated account reference and effective boolean capabilities, with no account data or vault grants. The typed connectBridge bootstrap checks the header and body, then binds a client to that account. SyncReview compares encrypted snapshots, permits a single explicit confirmed operation, checks local changes before upload, uses revision conditions, and requires caller-supplied decryption/schema validation and backup before returning a download candidate. The caller must use the returned expectedLocal in the existing cross-tab compare-and-write operation; no local storage is changed by this module. No live identity provider or UI is configured. Pages deployment now names artifacts by run and attempt, and checks metadata visibility before publication.

## Guardian Circle component
The staging-only UI is in [staging/guardian.js](../staging/guardian.js). It mounts only with a verified host session, supports explicit refresh/create/respond/revoke and disables actions on missing permissions or uncertain results. The server rejects duplicate active requests and limits outgoing submissions to 20 per rolling 24 hours, including revoked requests. This is an incremental abuse control, not comprehensive anti-abuse or notification infrastructure. The staging component is not published to GitHub Pages.

## Handover coordination
The typed Bridge client lists handovers and submits explicit request/acknowledge/return/cancel actions. It validates participant membership, unique records, timestamps, request identifiers and expected result state. PostgreSQL authorizes the transitions using active accepted consent and the authenticated participant. Consent revocation cancels an outstanding handover in the same transaction; expiry blocks changes. No data access, legal transfer, automatic execution or notification is implied. This transport remains disconnected from public UI. Reverse proxy allowlist must include /v1/handovers and /v1/handovers/action. Apply migration 003 before starting the updated Go service.
