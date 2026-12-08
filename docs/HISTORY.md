# How rdr came to be

One chat, on a phone, on the night of 8 December 2026 (Lisbon time), from a question at 00:19 to a repo at about 02:00. This file is the story of that chat, written for the case study. Every version named here is runnable in `docs/archive/`, each with a screenshot taken while it plays.

Who did what: Pedro set the direction, judged everything by ear and eye on his phone, and made every decision recorded below. Claude (model: Claude Fable 5.2, in a claude.ai Project chat) did the research, wrote the formulas and the code, tested the maths, and proposed options where asked. No other agent or model took part.

## The starting point

Pedro had been building grv, a phone groovebox, for two weeks. It had grown: many engines, many layers, a lead-melody generator that took several rewrites and still sounded either random or dull. That night he came across Harmony Bloom, a MIDI plugin by Mario Nieto, and said it was "kind of what I wanted to do when I started Groovebox in the first place."

The brief, in his words: research how it works, "how it creates melodies and chords and harmonies", and work out how to reproduce the idea "for a mobile environment as a completely new app for generating blooming melodies and chords on the go for relaxing."

Two constraints came early and shaped everything after:

- **Understand, don't copy.** "I don't want to copy anything. I just want to understand what are the mathematics and the formulas."
- **Lean.** "Groovebox became an unwielding app. It's too big, too cumbersome, too many layers, too many engines. This needs to be simple in its formula, modular in its construction."

## Timeline

| Time | Version | What happened |
|---|---|---|
| 00:19 | | Pedro asks for the research. |
| 00:22 | v00 | Research done from the plugin's manual, a review and store pages. Published as a teardown page with a playable reconstruction at the top. |
| 00:26 | | Pedro asks for the maths, and invites disagreement. Answer: rhythm and melody are clock arithmetic; there is no chord-progression engine in the original. |
| 00:31 to 00:41 | | Four questions in a row: how rings give different metres, how to avoid repetition, how many constraints, how a ring gets its notes. Answered as formulas and rules, no code. |
| 00:45 | | "Let's start on the engine." First `engine.js`: four formulas, one function, tested. |
| 00:46 | v01 | Pedro cannot test a bare JavaScript file. A test bench is built around the engine. |
| 00:50 | v02 | Pedro wants dots joined per ring as shapes (triangle, square), not one line through all dots. The engine gains dots per ring. |
| 00:54 | v03 | "This one is more chaotic, even though it looks better because of the rings. The other one sounded better." A mixed default is tried. |
| 00:55 | | Pedro proposes the model that stuck: no lines, no shapes, a few rings with one or two dots, a control for how randomly they are spread, the ring that plays glows. |
| 00:58 | v04 | The melody engine is rewritten around that model. The shape picker is deleted. |
| 00:59 | | Pedro shares a video of chords gliding into each other. Claude cannot watch video and says so; Pedro sends six screenshots, which are enough to read the mechanism. |
| 01:05 to 01:08 | | Decisions on the chord layer: glide measured in laps, chords drive the melody, rings switch chord staggered for a little dissonance, the whole thing must stay lean. |
| 01:10 | v05 | `harmony.js`: eight held voices that bloom from one note and glide between chords. |
| 01:14 | v06 | "If I change the chord note, the notes should glide towards it, not change on the spot, otherwise that kills modulation." Hand changes now glide. |
| 01:20 | v07 | Pitch range controls (centre, octaves, gap) on both layers, and tabs to stop "an infinite scroll of dials". |
| 01:24 | v08 | The status line is deleted because it made the layout jump. An FX tab with eight one-slider effects. |
| 01:30 | v09 | Noise that swells like waves. A Drum tab: a soft thump, synced or at its own tempo, through the song's effects or its own. `pulse.js`. |
| 01:36 | | "Yup this is it. Now we just need to refine the interface." |
| 01:37 | v10 | Restyle: Space Mono, square corners, 1px outlines, minimal sliders, a fixed radar with hit trails. |
| 01:39 | v11 | The radar tile spans the full width. |
| 01:41 | | Pedro names it rdr and asks for the repo, the history, the archive, the icon and the APK. |

## The decisions that made it

**1. One formula for rhythm.** A dot on a ring crosses a bar at `T = (m + b - a) / v`. Everything rhythmic in the app is that line. A ring with more dots plays more often; a ring that turns faster plays more often and drifts against the others; a second bar replays the pattern later, as a canon.

**2. Pure engines.** Each engine is a function of settings and time, with no memory. Asked how lean it could be, the answer was "about 200 lines of maths in two files". It ended at 231 lines in three. This is what made every later change cheap: the effects, the drum and the restyle never touched the melody or harmony maths.

**3. One model, chosen by ear.** The first engine followed the original closely: one dot per ring, a spiral. Pedro asked for shapes; they looked better and sounded worse. Asked to keep both or find a middle, Claude recommended one model with a mixed default. Pedro then proposed something better than either: dots scattered on a few rings, with a single Spread control from clockwork to chimes. That replaced four controls (fan, groups, swing, shift) with one.

**4. Chords drive, melody stays free.** Pedro's condition: "I just want to be able to still manipulate the melody and its randomness in the way that we are doing it now." So the chord only replaces one input to the melody engine, the list of allowed notes. Rings, dots, spread, grid, drift and seed are untouched by it.

**5. Dissonance on purpose.** At a chord change the rings do not all switch at once. Low rings read the new chord first and the top ring last. Pedro: "to create a little bit of dissonance during the morph."

**6. Glide everywhere.** After hearing a root change jump, Pedro asked for hand changes to glide too. Because the engines keep no state, this is the one piece of memory in the app, and it lives in the player.

**7. Tabs by layer, the same controls repeated.** The range controls are the same three on Melody and Harmony. Effects are all one slider from off to full.

**8. A still interface.** A yellow status line changed length as it played and pushed the controls up and down. Pedro: "I don't care about that line. We can just forget about it, delete it, so that the interface stays still."

**9. The look.** Pedro's brief: "No round corners, none of that Claude bullshit of having one side of a button or something be slightly thicker than the others to highlight color. 1 pixel outlines." Space Mono, his pastels, a 2 to 5% tint for selection, sliders that are "just a line and either a little square or a little circle", and his own Cinema Atlas as the reference for chart furniture.

## What was tried and dropped

- **The spiral line** joining every dot (v01). Replaced by per-ring shapes, then by no lines at all.
- **Polygons** (v02) and the picker of shape sets. "That's too much."
- **The mixed default** (v03): single dots for melody plus two shaped rings as a quieter pulse. It lasted two minutes.
- **Fan, groups, swing, shift.** Four ways of moving dots round a ring, all replaced by Spread and Grid.
- **Note collections** (interval lists such as min11). Once chords drove the notes they did nothing useful.
- **The chromatic scale** in the picker. It makes meaningless chords.
- **The status line** (v04 to v07).
- **Rounded cards, a filled coral Play button, DM Sans** (v00 to v09).
- **A topographic background** behind the radar. Considered at the restyle and not built: contour lines behind moving rings looked likely to fight them.

## Where the AI was wrong, and how it was caught

- **Chord progressions are not "mathematical in nature" in the original.** Pedro assumed they were. The research found no progression engine in Harmony Bloom: its harmony is static until the player changes it. The app's progressions are its own addition.
- **A wrong framing.** Claude offered a choice between ring notes "snapping at once" or "waiting until the ring next fires". A ring's note is only decided when it fires, so the two are the same thing. Claude said so in the next reply and restated the real choice: which chord a ring reads during a glide.
- **Notes collapsing.** With evenly spaced rings, every ring landed on the same one or two note names. The range test printed `G2 G3 G4 G5 G6` and made it obvious. Fix: a ring skips the note names of the two rings inside it.
- **A failed patch.** One edit script had a quoting error and changed nothing; the publish that followed reported "unchanged", which caught it.
- **Untested by ear.** Claude cannot hear. Every sound, effect and balance in the app was judged by Pedro alone, and several are still guesses (see the backlog).

## What Claude could and could not check

- **Checked by test:** note timing and order, dot placement and grid, hits per ring, pitch range, chord membership of every melody note, minimal voice movement, glide continuity at a thousand points per lap, the staggered switch, drum spacing, and that many small time slices give the same notes as one long one.
- **Checked by screenshot:** layout at phone size, from v10 on.
- **Not checkable:** how anything sounds.

## The archive

`docs/archive/` holds twelve versions, v00 to v11, each with its files and a screenshot taken while playing. During the chat each version overwrote the last, so the archive was rebuilt afterwards by replaying the saved edit scripts over the original files. The replay ends byte-identical to the live app for all four files, which proves the chain from v04 to v11. Versions v01 to v03, and the page (not the engine) of v04 to v06, were retyped from the chat; every later edit script found its anchors in them, but they have no end-to-end proof. The scripts and base files are in `docs/archive/2026-12-08-rebuild/`.

## Numbers

- 77 minutes from first question to "this is it" (00:19 to 01:36). The restyle followed at 01:37, and the repo was pushed at 01:53.
- 12 versions.
- 231 lines of engine code across three files.
- 0 runtime dependencies.
