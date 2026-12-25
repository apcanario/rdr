# The library's own repair of the lost tap, taken (row RDR-7)

2026-12-25. `lib/` is taken at `da3b95a` of `apcanario/toolkit` (step TRAIN-5 of the library); before, `81103dd`. Real touch input in Chromium 159, 390 px, in real time, a page with much work. No real phone, no APK, no Safari, no Firefox.

## Does the library need the line with `touchmove` in `plate.js`?
`tests/front/throw.mjs`, 384 taps: 240 after strokes with one to five fingers, 144 with one finger more that rests on a button, on the panel that scrolls or on a slider. Taps lost:

| | All four places | Radar, pad, bloom | Strip |
|---|---|---|---|
| `main` (`a9a7501`): old library, the line for all four | 0 | 0 | 0 |
| Old library, no line | 180 | 109 | 71 |
| New library, no line | 74 | 0 | 74 |
| **New library, the line for the strip alone (now)** | **0** | **0** | **0** |

So the line is needless for three places and is needed for the strip: its part has no touches, the finger is on rdr's canvas.

## Why the test did not show the second gap before
`docs/plans/rdr-5/README.md`, gap 2: fingers that begin together in small steps. Two tries to hold it in the test had shown no fault. The cause was in the test: the first finger stood at 60 % of the height and jumped to 35 % when the second one landed, about 90 px. That jump was already a move that the old library used. Now the first finger stays, and with the old library alone 46 of 48 taps are lost after such a stroke of two to five fingers on the radar, the pad and the bloom side.
Also: the fingers must have rising numbers in the order in which they land. With a finger number 8 before number 1 Chromium threw nothing, and the strokes beside a second finger looked healthy in each version.

## The lost taps that backlog 06 names
| A stroke on a surface, and a second finger | Now | `main` |
|---|---|---|
| rests on a button, the panel or a slider | **0 of 144: solved** | 0 of 144, by the line |
| moves too, from a button, on the panel that scrolls or from a slider, five runs | 619 of 720 lost | 600 of 720 |

`node tests/front/throw.mjs . open` plays the last row, one recipe for each of the three, chosen because it loses taps. The two numbers differ by chance: four runs were equal or a little worse than `main`, the fifth was better (118 and 125 of 144), and in both versions the browser lets no move on a surface be used there (768 of 768 cannot be cancelled), so neither the line nor the library can act. At random it is less, 95 s of random strokes on each version, the same strokes for both:

| Random strokes | Now | `main` |
|---|---|---|
| A finger on View | 45 of 186 | 42 of 186 |
| On Play | 30 of 207 | 31 of 207 |
| A scroll of the panel | 38 of 186 | 39 of 189 |
| A slider and a stroke | 2 of 198 | 3 of 198 |
| **A quick drag on a slider alone** | 10 of 207 | 11 of 204 |

**The library solves none of these.** It uses the way of a finger that began on one of its surfaces; here a finger began on something else, and that finger is the throw.

## Is each touch as before?
192 random strokes on the four surfaces, one to five fingers, 0 to 140 px, also trembling and coming back, in `main` and now: the page is told the same each time (pointers, touches, mouse events, clicks, changes of a part, the focus, the zoom, the scroll). 0 differ. `main` beside itself: 0. The number of moves was not compared.

## Meant differences
1. A note that Enter or Space holds does not end 0.4 s after Control with an arrow. New case `pad: Control with an arrow does not end a held note`; on `a9a7501` the finger is gone after the arrow.
2. `lib/lib.css` has one rule for a search field, and `core.js` has code for fields. rdr has neither.
3. The new `radar` and `bloom` can stand in a page that scrolls (`data-swipe="page"`). rdr does not set it.
