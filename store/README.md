# rdr on Google Play

Everything the Play Console asks for in the store listing, ready to paste or upload. The icon and feature graphic are written by `python3 tools/make_icon.py`; the screenshots by `npm run media:shots` (the toolkit's media kit, `media.toml`). Rerun them when the look changes.

## Graphics

| Play Console field | File | Spec |
|---|---|---|
| App icon | `icon-512.png` | 512 x 512 PNG, no alpha; Play rounds the corners |
| Feature graphic | `feature-graphic-1024x500.png` | 1024 x 500 PNG, no alpha |
| Phone screenshots | `phone/01-melody.png` to `phone/04-drum.png` | 4 of 1080 x 1920 (9:16) |
| Tablet screenshots | not made yet | backlog R10 |

The launcher icon in the APK is the same art: adaptive foreground, monochrome for themed icons, legacy square and round, every density, under `android/app/src/main/res/mipmap-*`.

## Store listing

**App name** (30 max): `rdr`

**Short description** (80 max, 63 used):

```
Rings that play themselves: slow, blooming melodies and chords.
```

**Full description** (4,000 max):

```
rdr is a small instrument that plays itself. Set up a few rings, press Play, and it makes slow, blooming, melodic music that you can keep shaping while it runs.

THE RADAR
A few rings turn at their own pace. Each carries a dot or two. When a dot crosses the line, its ring plays its note and lights up. Change how many rings there are, how evenly the dots are spread and how the rings drift against each other, and the melody changes with them.

CHORDS THAT BLOOM
Underneath, eight held voices start on one note and open into a chord, then glide from chord to chord. The melody follows, ring by ring.

TEXTURE
Tone, drive, chorus, phaser, echo and reverb, each on one slider. A bed of noise that can sit still or swell like waves.

A SOFT THUMP
A muted bass drum, evenly spaced or scattered, in time with the melody or at its own tempo.

NOTHING ELSE
Every sound is made live on the phone. No samples, no account, no ads, no network.
```

**Category:** Music & Audio. **Tags:** ambient, generative, relaxation.

## Before a release

- A private signing key and a release build (AAB). The APK on GitHub is debug-signed and must not go to the store.
- A privacy policy URL. The app collects nothing and uses no network.
- Content rating questionnaire and target audience.
- Tablet screenshots, if tablets are listed.
