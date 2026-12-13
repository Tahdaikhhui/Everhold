# Localization and Country Packs

Human continuity is local: language, family structure, institutions, documents,
and law differ by place. Everhold therefore treats localization as core
infrastructure, and localization reviewers can block core-flow releases (see
[../GOVERNANCE.md](../GOVERNANCE.md)).

## Current state

The v0.2.0 demo provides a substantial **English and Bangla** interface across
the main flows — dashboard, scenario onboarding, dependents, Guardian Circle,
responsibilities, playbooks, activation simulation, and Emergency Passport.
Some less-travelled strings may still fall back to English; gaps should be
reported and fixed rather than left silent. Interface language is a local
preference stored in the browser.

Candidate future languages include Hindi, Spanish, Arabic, French, Portuguese,
Urdu, Indonesian, and Swahili, prioritized by contributor and reviewer
availability rather than ambition alone.

## Translation rules

- Translate meaning in plain, dignified language a stressed reader can follow;
  avoid literal renderings of idioms.
- Keep feature names, stage numbers, and placeholders consistent; never
  translate placeholder tokens.
- Safety, legal, and medical strings require approval by a fluent human
  reviewer. Machine translation may produce a draft; it may never ship
  sensitive wording unreviewed.
- Dates, numbers, currencies, addresses, and names must be locale-aware in
  production; interface language stays separate from document language.
- Note dialect and regional choices in the pull request. See
  [../CONTRIBUTING.md](../CONTRIBUTING.md) for the contributor workflow.

## Country packs

A country pack is jurisdiction-specific guidance, separate from translation:
emergency numbers, official document names, relevant institutions, and legal
caveats for one country.

- Every factual claim carries a source and a review date; packs are versioned
  and jurisdiction-specific.
- General information is labelled as such and never presented as a legally
  binding process.
- Legal, medical, banking, and child-guardianship content requires review by a
  qualified local professional before it can be presented as guidance; until
  then it is a draft checklist. See [LEGAL_READINESS.md](LEGAL_READINESS.md).
- Country packs must not instruct users to enter real sensitive data into the
  public demo, and must repeat the demo's limits where relevant.
- In a production system, packs would be signed and dated so clients can verify
  origin and freshness; the demo makes no such claim.

## Adding a language

1. Open an issue naming the language, your fluency, and whether you can also
   review safety-critical strings.
2. Translate the core flows first (dashboard, onboarding, guardians,
   responsibilities, Emergency Passport, safety warnings).
3. Have a second fluent speaker review, especially warnings about what the
   demo does not do.
4. Check layout with the longest strings, and RTL behaviour where applicable
   (see [ACCESSIBILITY.md](ACCESSIBILITY.md)).
