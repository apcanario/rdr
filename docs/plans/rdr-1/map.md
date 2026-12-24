# The parts of rdr that are its own: a map for the next session

2026-12-24, row RDR-1. A map only: nothing here is moved. File and line are of the commit that brings this file. "Library" is `ui/lib/` of `apcanario/toolkit` at `960ff7c`.

| Part | Where: script | Where: markup and look | Behaviour (could go to the library) | Look, sound and data (stay in rdr) | The library has |
|---|---|---|---|---|---|
| **Touch pad** | `main.js:174` down, `:182` move, `:183` lift, `:167` `aim`, `:173` `bendTouches`; `clock.js:38` range, notes, `padPitch`; `screen.js:79` `drawPad` | `index.html:101` `#cv`, the canvas of all three views | up to four fingers, each on its own; the pad holds a finger that leaves it; the place is cut at the edge; the system can take a finger; a change of the view lets all go | the nearest note, the lean to the finger that dies in 0.35 s, 15 ms at the touch and 10 or 18 ms at a new note, the trail, four colours, the voice (`sound.js:116` to `:127`) | `instruments/touch-pad.js`, made from this pad (and from groovebox) |
| **Radar** | `main.js:153` a tap on the rim; `screen.js:98` to `:140` the drawing | `index.html:101` | a tap outside 0.3 of the smaller side takes the nearest of eight places and turns it on or off; the middle does nothing | rings, dots, tails, sweep, clouds, the ripple of the thump; it needs `layout` and `angle` of `engine.js` and the hits of the clock | nothing. It is step 13 of the components plan: "the radar needs plain data first" |
| **Bloom side** | `main.js:156` a tap; `screen.js:46` `bloomHit`, `:43` `bloomGeo`, `:51` `drawBloom` | `index.html:101` | a tap picks a stage by x, and the line that is within 14 px by y, or no line | six stages across, the past bright and the future dim, the eight lines | nothing |
| **Stage editor** | `main.js:65` to `:70` markup, `:80` `edit`, `:87` `step`, `:88` `editUI`, `:134` to `:139` | built by the script | five buttons that are off when they can do nothing; a range from -50 to 50 that is off with no line | half steps, cents, copy, add, delete, "Mine" and its place in the storage | `button.js`, `slider.js`: contracts for the buttons and the range. They repair nothing here (`2026-12-23-library.md`) |
| **Strip** | `screen.js:141` to `:147` | `index.html:102`; `:31` 28 px | none: nobody can touch it | the ruler, the marks of the chord, nine marks for the voices | nothing that fits. `instruments/meter.js` shows one level, not nine places |
| **Native select** | `main.js:121` `opts`, `:78` `fillB`, `:130` to `:133`, `:140` | `index.html:78`, `:79`, `:82`; `:33`, `:34` the look; `#border` in `main.js:60` | the list of the phone itself: its wheel or its sheet, its keys, its name for a screen reader | five lists; the group "Mine" | nothing: `menu` is not built. `choice.js` is for a few that are all in view; the lists here have 4 to 12, and `bprog` grows |
| **View button** | `main.js:187`, `:188` | `index.html:100`, `:28` | goes round three views; says the next one | the words | `choice.js` could show all three at once: another look, so a decision for Pedro |
| **Range with a word** | `main.js:19` `DEF`, `:46`, `:44` `word` | `index.html:48` to `:50` | the word is told in place of the number; only a new word is written | 43 names, limits and words | `slider.js`; the reason against it is in `2026-12-23-library.md`. `instruments/dial.js` with `fader.html` is a fader: up and down, so another hand |

## Where a finger would feel a difference
1. **Touch pad, the frames.** The part draws in a loop of its own (`frames.js`). rdr draws the pad, the clouds and the strip in one frame of the engine `stage`, and bends the voices in the same frame. Two loops would bend the pitch in one and draw it in the other. Take the behaviour, give it no `frame()` of a look, and leave the drawing in `stage`.
2. **Touch pad, a held finger.** The part lets a finger go on `lostpointercapture` and when a move comes with no button pressed. rdr waits for `pointerup` or `pointercancel`. For a finger it is the same; for a mouse that lets go outside the window the part is the better one.
3. **Touch pad, the values.** The part rounds a place to the step of its range. rdr needs the place itself, for the lean: `step="any"`, or read `detail.at`. `y` goes up in the part and down in `aim`. The limits of the range move with Centre and Octaves.
4. **Touch pad, keys.** The part gives the pad to the keys, and it takes the focus at a tap. rdr has no key on its canvas (backlog 06 names it as a fault). That is new behaviour: a yes of Pedro.
5. **Touch pad, the vibration.** The part has none. Both lengths and the 30 ms between two stay in rdr, and must be called in `partchange`, in the task of the touch.
6. **The canvas is one for three views.** The surface of the pad would be there only while the pad is in view, over or round `#cv`. `touch-action:none` stays, or the page scrolls under the finger.
7. **Native select.** Each list of our own is slower to the hand than the one of the phone: it opens in the page, and it has no wheel. Leave it native.

## What the next session must know
1. **The proof is there for all of it**: `npm run front`, now with the long runs. The runs `pad:` hold each move of a finger, the bend in each frame, and the vibrations.
2. **`main.js` was cut out byte for byte.** It has the five parts above in one file. The pad (`:157` to `:184`) can leave it alone: it needs `C`, `S`, `H`, `buzz`, `draw` and `kick`.
3. **The strip and the radar share a frame.** A part for one of them must be able to draw when it is told to, not in its own loop.
4. **Order, if it is worth it:** the pad first, because the library was made from it. Radar, bloom and strip have one user, rdr: a second app must ask first.
