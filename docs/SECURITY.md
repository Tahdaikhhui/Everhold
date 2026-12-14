# Security Model

> **v0.8.0 Sanctuary local vault candidate:** New plan records and exported backups are encrypted in the browser using AES-256-GCM and a passphrase-derived PBKDF2-SHA256 key (600,000 iterations). The passphrase is not transmitted to a server and cannot be recovered by Everhold. An unlocked browser, compromised device, malicious software update, weak passphrase or access to printed material can still expose information. Older plaintext records are not silently imported or removed. No accounts, verified guardian collaboration, notifications or live activation are provided. Prior example insertion and simulation controls are removed. Independent security review is outstanding: do not store sensitive personal, medical, financial, identity or access information.

Everhold protects families during vulnerable moments; security is a core
product feature, not a compliance afterthought. This document describes the
threats the project designs against and the controls a production version
requires. For reporting vulnerabilities and supported versions, see
[../SECURITY.md](../SECURITY.md). A fuller analysis lives in
[THREAT_MODEL.md](THREAT_MODEL.md).

## Historical pre-v0.8 security posture

The v0.2.0 demo is a static, local-first web app. It has no accounts, backend,
notifications, or encryption; data sits unencrypted in browser local storage
and exports are plain JSON. Its security value is that nothing is transmitted
to an Everhold server — and its limit is that anyone with the device or an
export file can read the plan. **Real sensitive data must not be entered in
the public demo.**

## Threats a production version must address

- Account takeover, phishing, and SIM swap.
- Abusive partner or family member; coercion of the plan owner or a guardian.
- Guardian collusion or a guardian acting beyond their scope.
- Malicious insider and server breach; metadata surveillance.
- Lost or stolen phone; ransomware and supply-chain compromise.
- False emergency activation and institution impersonation.
- Support social engineering.

## Required controls before production launch

- Passkeys and hardware-key support, with safe account recovery that cannot be
  bypassed by support staff.
- Client-side, end-to-end encryption of sensitive packets; zero-knowledge
  server design for packet contents (see [ARCHITECTURE.md](ARCHITECTURE.md)).
- Threshold guardian approval and waiting periods for sensitive release, with
  scoped, expiring permissions (see [ACTIVATION.md](ACTIVATION.md)).
- Step-up authentication for sensitive changes; rate limiting and abuse
  detection.
- Tamper-evident audit logs without sensitive plaintext.
- Signed releases, dependency review, and encrypted backups with restore
  tests.
- Independent security and cryptography review, plus country-specific legal
  review (see [LEGAL_READINESS.md](LEGAL_READINESS.md)), before inviting real
  data.

## Support rules (production)

Support must never ask for passwords, passkeys, recovery codes, or packet
contents; release packets based on a phone call alone; bypass waiting periods
for convenience; or reveal sensitive information to unauthorized people.

## Reporting

Report vulnerabilities privately through GitHub Security Advisories as
described in [../SECURITY.md](../SECURITY.md). Do not publish exploit details
before maintainers have a reasonable chance to respond, and never test against
real users, real families, or real data.
