# What of rdr the library still does not have (row RDR-4)

2026-12-24, against `apcanario/toolkit` at `8a11e9a`. rdr runs on 5 of its parts (tabs, touch pad, radar, bloom, strip) and 6 of its engines (clock, haptics, pitch, sound start, stage, wake lock). The list before this one: `docs/plans/rdr-2/README.md`.

## The library could have it
| What | Where in rdr | What is missing there |
|---|---|---|
| **A repair of the touch pad** | `lib/instruments/touch-pad.js`, `input` | A held note ends too early: below. The patch: `touch-pad.patch` |
| **A lost keyup** | `main.js`, `held`, `keysUp` | The part keeps the note of a key when the page never hears that the key went up (another window, a menu, the Command key of a Mac, a page behind). rdr has 6 lines for it. Each app that gives the pad to the keys needs the same |
| **Escape lets all go** | `main.js`, `letGo` | The part has no call that takes the fingers off: rdr sends it a made-up `pointercancel` for each |
| **A list to edit** | `main.js`, `edit()` to `editUI()` | Step, copy, add and delete on a list with one item chosen. In the plan of the library, not built |
| **A range with a word** | `main.js`, `word()` | The part `slider` has the words, but it cost more in a drag (`docs/plans/2026-12-23-library.md`) |
| **A native list with its look** | `index.html`, five lists | No part. The list of the phone is the right one; a part would only be the contract |

## It is of rdr and stays
The drawing (`screen.js`), the tones and the effects (`sound.js`, `saw.js`), the maths (`engine.js`, `harmony.js`, `pulse.js`, `bloom.js`), turns of a loop (`clock.js`), the three layouts and the cards that change sides (`main.js`, `arrange()`), "Mine" in the storage (two lines; the engine `storage` is for a database), the styles of the pad (`plate.css`: here the pad is the whole canvas). The random numbers too: `engine.js` makes them from the seed, and the engine `random` would give other music for the same seed.

## Off by Pedro's word
A tap on the pad does not take the focus. The view button could be a `choice` that shows all three views: another look, so his decision.

## The note that ends too early: two causes
1. **In rdr, repaired in this row.** `main.js` kept a list of the keys that are down and emptied it when a new note began. An older key was then unknown, and when it went up, rdr took it for a lost keyup and ended the new note.
2. **In the library, open.** With Enter held, Control and an arrow end the note 0.4 s later. The part leaves the arrow to the browser, the browser moves the range, and the part takes that for a screen reader, whose touch it ends after `SPOKEN`. It does not look if a key is still down. The patch is one line. In a browser, with Enter held: 1 1 1 0 without it, and 1 1 1 1 with it, until Enter goes up; the short touch of a screen reader ends as before. No test of the toolkit was run with it.
