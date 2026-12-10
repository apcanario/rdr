# Sound engine: what was measured, 10 Dec 2026

Headless Chromium, 2-core Linux sandbox. Audio thread CPU as in `tools/tests/cost.py` (8 s, two runs, both shown). `base` = v23, `new` = v24. Scripts here: `cost1.py` (cost of one setting), `patch.py` (make a variant of `sound.js`), `jam2.py` (the jam with every click classified), `wiggle.py` (swap one slider between two values every 50 ms and count clicks).

## Where the cost was (v23, % of one core)

| Variant | Stopped | Defaults | Heavy (12 rings, 4 dots, length 6, loop 4) | Drum 0.6 |
|---|---|---|---|---|
| v23 | 13.7, 13.9 | 17.2, 18.1 | 27.0, 28.4 | 26.1, 26.6 |
| no main reverb | 4.6, 4.7 | 7.1, 7.2 | 16.0, 16.2 | |
| no drum reverb | | | | 15.4, 18.1 |
| reverb impulse 2 s (is 4 s) | | 11.0, 12.1 | | |
| reverb impulse 0.25 s | | 7.0, 7.2 | | |
| reverb impulse mono | | 12.0, 12.0 | | |
| no chorus / no phaser / no compressor | 13.5-14.5 / 13.0 / 13.6-14.2 | | | |
| one filter for all notes | | | 24.5, 25.1 | |
| notes without the wobble feed | | | 27.0, 27.6 | |

- The main reverb is about 10 points: more than half of the defaults.
- The drum's own reverb cost about 9 points as soon as the drum sounded, with "own effects" off.

## Before and after

| Setting | v23 | v24 |
|---|---|---|
| stopped | 13.1, 13.7 | 12.9, 13.2 |
| defaults | 17.1, 17.6 | 15.1, 15.4 |
| heavy | 25.6, 27.6 | 23.5, 26.4 |
| drum 0.6 | 24.7, 25.3 | 14.9, 16.2 |
| drum 0.6, own drive 0.5 and reverb 0.6 | 25.4, 26.2 | 15.7, 16.1 |
| everything at once | 35.1, 36.7 | 25.4, 25.7 |

## Clicks

- Drive swapped 0 <-> 0.05 every 50 ms for 3 s: v23 58 clicks, largest jump 1.03. v24 0 clicks, largest jump 0.04.
- Drive swapped 0.10 <-> 0.14: v23 36 clicks (0.10). v24 0.
- The jam's "clicks outside control moves" (82 in `docs/tests/jam.md`): in a 60 s rerun, 43 of 64 clicks sit on a thump's own Punch click, and the rest sit a multiple of the echo time after one. They are the meant click and its echoes, not faults.
- With drive on and held still, the detector counts the fuzz's own edges as clicks (98 in 10 s at drive 0.6 on v23). It cannot judge a drive sweep; `wiggle.py` at low drive can.
- Duck 1, drum 0.8, Punch 0, pad 1, bass 1: 0 clicks, both versions. Loop and hSpan sweeps: 0 clicks, both versions.

## Not measured

The phone. Nothing here hears it or times its audio thread.
