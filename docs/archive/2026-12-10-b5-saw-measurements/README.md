# B5 saw: what was measured, 10 Dec 2026

Headless Chromium, 2-core Linux sandbox, built `dist/`. Script: `saw.py` (run from the repo root), built on `cost1.py` and `wiggle.py` from `2026-12-10-sound-engine-measurements/`. Level 0.07 per saw voice, low-pass 1400 Hz, Q 0.7; nothing was lowered.

## Audio thread cost at the defaults (% of one core, runs sorted)

| Side | Saw off | Saw on |
|---|---|---|
| radar | 10.4, 12.1, 13.0 | 11.7, 12.9, 13.0 |
| bloom | 11.9, 12.4 | 13.0, 13.9 |

Medians: radar +0.8, bloom +1.3. Under the 3-point limit.

## Output peak and clicks (4 s Saw off, the switch flipped 10 times 1 s apart, 6 s Saw on)

| Run | Off held | Flipped ×10 | On held |
|---|---|---|---|
| radar 1 | 0 clicks, peak 0.51 | 1 click (largest jump 0.033), peak 0.65 | 0, 0.52 |
| radar 2 | 0, 0.45 | 1 click (jump 0.366, 0.5 s after the last flip, the off one), peak 0.58 | 0, 0.46 |
| radar 3-6 | 0, - | 0 clicks, peaks 0.55-0.74 | - |
| bloom 1-3 | 0, 0.37-0.46 | 0 clicks, peaks 0.34-0.45 | 0, 0.26-0.36 |

No sample over 0.9 in any run. Highest peak 0.74. Clicks while flipping: 2 in 9 runs of ten flips, 0 in the other 7. The 0.366 jump came in the wait before the saws are taken down, with their level already ~0.0003; whether it was the switch or a sandbox audio dropout was not settled.

## Not measured

The phone. How it sounds.
