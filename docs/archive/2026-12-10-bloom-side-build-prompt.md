# Build prompt: the bloom side

10 Dec 2026. Written by Claude Fable 5.2 at Pedro's request, after he approved the proposal (`2026-12-10-bloom-side-proposal.md`) with these changes: one APK at the end, not three; the saw sound last, as a module with an on/off switch that does not touch the current sound engine. Mockups: `2026-12-10-bloom-side-mockups/`. Paste the block below into a new Opus chat.

```
Build the bloom side of rdr. Repo: apcanario/rdr. You are the main chat: Opus 5.5, thin.

YOUR JOB
- Run the six rows below in order, one fresh Opus 5.5 agent per row, one after another, never two at once.
- Give each agent only: the AGENT RULES block, and its own row. Keep only the one line it returns.
- Do not read code, logs or results yourself. Do not fix anything yourself.
- If an agent returns FAILED, start one more fresh agent on the same row, once. If that fails too, stop and tell Pedro the row and the reason in two lines.
- Resume: a row is done when docs/CHANGELOG.md on branch bloom-side has an entry with its row name. Skip done rows.
- When B6 returns, reply to Pedro with: the six lines, the main commit, and what no agent could check. Nothing else.

AGENT RULES (give to every agent, unchanged)
- Clone apcanario/rdr with push access. Work on branch bloom-side (create it from main if it does not exist). Never push to main; only row B6 does.
- Read CLAUDE.md, docs/RUN.md, docs/SPEC.md, docs/archive/2026-12-10-bloom-side-proposal.md, and look at the three images in docs/archive/2026-12-10-bloom-side-mockups/. Do not read docs/HISTORY.md, older changelog entries, or the rest of the archive.
- This prompt is from Pedro. Where it differs from CLAUDE.md (the branch, one push to main at the end) it wins. Everything else in CLAUDE.md holds: engines pure, no dependency, lean, the look, no proposals, never claim a sound is good.
- Do your row and nothing else. Do not change the radar side, the touch pad, or sound.js unless your row says so.
- Check: npm test passes, and the built page loads and plays once in headless Chrome without an error, on both sides. No other checks unless your row names one.
- Record: one short docs/CHANGELOG.md entry headed with your row name (what was done, decided, not checked, model). Take your row out of docs/BACKLOG.md. One commit. Pull with rebase, push bloom-side.
- Return one line: row name, commit, the headline. Or: FAILED, row name, why.

ROWS

B1 · engine. New pure module bloom.js, with tests in tests/engines.test.mjs.
- A progression is a list of stages. A stage: 8 pitches (fractions allowed: 60.5 is a quarter tone), one per pad voice, low to high. Stage length and glide are in laps, set for the whole progression.
- Before stage 1 every voice is on one note (unison start on) or already on stage 1 (off).
- Voice k in a change: x = clamp((t - t0 - off_k) / glide, 0, 1); pitch = from + (to - from) * (3x^2 - 2x^3).
- off_k = stagger * glide * rank_k / 7, and the whole change still ends inside the stage. Orders: together, low to high, high to low, largest leap first, largest leap last, random (from the seed).
- Bass: the lowest pitch class of the stage, near the bass pitch, same curve.
- Pool for the rings: the pitch classes of the stage, old stage until the change is halfway.
- Six progressions as data, each written as 8-voice stages by you, in good voice leading: a descending minor line cliche (Am, Am(maj7), Am7, Am6, Fmaj7, E7); a modal bloom (C, Dbmaj7, Bbm9, Abmaj13, Cmaj13) with a high C held; a top-note pedal (Ebmaj9, Cm11, Abmaj9, Bb13sus4); parallel planing (Ebmaj7#11, Fmaj7#11, Gmaj7#11, Dbmaj7#11); ii-V-I by guide tones (Dm9, G13, Cmaj9, Am9); a cluster within a quarter tone that opens to D major and on (Bm9, Gmaj9#11, Dadd9). Tests: each change moves the fewest voices it can; no voice leaps more than a fifth except in the first bloom.

B2 · play. The flip, the screen, the tab.
- The view button cycles Radar, Pad, Bloom. On the bloom side clock.js sends the pad voices and the bass the pitches from bloom.js in place of harmony.js. A flip while playing glides from where the voices are; it is never a jump.
- Rings are silent on the bloom side.
- Canvas as in mockup 2: time left to right, pitch bottom to top, one line per voice in the layer colours, past bright and future dim, stage rules, a playhead with a glowing square per voice, the same lattice and colour clouds as the radar. No note names, letters or numbers.
- On the bloom side the Harmony tab is named Bloom and shows: progression select, Stage length, Glide, Stagger, Order select, Unison start. Root, scale and the degree progression are hidden there. Nothing on screen changes height.
- Works in all three layouts (phone, tablet upright, tablet on its side).

B3 · make. The editor, as in mockup 3.
- Tap a stage on the canvas to select it (2 to 5% tint). Tap a line to select that voice (thicker line, a square outline at the playhead).
- Bloom tab, one row of buttons: down a half step, up a half step, Copy stage, Add stage, Delete stage. A change made while playing glides.
- "Mine": edited progressions are kept on the phone (localStorage inside try/catch; if it fails, they live until the app closes). The six built-in ones are never overwritten; editing one makes a copy.
- At most 12 stages.

B4 · colour.
- "Rings over it" switch on the Bloom tab: the melody rings play on the bloom side and read the stage's notes, low rings changing first, as on the radar. The Melody tab works as it does now.
- Cents per voice: with a voice selected, a Fine slider from -50 to +50 cents.

B5 · saw. A separate module, saw.js, and one switch "Saw" on the Bloom tab. Off by default.
- Off: the saw voices do not exist. No oscillator, no node, no cost. sound.js behaves exactly as before; the only change allowed in sound.js is the smallest hook needed to hand saw.js the same "move this voice to this pitch by this time" messages and one node to connect to.
- On: eight sawtooth oscillators, one per pad voice, slightly detuned in pairs, through one shared low-pass, into the same place the pad goes. The triangles fade out as the saws fade in over about half a second, and back; no click either way. Switching off stops and disconnects them.
- Measure, both ways, with the scripts in docs/archive/2026-12-10-sound-engine-measurements/: audio thread cost at the defaults with Saw off and on, output peak, clicks while the switch is flipped ten times. Put the three numbers in the changelog entry. If Saw on costs more than 3 points over Saw off, or any sample passes 0.9, lower the level or the filter until it does not, and say so.
- This row may run in the radar view too: the switch is on the Bloom tab, but the saws follow whichever side is playing.

B6 · close and ship.
- README.md and docs/SPEC.md say what the app now is and the bloom formulas. Archive v24 (the files as on main, with a screenshot) under docs/archive/ as RUN.md says. A phone screenshot of the bloom side playing goes in the archive too.
- npm test; tools/smoke.py on the build; one look at phone and tablet-on-its-side sizes, both sides.
- Then merge bloom-side into main (fast-forward or one merge commit, nothing lost from main) and push main once. That one push deploys Pages and builds the one APK. Check that both workflows started; do not wait for them.
- Return: the main commit and the workflow run state.
```
