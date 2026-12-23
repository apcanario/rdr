# rdr on the behaviour library: the result of step G11

2026-12-23, two sessions. For the next app that moves. The map: `2026-12-23-library.md`. The numbers of session 2 are in the changelog of that day.

## What rdr gained
- **For a finger: nothing.** That was the rule. 249 looks with their pictures are equal; no tap, drag, vibration or audio call differs (`npm run front`).
- **For a keyboard:** arrow keys, Home and End on the tabs; one Tab stop for each row of tabs, not five.
- **For a screen reader:** the tab that a panel belongs to, the word of a slider, and which of three switches is on.
- **Not gained: less code.** `index.html`: 21 lines come, 15 go. `lib/`: 152 lines that ship, 9.4 kB, 3.7 kB compressed.

## What the map got wrong
1. **`lib` in the build.** Do not name the folder. `take.py` brings `lib.css` and `lock.json` too, and nobody loads them. Name the two scripts.
2. **`tools/lib.mjs`.** Not needed: `ui/take.py` came after the map.
3. **`lib/**` in `force` of the gate.** Not needed: a file in no list runs everything. The gate only prints a note. So no guard file changes.
4. **Trap a was too small.** Not only the words of a range: `sync()` writes the words of four more places at each step of a Harmony range. One helper, `word()`, writes all of them.
5. **"Only the `names` blocks change."** The case `first:` prints the names too.
6. **The sums.** 21 and 15 lines, not 18 and 15 for the tabs alone and 7 by hand: the words of the ranges sit in lines that the tabs had changed already.

## What the map had right
Traps b to f as written. The cause of trap a is now proved: the browser skips an equal `textContent` only while nobody observes the page. The new `core.js` does not change that: 103 ms without the repair, 73 with it, 77 before.

## Traps that are new
- **Your measure can carry the fault.** `page.tap()` of Playwright leaves an observer in the page. The old app then looked as slow as the new one. Use `Input.dispatchTouchEvent`.
- **A planted fault can go blind.** One named `./lib/core.js` as "a file that does not ship". Now it ships. Run all plants again after the move.
- **Write the record from the map, not from the app.** A script made the expected blocks from the rules of section 2 and 5; then the app had to give the same text. It did, and that is a second proof.

## What the library and `ui/take.py` lack
1. `take.py`: a way to leave out `lib.css`. An app with one part of tabs does not need it, and `--check` fails if it is deleted.
2. `take.py --at`: it takes HEAD, so the lock can name a commit that did not touch `ui/lib/`. A line "the newest commit that changes it" would do; here it was given by hand.
3. The README: the trap of `page.tap()`, and that an app with an own gate need not list `lib/`.
4. The README: which browser it needs. `core.js` has `??=`: Chromium 85. An app that ran in an older WebView stops there.
5. `tabs`: nothing. A shared panel, two bars and a swap of the two sides worked with one listener.

## Minutes
Session 2: about 47 min, with the review. Session 1 is not recorded. One full proof takes 2 min here, all plants 2.5 min, the real time test 5 min for 13 rounds.
