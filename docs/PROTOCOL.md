# Continuum Protocol — Draft

The Continuum Protocol is the open standard behind Everhold. It defines how people, guardians, dependents, responsibilities, playbooks, packets, activation cases, Emergency Passports, and audit receipts interoperate across clients and self-hosted servers.

## Principles

1. User consent and revocation.
2. Scoped guardian access.
3. Staged disclosure.
4. Human confirmation for sensitive release.
5. End-to-end encryption for sensitive packets.
6. Export and interoperability.
7. Accessibility and localization.
8. Auditability without exposing sensitive content.

## Core objects

### Person
The account holder whose continuity plan is created.

### Dependent
A child, parent, partner, pet, business, property, or other responsibility.

### Guardian
A trusted human with one or more scoped roles. Guardians must accept and may resign.

### Responsibility
A concrete obligation with owner, backup, trigger, deadline, instructions, and proof of completion.

### Playbook
A scenario-specific sequence of notifications, waiting periods, evidence, approvals, packet releases, tasks, and escalations.

### Packet
An encrypted bundle for a specific guardian, role, scenario, and stage.

### Activation Case
A formal workflow recording trigger, evidence, approvals, releases, tasks, cancellation, and closure.

### Emergency Passport
A minimal, user-selected set of life-critical information.

### Audit Receipt
A tamper-evident record of sensitive actions without sensitive plaintext.

## Stages

- Stage 0: Normal — guardians know their role, sensitive content hidden.
- Stage 1: Concern — selected people notified, no sensitive packet released.
- Stage 2: Verified emergency — limited operational instructions released.
- Stage 3: Extended incapacity — additional home, finance, legal, and business instructions released to assigned guardians.
- Stage 4: Death or permanent incapacity — final packets released under user rules and applicable law.

## Conformance

A conforming implementation must:

- Enforce guardian scope and stage rules.
- Support export and deletion.
- Record audit events.
- Avoid sensitive plaintext in logs and analytics.
- Provide accessible core flows.
- State legal limitations clearly.
- Pass protocol test vectors when published.

This is a draft specification and requires security, legal, accessibility, and community review before version 1.0.
