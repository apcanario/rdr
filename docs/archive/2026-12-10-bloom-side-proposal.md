# Proposal: a bloom side for rdr

10 Dec 2026. Claude Fable 5.2. Asked by Pedro: study bpmcalc Bloom and Chord Glide, then a quick proposal and plan for a flip side to the radar, same UI language, ideally the same sound engine. Not approved yet; nothing is built.

Study: `2026-12-10-bloom-chord-glide-study.md`. Chord Glide's page refused the fetch a third time; only the search summary of its guide is known.

## What it is

One button flips the app between the radar and the bloom side. The radar side is unchanged.

- Radar side: rules make the chords. You set a scale and a progression of degrees.
- Bloom side: you make the chords. A progression is a list of stages. A stage is a note for each of the eight pad voices. Play moves through the stages and each voice glides to its next note.

## Engine: one new pure module, `bloom.js`

- stage s: pitches p[s][k], k = 0..7, fractional allowed (60.5 is a quarter tone); a hold time and a glide time, in laps.
- voice k at time t in a change: x = clamp((t - t0 - off_k) / glide, 0, 1); pitch = from + (to - from) * (3x^2 - 2x^3). The same curve as `harmony.js`.
- off_k = stagger * rank_k / 7 * glide. rank by order: low to high, high to low, largest leap first, seeded random, or all together.
- start: every voice on one note, or a cluster of a few cents around it, then the first glide opens it.
- bass: the lowest note of the stage, in the bass octave.
- No voice-leading maths: voice k stays voice k, so a line is whatever was written.

## Sound: nothing new

The eight pad oscillators and the bass already take "move this voice to this pitch by this time". The bloom side sends them its pitches in place of the harmony engine's. Effects, drum, tone, reverb: the same tabs, untouched.

Limit: Bloom's sound is a supersaw through a ladder filter. rdr's pad is triangles. The glides will be softer and have less beating. Their engine's code could not be read, so it cannot be copied; a saw layer on the pad is the nearest thing and is step 3.

## Screen

- Canvas: time left to right, pitch bottom to top, one line per voice in the layer colours, a playhead. Same grid, glow and background as the radar.
- The Harmony tab becomes a Bloom tab on this side: progression, stage time, glide, stagger, order.
- The view button gains a third state: Radar, Pad, Bloom.

## Plan: three steps, each one row, each one APK

1. Play. `bloom.js` with tests, the flip, the canvas, the Bloom tab, six progressions written as data (line cliche, modal bloom, top-note pedal, parallel planing, ii-V-I, a cluster that resolves). Rings silent on this side.
2. Make. Tap a stage to select it; move a voice a half step up or down; copy, add and delete a stage; unison start on or off. Kept on the phone.
3. Colour. Rings can play over the stages (they read the stage's notes); cents per voice for clusters and pure thirds; a saw level on the pad.

## Not in it

Share links, video export, MIDI, scrub by drag, their preset pack. The six progressions are common harmony in voicings written for rdr, not copies of theirs.

## Cost and risk

- Step 1 adds about 60 lines of engine and a second drawing routine. No new oscillator, so no new load on the audio thread.
- Step 3's saw layer adds oscillators: the one part that can bring the crackle back.
- The editor is the part that can grow. It stays at one gesture: select a voice, step it.
