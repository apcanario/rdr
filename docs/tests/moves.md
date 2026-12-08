# T2 moves: does moving a control make a click?

Run: `npm run build`, then `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 tools/tests/moves.py dist` (headless Chromium, `--autoplay-policy=no-user-gesture-required`, 412x915). One fresh page per control. Play, make the control audible (drum 0.6 for drum sliders, `#dOwn` on for dDrive/dTone/dRev, `#dSync` off for dBpm, noise 0.5 for ncol/waves/wlen), Punch 0 except for dPunch, wait 2 s, then three 2 s windows. Sliders: min to max to min in 40 steps of 50 ms in the middle window. Buttons and selects: one press at the start of the middle window, with drum 0.6, Punch 0, noise 0.5, waves 0.5 set. Play/Stop/Play: stop at 0 s, play at 1 s of the middle window. Output recorded through an AudioWorklet stamped with currentFrame; click = sample jump above 0.02 and above 8 times the mean jump of the 10 ms before, events merged within 50 ms (same rule as `tools/clicks.py`). Largest jump = biggest flagged jump over the three windows.

| control | before | during | after | largest jump |
|---|---|---|---|---|
| rings | 0 | 0 | 0 | - |
| maxDots | 0 | 0 | 0 | - |
| spread | 0 | 0 | 0 | - |
| grid | 0 | 0 | 0 | - |
| drift | 0 | 0 | 0 | - |
| probability | 0 | 0 | 0 | - |
| centre | 0 | 0 | 0 | - |
| span | 0 | 0 | 0 | - |
| gap | 0 | 0 | 0 | - |
| chordLaps | 0 | 0 | 0 | - |
| glide | 0 | 0 | 0 | - |
| bass | 0 | 0 | 0 | - |
| hCentre | 0 | 0 | 0 | - |
| hSpan | 0 | 0 | 1 | 0.547 |
| hGap | 0 | 0 | 0 | - |
| loop | 0 | 0 | 1 | 0.484 |
| len | 0 | 0 | 0 | - |
| pad | 0 | 0 | 0 | - |
| tone | 0 | 0 | 0 | - |
| sweep | 0 | 0 | 0 | - |
| drive | 0 | 16 | 0 | 0.283 |
| chorus | 0 | 0 | 0 | - |
| phaser | 0 | 0 | 0 | - |
| wobble | 0 | 0 | 0 | - |
| echo | 0 | 0 | 0 | - |
| space | 0 | 0 | 0 | - |
| noise | 0 | 0 | 0 | - |
| ncol | 0 | 0 | 0 | - |
| waves | 0 | 0 | 0 | - |
| wlen | 0 | 0 | 0 | - |
| drum | 0 | 0 | 0 | - |
| dPunch | 1 | 2 | 0 | 0.030 |
| dLen | 0 | 0 | 0 | - |
| duck | 0 | 0 | 0 | - |
| dHits | 0 | 0 | 0 | - |
| dRand | 1 | 0 | 0 | 0.058 |
| dBpm | 0 | 0 | 0 | - |
| dDrive | 0 | 1 | 0 | 0.026 |
| dTone | 0 | 0 | 0 | - |
| dRev | 0 | 0 | 0 | - |
| dSync | 0 | 0 | 0 | - |
| dOwn | 0 | 0 | 0 | - |
| dice | 0 | 0 | 0 | - |
| reset | 0 | 0 | 0 | - |
| view (pad) | 0 | 0 | 0 | - |
| root (9->2) | 0 | 0 | 0 | - |
| scale (minor->major) | 0 | 0 | 0 | - |
| prog (->i · iv) | 0 | 0 | 0 | - |
| play/stop/play | 0 | 0 | 0 | - |

Findings:
- drive (`s_drive`): 16 clicks during the sweep, largest jump 0.283 (`apply()` in sound.js swaps the shaper curve when drive changes).
- hSpan (1 click, 0.547) and loop (1 click, 0.484) clicked in the window after the sweep, not during it; the sweep ends on the minimum (hSpan 1, loop 2).
- dDrive: 1 click during (0.026), dPunch: 2 during (0.030) and 1 before (0.085, default Punch 0.4 is meant); dRand: 1 before the move (0.058, untouched), 0 during.
- ncol: no flagged click, but the largest raw jump during the sweep is 0.118 against 0.013 before (below the click rule).
- Every button, select and Play/Stop/Play: 0 clicks in all three windows.

Not measured: the exact time of the hSpan and loop clicks inside the after window (the script counts per window only); one run per control, no repeats, so the single clicks are not shown to repeat; headless Chromium with no audio device, not the phone; Random's baseline click was not investigated.
