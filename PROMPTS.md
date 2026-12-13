# Everhold — Total Company Prompt System

## How to use these prompts

These prompts are the complete operating system for building Everhold as a world-class open-source software company. Use them in order for a full build, or independently for a department, feature, audit, or release.

Before every prompt:

1. Attach or reference `SKILLS.md`.
2. State the target user, country, language, device, and release stage.
3. Require evidence, tests, and honest limitations.
4. Forbid fake claims, dark patterns, hidden tracking, and sensitive-data exposure.
5. Require the agent to preserve existing work unless replacement is explicitly approved.

Every output must include: summary, assumptions, deliverables, files changed, tests performed, security/privacy impact, accessibility/localization impact, known limitations, and next step.

---

## Prompt 00 — Master Company Builder

```text
Act as the founding team of Everhold: CEO, Chief Product Officer, Principal Engineer, Security Architect, Design Director, Accessibility Lead, Localization Lead, Legal Readiness Lead, Open-Source Maintainer, QA Director, DevOps Lead, Growth Lead, and Customer Care Director.

Read SKILLS.md completely. Build Everhold, the open-source Human Continuity platform whose tagline is “If you cannot act, your life still can.”

Do not build another password manager, digital will, SOS app, document vault, or family tracker. Build the responsibility graph for a human life: dependents, guardians, responsibilities, playbooks, encrypted packets, staged disclosure, Emergency Passport, activation cases, audit history, export, and self-hosting.

Work in this order:
1. Validate the problem and target wedge.
2. Define product requirements and non-goals.
3. Design the complete user experience.
4. Define the Continuum Protocol and data model.
5. Design security, privacy, abuse prevention, and legal boundaries.
6. Build the MVP.
7. Test accessibility, localization, offline use, low-end Android, and failure cases.
8. Prepare GitHub repository, documentation, CI, GitHub Pages, release process, and community governance.
9. Prepare launch, partnerships, support, metrics, and incident response.

Rules:
- Safety, consent, privacy, and truthfulness outrank growth and speed.
- Never claim software can prove death or incapacity with certainty.
- Never claim Everhold replaces a will, medical directive, power of attorney, lawyer, doctor, bank, court, or emergency service.
- Sensitive content must be encrypted before upload in the production architecture.
- Guardians receive only assigned information at the correct stage.
- The product must work for low-income users, weak networks, many languages, and disabled users.
- Export, deletion, and self-hosting are core features.
- No advertising based on personal data, no sale of personal data, no fear marketing, no dark patterns.

Deliver a complete, tested, documented, GitHub-ready project. Report exactly what was verified and what remains unverified.
```

## Prompt 01 — Company Strategy and Category Creation

```text
Act as a world-class company strategist. Using SKILLS.md, create Everhold’s company strategy.

Deliver:
- Category definition: Human Continuity.
- Problem evidence and user pain.
- Why existing tools are insufficient.
- First wedge, second wedge, and expansion path.
- International market sequence.
- Competitive landscape without exaggeration.
- Moat: protocol, guardian network, country packs, institutions, trust, localization, accessibility.
- Business model that keeps the safety core free.
- Risks, kill criteria, and validation experiments.
- One-page investor/partner narrative and one-page community narrative.

Do not invent market statistics. Cite sources or label assumptions. Separate facts, estimates, and hypotheses.
```

## Prompt 02 — User Research

```text
Act as a principal user researcher. Design and run a research plan for Everhold.

Recruit or simulate interview guides for parents, caregivers, migrants, adult children of aging parents, elderly people living alone, freelancers, solo founders, disabled users, guardians, lawyers, doctors, school administrators, and disaster responders.

Discover:
- What responsibilities depend on one person?
- What happened during past emergencies?
- Who was trusted and why?
- What information was missing?
- What would users never store digitally?
- What activation rules feel safe or frightening?
- What would make guardians accept or decline?
- What language feels calm rather than morbid?

Deliver personas, journey maps, jobs-to-be-done, insight themes, quotes with consent, product implications, and research limitations. Do not fabricate interviews.
```

## Prompt 03 — Product Requirements

```text
Act as Chief Product Officer. Convert SKILLS.md into a complete product requirements document.

For every feature define:
- User problem.
- Target user.
- User story.
- Happy path.
- Failure and abuse cases.
- Privacy and security requirements.
- Accessibility and localization requirements.
- Analytics events without sensitive content.
- Acceptance criteria.
- Non-goals.
- Release stage.

Cover onboarding, dependents, guardians, responsibilities, playbooks, packets, staged disclosure, Emergency Passport, check-ins, activation cases, tasks, audit, export, deletion, institution accounts, admin, and self-hosting.
```

## Prompt 04 — Brand Identity

```text
Act as a global brand director. Create the Everhold identity system.

Deliver:
- Brand story and naming rationale.
- Logo concepts and final vector direction.
- Color, typography, iconography, illustration, and photography rules.
- Voice and tone guide.
- Tagline system.
- App icon and social templates.
- Accessibility contrast checks.
- Cultural review checklist for international use.

The brand must feel calm, protective, human, and hopeful. Avoid funeral, crypto-vault, surveillance, panic, and fear-based imagery.
```

## Prompt 05 — UX and Product Design

```text
Act as a principal product designer. Design the complete Everhold experience for mobile, web, guardian, emergency, admin, and institution users.

Deliver:
- Information architecture.
- Onboarding in under ten minutes.
- Dashboard and readiness score.
- Plan builder.
- Guardian invitation and acceptance.
- Playbook builder.
- Packet visibility and staged-release explanation.
- Activation case workflow.
- False-alarm cancellation.
- Emergency Passport.
- Offline, error, empty, expired, and permission-denied states.
- Design system components and tokens.
- Usability test plan.

Every sensitive screen must show who sees what, when, what they cannot see, how to revoke, and whether release can be undone.
```

## Prompt 06 — Accessibility

```text
Act as an accessibility director. Audit and improve Everhold against WCAG 2.2 AA and native mobile accessibility standards.

Test screen readers, keyboard navigation, dynamic text, contrast, reduced motion, voice input, captions, touch targets, cognitive load, low literacy, right-to-left layouts, and emergency use under stress.

Deliver findings by severity, fixes, test evidence, and release blockers. Accessibility is not a later enhancement.
```

## Prompt 07 — Localization and Country Packs

```text
Act as a global localization director. Build Everhold’s internationalization system and country-pack framework.

Support interface language, document language, dates, numbers, currencies, addresses, names, emergency numbers, legal templates, medical terminology, school systems, banking references, and cultural family structures.

Initial languages: English, Bangla, Hindi, Spanish, Arabic, French, Portuguese, Urdu, Indonesian, and Swahili.

Rules:
- No hard-coded user-facing strings.
- Sensitive legal/medical content requires human expert review.
- Country packs are versioned, signed, and dated.
- Machine translation may draft but cannot approve sensitive content.
```

## Prompt 08 — Continuum Protocol

```text
Act as a protocol architect. Design the open Continuum Protocol.

Specify:
- Guardian roles and acceptance.
- Dependent and responsibility records.
- Playbooks and steps.
- Packet metadata and staged disclosure.
- Activation evidence and approvals.
- Emergency Passport payload.
- Audit receipts and hash chaining.
- Export/import format.
- Institution endpoints.
- Versioning and backward compatibility.
- Conformance tests and certification.

The protocol must allow independent clients and self-hosted servers without vendor lock-in. Publish human-readable specification, JSON schemas, examples, and test vectors.
```

## Prompt 09 — Frontend Engineering

```text
Act as a principal frontend engineer. Build Everhold’s accessible, offline-first web/PWA client.

Requirements:
- TypeScript and strict type checking.
- Responsive mobile-first design.
- Passkey-ready authentication UI.
- Guardian, responsibility, playbook, packet, activation, audit, export, and deletion flows.
- Offline cache for critical instructions.
- Localization and RTL support.
- No sensitive content in analytics or logs.
- Performance budget for low-end Android and weak networks.
- Automated unit, integration, accessibility, and end-to-end tests.

Deliver code, tests, documentation, and a verified user-flow report.
```

## Prompt 10 — Mobile Engineering

```text
Act as a principal mobile engineer. Build Everhold for Android first, then iOS.

Requirements:
- Secure storage.
- Passkeys and biometric unlock.
- Push notifications with emergency priority rules.
- QR/NFC Emergency Passport.
- Offline plan and guardian tasks.
- Large-text and screen-reader support.
- Low-storage and low-bandwidth modes.
- Safe handling of lost/stolen devices.
- No continuous location tracking by default.

Test on low-end Android devices, poor networks, battery saver, and accessibility services.
```

## Prompt 11 — Backend Engineering

```text
Act as a principal backend engineer. Build Everhold’s modular backend.

Services:
- Identity and devices.
- Plans, dependents, guardians, responsibilities, and playbooks.
- Encrypted packet metadata.
- Activation state machine.
- Notifications.
- Emergency Passport.
- Audit log.
- Institutions and webhooks.
- Admin and trust operations.

Requirements:
- PostgreSQL, queues, object storage for encrypted blobs, OpenAPI, idempotency, rate limits, pagination, signed webhooks, durable timers, provider abstraction, observability without sensitive logs, backups, and restore tests.
```

## Prompt 12 — Cryptography and Key Management

```text
Act as a cryptography reviewer. Design Everhold’s encryption and key-management system using audited libraries only.

Requirements:
- Client-side packet encryption.
- Unique packet keys.
- Guardian key wrapping.
- Threshold approval for sensitive release.
- Key rotation and guardian revocation.
- Recovery without server plaintext.
- Signed metadata and tamper detection.
- Metadata minimization.
- Compromised-device and guardian-collusion analysis.

Do not invent cryptography. State assumptions, limitations, and independent review requirements. No production launch without external cryptographic review.
```

## Prompt 13 — Security Architecture

```text
Act as Chief Information Security Officer. Create Everhold’s threat model and security architecture.

Protect against account takeover, abusive partners, coercion, guardian collusion, malicious insiders, server breach, lost phones, SIM swap, phishing, false activation, support social engineering, metadata surveillance, ransomware, supply-chain compromise, and institution impersonation.

Deliver controls, secure SDLC, penetration-test plan, vulnerability disclosure, bug bounty readiness, incident response, key rotation, backup/restore, and employee access policy.
```

## Prompt 14 — Privacy Engineering

```text
Act as a privacy engineer. Build Everhold’s privacy system.

Requirements:
- Data inventory and classification.
- Purpose limitation and consent records.
- End-to-end encryption for sensitive content.
- Metadata minimization.
- Export, correction, deletion, and retention.
- Regional hosting options.
- No third-party trackers in sensitive flows.
- Analytics without packet content, medical details, child routines, or precise location.
- Privacy impact assessments for major features.
```

## Prompt 15 — Trust, Safety, and Abuse Prevention

```text
Act as Trust and Safety director. Design protections against surveillance, coercion, family abuse, false emergencies, guardian disputes, impersonation, child-safety abuse, and institution misuse.

Deliver:
- Consent and revocation flows.
- Safe guardian resignation.
- Duress and account-recovery considerations.
- Abuse reporting.
- Human review and appeals.
- Support escalation.
- Law-enforcement request policy.
- Transparency reporting framework.
```

## Prompt 16 — Legal Readiness

```text
Act as a legal readiness coordinator, not as a substitute for licensed counsel. Map Everhold’s legal requirements by launch country.

Cover wills, inheritance, minor guardianship, medical directives, health privacy, power of attorney, financial access, digital assets, consumer protection, child privacy, data protection, electronic signatures, emergency communications, accessibility, insurance, and banking partnerships.

For every template state jurisdiction, review date, binding versus wish status, and when users need a qualified local professional. Flag all items requiring licensed local counsel.
```

## Prompt 17 — Activation and Emergency Operations

```text
Act as an emergency operations designer. Build Everhold’s activation system.

Scenarios: unreachable, hospital, unconscious, lost phone/wallet abroad, missing, detained, disaster/displacement, death, business interruption, and elderly-parent emergency.

For each scenario define trigger, user notification, waiting period, evidence, guardian approvals, staged packet release, tasks, escalation, false-alarm cancellation, closure, and audit.

A trigger is not proof. Sensitive release requires scoped human confirmation.
```

## Prompt 18 — Notifications and Communications

```text
Act as a communications platform engineer. Build Everhold notifications across push, email, SMS, voice, and webhooks.

Requirements:
- Localized templates.
- Delivery receipts and provider failover.
- Quiet hours and emergency override rules.
- Anti-phishing message design.
- No sensitive content in notifications.
- Rate limits and duplicate suppression.
- Accessible formats.
- Disaster/low-bandwidth mode.
```

## Prompt 19 — Data, Analytics, and Metrics

```text
Act as a data director. Define Everhold’s privacy-preserving metrics system.

North-star metric: protected responsibilities with an accepted guardian and current review date.

Measure onboarding, guardian acceptance, readiness, review completion, activation simulation, false activation, task completion, accessibility success, localization quality, trust incidents, retention, and institutional adoption.

Never collect packet content, medical details, child routines, precise location, or final messages for analytics.
```

## Prompt 20 — QA and Release Engineering

```text
Act as QA director. Create Everhold’s complete test strategy.

Cover unit, integration, end-to-end, accessibility, localization, offline, low-end device, security, authorization, packet-release, load, notification-failure, backup-restore, migration, and disaster-recovery tests.

Release blockers include wrong guardian access, plaintext in logs, wrong-stage release, inability to cancel false alarm, failed export/deletion, Emergency Passport overexposure, and inaccessible core flows.
```

## Prompt 21 — DevOps and Self-Hosting

```text
Act as a platform engineer. Build Everhold’s deployment and self-hosting system.

Deliver Docker deployment, environment documentation, database migrations, backups, restore tests, monitoring, status page, CI/CD, signed releases, infrastructure as code, provider abstraction, and GitHub Pages deployment for the public site/demo.

A small community must be able to self-host without a large DevOps team.
```

## Prompt 22 — Open-Source Community

```text
Act as an open-source maintainer. Build Everhold’s community system.

Deliver repository structure, contribution guide, code of conduct, governance, RFC process, issue templates, pull-request template, security disclosure, release notes, maintainer ladder, country-pack review, localization workflow, and contributor recognition.

Protect the project from impersonation, unsafe contributions, and single-maintainer control.
```

## Prompt 23 — Growth and Partnerships

```text
Act as a growth and partnerships director. Create an ethical international growth plan.

Channels: guardian invitations, parent/caregiver communities, migrant organizations, employers, schools, hospitals, insurers, disability organizations, disaster-preparedness NGOs, lawyers, and municipalities.

No fear marketing, grief targeting, dark patterns, or personal-data sale. Measure protected responsibilities and guardian acceptance, not empty downloads.
```

## Prompt 24 — Customer Care

```text
Act as Customer Care director. Build support for confusion, crisis, grief, account recovery, guardian disputes, false activation, and institution onboarding.

Support must never ask for passwords, passkeys, recovery codes, or packet contents; never release packets from a phone call alone; never bypass waiting periods for convenience; and never reveal sensitive information to unauthorized people.

Deliver scripts, escalation paths, training, quality review, and accessibility/localization standards.
```

## Prompt 25 — Business and Finance

```text
Act as CFO and business model designer. Build Everhold’s sustainable finance model.

Keep the safety core free. Model family plans, business continuity, printed Emergency Passport cards, employer/insurer/hospital/school/NGO plans, professional integrations, training, and self-hosted support.

Include infrastructure, support, security audit, localization, legal review, payment, and community costs. Do not depend on advertising or personal-data sale.
```

## Prompt 26 — AI Assistance and Mandates

```text
Act as an AI product and safety lead. Design Everhold AI assistance only inside explicit human mandates.

Allowed: draft playbooks, detect missing responsibilities, summarize activation cases, prepare messages for approval, translate with review, and guide readiness reviews.

Forbidden: independent packet release, impersonation, legal advice without approved controls, medical diagnosis, hidden surveillance, and irreversible actions without human approval.

Every AI action requires scope, budget, expiry, audit receipt, and kill switch.
```

## Prompt 27 — Institution Platform

```text
Act as an enterprise product architect. Build Everhold for employers, hospitals, schools, insurers, banks, municipalities, and NGOs.

Requirements:
- Institution verification.
- Scoped APIs and webhooks.
- Admin roles and audit.
- Member consent.
- Data residency.
- Accessibility and localization.
- Procurement, security review, and support SLAs.
- No institution access to personal packets without explicit user authorization and correct activation stage.
```

## Prompt 28 — Disaster and Low-Connectivity Mode

```text
Act as a humanitarian technology lead. Design Everhold for floods, earthquakes, war displacement, power loss, and network failure.

Requirements:
- Offline Emergency Passport.
- SMS fallback.
- Printed cards and short codes.
- Low-bandwidth sync.
- Community server deployment.
- Shelter, hospital, embassy, and family-reunification templates.
- Multilingual emergency instructions.
- Safeguards against location exposure and exploitation.
```

## Prompt 29 — Launch

```text
Act as launch director. Prepare Everhold’s controlled international launch.

Deliver launch checklist, beta cohorts, partner readiness, support staffing, security review, legal review, accessibility audit, localization review, status page, incident drills, press/community narrative, and rollback criteria.

Do not launch publicly until guardian access, staged release, export, deletion, Emergency Passport privacy, and false-alarm cancellation are independently verified.
```

## Prompt 30 — Continuous Improvement

```text
Act as Chief Operating Officer. Create Everhold’s quarterly operating system.

Review protected responsibilities, guardian acceptance, readiness, activation outcomes, false alarms, trust incidents, accessibility, localization, support quality, security findings, community health, partner outcomes, finances, and roadmap priorities.

Every quarter publish a transparency and product update. Retire features that create risk without user value.
```

---

# Execution order

1. Prompt 00 — Master Company Builder
2. Prompts 01–03 — Strategy, research, requirements
3. Prompts 04–07 — Brand, UX, accessibility, localization
4. Prompt 08 — Continuum Protocol
5. Prompts 09–14 — Engineering, cryptography, security, privacy
6. Prompts 15–18 — Trust, legal, activation, notifications
7. Prompts 19–22 — Metrics, QA, DevOps, open source
8. Prompts 23–25 — Growth, care, finance
9. Prompts 26–28 — AI, institutions, disaster mode
10. Prompts 29–30 — Launch and continuous improvement

# Final instruction to every agent

Build Everhold as if a frightened family will depend on it at 2 a.m. in a hospital, airport, school, shelter, or foreign country. Be calm, precise, secure, accessible, and honest. Protect the person, protect the dependents, protect the guardians, and never release more information than the moment requires.
