# rdr · spec

What the app is, and the formulas behind it. Settled on 8 December 2026 unless a later changelog entry says otherwise.

## 1. What it is

A self-playing instrument. You build a small machine (rings, a chord progression, texture), press Play, and it makes slow, blooming, melodic music. You shape it while it plays. It is for playing with and for listening to, on a phone, for relaxing.

It is deliberately small. The engines are pure maths; the sounds are few and plain; anything that would need a new engine waits.

## 2. Time

Everything is measured in **turns**. One turn is one lap of the loop. The player owns the clock: every 25 ms it works out how many turns have passed (`seconds / loop length`), asks each engine for the events in that slice, and schedules them 0.3 s ahead on the audio clock. Timing therefore does not depend on the screen's frame rate, and one Loop control stretches melody, chords and glides together.

## 3. Melody engine (`engine.js`)

`events(params, T0, T1)` returns every note with `T0 <= turn < T1`.

- **Rings.** `N` rings, one note each, ring 0 in the centre.
- **Dots.** Ring `i` carries `n_i` dots, between 1 and `maxDots`, dealt by the seed. The centre ring always has 1; outer rings may have more.
- **Place.** Dot `j` of ring `i` rests at `a = j/n_i - i/N + spread * r / n_i`, where `r` is a fixed random number in -0.4..0.4 from the seed. Spread 0 gives evenly spaced dots with the rings staggered into a rising arpeggio. Spread 1 scatters each dot inside its own slice of the ring, so dots on one ring never collide or swap order. `grid > 0` snaps `a` to that many steps per turn; two dots snapped onto one step count once.
- **Speed.** `v_i = max(0.05, 1 + drift * i/(N-1))`. Drift makes outer rings turn faster (or slower) than inner ones, so the order in which rings fire changes every lap.
- **Fire.** There are eight trigger bars at `b = k/8`. A dot crosses bar `b` at turn `T = (m + b - a) / v_i` for every whole number `m`.
- **Range.** Ring `i` has a home pitch. With `x = 2i/(N-1) - 1`, `home_i = centre + sign(x) * |x|^(1 - 0.75*gap) * span * 6`. Span is in octaves, half below the centre and half above. Gap 0 spreads the rings evenly; gap 1 pushes them to the edges, leaving a bass group and a bright group.
- **Pitch.** A ring plays the allowed note nearest its home, skipping the note names of the two rings inside it (otherwise evenly spaced homes land on the same one or two notes). Allowed notes are the scale, or, when the player passes `chord(turn, ring)`, the notes of that chord. The engine does not know where chords come from.
- **Probability.** Each possible hit is kept or dropped by a seeded hash of (ring, bar, dot, lap), so a pattern with gaps is still repeatable.

## 4. Harmony engine (`harmony.js`)

- **Chord.** Built on scale degree `d` by stacking every other scale note: `tone_j = scale[d + 2j]`, `j = 0..tones-1`. The progression is a list of degrees.
- **Timeline.** Chord number `n = floor(T / chordLaps)`. Before turn 0 there is no chord, only the root note: everything starts in unison and blooms.
- **Voices.** A fixed set of held voices (eight). Each has a home pitch from the same range formula as the rings. A voice's target in a chord is the chord note nearest its home; voice 0 always takes the chord's root. Notes two chords share do not move, and the rest move as little as possible.
- **Glide.** `g = clamp((T - n*chordLaps) / glide, 0, 1)` and `pitch_k = from + (to - from) * (3g² - 2g³)`. Glide is measured in laps, so it can be a quick slide or a slow morph as long as the chord itself.
- **Bass.** One more voice: the chord's root in the octave nearest `bass` (C2), gliding with the same curve. It is the foundation under the pad.
- **Staggered switch.** Ring `i` of `N` reads the new chord once `g >= i/N`, and the old chord before that. Low rings switch first and the top ring last, which gives a moment of dissonance during the morph that resolves as the pad lands.

## 5. Pulse engine (`pulse.js`)

Time is in **cycles**. The player decides what a cycle is: one melody lap (synced) or one bar at the drum's own tempo (free).

- `n` hits per cycle. Hit `j` rests at `a = j/n + random * r / n`. Random 0 is evenly spaced (four on the floor when `n = 4`). The first hit never moves: there is always a downbeat.
- Hit `j` sounds at cycle `C = m + a` for every whole number `m`, so the pattern repeats every cycle. The downbeat is the loudest.

## 6. The player (`clock.js`, `sound.js`, `screen.js`, wired by `index.html`)

Holds everything the engines must not: the clock, the audio, the screen, and "where things are right now".

- **Hand changes glide.** When root, scale, progression or the pad's range is changed by hand, the pad does not jump. The player remembers where the voices were and blends to where the new settings put them over the Glide time (at least a quarter of a lap), and the rings switch over low to high as at a chord change. This lives in the player because the engines keep no state.
- **Melody voice.** A triangle wave plus a quiet sine an octave up, low-passed, with a short attack and a decay as long as Note length.
- **Pad.** Eight triangle waves, slightly detuned in pairs, low-passed. They are never restarted; only their pitch moves.
- **Bass.** A sine plus a quieter triangle, low-passed, held on the harmony engine's bass note.
- **Thump.** A sine that drops quickly in pitch, with a quiet octave above, short and low-passed. Punch raises where the drop starts, speeds it up, opens the filter and adds a short click. Duck dips melody, pad and bass under each hit so the thump is heard.
- **Output.** A gentle compressor, a 30 Hz high-pass, and a soft ceiling that bends to a stop just under full scale, so nothing can hard-clip.
- **Effects, in order.** Drive, chorus, phaser, tone, then echo and reverb as sends. Drive is one fixed tanh curve; the slider moves only the gains into and out of it (signal becomes tanh(kx)/tanh(k), k = 1 + 40 x drive, then drops by 1/(1 + 5 x drive)), and at zero a dry path plays. Noise joins after the tone filter. Every effect is one slider from off to full. Tone sweep dips the tone filter up to four octaves below its setting and back, once every two laps. Tape wobble bends every pitched voice by a slow wow and a quick flutter. Echo is timed to a sixteenth of the loop.
- **Waves.** The noise bed can swell: each wave rises quickly and falls slowly, louder and brighter at the crest, with a slightly different height and length each time.
- **Drum routing.** One bus with two exits. "Song" sends the thump through the whole effects chain. "Own" takes it out of the chain and gives it a private drive, tone and reverb. There is one reverb in the app: the song and the drum each have their own send into it, so the drum's reverb level is still its own.

### The touch pad

The radar's tile can be switched to a pad. It adds no engine and no settings.

- Up and down is pitch across the Melody range; left to right opens a low-pass filter.
- A finger's target is the nearest note of the scale. The sounding pitch is `target + (finger - target) * lean`, where `lean = 0.34 * e^(-t / 0.35)` and `t` is the time since the finger last moved. Moving is loose; stopping resolves.
- A vibrato of about 12 cents at 5.2 Hz grows over the first 1.2 s of a held note. Pitch changes glide with a 45 ms time constant.
- Up to four fingers, each one held voice, through the same effects and ducking as the melody.
- The pad shows one line per scale note, the current chord's notes brighter and named.
- While the pad is showing, the rings fire no notes. Chords, bass, drum and noise carry on. It is one or the other: the machine's melody, or yours.
- It does not record, loop, or offer a choice of sound.

## 7. The screen

- One dark world. Space Mono throughout, square corners, 1px outlines, pastel layer colours, a 5% tint for the selected thing.
- The radar is fixed at the top; one panel of controls scrolls beneath it. Nothing on screen changes height while it plays.
- Chart furniture, all muted: a tick scale round the rim, faint cross hairs, a square lattice across the whole tile, dashed range rings, 24 bearing spokes, and a sweep line with a faint wedge turning four times a loop. The trigger-bar squares are translucent, never solid white.
- Every dot drags a thin comet tail. A hit lives as long as its note: the tail swells to about four times its width and thins back over the note's length, the dot grows, and the ring brightens and breathes (its outline ripples slightly). No echo ring.
- While the chord glides, every ring outline warps, the bend alternating direction from one chord change to the next.
- Behind it all, the chord as a nebula: each chord tone a faint colour cloud (pitch class mod 6 picks the layer colour) drifting over the whole tile, blooming in turn, cross-fading to the next chord over the glide. It stays mostly black so the notes and rings are the brightest things.
- The visuals are drawn from the engines' own answers (hits, chord, glide); nothing analyses the audio and none of it has a control.
- The pad strip is a pitch ruler: chord notes are taller ticks, each voice a small square, low on the left.
- Three layouts, chosen from the window size. Phone: the radar on top, one panel scrolling beneath. Tablet upright: the same, with the sliders in two columns so nothing scrolls. Tablet on its side: three equal columns, the radar in the middle, a panel under each thumb with sliders from the top and Play, Dice, Reset and the tabs at the bottom. In that layout each side has its own tabs; a layer is open on one side only, and picking it on the other side swaps the two.
- Full screen in the APK: no status or navigation bar. Phones stay upright; tablets turn freely.
- Five tabs, one colour each: Melody red, Harmony orange, Sound yellow, FX green, Drum blue.
- The range controls (Centre, Octaves, Gap) are the same three on Melody and Harmony. Centre is shown as low to high, never as a number.

## 8. What it is not

- Not a DAW, not a MIDI tool, no sync to anything outside itself.
- Not a sound library. The sounds stay few.
- Not a copy of Harmony Bloom. It shares the idea of dots on rings crossing a line, which is older than that plugin, and nothing else.
