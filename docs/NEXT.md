The guard of toolkit v0.26.0: DONE
Ran in: C-cloud, Opus
Did: `guard/install.py` of the toolkit, with Pedro's yes; backlog L4 waits for the toolkit. One pull request from restructure/P12.
Evidence: docs/CHANGELOG.md, 2026-12-22.
Not verified: the release workflow (no release was opened); a real Android device; the check `guard` on GitHub (it reports after the ruleset script).
Rulings: in the changelog entry.
For Pedro: (1) read the pull request and set its label `guard-change`. (2) On the laptop, once, from a clone of apcanario/toolkit: `sh guard/ruleset.sh --apply rdr`. (3) A signed bundle needs the four `ANDROID_*` secrets of toolkit release/README.md; the old workflow reads them as `RDR_*`.
NEXT: nothing is ready on the board. L4 waits for the toolkit's media kit.
Where: C-cloud | Model: Sonnet | Other place: G-cloud, Neon
Paste:
  Read AGENTS.md. Run `python3 .agent/board.py next --agent` and work that row.
Notes:
