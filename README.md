<div align="center">

<img src="assets/img/icon.svg" alt="Everhold — a person held within interconnected paths of care" width="112" />

# Everhold

**HUMAN CONTINUITY · OPEN SOURCE**

### Let what matters carry on.

*Because the people who depend on us should not have to start from nothing when we can no longer be there.*

[**Explore Everhold**](https://tahdaikhhui.github.io/Everhold/) · [**Become a contributor**](#build-with-us) · [**Read the roadmap**](docs/ROADMAP.md)

[![Everhold CI](https://github.com/Tahdaikhhui/Everhold/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Tahdaikhhui/Everhold/actions/workflows/ci.yml)
[![GitHub Pages](https://github.com/Tahdaikhhui/Everhold/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/Tahdaikhhui/Everhold/actions/workflows/pages.yml)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/License-AGPL--3.0--or--later-385bad)](LICENSE)
[![Release: 0.7.2](https://img.shields.io/badge/Version-0.8.1-17665b)](CHANGELOG.md)

</div>

---

## A human problem worth solving

Every family has knowledge that never makes it into a document.

Who collects a child from school? Who knows the routine of an elderly parent? Who looks after an animal, keeps a small business running, or remembers which commitments cannot wait?

We spend much of our lives building relationships and accepting responsibilities. Yet the knowledge that keeps those relationships and responsibilities going often resides in just one person. When illness, travel, disaster or an unexpected absence interrupts ordinary life, the people closest to us may not know where to begin.

**Everhold starts with a simple belief: preparation can be an act of care.**

We are building an open-source foundation for **Human Continuity** — a way to organize the people, responsibilities and instructions that help life continue when someone cannot act for themselves.

Not another password manager. Not a surveillance system. Not a promise that technology can prevent loss. A thoughtful planning model designed around human dignity, informed consent and cooperation.

> Our aspiration is a world in which an unexpected absence does not leave a family without a starting point, and the knowledge needed to care for others is not lost with the person who holds it.

## Explore the experience

[**Open Everhold in your browser →**](https://tahdaikhhui.github.io/Everhold/)

> [!IMPORTANT]
> **Current release: v0.8.1 — Sanctuary | Local encrypted workspace candidate.** Use non-sensitive planning information only. New plan data and backups use local passphrase encryption. The application has no accounts, verified guardian consent or live notifications. Independent security review is pending. This is not a production emergency service or a place to store real sensitive information.

| Workspace | What you can explore today |
| :--- | :--- |
| **Overview** | A dimensional Family Readiness board, planning milestones and a suggested next action. |
| **Start here** | An introduction to Human Continuity, seven planning steps and practical FAQs. |
| **Responsibilities** | Identify dependents, organize everyday commitments, assign prospective owners and backups, and review gaps. |
| **Guardian Circle** | Record prospective helpers, owner-recorded consent and intended scope. No access is granted. |
| **Action library** | Nine reference topics for user-authored responsibilities. No activation or simulation controls. |
| **Emergency Passport** | Assemble a non-sensitive, minimal planning reference card in print and wallet views. |
| **Your data** | Export and restore encrypted backups, review, undo, lock and delete local plans. |

The Spectrum interface includes a sculpted SVG identity, seven coordinated workspace colors, light/dark/system appearance, compact responsive navigation, and a searchable **32-language library**. English and Bangla have broader existing translations; the other 30 language packs cover core navigation and common controls, with English fallback for untranslated guidance.

## How Human Continuity works

```mermaid
flowchart TD
    A["Identify who depends on you"] --> B["Document responsibilities"]
    B --> C["Choose trusted people and backups"]
    C --> D["Define consent, scope and information limits"]
    D --> E["Organize real actions"]
    E --> F["Review, update and export your plan"]
    F --> A
```

Start with one person, one responsibility and one clear instruction. Start with your own non-sensitive responsibilities; no example people or tasks are inserted.

Readiness is a measure of **planning completion**, not a guarantee of real-world safety. The application records user-authored planning work locally; it does not deliver instructions to anyone.

## The open standard behind the project

Everhold is more than a user interface. The [**Continuum Protocol**](docs/PROTOCOL.md) is a draft open specification for representing continuity plans, guardians, responsibilities, playbooks, activation cases, disclosure stages and audit receipts.

The long-term goal is a portable, interoperable foundation that can support independent clients and self-hosted implementations without locking families into a single service. The specification is not finalized and requires community, security, accessibility and legal review.

**Explore the [draft protocol](docs/PROTOCOL.md), [JSON schema](protocol/continuum.schema.json) and [fictional example plan](protocol/examples/family-plan.json).**

## Build with us

### Open source is how this idea can become bigger than one person.

Human Continuity is not a problem any single developer, company or country can fully understand alone. Every language, community, household and legal system brings different needs. That is why Everhold needs people with different experiences, not just more code.

Whether you are a seasoned engineer, a student making your first contribution, a designer, a translator, a researcher or a professional who understands the realities of care, there is meaningful work here.

| If you are a… | Help us build… |
| :--- | :--- |
| Software engineer | Reliable local storage, data migration, portable formats, offline resilience and test coverage. |
| Security or privacy specialist | Threat-model reviews, safe consent mechanisms, scoped disclosure and secure architecture proposals. |
| Designer or accessibility advocate | Clearer onboarding, accessible controls, low-literacy and under-stress user journeys. |
| Translator or localization reviewer | Natural translations, regional terminology, RTL support and complete language coverage. |
| Researcher, caregiver or community advocate | Fictional scenarios and thoughtful feedback reflecting real planning needs. |
| Legal or healthcare professional | Reviewed, jurisdiction-aware guidance and safety boundaries, without providing individual advice. |
| Open-source newcomer | Documentation improvements, reproducible bug reports, keyboard testing and small, well-scoped fixes. |

**Ready to make a contribution?**

1. [Read the contributor guide](CONTRIBUTING.md) and [Code of Conduct](CODE_OF_CONDUCT.md).
2. [Explore open issues](https://github.com/Tahdaikhhui/Everhold/issues), or [propose an improvement](https://github.com/Tahdaikhhui/Everhold/issues/new/choose).
3. [Fork the repository](https://github.com/Tahdaikhhui/Everhold/fork), implement a focused change, and run the tests.
4. Open a pull request describing the user problem, the change, and its privacy, accessibility and testing implications.

Not ready to write code? [Star the repository](https://github.com/Tahdaikhhui/Everhold), share the project with someone who might contribute, or tell us where the planning experience could be clearer.

**Even one carefully reviewed translation, one accessibility improvement, or one well-described bug can make a meaningful contribution.**

Security vulnerabilities must be reported privately via the [security policy](SECURITY.md), not in public issues. Use fictional information in all contributions, including screenshots and test fixtures.

## Run Everhold locally

The application uses HTML, CSS, JavaScript modules, browser storage and a service worker. It has no runtime package dependencies.

**Requirements:** Git and Node.js 20 or later.

```bash
git clone https://github.com/Tahdaikhhui/Everhold.git
cd Everhold
npm install
npm run build
npm start
```

Open **http://localhost:8080** in your browser.

Run the automated test suite:

```bash
npm test
```

The GitHub CI workflow also exercises Chromium browser interactions using Playwright, including theme switching, language selection, preference persistence, mobile navigation and offline reload. See the [test documentation](tests/README.md) and [CI workflow](.github/workflows/ci.yml).

## Typed backend foundation

The repository now includes a separately compiled **Go service candidate** with a PostgreSQL adapter, forced row-level security, external token introspection, bounded requests and revision-checked writes. The browser vault module is migrated to strict TypeScript and compiled into JavaScript for GitHub Pages. A single-node private file adapter remains available for development. It is not deployed, has no configured identity provider, and is not connected to the browser application. It does not yet provide verified guardian collaboration or notifications.

[Explore the Go backend, configuration and test instructions](backend/README.md).

## From an idea to responsible infrastructure

| Direction | Focus |
| :--- | :--- |
| **Now — encrypted local workspace candidate** | Review the encrypted vault candidate and improve accessibility, translations, portability and offline reliability. |
| **Trust foundation** | Research with diverse communities, independent threat-model review, accessibility audits and country-pack foundations. |
| **Production candidate** | Secure authentication and recovery, encrypted information, verified guardian consent, revocation, human-confirmed activation and independent review. |
| **Long-term ecosystem** | Open protocol interoperability, self-hosted deployments and carefully governed institutional integrations. |

These are development goals, not shipped features or promised dates. Real sensitive information must not be invited until the applicable security, privacy, legal and accessibility requirements are met.

[**Read the full development roadmap →**](docs/ROADMAP.md)

## Principles we will not compromise

- **Human dignity:** people are participants in their own continuity, not objects of surveillance.
- **Consent and limited access:** trusted relationships never imply unlimited authority.
- **Privacy by design:** no hidden tracking, no unnecessary collection, no advertising-based model.
- **Accessibility and inclusion:** the experience must serve people across languages, abilities and devices.
- **Portability and transparency:** users should be able to understand, export and delete their information.
- **Honesty about limitations:** software must never claim protections, legal authority or emergency capabilities it does not provide.

Everhold does not replace wills, powers of attorney, medical directives, qualified professionals or emergency services.

## Project library

| Area | Documentation |
| :--- | :--- |
| Product and design | [Product requirements](docs/PRODUCT_REQUIREMENTS.md) · [Brand](docs/BRAND.md) · [Changelog](CHANGELOG.md) |
| Engineering | [Architecture](docs/ARCHITECTURE.md) · [Protocol](docs/PROTOCOL.md) · [Activation](docs/ACTIVATION.md) · [Tests](tests/README.md) |
| Trust and safety | [Security policy](SECURITY.md) · [Threat model](docs/THREAT_MODEL.md) · [Privacy](PRIVACY.md) · [Legal readiness](docs/LEGAL_READINESS.md) |
| Global inclusion | [Accessibility](docs/ACCESSIBILITY.md) · [Localization](docs/LOCALIZATION.md) · [Research plan](docs/RESEARCH_PLAN.md) |
| Community | [Contributing](CONTRIBUTING.md) · [Governance](GOVERNANCE.md) · [Code of Conduct](CODE_OF_CONDUCT.md) |

## License

The core project is licensed under **AGPL-3.0-or-later**. The protocol specification is licensed under **CC BY 4.0**, unless otherwise stated. Future SDKs and integration libraries may use Apache-2.0 when explicitly marked.

See [LICENSE](LICENSE) and the [contribution policy](CONTRIBUTING.md).

---

<div align="center">

<img src="assets/img/logo-mark.svg" alt="" width="64" />

### Hold what matters. Protect who depends on you. Continue with dignity.

*We cannot control every interruption in life. We can choose to prepare for one another.*

[**Explore Everhold**](https://tahdaikhhui.github.io/Everhold/) · [**Contribute to the mission**](#build-with-us) · [**Star the project**](https://github.com/Tahdaikhhui/Everhold)

**Built in the open. Designed for human continuity.**

</div>
