# Everhold Tests

Run the complete local validation suite with:

```bash
npm test
```

The suite uses Node's built-in test runner and has no package dependencies. It covers:

- Continuum Protocol schema and example data.
- Schema version 2 creation, migration from version 1, import wrappers, and invalid-input handling.
- Plan validation, duplicate IDs, guardian statuses, and disclosure stages.
- Readiness scoring, gaps, and next-best-action selection.
- Guardian staged-disclosure visibility, including revoked and declined guardians.
- Responsibility status: ready, missing owner, missing backup, stale, blocked, and completed.
- Activation state transitions, false-alarm cancellation, reset, and invalid transitions.
- Eight guided scenario templates and nine continuity playbooks.
- Export/import round trips and malformed import rejection.
- English/Bangla locale key parity and coverage of every `data-i18n` key in `index.html`.
- Accessible landmarks, dialogs, live regions, and labelled controls.
- Offline service-worker shell contents.
- Absence of private planning files from the public project.
- Existence of every local file referenced by `index.html`.
- JavaScript syntax checks for the app, core logic, locales, service worker, and reference server.

Manual checks still required before a public release:

1. Load the demo and complete guided onboarding.
2. Add, edit, remove, and undo dependents, guardians, and responsibilities.
3. Search, filter, and group responsibilities.
4. Run and cancel an activation simulation.
5. Save the Emergency Passport; check full, wallet, and print views.
6. Export, import, and delete plan data.
7. Check English/Bangla, light/dark themes, keyboard navigation, zoom, and small-phone layout.
8. Verify the deployed GitHub Pages site after deployment.

Production test requirements are defined in `docs/SECURITY.md`, `docs/ARCHITECTURE.md`, and the project roadmap.
