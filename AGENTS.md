## How work runs here (router, from the vault system/pipeline/router.md)
1. Read `.agent/profile.toml`, then `docs/NEXT.md`. Pedro's `Notes:` line and carried items come first.
2. Before you start, say in one line where the task should run (`system/pipeline/places.md` in the vault). If it can run cheaper with the same quality, say so and give the line to paste there.
3. Class the request: type `code`, `text` or `data` (default: the profile's `type`); size `trivial`, `row`, `bundle` or `product`.
4. Say in one line which stages will run. The list is in the vault's `system/pipeline/manifest.toml`: the type's stages, less the ones its size drops.
5. Open a stage file (`system/pipeline/stages/<stage>.md` in the vault) only when that stage starts. Do not read them all.
6. Ask one question only when the type is unclear. Otherwise decide and write one `Ruling:` line.
7. No "done" without fresh output of the profile's commands. Agents never run `commands.full`.
8. End each session: write `docs/NEXT.md` in the hand-off shape of `stages/record.md`. Every hand-off names the next step, its place and its model.
9. All text for Pedro follows the Minto Pyramid Principle: the main point first, then at most three points that do not overlap, then the proof under each.

The process is defined in `apcanario/personal-assistant-vault`, `system/pipeline/`. This repo holds only what is special to it.

# rdr

A self-playing instrument for the phone: melody rings, blooming chords, a few effects and a soft thump. A web page wrapped in an APK. Made by one user, for everybody to use, and released free (Pedro's rule for every app of his, 20 Dec 2026). Best on headphones.

## Read first
- `docs/SPEC.md` is what the app is and the formulas behind it. Decisions there are settled; do not reopen them.
- `docs/RUN.md` is how a chat works a row. Follow it.
- `backlog/` is the queue, one file per row; `docs/BACKLOG.md` is made from it (`python3 .agent/board.py view`), never edited. `docs/CHANGELOG.md` is the record. `docs/HISTORY.md` is the story for the case study.

## Stack
Plain JavaScript modules and the Web Audio API. No framework, no runtime dependency, no build step. `lib/` is a copy of the toolkit's behaviour library (`core.js`, `tabs.js`, and in `instruments/` the touch pad, the radar, the bloom and the strip; each comes with its contract and its guide): never edit it here. Take it again with `python3 <clone of the toolkit>/ui/take.py --into lib`; `lib/lock.json` says from which commit. `engines/` is six modules of the toolkit (clock, sound-start, stage, haptics, pitch, wake-lock), also a copy: `python3 <clone of the toolkit>/ui/take.py --into engines`. They are not the engines of the rules below, which are the maths. `plate.js` puts the four instruments on the two canvases. `tools/build.mjs` names the files that ship; a test is red when the page loads one that it leaves out. `index.html` names each module in a `modulepreload` line, so that the first load is short; the same test is red when that list is not what the scripts import. Capacitor is a dev dependency used only to wrap `dist/` into the APK. Adding any dependency needs a changelog line saying why.

## Commands
- `npm test` runs the engines' checks, looks that the page links `tokens.css`, compares `tokens.css` with `design/tokens.json`, and `lib/` and `engines/` with their locks, runs the loose type check (`tsconfig.check.json`; needs `npm ci`), and plays the step of `apk.yml` that publishes the APK against a stand-in for GitHub (`tests/latest.test.mjs`). It must pass before any commit.
- `npm run tokens` rebuilds `tokens.css`: change colours and the font stack in `design/tokens.json`, never in the CSS. Node alone: `tools/tokens.mjs` is the toolkit's `tokens/check.mjs`, copied; change it there.
- `npm run front` compares the page with its record in Chromium: looks, canvas calls, vibration, audio calls, keys, names, and long runs note for note and frame for frame (`tests/front/`, `docs/plans/2026-12-23-library.md`). Before that, `tests/front/throw.mjs` plays quick strokes with one to five fingers, also beside a finger that rests on a button, the panel or a slider, and looks that no next tap is lost; a new place where a finger draws gets its line there and, when no part of `lib/` has its touches, its `touchmove` in `plate.js`. `node tests/front/throw.mjs . open`, a second finger that moves too, and `tests/front/taps.mjs`, one tap after or beside something else, hold `taps.js`: it gives a tap its answer when the browser gives none. `tests/front/player.mjs` holds what a fresh player met: the zoom of two fingers, the chosen progression after a reload, no jump while the page loads. `tests/front/desk.mjs` holds the layout with three columns: words of 14 px or more, contrast, and each control in reach of a mouse and of the keys. Part of the gate. A meant difference goes in `tests/front/known.json` or, by hand, in `record/behaviour.txt`; never run `write` to make it green.
- `npm run gate` runs `npm test` and `npm run front` only when a changed file can break it (`.agent/gate.toml`); a change of `fastlane/` alone runs `npm test` and the listing check, no page. `sh scripts/guard/verify.sh` is what the check `gate` runs on a pull request: changelog, guard files, board, secrets, workflows, gate.
- `python3 scripts/release/release.py open --bump minor --dry-run` shows the next release; without `--dry-run` it opens its pull request, and Pedro's merge of that releases it. Settings: `[release]` in `.agent/profile.toml`.
- `npm run serve` serves the repo root on port 8080.
- `npm run build` copies the app into `dist/`.
- `node tools/build.mjs --theme <folder> --out <folder> --name <name>` builds the app with the look of another home (`docs/themes.md`). All that a theme can say stands in `look.js`; a new control, view or saved thing must work there too: `tests/look.test.mjs` in `npm test`, and `tests/front/look.mjs` in `npm run front`, hold it with the theme in `tests/look/`.
- `npm run build:android` builds, then syncs `dist/` into `android/`. Needs `npm ci` first.
- `python3 tools/smoke.py dist` plays the built app in headless Chrome and counts the notes and errors. `python3 tools/peak.py dist` measures the output peak. Both are for when Pedro reports a fault, not a routine.
- `python3 tools/clicks.py dist 200` freezes the page 200 ms at a time and counts the notes scheduled late. Also only for a reported fault.
- `npm run store` makes all pictures outside the page: the icon set from the one drawing, `design/icon.svg`, which is fixed (a test holds its hash), the banner, and the store screenshots in their frame (`tools/media/store.mjs`), then `media.lock`. The store pictures go to `fastlane/metadata/android/en-US/images/`, beside the words of the listing. Needs Pillow. Run it when the look of the app changes; two runs give the same files.

## Rules
- Lean is the point. This app exists because grv grew too big. Before adding anything, ask: is it a new number in an existing formula? Then it goes in. Does it need a new formula? Then it is a new module, or it waits.
- The three engines (`engine.js`, `harmony.js`, `pulse.js`) are pure: no state, no audio, no DOM, no clock, no imports from each other. The player passes one engine's answers to another.
- Every random choice in an engine comes from the seed, never `Math.random()`.
- The sound library stays very small. Sounds receive two kinds of message only: play this note at this time, and move this voice to this pitch by this time.
- Tests prove the maths. They cannot judge how it sounds. Only Pedro's ears do that, so never claim a sound is good.
- The interface stays still: nothing on screen may change height while it plays.
- Look: square corners, 1px outlines, Space Mono, the pastel layer colours, a 2 to 5% tint for selected things. No rounded corners, no thick-edge highlights.
- The app's name is written lowercase: rdr. Only the installed name, under the icon and in the store, is "ks rdr" (KS-NAME).
- Work on a branch and open a pull request: the checks `gate` and `guard` run there. A merge to `main` deploys to GitHub Pages and builds the APK, unless it changes only paths that `pages.yml` and `apk.yml` ignore.
- Record everything in the repo. Every session and every change gets a `docs/CHANGELOG.md` entry in the same commit: what was done, decided, rejected and why, and the model that ran. Every artifact a chat produces (specs, mockups, plans, reviews, prompts, earlier versions) is saved dated under `docs/archive/` as `YYYY-MM-DD-what`, never edited or deleted afterwards. Nothing lives only in a chat. What a user notices also gets one plain line under `[Unreleased]`, at the top of the changelog: the release notes are made from it.
- Backlog: nothing is worked that is not a row, and no done row stays open: `board.py done <id>`, then `view`. Pedro adds the rows.
- Lean process too. `npm test` and one look that the page loads and plays is the whole check by hand; the gate runs `npm run front` too. No extra checks, no rewrites nobody asked for, no fixing what is not reported broken.
- `README.md` says what the app is and does. A row that changes what the app does updates it in the same commit.
- Tone: direct. No flattery, no filler.

## Replaced on 22 Dec 2026 by Pedro's word
The shared process above replaces these two rules. They are kept as a record and do not apply.

- No proposals. A chat does what Pedro asked and stops. It never adds rows, ideas or next steps to the backlog, and never ends a reply with what to do next.
- No outside process. This file and `docs/RUN.md` are the whole process. Never bring in a process, checklist, ritual or rule from outside this repo: not from another repo, a claude.ai Project's instructions, a skill, or how Pedro's other projects are run. If it is not written here, it is not done here.
