# Local vault candidate release gate

This is a **review candidate, not approval for sensitive data**. No server, shared guardian access, automated activation, recovery bypass, or real notification mechanism is provided.

## Implemented

- Web Crypto AES-256-GCM, random 96-bit nonce per save, 128-bit tag, random 128-bit salt, PBKDF2-SHA256 600,000 iterations, nonextractable derived key.
- Versioned encrypted JSON envelope; bounded inputs, wrong-passphrase/tamper rejection, export and restore, explicit lock and deletion.
- Web Locks coordinates cooperating same-origin tabs; compare-and-write prevents stale writes. On failure, save pauses and encrypted export is offered. This does not protect against malicious same-origin scripts or a compromised device.
- No example insertion or simulated emergency controls; consent is owner-recorded, not verified access.
- Plaintext legacy records remain untouched unless explicitly migrated or removed. Migration is limited to non-sensitive planning records; example plans are rejected. Review consent after migration.

## Release blockers

1. Independent cryptography and application security review, including browser origin trust, rollback, cross-tab races, backup recovery, persistence failures, DOM injection, compromised updates and accessibility.
2. Full human review of translations and all safety-sensitive strings; accessibility audit.
3. Dedicated backend, verified identity/consent, revocation and safe recovery, scoped server-side authorization and notification delivery for any shared service. Do not reuse unrelated project databases.
4. Country-specific legal and professional review for any emergency, medical or sensitive-data features.

Do not invite sensitive data until the applicable gates are met. There is no universal production-ready claim for this release.

## Compass review additions
The public planning card no longer exposes dedicated medical or contact fields; legacy values are retained in encrypted exports rather than silently deleted. Free-text fields cannot guarantee detection of sensitive information. Local recorded consent expiry affects planning warnings, not real access. Restore requires a selected backup when explicitly invoked. Lock is guarded against concurrent invocations. These are incremental safeguards, not independent approval. The browser tests capture public, non-sensitive screenshots at desktop, tablet and mobile sizes in both themes.

## Trust passphrase rotation
The known current passphrase is verified against the stored envelope. The current plan is re-encrypted with a fresh salt and key, then written with the existing cross-tab compare-and-write guard. Old backups remain under their old passphrases; this is not account recovery or revocation of copies. Independent review remains outstanding.
