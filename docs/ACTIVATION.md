# Activation and Staged Disclosure

Activation is the moment a continuity plan stops being a document and starts
affecting real people. The governing rule: **a trigger is not proof.**
Sensitive release requires scoped human confirmation, and released information
cannot be unreleased — interfaces must say so before anyone approves.

> In the v0.2.0 demo, activation is a **simulation only**. It walks these
> stages locally so a plan can be rehearsed, including false-alarm
> cancellation. It contacts nobody, verifies nothing, and releases nothing.
> Do not rely on it in a real emergency; contact emergency services and the
> people involved directly.

## Disclosure stages

| Stage | Meaning | What guardians can see |
| --- | --- | --- |
| 0 — Normal | Plan is being prepared and maintained | Their role, if invited; no sensitive content |
| 1 — Concern | Something may be wrong; checks begin | That a concern was raised; no sensitive packet |
| 2 — Verified emergency | Emergency confirmed by scoped human review | Limited operational instructions for their role |
| 3 — Extended incapacity | Owner cannot act for an extended period | Additional assigned instructions (home, finance, legal, business) |
| 4 — Death or permanent incapacity | Final stage under the owner's rules and applicable law | Final packets assigned to them |

Guardian permissions are scoped per person and per stage: a neighbour who
feeds the cat at Stage 2 never receives financial instructions at Stage 3
unless the owner assigned them. See the [Continuum Protocol](PROTOCOL.md) for
the underlying object model.

## Safeguards a production activation requires

- Owner notification first, with a waiting period and an easy false-alarm
  cancellation, before sensitive release.
- Evidence appropriate to the stage, reviewed by humans — never a single
  automated trigger.
- Threshold approval (more than one guardian) for sensitive stages.
- Time-boxed, expiring access; revocation by the owner at any time before
  release.
- A complete case record: trigger, notifications, waiting period, evidence,
  approvals, releases, tasks, escalation, cancellation, closure, and audit
  receipts that contain no sensitive plaintext.
- Clear statements, at each approval step, of exactly what will be released,
  to whom, and that release cannot be undone.

## False alarms

False alarms are expected and must be safe: cancelling returns the case to
normal, records the cancellation, and penalizes nobody. A system people are
afraid to trigger — or afraid to cancel — will fail when it matters. The demo
simulation includes false-alarm cancellation so this path is rehearsed, not
hidden.

## Legal limits

Activation inside Everhold would never by itself create legal authority.
Guardianship of minors, medical decisions, banking access, and inheritance are
governed by law and formal documents; see
[LEGAL_READINESS.md](LEGAL_READINESS.md). Everhold coordinates people and
information — it does not replace courts, doctors, banks, or emergency
services.
