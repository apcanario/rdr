# Lighter and faster, with nothing that changes for a person (row RDR-6)

2026-12-25. All numbers are from one machine with 4 cores and no graphics chip, Chromium 159, the version before (`71a7d8a`) and the new one in turn. A real phone is not measured.

## First load
A server with HTTP/2 and gzip, as GitHub Pages; the processor four times slower; a phone of 390 px; no cache. `ready` is when the controls work. The middle of 7 to 25 loads.

| Line | Ready before | Ready now | First paint before | now |
|---|---|---|---|---|
| Each answer 100 ms late | 724 ms | 527 ms | 352 ms | 356 ms |
| 1.6 Mbit/s, each answer 100 ms late | 1,013 ms | 835 ms | 332 ms | 332 ms |
| No delay, as from the memory of a phone | 387 ms | 341 ms | 172 ms | 208 ms |

31 requests before and now; 96,887 and 97,413 bytes. The browser found the 22 modules level by level, up to three more trips after `main.js`. Now the page names them all (`modulepreload`), and `tests/page.test.mjs` holds the list equal to what the scripts import. In the head the list came before the styles on a slow line (first paint 556 ms and not 392, in a run before this table), so it stands at the end of the page.

## Memory
The wobble is connected to the pitch of each voice. Chromium keeps the parameter of an ended voice as long as such a connection stands (3,013 `AudioParam` after 3,000 voices, 13 with the repair; the oscillators themselves go), and nothing took it off. Now a note, a finger on the pad and the saw let go when they end.

| | Before | Now |
|---|---|---|
| Alone in a page: 30,000 ended voices, the process | 151 MB | 110 MB |
| rdr, ten minutes, dense music (12 rings, loop 2 s) | 182 to 203 MB, 15,246 connections held | 184 to 187 MB, 34 connections held |
| rdr, ten minutes, as it comes | 185 MB, 1,232 connections held | 183 MB, 22 connections held |

About 1.4 kB for a voice, two voices for a note. By memory and not tried: Safari 14.0 may take `disconnect(parameter)` for a number of an output, and then the wobble would stop for all. With the settings as they come this is under 2 MB in ten minutes and not seen beside the noise; with dense music it grows as long as it plays.

## Frames
No change, and none is claimed: nothing in how the canvas is drawn is touched. Each version two times, 3 s for each view:

| | Before | Now |
|---|---|---|
| Radar | 23 and 28 frames/s, script 0.9 and 0.6 ms | 27 and 25 frames/s, script 0.6 and 0.7 ms |
| Pad | 60 and 60 | 60 and 60 |
| Bloom | 33 and 28, script 1.0 and 1.2 ms | 35 and 36, script 0.9 and 0.9 ms |

The script is about 1 ms of a frame. The rest is the drawing of the browser, here by the processor. A trial with no colour clouds (`nebula()` in `screen.js`) gave 60 frames/s on the radar and on the bloom side. So the clouds are what a frame costs on a machine with no graphics chip; on a phone with one this is not known.

## The check of a pull request
On GitHub it took 2 min 40 s to 3 min in the last two code changes (RDR-4, RDR-5), under the target of 5 minutes. `front.mjs` compared two equal styles again in each of 249 states; now one time. As the gate runs it (`GATE_TIER=small`), on a quiet machine, one run of each: 160 s before, 132 s now, with two cases more. On GitHub it is much less: the states took 68 s in RDR-5 and 60 s here, the proof 129 and 126 s, and the job 2 min 40 s and 2 min 42 s, so the job is not shorter. More browsers, more workers or more processes gave nothing on 4 cores: the processor is the limit.

## Left for Pedro, because a person would see, hear or feel it
- The colour clouds: above. Backlog 06.
- Fine at its left end says "+50 ct" and its thumb jumps; the view button has one name in each view. Backlog 06.
- A tap that is lost beside a finger on a button, a scroll or a slider. Backlog 06.
- 02, 03 and 04 of the backlog: each changes what one hears.

## Prepared, not started: `core.js` with the whole repair (step TRAIN-5 of the library)
Only when TRAIN-5 is in `main` of `apcanario/toolkit`. rdr has no call of `noThrow()` of its own; it has the line with `touchmove` in `plate.js`.
1. `python3 <clone>/ui/take.py --into lib`, at the commit of the merge. The names are in the lock.
2. `index.html`: `core.js?2` becomes `core.js?3`, in the import map and in the `modulepreload` line. `npm test` is red when only one of them changes.
3. `plate.js`: the line with `touchmove` is for the strip alone (`sc`): its part has no touches. The comment above it gets shorter.
4. First without step 3, then with it: `node tests/front/throw.mjs`. It holds the stroke that comes back to its start. It does not hold fingers that begin in small steps (`docs/plans/rdr-5/README.md`, gap 2): play these by a script, two to five fingers, 2 to 4 px in 8 ms, 12 to 35 px in 72 ms, a tap 80 ms later. One lost tap: the line stays for all four.
5. `npm run front`. The touch pad of the library also has another repair since `81103dd`: Control with an arrow no longer ends a held note. No case of the record plays that; write one, with the fault shown on the version before.
6. The plants of `throw`, `core.js` and `plate.js` again, then the records.
