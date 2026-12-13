# Privacy Principles

Everhold must earn trust through data minimization, encryption, consent,
export, deletion, and transparency. The public summary is in
[../PRIVACY.md](../PRIVACY.md); this document records the principles and the
demo's data inventory.

## Principles

- Collect only what a continuity plan requires; prefer local-first storage.
- Encrypt sensitive packets before upload in any production version, and
  minimize metadata even where content is encrypted.
- Guardians see only assigned information, at the correct disclosure stage,
  under consent that can be revoked (see [ACTIVATION.md](ACTIVATION.md)).
- No advertising based on personal data; no sale of personal, medical, family,
  or location data; no third-party trackers in sensitive flows.
- Analytics, if ever used, must not collect packet content, medical details,
  child routines, precise location, or final messages.
- Users can export and delete their data; self-hosting must remain possible.
- Privacy claims in the interface and documentation must match implemented
  behaviour exactly — overstated privacy is a safety bug.

## Demo data inventory (v0.2.0)

Everything below is stored only in the visitor's browser local storage and is
never transmitted to an Everhold server, because there is none:

| Data | Purpose | Leaves the device? |
| --- | --- | --- |
| Plan profile, dependents, guardians, responsibilities, playbooks | The continuity plan being demonstrated | Only inside an export file the user creates |
| Emergency Passport fields | Print/wallet views | Only when the user prints or exports |
| Audit history | Local record of changes | Only inside an export file |
| Language and theme preferences | Interface settings | No |

Exports are unencrypted JSON under the user's control. Deleting demo data in
the app, or clearing site storage, removes the local copy; exported files
remain wherever the user saved them. The public demo is hosted on GitHub
Pages, which processes standard web request data under GitHub's own privacy
policy.

Because local storage is unencrypted, **do not enter real sensitive
information into the public demo** — fictional examples only.
