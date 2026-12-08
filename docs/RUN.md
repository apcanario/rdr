# How a chat works a row

RULE: record everything in the repo. Changelog entry in the same commit; every artifact saved dated under `docs/archive/`; nothing lives only in a chat.

1. Clone `apcanario/rdr` (shallow), with push access.
2. Read `CLAUDE.md`, `docs/SPEC.md` and the row in `docs/BACKLOG.md`. Work only that row.
3. Before changing the app, copy the current `index.html`, `engine.js`, `harmony.js` and `pulse.js` into `docs/archive/YYYY-MM-DD-vNN-name/` if that version is not archived yet, with a phone screenshot.
4. Make the change. Engines stay pure (see `CLAUDE.md`). Keep the player small.
5. `npm test` must pass. After any change to `index.html`: `npm run build`, then `python3 tools/smoke.py dist` (it must show STOP, about a dozen pitches and no errors in all four cases) and, if the sound path changed, `python3 tools/peak.py dist` (nothing over 1.0). Look at the page once at phone size (412 x 915).
6. Update `docs/CHANGELOG.md` (newest first: what, decided, rejected and why, model), move the row out of the queue in `docs/BACKLOG.md`, add any proposals under Proposed, update `README.md` if what the app does changed.
   A row that changes anything stated in portfolio/ updates it in the same commit; a decision worth telling goes into portfolio/notes.md.
7. One commit, pushed to `main`. Check that the Pages and APK workflows finish.
8. The reply ends with the next row's prompt in a code block.

What a chat must not do: claim a sound is good, add a dependency without a changelog line, let an engine import another engine, or leave a version unarchived.
