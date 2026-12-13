# EVERHOLD — SKILLS.md

## The Human Continuity Company

**Product name:** **Everhold**  
**Open protocol:** **Continuum Protocol**  
**Tagline:** **If you cannot act, your life still can.**  
**Mission:** To make sure no family is left helpless when the person who holds everything together suddenly cannot act.  
**Vision:** A world where every person has a trusted continuity plan, every dependent is protected, and every responsibility can be safely handed to the right human at the right moment.

> Everhold is not a password manager.  
> Everhold is not a digital will.  
> Everhold is not an SOS app.  
> Everhold is the responsibility graph for a human life.

---

# 0. How to use this document

This `SKILLS.md` is the master operating system for building Everhold as a complete software company: product, engineering, design, security, open source, legal readiness, growth, support, quality, and long-term governance.

Any human engineer, designer, product manager, security reviewer, translator, community maintainer, or AI coding agent working on Everhold must read this document before making product or technical decisions.

## 0.1 Authority order

When instructions conflict, use this order:

1. User safety, consent, privacy, and legal obligations.
2. This `SKILLS.md`.
3. Approved architecture decision records in `docs/adr/`.
4. Product requirements in `docs/prd/`.
5. Issue or task instructions.
6. Personal preference.

Never sacrifice safety, privacy, or truthfulness for speed, growth, or visual polish.

## 0.2 Definition of done

A feature is not done because code exists. A feature is done only when:

- The user problem is clearly stated.
- The happy path works.
- Failure, offline, expired-session, permission-denied, and abuse cases are handled.
- Accessibility is tested.
- Privacy and security impact are reviewed.
- Analytics events are defined without collecting sensitive content.
- Tests pass.
- Documentation is updated.
- The feature can be disabled or rolled back safely.
- A real user flow has been tested on the target device class.

## 0.3 Non-negotiable product truths

- Everhold coordinates responsibilities; it does not magically create legal authority.
- Everhold must never claim to replace a will, medical directive, power of attorney, guardian appointment, lawyer, doctor, insurer, bank, court, or emergency service.
- Everhold must never promise that software can prove death, incapacity, disappearance, or intent with certainty.
- Everhold must prefer staged disclosure over all-or-nothing access.
- Everhold must prefer human confirmation over automated release for sensitive information.
- Everhold must work for low-income users, low-end Android phones, weak networks, many languages, and people with disabilities.
- Everhold must be useful before a crisis, not only during a crisis.
- Everhold must remain exportable and self-hostable. User trust must never depend on vendor lock-in.

---

# 1. Company thesis

## 1.1 The problem

Modern life is distributed across phones, banks, schools, hospitals, employers, landlords, insurers, cloud accounts, subscriptions, businesses, and family obligations. Much of the knowledge required to keep that life running exists only in one person's memory.

When that person is suddenly unavailable, loved ones face two crises at once:

1. The emotional or medical crisis.
2. The operational crisis of not knowing what must be done, where things are, who is responsible, or what authority they have.

Existing tools solve fragments:

- Wills distribute property after death.
- Password managers store credentials.
- Emergency contacts send alerts.
- Cloud legacy tools transfer selected account data.
- Document vaults store files.
- Family locator apps show location.

None coordinates the full set of real-life responsibilities across temporary incapacity, disappearance, travel emergencies, hospitalization, detention, disaster, and death.

## 1.2 The category

Everhold creates the category of **Human Continuity**.

Human Continuity means:

> A person pre-authorizes trusted humans, instructions, documents, and escalation rules so that dependents and responsibilities are protected when that person cannot act.

The core object is not a file. The core object is a **responsibility**.

Every responsibility has:

- A person or thing depending on it.
- An owner.
- A backup owner.
- A trigger.
- A deadline.
- Instructions.
- Required documents or access.
- Proof of completion.
- Escalation rules.

## 1.3 Why now

- Families are more geographically distributed.
- More income, identity, photos, and business operations are digital.
- People travel and migrate more.
- Aging populations need cross-border family coordination.
- Freelancers and solo founders carry business continuity risk personally.
- Climate disasters and political instability create sudden displacement.
- AI agents will increasingly act for people, creating a need for mandates, limits, audit trails, and revocation.
- Open-source infrastructure can earn trust where closed vaults cannot.

## 1.4 Strategic moat

Everhold's moat is not a single feature. It is the combination of:

- The open Continuum Protocol.
- A trusted guardian network.
- Country-specific continuity playbooks.
- Institution integrations.
- Accessibility and localization.
- Security reputation.
- Family readiness habits.
- Community-maintained templates.
- A responsibility graph that becomes more valuable as families and institutions adopt it.

---

# 2. Brand and naming

## 2.1 Name

**Everhold** combines:

- **Ever** — enduring, always present, across time.
- **Hold** — to protect, carry, keep safe, and hold responsibility for someone.

The name should feel calm, human, strong, and trustworthy. It must not feel like a funeral company, crypto vault, surveillance product, or fear-based insurance product.

## 2.2 Protocol name

**Continuum Protocol** is the open standard for:

- Guardian roles.
- Responsibility records.
- Continuity playbooks.
- Staged disclosure.
- Emergency passports.
- Activation evidence.
- Audit receipts.
- Export and interoperability.

The company builds Everhold. The world can build on Continuum.

## 2.3 Brand voice

Everhold speaks with:

- Calm confidence.
- Plain language.
- Respect for grief and fear.
- No panic marketing.
- No exaggerated claims.
- No dark patterns.
- No guilt-based conversion.

Good copy:

- “Prepare once. Protect the people who depend on you.”
- “Your sister receives only the instructions she needs.”
- “Nothing is released until your rules are met.”
- “Review your plan in ten minutes.”

Bad copy:

- “What if you die tonight?”
- “Your family will be destroyed without Everhold.”
- “Guaranteed access after death.”
- “We legally transfer everything automatically.”

## 2.4 Visual identity

- Primary feeling: dawn after a storm; protection without fear.
- Core colors: deep ink navy, warm ivory, soft gold, calm teal.
- Avoid funeral black as the dominant brand color.
- Use human photography or illustration with dignity and diversity.
- Never use imagery of corpses, panic, disaster victims, or crying children for marketing.
- Logo concept: two protective arcs forming an open circle and a subtle “E” or held point of light.
- The logo must work at 16×16 pixels, in monochrome, and as an app icon.

---

# 3. Target users

## 3.1 Primary users

### Parents and caregivers

Need: child pickup, school, medicine, guardianship wishes, documents, family contacts.

### Adult children of aging parents

Need: medical information, bills, local helpers, emergency coordination across distance.

### Migrants and diaspora families

Need: cross-border documents, remittances, dependents, embassy contacts, property, family instructions.

### Freelancers, creators, and solo founders

Need: client notification, business accounts, income, subscriptions, project handover, tax and legal contacts.

### Travelers and field workers

Need: temporary check-ins, emergency passport, embassy, insurance, lost-phone recovery, family notification.

### People with chronic illness or disability

Need: medical wishes, caregivers, medicine, equipment, benefits, accessible communication.

### Elderly people living alone

Need: check-ins, trusted neighbors, bills, medicine, home access instructions, family escalation.

## 3.2 Secondary users

- Guardians and family coordinators.
- Employers offering continuity benefits.
- Insurers and banks.
- Hospitals and clinics.
- Schools and universities.
- NGOs and disaster-response organizations.
- Lawyers, notaries, and estate planners.
- Governments and municipalities.
- Developers building on Continuum Protocol.

## 3.3 Anti-personas

Everhold must not optimize for:

- Surveillance of spouses, children, employees, or elderly parents.
- Coercive family control.
- Secret monitoring.
- Crypto speculation.
- Fear-based sales.
- Users seeking to bypass courts, banks, or lawful inheritance processes.

---

# 4. Core product model

## 4.1 Main objects

### Person

The account holder whose continuity plan is being created.

### Dependent

A child, elderly parent, partner, pet, business, property, or other responsibility that depends on the person.

### Guardian

A trusted human assigned to one or more roles. A guardian is not automatically entitled to all information.

### Responsibility

A concrete obligation that must continue if the person cannot act.

Examples:

- Collect daughter from school by 4 p.m.
- Give father insulin at 8 p.m.
- Feed cat daily.
- Pay rent by the fifth day of the month.
- Notify employer within 24 hours.
- Pause client projects and send status update.
- Contact embassy if missing abroad.

### Playbook

A scenario-specific sequence of tasks, messages, documents, approvals, and escalations.

### Packet

An encrypted bundle of information intended for a specific guardian, role, scenario, and release stage.

### Trigger

An event or condition that starts a review or escalation. A trigger is not proof by itself.

### Activation case

A formal workflow opened when a trigger occurs. It records evidence, approvals, notifications, released packets, tasks, and completion.

### Emergency Passport

A limited, user-selected set of life-critical information available through QR, NFC, lock screen, printed card, or short code.

### Readiness score

A measure of plan completeness and freshness. It must guide improvement, not shame the user.

## 4.2 Guardian roles

Default roles:

- Emergency Coordinator
- Child Guardian
- Medical Guardian
- Finance Guardian
- Home Guardian
- Pet Guardian
- Business Guardian
- Digital Guardian
- Legal Contact
- Community Guardian

Rules:

- A guardian must accept the role.
- A guardian can decline or resign.
- A guardian sees only assigned responsibilities and packets.
- Sensitive packets may require multiple guardians.
- The user can revoke a guardian at any time while competent and authenticated.
- Guardian changes require strong authentication and create an audit event.
- The system must warn when one person holds too many critical roles.

## 4.3 Scenarios

Initial scenario templates:

1. I am unreachable.
2. I am in hospital.
3. I am unconscious or cannot communicate.
4. I lost my phone or wallet while travelling.
5. I am missing.
6. I am detained or cannot contact family.
7. Natural disaster or forced displacement.
8. I have died.
9. My business cannot operate.
10. My elderly parent needs urgent help.

Each scenario defines:

- First notification.
- Waiting period.
- Evidence required.
- Guardian approvals required.
- Packets released at each stage.
- Tasks created.
- Escalation path.
- Cancellation or false-alarm path.
- Closure requirements.

## 4.4 Staged disclosure

Everhold uses stages instead of binary access.

### Stage 0 — Normal

Guardians know they have a role but cannot see sensitive content.

### Stage 1 — Concern

A missed check-in or guardian report notifies selected people. No sensitive packet is released.

### Stage 2 — Verified emergency

Evidence and approvals release limited operational instructions: dependents, medicine, school, employer, pets, urgent bills.

### Stage 3 — Extended incapacity

Additional financial, legal, home, and business instructions are released to assigned guardians.

### Stage 4 — Death or permanent incapacity

Final packets, messages, account instructions, and estate coordination information are released according to user rules and applicable law.

Rules:

- Every stage transition is logged.
- Every release is scoped to a person, role, packet, and time.
- Access can expire.
- The user can cancel escalation while able to authenticate.
- False activation must be easy to stop and review.

---

# 5. Product experience

## 5.1 Experience principles

- Calm before clever.
- One decision at a time.
- Plain language before legal or technical language.
- Show who sees what before the user saves.
- Make dangerous actions slow and reversible where possible.
- Make emergency actions fast but scoped.
- Never hide privacy consequences in settings.
- Design for stress, grief, low literacy, low vision, and one-handed use.
- Every screen must answer: What is happening? Who is affected? What happens next?

## 5.2 Onboarding

Onboarding must create value in under ten minutes.

### Step 1 — Who depends on you?

User selects children, partner, parents, pets, business, property, or no dependents yet.

### Step 2 — Who would you trust?

User invites one emergency coordinator and optional role guardians.

### Step 3 — First three responsibilities

Guided templates help create the first responsibilities.

### Step 4 — Emergency Passport

User chooses limited medical and contact information.

### Step 5 — First playbook

Default playbook: “If I am unreachable for 24 hours.”

### Step 6 — Readiness review

Show completed protections and the next smallest improvement.

Rules:

- Do not require document upload during initial onboarding.
- Do not require payment before the first plan exists.
- Do not ask for passwords.
- Explain guardian visibility before sending invitations.
- Allow skip, save draft, and resume.

## 5.3 Main navigation

Mobile-first navigation:

- Home
- Plan
- Guardians
- Playbooks
- Emergency
- Settings

Home shows:

- Readiness score.
- People and responsibilities protected.
- Guardians who accepted.
- Next review date.
- Active travel or check-in mode.
- Important expirations.
- One recommended improvement.

## 5.4 Plan builder

The plan builder supports:

- Guided templates.
- Free-form responsibilities.
- Country and life-stage templates.
- Document location records.
- Account inventory without passwords.
- Bill and subscription inventory.
- Medical and caregiver instructions.
- Business continuity instructions.
- Final messages.
- Funeral or memorial wishes, clearly marked as wishes unless legally formalized.

Every item shows:

- Owner.
- Backup.
- Scenario visibility.
- Sensitivity level.
- Last reviewed date.
- Expiration or review reminder.

## 5.5 Guardian experience

Guardians receive:

- Clear invitation explaining role and limits.
- Ability to accept, decline, or ask questions.
- A simple dashboard of assigned responsibilities.
- Emergency activation instructions.
- Task checklist during a case.
- Secure messaging or contact shortcuts.
- Ability to resign.
- Annual confirmation reminder.

Guardians must not be surprised by hidden obligations.

## 5.6 Emergency experience

Emergency mode must be reachable in two taps or fewer.

Features:

- Call emergency coordinator.
- Show Emergency Passport.
- Start “I need help” flow.
- Start “I cannot reach them” flow.
- Share limited location only with explicit consent or pre-authorized rule.
- Show nearest relevant instructions offline.
- Work with large text, voice, and low bandwidth.

## 5.7 Accessibility

Minimum standard: WCAG 2.2 AA for web; equivalent native accessibility for mobile.

Required:

- Screen-reader labels and logical focus order.
- Dynamic text scaling.
- High contrast mode.
- Reduced motion.
- Voice input where platform supports it.
- Captions and transcripts for media.
- Color never used as the only signal.
- Touch targets at least 44×44 points.
- Plain-language summaries.
- Right-to-left language support.
- Offline access to critical instructions.

Accessibility is a release blocker, not a later enhancement.

## 5.8 Localization

Launch architecture must support:

- English.
- Bangla.
- Hindi.
- Spanish.
- Arabic.
- French.
- Portuguese.
- Urdu.
- Indonesian.
- Swahili.

Rules:

- No hard-coded user-facing strings.
- Dates, numbers, currencies, addresses, and names use locale-aware formatting.
- Legal and medical templates require local expert review.
- Machine translation may draft, but sensitive content requires human review.
- Country packs are versioned and signed.
- Users can choose interface language separately from document language.

---

# 6. MVP scope

## 6.1 MVP goal

Prove that families will create a continuity plan, invite guardians, and return to keep it current.

## 6.2 MVP features

- Account creation with passkeys and email fallback.
- Guardian invitations and role acceptance.
- Dependents and responsibilities.
- Three playbooks: unreachable, hospital, death.
- Encrypted packets with staged release rules.
- Emergency Passport QR and printable card.
- Optional check-in reminders.
- Activation case workflow with guardian approvals.
- Audit log.
- Export encrypted backup.
- English and Bangla interface.
- Android-first PWA or native app, responsive web, and admin console.
- Self-hostable server deployment.

## 6.3 Explicitly out of MVP

- Storing raw passwords or seed phrases.
- Automated legal transfer of assets.
- Continuous location tracking.
- AI agents acting without approval.
- Medical diagnosis.
- Insurance underwriting.
- Public social network.
- Crypto tokens.
- Advertising.
- Selling or sharing personal data.

## 6.4 MVP success criteria

- A new user creates a meaningful plan in under ten minutes.
- At least one guardian accepts.
- A simulated activation completes without support help.
- Users understand who sees what.
- No sensitive plaintext is stored on the server.
- Export and account deletion work.
- The system passes independent security review before public launch.

---

# 7. Product roadmap

## Phase 0 — Research and trust foundation

- Interview parents, caregivers, migrants, elderly users, freelancers, lawyers, doctors, and disaster responders.
- Threat model.
- Legal review in launch countries.
- Prototype guardian invitation and activation.
- Publish open protocol draft.
- Recruit accessibility and localization reviewers.

## Phase 1 — Family continuity MVP

- Guardians, responsibilities, playbooks, packets, Emergency Passport, audit, export.

## Phase 2 — Readiness habit

- Annual family drill.
- Expiration reminders.
- Document freshness checks.
- Guardian reconfirmation.
- Travel mode.
- Elder check-in mode.
- Business continuity templates.

## Phase 3 — Institution network

- Hospitals, schools, employers, insurers, banks, municipalities, NGOs.
- Verified institution endpoints.
- Institution-issued emergency instructions.
- Employer continuity benefit.
- Disaster-response deployment kits.

## Phase 4 — Continuum Protocol ecosystem

- Public SDKs.
- Third-party clients.
- Country pack marketplace with signed community templates.
- Interoperability certification.
- Self-hosted community servers.
- Offline mesh synchronization for disaster areas.

## Phase 5 — Mandated AI assistance

Only after trust, audit, and revocation are proven:

- AI drafts playbooks.
- AI detects missing responsibilities.
- AI summarizes activation cases.
- AI prepares messages for guardian approval.
- AI agents act only inside explicit mandates with budgets, scopes, expiry, and kill switch.

AI must never independently release sensitive packets or impersonate the user.

---

# 8. Business model

## 8.1 Free core

Free forever:

- One personal continuity plan.
- Emergency coordinator.
- Basic responsibilities and playbooks.
- Emergency Passport.
- Export.
- Self-hosting.

Safety must not be paywalled in a way that endangers dependents.

## 8.2 Paid consumer plans

- Family plan with multiple adults and dependents.
- Advanced packets and document storage.
- Business continuity.
- Printed Emergency Passport cards.
- Priority support.
- Annual guided review.
- Additional country packs.

## 8.3 Institutional plans

- Employer benefit.
- Insurer and bank member benefit.
- Hospital discharge continuity.
- University student safety.
- NGO and municipality deployment.
- Disaster preparedness programs.

## 8.4 Professional services

- Lawyer and notary referral integrations.
- Estate-planning coordination.
- Accessibility deployment support.
- Security audits for self-hosted institutions.
- Training and certification.

## 8.5 Forbidden revenue

- Advertising based on personal data.
- Sale of personal, medical, family, or location data.
- Lead generation from grief or emergency events.
- Dark-pattern subscriptions.
- Crypto token speculation.
- Charging guardians to receive emergency instructions.

---

# 9. Open-source strategy

## 9.1 License

Recommended:

- Continuum Protocol specification: CC BY 4.0.
- Core server and clients: AGPL-3.0-or-later.
- SDKs and integration libraries: Apache-2.0.
- Country packs: CC BY-SA 4.0 unless local law requires otherwise.
- Brand and trademarks: reserved to prevent impersonation.

Final license choice requires legal review before public release.

## 9.2 Repository structure

```text
everhold/
  apps/
    web/
    android/
    ios/
    admin/
  services/
    api/
    worker/
    notification/
    activation/
  packages/
    protocol/
    crypto/
    ui/
    i18n/
    country-packs/
    sdk-typescript/
    sdk-python/
  docs/
    adr/
    prd/
    security/
    legal/
    accessibility/
    localization/
  infra/
    docker/
    kubernetes/
    terraform/
  tests/
    e2e/
    security/
    accessibility/
    load/
```

## 9.3 Community governance

- Public roadmap.
- Request-for-comments process for protocol changes.
- Maintainer code of conduct.
- Security disclosure policy.
- Signed releases.
- Reproducible builds where feasible.
- Public dependency and vulnerability policy.
- No single maintainer may unilaterally change release or security policy.
- Country pack maintainers must include local language and subject reviewers.

## 9.4 Contribution rules

Every contribution must include:

- Problem statement.
- User impact.
- Privacy and security impact.
- Accessibility impact.
- Localization impact.
- Tests.
- Documentation.
- Migration or rollback plan when data changes.

---

# 10. Technical architecture

## 10.1 Architecture principles

- Local-first where possible.
- End-to-end encryption for sensitive content.
- Zero-knowledge server design for packets.
- Boring, proven technology.
- Modular monolith first; microservices only when scale or isolation requires them.
- Offline-first mobile experience.
- Explicit state machines for activation.
- Immutable audit events.
- Export and self-hosting from day one.
- No blockchain unless a future requirement proves it necessary.

## 10.2 Recommended stack

### Clients

- TypeScript.
- React or React Native for shared product logic where appropriate.
- Native Android and iOS shells for passkeys, notifications, secure storage, QR/NFC, and accessibility.
- Progressive Web App for low-cost access and self-hosted deployments.

### Backend

- TypeScript or Go API service.
- PostgreSQL for relational data.
- Redis or equivalent for queues, rate limits, and ephemeral state.
- Object storage for encrypted blobs only.
- Background worker for notifications, reminders, expiration, and activation timers.
- OpenAPI specification.
- Webhooks for institutions.

### Infrastructure

- Docker for self-hosting.
- Kubernetes only for large hosted deployments.
- Terraform or equivalent infrastructure as code.
- Cloudflare or equivalent CDN/WAF where appropriate.
- Multi-region backup with tested restore.
- Infrastructure must be reproducible from code.

Technology choices must be recorded in architecture decision records. Do not change stack for fashion.

## 10.3 System components

### Identity service

- Passkeys/WebAuthn.
- Email and phone recovery with strict limits.
- Guardian identity verification levels.
- Device management.
- Session revocation.
- Step-up authentication for sensitive actions.

### Plan service

- Dependents.
- Responsibilities.
- Playbooks.
- Templates.
- Readiness scoring.
- Review reminders.

### Packet service

- Encrypted packet metadata.
- Recipient and stage rules.
- Key wrapping.
- Expiration.
- Release state.
- Access receipts.

### Activation service

- Trigger intake.
- Case state machine.
- Evidence records.
- Guardian approvals.
- Timers and escalation.
- Cancellation.
- Closure.

### Notification service

- Push, email, SMS, voice call, and webhook channels.
- Template localization.
- Delivery receipts.
- Quiet hours and emergency override rules.
- Provider abstraction to avoid lock-in.

### Emergency Passport service

- Minimal public profile.
- Signed QR/NFC payload.
- Revocation.
- Access logging where online.
- Printable card generation.

### Audit service

- Append-only event log.
- Hash chaining.
- User-visible history.
- Guardian-visible scoped history.
- Exportable audit report.

### Admin and trust service

- Abuse reports.
- Institution verification.
- Country pack review.
- Support access with strict authorization and logging.
- No employee access to plaintext packets.

## 10.4 Data classification

### Public

- Marketing content.
- Open protocol documents.
- Public country templates without personal data.

### Internal

- Product analytics aggregates.
- Operational metrics.
- Support ticket metadata.

### Confidential

- Names, contact details, guardian relationships.
- Responsibility titles and schedules.
- Institution affiliations.

### Highly sensitive

- Medical instructions.
- Child routines and school details.
- Home access instructions.
- Financial account inventory.
- Legal documents.
- Final messages.
- Precise location.
- Identity documents.

Highly sensitive content must be end-to-end encrypted whenever feasible.

## 10.5 Encryption design

Requirements:

- Use audited cryptographic libraries. Never invent cryptography.
- Encrypt packets on the client before upload.
- Use unique data-encryption keys per packet.
- Wrap packet keys for authorized guardians and release conditions.
- Support key rotation and guardian revocation.
- Support threshold approval for sensitive release.
- Use Shamir secret sharing or threshold cryptography only after independent review.
- Store recovery material with clear user guidance.
- Protect against malicious server substitution through signed metadata and transparency logs where feasible.
- Metadata minimization: server should learn as little as possible about packet contents and relationships.

Important: Encryption does not solve coercion, compromised devices, guardian collusion, or legal compulsion. Product design must address those risks separately.

## 10.6 Authentication and authorization

- Passkeys preferred.
- Hardware security key support.
- Multi-factor authentication for sensitive changes.
- Role-based and relationship-based authorization.
- Every API request checks actor, role, relationship, scenario stage, and packet scope.
- Guardian access expires by default.
- Support staff cannot impersonate users.
- Administrative actions require dual approval for high-risk operations.
- Session tokens are short-lived, rotated, and revocable.

## 10.7 Activation state machine

States:

```text
draft
concern_reported
notifying_user
waiting_period
evidence_review
guardian_approval
stage_1_released
stage_2_released
stage_3_released
stage_4_released
cancelled_false_alarm
closed_completed
closed_rejected
expired
```

Rules:

- State transitions are explicit and tested.
- Every transition records actor, time, reason, and evidence reference.
- Timers are durable and survive restarts.
- Duplicate triggers merge into one case where appropriate.
- User cancellation is available until irreversible release.
- Released information cannot be unreleased; UI must state this clearly.
- Emergency release must be scoped and time-limited.

## 10.8 Offline design

- Critical plan data cached encrypted on device.
- Emergency Passport available offline.
- Guardian tasks available offline after case download.
- Changes queue and sync with conflict resolution.
- Printed backup card includes coordinator contact and short code.
- Disaster mode reduces bandwidth, images, and background sync.
- SMS fallback for critical notifications where available.

## 10.9 API design

API principles:

- Versioned.
- OpenAPI documented.
- Idempotency keys for mutations.
- Pagination and filtering.
- Rate limits.
- Signed webhooks.
- Scoped institution tokens.
- Audit event for every sensitive read and write.
- No sensitive content in URLs or logs.

Example resources:

```text
/v1/people
/v1/dependents
/v1/guardians
/v1/responsibilities
/v1/playbooks
/v1/packets
/v1/activation-cases
/v1/emergency-passports
/v1/audit-events
/v1/country-packs
```

## 10.10 Data model essentials

Core tables or collections:

- users
- devices
- identities
- dependents
- guardianships
- responsibilities
- responsibility_assignments
- playbooks
- playbook_steps
- packets
- packet_recipients
- packet_release_rules
- activation_cases
- activation_evidence
- activation_approvals
- tasks
- emergency_passports
- notifications
- audit_events
- country_packs
- institutions
- subscriptions

Every record requires:

- UUID.
- Created and updated timestamps.
- Owner or tenant scope.
- Soft-delete or retention state where appropriate.
- Version for optimistic concurrency.
- Audit reference for sensitive changes.

---

# 11. Security program

## 11.1 Threat model

Protect against:

- Account takeover.
- Guardian collusion.
- Abusive partner or family member.
- Coercion.
- Malicious insider.
- Server breach.
- Lost or stolen phone.
- SIM swap.
- Phishing.
- False emergency activation.
- Social engineering of support.
- Metadata surveillance.
- Ransomware.
- Supply-chain compromise.
- Institution impersonation.
- Child safety abuse.

## 11.2 Security controls

- Secure software development lifecycle.
- Threat modeling for every sensitive feature.
- Static and dynamic analysis.
- Dependency scanning and pinned versions.
- Secret scanning.
- Signed commits and releases.
- Least-privilege infrastructure access.
- Hardware keys for production administrators.
- Encryption in transit and at rest.
- Backups encrypted and restore-tested.
- Rate limiting and abuse detection.
- Security headers and content security policy.
- Input validation and output encoding.
- Audit logs protected from tampering.
- Vulnerability disclosure and bug bounty when mature.

## 11.3 Support security

Support must never:

- Ask for passwords, passkeys, recovery codes, or packet contents.
- Release packets based on a phone call alone.
- Change guardians without strong verification.
- Bypass waiting periods for convenience.
- Reveal whether a sensitive packet exists to unauthorized people.

Support scripts require security review.

## 11.4 Incident response

Maintain:

- Incident commander rotation.
- Severity definitions.
- User notification templates.
- Regulator notification process.
- Evidence preservation.
- Key rotation playbooks.
- Guardian notification process.
- Public post-incident report policy.

Practice incident response at least twice per year.

## 11.5 Privacy engineering

- Data minimization.
- Purpose limitation.
- Consent records.
- Export and deletion.
- Retention schedules.
- Regional data residency options.
- No third-party trackers in sensitive flows.
- Analytics must not collect packet content, medical details, child routines, or precise location.
- Privacy impact assessment for every major feature.

---

# 12. Legal and ethical readiness

Everhold requires local legal review before launch in each country.

Areas:

- Wills and inheritance.
- Guardianship of minors.
- Medical directives and health privacy.
- Power of attorney.
- Financial account access.
- Digital asset inheritance.
- Consumer protection.
- Child privacy.
- Data protection.
- Electronic signatures.
- Emergency communications.
- Insurance and banking partnerships.
- Accessibility obligations.

Rules:

- Templates must state jurisdiction and last review date.
- Templates must distinguish wishes from legally binding documents.
- Users must be directed to qualified local professionals for legal formalization.
- Everhold must not provide legal advice through AI without approved jurisdiction-specific controls.
- Country packs cannot launch with only machine-translated legal content.

Ethical rules:

- No manipulation of grief.
- No surveillance disguised as care.
- No coercive guardian enrollment.
- No discrimination in emergency prioritization.
- Human review for high-impact automated decisions.
- Clear appeal and correction paths.

---

# 13. Engineering standards

## 13.1 Code quality

- Type safety enabled.
- Linting and formatting automated.
- Small, reviewable pull requests.
- No unreviewed production changes.
- No secrets in code, logs, tickets, or chat.
- Feature flags for risky releases.
- Database migrations are reversible or have a documented recovery plan.
- Public APIs are backward compatible within a major version.
- Error messages are helpful without leaking sensitive information.

## 13.2 Testing

Required test layers:

- Unit tests for business rules.
- Integration tests for API and database.
- End-to-end tests for onboarding, guardian acceptance, activation, cancellation, export, and deletion.
- Accessibility tests.
- Localization snapshot tests.
- Offline and poor-network tests.
- Security tests for authorization and packet release.
- Load tests for notification and activation spikes.
- Disaster recovery tests.
- Manual testing on low-end Android devices.

Critical release blockers:

- Guardian can access unassigned packet.
- Packet plaintext appears in logs or analytics.
- Activation releases wrong stage.
- User cannot cancel false alarm before release.
- Export or deletion fails.
- Emergency Passport exposes unselected information.
- Accessibility prevents completion of core flow.

## 13.3 Reliability

Service objectives:

- Emergency Passport read availability: 99.95% target.
- Activation notification initiation: under 60 seconds after approved trigger.
- Core API availability: 99.9% target.
- Backup restore tested quarterly.
- Status page with honest incident communication.
- Graceful degradation when SMS, push, or email providers fail.

Reliability work must include provider failover and queue replay protection.

## 13.4 Observability

Measure:

- API latency and errors.
- Queue depth.
- Notification delivery.
- Activation state duration.
- Packet release failures.
- Guardian invitation acceptance.
- Client crash rate.
- Offline sync conflicts.

Never log:

- Packet plaintext.
- Medical details.
- Child routines.
- Precise location.
- Passwords, tokens, keys, or recovery codes.
- Final messages.

## 13.5 Release process

- Semantic versioning.
- Signed release artifacts.
- Changelog in plain language.
- Staged rollout.
- Automated rollback criteria.
- Database migration review.
- Security review for sensitive changes.
- Accessibility and localization checks.
- Support briefing before major changes.

---

# 14. Design system

## 14.1 Design principles

- Calm, warm, and trustworthy.
- Large readable type.
- Clear hierarchy.
- Generous spacing.
- Minimal decoration in emergency flows.
- Human language.
- Visible privacy scope.
- Consistent guardian and stage indicators.

## 14.2 Components

Build and document:

- Buttons and emergency actions.
- Guardian role cards.
- Responsibility cards.
- Stage indicator.
- Sensitivity badge.
- Readiness meter.
- Timeline.
- Approval panel.
- Packet release warning.
- Empty states.
- Error and offline states.
- Printable Emergency Passport.

## 14.3 Content design

Every sensitive screen must state:

- Who can see this.
- When they can see it.
- What they cannot see.
- How to change or revoke it.
- Whether release can be undone.

Avoid jargon such as “threshold cryptography” in consumer UI. Explain the human meaning:

> “Two of your three guardians must approve before this packet opens.”

---

# 15. Growth and distribution

## 15.1 Growth principle

Everhold grows through trust and family invitation, not fear or viral manipulation.

Natural loops:

- User invites guardians.
- Guardians create their own plans.
- Parents invite adult children.
- Adult children invite parents.
- Employers offer family benefit.
- Schools encourage emergency continuity.
- Hospitals offer discharge planning.
- Community organizations run readiness days.

## 15.2 Launch wedge

Recommended first wedge:

**Parents and caregivers who travel, migrate, or work away from home.**

Message:

> “If something happens while you are away, the right person knows exactly what to do.”

Second wedge:

**Adult children coordinating care for aging parents across cities or countries.**

Third wedge:

**Freelancers and solo founders protecting clients, income, and family.**

## 15.3 Partnerships

Priority partners:

- Parent and caregiver communities.
- Migrant and diaspora organizations.
- Employers with distributed workers.
- Insurers.
- Hospitals and clinics.
- Schools.
- Disability organizations.
- Disaster-preparedness NGOs.
- Lawyers and estate planners.
- Municipal emergency programs.

Partners must not receive personal data without explicit user consent and a documented purpose.

## 15.4 Content strategy

Create practical, non-fear-based content:

- Family emergency readiness checklist.
- What every guardian should know.
- Travel continuity plan.
- Aging-parent coordination guide.
- Freelancer business continuity guide.
- Document inventory template.
- Annual family drill guide.

Content must be reviewed for legal, medical, and cultural accuracy.

---

# 16. Metrics

## 16.1 North-star metric

**Protected responsibilities with an accepted guardian and a current review date.**

This measures real protection, not downloads.

## 16.2 Product metrics

- Plan creation completion.
- Time to first responsibility.
- Guardian invitation acceptance rate.
- Percentage of responsibilities with backup guardian.
- Readiness score distribution.
- Annual review completion.
- Emergency Passport creation.
- Simulated activation completion.
- False activation rate.
- Activation task completion time.
- Export usage.
- Account deletion completion.

## 16.3 Trust metrics

- Security incidents.
- Unauthorized access attempts blocked.
- Support social-engineering attempts.
- Packet release disputes.
- Guardian resignation rate.
- User understanding of visibility rules.
- Accessibility task success.
- Localization quality reports.

## 16.4 Business metrics

- Free-to-family conversion.
- Institutional contracts.
- Retention after annual review.
- Support cost per active family.
- Infrastructure cost per protected responsibility.
- Partner-sponsored plans.

Never optimize for time spent in app. Everhold should be quiet when life is normal and excellent when life is not.

---

# 17. Company operating model

## 17.1 Core teams

### Product

Owns user problems, roadmap, research, metrics, and launch decisions.

### Design and content

Owns UX, accessibility, localization, brand, and plain-language communication.

### Engineering

Owns clients, backend, protocol, infrastructure, reliability, and developer experience.

### Security and privacy

Owns threat modeling, cryptography review, incident response, privacy engineering, and audits.

### Trust and safety

Owns abuse prevention, guardian disputes, institution verification, and support escalation.

### Legal and policy

Owns country readiness, templates, partnerships, and regulatory obligations.

### Community and open source

Owns contributors, country packs, documentation, governance, and ecosystem health.

### Support and care

Owns human help during confusion, crisis, grief, and account recovery. Support quality is a core product feature.

## 17.2 Decision records

Major decisions require an architecture or product decision record containing:

- Context.
- Options considered.
- Decision.
- Consequences.
- Security and privacy impact.
- Review date.

## 17.3 Meeting and communication rules

- Write decisions down.
- Default to asynchronous communication across time zones.
- No sensitive user data in general chat.
- Incident communication is factual, timely, and blame-free.
- Public roadmap updates monthly.
- Security and accessibility reviews are scheduled before launch, not after.

## 17.4 Hiring principles

Hire for:

- Judgment under uncertainty.
- Respect for vulnerable users.
- Security mindset.
- Accessibility and localization competence.
- Clear writing.
- Long-term maintainability.
- Cultural humility.

Do not hire growth hackers who depend on fear, deception, or dark patterns.

---

# 18. AI agent instructions

AI coding or product agents working on Everhold must follow these rules.

## 18.1 Before coding

- Read this `SKILLS.md`.
- Identify the user, problem, scenario, sensitivity level, and failure cases.
- Check existing protocol, components, and tests.
- State assumptions.
- Create or update tests with the implementation.
- Never invent legal, medical, or security requirements.

## 18.2 During coding

- Prefer small, reversible changes.
- Do not introduce new dependencies without justification.
- Do not store sensitive plaintext.
- Do not log sensitive data.
- Do not weaken authorization checks.
- Do not bypass accessibility or localization.
- Do not create dark patterns.
- Do not claim a feature is complete without testing the user flow.

## 18.3 Before finishing

Report:

- What changed.
- Which user flow was tested.
- Which tests passed.
- Security and privacy impact.
- Accessibility and localization impact.
- Known limitations.
- Rollback path.

## 18.4 Forbidden agent behavior

- Generating fake user testimonials.
- Inventing legal validity.
- Simulating security audit results.
- Creating hidden tracking.
- Scraping personal data.
- Impersonating users, guardians, doctors, lawyers, or institutions.
- Releasing packets or changing guardians without authorized workflow.
- Using production data in development or prompts.

---

# 19. Launch checklist

## 19.1 Product readiness

- [ ] Onboarding tested with target users.
- [ ] Guardian invitation and acceptance tested.
- [ ] Activation simulation tested.
- [ ] False-alarm cancellation tested.
- [ ] Emergency Passport privacy tested.
- [ ] Export and deletion tested.
- [ ] Offline mode tested.
- [ ] Low-end Android tested.
- [ ] Accessibility audit completed.
- [ ] Localization reviewed by native speakers.

## 19.2 Security readiness

- [ ] Threat model approved.
- [ ] Independent security review completed.
- [ ] Penetration test completed.
- [ ] Dependency audit completed.
- [ ] Incident response drill completed.
- [ ] Backup restore tested.
- [ ] Support social-engineering training completed.
- [ ] Vulnerability disclosure policy published.

## 19.3 Legal readiness

- [ ] Launch-country legal review completed.
- [ ] Privacy policy and terms approved.
- [ ] Template disclaimers approved.
- [ ] Child and medical data rules reviewed.
- [ ] Institution contracts reviewed.
- [ ] Open-source licenses approved.
- [ ] Trademark search completed.

## 19.4 Operations readiness

- [ ] Status page live.
- [ ] Support hours and escalation defined.
- [ ] Notification provider failover tested.
- [ ] Abuse reporting live.
- [ ] Analytics privacy review completed.
- [ ] Public roadmap published.
- [ ] Community code of conduct published.

---

# 20. First 90 days

## Days 1–15: Truth finding

- Interview 30 target users.
- Interview 10 guardians.
- Interview lawyers, doctors, school administrators, and disaster responders.
- Map current emergency behavior.
- Validate name, message, and willingness to invite guardians.
- Draft threat model.

## Days 16–30: Prototype

- Clickable onboarding.
- Guardian invitation.
- Responsibility builder.
- Playbook builder.
- Activation simulation.
- Emergency Passport.
- Test comprehension of staged disclosure.

## Days 31–60: MVP build

- Identity and passkeys.
- Guardian roles.
- Responsibilities and playbooks.
- Encrypted packets.
- Activation state machine.
- Notifications.
- Audit log.
- Export and deletion.
- English and Bangla.

## Days 61–75: Hardening

- Accessibility audit.
- Security review.
- Offline and low-end device testing.
- Legal review.
- Support scripts.
- Incident drill.
- Closed beta with families.

## Days 76–90: Controlled launch

- Invite-only public beta.
- Partner with caregiver, migrant, and parent communities.
- Publish Continuum Protocol draft.
- Publish security and privacy documentation.
- Measure protected responsibilities, guardian acceptance, and readiness completion.
- Fix trust and comprehension issues before growth spending.

---

# 21. Long-term vision

Everhold should become:

- The family continuity layer for the internet.
- The open protocol institutions use to coordinate emergency responsibilities.
- A trusted guardian network across borders.
- A readiness habit for every household.
- Infrastructure for disaster preparedness.
- A mandate and audit layer for future AI agents acting on behalf of people.

The final measure of success is not downloads, valuation, or time in app.

Success is a child collected safely, medicine given on time, a parent cared for, a business handed over calmly, a family spared chaos, and a person’s wishes honored with dignity.

## Everhold

**Hold what matters. Protect who depends on you. Continue with dignity.**

**If you cannot act, your life still can.**
