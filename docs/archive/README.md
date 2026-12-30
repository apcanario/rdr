# Archive

Every earlier version of rdr, runnable, with a screenshot taken while it plays (412 x 915, Play pressed, 3.3 s in). Nothing here is edited or deleted. To run one, serve its folder (`python3 -m http.server`) and open it; v00 to v09 load their fonts from Google and fall back to system fonts offline.

| Folder | Time (8 Dec 2026) | What it is |
|---|---|---|
| `2026-12-08-v00-spiral-spike` | 00:22 | Teardown of Harmony Bloom with a playable reconstruction |
| `2026-12-08-v01-engine-bench` | 00:46 | First engine (one dot per ring, a spiral) and a test bench |
| `2026-12-08-v02-shapes` | 00:50 | Dots per ring, drawn as polygons |
| `2026-12-08-v03-mixed` | 00:54 | Single dots for melody plus two shaped rings as pulse |
| `2026-12-08-v04-one-model` | 00:58 | The model that stuck: dots on rings, Spread and Grid, rings glow |
| `2026-12-08-v05-harmony` | 01:10 | Eight pad voices, chords that glide, chords drive the melody |
| `2026-12-08-v06-hand-glide` | 01:14 | Hand changes glide too |
| `2026-12-08-v07-range-tabs` | 01:20 | Range controls and three tabs. Also `pedro-phone-0122.jpg`, Pedro's own screenshot of this version on his phone |
| `2026-12-08-v08-fx` | 01:24 | FX tab; status line removed |
| `2026-12-08-v09-drum-waves` | 01:30 | Drum tab, pulse engine, noise waves |
| `2026-12-08-v10-restyle` | 01:37 | The look: Space Mono, square, 1px, trails |
| `2026-12-08-v11-full-width-radar` | 01:39 | Radar tile spans the width. Last version of the design chat |
| `2026-12-08-v12-repo` | 01:53 | First version in the repo: bundled font, safe areas, wake lock. Screenshot is the store shot |
| `2026-12-08-v13-thump-fix` | 02:25 | Softer thump and a safer output stage. Never deployed on its own |
| `2026-12-08-v14-thump-bass` | 02:35 | Punchier, louder, ducking thump and a bass note under the chords |
| `2026-12-08-tablet-mockups` | 02:38 | Two static mockups for the Legion Y700 in landscape (1280 x 800): A rows, B faders, C rows in three equal columns (Pedro's proposal), D the same anchored to the bottom (rejected), E sliders on top with transport and tabs at the bottom, F portrait with two-column sliders, and the page that draws them. Not the app |
| `2026-12-08-v15-tablet-fullscreen` | 03:00 | Three layouts and full screen |
| `2026-12-08-radar-look-bench` | 10:05 | Silent test page for the radar look: comet tail, ripples (cut), glide warp, chord nebula, scope grid, thump, memory (both left out) |
| `2026-12-08-v17-pad-rings-stop` | 03:25 | On the pad the rings stop; the last version with the echo-ring radar |
| `2026-12-22-v25-before-tokens` | 22 Dec | The v25 code as it was before the colours moved to `tokens.css` |
| `2026-12-22-v25-before-colour-guard` | 22 Dec | The v25 code with `tokens.css`, as it was before `screen.js` could do without a colour |
| `2026-12-23-v25-before-library` | 23 Dec | The v25 code as it was before the tabs moved to the behaviour library |
| `2026-12-08-v16-touch-pad` | 03:15 | The touch pad, with the rings still playing underneath |
| `2026-12-08-v15-layout-shots` | 03:00 | Screenshots of v15 in its three layouts (phone, tablet upright, tablet on its side) and after a tab swap; plus the v16 touch pad being played (`pad-phone.jpg`, `pad-landscape.jpg`) |
| `2026-12-08-rebuild` | | How this archive was rebuilt: `replay.py`, the edit scripts in `patches/`, the original files in `base/`, and `shots.py` |
| `2026-12-24-v25-before-engines` | 24 Dec | v25 as it was before six engines of the toolkit took the place of its own code, with its `lib/` |
| `2026-12-24-v25-before-parts` | 24 Dec | v25 as it was before the radar, the bloom, the strip and the touch pad ran on parts of the library, with its `lib/` and `engines/` |
| `2026-12-24-v25-before-no-throw` | 24 Dec | v25 as it was before a quick stroke left the next tap alone: the two files of rdr that changed. Its `lib/` is that of commit `715998e` |
| `2026-12-25-v25-before-train-5` | 25 Dec | v25 as it was before the library took the lost tap over for three of the four surfaces: the two files of rdr that changed. Its `lib/` is that of commit `a9a7501` |
| `2026-12-25-v25-before-taps-and-fine` | 25 Dec | v25 as it was before the repair of Fine at -50 and of the lost taps: the two files that changed. The others are those of commit `2ae1bba` |
| `2026-12-30-v25-before-themes` | 30 Dec | v25 as it was before the app could take a second theme: the files that changed. The others are those of commit `1f267c2` |

From v12 on, versions are archived from the repo before each change, as `docs/RUN.md` says.

## How far to trust it

The design chat overwrote each version with the next. The archive was rebuilt afterwards by replaying the saved edit scripts over the original files. The replay ends byte-identical to the live app for `index.html`, `engine.js`, `harmony.js` and `pulse.js`.

- **Proven end to end:** the engine files from v04 on, `harmony.js` throughout, and the page from v07 on.
- **Retyped from the chat, consistent but not proven:** v01 to v03 (engine and page), and the page of v04 to v06. Every later edit script found its exact anchors in them.
- **Original file, untouched:** v00.
