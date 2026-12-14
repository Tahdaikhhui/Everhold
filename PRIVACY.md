# Privacy

> **v0.8.0 Sanctuary local vault candidate:** New plan records and exported backups are encrypted in the browser using AES-256-GCM and a passphrase-derived PBKDF2-SHA256 key (600,000 iterations). The passphrase is not transmitted to a server and cannot be recovered by Everhold. An unlocked browser, compromised device, malicious software update, weak passphrase or access to printed material can still expose information. Older plaintext records are not silently imported or removed. No accounts, verified guardian collaboration, notifications or live activation are provided. Prior example insertion and simulation controls are removed. Independent security review is outstanding: do not store sensitive personal, medical, financial, identity or access information.

Everhold exists for moments when people are vulnerable. Its privacy position is
simple: collect as little as possible, keep control with the person, and never
trade on family, medical, or location data.

## Historical pre-v0.8 behavior

The v0.2.0 demo is local-first and has no Everhold server:

- **No accounts.** There is no sign-up, sign-in, or user profile held by the
  project.
- **Data stays in your browser.** Plans, dependents, guardians,
  responsibilities, playbooks, Emergency Passport contents, preferences, and
  audit history are stored in your browser's local storage on your device.
  The project cannot see, recover, or delete that data for you.
- **No notifications.** Nothing you enter is sent to guardians or anyone else;
  activation is a simulation.
- **Exports are yours.** JSON export creates an unencrypted file on your device.
  Whoever holds that file can read it, so store and share it accordingly.
  Import reads a file you choose; it uploads nothing.
- **Delete and undo.** You can delete demo data from within the app, and
  clearing the site's browser storage removes it as well. Undo restores recent
  changes locally; it is not a backup.
- **Hosting.** The public demo is served by GitHub Pages. As with any website,
  the hosting provider processes standard request data (such as IP address and
  browser type) under its own privacy policy. Plan contents entered in the demo
  are not transmitted to the host by the app.

Because local storage is unencrypted, **do not enter real sensitive data in the
public demo** — use fictional examples. Anyone with access to your unlocked
device or browser profile could read what you typed.

## Principles for any future production version

- Data minimization: collect only what a continuity plan requires.
- End-to-end encryption for sensitive packets before upload, with
  zero-knowledge server design for packet contents.
- Scoped, staged guardian access: guardians see only assigned information, at
  the correct stage, with consent and revocation.
- No advertising based on personal data, no sale of personal, medical, family,
  or location data, and no third-party trackers in sensitive flows.
- Analytics, if ever used, must never collect packet content, medical details,
  child routines, precise location, or final messages.
- Export, deletion, and self-hosting remain possible.

These are design commitments, not claims about the current demo. See
[docs/PRIVACY.md](docs/PRIVACY.md) for the detailed principles and data
inventory, and [SECURITY.md](SECURITY.md) for reporting concerns.
