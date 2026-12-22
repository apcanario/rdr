# How a chat works a row

The general process (stages, hand-off shape) is in `apcanario/personal-assistant-vault`, `system/pipeline/`; the router is in `AGENTS.md`. This file holds what is special to rdr. Close of a row: write `docs/NEXT.md`.

RULE: record everything in the repo. Changelog entry in the same commit; every artifact saved dated under `docs/archive/`; nothing lives only in a chat.

1. Clone `apcanario/rdr` (shallow), with push access.
2. Read `AGENTS.md`, `docs/SPEC.md` and the row (`python3 .agent/board.py next --agent`, or the file in `backlog/` that Pedro names). `board.py claim <id>`, then `view`. Work only that row.
3. Before changing the app, copy the current `index.html`, `engine.js`, `harmony.js` and `pulse.js` into `docs/archive/YYYY-MM-DD-vNN-name/` if that version is not archived yet, with a phone screenshot.
4. Make the change. Engines stay pure (see `AGENTS.md`). Keep the player small.
5. `npm test` must pass, and the page must load and play once without an error. That is the whole check. The scripts in `tools/` (`smoke.py`, `peak.py`, `clicks.py`) are for when Pedro reports a fault, not a routine.
6. A short entry in `docs/CHANGELOG.md` (what was done and why, the model), the row closed (`board.py done <id>`, then `view`), `README.md` if what the app does changed.
7. `sh scripts/guard/verify.sh` says OK. One commit on a branch, one pull request to `main`.

Do what was asked and stop: no extra checks, no rewrites nobody asked for, no fixing what is not reported broken.

What a chat must not do: claim a sound is good, add a dependency without a changelog line, let an engine import another engine, or leave a version unarchived.

Replaced on 22 Dec 2026 by Pedro's word, kept as a record: a chat must not "propose rows or next steps, bring in a process from outside this repo".
