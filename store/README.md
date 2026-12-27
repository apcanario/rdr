# rdr on Google Play

The guide to the Play Console. The listing itself, words and pictures, is in `fastlane/metadata/android/en-US/`, the folder that `fastlane supply` reads; `forms.md` has the answers for the forms. All pictures are made by `npm run store`: the icon from `design/icon.svg`, the banner, and the screenshots from the app of this repo, in the frame that all apps of the family have. Run it when the look changes.

## Graphics

In `fastlane/metadata/android/en-US/images/`:

| Play Console field | File | Spec |
|---|---|---|
| App icon | `icon.png` | 512 x 512 PNG, 32 bit, opaque; Play rounds the corners |
| Feature graphic | `featureGraphic.png` | 1024 x 500 PNG, no alpha |
| Phone screenshots | `phoneScreenshots/01-melody.png` to `phoneScreenshots/05-drum.png` | 5 of 1080 x 1920 (9:16) |
| 7-inch tablet screenshots | `sevenInchScreenshots/01-melody.png`, `sevenInchScreenshots/02-bloom.png` | 2 of 1296 x 2304 (9:16) |
| 10-inch tablet screenshots | `tenInchScreenshots/01-melody.png`, `tenInchScreenshots/02-bloom.png` | 2 of 1620 x 2880 (9:16) |

Captions on the screenshots, from the words of the full description: "The radar", "Chords that bloom", "Texture", "A soft thump". "Touch pad" is the name that the app gives the pad to a screen reader.

The launcher icon in the APK is the same drawing: adaptive foreground, monochrome for themed icons, legacy square and round, every density, under `android/app/src/main/res/mipmap-*`.

## Store listing

The words stand in `fastlane/metadata/android/en-US/`, and only there. `npm test` holds the lengths that Google takes.

| Play Console field | File | Longest |
|---|---|---|
| App name | `title.txt` | 30 |
| Short description | `short_description.txt` | 80 |
| Full description | `full_description.txt` | 4,000 |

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
