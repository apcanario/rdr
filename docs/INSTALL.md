# Installing rdr on Android

## Download

A push to `main` that changes more than docs, records, the store listing or the checks' own files builds a fresh APK. Get it from the release `latest`:

https://github.com/apcanario/rdr/releases/tag/latest

Download `rdr-debug.apk` on the phone.

## Install

1. Open the downloaded file (from the browser's downloads or the Files app).
2. The first time, Android asks to allow installs from that app. Allow it once.
3. Tap Install. The name under the icon is "ks rdr".
4. Play Protect may say the app is unsafe or unrecognised, because it is a debug build signed with a debug key and not from the Play Store. Tap More details, then Install anyway.

## Update

Download the new `rdr-debug.apk` and install it over the old one. Every build is signed with the same key (`android/app/debug.keystore`, committed) and carries a higher version number (the workflow's run number), so Android takes it as an update.

The key is a debug key with the standard public passwords (alias `androiddebugkey`, passwords `android`). It is not a secret and is good only for this debug build. It must never sign a Play Store release, which needs its own private key kept out of the repo.

## On the web

The site (https://apcanario.github.io/rdr/) runs in the browser with the browser's bars. To run it full screen, open it in Chrome, choose Add to Home screen, and start it from the new icon.

## What to expect

- No network needed: the app and its font are inside the APK.
- Full screen: no status bar or navigation bar. Swipe in from the edge to see them for a moment.
- Phones are upright only. Tablets (600 dp or more on the short side) turn freely and get their own layouts.
- The screen stays on while the app is in front.
- No background audio: the music stops when you leave the app or lock the phone.
- Only the progressions you edit on the bloom side are saved. Settings go back to the defaults each time the app opens.
