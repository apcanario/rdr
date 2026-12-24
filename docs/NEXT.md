# A quick stroke no longer takes the next tap away (RDR-5): DONE
Ran in: C-cloud
Did: after a quick stroke on the pad, the radar, the bloom side or the strip, the next tap on a button works. `lib/` is taken again from the toolkit (`81103dd`); one line in `plate.js` closes two gaps that the library still has. All else is as before.
Evidence: docs/CHANGELOG.md, 2026-12-24, row RDR-5; `npm test`; `npm run front` (the lost tap first, then the record); `npm run front -- plant`; docs/plans/rdr-5/README.md.
Not verified: a real phone, the APK, Firefox, Safari; the sound by ear. The standing test does not hold one of the two gaps (fingers in small steps).
Rulings: one, in the changelog (a new address for `core.js`, for the ten minutes after the deploy).
For Pedro: (1) merge the pull request: it deploys the site and builds the APK. (2) One minute on the phone: flick over the pad, then tap Dice at once, ten times. Each tap must work. (3) Read the new line under `[Unreleased]` in the changelog. (4) Backlog 06 has three more old things (the slider, two fingers with one on a button, a scroll while the pad is held) and points to the seven of RDR-4: say which one becomes a row. (5) From before: pull request PF2 waits with its proposals and questions; a signed bundle needs the four `ANDROID_*` secrets of toolkit release/README.md, and the old workflow reads them as `RDR_*`.
NEXT: when the library has the two gaps closed, take it again and make the line with `touchmove` in `plate.js` shorter (backlog 06). The toolkit also takes one line for its touch pad (`docs/plans/rdr-4/touch-pad.patch`). In rdr the queue has no ready row: Pedro sorts backlog 02, 03, 04 and 06.
Where: M-phone | Model: none | Other place: C-cloud, when a row is ready
Paste:
  Read AGENTS.md and docs/NEXT.md. Work the row that Pedro names.
Notes:
