# Everhold — experience and production-readiness plan
## Scope
Improve the existing local-first Human Continuity demonstration without changing its trust boundaries. Harbor design is a proposed v0.5 release, not a claim of production security.
## Observed source findings
- Primary navigation was hidden at widths under 1180px. Keep links visible, scrollable and keyboard accessible.
- Completion was called protection. Distinguish a filled-in plan from real-world safety.
- Long page and underspecified control affordances: improve scanability, touch targets, form borders, spacing and active navigation.
- Some dynamic labels remain English; audit every rendered string, status, validation and dialog in both locales.
- CI fetched main even for PR events and ran only protocol tests. Verify the tested revision and run npm test.
## Follow-on milestones
1. Browser QA on 320, 390, 768, 1024, 1440px; keyboard, screen reader, zoom, reduced motion and Bengali layout. Verify focus and emergency passport printing and wallet dimensions.
2. Research with fictional scenarios; target a useful first plan within ten minutes. Measure task completion, mistakes, abandonment and language comprehension. No sensitive telemetry.
3. Improve guided onboarding with editable drafts; explicit scope previews; plan review reminders; clearer responsibility ownership and safe simulations. Test import/export, undo, migration, delete and offline refresh with synthetic data.
4. Independently review threat model, data minimization, legal and accessibility gates; design guardian consent, revocation, recovery, encryption and abuse resistance before real-data pilots. No real notifications or sensitive data in the public demo.
## Release gate
Full tests, browser and accessibility checks, offline update checks, no regressions to schema or activation; review before merge. Production data remains prohibited until security and legal gates are independently met.

## Phase II implementation
Focused hash workspaces preserve existing anchors and schema v2. Fixed blank record IDs, escaped record IDs in dynamic HTML attributes, tightened disclosure ceilings and accepted ownership/backup checks. Added explicit demo replacement and removal confirmations, local consent wording, storage failure handling and a shell-only service worker. Regression tests cover these core invariants. The public demo still has no real identity, cryptographic enforcement or external notifications. Remaining: full bilingual dynamic content, browser QA, relationship IDs migration, robust storage recovery and independent security/legal review.

## Phase III: Daybreak light experience
Replaces the dark signature identity with an editorial, warm light system. Adds a bilingual introduction and first-use guide as a dedicated routed workspace, icon-led navigation and persistent demo scope messaging. No data schema changes. Browser, assistive technology and independent security testing remain outstanding.
