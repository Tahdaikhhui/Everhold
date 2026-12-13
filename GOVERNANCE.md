# Everhold Governance

Everhold aims to become infrastructure families can trust during vulnerable
moments. Governance exists to keep that trust: decisions are public, safety
review can block a release, and no single person controls the project's
security or direction.

## Principles

- **Public by default.** Roadmap, decisions, and release notes are public;
  only vulnerability reports and personal data are private, and only until a
  fix is available.
- **Honesty over growth.** The project will not claim accounts, encryption,
  notifications, legal effect, or institutional backing it does not have.
- **Safety review has teeth.** Security, privacy, accessibility, and
  localization reviewers can block a release of core flows until concerns are
  addressed or explicitly accepted in a written decision record.
- **No unilateral control.** No single maintainer may unilaterally change
  release, security, privacy, or licensing policy.
- **Local expertise for local claims.** Country packs require reviewers fluent
  in the language and, for legal/medical content, qualified in the
  jurisdiction (see [docs/LEGAL_READINESS.md](docs/LEGAL_READINESS.md)).

## Roles

- **Contributors** propose changes through issues and pull requests under
  [CONTRIBUTING.md](CONTRIBUTING.md) and the
  [Code of Conduct](CODE_OF_CONDUCT.md).
- **Maintainers** review and merge changes, triage issues, prepare releases,
  and handle security reports per [SECURITY.md](SECURITY.md).
- **Reviewers** for security, accessibility, localization, and country packs
  may be maintainers or trusted contributors; their release-blocking concerns
  must be resolved or recorded before release.

Maintainer additions and removals are decided by existing maintainers with a
public note in the repository. Inactive maintainers may be moved to emeritus
status so that access reflects who is actually responsible.

## Decisions

- Routine changes: normal issue/pull-request discussion and maintainer review.
- Major product, protocol, security, privacy, or architecture changes: a
  written decision record with context, options considered, decision,
  consequences, and a review date, linked from the relevant document.
- Continuum Protocol changes follow a request-for-comments process: a public
  proposal, a comment period proportionate to the change, and a recorded
  outcome before the specification in [docs/PROTOCOL.md](docs/PROTOCOL.md)
  changes.
- Disagreements are resolved by discussion first; if maintainers cannot reach
  consensus, a majority of active maintainers decides, with dissent recorded in
  the decision record.

## Releases

- Versions follow Semantic Versioning; user-visible changes are recorded in
  [CHANGELOG.md](CHANGELOG.md).
- A release requires the maintainer checklist in
  [CONTRIBUTING.md](CONTRIBUTING.md), including tests, accessibility and
  localization checks, and honest safety wording.
- Data-format changes must ship with migration from the previous version.
- Security fixes for supported versions (see [SECURITY.md](SECURITY.md)) take
  priority over feature work.

## Conduct and safety

Maintainers enforce the [Code of Conduct](CODE_OF_CONDUCT.md) and may remove
contributions, restrict participation, or revert changes that endanger users —
for example, anything that weakens security or privacy, misstates what the
software does, or exposes personal data. Such actions are explained publicly
except where doing so would itself cause harm or expose a vulnerability.

## Sustainability

Everhold is an open-source project without a production service. If funding,
hosting, or a hosted offering is introduced in future, its terms, data
practices, and relationship to the open-source project must be documented
publicly before launch, and self-hosting and export must remain possible (see
[PRIVACY.md](PRIVACY.md) and the [roadmap](docs/ROADMAP.md)).
