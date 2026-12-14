# Accessibility

Everhold is used to prepare for — and, one day, during — hospitalization,
disaster, and bereavement. If a frightened, tired, or low-literacy person
cannot use it, it has failed. Accessibility is therefore a release
requirement, and accessibility reviewers can block core-flow releases (see
[../GOVERNANCE.md](../GOVERNANCE.md)).

**Target:** WCAG 2.2 AA for the web interface. This is a target the project
works toward and tests against; until an independent audit is complete, the
project does not claim formal conformance.

## Baseline in the v0.2.0 demo

- Semantic landmarks, headings, and form labels; a skip link to main content.
- Full keyboard operability with visible focus states and a logical tab order.
- Large touch targets and a responsive layout that works on small phones.
- Sufficient colour contrast on the matte-black interface; meaning never carried by
  colour alone (warnings pair colour with text).
- Reduced-motion support via `prefers-reduced-motion`.
- Plain-language safety warnings, in English and Bangla, at the point of
  decision — not buried in settings.
- Emergency Passport print and wallet views with legible type sizes.
- Dialogs and destructive actions (delete, import overwrite) that announce
  their consequences and offer undo where feasible.

## Known gaps and pending work

- Independent screen-reader audit (NVDA/JAWS/VoiceOver/TalkBack) not yet done.
- Zoom to 200–400%, text-spacing, and dynamic-type testing incomplete.
- Voice-input and switch-control testing not yet done.
- RTL language layout untested until an RTL translation exists.
- Low-literacy and under-stress usability testing with real participants from
  the eight onboarding scenarios.
- Bangla screen-reader pronunciation review by fluent speakers.

## How to test a change

1. Complete the changed flow with keyboard only; check focus is always visible
   and never trapped or lost.
2. Repeat at 200% zoom and on a narrow phone viewport; check nothing overlaps
   or requires horizontal scrolling.
3. Check labels and error messages with a screen reader or the browser
   accessibility inspector.
4. Verify contrast for new colours in both themes, and behaviour with reduced
   motion enabled.
5. Read safety wording aloud: could a stressed first-time reader misunderstand
   what the demo does or does not do?

## Reporting barriers

Open an issue describing the barrier, the page or flow, your browser and
assistive technology, and steps to reproduce — using fictional data only.
Accessibility reports are treated as bugs, not feature requests. See
[../CONTRIBUTING.md](../CONTRIBUTING.md) for how to contribute fixes or testing.
