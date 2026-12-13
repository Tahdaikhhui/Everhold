# Everhold

## If you cannot act, your life still can.

Everhold is an open-source **Human Continuity** platform. It helps a person pre-authorize trusted guardians, responsibilities, playbooks, and staged instructions so dependents are protected during hospitalization, travel emergencies, disappearance, disaster, incapacity, or death.

> Everhold is not a password manager, digital will, SOS app, document vault, or family tracker.  
> Everhold is the responsibility graph for a human life.

**Live demo:** https://tahdaikhhui.github.io/Everhold/

## What is in this repository?

- `index.html` — GitHub Pages demo and local-first MVP prototype.
- `SKILLS.md` — complete company, product, engineering, security, and operating blueprint.
- `PROMPTS.md` — total prompt system for building Everhold as a complete software company.
- `docs/PROTOCOL.md` — Continuum Protocol draft.
- `docs/ARCHITECTURE.md` — production architecture.
- `docs/SECURITY.md` — security model and disclosure policy.
- `docs/PRIVACY.md` — privacy principles.
- `docs/ROADMAP.md` — phased roadmap.
- `.github/workflows/pages.yml` — GitHub Pages deployment.
- `.github/workflows/ci.yml` — basic validation.

## Demo features

- Family readiness score.
- Dependents and responsibilities.
- Guardian Circle with scoped roles.
- Continuity playbooks.
- Activation simulation with false-alarm cancellation.
- Emergency Passport preview and print view.
- English/Bangla headline toggle.
- Dark mode.
- Local browser storage.
- JSON export/import.
- Audit history.
- Offline PWA shell.

## Important demo limitation

This GitHub Pages version is a **local-first prototype**. Demo data stays in the browser. Do not enter real sensitive information into a public demo.

Production Everhold requires:

- Passkeys and strong account recovery.
- End-to-end encrypted packets.
- Threshold guardian approval.
- Independent security and cryptography review.
- Country-specific legal review.
- Accessibility and localization review.
- Institution verification.
- Incident response and support operations.

Everhold does not replace a will, medical directive, power of attorney, lawyer, doctor, bank, court, insurer, or emergency service.

## Run locally

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Build the full company

Start with:

1. [`SKILLS.md`](SKILLS.md)
2. [`PROMPTS.md`](PROMPTS.md)
3. [`docs/PROTOCOL.md`](docs/PROTOCOL.md)
4. [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
5. [`docs/SECURITY.md`](docs/SECURITY.md)

## Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md). Security, accessibility, localization, and country-pack contributions are especially welcome.

## License

Core project: AGPL-3.0-or-later. See [`LICENSE`](LICENSE).  
Protocol specification: CC BY 4.0 unless otherwise stated.  
SDKs and integration libraries may use Apache-2.0 when added.

## Mission

**Hold what matters. Protect who depends on you. Continue with dignity.**
