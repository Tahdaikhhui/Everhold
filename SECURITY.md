# Security Policy

Everhold is intended to protect families during vulnerable moments, so security
reports are treated as a priority — and the current demo's limits are stated
plainly so nobody relies on protections that do not exist yet.

## Supported versions

| Version | Supported |
| --- | --- |
| 0.2.x (local-first demo) | Yes — security fixes for the demo and its documentation |
| 0.1.x and earlier | No — please use the current demo |

There is no production Everhold service yet. Nothing in this repository provides
accounts, a backend, notifications, or encryption, and the public demo must not
be used with real sensitive data. See the [security model](docs/SECURITY.md)
for what a production version would require.

## Reporting a vulnerability

Please report vulnerabilities **privately** through
[GitHub Security Advisories](https://github.com/Tahdaikhhui/Everhold/security/advisories/new)
for this repository. Do not open a public issue, pull request, or discussion
with exploit details, and do not include real personal data in a report — use
fictional examples.

A useful report includes:

- The affected version, page, or file.
- Steps to reproduce with fictional data.
- The impact you believe it has (for example, data exposure, data loss, or a
  misleading safety claim in the interface or documentation).
- Any suggested fix, if you have one.

Maintainers will acknowledge reports as promptly as volunteer capacity allows,
keep you informed while a fix is prepared, and credit you in the advisory
unless you prefer to remain anonymous. Please give maintainers a reasonable
chance to respond and ship a fix before any public disclosure. There is no bug
bounty programme at this stage.

## Scope

In scope: the demo code in this repository, its local data handling,
import/export, and safety or privacy claims made by the interface and
documentation.

Out of scope: GitHub Pages and other third-party infrastructure (report those
to the provider), social-engineering of maintainers or users, and testing
against real people or real data. Never test against real users, real families,
or anyone else's device or browser profile.

## Demo security limits

- Data lives in browser local storage, unencrypted. Anyone with access to the
  device or browser profile can read it.
- Exported JSON files are unencrypted. Treat them as sensitive documents.
- There is no identity verification: names typed into the demo prove nothing
  about real people, and the activation simulation contacts nobody.
- Clearing site data deletes the local plan; export first if you want to keep a
  fictional test plan.

For the threat model and the controls required before any production launch,
see [docs/SECURITY.md](docs/SECURITY.md) and
[docs/THREAT_MODEL.md](docs/THREAT_MODEL.md).
