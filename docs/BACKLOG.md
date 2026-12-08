# Backlog

Nothing is worked that is not a row here, and no done row stays in the queue. Pedro does not confirm proposals; he vetoes.

## For Pedro

| Row | What |
|---|---|
| P6 | Listen to v19 on the earphones: are the crackles on note hits gone? If one remains, say which layer was sounding (melody, pad, bass, thump) and whether the screen stuttered. Then the touch pad: does it answer later than before. |
| P4 | Hold v15 on the Legion Y700, both ways up: thumb reach to the inner end of the sliders and to the top rows, and whether full screen behaves. |
| P5 | Play the touch pad (v16) with real fingers: is the lean too much or too little, does the vibrato suit it, is four fingers right, does it cut through the rings. |
| P1 | Listen to v12 on the phone (site and APK) and say what is off: melody voice, pad, thump, each effect, the wave shape, the Drive loudness balance. None of it has been tuned by ear beyond the design chat. |
| P2 | Share the friend's app whose sounds are the reference. R6 waits on it. |
| P3 | Look at the icon (`store/icon-512.png`). It was drawn without options to choose from; say if it should change before a store release. |

## Queue

Empty. The rows below are proposed; the first one not vetoed is next.

## Proposed

| Row | What | Why |
|---|---|---|
| R1 | Split the player out of `index.html` into `clock.js`, `sound.js` and `screen.js`, with the two-message sound interface from the spec. No change in behaviour. | The engines are modular; the player is one 200-line script. Sounds and screen cannot be worked on separately yet. |
| R3 | Two more effects on the one-slider rule: tape wobble and an auto-sweep of Tone. | Offered at v08; the two that suit slow music best. |
| R4 | Save and recall: the whole piece is a small settings object and a seed. Keep the last state, and a handful of named slots. | Settings reset every time the app opens. |
| R5 | A control for per-bar transpose (the engine already supports it), so a second bar can answer a fifth up. | In the engine since v01, never exposed. |
| R6 | Sounds pass, against the friend's app. Stays inside the small-library rule. | Blocked on P2. |
| R7 | Asymmetric range: more reach above the centre than below, or the reverse. | Asked for at v07; Centre and Gap cover most of it. |
| R8 | Tab labels as icons. | Five tabs is the limit on a phone. Short names (MEL, HAR, SND, FX, DRM) are already used on a tablet on its side. |
| R10 | Play Store release: private signing key, AAB, privacy policy page, tablet screenshots (the layouts exist since R14), content rating. | The store kit is ready; the release build is not. |
| R11 | In free drum tempo with Effects on "song", time the echo to the drum, or bypass it. | Known limit from v09. |

## Carried

Known and not yet a row of their own.

- Dots on different rings can land on the same grid step and sound together. This is by design; say so if it bothers.
- With Glide at 0, a hand change still takes a quarter of a lap.
- The first chord blooms from one note only after Reset or a fresh start.
- The music stops when the screen is off or the app is left. Settled as fine on 8 Dec 2026 (was proposed row R9).
