# Fine at -50 and the lost taps: the numbers (row RDR-7, second part)

2026-12-25, against `2ae1bba`. Chromium of the tests, 390 px, real touch input. No real phone, no APK, no Safari, no Firefox, nothing judged by ear.

## Fine, on C4 (261.626 Hz)
One voice, Fine moved in this order. The pitch is the one that the app gives to the sound.

| Fine | Before: pitch, words | Now: pitch, words |
|---|---|---|
| -50 | 254.178 Hz, "+50 ct" | 254.178 Hz, "-50 ct" |
| 0 | **246.942 Hz (B3)**, "0 ct" | 261.626 Hz, "0 ct" |
| +50 | 254.178 Hz, "+50 ct" | 269.292 Hz, "+50 ct" |
| -50 | 239.912 Hz, "+50 ct" | 254.178 Hz, "-50 ct" |
| -40 | 227.758 Hz, "-40 ct" | 255.650 Hz, "-40 ct" |

The words in `aria-valuetext` are the same as on the page, before and now.

## Taps
`tests/front/taps.mjs`: a button, a tab, a list and the track of a slider in turn. Before: 12 taps for each way. A slider hears the touch itself and lost none.

| What comes before or beside the tap | Before | Now |
|---|---|---|
| Nothing, with a mouse and with a finger; music with a processor four times slower | 0 of 36 | 0 |
| A quick stroke from a slider, up, so that the panel rolls | 4 of 9 | 0 |
| The same, with music and a processor four times slower | 0 of 9 | 0 |
| A stroke, and a finger that moves from a button, from the panel or from a slider | 27 of 36 | 0 |
| Another finger that rests on the pad or on the strip | 18 of 24 | 0 |

Six ways more hold what must not change or double: quick taps, two at one time, a page that stands still, a finger that rests or moves. They are not in this table.

In the second row the list is not counted: it is in the panel that rolls, where a tap only stops the panel, before and now. Of eleven ways to drag on a slider only the two that go up and roll the panel lost taps (5 and 7 of 8 on Dice); to the side none did.
`node tests/front/throw.mjs . open`: 0 of 144 lost; 619 of 720 before.
