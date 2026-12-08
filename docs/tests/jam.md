# T3 jam

Run 8 Dec 2026 on `dist/` from `npm run build`, headless Chromium (Playwright, `--autoplay-policy=no-user-gesture-required`, `--enable-precise-memory-info`), 2-core Linux sandbox, viewport 412x915. Script: `tools/tests/jam.py` (SEED 7, 120 s).

Run: play, then every 300-1500 ms (seeded) one random control set to a random value: any `#s_` slider, `#root`, `#scale`, `#prog`, `#dSync`, `#dOwn`, `#dice`. View to pad at 40 s and 80 s, back to radar 4 s later. Two conditions: clean, and page frozen 150 ms every 1.3 s. Each condition ran twice with the same seed: once with an AudioWorklet recorder on the output (late notes, peak, share over 0.6 and 0.9, clicks, oscillators), once without it (audio thread cost, heap). With the recorder attached, the `AudioOutputDevi` thread read 0.2% (the render moves to another thread), so cost comes from the run without it. Notes late = oscillator `start(t)` with t before `currentTime`. Click = jump >0.02 and >8x the mean jump of the 10 ms before; outside = not within 150 ms after a control move or view switch. Cost in % of one core. Heap in MB. Osc = live oscillators (started, not yet ended) at the end of the window.

| Window s | Late/notes | Peak | >0.6 % | >0.9 % | Clicks (outside) | Cost % | Heap MB | Osc | Frozen: late/notes | Peak | >0.6 % | >0.9 % | Clicks (outside) | Cost % | Heap MB | Osc |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0-10 | 0/12 | 0.51 | 0.0 | 0.0 | 0 (0) | 12.2 | 5.0 | 20 | 0/12 | 0.69 | 0.07 | 0.0 | 0 (0) | 15.7 | 5.1 | 20 |
| 10-20 | 0/16 | 0.55 | 0.0 | 0.0 | 0 (0) | 10.5 | 5.2 | 24 | 0/12 | 0.58 | 0.0 | 0.0 | 0 (0) | 12.4 | 5.4 | 24 |
| 20-30 | 0/54 | 0.85 | 0.66 | 0.0 | 21 (16) | 18.1 | 6.2 | 28 | 0/56 | 0.88 | 0.68 | 0.0 | 19 (14) | 18.3 | 6.2 | 30 |
| 30-40 | 0/74 | 0.84 | 0.5 | 0.0 | 25 (20) | 20.0 | 6.4 | 34 | 0/74 | 0.87 | 0.81 | 0.0 | 25 (22) | 19.6 | 6.3 | 32 |
| 40-50 | 0/60 | 0.83 | 0.52 | 0.0 | 10 (9) | 21.2 | 7.2 | 36 | 0/60 | 0.8 | 0.37 | 0.0 | 11 (8) | 21.8 | 7.0 | 34 |
| 50-60 | 0/84 | 0.81 | 0.75 | 0.0 | 6 (5) | 23.8 | 8.3 | 34 | 0/84 | 0.86 | 1.12 | 0.0 | 3 (2) | 21.7 | 7.2 | 32 |
| 60-70 | 0/80 | 0.84 | 0.5 | 0.0 | 5 (4) | 19.1 | 7.3 | 36 | 0/82 | 0.84 | 0.7 | 0.0 | 2 (2) | 21.4 | 8.6 | 36 |
| 70-80 | 0/150 | 0.85 | 3.84 | 0.0 | 1 (1) | 22.6 | 7.5 | 40 | 0/136 | 0.86 | 3.62 | 0.0 | 3 (3) | 22.4 | 7.5 | 42 |
| 80-90 | 0/224 | 0.86 | 5.43 | 0.0 | 4 (3) | 21.4 | 7.8 | 44 | 0/224 | 0.87 | 6.17 | 0.0 | 3 (3) | 20.9 | 7.5 | 40 |
| 90-100 | 0/230 | 0.87 | 4.6 | 0.0 | 3 (2) | 19.7 | 8.4 | 40 | 0/228 | 0.86 | 5.74 | 0.0 | 1 (0) | 23.1 | 8.3 | 40 |
| 100-110 | 0/242 | 0.87 | 7.34 | 0.0 | 19 (17) | 23.1 | 8.7 | 48 | 0/240 | 0.86 | 7.7 | 0.0 | 13 (9) | 24.6 | 8.8 | 48 |
| 110-120 | 0/228 | 0.85 | 7.14 | 0.0 | 5 (5) | 22.4 | 8.9 | 32 | 0/228 | 0.86 | 9.75 | 0.0 | 11 (8) | 24.6 | 8.8 | 30 |

Findings:
- Notes scheduled late: 0 of 1,454 clean and 0 of 1,436 frozen; smallest lead 286 ms clean, 82 ms frozen (window 60-70).
- Cost rose from 12.2% (0-10 s, defaults) to 18-24% from 20 s on and stayed there; clean worst 23.8% (50-60 s), frozen worst 24.6% (100-110 s and 110-120 s). The settings that were moved also changed, so the rise is not separable from them.
- Oscillators: 20 at start, 28-48 afterwards, 30 in the last window (clean and frozen); it went up and down with note count and did not climb to a stable higher level. Heap 5.0 to 8.9 MB, rising through the run (no forced collection).
- Clicks outside control moves: 82 clean, 71 frozen, most in 20-50 s (clean 16, 20, 9; frozen 14, 22, 8). Worst 10 s for clicks, both runs, 30-40 s: 25 clicks, set then: hGap=0.25, maxDots=4, wlen=3, ncol=0.72, hCentre=77, dDrive=0.62, centre=90, noise=0.16, chordLaps=7, duck=0.66 (the same moves in both runs).
- Share over 0.6 reached 7.3% clean and 9.75% frozen (110-120 s); over 0.9 none in any window, peak 0.88.

Not measured: which of the moves in a window caused its clicks; sound quality; real-phone cost (a sandbox thread, not the phone's); runs repeated for spread (one seed, one run per condition); heap after a forced collection.
