# The play test

Why: Pedro plays rdr, he does not set it and leave it. He changes effects and settings while it sounds, so the load goes up and down, and on the phone it crackles and pops as things stack. Three fixes so far (v19, v22) were guesses that could not be measured on the phone. This finds out, on a desktop, what can be found out, and leaves one short listening script for the phone.

A first reading, 8 Dec 2026, v22, desktop headless Chrome: the audio thread used 16% of one core at the defaults and 32% with every effect up and many notes. A phone core is several times slower. So cost is the lead suspect, and T1 is the test that matters most.

## How it runs

- **Main chat: Sonnet, thin.** It reads this file and nothing else. It starts one Sonnet agent per test below, one after another, gives each only its section and the rules, and keeps only the one line each returns. It does not read results, code or logs.
- **Each agent** clones `apcanario/rdr` with push access, reads `CLAUDE.md`, `sound.js`, `clock.js` and `tools/clicks.py` (not the history, changelog or archive), runs its one test, writes `docs/tests/<name>.md` and its script as `tools/tests/<name>.py`, commits, pulls with rebase, pushes, and returns one line: the file and the headline finding. Pushed means saved: if the chat drops, everything before it is in the repo.
- **Resume.** A test whose `docs/tests/<name>.md` exists is done. Skip it.
- **Tests only.** No agent changes the app, fixes anything, or proposes rows. A finding is a number and where it came from. If a test cannot be done, the result file says so and why.
- **Short.** Each result file: what was run, one table, at most five lines of findings, what could not be measured. No narrative.
- **Setup every agent needs.** `npm run build`, then Playwright with Chromium (`PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers` if that folder exists), launched with `--autoplay-policy=no-user-gesture-required`, serving `dist/`. Sliders are `#s_<key>`; set one with `e.value=v;e.dispatchEvent(new Event('input'))`. Selects `#root`, `#scale`, `#prog` are set with `value` and a `change` event (they sit on a hidden tab; do not click them). Buttons: `#play`, `#dice`, `#reset`, `#view`, `#dSync`, `#dOwn`. `tools/clicks.py` shows how to record the output through an AudioWorklet and how to flag a click.

## T1 · cost (`cost`)

What does each thing cost the audio thread?

- Measure the CPU time of the browser's audio thread: in `/proc/*/task/*/`, the thread whose `comm` starts `AudioOutputDevi`; read `utime + stime` from its `stat` before and after 10 s of playing. Report it as a percentage of one core. Three runs each, take the middle one.
- Rows: stopped (context made, not playing); the defaults; then from the defaults, one thing at a time at full: each FX slider (tone 0.3, sweep, drive, chorus, phaser, wobble, echo, reverb, noise, waves), drum at 0.6 with 4, 16 and 32 hits, drum on its own effects, rings 12, max dots 4, note length 6 with loop 4, pad 0, bass 0, reverb 0, the touch pad with 4 fingers held; then everything at once.
- Findings: the cost of the graph at rest, the three most expensive things, and how the cost grows with the number of notes sounding.

## T2 · changing things while it plays (`moves`)

Does moving a control make a click?

- For every slider: play, set whatever makes that slider audible (drum sliders need drum 0.6; own-effects sliders need `#dOwn` on; noise colour and waves need noise 0.5), set Punch to 0 unless testing Punch (its noise layer reads as a click), wait 2 s, record 2 s untouched, then sweep the slider min to max to min in 40 steps over 2 s, then record 2 s more. Count clicks in each of the three windows.
- Same for each button and select: one press or change in the middle window. And Play, Stop, Play.
- Table: control, clicks before, during, after, largest jump. Findings: the controls that click when moved.

## T3 · a jam (`jam`)

Does it hold up under two minutes of someone playing with it?

- Seeded random: every 300 to 1500 ms, move a random control to a random value; twice, switch to the pad and back. Run once clean and once with the page frozen 150 ms every 1.3 s (as `tools/clicks.py` does).
- Log every 10 s: notes scheduled late, peak, share of samples over 0.6 and over 0.9, clicks outside control moves, audio thread cost as in T1, JS heap, and the count of live oscillators (wrap `OscillatorNode.prototype.start` and `onended`).
- Findings: does cost or the oscillator count climb and stay up; the worst 10 s and what was set then.

## T4 · level (`level`)

Where does stacking push the output into the ceiling?

- A grid: pad and bass at 0.5 and 1; chorus, phaser, echo, reverb all at 0, 0.5, 1 together; drive 0 and 0.6; drum 0 and 1. 12 s each. Peak, share of samples over 0.6, over 0.9, over 1.0.
- Findings: the settings from which more than 5% of samples are in the bend, and any sample over 1.0.

## T5 · the phone (`phone`)

No agent can hear the phone. This agent writes the listening script for Pedro, built from T1 to T4, and nothing else.

- At most eight steps, one minute each, in the order that splits the suspects fastest. Each step: exactly what to set from Reset, and one question answered yes or no. Example shape: "Reset. Play. Reverb to 0. Crackle?"
- Before writing it, check one thing in headless Chrome and say what you found: whether `AudioContext` has a `playbackStats` property (underrun counts). If it does, say so in the result; do not add it to the app.

## Last · the summary (`summary`)

One agent reads the five result files and writes `docs/tests/summary.md`: ten lines at most. What costs the most, what clicks, what climbs, what the phone script will settle. No recommendations.
