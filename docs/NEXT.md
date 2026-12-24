rdr on the shared library (RDR-2): DONE
Ran in: C-cloud
Did: the radar, the bloom and the strip as parts of the library, in docs/plans/rdr-2/lib/, and rdr runs on a copy (parts/); the touch pad on the part of the library; keys and names for the radar and the bloom side.
Evidence: docs/CHANGELOG.md, 2026-12-24; `npm test`; `npm run front`.
Not verified: a real phone, the APK, a screen reader, Safari, Firefox; the sound by ear.
Rulings: five, in the changelog.
For Pedro: (1) merge the pull request: it deploys the site and builds the APK. (2) Two minutes on the phone: tap the rim of the radar, play the pad with four fingers, change the view with a finger down, tap a line on the bloom side. It must feel as before. In the browser: play, go to another app and back; the screen must stay on. (3) Keys for the touch pad, and its name for a screen reader: yes or no? (docs/plans/rdr-2/README.md). (4) A yes for one line in `.agent/gate.toml` (the changelog has it). (5) From before: pull request PF2 waits with its proposals and questions; a signed bundle needs the four `ANDROID_*` secrets of toolkit release/README.md, and the old workflow reads them as `RDR_*`.
NEXT: the toolkit takes the three parts (docs/plans/rdr-2/README.md says how). In rdr the queue has no ready row: Pedro sorts backlog 02, 03, 04 and 06.
Where: M-phone | Model: none | Other place: C-cloud, when a row is ready
Paste:
  Read AGENTS.md and docs/NEXT.md. Work the row that Pedro names.
Notes:
