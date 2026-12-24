# The lost tap: what a fresh player found (row RDR-5)

2026-12-24. An agent that had not built it played random strokes with real touch input in Chromium, in real time, beside the version before (`715998e`): seven screens, one to five fingers, music on and off, a page with much work, the next tap 0 to 1000 ms later on each kind of button and on the surfaces. The new version is `b97dc92`.

| Taps lost | New | Before |
|---|---|---|
| All fingers aimed at the radar | 1 of 401 | 63 of 308 |
| At the pad | 4 of 398 | 64 of 293 |
| At the bloom side | 1 of 397 | 72 of 294 |
| At the strip | 2 of 418 | 78 of 313 |
| Some fingers on the View button or in the gap between the canvases | 25 of 313 | 42 of 229 |
| All fingers there | 3 of 294 | 1 of 222 |
| Strokes that end 0 to 15 px from their start | 1 of 716 | 121 of 416 |

Each loss in the first four rows and in the last one was looked at: a finger near the rim had been given by the browser to View, to Play or to the page. No stroke whose fingers all landed on the four surfaces took a tap away.

## Two gaps of `noThrow()` of the library at `81103dd`, closed here by the line with `touchmove` in `plate.js`
1. A stroke that comes back to within 5 px of its start is still a throw. One finger: 11 of 20 taps lost (`tests/front/throw.mjs` holds this).
2. Two or more fingers that begin together and go 2 to 4 px in 8 ms: the first small move is under the 5 px and is not used, and the browser then lets no later one be used. With the library alone 77 of 576 taps were lost, with the line none. The standing test does not hold this one: two tries to make the stroke in it lost no tap with the library alone. A script of the player showed it, 80 ms before the tap, 12 to 35 px in 72 ms.

## Left, and the version before has it too
None is repaired: the finger is then on something that is not a surface to draw on. Backlog 06.
1. One finger on View or in the gap and another on a surface, both quick: often each time, even 0.7 s later.
2. A finger that lands 1 to 7 px from View or Play can be given to that button. A quick stroke from there can take a tap away that comes within 50 ms.
3. The pad is held, a second finger goes up over the panel and lifts, then the first ends with a flick: 9 of 10 lost, 10 of 10 before. With a slider or a button in the place of the panel: none now, all before.
4. The slider itself, as `backlog/06` says.

## Equal to the version before
A finger that trembles 0 to 12 px; a note of the pad when it starts, bends and ends; no note stays on; no error of the page; a second finger on a slider; the scroll of the panel; two fingers that spread. The first touch on the pad does not start the sound in a browser with the strict rule for sound, in both versions; Play does.

Not tried: a real phone, the APK, Safari, Firefox, the size of a real finger, the sound by ear.
