# Installing rdr on Android

## Download

Every push to `main` builds a fresh APK. Get it from the release `latest`:

https://github.com/apcanario/rdr/releases/tag/latest

Download `rdr-debug.apk` on the phone.

## Install

1. Open the downloaded file (from the browser's downloads or the Files app).
2. The first time, Android asks to allow installs from that app. Allow it once.
3. Tap Install.
4. Play Protect may say the app is unsafe or unrecognised, because it is a debug build signed with a debug key and not from the Play Store. Tap More details, then Install anyway.

## Update

Download the new `rdr-debug.apk` and install it over the old one. Every build is signed with the same key (`android/app/debug.keystore`, committed) and carries a higher version number (the workflow's run number), so Android takes it as an update.

The key is a debug key with the standard public passwords (alias `androiddebugkey`, passwords `android`). It is not a secret and is good only for this debug build. It must never sign a Play Store release, which needs its own private key kept out of the repo.

## What to expect

- No network needed: the app and its font are inside the APK.
- Portrait only.
- The screen stays on while the app is in front.
- No background audio: the music stops when you leave the app or lock the phone.
- Nothing is saved yet. Settings go back to the defaults each time the app opens.
