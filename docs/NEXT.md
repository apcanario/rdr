P12 (the shared pipeline): DONE
Ran in: C-cloud, Opus
Did: project template, guard, gate, one file per backlog row, the shared token check; `screen.js` survives an empty colour. One pull request from restructure/P12.
Evidence: docs/CHANGELOG.md, 2026-12-22.
Not verified: the Pages and APK runs after the merge; a real Android device; the check `guard` on GitHub (it reports after the ruleset script).
Rulings: in the changelog entry.
For Pedro: after the merge, on the laptop, `sh guard/ruleset.sh --apply rdr` in a clone of apcanario/toolkit. The conductor of the restructure run gives it with the other repos.
NEXT: the Android release path (step P10), with `copier update`, when the toolkit has it. The board has nothing ready: L4 waits for the toolkit's media kit.
Where: C-cloud | Model: Sonnet | Other place: G-cloud, Neon
Paste:
  Read AGENTS.md. Take the newest project template with `copier update` (toolkit template/README.md, "Change of the standard") on a branch.
Notes:
