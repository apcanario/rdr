# Study: bpmcalc Bloom and Chord Glide, against rdr's harmony engine

10 Dec 2026. Claude Fable 5.2. Research only; nothing in the app was changed by this study. Pedro: keep it, as a secondary thread behind the sound engine.

## What could be read

- **bpmcalc Bloom** (https://bpmcalc.com/bloom/): the page text and its editor labels. Its JavaScript could not be read (the host is blocked for downloads from the chat). So the design is confirmed; the constants are not.
- **Chord Glide** (https://chord-glide.noizgenie.com/): the page refused the fetch twice (its robots file did not answer). Only a search summary of its guide was read. Not studied further.

## How Bloom works

- It is not generative. A progression is a list of stages. Each stage is a hand-made note stack, edited on a piano. Each stage has a "glide into stage" time (2.0 s shown) and a glide curve.
- Voice leading is authored: copy a stage, move one note a half step. Voice k stays voice k. Nothing calculates a nearest note.
- One voice moves while the others hold. The page's own explanation: the ear follows the one inner voice that steps a semitone.
- Start: all voices on one pitch, or a tight microtonal cluster. "Unison intro" holds the first note alone before it opens across octaves.
- Chords are chromatic and extended. Line cliche: Am, Am(maj7), Am7, Am6, Fmaj7, E7. Modal bloom: C, Dbmaj7, Bbm9, Abmaj13, Cmaj13, nine voices from a C4 unison over four octaves with a high C held on top. Others: top-note pedal (Ebmaj9, Cm11, Abmaj9, Bb13sus4), parallel Lydian planing (Ebmaj7#11, Fmaj7#11, Gmaj7#11, Dbmaj7#11), ii-V-I by guide tones (Dm9, G13, Cmaj9, Am9).
- Pitch is continuous: one preset starts on a microtonal cluster and ends in just-intonation thirds and fifths.
- Curve: an S-curve, per voice, in pitch.
- Sound: Supersaw, Strings, Organ, Glass. The sample pack is a Moog-ladder pad and a supersaw, made in Csound.
- Speed control 0.5x to 1.5x; drag to scrub.

## What is known of Chord Glide (search summary only)

- Each voice glides to its new note on smoothstep, s = 3x^2 - 2x^3, in note numbers, then converted to hertz. One oscillator per voice.
- A Motion tab: glide time, curve shape, departure order. Stagger makes voices leave one after another: low to high, high to low, largest leap first, or random.

## Where rdr differs (harmony.js and sound.js at v23)

1. Chords are diatonic only: tone_j = scale[d + 2j]. Am(maj7), Am6, Dbmaj7 in C cannot be played. The line cliche clip Pedro gave as reference is impossible in the engine.
2. Voices have no memory. Each takes the chord note nearest its fixed home pitch. No voice walks a line; doublings are accidental; a held top note cannot occur.
3. All eight pad voices glide together. Only the melody rings stagger.
4. Pitches are whole semitones. No cluster start, no pure tuning.
5. The pad is triangle waves at +/-5 cents under a 900 Hz low-pass. Few harmonics, so a glide has little beating to hear. Bloom's sweep is detuned saw harmonics passing each other.

Same in both: the smoothstep curve, the unison start, glide in note numbers.

## What would close the gap, in order (not done, not a row)

1. A progression as a list of root plus interval stack, in place of scale degrees. Still pure data.
2. Target = nearest chord note to the voice's current pitch, with a weak pull to its home.
3. A per-voice offset inside the glide.
4. A quiet detuned saw layer on the pad, if the sound matters more than the harmony.
