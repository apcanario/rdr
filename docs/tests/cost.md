# T1 cost

Run 8 Dec 2026 on `dist/` from `npm run build`, headless Chromium (Playwright, `--autoplay-policy=no-user-gesture-required`), 2-core Linux sandbox, viewport 412x915. Script: `tools/tests/cost.py`.

Method: a fresh browser per run; settings applied, `#play` clicked, 3 s warm-up, then utime+stime of the `AudioOutputDevi` thread read from `/proc/<pid>/task/<tid>/stat` before and after 10 s of wall time. Three runs per row, the middle one reported. Each row changes only what it names, from the defaults (drum level is 0 at the defaults, so every drum row sets it to 0.6). "Stopped": play, stop, wait 1.5 s, then measure. Touch pad: `#view`, then four `pointerdown` events dispatched on the canvas at different points, held. "Everything at once": every FX slider at 1 (tone 0.3), drum 0.6 with 32 hits and own effects (drive, tone, reverb 1), rings 12, max dots 4, note length 6, loop 4. The last rows are a growth series. Oscillator starts per second is counted by wrapping `OscillatorNode.start` (includes the drum and touch voices, not the always-running LFOs started at init).

| Row | Audio thread, % of one core (median of 3) | The three runs | Oscillator starts per s |
|---|---|---|---|
| stopped (context made, not playing) | 9.1 | 8.6,9.1,9.2 | 0.0 |
| defaults | 12.8 | 11.9,12.8,13.1 | 1.8 |
| fx tone 0.3 | 12.1 | 11.4,12.1,14.1 | 1.8 |
| fx sweep 1 | 13.2 | 12.1,13.2,14.1 | 1.8 |
| fx drive 1 | 12.5 | 12.3,12.5,13.2 | 1.8 |
| fx chorus 1 | 12.3 | 11.2,12.3,14.0 | 1.8 |
| fx phaser 1 | 12.2 | 11.2,12.2,12.8 | 1.8 |
| fx wobble 1 | 13.1 | 11.1,13.1,13.4 | 1.8 |
| fx echo 1 | 12.9 | 10.3,12.9,13.6 | 1.8 |
| fx space 1 | 10.6 | 10.4,10.6,10.7 | 1.8 |
| fx noise 1 | 12.1 | 10.7,12.1,12.4 | 1.8 |
| fx waves 1 | 11.4 | 11.3,11.4,12.2 | 1.8 |
| drum 0.6, 4 hits | 17.5 | 15.8,17.5,21.0 | 2.8 |
| drum 0.6, 32 hits | 20.2 | 19.4,20.2,23.2 | 9.8 |
| drum 0.6, 4 hits, own effects (drive 1, tone 1, reverb 1) | 18.2 | 18.2,18.2,19.9 | 2.8 |
| rings 12 | 13.9 | 13.3,13.9,15.0 | 4.8 |
| max dots 4 | 13.9 | 13.0,13.9,14.0 | 2.2 |
| note length 6, loop 4 | 16.4 | 15.8,16.4,17.7 | 4.4 |
| pad 0 | 14.0 | 12.7,14.0,14.1 | 1.8 |
| bass 0 | 13.6 | 13.0,13.6,14.1 | 1.8 |
| reverb 0 | 12.9 | 12.2,12.9,13.0 | 1.8 |
| touch pad, 4 fingers held | 15.0 | 14.8,15.0,15.4 | 0.0 |
| everything at once | 31.8 | 31.0,31.8,32.6 | 28.0 |
| growth: rings 2, max dots 1 | 12.1 | 10.9,12.1,13.2 | 0.6 |
| growth: rings 2, max dots 4 | 12.0 | 11.0,12.0,12.0 | 1.2 |
| growth: rings 6, max dots 1 | 13.4 | 13.1,13.4,14.3 | 1.4 |
| growth: rings 6, max dots 4 | 15.4 | 13.3,15.4,16.3 | 3.0 |
| growth: rings 12, max dots 1 | 15.3 | 13.8,15.3,15.4 | 3.0 |
| growth: rings 12, max dots 4 | 15.5 | 15.2,15.5,16.1 | 6.4 |
| growth: rings 12, max dots 4, len 6 | 19.5 | 14.2,19.5,19.5 | 6.4 |
| growth: rings 12, max dots 4, len 6, no reverb | 16.7 | 14.1,16.7,17.8 | 6.4 |

## Findings
- Graph at rest: 9.1% of a core with the context made and nothing playing; the defaults add 3.7 points (12.8%).
- Three most expensive: drum at 0.6 (+4.7 points at 4 hits, +7.4 at 32 hits, own effects +5.4), note length 6 with loop 4 (+3.6), the touch pad with 4 fingers (+2.2 over defaults). Rings 12, max dots 4, pad 0 and bass 0 sit at +0.8 to +1.2, inside the run-to-run spread.
- Every FX slider at full reads between 10.6 and 13.2 against 12.8 at the defaults: not distinguishable from noise (single-row spread is up to 3 points). Reverb 0 (12.9) is no cheaper than the defaults (12.8).
- Growth with notes: oscillator starts 0.6, 1.2, 1.4, 3.0, 6.4 per s cost 12.1, 12.0, 13.4, 15.3, 15.5% (about 0.6 point per start per s at note length 2.5); lengthening notes to 6 s at the same start rate adds 4 points (19.5%), so cost follows notes sounding at once more than notes started. Drum hits grow the same way, about 0.4 point per start per s (4 to 32 hits: 17.5 to 20.2%).
- Everything at once: 31.8% (31.0 to 32.6), 28 starts per s.

## Not measured
- Per-effect cost below about 2 points: the spread of three runs on this shared 2-core machine is larger than any single FX slider. Notes sounding at once were not counted directly, only estimated from starts per second and note length.
- A phone or the headless-Chrome numbers of the 8 Dec first reading (16% at the defaults there, 12.8% here): different machine, so the absolute figures do not compare.
- Output peak, clicks and late notes (see `tools/clicks.py`).
