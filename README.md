# Everhold

## If you cannot act, your life still can.

Everhold is an open-source **Human Continuity** project. It helps a person plan, in advance, who should do what for the people, animals, responsibilities, and commitments that depend on them if they are hospitalized, unreachable while travelling, affected by disaster, incapacitated, or die.

It coordinates trusted guardians, dependents, responsibilities, playbooks, staged instructions, an Emergency Passport, and an audit history. It is not a password manager, digital will, SOS app, document vault, or family tracker.

**Live demo:** <https://tahdaikhhui.github.io/Everhold/>

> **Status: v0.7.0 local-first demo.** This is a GitHub Pages demonstration, not a production service. Data is stored only in your browser's local storage. There are no accounts, no backend, no notifications, and no encryption. **Do not enter real sensitive data in the public demo** — use fictional examples only.

<!-- Screenshots will be added here once the v0.7.0 interface is final. No placeholder image is shown so the README never depicts a UI that does not exist. -->

## What the v0.7.0 demo includes

- **Horizon visual identity** with warm ivory, evergreen, a held-thread continuity mark, readable forms, icon-led navigation, a bilingual mission and seven-step guide, dedicated hash-routed workspaces and a print-friendly Emergency Passport.

- **Dashboard** with a readiness summary, gaps that need attention, and a suggested next action.
- **Guided scenario onboarding** for eight starting points: parent, caregiver, migrant worker, person living with chronic illness, small-business owner, pet owner, disaster-prone household, and solo traveler.
- **Dependents** — children, elders, partners, pets, a business, or other commitments that rely on you.
- **Guardian Circle** — trusted people with scoped permissions and disclosure stages, so each guardian is planned to see only what their role requires, only when it is needed.
- **Responsibilities** with search, filters, owners/backups, due dates, and warnings for incomplete or unassigned items.
- **Nine continuity playbooks** plus an **activation simulation** for rehearsing a plan, including false-alarm cancellation. The simulation sends nothing to anyone.
- **Emergency Passport** with print and wallet-sized views containing only the minimal information you choose.
- **32 language choices** (English/Bangla broader existing interface; 30 additional navigation-only previews, English fallback for untranslated content) across the main flows, responsive layout for phone and desktop, light, dark and system appearance choices, and accessibility support (see [Accessibility](docs/ACCESSIBILITY.md)).
- **Your data, locally:** version 2 data format with migration from earlier demo data, JSON export/import, delete, and undo. Exported files are plain JSON — store them as carefully as the information inside them.
- **Audit history** of changes made in the demo, and an offline-capable PWA shell.

## Honest limitations

The demo deliberately does **not** provide:

- Accounts, sign-in, sync, or a server — clearing browser storage deletes the plan unless you exported it.
- Notifications to guardians or anyone else; activation is a simulation only.
- Encryption — local storage and exported JSON are readable by anyone with access to the device or file.
- Legal, medical, or emergency authority. Everhold does not replace a will, medical directive, power of attorney, lawyer, doctor, bank, court, insurer, or emergency service, and nothing entered in the demo creates a legally binding instruction.
- Identity verification of guardians or institutions, or any guarantee that a plan will be found or acted on.

A production version would require, at minimum, strong authentication and account recovery, end-to-end encrypted packets, threshold guardian approval, independent security review, and country-specific legal review. See the [roadmap](docs/ROADMAP.md) and [security model](docs/SECURITY.md).

## Run locally

Requires Node.js 20 or later. There are no dependencies to install.

```bash
npm start   # serves the demo at http://localhost:8080
npm test    # runs the test suite and syntax checks
```

## Documentation

- [Roadmap](docs/ROADMAP.md) — where the project is going and what must happen before real data is safe.
- [Architecture](docs/ARCHITECTURE.md) — how the demo works today and the principles for a production system.
- [Continuum Protocol](docs/PROTOCOL.md) — the draft open standard behind Everhold.
- [Activation and staged disclosure](docs/ACTIVATION.md)
- [Security](SECURITY.md) and [security model](docs/SECURITY.md)
- [Privacy](PRIVACY.md) and [privacy principles](docs/PRIVACY.md)
- [Accessibility](docs/ACCESSIBILITY.md) · [Localization and country packs](docs/LOCALIZATION.md) · [Legal readiness](docs/LEGAL_READINESS.md)
- [Changelog](CHANGELOG.md) · [Governance](GOVERNANCE.md)

## Contributing

Contributions are welcome — especially accessibility testing, Bangla and other translations, country-specific guidance, and careful review of safety-critical wording. Start with [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Please report vulnerabilities privately as described in [SECURITY.md](SECURITY.md), never in a public issue.

## License

Core project: AGPL-3.0-or-later. See [LICENSE](LICENSE).
Protocol specification: CC BY 4.0 unless otherwise stated.
SDKs and integration libraries may use Apache-2.0 when added and marked accordingly.

## Mission

**Hold what matters. Protect who depends on you. Continue with dignity.**
