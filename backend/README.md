# Everhold Go service — first backend candidate

A statically typed, compiled Linux service for account-isolated encrypted vault
storage. This service is **not deployed or connected to the public browser app**.
It is a first backend component, not a production continuity service. No
password registration, guardian invitations, consent verification, emergency
activation, notification delivery or sensitive-data authorization is provided.

## Build and verify

Use a supported Go 1.26 or newer toolchain (the module retains Go 1.23 language
compatibility). The PostgreSQL adapter uses the pinned pgx v5.13.0 driver. Run go mod tidy and go mod verify before building.

```sh
cd backend
go mod tidy
go mod verify
go vet ./...
go test -race ./...
go build -trimpath ./cmd/everholdd
```

## Configure a private staging service

The binary refuses to start without an HTTPS OAuth 2.0 token introspection provider and an explicit storage mode. PostgreSQL is the intended service adapter; file mode remains a single-node option. Configure these
environment variables via your deployment secret manager, not in Git:

| Variable | Purpose |
|---|---|
| EVERHOLD_INTROSPECTION_URL | HTTPS RFC 7662 token introspection endpoint |
| EVERHOLD_ISSUER | Exact trusted HTTPS issuer |
| EVERHOLD_AUDIENCE | Exact API audience |
| EVERHOLD_INTROSPECTION_CLIENT_ID | Confidential introspection client ID |
| EVERHOLD_INTROSPECTION_CLIENT_SECRET | Confidential client credential |
| EVERHOLD_STORAGE | Explicit postgres or file |
| EVERHOLD_DATABASE_URL | Dedicated PostgreSQL runtime-role DSN, sslmode=verify-full required |
| EVERHOLD_DATA_DIR | Dedicated private data directory, absolute path, file mode only |

The configured identity provider must return active, iss, sub, aud, exp,
token_type=Bearer and scopes, with optional nbf. Only verified subject + issuer
determine the vault owner; the service never accepts an owner identifier from
a caller. Read and write require everhold:vault:read and everhold:vault:write
respectively. A provider outage fails closed. No credentials are built in.

Run the compiled binary under a dedicated unprivileged account with an exclusive
local volume. It binds only to 127.0.0.1:8081. Configure an HTTPS reverse proxy
with request-size, connection and rate limits, trusted network controls, and
no token/body logging before even private staging. Do not expose this endpoint
directly or configure a public registration flow before review.

## PostgreSQL storage

Provision a dedicated database and a minimally privileged LOGIN role named
everhold_runtime (no superuser, bypass RLS, role creation, database creation
or membership in the schema owner's role). Supply its password via a secret
manager. Apply migrations/001_vaults.sql once using a different migration owner.
The migration creates a private schema with forced RLS and explicit CRUD grants.
Set EVERHOLD_STORAGE=postgres and a DSN with verified TLS. The API refuses an
unsafe runtime role, missing schema or disabled row security. The API selects
the owner from verified identity claims; transaction-local RLS adds defense in
depth but is not a replacement for authentication.

CI provisions a disposable PostgreSQL 17 database with test-only credentials.
No real production database, account or user data is used. The Go service is
not deployed through GitHub Pages.

## API contract

| Method | Path | Preconditions |
|---|---|---|
| GET | /healthz | Liveness only; not service readiness |
| GET | /v1/vault | Bearer access token + read scope |
| PUT | /v1/vault | Write scope, JSON v1 encrypted envelope, If-None-Match: * for creation or current quoted ETag in If-Match |
| DELETE | /v1/vault | Write scope and current quoted ETag in If-Match |

An existing record returns a random opaque ETag. Concurrent updates using the
same revision cannot both succeed. A 412 requires re-read and explicit conflict
resolution, never an automatic overwrite. 404 means the authenticated owner's
vault does not exist; 428 means precondition missing/invalid. A 503 after a
storage error may have an uncertain outcome; re-read before retrying.

The server validates envelope shape, sizes and encoding. It does not possess
the passphrase or encryption key and cannot authenticate ciphertext or certify
what a client has encrypted. The browser format is versioned. No plaintext
plan fields are accepted by the API. Responses are not cacheable.

The current file adapter is a real durable, atomic-write implementation for
one process on Linux, not a distributed database. It uses a process-exclusive
file lock, private directory, restricted record names and compare-and-write.
Metadata, including stable owner hashes and object sizes, remains visible to
the service. File deletion is not forensic erasure or removal of backups.

## Before production

- Select and provision a dedicated identity provider, secure account creation,
  passkey/recovery policies and operational session revocation. Verify the
  real provider integration with non-sensitive staging data.
- Provision and independently review the dedicated PostgreSQL deployment, backup/restore, retention and disaster recovery; CI tests the new PostgreSQL adapter against a temporary database.
- Build a reviewed browser authentication and synchronization flow; never
  expose confidential introspection credentials to the client.
- Add explicit verified guardian consent, revocation, scoped authorization and
  human-confirmed workflows as distinct reviewed components.
- Conduct security/cryptography, privacy, legal and accessibility reviews.
  Until then, use only non-sensitive test records.

References: [OAuth token introspection (RFC 7662)](https://www.rfc-editor.org/rfc/rfc7662),
[Go release policy](https://go.dev/doc/devel/release),
[local vault review gate](../docs/LOCAL_VAULT_REVIEW.md).

## Authenticated consent requests (staging candidate only)
Apply `002_consent_requests.sql` after the vault migration. A token must carry the separate `everhold:consent:read` or `everhold:consent:write` scope. `GET /v1/consents` returns the caller's account reference and up to 100 participant-visible requests. `POST /v1/consents` accepts `recipient` (a 64-hex account reference shared directly by the recipient), `taskRef` (a 32-hex opaque responsibility identifier), and `days` (1–30). `POST /v1/consents/action` accepts `id` and `action` (`accept`, `decline`, `revoke`). Only the addressed account can accept or decline; either participant may revoke before expiry. Expired requests cannot change status. RLS, column grants and a transition trigger add defense in depth. These endpoints do not deliver invitations, prove real-world identity, grant access to vault data or reveal responsibility contents. The service still needs a configured identity provider, user-interface integration, abuse controls, retention/deletion policy and independent review before deployment. No production database or sensitive data is used in CI.

The typed browser transport and deployment integration requirements are documented in [Bridge staging gate](../docs/BRIDGE_STAGING.md). This does not enable a public API connection.

## Session bootstrap
Authenticated `GET /v1/session` returns accountRef and effective vaultRead, vaultWrite, consentRead and consentWrite capabilities, plus grantsVaultAccess=false. The account reference is derived from verified identity and matched to the response header. This endpoint is read-only and does not create accounts or sessions. The browser integration remains disabled pending identity configuration and review. Reverse proxies must allow this exact route in addition to the existing documented API routes.

Circle adds a rolling 20-submission limit per owner per 24 hours and rejects duplicate active requests to the same recipient for the same responsibility. Creation conflicts return 409. The staging Guardian UI lives outside the public web root; see [integration notes](../staging/README.md). These controls do not constitute comprehensive abuse protection or live notification delivery.

## Handover coordination (staging)
Apply `003_handover.sql` after migration 002. `GET /v1/handovers` lists up to 100 participant-visible eligible or historical handovers. `POST /v1/handovers/action` takes `consentId` and `action` (`request`, `acknowledge`, `return`, `cancel`). Requests require active accepted consent and the owner; acknowledgment and return require the recipient. Either participant may cancel; revocation cancels outstanding coordination atomically. Expiry blocks further action. One handover lifecycle per consent. Uses consent-read/write scopes; no actual duty transfer, access grant, emergency activation or notification. Status is a coordination record only. Do not deploy with sensitive data.
