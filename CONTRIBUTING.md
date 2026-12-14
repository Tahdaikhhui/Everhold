# Contributing to Everhold

Thank you for helping build human continuity infrastructure. Everhold serves
people during hospitalization, disaster, incapacity, and bereavement, so
contributions are held to a high bar for safety, honesty, and accessibility —
and small, careful contributions are genuinely valuable.

By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

## Before you start

Read the [README](README.md) limitations, [SECURITY.md](SECURITY.md),
[PRIVACY.md](PRIVACY.md), and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
For protocol changes, also read [docs/PROTOCOL.md](docs/PROTOCOL.md).

**Never put real personal data in issues, pull requests, tests, screenshots, or
examples.** Use fictional names and details. Report vulnerabilities privately
through GitHub Security Advisories as described in [SECURITY.md](SECURITY.md),
not in public issues.

## Local development

Requires Node.js 20 or later; there are no dependencies to install.

```bash
npm start   # serve the demo at http://localhost:8080
npm test    # run tests and syntax checks
```

## Good first issues

Look for issues labelled `good first issue`. Typical starting points:

- Fix a typo, unclear sentence, or broken documentation link.
- Improve a label, hint, or error message for plain-language clarity.
- Add a fictional example responsibility or playbook step for an existing
  scenario.
- Test a flow with keyboard only or at 200% zoom and report what breaks.
- Review Bangla strings for natural, respectful wording.
- Add a test for an existing data-migration or import/export case.

If you are unsure whether a change is wanted, open an issue describing the user
problem before writing code — especially for anything touching guardian
permissions, disclosure stages, activation, or safety wording.

## Translation contributions

The workspace has broader English and Bangla translations, with 30 additional partial interface packs; more complete language coverage is welcome. See
[docs/LOCALIZATION.md](docs/LOCALIZATION.md) for the full guide. In short:

- Translate meaning, not word-for-word; prefer plain, dignified language a
  stressed reader can follow.
- Keep placeholders, names of features, and stage numbers consistent.
- Safety, legal, and medical wording needs a fluent human reviewer — machine
  translation may draft, but a person must approve sensitive strings.
- Note dialect or regional choices in your pull request.

## Country-pack contributions

A country pack is jurisdiction-specific guidance (emergency numbers, document
names, institutions, legal caveats), separate from interface translation.

- State the country, sources, and review date for every factual claim.
- Mark clearly what is general information versus legally binding process.
- Legal, medical, banking, and child-guardianship content requires review by a
  qualified local professional before it can be presented as guidance; until
  then it must be labelled as a draft checklist. See
  [docs/LEGAL_READINESS.md](docs/LEGAL_READINESS.md).
- Never copy text from a source whose licence does not allow it; link instead.

## Accessibility contributions

Accessibility is a release requirement, not an enhancement. See
[docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md). Contributions especially needed:
screen-reader passes, keyboard-only testing, zoom and text-spacing checks,
reduced-motion and contrast review, low-literacy and under-stress usability
feedback, and RTL layout review. Report barriers with the assistive technology,
browser, and steps involved — again, with fictional data only.

## Pull request expectations

Each pull request should state:

- The user problem and who it affects.
- Privacy and security impact (including "none", if so).
- Accessibility and localization impact.
- Tests performed (`npm test` at minimum) and manual checks done.
- Documentation updated, including [CHANGELOG.md](CHANGELOG.md) for
  user-visible changes.
- For data-format changes: the migration path from the previous version and a
  rollback plan.

Rules that apply to every contribution:

- No sensitive plaintext in logs, analytics, issues, or pull requests.
- No dark patterns, fear marketing, or hidden tracking.
- No legal, medical, or safety claims beyond what the software actually does.
  The local vault candidate must never imply verified collaboration, accounts, notifications, legal authority or a security review it has not received.
- Keep the demo working offline and on low-end devices where feasible.

## Dependency and licence policy

- **No new dependency without justification.** The demo intentionally runs with
  zero runtime dependencies; a proposal must explain the problem, alternatives
  considered, maintenance health, size and offline impact, and security
  posture. Maintainers may decline dependencies that a small amount of reviewed
  code can replace.
- Contributions are accepted under the project licences: AGPL-3.0-or-later for
  code, CC BY 4.0 for protocol specification text unless otherwise stated (see
  [LICENSE](LICENSE)). Only contribute material you have the right to license
  this way, and flag any third-party content with its source and licence.
- Do not add assets (fonts, icons, images, text) with unclear or incompatible
  licensing.

## Maintainer checklist

Before merging or releasing, maintainers verify:

- [ ] `npm test` passes; changed flows manually checked on a narrow (phone)
      and wide (desktop) viewport.
- [ ] No real personal data in code, tests, fixtures, or screenshots.
- [ ] Safety wording still honest: no implied accounts, verified consent, notifications, independent security review or legal/medical authority.
- [ ] Accessibility: keyboard path, visible focus, labels, contrast, and
      reduced-motion behaviour checked for changed UI.
- [ ] English and Bangla strings updated together, or the gap explicitly
      noted for follow-up.
- [ ] Data changes migrate older local data and imports; delete/undo still
      work; export format documented.
- [ ] Documentation and [CHANGELOG.md](CHANGELOG.md) updated; internal links
      resolve.
- [ ] Security-sensitive changes reviewed by a second maintainer; releases
      follow [GOVERNANCE.md](GOVERNANCE.md).

## Release evidence
For planner and UI changes, include deterministic unit tests, real browser interactions and responsive evidence at desktop, tablet and phone sizes. Use only test records. Do not interpret passing automation as independent security, accessibility or legal approval.
