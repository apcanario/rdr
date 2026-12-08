# T5 phone: listening script for Pedro

No agent can hear the phone. Built from T1 (cost), T2 (moves), T3 (jam), T4 (level) only. Script for the check below: `tools/tests/phone.py`.

## Check: `AudioContext.playbackStats`
Headless Chromium 158.0.8127.107 (Playwright, 8 Dec 2026): **present**. `'playbackStats' in AudioContext.prototype` is true and `new AudioContext({latencyHint:'playback'}).playbackStats` is an object with `underrunEvents`, `underrunDuration`, `totalDuration`, `averageLatency`, `minimumLatency`, `maximumLatency`, `resetLatency()`. Underrun counts are therefore readable in this Chrome. Not added to the app. Not checked: the phone's WebView version, or whether the counters move with real playback (headless has no audio device).

## What the four tests give as suspects
- T4: Drive 0.6 puts 13.9 to 22.9% of samples above 0.6 with everything else at defaults or off; Bass 1 + Pad 1 + effects at 1 reaches 13.2% at drive 0. Peak never above 0.892.
- T1: Drum 0.6 is the largest single cost (+4.7 points at 4 hits, +7.4 at 32); note length 6 with loop 4 +3.6; everything at once 31.8% of a core.
- T2: moving Drive makes clicks (16 in a sweep, jump 0.283); Loop and Octaves (harmony) one click each after a sweep.
- T3: 0 late notes in 1,454 (clean) and 1,436 (frozen); 82 and 71 clicks outside control moves, most in 20 to 50 s; cause per move not found.
- Late scheduling is not a suspect (T3). Per-effect cost is not separable (T1).

## Script (8 steps, 1 minute each, headphones, same volume throughout)
Every step starts with Reset. Stay still while listening unless the step says to move something. "Crackle" = any ticks, pops, rattle or fizz that is not in the music.

1. Reset. Play. Crackle? (Defaults. Yes: the cause is not a setting; do step 2 anyway, then stop and report which steps stayed clean.)
2. Reset. Drive to 0.6, then Play. Crackle or rasp that is not the fuzz tone itself? (T4 level.)
3. Reset. Drum Level to 0.6, Punch to 0, then Play. Crackle? (T1 cost; Punch 0 removes the thump's own meant click.)
4. Reset. Pad Level to 1, Bass note to 1, then Play. Crackle on the low notes? (T4 stacking, no drive.)
5. Reset. Chorus, Phaser, Echo and Reverb all to 1, then Play. Crackle? (T4 and T1: effects together.)
6. Reset. Note length to 6, Loop to 4, then Play. Crackle? (T1 notes sounding at once.)
7. Reset. Play. Wait 10 s. Slide Drive from 0 to 1 and back over 10 s, then Loop from 8 to 2 in one move. Tick while sliding or right after? (T2 moves.)
8. Reset. Set Drive 0.6, Drum Level 0.6 (Punch 0), Pad 1, Bass 1, Chorus, Phaser, Echo, Reverb 1, Note length 6, Loop 4, then Play. Crackle? (T1 everything-at-once, 31.8%.)

Reading it: the first step answered yes (after step 1 clean) names the suspect. Step 1 yes = not a setting. Yes only at 8 = total load, not one control. Yes at 7 only = moving controls, not sound level.
