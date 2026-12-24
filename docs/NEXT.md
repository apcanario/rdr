# The keys play the touch pad (RDR-3): DONE
Ran in: C-cloud
Did: Tab reaches the touch pad, the arrows move, Enter or Space holds a note, Escape lets all go; a screen reader hears the note and if it sounds. A touch and a mouse are as before.
Evidence: docs/CHANGELOG.md, 2026-12-24, row RDR-3; `npm test`; `npm run front`; `npm run front -- plant`.
Not verified: a real screen reader, Firefox, Safari, a Mac, a real phone, the APK; the sound by ear.
Rulings: two, in the changelog (an arrow alone sounds while it is down; Escape ends the notes of fingers too).
For Pedro: (1) merge the pull request: it deploys the site and builds the APK. (2) Two minutes on the phone: tap the rim of the radar, play the pad with four fingers, change the view with a finger down, tap a line on the bloom side. It must feel as before. In the browser: play, go to another app and back; the screen must stay on. (3) One minute with a keyboard, on the pad: Tab, the arrows, hold Enter. (4) One change in `.agent/gate.toml`: `engines/**`, `lib/**`, `parts/**` and `tsconfig.check.json` in `force`. (5) From before: pull request PF2 waits with its proposals and questions; a signed bundle needs the four `ANDROID_*` secrets of toolkit release/README.md, and the old workflow reads them as `RDR_*`.
NEXT: the toolkit takes the three parts (docs/plans/rdr-2/README.md says how). In rdr the queue has no ready row: Pedro sorts backlog 02, 03, 04 and 06.
Where: M-phone | Model: none | Other place: C-cloud, when a row is ready
Paste:
  Read AGENTS.md and docs/NEXT.md. Work the row that Pedro names.
Notes:
