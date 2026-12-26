# rdr on Google Play

Everything the Play Console asks for in the store listing, ready to paste or upload. All pictures are made by `npm run store`: the icon from `design/icon.svg`, the banner, and the screenshots from the app of this repo, in the frame that all apps of the family have. Run it when the look changes.

## Graphics

| Play Console field | File | Spec |
|---|---|---|
| App icon | `icon-512.png` | 512 x 512 PNG, 32 bit, opaque; Play rounds the corners |
| Feature graphic | `feature-graphic-1024x500.png` | 1024 x 500 PNG, no alpha |
| Phone screenshots | `phone/01-melody.png` to `phone/05-drum.png` | 5 of 1080 x 1920 (9:16) |
| 7-inch tablet screenshots | `tablet-7/01-melody.png`, `tablet-7/02-bloom.png` | 2 of 1296 x 2304 (9:16) |
| 10-inch tablet screenshots | `tablet-10/01-melody.png`, `tablet-10/02-bloom.png` | 2 of 1620 x 2880 (9:16) |

Captions on the screenshots, from the words of the description below: "The radar", "Chords that bloom", "Texture", "A soft thump". "Touch pad" is the name that the app gives the pad to a screen reader.

The launcher icon in the APK is the same drawing: adaptive foreground, monochrome for themed icons, legacy square and round, every density, under `android/app/src/main/res/mipmap-*`.

## Store listing

**App name** (30 max): `ks rdr`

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

**Contact e-mail:** pedro.canario.92@gmail.com (public, the address of the other apps).

## Policy answers

The answers for each form, with the proof from the code, are in `forms.md`: data safety, content rating, target age, ads, app access, category.

**Privacy policy URL:** https://apcanario.github.io/rdr/privacy.html (`privacy.html`, live).

## What is missing

- **A signed bundle.** The APK on GitHub is debug-signed and must not go to the store. `release.yml` makes the bundle as soon as the four secrets are there.

Done since 26 December 2026: `android:allowBackup` is `false` (PL-21), and the Drum tab ends with the link "Privacy policy" (PL-8), which Google asks for from every app.

## Pedro's steps

1. **Secrets.** https://github.com/apcanario/rdr/settings/secrets/actions: `ANDROID_KEYSTORE_B64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`, the upload key that the other apps have. `release.yml` reads these four names.
2. **Release.** A session opens the release pull request with `release.py`; his merge builds the signed bundle. It is `release-aab` at the bottom of the last run of `release`: https://github.com/apcanario/rdr/actions
3. **Create the app.** https://play.google.com/console, *Create app*: the name, **App**, **Free**, accept the declarations. The package name `com.apcanario.rdr` can never change after the first upload.
4. **Listing.** *Grow users > Store presence > Store listings*: the text and the pictures. *Store settings*: category, tags, contact e-mail.
5. **Forms.** *Monitor and improve > Policy and programs > App content*: copy `forms.md`.
6. **Closed test.** *Test and release > Testing > Closed testing > Create new release > Upload* the bundle, and accept Play App Signing. At least 12 testers, in for 14 days without a break (https://support.google.com/googleplay/android-developer/answer/14151465).
7. **Production.** *Dashboard > Apply for production*.
