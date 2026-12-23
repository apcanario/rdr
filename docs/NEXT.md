rdr on the behaviour library, session 1 (G11): DONE
Ran in: C-cloud, Opus
Did: the proof of the front end (`npm run front`, in the gate) and the map. No change of the app.
Evidence: docs/CHANGELOG.md, 2026-12-23; docs/plans/2026-12-23-library.md.
Not verified: Safari and Firefox; a real phone; the sound by ear. The check `guard` on GitHub reports after the ruleset script.
Rulings: in the changelog entry.
For Pedro: (1) read the pull request, set its label `guard-change` (it changes files that the check `guard` watches), merge; it ships nothing new. (2) From before, on the laptop, once, from a clone of apcanario/toolkit: `sh guard/ruleset.sh --apply rdr`. (3) From before: a signed bundle needs the four `ANDROID_*` secrets of toolkit release/README.md; the old workflow reads them as `RDR_*`.
NEXT: G11, session 2 of 2: the tabs on the library, then the words by hand.
Where: C-cloud | Model: Opus | Other place: G-cloud
Paste:
  Read AGENTS.md and docs/plans/2026-12-23-library.md. Do section 5, one commit for each of its two steps, with every trap of section 2. `npm run front` may differ only where section 5 says. One pull request, do not merge.
Notes:
