# Security Policy

Everhold protects families during vulnerable moments. Security is a core product feature.

## Threats

- Account takeover.
- Abusive partner or family member.
- Coercion.
- Guardian collusion.
- Malicious insider.
- Server breach.
- Lost or stolen phone.
- SIM swap and phishing.
- False emergency activation.
- Support social engineering.
- Metadata surveillance.
- Ransomware and supply-chain compromise.
- Institution impersonation.

## Required controls

- Passkeys and hardware-key support.
- Step-up authentication for sensitive changes.
- Client-side packet encryption.
- Threshold approval for sensitive release.
- Guardian scope and expiration.
- Audit logs.
- Rate limiting and abuse detection.
- Signed releases and dependency scanning.
- Encrypted backups with restore tests.
- Independent security and cryptography review before production launch.

## Support rules

Support must never ask for passwords, passkeys, recovery codes, or packet contents; release packets from a phone call alone; bypass waiting periods for convenience; or reveal sensitive information to unauthorized people.

## Reporting vulnerabilities

Please report vulnerabilities privately to the repository maintainers through GitHub Security Advisories when enabled. Do not publish exploit details before maintainers have a reasonable chance to respond.

Do not test against real users, real families, or production data.
