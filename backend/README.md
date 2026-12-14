# Everhold Go service — first backend candidate

A statically typed, compiled Linux service for account-isolated encrypted vault
storage. This service is **not deployed or connected to the public browser app**.
It is a first backend component, not a production continuity service. No
password registration, guardian invitations, consent verification, emergency
activation, notification delivery or sensitive-data authorization is provided.

## Build and verify

Use a supported Go 1.26 or newer toolchain (the module retains Go 1.23 language
compatibility). There are no external Go dependencies.

```sh
cd backend
go vet ./...
go test -race ./...
go build -trimpath ./cmd/everholdd
```

## Configure a private staging service

The binary refuses to start without an HTTPS OAuth 2.0 token introspection
provider and a private absolute data directory (mode 0700). Configure these
environment variables via your deployment secret manager, not in Git:

| Variable | Purpose |
|---|---|
| EVERHOLD_INTROSPECTION_URL | HTTPS RFC 7662 token introspection endpoint |
| EVERHOLD_ISSUER | Exact trusted HTTPS issuer |
| EVERHOLD_AUDIENCE | Exact API audience |
| EVERHOLD_INTROSPECTION_CLIENT_ID | Confidential introspection client ID |
| EVERHOLD_INTROSPECTION_CLIENT_SECRET | Confidential client credential |
| EVERHOLD_DATA_DIR | Dedicated private data directory, absolute path |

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
- Replace the single-node adapter with an independently reviewed PostgreSQL
  storage implementation for multi-instance deployment; test concurrency,
  backup/restore, retention and disaster recovery.
- Build a reviewed browser authentication and synchronization flow; never
  expose confidential introspection credentials to the client.
- Add explicit verified guardian consent, revocation, scoped authorization and
  human-confirmed workflows as distinct reviewed components.
- Conduct security/cryptography, privacy, legal and accessibility reviews.
  Until then, use only non-sensitive test records.

References: [OAuth token introspection (RFC 7662)](https://www.rfc-editor.org/rfc/rfc7662),
[Go release policy](https://go.dev/doc/devel/release),
[local vault review gate](../docs/LOCAL_VAULT_REVIEW.md).
