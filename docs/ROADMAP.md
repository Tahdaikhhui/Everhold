# Everhold Roadmap

> **v0.8.0 Sanctuary local vault candidate:** New plan records and exported backups are encrypted in the browser using AES-256-GCM and a passphrase-derived PBKDF2-SHA256 key (600,000 iterations). The passphrase is not transmitted to a server and cannot be recovered by Everhold. An unlocked browser, compromised device, malicious software update, weak passphrase or access to printed material can still expose information. Older plaintext records are not silently imported or removed. No accounts, verified guardian collaboration, notifications or live activation are provided. Prior example insertion and simulation controls are removed. Independent security review is outstanding: do not store sensitive personal, medical, financial, identity or access information.

This roadmap is directional, not a promise of dates. One rule governs every
phase: **no phase may invite real sensitive data until the security, privacy,
legal, and accessibility gates for that phase are met** (see
[SECURITY.md](SECURITY.md), [PRIVACY.md](PRIVACY.md), and
[LEGAL_READINESS.md](LEGAL_READINESS.md)).

## Historical baseline — v0.2.0 local-first preview

A richer GitHub Pages demonstration of the Human Continuity model, still
browser-only with fictional data:

- Dashboard with readiness, gaps, and a suggested next action.
- Guided onboarding for eight scenarios: parent, caregiver, migrant worker,
  chronic illness, small business, pet owner, disaster household, solo
  traveler.
- Dependents, scoped Guardian Circle permissions and stages, responsibilities
  with search/filter/warnings, nine playbooks, activation simulation, and
  Emergency Passport print/wallet views.
- Substantial English/Bangla interface, responsive and accessible design.
- Version 2 local data with migration, import/export, delete, and undo.

Explicitly out of scope for the demo: accounts, backend, notifications,
encryption, and any legal, medical, or emergency authority.

## Next — trust foundation

- User research with the eight scenario groups, including low-literacy,
  low-end-device, and offline use.
- Independent review of the threat model and the draft
  [Continuum Protocol](PROTOCOL.md).
- Accessibility audit against WCAG 2.2 AA and fixes; see
  [ACCESSIBILITY.md](ACCESSIBILITY.md).
- Country-pack framework with sourced, dated, jurisdiction-specific checklists,
  beginning with Bangladesh; see [LOCALIZATION.md](LOCALIZATION.md).
- Protocol test vectors and a versioned data-format specification.

## Later — production candidate

Only after the trust foundation, and only with independent security and
country-specific legal review:

- Accounts with passkeys and safe recovery; end-to-end encrypted packets with
  zero-knowledge server design.
- Real guardian invitations, consent, reconfirmation, and revocation.
- Activation cases with waiting periods, threshold approval, staged release,
  notifications, and tamper-evident audit receipts (see
  [ACTIVATION.md](ACTIVATION.md)).
- Readiness habits: periodic drills, expiry reminders, travel mode.
- Self-hosting with export and deletion from day one.

## Long term — ecosystem

- Verified institution endpoints (hospitals, schools, employers, insurers,
  municipalities, NGOs) where partnerships and law allow.
- SDKs, third-party clients, signed country packs, and interoperability
  certification for the Continuum Protocol.
- Offline and disaster-resilient sync.
- Carefully mandated assistance (for example, drafting or gap detection) only
  inside explicit user mandates with audit and a kill switch.

## Non-goals

Everhold will not become a password manager, location tracker, advertising
platform, or a substitute for wills, medical directives, powers of attorney,
or emergency services. Features that require weakening guardian scoping,
staged disclosure, or data minimization are out of scope regardless of demand.
