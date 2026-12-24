# rdr on the shared library: what is there, and what is not (row RDR-2)

**Done since, row RDR-4 (2026-12-24):** the toolkit has the three parts, rdr takes them from there, and the files that stood in `lib/` here are gone; git has them at `e4bb2af`. What the library still does not have: `docs/plans/rdr-4/README.md`.

2026-12-24. The map before it: `docs/plans/rdr-1/map.md`. The record: `docs/CHANGELOG.md` of this day.

## Three parts for the library
`lib/instruments/` here has the form of `ui/lib/instruments/` of `apcanario/toolkit`: for `radar`, `bloom` and `strip` the behaviour (`.js`), the layout (`.css`), the bare markup (`.html`), the contract (`.json`), and the guide (`.guide.json`) with a good example that plays when it is copied and a bad one. `ui/guide-check.mjs` of the toolkit at `9514fb4` finds no fault, and its test mounts all six examples. No file of the library changes for them: they import `../core.js` and `./frames.js`.

One thing they have in common, and the parts before them do not: **they draw only when they are told to.** `feed(part, ask)`: where the data comes from. `wear(part, look)`: what draws it. `draw(part)`: now. An app that has a clock has a frame already, and rdr draws the big canvas and the strip in one.

**To bring them in:** copy the files, put the commit of the toolkit in `since` of each guide (now it is the one of rdr), add a look, and a line in the README there. A page with no clock of its own needs a loop that calls `draw(part)`.
**Then in rdr:** `take.py tabs touch-pad radar bloom strip --into lib`, change `parts/instruments/` to `lib/instruments/` in `screen.js`, `main.js`, `plate.js`, `index.html` and `tools/build.mjs`, and delete `parts/` and `tests/parts.test.mjs`.

## What still does not run on the library or an engine
| What | Where | Why |
|---|---|---|
| The stage editor: step, copy, add, delete | `main.js`, `edit()` to `editUI()` | Five native buttons that are off by three comparisons; the rest is rdr's data (half steps, cents, "Mine"). The plan of the library has "list to edit", from two other apps, for the part that is to share |
| The focus at a tap on the touch pad | `main.js`, `pointerdown` | Off by Pedro's word: a touch stays as it was. Its keys and its name are on since row RDR-3 |
| Five native lists | `index.html`, `main.js` | The list of the phone has a wheel, keys and a name. The library has no `menu` |
| The ranges with a word | `main.js`, `DEF`, `word()` | The part `slider` cost more in a drag and repaired nothing (`docs/plans/2026-12-23-library.md`) |
| The buttons: Play, Dice, Reset, Unison, Rings over it, Saw, Tempo, Effects | `index.html`, `main.js` | Native buttons. The part `button` only turns `aria-pressed`, and rdr writes that from its settings, also after Reset |
| The view button | `main.js` | It goes round three views. `choice` could show all three: another look, so a decision of Pedro |
| The layouts, and the cards that move between two sides | `main.js`, `arrange()`, `render()` | It is the page of rdr |
| The drawing: radar, pad, bloom side, strip | `screen.js` | It is rdr's look. The parts give it the places |
| The styles of the touch pad | `plate.css` | `touch-pad.css` keeps 12 px free round the surface; in rdr the pad is the whole canvas |
| The tones, the effects, the reverb | `sound.js`, `saw.js` | It is rdr's sound. `sound-start` and `pitch` are engines |
| The maths | `engine.js`, `harmony.js`, `pulse.js`, `bloom.js`, `clock.js` | It is rdr itself. The timer is the engine `clock` |
| "Mine" in the storage | `main.js`, `keep()` | Two lines; no engine for a storage |

## The keys of the pad: done in row RDR-3, on Pedro's yes of 24 December 2026
What follows is the plan as it was. What was added to it: `docs/CHANGELOG.md`, 2026-12-24, RDR-3.

In `plate.js` take `hidden` away from both ranges and `data-controlled` from the pad, and give the pad and each range a name and words. That is all: the arrows then move a place, and Enter or Space holds a finger there. The focus at a tap is a question of its own: it stays off as long as `main.js` cancels the `pointerdown`.
