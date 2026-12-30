# rdr

Rings that play themselves, and chords that bloom. rdr is a small self-playing instrument for the phone with two sides. On the radar side you set up a few rings, a chord progression and some texture, press Play, and it makes slow, blooming, melodic music. On the bloom side you write the chords, a note for each of eight voices, and the voices glide from one to the next. You keep shaping both while they run.

- **Play it:** https://apcanario.github.io/rdr/
- **Android APK:** release `latest`, see [docs/INSTALL.md](docs/INSTALL.md)

![rdr playing](fastlane/metadata/android/en-US/images/phoneScreenshots/01-melody.png)

## What it does today

**The radar.** A few concentric rings, one note each, low in the centre and high outside. Each ring carries one to three dots. The rings turn; when a dot crosses a trigger bar, its ring plays its note, lights up in its colour and the dot's comet tail swells, then thins back over the note. Ring outlines warp while the chord glides, and the chord itself colours the background as a faint nebula behind a muted radar grid and sweep. Tap the square markers on the rim to switch the eight trigger bars on and off.

**Five tabs of controls.**

| Tab | What it shapes |
|---|---|
| Melody | Rings, dots per ring, how evenly or randomly the dots are spread, a grid to pull them onto a beat, drift (outer rings turning faster or slower), probability, and the pitch range |
| Harmony (Bloom on the bloom side) | Root, scale, chord progression, how many laps a chord lasts, how long the glide between chords takes, the bass note's level, and the pad's pitch range |
| Sound | Loop length (the tempo), note length, pad level |
| FX | Tone, drive, chorus, phaser, echo, reverb, and a noise bed that can sit still or swell like waves |
| Drum | A bass-drum thump, from soft to punchy: level, punch, length, hits, randomness, and Duck, which dips the music under each hit. Tempo is synced to the melody's lap or free at its own bpm. Effects are the song's or three of its own The last line of the tab is the link to the privacy policy. |

**The pad and the bass.** Under the pad sits one held bass note, the root of the current chord, as the foundation. Eight held voices start on one note, bloom into the first chord, and then glide from chord to chord. Voices move as little as possible; notes two chords share do not move. During a glide the rings switch to the new chord one by one, low rings first, so the melody blurs for a moment and then resolves. Changing the root, scale, progression or range by hand glides the same way.

**The touch pad.** A switch in the corner of the radar turns it into a pad you play with your fingers, up to four at once. Up and down is pitch, left to right is brightness. A finger always lands on a note of the scale, and the current chord's notes are marked, so it cannot go wrong; but while a finger moves, the pitch leans and wobbles a little, like a theremin, and settles when it stops. While the pad is showing the rings fall silent: the chords and the bass carry on and the melody is yours. So it is one or the other, automated or played.

**The bloom side.** The same corner button cycles Radar, Pad, Bloom. On the bloom side you hear written chords: a progression is a list of stages, each a note for every one of the eight pad voices, and each voice glides to its next note in turn. The canvas shows time from left to right and pitch from bottom to top, one line per voice, the past bright and the future dim, with a playhead in the middle. The rings are silent there unless Rings over it is on: then they play over the stages and read each stage's notes, low rings switching first, as on the radar. The pad, the bass, the drum, the sound and the effects are the same. On this side the Harmony tab becomes the Bloom tab: one of six progressions, stage length, glide, stagger, the order the voices leave in, a unison start, Rings over it and Saw. Saw, off by default, lays eight sawtooth waves over the pad, one per voice, slightly detuned in pairs and low-passed; the pad's triangles fade out as they fade in, over about half a second, and back. It follows whichever side is playing. A flip between the sides while it plays glides the voices from where they are. Tap a stage on the canvas to select it, and tap a line to select that voice; then move it (or the whole stage) a half step down or up, or copy, add or delete the stage, up to 12. With a voice selected, Fine sets that voice's cents in that stage, from -50 to +50, for clusters and pure thirds. Changes made while it plays glide. Edited progressions are kept on the phone under Mine; editing one of the six makes a copy, so the six never change. After a reload the list stands on the one of yours that you had chosen.

**Three layouts.** On a phone the radar sits on top and the controls scroll beneath it. On a tablet held upright the sliders sit in two columns and nothing scrolls. On a tablet on its side the radar is in the middle with a panel of controls under each thumb; each side has its own tabs, so two layers are open at once. A computer has this layout too, with larger words from 1400 px on; in a low window a panel scrolls and shows a bar. The APK runs full screen, with no status bar.

**With a keyboard or a screen reader.** Tab goes to each row of tabs one time, and the arrow keys, Home and End choose in it. It goes to the picture one time too: on the radar the arrow keys go round the eight trigger bars, and Enter or Space turns one on or off; on the bloom side left and right choose a stage, up and down a voice. On the touch pad the arrow keys move a place (a square shows it), Enter or Space holds a note there until you let go, and Escape ends all notes. Shift with an arrow goes further, Home and End go to the edge. A screen reader hears which tab a panel belongs to, the word of each slider ("mid", not "66"), if Unison start, Rings over it and Saw are on, which trigger bars are on, which note is under the place on the touch pad and if it sounds, which stage is chosen, and which notes the held voices have.

**Haptics.** On Android the interface taps back: Play and Stop, Dice, Reset, the tabs, the radar's trigger bars, the switch between radar and pad, and the pad (a finger landing, and each new note it crosses, firmer on a chord note). Nothing on the sliders, nothing from the notes themselves.

**Dice** deals a new pattern of dots (melody and drum). **Reset** goes back to the start and replays the bloom.

## How it is built

Four engines that are pure maths, and one page that plays them. (`engines/` is another thing: helpers for the browser.)

| File | Lines | What it answers |
|---|---|---|
| `engine.js` | 119 | Which melody notes fire in this slice of time? |
| `harmony.js` | 80 | Where is each pad voice and the bass note right now, and which chord does each ring read? |
| `pulse.js` | 40 | Which drum hits fire in this slice of time? |
| `bloom.js` | 118 | On the bloom side: where is each pad voice and the bass note in the written stages right now, and which stage does each ring read? |
| `clock.js` | 63 | Where are we now, and what gets scheduled next? The only caller of the engines. |
| `sound.js` | 127 | The audio: voices, effects chain, output. |
| `saw.js` | 29 | The saw layer on the pad: there only while its switch is on. |
| `screen.js` | 144 | The drawing: radar, touch pad, bloom side, voice strip. |
| `plate.js`, `plate.css` | 49 | What lies on the pictures for the fingers, the keys and a screen reader. |
| `tokens.css` | | Colours and the font stack, built from `design/tokens.json`. Do not edit it by hand. |
| `lib/` | | Keys and names for the tabs, and how the touch pad, the radar, the bloom side and the strip behave, with no look: a copy of the behaviour library of `apcanario/toolkit`. Do not edit it by hand. |
| `engines/` | | Six small modules that other apps use too: the timer of the clock, the start of the audio, the canvas and its frames, vibration, the pitch of a note, the screen lock. A copy from `apcanario/toolkit`. Do not edit it by hand. |
| `index.html` | 116 | The page: its markup and its look. |
| `look.js` | 20 | What a theme of another home can say. That of rdr, `front/theme.js`, is empty. |
| `rows.js`, `rows.css`, `flat.js` | 230 | The named places and the flat drawing, for a theme alone. |
| `main.js` | 219 | The hands: controls, the three layouts, touches, and the wiring between the three above. |

The engines hold no state, make no sound, draw nothing and do not know each other. The same settings and the same time always give the same answer. Time is measured in turns (one turn is one lap of the loop), so one tempo control stretches everything together. No framework, no runtime dependency, no build step: `npm run build` only copies the files into `dist/`. The formulas are in [docs/SPEC.md](docs/SPEC.md).

## Run it

```
npm test          # the engines' checks, tokens.css against the token file and lib/ against its lock, and the step of apk.yml that publishes the APK; Node and bash only
npm run serve     # http://localhost:8080
npm run tokens    # rebuilds tokens.css after a change of design/tokens.json
npm run build     # copies the app into dist/ (what Pages serves and the APK wraps)
```

A merge to `main` deploys the site and builds the APK, unless it changes only docs, records or the checks' own files.

**One app, two looks.** Another home of the app gives only a theme, a folder with its sheets and one script: `node tools/build.mjs --theme <folder> --out <folder> --name <name>`. The page of rdr loads none of it. See [docs/themes.md](docs/themes.md).

## The repo

| Path | What is there |
|---|---|
| `docs/SPEC.md` | What the app is and the formulas behind it |
| `docs/HISTORY.md` | How it came to be, step by step, for the case study |
| `docs/CHANGELOG.md` | The record, newest first |
| `backlog/` | The queue, one file per row; `docs/BACKLOG.md` is the same on one page, made by a script |
| `docs/RUN.md` | How a chat works a row |
| `.agent/`, `scripts/guard/` | The checks that run on each pull request, copied from `apcanario/toolkit` |
| `docs/archive/` | Every earlier version, runnable, with a screenshot |
| `fastlane/metadata/android/` | The Play Store listing: text, icon, feature graphic, screenshots |
| `store/` | The guide to the Play Console and the answers for its forms |
| `android/` | The Capacitor wrapper that becomes the APK |
| `tools/` | Build copy, icon and store-shot scripts |

## Status

First version built in one sitting on 8 December 2026; the bloom side added on 10 December 2026 and shipped in one APK. It plays, and the engines are tested. The sounds are plain test tones (triangle and sine waves, and an optional saw layer) kept deliberately small. Nothing has been tuned by ear beyond Pedro's listening.

## Where it is going

See [docs/BACKLOG.md](docs/BACKLOG.md).

## Where the idea came from

The starting reference was Harmony Bloom, a MIDI plugin by Mario Nieto, and a "Bloom · Line cliché" short from the bpmcalc channel showing chords gliding into each other. rdr copies neither: it shares no code, name, look or presets with them. The formulas here were written from scratch to produce that family of behaviour, then changed where Pedro's ears and eyes wanted something else. The interface borrows the chart furniture of Pedro's own Cinema Atlas. Space Mono is bundled under the SIL Open Font License (`fonts/OFL.txt`).
