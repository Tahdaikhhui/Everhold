# Everhold Production Architecture

## Principles

- Local-first where possible.
- End-to-end encryption for sensitive packets.
- Zero-knowledge server design for packet contents.
- Modular monolith first.
- Offline-first clients.
- Explicit activation state machine.
- Immutable audit events.
- Export and self-hosting from day one.
- Boring, proven technology.

## Recommended stack

- Clients: TypeScript, React/React Native, PWA, native Android/iOS shells.
- Backend: TypeScript or Go API.
- Database: PostgreSQL.
- Queue/cache: Redis or equivalent.
- Object storage: encrypted blobs only.
- Notifications: push, email, SMS, voice, webhooks through provider abstraction.
- Infrastructure: Docker for self-hosting; Kubernetes only at larger scale.

## Services

- Identity and devices.
- Plans, dependents, guardians, responsibilities, playbooks.
- Encrypted packet metadata.
- Activation cases.
- Notifications.
- Emergency Passport.
- Audit log.
- Institutions and webhooks.
- Admin and trust operations.

## Data classification

- Public: marketing, protocol, templates without personal data.
- Internal: aggregate metrics and operations.
- Confidential: names, contacts, relationships, schedules.
- Highly sensitive: medical instructions, child routines, home access, financial inventory, legal documents, final messages, precise location, identity documents.

Highly sensitive content must be end-to-end encrypted whenever feasible.

## Activation states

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

Every transition records actor, time, reason, and evidence reference.
