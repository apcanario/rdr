P12 (the shared pipeline and the release path): DONE_WITH_CONCERNS
Ran in: C-cloud, Opus
Did: project template, guard, gate, one file per backlog row, the shared token check, the release path of toolkit v0.26.0; `screen.js` survives an empty colour. One pull request from restructure/P12.
Evidence: docs/CHANGELOG.md, 2026-12-22.
Not verified: the Pages and APK runs after the merge; the release workflow (no release was opened); a real Android device; the check `guard` on GitHub (it reports after the ruleset script).
Rulings: in the changelog entry.
For Pedro: (1) the guard is behind toolkit v0.26.0: say yes to its update in a session on this repo, or run `python3 guard/install.py <rdr>` on the laptop from a clone of apcanario/toolkit. (2) After the merge, on the laptop: `sh guard/ruleset.sh --apply rdr`. (3) A signed bundle needs the four `ANDROID_*` secrets of toolkit release/README.md; the old workflow reads them as `RDR_*`.
NEXT: the update of the guard, then `waits_for` in backlog/01-l4 (it waits for the toolkit's media kit). The board has nothing ready.
Where: C-cloud | Model: Sonnet | Other place: G-cloud, Neon
Paste:
  Read AGENTS.md. I say yes to the update of the guard: run guard/install.py of the newest apcanario/toolkit on this repo, on a branch. Then set `waits_for` in backlog/01-l4-duplicates-of-the-toolkit.md and run board.py view.
Notes:
