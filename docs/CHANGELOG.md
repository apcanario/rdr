# Changelog

Newest first. One entry per session or version: what was done, decided, rejected and why, and the model that ran. `[Unreleased]` holds what a user will notice; a release takes its notes from there.

## [Unreleased]

### Added
- The privacy page now promises that your data is never gathered and that nothing you make is used to train AI. It also says that all rights are reserved, and both pages tell machines not to mine them.
- The Drum tab now ends with a link to the privacy policy.

### Fixed
- In the browser the screen now stays on also after you leave the page and come back while it plays.
- When the colours of the page load late, the picture now starts as soon as they are there. Before, it stayed empty.
- With a keyboard on the touch pad, a held note no longer stops when you let go of an older key.
- After a quick stroke on the pad, the radar, the bloom side or the strip of notes, the next tap on a button now always works. Before, it could do nothing.
- With a keyboard on a tablet, the focus now stays when you turn the tablet.
- With a keyboard on the touch pad, Control with an arrow key no longer ends the note that you hold.
- Fine at its left end now says "-50 ct" and not "+50 ct", and the note no longer drops a half step when you move Fine away from there. Your saved progressions sound as before.
- A tap on a button or a list now also works right after a quick stroke over the settings, and while another finger is on the pad.
- Two fingers on Play, on the tabs or on the view button no longer enlarge the page. On the words of the settings they still do.
- After a reload the bloom side opens on the progression of yours that you had chosen, and not on "Line cliché".
- On a computer or a tablet the page no longer jumps while it loads.

### Changed
- On a computer and on a tablet on its side all words are larger and brighter, and the tabs say the whole word, as on a phone.
- With a mouse, a panel that goes on under its edge now shows a bar.
- The app has a new icon: the letters rdr and a violet circle.
- The name under the icon is now "ks rdr" when you install the app.
- The shared library is the newest one (toolkit `1b80b05`). When you come back to the page with Back, each control shows its real value.
- With a keyboard, the arrow keys, Home and End now choose a tab, and Tab stops one time at each row of tabs. A screen reader says which tab a panel belongs to.
- A screen reader now says the word of a slider, for example "mid" and not "66", and if Unison start, Rings over it and Saw are on.
- With a keyboard you can now set the trigger points of the radar and choose a stage and a voice on the bloom side: Tab goes to the picture, the arrow keys move in it. A screen reader says them, and which notes are held.
- With a keyboard you can now play the touch pad: Tab goes to it, the arrow keys move, Enter or Space holds a note, Escape ends all notes. A screen reader says the note and if it sounds. For a finger and a mouse nothing changes.
- A screen reader now says the word that the view button shows: "Pad", "Bloom" or "Radar", and then what it does.
- With a mouse only the main button works on the picture; before, the right one did too.
- On Android your saved progressions no longer go into the backup of your Google account: they stay on the phone, as the privacy page says.
- Project template updated to v0.23.0-24-g0aaecf9.
- Project template updated to v0.27.0-22-g98390dc.
- Project template updated to v0.27.0-799-g29442dac.

## 2027-01-01 · a smaller download for hikite

- The archive of the repo leaves `docs` and `fastlane` out (`.gitattributes`). hikite takes the app as an archive and needs neither. A clone has all as before, and nothing in the app changes.

## 2027-01-01 · the records brought up to the truth

Records only; no file of the app. One worker session, no reader.
- **Dropped:** rows 02, 03 and 04. Each is as designed or as specified, and no complaint is on file.
- **Put right:** row 06 says what is left of it; row 18 has the newest times of the check. `docs/NEXT.md` names row 17, and says that the theme in hikite is live.

## 2026-12-30 · the app can take a second theme (row HK-60)

HK-60 · 2026-12-30 · 15:49 to 16:26 UTC · 37 min

Model: in the commit trailer. A worker session, led by a conductor session. Before: `docs/archive/2026-12-30-v25-before-themes/`. Pictures: `docs/plans/hk-60/built.jpg`. How it works, and what was hard: `docs/themes.md`.

rdr can now be built with the look of another home, and its own page is as it was.

- **The page of rdr is equal to its record:** 249 pictures, 126 cases, 21 long runs, with no new rule in `known.json`. It loads two small files more, `look.js` and the empty `front/theme.js`. The name in the storage is still `rdr.mine`.
- **A theme is a folder:** `node tools/build.mjs --theme <folder> --out <folder> --name <name>`, with the same words as esc and fnt. `look.js` has all that a theme can say. `rows.js` and `rows.css` put the controls of the page into named places, `flat.js` draws the approved flat picture. Only the build of a theme has these three. `files` in `package.json` keeps the package to the app.
- **Two homes on one site keep apart:** a theme needs a key of its own for the storage, else the page stops with an error.
- **Tests:** `tests/look.test.mjs` (in `npm test`) builds a theme from another folder with only what npm packs. `tests/front/look.mjs` (in `npm run front`, 51 s) goes 49 ways through the page with the drawing of Pedro as its theme (`tests/look/`), with movement on, at nine sizes: a drag over each slider at 360, 390 and 1280 px, each list, the doors with double taps, the storage. Four planted faults: all found.
- **Rejected:** the flat picture in the theme. It needs the engines and a press on it needs its places, so it stands here, and a theme gives the colours.
- **Found by the tests and repaired before the review:** the pad had no surface for a finger; the bar of a slider moved under the finger while its word got longer; the foot was 1 px higher than its place on small phones.
- **Not changed:** sound, engines, `lib/`. The differences from the drawing are in `docs/themes.md`.
- **Review:** a fresh agent: 1 error, 2 should-fix, 4 minor. The error: with the high contrast of the system all colours of the flat picture became one, and the bar of a slider was gone; repaired, with a test that was red before. Done too: numbers behind a slider have a mark (`data-num`), so a theme can set them in its own letters, as drawn; the phone on its side stands in the list of differences; a ring that sounds gets thin while its door moves; from the pad to Bloom the rings come back; `--out /` is refused. Left: the comment in `.agent/gate.toml` says that `npm run front` takes 1 min 40 s. That folder is closed for this row, so it stands in backlog 18.
- **Confirmed** by the same agent on the repair: 0 errors, 1 minor. Left: Fine shows "0" in the letters of a number and "+5" in those of the words. The approved drawing has the same rule, so it stays.

## 2026-12-30 · the Minto Pyramid Principle (row MP-1)

MP-1 · 2026-12-30 · 13:35 to 13:36 UTC · 1 min

`AGENTS.md` has one rule more: all text for Pedro follows the Minto Pyramid Principle.

## 2026-12-27 · the front record from `main` again (row DT-9)

DT-9 · 2026-12-27 · 21:23 to 21:44 UTC · 21 min

Model: in the commit trailer. A worker session, led by a conductor session. The app is not changed.

- **Done.** The record of the looks is made again from `404457e`, the merge of DT-6 (`node tests/front/front.mjs write 404457e`). The 15 rules of DT-6 are out of `known.json`, so all values of the 69 states of the wide layout are compared again, and 57 of their 69 pictures. The other 12 show the Drum card: the picture rule of PL-8 still hides them (backlog 17).
- **Before the write:** with the old record and the 15 rules the comparison was equal, so nothing else was hidden by the write.
- **Old record against new, value by value:** the same 249 states, the same Chromium. The 15 rules alone explain a difference in 69 states: all 37 of the tablet on its side and all 32 of the desk. On the phones and the upright tablet each difference is one of RDR-2, PL-8 or RD-3, which the old record (`22fce02`) did not have. No difference is without a rule.
- **After the write:** equal with the 15 rules gone: 249 states and pictures, 126 cases, 21 long runs. Seven planted faults of the wide layout: all found.
- **Not changed:** `behaviour.txt`: the write gave the same bytes. `run.txt.gz` is not made again: the long runs are equal to it.
- **The gate at GitHub was red one time:** Chromium 159, the browser of the container that made the record, reads `align-self:flex-start` of the privacy link back as `flow-start`; the pinned 153 at GitHub says `flex-start`. The old record had no privacy link, so nobody saw it. `front.mjs` now writes one word for both, and the same for the end; in 159 the two are one value. Rejected: a rule in `known.json`, which would hide each change of that value. Red before and equal after, in 159; the run at GitHub is the proof for 153. The record is made again with it: only that word differs.
- **Found on the way:** the seven older rules hide no difference of today either, but can hide a new one. They are not in this row: backlog 17. The gate took 5 min 23 s, over its limit of 5: backlog 18.
- **Review:** a fresh agent, which compared the two records itself: 0 errors, 1 should-fix, 1 minor, both on the words of the records, both done. A second look, at the repair: 0 errors, 2 minor. One is done, the words above. Left: `word()` reads each property and not only the `align` and `justify` ones, because no other property has these two words as its value.

## 2026-12-27 · the desktop layout (row DT-6)

DT-6 · 2026-12-27 · 20:04 to 20:36 UTC · 32 min

Model: in the commit trailer. A worker session, led by a conductor session. Before: `docs/archive/2026-12-27-v25-before-desk/`. Pictures: `docs/plans/dt-6/`.

- **Seen.** In the layout with three columns the words were 10 to 12 px, 9 px on the pad, the grey ones with a contrast of 6. The tabs said "Mel", "Har", "Snd", "Drm". At 1024 x 768 the FX panel went on under its edge, and nothing said so. The mark of the focus was cut at the side of a panel.
- **Done, in that layout alone.** One size for all words: 14 px, 16 px from 1400 x 800, 18 px from 1800 x 960; the note names on the pad too. A word that is not lit is brighter (contrast over 10); what is off has an opacity of 0.5 and not 0.35. The tabs say the whole words of the phone; under 1220 px a tab is as wide as its word needs. The columns of a slider follow the size of its words. In a window under 860 px high the rows are those of the phone (38 px, Play 52 px), so all is seen at 1024 x 768. A panel that still scrolls shows a bar to a mouse; the bar stands in the gap, so left and right stay equal. 3 px beside a panel are for the mark of the focus.
- **The pad:** where two notes of a chord are so near that their names would lie on each other, only the lower one is named, on this layout.
- **Ruling:** the desk and the tablet on its side are one layout, so the tablet gets this too. A window under 560 px high, and an upright one, keep the layout that they had: no new layout is in the row.
- **Not needed:** a mouse held and dragged a note, turned a trigger point, picked a stage and moved each slider before this row too. Now a test holds it.
- **Test:** `tests/front/desk.mjs`, a part of `npm run front`, at 1024, 1440 and 1920 px and in two low windows: size, contrast and room of each word, with each slider at both ends; equal sides; each control by the mouse and by Tab; the pad held and dragged. Red with the app of before.
- **The record of the front end.** 180 states of phones and of the upright tablet: no value and no picture differs. The 69 states of the wide layout have 15 rules in `known.json`. 28 blocks of `behaviour.txt` are changed: words of tabs, drawings of the pad, and how far a panel scrolls. No line of sound or vibration changed. The rules hide the pictures of those 69 states until the record is made again from `main`.
- **Review:** a fresh agent: 0 errors, 2 should-fix, 3 minor. Done: the time line of this entry; the test now also moves each slider by an arrow key, looks at the top and the foot of the mark of the focus (it was cut there in a low window, repaired), and measures the contrast of what is off. Left: the wide rules of `known.json`, until the record is made again.
- **The gate at GitHub was red one time:** there a letter is a whole number of pixels wide, so a word of 14 px is 5% wider, and "32 · 960bpm" and "Noise colour" did not fit. The two columns are wider now, and `desk.mjs` looks with both kinds of letters.
- **Found on the way:** the first "before" pictures came from an old `origin/main`, and a smaller file format changed their colours. Both are taken again, from c1d915b.

## 2026-12-27 · the promise on the privacy page (row PV-7)

PV-7 · 2026-12-27 · 19:26 to 19:49 UTC · 23 min

Model: in the commit trailer. A worker session, led by a conductor session. The row is in the run of the conductor, for all privacy pages of Pedro; it has no file in `backlog/`.

- **The words.** The two texts that Pedro approved are in `privacy.html`, word for word, and its date is 27 December 2026. The order named the headings "What I collect" and "Changes"; the page had neither, so the row stopped first. The conductor session then gave the place: the first text under "What the app collects", after the first paragraph, the second under a new heading "Changes", before "Contact". In that step no other word is changed.
- **The check: the promise is true for the code of rdr.** No account, no analytics, no crash report, no tracker, no cookie, no code that sends. Of what the person makes, the app keeps only the saved progressions (`rdr.mine` in `localStorage`), on the device. "Everything that I publish" is a word of Pedro about his other apps; this repo cannot prove it.
- **What the code of rdr sends out:** only the link "Privacy policy" at the end of the Drum tab, and only after a tap: the browser asks GitHub Pages for the page. GitHub sees the IP address and the browser name, as every web host does, and in the browser also the address of the app page. Nothing that the person made goes with it. The app takes no file and no address from outside. In the browser the site itself comes from GitHub Pages too.
- **What the platform can do, outside the code of rdr:** Google Play shows a developer crash figures of people who agreed to share them (Android vitals); the WebView of Android can send its own diagnostics to Google, and has Safe Browsing on by default; the manifest sets no opt-out. `allowBackup` is false, but on some phones that does not stop a move of the data to a new phone. Read in the documents of Google, not measured.
- **Measured:** the built page in Chromium, all five tabs, the view button, Play and Dice: every request went to its own files; one more went out after the tap on the link. The Android side is read in the source, not on a phone.
- **Review:** a fresh agent on the check of the code: 0 errors, 3 should-fix, all on the scope of this entry, all done. A second one on the page: 0 errors, 1 should-fix, 3 minor. Done: the place of the row, and two lines of `docs/NEXT.md`. Left: "That promise" stands four headings below the promise; these are the approved words. A third one on the copyright part: 0 errors, 1 should-fix, 2 minor, all in the records, all done.
- **Copyright, added later to this row.** A paragraph "Copyright" after "Changes" and before "Contact", in the words that the conductor gave as approved by Pedro, and `<meta name="tdm-reservation" content="1">` (TDMRep, the signal for machines) in the head of `index.html` and `privacy.html`, the two published pages. The build copies `index.html`; `pages.yml` copies `privacy.html`.
- **The MIT parts.** `lib/LICENSE` and `engines/LICENSE` are MIT, for the toolkit code of Pedro. The first words, "Parts made by others keep their own licences", did not cover them, so the row stopped. The new last sentence, "Parts that come with their own licence keep it.", does. Neither file is touched. The licence of the toolkit code: Pedro first said "All rights reserved" in this session; his later answer, as the conductor reports it, is "yes, keep toolkit MIT". So it stays MIT, no licence change is planned, and `lib/` and `engines/` are not taken again for it.
- Ruling: no archive copy of `index.html`: the tag changes nothing that a person sees or hears.
- **No other copy.** No second copy of the page and no test of its text is in this repo; `pages.yml` copies `privacy.html` to the site.

## 2026-12-27 · store checks and the download link (row RD-8)

RD-8 · 2026-12-27 · 10:52 to 11:01 UTC · 9 min

Model: in the commit trailer. A worker session, led by Conductor 16. The guarded lines are a proposal; authorization reported by Conductor 16.

- **The gate.** A change of `fastlane/` alone now runs `npm test` and the listing check, and no page. `test` is a part of the gate, and `unit.full` is gone, so an app change still runs `npm test` one time. Rejected: the two lines that PL-11 proposed, which leave `unit.full` and run `npm test` twice on each app change.
- **The workflows.** `apk.yml` and `pages.yml` ignore `fastlane/**`: a merge of the listing alone builds no APK and deploys nothing.
- **The download.** The step "Publish release latest" deleted the release and its tag and made both again. Now the release stays: its tag moves, its file is replaced, and the step is red when the download does not answer 200 or the release is a draft. The lines are those of groovebox (pull request 45), with the names of rdr. That the delete made the draft there is likely, not proved; the release of rdr was no draft on 27 December.
- **Test.** `tests/latest.test.mjs`, in `npm test`: it runs the step as it stands in `apk.yml` with a stand-in for `gh` and `curl`, in 17 cases. Red with the old lines. It needs Node and bash, no package, because the deploy of the site installs none. `npm test` takes about 1 s more.
- **Left:** while the new file goes up, or after an upload that fails, the release has no file: `--clobber` deletes the old one first. The run is then red, and the next one repairs it.
- **Review:** a fresh agent: 0 errors, 0 should-fix, 2 minor. One is done (`README.md`). The other waits: line 2 of `.agent/gate.toml` still says that `npm test` takes under 2 s, it is about 2.5 s now, and that guarded line is outside this row.
- **Not proved:** the step at GitHub itself. Only a real run of `apk.yml` shows it; the merge of this row starts one.

## 2026-12-27 · the store listing is in `fastlane/` (row PL-11)

PL-11 · 2026-12-27 · 06:04 to 06:10 UTC · 6 min

Model: in the commit trailer. A worker session of the product pipeline.

- **Moved, not copied.** `store/icon-512.png`, `store/feature-graphic-1024x500.png`, `store/phone/`, `store/tablet-7/` and `store/tablet-10/` are now `icon.png`, `featureGraphic.png`, `phoneScreenshots/`, `sevenInchScreenshots/` and `tenInchScreenshots/` in `fastlane/metadata/android/en-US/images/`. The name, the short and the full description went from `store/README.md` to `title.txt`, `short_description.txt` and `full_description.txt` beside them, word for word: 6, 63 and 933 characters.
- **Stays in `store/`:** the guide to the Play Console and `forms.md`. The metadata folder has no place for them.
- **The scripts** write to the new place: `tools/make_icon.py`, `tools/media/store.mjs`. After the move `npm run store` ran one time and gave the same bytes; in `media.lock` only the paths are new.
- **Test.** `npm test` (`tests/page.test.mjs`) holds the lengths (30, 80, 4,000), the title "ks rdr", that `store/` has no picture and no second copy of the words, and Google's limits of the pictures as before. Red before the move. `release.py listing` reads the same folder.
- **Ruling:** the language is `en-US`, the one that `release.py` takes when there is none. Cost if wrong: one folder to rename.
- **A gap, not new.** A pull request that changes only `fastlane/**` runs only `release.py listing` in the gate: the lengths and the sizes of icon and banner, not the title or the screenshots. `store/**` ran nothing. The repair is in the guarded `.agent/gate.toml`: `parts = ["release", "front", "test"]` and `"fastlane/**" = ["release", "test"]`.
- **The words against the app of today.** Reported, not changed: "Each carries a dot or two" (Max dots goes to 4); "When a dot crosses the line" (there are eight trigger points, one is on at the start); "turn at their own pace" (only when Drift is not 0). The text does not name the touch pad or the bloom side, which two screenshots show.
- **Left:** the test looks for a second copy of the words only in `store/`, where the old one was.
- **Not proved:** an upload with `fastlane supply`. Nothing was uploaded.

## 2026-12-26 · the new icon and the pictures of the store (rows ICON, STORE)

ICON, STORE · 2026-12-26 · 22:40 to 23:12 UTC · 32 min

Model: in the commit trailer. A worker session of the product pipeline. Pedro chose the drawing: the letters rdr and one violet circle on `#1c1d1f`. Picture, before and after: `docs/plans/icon/before-after.png`.

- **One source.** `design/icon.svg`, not to be changed. `tools/make_icon.py` reads it and makes the same files as before, in the same sizes: the web icons (also the favicon), the store icon, and the 20 launcher images. No new kind of file: the manifest had no maskable icon and the page no apple-touch-icon, so there is none now.
- **Two forms.** Square: the drawing as it is, for the web, the store and the old square launcher icon. Round: letters and circle at 0.8 and centred, for the adaptive icon, its one-colour layer and the old round launcher icon. In the 108 dp foreground the 96 units take 88 dp: the farthest point is 30.8 dp from the middle, and a launcher never cuts inside 33.
- **The edges.** `ImageDraw.polygon` of Pillow paints one sample too many at the right and the bottom, so the script fills the shapes itself. Compared with the SVG in Chromium: the circle is where the drawing puts it, only soft edge pixels differ. Rejected: a browser or an SVG library to draw it, one more thing to install.
- **Test.** `tests/page.test.mjs` holds the hash of the drawing, the size and colour type of the 23 icon images, the sizes that the manifest says, the ground and the three layers. Red before the change. `media.lock` has the new hashes.
- **Not changed:** the page, the manifest, names and addresses. The front record is equal, with no new line in `known.json`.
- **STORE, the pictures.** Pedro: "redo all of the Play Store icon sets and showcase images". `npm run store` makes them all: a new banner (the letters large and one circle, no radar), 5 phone screenshots, 2 for each tablet size, and `media.lock`. Two runs give the same files, and a run that fails changes no screenshot. In the drum picture the lower edge cuts the row Length: there the list of the app scrolls. The app is the one of the repo with some of its controls set, held in time by `tools/media/harness.js`. The frame is the same in all apps of the family.
- **Captions.** In the listing: "The radar", "Chords that bloom", "Texture", "A soft thump". In the app, as the name of the pad: "Touch pad". "Rings that play themselves" is too wide for one line at 76 px.
- **Ruling:** the 10-inch pictures are upright now, 1620 x 2880, not 2560 x 1440: the frame leaves a picture on its side a strip of 492 px for the app. Cost if wrong: the store does not show the three columns.
- **Google's limits** are in `tests/page.test.mjs`: the icon in 32 bit under 1 MB, the banner without alpha, 2 to 8 screenshots, their sides and ratio; and that each image is in `media.lock`, with its hash.
- **New dev dependency:** `@fontsource/dm-sans` 6.0.0, the font of the captions, for this script alone; nothing of it ships.
- **Gone:** `media.toml`, `tools/media/build.mjs`, `tools/media/names.mjs`, `npm run media:build` and `media:shots`, and the two Space Mono files in `tools/`. The toolkit's kit cannot draw the frame, and a second way would overwrite these files. The text of the listing is not changed: nothing in it is wrong.
- **The name in small letters.** Pedro: "And it's all lowercase. It's always been lowercase." The installed name is "ks rdr" and not "KS RDR", as the row KS-NAME below made it today: in the manifest, the APK labels, the Capacitor config, the store title and `docs/INSTALL.md`. One constant in `tests/page.test.mjs` holds all of them. The icon, the banner and the captions have no "ks".
- The four pictures of the app in `portfolio/shots/` show an older version and stay.
- **Not proved:** a real phone, and when a browser gives an app that is already installed its new icon.

## 2026-12-26 · the installed name is "KS RDR" (row KS-NAME)

KS-NAME · 2026-12-26 · 22:03 to 22:11 UTC · 8 min

Model: in the commit trailer. A worker session of the product pipeline. Pedro's rule: each app of the Kuro Suite carries KS before its name when it is installed.

- **Changed** from "rdr" to "KS RDR": `name` and `short_name` in the web manifest, `app_name` and `title_activity_main` in `strings.xml` (the launcher shows the second), `appName` in the Capacitor config, the app name in `store/README.md`.
- **The same app as before.** `start_url`, `scope`, the package name and the storage keys are not touched, and the manifest has no `id`, as before. Chromium read the manifest before and after: the same id, start and scope, only the name differs.
- **Test.** `tests/page.test.mjs` holds the five names, that the Android manifest takes its labels from these strings, and that start, scope, id and package stay. The five names were red before the change.
- **Not changed:** the title of the tab. The manifest gives the installed name, and there is no `apple-mobile-web-app-title`.
- **Not proved:** a real phone. If an app that is already installed from the browser takes the new name, and when, the browser decides.

## 2026-12-26 · three faults that a fresh player met (row RD-3)

RD-3 · 2026-12-26 · 18:49 to 19:34 UTC · 45 min

Model: in the commit trailer. A worker session of the product pipeline. The faults: `docs/plans/rdr-4/README.md`, points 1, 5 and 6. First the test, `tests/front/player.mjs`, new, in `npm run front`: 43 cases, 21 red on the version before (22 in the first run: with quick files the jump is not in each run), 0 now. Picture: `docs/plans/rd-3/desk-load.png`.

- **Two fingers.** On the row of Play and on the tabs they made the page up to 5 times as large; on the pad, the strip and the sliders they did not, before and now. Now the rows and the stage with the view button allow one finger to move the page and no more (`touch-action: pan-x pan-y`). On the words of the settings two fingers still enlarge all of the page, the buttons too, and make it small again; one finger on a tab moves the enlarged page. So both can be had, and no choice was needed. Two notes sound on the pad while two fingers spread, and the music goes on.
- **The progression.** The chosen one of Mine has `open: 1` beside its stages, in the same key `rdr.mine`. A choice and Reset write only that mark into what is stored at that moment, so they take nothing away that another page saved. When a built-in one is chosen last, and after Reset, the page opens on "Line cliché", as before.
- **What was saved before** has no mark: it opens as before, on "Line cliché" with Mine in the list, and gets its mark at the next choice or edit.
- **The jump.** The page was painted as a phone, 560 px wide in the middle, and took its three columns when the script came: a layout shift of 0.39 to 0.41 on a desk and 0.11 to 0.45 on a tablet, now 0. Where a tablet layout comes, `main` is not seen until it has it: a dark page and then the app. Before, the buttons of that first picture did nothing. A phone shows its first picture as before.
- **The record.** The 249 pictures are equal. `known.json` has one rule, for `touch-action`. `behaviour.txt` and `run.txt.gz` hold the new stored text. With the mark taken out of it, the app gave the old record, but for five cases: two reloads that keep the progression, and three choices that are now stored. One planted fault got its new line in `main.js`; all 169 are found.
- Ruling: the mark is for Mine alone, because the privacy page says that nothing but the saved progressions is stored. Cost if wrong: one more key.
- Rejected: `user-scalable=no`, for then nobody can enlarge the text. A second key with the number of the progression: it goes wrong when a broken one is left out. The layout in the head of the page: Dice, Reset and the right side would still move.
- **Not proved:** a real finger and a real phone. The two fingers are the test input of Chromium; Safari was not tried.
- The version before the change: `docs/archive/2026-12-26-v25-before-fresh-player/`.

## 2026-12-26 · the privacy link and no backup, for Google Play (rows PL-8 and PL-21)

PL-8, PL-21 · 2026-12-26 · 17:36 to 17:44 UTC · 8 min

Model: in the commit trailer. A worker session of the product pipeline. Picture: `docs/plans/pl-8/drum-end-390.png`.

- **PL-8.** The Drum tab ends with one link, "Privacy policy", to https://apcanario.github.io/rdr/privacy.html (it answered 200). It opens beside the app, so the music goes on. In the APK Capacitor gives an address of another host to the browser of the phone: read in its code (`Bridge.launchIntent`), not tried on a phone.
- **PL-21.** `android:allowBackup` is `false`. `store/README.md` and `store/forms.md` say so.
- **Tests.** `tests/front/privacy.mjs`, new, in `npm run front`: by tap and by Tab and Enter, on a phone, a tablet and a desk. `tests/page.test.mjs` holds the backup, the address, and that no other host may open inside the app.
- **The record.** `known.json` has five rules for what the new line moves: the link, the size of the Drum card, how far its panel scrolls, the card at its end, the pictures that show it. `behaviour.txt` changed by hand in four cases, each read.
- Ruling: the end of the Drum tab. rdr has no page for settings or help, and this is the last line of the last tab. Cost if wrong: one line in `main.js`.
- Rejected: a line under each tab. It would change each layout for something that a person needs one time.
- On an upright tablet the line made the Drum tab scroll 9 px when the drum has its own tempo and effects. It uses the empty edge under it, so nothing scrolls there, as before.
- The version before the change: `docs/archive/2026-12-26-v25-before-privacy-link/`.

## 2026-12-26 · the kit for Google Play (restructure run)

- **Done.** Store pictures of the app of today: five for phones (Sound is new), two for 7 inch and two for 10 inch tablets (`media.toml`, `tools/media/names.mjs`). `store/forms.md`: the answers for each form, with the proof from the code. `store/README.md`: what is missing, and the steps. The app is unchanged.
- **Found.** `android:allowBackup` is `true`, so Android can copy the saved progressions into the account of the person, and the privacy page says that they stay on the phone. It should be `false` before the first bundle. Not changed here.

## 2026-12-25 · Fine at -50, and the taps that got lost (restructure run, row RDR-7, second part)

Model: in the commit trailer. A worker session of the restructure run. Two faults of backlog 06; Pedro approved the work on them on 25 December 2026. All numbers: `docs/plans/rdr-7/taps-and-fine.md`.

- **Fine at -50.** The sound was right and the words were wrong: C4 at -50 gave 254.178 Hz, 50 cents under C4, with "+50 ct" beside it and in a screen reader. The cause: 59.5 is C4 at -50 and also B3 at +50, and the app always took the lower note. So a second fault was in the sound: from -50 back to 0 gave B3 and not C4, a half step lower at each pass.
- **The repair** (`main.js`). A progression that has a voice at -50 keeps that in `low`, beside its stages. Copy, Add, Del and the half steps take it along. The pitches in the stages do not change. An old saved state has no `low`: it sounds as before, and its half of a half step says "+50 ct", because nothing in it says which end it was. rdr has no shared states.
- **The lost taps, the cause.** The browser gives a finger no click when something still rolls, for example the panel after a quick stroke that began on a slider: the tap only stops it, also on Play or Dice, which are not in the panel. And it gives none while another finger is on the glass. The page hears `pointerup` and nothing more.
- **The repair** (`taps.js`, new). A short tap on a button or a list that gets no click in 80 ms gets it from there, one time; a click of the browser that comes later is one too many and goes. A finger that rests or moves is no tap. In the panel that still rolls a tap only stops it, as before.
- **First the test,** `tests/front/taps.mjs`: 18 ways, with a mouse, one finger, two fingers, quick taps, a page that stands still, and music on a processor four times slower. Red on `2ae1bba`, now 0 lost and none too many. `throw.mjs . open`, 0 of 144 lost (619 of 720 before), is now part of `npm run front`.
- **The name of the view button** begins with the word that it shows.
- **The record:** eight blocks changed and two new ones, only those, each read; four new planted faults, all found.
- **A fresh review** that had not built it found two faults in the first form of `taps.js`: two clicks for one tap on a page that stands still, a while after a repaired tap; and a real tap with a small move that got nothing, soon after a repaired one. The cause: late clicks were matched by their order. Now by the number of the finger. Both are in the test, red on the first form.
- Known, not repaired: an old app from a cache that deletes one stage and adds another one leaves `low` on the wrong stage. A voice that is a half of a half step off there can then say -50 for +50; the sound changes only when Fine is moved.
- Rejected: to mark the pitch itself with a very small number. It could change the order in which equal leaps leave.
- Ruling: a second finger that taps View while the pad is held changes the view and ends the held note, as View always does. Cost if wrong: one condition in `taps.js`.
- Not repaired: what needs a look or a choice (backlog 06).
- The version before the change: `docs/archive/2026-12-25-v25-before-taps-and-fine/`.

## 2026-12-25 · the library's own repair of the lost tap (restructure run, row RDR-7)

Model: in the commit trailer. A worker session of the restructure run. No row of the backlog: the run's direct instruction, and the steps at the end of `docs/plans/rdr-6/README.md`. All numbers: `docs/plans/rdr-7/README.md`.

- **`lib/` is taken again** with `ui/take.py`, at `da3b95a`. `core.js` now also uses a stroke that comes back to its start and fingers that begin in small steps. `radar` and `bloom` can stand in a page that scrolls (`data-swipe="page"`): rdr does not set it. The engines stay at their commit. `core.js` has the address `?3`.
- **The line with `touchmove` in `plate.js` is for the strip alone.** With the new library and no line at all: 0 taps lost on the radar, the pad and the bloom side, 74 on the strip, whose part has no touches. So there it stays.
- **The test holds more,** `tests/front/throw.mjs`: a third stroke that begins with 3 px, and the strokes beside a finger that rests on a button, on the panel or on a slider. 384 taps, 0 lost; with the library before and no line 180. It takes 30 s and not 12.
- **A fault of that test, repaired.** The first finger jumped about 90 px when the second one landed. That hid the second gap of RDR-5, which two tries could not show there. The two old strokes are still played, four times each, now with no jump.
- **Lost taps of backlog 06:** beside a finger that rests, none. Beside a finger that moves too, from a button, a scroll or a slider, and after a quick drag on a slider alone: still lost, as before. The library solves none of these.
- **One meant difference,** with a keyboard: Control with an arrow no longer ends a held note after 0.4 s. A new case, red on the version before, and one new planted fault. In the record that one block is added by hand.
- **All else is equal:** `npm run front`, 249 states with their pictures, 124 cases, 21 long runs with 1,108 notes. 165 planted faults, all found. 192 random strokes: the page is told the same as on the version before, each time.
- **A fresh review** that had not built it found no difference for a finger: 15 recipes in each view and 272 random strokes on each version, also on two tablets and with music, 0 taps lost. It found numbers and a sentence of this entry that were wrong; they are repaired.
- Rejected: `noThrow()` of the library for the strip in place of the line. It does the same with one import more, and lets the first 5 px of a finger go.
- The version before the change: `docs/archive/2026-12-25-v25-before-train-5/`.
- Ruling: `core.js?3`, for ten minutes of one deploy: with an old `core.js` the new parts would not stop a throw. Two cases stay open until the cache ends: an old page with a new `plate.js`, and a browser that does not read import maps. The page starts in all 64 mixes of old and new files; in 16 a quick stroke can take the next tap away, as before RDR-5. Cost if wrong: one line of the page.

## 2026-12-25 · lighter and faster, with nothing that changes for a finger (restructure run, row RDR-6)

Model: in the commit trailer. A worker session of the restructure run. No row of the backlog: the run's direct instruction. All numbers and how they were measured: `docs/plans/rdr-6/README.md`.

- **The first load.** `index.html` names each module (`modulepreload`), so the browser asks for all at one time and not level by level. With 100 ms of delay on each file the controls work after 527 ms and not 724, on a slow line (1.6 Mbit/s) 835 and not 1,013, with the first paint as before. With no delay 341 and not 387; the page with no controls yet is there 36 ms later (208 and not 172). `tests/page.test.mjs` is red when the list is not what the scripts import.
- **The memory.** Of each note, each finger on the pad and the saw a small part stayed in the memory after its end, because the wobble was still connected to it. Now they let go (`sound.js`, `saw.js`). Ten minutes of dense music: the page grew by 21 MB before, by 3 MB now. With the settings as they come it is too little to see in ten minutes.
- **A repair from backlog 06, for the keys.** When a tablet turned, a tab of the right side, Dice, Reset or a range that changes sides lost the focus. Now it stays (`main.js`, `arrange()`).
- **The check.** `front.mjs` compares two equal styles one time and not in each state. 249 states took 60 s on GitHub and not 68, one run of each. The whole job is not shorter: 2 min 42 s, and 2 min 40 s in RDR-5. The target of 5 minutes was met before.
- **The record.** Two new cases, and two lines of an old case, by hand: the focus after a turn. Seven new planted faults, and two old ones with the new text of `arrange()`: 164, all found.
- Frames: no change. What a frame costs is the colour clouds, and they are a look: a line in backlog 06.
- Rejected: the list of modules in the head of the page. There the first paint on a slow line came 164 ms later.
- Rejected: more browsers or more workers for `npm run front`. No gain on 4 cores.
- **A fresh review** found six things. Repaired: the stand-in of the audio did not write down a voice that loses the wobble while it still sounds; two gaps of the new tests; a reason that was not exact. Not repaired: Safari 14.0, by memory only.
- Ruling: a range of the right side whose card closes at a turn gives its focus to the chosen tab. A person who holds an arrow key at that moment then goes through the tabs. Cost if wrong: a few letters in `arrange()`, and that focus is lost as before.
- Not done: backlog 01 still waits, the media kit of the toolkit has not changed. 02 to 04 change what one hears. The rest of 06 changes a word, a look or a touch.
- The version before the change: `docs/archive/2026-12-25-v25-before-lighter/`.

## 2026-12-24 · a quick stroke no longer takes the next tap away (restructure run, row RDR-5)

Model: in the commit trailer. A worker session of the restructure run. No row of the backlog: the run's direct instruction.

- **The fault.** Chromium takes a finger that leaves the glass while it moves for a throw, also where nothing scrolls. The next tap then only ends the throw: the button gets `pointerup` and no `click`. The toolkit found it; here it is the same.
- **First the test:** `tests/front/throw.mjs`, real touches in real time, one to five fingers on each of the four places, then one tap on Dice. Two strokes: a flick, and one that goes out and comes back to its start. On `715998e`: 158 of 160 taps lost. Now: 0 of 160, in each of three runs. It is part of `npm run front`, before the record, and takes 12 seconds.
- **The repair.** `lib/` is taken again with `ui/take.py`, at `81103dd`. Its radar, bloom and touch pad call `noThrow()` of `core.js`, one line each. The engines stay at their commit.
- **That is not enough, so `plate.js` has one line of its own.** `noThrow()` measures from the start of a stroke: one that comes back to within 5 px of it was still a throw, 11 of 20 taps with one finger. A sister app of the run found it. And the strip of the library has no touches: the finger is on rdr's canvas under it. Now each move of a finger on the four surfaces is used. The library lets a trembling finger go, to keep its click; here no surface waits for a click. The line also closes a second gap that the fresh player found: fingers that begin together in small steps, 77 of 576 taps with the library alone, 0 with it. The line may go when the library has all of it (backlog 06).
- **`core.js` has a new address** (`index.html`, one line). A new part beside an old `core.js` from a cache does not start the page: 28 of 64 mixes of old and new files, and a reload does not help for up to ten minutes. With the line, each mix with the new page plays. In 14 mixes with the old page the page does not start until a reload.
- **Proof that all else is equal:** `npm run front`, with no meant difference and no edit of the record: 249 states with their pictures, 121 cases, 21 long runs with 1,108 notes.
- **157 planted faults, all found.**
- **A fresh player** that had not built it: 2,221 random strokes and taps beside 1,659 on the version before. Where all fingers were on the four surfaces, no tap was lost. Nothing is worse than before: `docs/plans/rdr-5/README.md`.
- **Not held by the standing test:** the second gap, fingers in small steps. Two tries to put it there did not show the fault with the library alone, so it is left out and not claimed.
- **Left, as before:** a quick drag on a slider, a finger on a button beside a stroke, and a scroll of the panel while the pad is held can still take a tap away. Backlog 06, which now also points to the seven old things of RDR-4. None of them is repaired.
- The version before the change: `docs/archive/2026-12-24-v25-before-no-throw/`.
- Ruling: the new address of `core.js`, for ten minutes of one deploy. It may go in any later change. Cost if wrong: one line of the page.

## 2026-12-24: the test settings name one folder less
`.agent/gate.toml`, `force`: `parts/**` is out, on Pedro's yes. The folder went out when rdr took radar, bloom and strip from the library. No test and no page changes.

## 2026-12-24 · the radar, the bloom and the strip come from the library (restructure run, row RDR-4)

Model: in the commit trailer. A worker session of the restructure run. No row of the backlog: the run's direct instruction. For a finger, an eye and an ear the app is as before.

- **Three parts come back.** `lib/` is taken again with `ui/take.py`, at `8a11e9a`, now with `radar`, `bloom` and `strip`. Their scripts and styles have the bytes that rdr had. rdr's own copies are gone: `parts/`, `docs/plans/rdr-2/lib/` and `tests/parts.test.mjs`; `tests/taken.mjs` holds the files by the lock. In `lib/` one file that ships differs: `frames.js` has one function more, which rdr does not call. The contract and the guide of each part come with it and do not ship.
- **The six engines** at the same commit. `pitch`, `sound-start` and `wake-lock` are the same. `clock` and `haptics` have other words for the same thing. `stage` has three more calls and a second function that rdr does not use, and it never gives a time that goes back; rdr does not read that time. `haptics-native.js` comes along and does not ship.
- **Proof.** Before: equal. After each step, equal again: 249 states with their pictures, 120 cases, 21 long runs with 1,108 notes. In the record three lines are edited by hand, the paths of three styles. 157 planted faults, all found; one of them was written again for the new text of `stage`.
- **A repair: a note of a key that ended too early** (named in RDR-3). The cause: `main.js` emptied its list of keys that are down when a new note began. An older key was then unknown, and when it went up the app took it for a lost keyup. Now the list keeps each key until it goes up, also one that went down beside the pad, and is emptied only after a keyup was lost. One new case, three planted faults. 1,500 random sequences (23,880 steps) of a keyboard that tells all: 0 differ from an app with no watch at all; on `main` 282 did.
- **The price of it.** With a keyboard that loses or renames one half of its keyups, 57 of 1,500 sequences leave a note on when all keys are up, and 40 on `main`; with no watch, 130. Escape ends it, and so does each way out of the pad. No keyboard is known that does this.
- **A second cause is in the library**, not here: Control with an arrow while Enter is held ends the note 0.4 s later. The proof and the patch of one line: `docs/plans/rdr-4/`.
- **A page that a cache still holds** for the ten minutes after the deploy. With `parts/` gone, each page with an old script did not start: 14 of 32 mixes of old and new files. `tools/build.mjs` now writes six files of one line at the old addresses, which lead to the new ones: all 14 play. In four mixes with the old parts still in the cache a tap on the bloom side chooses no stage, until the ten minutes are over.
- **Cost.** 31 files at the first load and not 33, 722 and 734 ms to the controls with 150 ms of delay on each file. The script of one picture and of one move of a finger: no difference outside the noise, and `main` beside itself differs as much. A real phone is not measured.
- **A fresh player** at 390 px, new beside old, one to five fingers, about nine minutes, and a keyboard: no difference but the meant one. It named seven things that the old version has too. None is repaired, because this row keeps the touch and the look: `docs/plans/rdr-4/README.md`.
- **What the library still does not have:** `docs/plans/rdr-4/README.md`.
- Not done: backlog 02, 03, 04 and 06 are in the inbox, so Pedro sorts them first. 01 waits for the toolkit.
- The version before the change: `docs/archive/2026-12-24-v25-before-taking-back/`.
- Ruling: `docs/plans/rdr-2/lib/` goes too, because it was a second copy of the same files. Cost if wrong: one `git checkout` from `e4bb2af`.
- Ruling: six small files at the old addresses, for ten minutes of one deploy. They may go in any later change. Cost if wrong: five lines of the build.
- Ruling: this entry names no model, by the rule of the run for a public repo. Cost if wrong: one word.

## 2026-12-24 · The gate knows the new folders (restructure run)

`.agent/gate.toml`, `force`: `engines/**`, `lib/**`, `parts/**`, `tsconfig.check.json`, on Pedro's yes. A change there alone was named "not in any list" before; it ran the checks also then.

## 2026-12-24 · the keys play the touch pad (restructure run, row RDR-3)

Model: in the commit trailer. A worker session of the restructure run. Pedro said yes on 24 December, for the keyboard alone: a touch stays as it was. It closes the first fault of backlog 06; the others stay there.

- **The keys.** Tab reaches the pad one time and comes to the note first. Up and down move the note, left and right the brightness. A key that is held is a finger that is held: Enter or Space holds a note at the place, and an arrow sounds as long as it is down. With Enter held the arrows bend the note. Escape lets all go, also fingers. All of it is of the library's part `touch-pad`, which is not changed; Escape is in `main.js`.
- **The steps.** An arrow goes a hundredth of the pad, Page Up, Page Down and Shift with an arrow a tenth, Home and End to the edge. At two octaves a hundredth is a quarter of a half step: fine enough to lean on a note, and 100 steps, or 10 large ones, from edge to edge.
- **What a screen reader hears, new:** the pad is called "Touch pad: up and down is the note, left to right is the brightness. Enter or Space holds the note, Escape lets it go"; its ranges "Note" and "Brightness"; their values "E4", "E4, sounding", "40%". No new word is seen.
- **The mark of the focus** (`plate.css`): the line round the picture that the bloom side has, and a square of 17 px at the place. Both are borders of the page and not of the canvas, so they are seen in forced colours too (16.8:1 in the dark, 21:1 there). A touch takes the mark away until the next key.
- **What lets go of the note of a key:** the key, Escape, another view, Reset, a page or a window that is behind, a menu, a focus that goes, and the Command key of a Mac, which hides the keyup of the others. Also a keyup that is not of a key that is down: then one was lost.
- **Proof that a touch is equal:** 249 states with their pictures, the 21 long runs with 1,108 notes, and 105 of the 106 cases: no letter of the record is changed. In the one other case, "pad: no key and no name yet", the names and the Tab order are the point of this row; its touch gives the same calls, vibration and picture. Its new name is "pad: its names, one stop for Tab, and a touch leaves the focus".
- **New proof:** 14 cases for the keys, and 36 planted faults, each found. The plant "the keys reach the pad before Pedro has said so" went out, because he said so.
- **A fresh agent** that had not built it tried to leave a note on, with keys, fingers and both: about 3,580 random sequences on a phone and a desk. One way was there: a keyup that carries another code. It also ran the old app beside the new one, for touch and mouse alone: 99 sequences, 1,875 steps, about 90,000 lines of calls, all equal. Seven of its ten findings are repaired: that keyup; a key that is held on the pad and then pressed a button that the mouse had clicked; a word after a touch that was not the note of Enter (7 % of the places); a word of the new settings while an old note sounded; a word one step late with no sound; the square that was hidden under the view button (its ground goes while the keys have the pad); and the focus that a browser may leave on a hidden pad.
- **The first repair was too wide, and the same agent found it:** a list of all keys that were down stopped a held Tab after one step, could cut a note that a key still held, and missed two crossed keyups. Now the list has only the keys that play, and is empty when no key sounds.
- **Still open after its third look:** a note can end too soon when an older key goes up. Hold Enter, press Escape, hold Space, let go of Enter: the note of Space goes. It is the price of the watch for a lost keyup, and it is on the safe side: a note is cut, none stays on. Two made-up orders of events still leave a note until Escape or until the focus goes: a keyup with no name and no code, and a crossed keyup in the 0.4 s after a screen reader moved a range. No keyboard is known that does this. In all it ran about 7,200 sequences for the keys, and 148 old beside new for touch and mouse, with 0 differences from this change.
- **Three findings stay.** After a tap the mark can come back when the window goes behind and returns: the focus is really there. Control with an arrow while Enter is held ends the note 0.4 s later, too early and never too late: that is in the part of the library. And the first sound of a page, when a screen reader makes it, may wait for the browser while the word says "sounding"; this one was only read.
- **Not verified:** a real screen reader, Firefox, Safari, a Mac, a real phone.
- The version before the change: `docs/archive/2026-12-24-v25-before-pad-keys/`.
- Ruling: an arrow alone sounds while it is down, because the part of the library does so in each app. Cost if wrong: one condition in the listener of the pad.
- Ruling: Escape ends the notes of fingers too, because "all" is the word of the row. Cost if wrong: one word.

## 2026-12-24 · the pictures and the pad on parts of the library (restructure run, row RDR-2)

Model: in the commit trailer. A worker session of the restructure run. No row of the backlog: the run's direct instruction. For a finger, an eye and an ear the app is as before.

- **Three new parts for the shared library**, written here in its form: `radar`, `bloom` and `strip` (`docs/plans/rdr-2/lib/instruments/`: behaviour with no look, layout, bare markup, contract, guide). They take plain data and draw only when they are told to, because rdr draws all in one frame. The app runs on a plain copy in `parts/`; `tests/parts.test.mjs` finds a letter that differs, and looks at the form of the contracts and guides. How they go to the toolkit: `docs/plans/rdr-2/README.md`.
- **The touch pad** runs on `touch-pad` of the library, at `10a9068`, not changed. It has the fingers: which is down, where, the hold outside the pad, a finger that the system takes. The drawing stays in the engine `stage`; the voices, the lean and the vibration stay in rdr, in the task of the touch. The places come with no steps (`detail.at`).
- **`plate.js`**, new: the elements of the four parts, and the data of the bloom side. The script makes the elements, not the page, so an old page from a cache works with new scripts, and an old script with a new page. **`plate.css`**, new: rdr's look for them, which is only the mark of the focus.
- **A repair (backlog 06):** the trigger points of the radar and the stages of the bloom side can be reached with the keys and with a screen reader. On the radar each point is a button; on the bloom side the stage and the voice are two ranges. An arrow key vibrates as a tap does.
- **Left off, for Pedro:** the keys and the name of the touch pad, and the focus at a tap. The part allows it with no change: its two ranges are `hidden`.
- **The stage editor is not a part:** five native buttons that are off by three comparisons, and the rest is rdr's data.
- **Proof.** 249 states with their pictures and the 21 long runs (1,108 notes, sound for sound, frame for frame): equal to the record. Of the 96 cases, seven differ, in Tab order and names only; their blocks are edited by hand. Ten new cases; the three on the pad are the same on the app before this row, but for the names of the strip. 26 new planted faults, 120 in all now, all found.
- **The proof was corrected in four places.** It read all ranges of the page and now reads those of the panels. The list of links leaves out the styles of the parts, which are newer than the record; a case of its own names them. The fifth finger of an old case landed on the view button, so nothing held the limit of four: a new case does. The page test took the text `'--from'` in the library for an import.
- **Two things that nobody sees, found by the proof and kept equal.** On a screen with 2.625 pixels the edge of the view button got other pixels, because it shared a layer with a part; the parts have a layer of their own. And a word written in the strip made the browser lay out the page; now it lays out the strip alone.
- **Cost**, processor six times slower, old beside new in turns, medians. One picture, script alone: radar 2.7 and 1.9 ms, pad 0.1 and 0.1, bloom side 3.2 and 3.4. A step of a Harmony range: 10.4 and 7.5 ms, 4.1 and 4.4, 7.9 and 10.9. A real phone is not measured.
- **First load:** 672 ms to the controls and not 657, with 150 ms of delay put on each file. 33 files and not 21, asked for beside each other.
- **Lines.** The app: 1,032 before, 1,081 now. With it ship 274 lines of `parts/` and 288 more of `lib/`.
- **A fresh agent** that had not built it: about 20,100 random steps on ten screens, old beside new, with 0 to 5 fingers, tabs, lists and edits: no difference in a sound, a vibration or a picture. Equal too: the view and the screen that turn with fingers down, a tab behind, no sound, less motion, forced colours, zoom, and all 8 mixes of an old page or script with new files. It found five small faults in the parts when they are used without rdr, all repaired: `bloom` that the app draws itself (`data-controlled`) lost its place with the keys, wrote a tab stop as `radar` did, took a stage that is not there, and mixed its keys before it had data; `strip` kept the names of notes that were gone.
- **Differences, all named.** The right and the middle button of a mouse did what a tap does; now only the main one does, as everywhere in the library. A mouse that lets go of the pad outside the window ends its note at the next move; before, the note could stay. A held note of the mouse also ends at the next move when another button is clicked meanwhile; before, it went on, and could then stay for good.
- **In the ten minutes after a deploy**, with a page from the cache: the canvas hears no tap until four small styles are there, and with the old `screen.js` the names of the held notes are empty.
- **For Pedro's yes**, because a worker does not change the gate: in `.agent/gate.toml`, `"parts/**"` in `force`, beside the three of RDR-1. Without it the checks still run: a file in no list starts all of them.
- **The case folder** (`portfolio/`): the corrected texts of row PF9b of `apcanario/portfolio`, byte for byte; its lines for the fact gate; and `ledger.jsonl` from the open pull request PF2. The portfolio's `tools/check.py`: 0 errors, one warning (a text that is longer than the limit). No number in it was made untrue by this row.
- Ruling: the parts lie over the canvas and take the touches, and the canvas is `aria-hidden`. Cost if wrong: `plate.js`, 33 lines, and the old listeners from the archive.
- Ruling: the copy is in `parts/`, not in `lib/`, whose lock allows only files of the toolkit; two one-line files lead from it to `lib/`. Cost if wrong: a rename.
- Ruling: `plate.js` and `plate.css` are new files, and no old name of a file changes, for the pages in a cache. Cost if wrong: ten minutes of a dead page after a deploy.
- Ruling: Home on the bloom side goes to "no stage", the low end of its range. Cost if wrong: one number.
- Ruling: this entry names no model, by the rule of the run for a public repo. Cost if wrong: one word.

## 2026-12-24 · rdr on six engines of the toolkit (restructure run, row RDR-1)

Model: in the commit trailer. A worker session of the restructure run. No row of the backlog: the run's direct instruction. The app looks, sounds and feels as before.

- **The proof first** (`tests/front/run.mjs`, a part of `npm run front`): 21 long runs with 1,108 notes and 435 thumps, each with its time, pitch, loudness and end; a sum of all 248,251 audio calls with their times; where the held voices are; the vibrations, the screen lock, and 24,766 frames (when, the size of both canvases, what the pen is set to, all that is drawn). The three views, six seeds, late timers, a tab in the background, a phone call, on and off fast, turns of the phone. The record is of `a0b1fd7`, two times equal. 18 planted faults, all found before the change; 94 in all now, all found. 20 s more.
- `tests/front/front.mjs` is byte for byte the file of `apcanario/esc` at `070c8f4`. The runs are not a copy: there a late timer turns the time back, so nothing is late. Here time only goes on.
- The version before the change is in `docs/archive/2026-12-24-v25-before-engines/`.
- **The script of the page is a file now:** `main.js`, moved out of `index.html` byte for byte, so that the type check sees it. The proof is equal. The planted faults that were in the page are in `main.js`. `tests/page.test.mjs` follows each file that the page loads and is red when `tools/build.mjs` (the site and the APK) leaves one out. The first load has one step more: the page, then `main.js`, then its parts.
- **`lib/` again** with `ui/take.py`, at `960ff7c`: two lines of `core.js` differ, a default value and a type; both do the same as before. **The loose type check** is a part of `npm test` (`tests/types.test.mjs`, `tsconfig.check.json`; new package for development: `typescript` 7.1.2, not shipped, because the check needs it). 11 errors in the modules (2 of them in `lib/`, gone with the new copy) and 31 in `main.js`, which no check could see before. All are repaired with no change of behaviour, none is silenced. No fault of the app was among them. `tests/taken.mjs` of the toolkit takes the place of `tests/lib.test.mjs` and looks at the same things.
- **`engines/`**, new: six small modules of the toolkit at `960ff7c`, taken with `ui/take.py`, with a lock. None is changed. `tests/taken.mjs` finds one that was edited here. One commit for each; the old code goes in the same commit. `tools/build.mjs` names each file that the page loads. **`pitch`**: `hz(midi)`. `sound.js` gives it on to `saw.js` as before, so a new file beside an old one from a cache still fits.
- **`haptics`**: `buzz(pattern, gap)`. The lengths and the 30 ms stay in `main.js`. One thing nobody can feel: in the first 30 ms after the page opens, a vibration is not left out any more.
- **`wake-lock`**: `awake(on)`. **Two differences, both repairs:** the browser takes the lock away when the page is hidden, and rdr never asked again, so the screen went dark in the middle of the music; now it asks when the page comes back. And a stop before the browser has given the lock now gives it back. The lines of the lock are in the record by hand: one comes in the cases; in the runs four come and one goes. In the Android app nothing differs: it keeps the screen on by itself (`MainActivity.java`). `engines/wake-lock-native.js` comes with the copy; no page loads it and it does not ship.
- **`sound-start`**: `openSound('playback')` gives `{ ctx, wake, sleep }`. The chain of the sound stays in `sound.js`. rdr does not use `sleep`: it never let the audio sleep.
- **`clock`**: `clock(ctx, { ahead, every }, tick)` gives windows of audio time; `clock.js` makes a slice of turns of each. It fits with no change: rdr gives it the moment of `S.hold()` as its start, and an object that asks `sound.js` for the time, because the audio opens at the first touch.
- **`stage`**: the frames in `main.js`, the size of the two canvases in `screen.js`. The strip has a stage for its size alone, because both canvases are drawn in one frame. The engine leaves a canvas with the same size as it is; rdr's old code made it new each time, which also put the pen back. `size()` still does that, in one line: without it the round joins of the bloom side stay on the rings after a turn (a planted fault holds it).
- **Proof at the end.** 249 states with their pictures, 96 cases and 21 long runs: equal, but for the lock. Each engine commit was compared on its own too. All 64 mixes of old and new files, as a cache can give them for ten minutes after a deploy, load, play and draw. `dist/` and the folder of the Android build have the same 24 files of the page.
- **Cost**, processor six times slower, old beside new in turns. Two series. A fine screen: a tick 2.69 and 2.36 ms, a frame 4.59 and 4.32 ms (mean, before and now). A plain screen: 1.30 and 1.44 ms, 3.62 and 3.69 ms. The two series point in opposite ways, so no difference is shown.
- **Lines.** The app: 1,017 before, 1,032 now. With it ship 143 lines of engines.
- **A fresh agent** that had not built it tried to break it: 3,080 random steps with 423,375 lines of log, equal; tabs, calls, no vibration, no lock, no audio, Back, turns, two presses in one task. No regression that a person can notice. It found holes in the tests, closed now: six ways to load a file that the page test did not see, the scale of the strip, and the lock that comes late.
- **Edges that differ,** none in normal use. An error in one frame stopped the picture for good; now the next frame comes. A tick that fails loses its window; before, it was tried again. A canvas with no size gets 1 px and not 0.
- **First load:** 507 ms to the controls and not 397, with 150 ms of delay put on each file. After that the cache has them.
- **For Pedro's yes**, because a worker does not change the gate: in `.agent/gate.toml`, `"engines/**", "lib/**", "tsconfig.check.json"` in `force`. Without it the checks still run: a file in no list starts all of them. The type check is in `npm test`, so it needs no line of its own.
- Not in this row: rdr's own parts for the library. The map: `docs/plans/rdr-1/map.md`.
- Ruling: `size()` makes the canvas new by hand (`cv.width=cv.width`), as before, because the engine leaves an equal size alone. Cost if wrong: one line.
- Ruling: two stages on the radar, one for the size (`screen.js`) and one for the frames (`main.js`). So no old name of a file changes, and an old page in a cache still works. Cost if wrong: one export more.
- Ruling: the type check is left out in the deploy of the site, which installs no package; the check `gate` ran it before the merge. Cost if wrong: a type error on `main` that no test names.
- Ruling: this entry names no model, by the rule of the run for a public repo. Cost if wrong: one word.

## 2026-12-23 · the record brought up to date (restructure run, row CL-rdr)

Model: Claude Sonnet 5.6, a worker session of the restructure run, no agents. No change to the app. No row: the restructure run's direct instruction; Pedro, 23 Dec 2026: "make sure that updating all changelogs, portfolio steps in all projects [...] is done as well, because we changed so much everywhere". Nothing for `[Unreleased]`.

- **Done.** The two entries below that were missing; dated notes in `portfolio/notes.md`; `docs/NEXT.md` written again; in `README.md`, `AGENTS.md` and `docs/INSTALL.md`, the sentences that said each merge or push deploys and builds; in `docs/INSTALL.md` also "Nothing is saved yet", false since the bloom side keeps edited progressions.
- **Not done.** The case in `portfolio/`: the open pull request PF2 holds it.
- **Deploy.** Only ignored paths change, so the merge starts no deploy and no build.

## 2026-12-23 · a change of the release files alone starts no deploy

Model: not recorded. Pull request #13. No change to the app. Written on 23 Dec 2026 from the pull request and the run list.

- **Done.** `pages.yml` and `apk.yml`: `scripts/release/**` and `.github/workflows/release.yml` added to `paths-ignore`, written by the toolkit's `drift.py --fix`. The merge of the template update (#11) had started a deploy and a build.
- **Deploy.** The merge itself changed the two workflows, so it started both (run 47).

## 2026-12-23 · guard v0.27.0, v0.28.0, v0.28.1 and the project template

Model: not recorded. Pull requests #8, #11, #14, #15. No change of the app. Written on 23 Dec 2026 from the pull requests.

- **Done.** Made by the toolkit's scripts. The guard is at v0.28.1: v0.28.0 lets the check `gate` run on several machines, v0.28.1 stops a slow download and tries another server. The project template is at v0.27.0-22-g98390dc. The ruleset `guard-main` is active on `main` since 23 Dec (#9 was a probe of it, closed without a merge).

## 2026-12-23 · the tabs on the behaviour library, and the words by hand (restructure step G11, session 2)

Model: Claude Opus, a worker session of the restructure run. No row: the restructure run's direct instruction. For a finger nothing changes. The map: `docs/plans/2026-12-23-library.md`.

- **The tabs.** `lib/core.js` and `lib/tabs.js` of `apcanario/toolkit` at `242fa0e`, taken with its `ui/take.py`. An arrow key does what a tap does: it vibrates, takes the panel to its top and swaps the two sides. Each row of tabs is one Tab stop. Each panel has the name of its tab.
- **The library since the map** (`2584ea4`): `tabs.js` is the same. `core.js` looks only at the part round a change, not at each part in it, and it hears an `output` outside its part. rdr is touched by neither.
- **Only new words are written** (`word()` in `index.html`): the library watches the page, and an equal word then costs a layout. Also for the words that `sync()` writes at each step of a Harmony range, which the map did not name.
- **The words, by hand.** Each range has `aria-valuetext`, the word beside it; each `output` is `aria-live="off"`, or the word is told two times. Unison start, Rings over it and Saw have `aria-pressed`. Tempo and Effects do not: their words are the state.
- **Proof, the tabs.** 249 looks and 249 pictures: equal. Behaviour: 9 cases differ, in keys, Tab order and names only. Each is edited by hand in the record. Two marks `TODAY: FAULT` are gone. Four new planted faults. The planted fault "a new file that the build does not copy" uses another file now, because `lib/core.js` ships.
- **Proof, the words.** Looks and pictures equal again. Only the trees of names and the 44 lines "a screen reader is told" change. The proof now also names a word that is told two times. Four more planted faults.
- **Real time**, CPU six times slower, music on, the code of `main` beside the new code, in turns, 25 rounds each, medians of the two series:

  | | before | after |
  |---|---|---|
  | Slow drag, 120 moves in 2 s: script / style and layout | 282 / 71 ms | 297 to 302 / 70 to 72 ms |
  | The same on a Harmony range | 352 to 378 / 44 to 51 ms | 378 to 389 / 48 to 50 ms |
  | Fast drag, 20 moves in 0.3 s: longest gap between pictures (95 %) | 100 to 117 ms | 117 ms |
  | 20 taps on tabs, 60 ms apart: worked / vibrated | 20 / 15 to 16 | 20 / 16 |
  | 20 taps, 150 ms apart: worked / vibrated | 20 / 20 | 20 / 20 |
  | Sounds started late | 0 | 0, but 2 in one round |

  Late sounds are not new: in an earlier series of 7 rounds the code of `main` had 2 in one round too. Without the repair "only new words" the layout work of a slow drag is 103 ms and not 77.
- **The fresh reader.** One agent that did not write it read the change and played both apps side by side: 2,899 random steps in four layouts, silent and with music, two fingers, all keys. 0 differences, 0 errors, nothing to repair. It named one old fault, now in backlog 06.
- **Ruling:** the page now needs Chromium 85 (`??=` in the library), and it did not before — the colours need 111 already, and Android renews its WebView — cost if wrong: on a phone whose WebView is that old the page is dead and not only plain.
- **Ruling:** `ui/take.py`, no own `tools/lib.mjs` — it does all of that and has a check — cost if wrong: 15 lines.
- **Ruling:** `lib.css` is in `lib/` because `take.py` always takes it, but it does not ship: `tools/build.mjs` names the two scripts, not the folder — cost if wrong: one name.
- **Ruling:** `.agent/gate.toml` stays as it is — a change in `lib/` alone runs all of the gate already, because no list names it — cost if wrong: one glob, and Pedro's yes.
- **Ruling:** `.gitattributes` with one line, `lib/* -text` — else git on Windows changes the bytes and the lock test fails — cost if wrong: one file.

## 2026-12-23 · proof of the front end, and the map to the behaviour library (restructure step G11, session 1)

Model: Claude Opus, a worker session of the restructure run; one agent, a fresh reader that tried to break the proof. No change of the app. No row: the restructure run's direct instruction. Nothing for `[Unreleased]`: a user notices nothing.

- **The proof.** `tests/front/`, `npm run front`: 249 states on 8 screens and 96 cases of behaviour against a record of main (`22fce02`). Each computed value, box, word and picture; each canvas call; each vibration, audio call, stored value and setting. Two runs: 0 differences. 63 planted faults: all found. `front.mjs` is byte for byte from `apcanario/esc` at `475ccd8`; the rest is from there with the parts for rdr.
- **The map.** `docs/plans/2026-12-23-library.md`, from a throwaway copy with the parts in it. `tabs`: yes. `slider` and `button`: no, seven lines by hand do the same. One session is left. The missing part is `menu`, a native `select`; this move does not need it.
- **Gate.** `.agent/gate.toml` runs the proof for each change of the app, the tests, the tools or a build input. `npm test` is as it was.
- **New dev dependency:** `playwright-core` 1.63.0, the one of esc: it drives the browser of the proof. The app and the APK do not have it. The package `playwright` is not used: with it the gate also installs system packages, for minutes.
- **The fresh reader.** One round. It named 19 changes that the proof did not see, and one case that was not steady (a reload counted the drawings of the load). All are repaired; each kind is now a planted fault.
- **Faults of today, found on the way:** backlog 06. Three more go with the next session: no arrow keys on the tabs, a range that says its number, switches that do not say if they are on.
- **Ruling:** no `slider` part, though it fits — it doubles the layout work of a drag and gives only the word — cost if wrong: about 9 lines, one hour.
- **Ruling:** `test/front/` of esc is `tests/front/` here, the folder that rdr has — cost if wrong: one move.
- **Ruling:** no pictures in the repo; the record holds the hash of each, and a difference draws both again — cost if wrong: a run with `--shots`.
- **Deploy.** `tests/` and `package.json` are in no ignore list of `pages.yml` and `apk.yml`, so the merge starts both. They ship what is live now: `dist/` is equal, byte for byte. Only the build number of the APK rises by one.

## 2026-12-22 · the guard of toolkit v0.26.0

Model: Claude Opus 5.6, no agents. No change to the app. Pedro said yes to the update in the session.

- **Done.** `guard/install.py` of `apcanario/toolkit` 0aaecf9: `guard.py`, `gate.py`, `board.py`, the lock and one deny rule. `tools/tokens.mjs` is now locked too; its content is the same.
- **Board.** L4 is `waiting` with `waits_for: toolkit`, a field that the new `board.py` knows. It was in the inbox.
- **False alarm.** gitleaks took the hash of `tools/tokens.mjs` in `.agent/guard.lock` for a key. Checked: the value is the sha256 of that file. `.gitleaksignore` names that one finding, in that one commit.
- **Ruling:** one line in `.gitleaksignore`, not a rule for the whole lock file — the guard's README names this way — cost if wrong: one line. The repair belongs in the toolkit: each repo with `design/tokens.json` gets the same alarm.

## 2026-12-22 · the shared pipeline (restructure step P12)

Model: Claude Opus 5.6, a worker session of the restructure run, no agents. The pilot: the other repos take the same steps. The app looks and sounds the same. No row: the restructure run's direct instruction. No new dependency.

- **Template.** `copier copy` with `adopt=true` from `apcanario/toolkit` v0.23.0: `.copier-answers.yml`, `design/README.md`, `docs/decisions/README.md`, `marketing/product.md`. No app file. The answers say web and Android, so that a later `copier update` can bring the Android release path.
- **Guard.** `guard/install.py` of the same toolkit: `scripts/guard/`, `gate.yml`, `guard.yml`, `dependabot.yml`, `.agent/gate.py`, `.agent/guard.lock`, session hooks and deny rules in `.claude/settings.json`. It replaces `.claude/hooks/print-next.sh`. These files are changed in the toolkit, not here.
- **Gate.** `.agent/gate.toml` and `npm run gate`: a change of the app, the tests, the tools or a build input runs `npm test` (1.5 s); a docs-only change runs nothing. Each file of the repo is in one of its lists. No nightly run: rdr has no check that is too slow for the gate (`.agent/profile.toml` says so).
- **Board.** `docs/BACKLOG.md` is now made from `backlog/`, one file per row. Before: 1 row (L4), 4 lines under "Carried", nothing for Pedro. After: 5 files, the same words: L4 and three carried lines in the inbox, the fourth (the music stops with the screen off, settled as fine on 8 Dec) as dropped. `AGENTS.md`, `docs/RUN.md` and `README.md` say how to use it.
- **Ruling:** L4 is `inbox`, not `ready` — it waits for the toolkit's media kit, and `ready` would hand it to the next chat — cost if wrong: one word.
- **Ruling:** "Work on `main`" and "pushed to `main`" become a branch and a pull request — the required checks run only there, and the ruleset will refuse a direct push — cost if wrong: two lines.
- **Tokens.** `tools/tokens.mjs` is the toolkit's `tokens/check.mjs` at commit 832440b. It replaces `tests/tokens.test.mjs`, and `npm run tokens` builds with it: Node alone, no `$TOOLKIT`. `tokens.css` is the same, byte for byte. New `tests/page.test.mjs`: the page links `tokens.css`.
- **The one change of the app.** `screen.js`: when a colour is empty (the stylesheet is late or missing) it keeps the last good value, and until it has all of them it draws nothing and reads again at the next frame. With `tokens.css` missing: before, an error on Play and the drawing stopped for good; now no error, and the drawing starts when the colours come. `dist/` before and after: only `screen.js` differs. Eight states at 375 and 1280 px (32 files of computed styles, canvas pixels and screenshots): equal; with one colour one step off: different. States: `docs/archive/2026-12-22-P12-capture-states.mjs`.
- **Archived** first: `docs/archive/2026-12-22-v25-before-colour-guard/`.
- **Drift.** The toolkit's `drift/drift.py` on this branch: 0 differences. Nothing is marked as intended.
- **Ruling:** `npm test` stays the gate's command, not the three `node` commands — the toolkit's own template does the same, and `gate.py` cannot run `a && b` — cost if wrong: one line of `.agent/gate.toml`.
- **Ruling:** `tools/smoke.py`, `peak.py` and `clicks.py` do not become a nightly run — the rule here keeps them for a fault that Pedro reports — cost if wrong: one workflow file and one part in `gate.toml`.
- **Ruling:** `design/tokens.json` starts the gate, though the toolkit's example lists all of `design/` as docs — else a change of the token file alone is not checked — cost if wrong: one glob.
- **Not done.** The release path (step P10). The ruleset on `main`: a script that Pedro runs on his laptop.
- **Deploy.** The merge starts Pages and the APK build.
- **Second part, the same day:** the branch goes to toolkit v0.26.0 (`copier update`), asked by the conductor of the run.
- **Release path.** `scripts/release/` and `release.yml` from the toolkit, `[release]` in the profile, the gate part `release`, `[Unreleased]` at the top of this file. `index.html` says `release: page ready` in the console after the first drawing: the emulator check of a release waits for it. No release was opened; the dry run gives 0.2.0, versionCode 3000.
- **Deploy filter.** An update of the guard, the template or the board starts no deploy. `verify.sh` reads a workflow that changes, so `pages.yml` and `apk.yml` now pin each action by commit (the newest of the same major version), keep no token after the checkout, and `pages.yml` gives its write rights to the job `deploy` only.
- **Not updated: the guard.** `guard.py`, `gate.py`, `board.py` and one deny rule are behind v0.26.0. The deny rules are active in this session, and the toolkit asks for Pedro's yes; another session cannot give it. L4 gets `waits_for` after that (the old `board.py` does not know the field).
- **Ruling:** `code_base = 1000` — the highest run number of `apk.yml` is 40 and it rises by one with each merge — cost if wrong: one number, before the first upload to Play.

## 2026-12-22 · CSS built from the token file (restructure step G4)

Model: Claude Sonnet 5.6, a worker session of the restructure run, no agents. The app looks and behaves the same. No row: the restructure run's direct instruction. No new dependency.

- **Done.** `tokens.css` is generated from `design/tokens.json` with the toolkit's `tokens/build.mjs` (`apcanario/toolkit` b3b8bba, v0.22.0) and committed. `index.html` links it and no longer defines a custom property; it keeps `color-scheme: dark`. `screen.js` reads the six layer colours and `tx` from the stylesheet. `tools/build.mjs` copies `tokens.css`, so Pages and the APK take it. `npm run tokens` rebuilds it (needs `$TOOLKIT`, a clone with `npm ci` run in it). `tests/tokens.test.mjs`, part of `npm test`, fails when the two files differ; it needs Node alone.
- **Proved.** 18 states at 375, 1280 and 768 px (54 captures), `main` against the branch: every non-custom computed property of `html`, `body` and every element in it (pseudo-elements too), the canvas pixels and full-page PNGs. `diff -r` empty. `main` against itself: empty. A copy with `--mut` one step off: 54 of 54 dumps and PNGs differ. The check fails on a planted change in either file. After `cap sync`, `android/` holds an equal `tokens.css`. Script: `docs/archive/2026-12-22-G4-computed-style-proof.js` (`node <it> <dist> <out>`).
- **Still hard-coded** (equals no token, or is not CSS). Type sizes, spacing, sizes, weights and `radius: 0` in `index.html`: the token file has no such tokens. `%238d8d99` in the select's arrow (a data URL cannot read `var()`). `#0a0a0c` in `theme-color`, `manifest.webmanifest`, `capacitor.config.json`, `android/` colour XML and `tools/make_icon.py`. In `screen.js`: the white and `tx` / `mut` alphas and the pad font `9px "Space Mono",monospace`. `privacy.html` has its own style block and is not the app.
- **Archived** first: `docs/archive/2026-12-22-v25-before-tokens/` (the v25 code, which its 10 Dec folder does not hold).
- **Not done.** `tokens.json` is unchanged. `extract.py --check` passes with one warning: the set named `light` holds the dark theme.
- **Ruling:** semantic names stay (`bg`, `tx`, `mut`, `rule`, `c`); `--mono` stays primitive — no name needs to change — cost if wrong: a few lines of JSON.
- **Ruling:** set `light` is not renamed to `dark` — the portfolio reads this file and its reader's version is not known — cost if wrong: one rename and a rebuild.
- **Ruling:** the generated file is `tokens.css` at the root, not under `design/` — the deploy workflows ignore `design/**` — cost if wrong: move one file.
- **Ruling:** the builder is not a dependency; it runs from `$TOOLKIT` as the media kit does — the workflows run without it — cost if wrong: one `devDependencies` line.
- **Deploy.** The merge starts Pages and the APK build.

## 2026-12-22 · dead branches in jam.py (rows L1 to L3, restructure step H3)

Model: Claude Sonnet 5.6, a worker session of the restructure run, no agents. No change to the app.

- **Done.** Three `if False else` branches gone from `tools/tests/jam.py`; rows L1 to L3 out of the backlog. The file has 89 lines before and after.
  - Line 49, before: `pg.add_init_script(TAP if tap else TAP.replace(…).replace(…) if False else TAP_NOREC)`. After: `pg.add_init_script(TAP if tap else TAP_NOREC)`.
  - Line 53, before: `…; t0=pg.evaluate('__ctx.currentTime'); pg.evaluate(f"({JAM})([{SECS},{SEED}])") if False else None`. After: `…; t0=pg.evaluate('__ctx.currentTime')`.
  - Line 57, before: `pg.wait_for_timeout(10000-int(…) if False else 10000)`. After: `pg.wait_for_timeout(10000)`.
- **Proved.** `npm test` output identical before and after; `diff -r` of the two builds empty. Compiled bytecode differs only by the discarded `None` of line 53. `jam.py dist` before and after: exit 0, no page errors, 0 late notes, the same control moves (118 clean, 116 frozen), peak 0.89. Notes 1108 / 1110 clean, 1092 / 1092 frozen; clicks 218 / 238 clean, 229 / 230 frozen: these move with timing.
- **Deploy.** `tools/` is not in `paths-ignore`, so the merge starts Pages and the APK build. The app's bytes are equal.

## 2026-12-22 · lean report (restructure step H2)

Model: Claude Sonnet 5.6, the same worker session, no agents. No code changed.

- **Done.** `docs/lean-report.md` (toolkit `lean/report.py`): 18 findings, 39 of 1298 lines flagged, 5 duplicate blocks, 0 unused dependencies. `code_lines = 1363` in `.agent/profile.toml`. Backlog rows L1 to L4.
- **False positives.** The unused exports `SCALES`, `nearest` and `progress`: the reason is in the report.
- **Ruling:** rows L1 to L4 are added by this chat — the restructure run asked, and the rule "a chat never adds rows" was replaced on 22 Dec — cost if wrong: delete four lines.

## 2026-12-22 · the token file (restructure step G)

Model: Claude Sonnet 5.6, the same worker session, no agents. No change to the app. No row: the restructure run's direct instruction.

- **Done.** `design/tokens.json` and `design/tokens-report.md`, from the `<style>` block of `index.html` with the toolkit's `tokens/extract.py`. `--check` passes. Seven text pairs on the ground; all over 4.5:1 (lowest `mut` 6.03). `design/**` added to `paths-ignore` in `pages.yml` and `apk.yml`.
- **Not changed.** No CSS, JS or HTML. Nothing reads the file yet.
- **Ruling:** `bg`, `tx`, `mut`, `rule`, `c` are semantic with their CSS names unchanged — the CSS already says their role — cost if wrong: a few lines of JSON.
- **Ruling:** `design/**` is not an input of the build or the site, so it starts no deploy — cost if wrong: one line per workflow.

## 2026-12-22 · screenshots from the shared media kit (restructure step F6)

Model: Claude Sonnet 5.6, a worker session of the restructure run, no agents. No change to the app. No row: the restructure run's direct instruction.

- **Done.** `media.toml`, `media.lock` (34 files), `tools/media/` (build, harness, names); `npm run media:build` and `npm run media:shots`. `tools/make_store.py` is gone.
- **Proved.** Kit shots and `make_store.py` on the same app: 4 files, 0 with other pixels. Two kit runs: 0 with other pixels. The harness's virtual clock makes this possible; the old script's shots moved from run to run.
- **Not changed.** The committed images. The four store shots show an older version (no Pad button); retaking them changes what ships, so they stay. Side by side: `docs/archive/2026-12-22-F6-store-shots-compare.png`.
- **Kept.** `tools/make_icon.py`: it draws the icons and the feature graphic from code, and the kit cannot (`icons.py` only runs a script and then `@capacitor/assets`, which gives other pixels). Run again on a copy: 24 images, 0 with other pixels.
- **Ruling:** the shots keep the names `<screen>.png`, renamed after the kit — README and the store listing use them — cost if wrong: one small script.

## 2026-12-22 · the shared process (restructure D2)

Model: Claude Sonnet 5.6, the same worker session, no agents. No change to the app. No row: the restructure run's direct instruction.

- **Asked.** Pedro, when asked whether the vault's process replaces rdr's "No outside process" and "No proposals": "Yes, replace and add D2".
- **Done.** `AGENTS.md`: the router, word for word from the vault at 9b9aec7, then the rules from `CLAUDE.md`. `CLAUDE.md` is `@AGENTS.md`. New: `.agent/` (profile, skills lock, lock check), a `SessionStart` hook that prints `docs/NEXT.md`, and `docs/NEXT.md`. `docs/RUN.md` points to the shared process.
- **Replaced, kept as a record.** The two rules, at the end of `AGENTS.md`, and the same two points in `docs/RUN.md`. No other rule changed.
- **Not added.** A CI job for the lock check: a change under `.github/` deploys. Skills: none.
- **Ruling:** `docs/RUN.md` keeps all seven steps — a session on this repo alone cannot read the stage files — cost if wrong: a few lines said twice.
- **Ruling:** `full_minutes = 0` in the profile — the field needs a number and there is no full run — cost if wrong: one number.

## 2026-12-22 · deploy filter (restructure B6)

Model: Claude Sonnet 5.6, a worker session of the restructure run, no agents. No change to the app. No row: the restructure run's direct instruction.

- **Done.** `pages.yml` and `apk.yml`: `paths-ignore` for `docs/**`, `portfolio/**`, `.agent/**`, `.agents/**`, `.claude/**` and `**/*.md`, from `apcanario/toolkit` `workflows/paths-ignore.md` at cbe3240. `workflow_dispatch` kept. No ignored path is an input of the build or the site.
- **Not done.** Step D2, the standard set: its list and rulings are in `apcanario/personal-assistant-vault`, and this session was refused access to it.
- **Not verified.** That a docs-only push starts no run; only a push to `main` after the merge can show it.

## 2026-12-20 · privacy page for Google Play

Model: Claude Opus 5.5, a chat in the Learning Project, no agents. No change to the app. No row: Pedro's direct instruction.

- **Done.** `privacy.html`, served by Pages at https://apcanario.github.io/rdr/privacy.html; `pages.yml` copies it into `dist/` after the build, so it never reaches the APK. It states what the app keeps: the saved progressions (`rdr.mine`), on the phone only.
- **Decided.** Contact: pedro.canario.92@gmail.com (Pedro's secondary address, his choice).

## 2026-12-20 · signed Play bundle in CI

Model: Claude Opus 5.5, a chat in the Learning Project, no agents. No change to the app. No row: Pedro's direct instruction (set up Google Play and upload the apps).

- **Done.** `android/app/build.gradle`: a `release` signing config from the environment (RDR_KEYSTORE_PATH, RDR_KEYSTORE_PASSWORD, RDR_KEY_ALIAS, RDR_KEY_PASSWORD), used only when the path is set. `.github/workflows/apk.yml`: with the four secrets RDR_KEYSTORE_B64, RDR_KEYSTORE_PASSWORD, RDR_KEY_ALIAS, RDR_KEY_PASSWORD it also builds `bundleRelease`, checks the signature with jarsigner and keeps the artifact `rdr-release-aab`. Recipe from `apcanario/4rk4d3`.
- **Decided.** One upload key (`pedro-upload`) for rlx, esc and rdr, made by Pedro on his computer; the secrets were set by his script. versionCode stays the run number.
- **Not verified.** The first CI run of the new step.

## 2026-12-20 · who rdr is for

Model: Claude Fable 5.2, a chat in the Learning Project, no agents. No change to the app. No row: Pedro's direct instruction.

- **Asked by Pedro.** "No, every app is 'made by one user, for everybody to use'", "Everything I'm making is supposed to be released for free", then "Correct all of them", after a chat on esc described that app as made for him first.
- **Done.** `CLAUDE.md`, first paragraph: "for Pedro's phone ... One user, one phone, headphones." now says the app is for the phone, made by one user for everybody to use, released free, best on headphones.
- **Not changed.** `portfolio/` and `docs/HISTORY.md` say "on my phone" and "his phone": those lines report where he listened and tested, not who the app is for. The rule "Only Pedro's ears" judge the sound stays.

## 2026-12-11 · the portfolio case study, new shape

Model: Claude Fable 5.2. No change to the app.

- **Asked by Pedro:** rewrite the portfolio folder of every project to the portfolio's new shape and tone ("Let's do the rest of the projects"); for rdr, the rewrite only.
- **Done.** `portfolio/` rewritten: `why` and `[outcome].use` are Pedro's words of that day, cleaned of voice-to-text noise and approved by him (as received in `portfolio/notes.md`); four calls, three changes of course, result, learned; `case.md` 115 words, six shots (no new capture); the loop's names and caption without "row".
- **Decided.** No `next` field: the backlog is empty. `[shows]` and `[method]` kept as they were.
- **Rejected.** Keeping the twelve decisions with verdicts, "Where it went wrong", the timeline and the five other diagrams: the new shape has no place for them; they are in `docs/archive/2026-12-11-portfolio-before-t3g/`. Report: `docs/archive/2026-12-11-t3g-portfolio-rewrite.md`.
- **Checked.** The portfolio's `tools/check.py` on the folder: no error, no warning. `npm test` passed.

## 2026-12-10 · the portfolio case study, bloom side

Model: Claude Opus 5.5. No change to the app.

- **Asked by Pedro:** update the portfolio documentation for the bloom side, then the case study on the portfolio site.
- **Done.** `portfolio/` refreshed: `case.md` (three views on one screen, a Bloom side card, Orchestration with the six-agent run, the sound and the open saw click), `case.toml` (summary, role, state, engine lines 357 in four files, timeline, orchestration, a measurement check, outcome, three new decisions; "the player as one script" now records the R1 split), `diagrams/ia.json` with the Pad and Bloom views and the editor, `diagrams/loop.json` caption, new `diagrams/bloom-run.json`, shots `bloom.jpg` and `m-bloom-edit.jpg` cut from the B6 archive and the mockups, two lines in `portfolio/notes.md`.
- **Decided.** The portfolio's case prompt asks for a run-rule line in this repo's process file; not added, since rdr takes no process from outside the repo. `why` stays pending: it is Pedro's passage.
- **Checked.** The portfolio's `tools/check.py` on the folder: no error, one warning (why pending).

## 2026-12-10 · B6 · close and ship

Model: Claude Opus 5.5 (agent). On branch `bloom-side`, then merged into `main`.

- **Done.** `README.md` says the app has two sides; its Status and Where it is going are brought up to date. `docs/SPEC.md`: section 1 says what the app now is; new section 6, the bloom engine and its formulas; the bloom side, Saw and the bloom canvas under the player and the screen (the old sections 6 to 8 are now 7 to 9). v24's `clock.js`, `screen.js` and `sound.js`, as on `main`, added to `docs/archive/2026-12-10-v24-sound-engine/` (B2 had archived the four files RUN.md names and the screenshot; without these three the version did not run). `docs/archive/2026-12-10-v25-bloom-side/`: `phone.jpg`, the bloom side playing on a 412 × 915 phone 40 s after Play, and the look shots below with the script that took them. `bloom-side` merged into `main`; one push to `main`.
- **Decided.** The v24 archive is completed by adding files, not by changing the ones there. The bloom side's archive holds screenshots only; its code is what `main` now has.
- **Checked.** `npm test`. `tools/smoke.py dist`: 12 pitches and no error in the four wake-lock cases, the touch pad as before. One look, playing, on a phone (412 × 915) and a tablet on its side (1280 × 800), radar and bloom side: no error, the layouts as expected.
- **Not checked.** How it sounds. The phone itself. The APK build and the Pages deploy were started, not waited for.

## 2026-12-10 · B5 · saw

Model: Claude Opus 5.5 (agent). On branch `bloom-side`.

- **Done.** `saw.js`, a separate module, and a Saw switch in the Bloom tab's Start row (as in mockup 2), off by default and after Reset. On: eight sawtooth oscillators, one per pad voice, detuned ±7 cents in pairs, with the tape wobble, through one shared low-pass (1400 Hz, Q 0.7), into the pad's level gain, so Pad level, Play and Stop apply to them. The triangles fade out as the saws fade in (time constant 0.12 s, about half a second), and back. Off: the saws fade out, then after 0.65 s are stopped, disconnected and unplugged; flipped back on inside that wait, they fade back in. Off from the start, no saw node exists. The hook in `sound.js`: `plug(h)`, one `if(saw)` line in `move` and in `hold`, one in `init` for a switch turned on before the first Play, and the triangles' gains kept in a list. The saws follow whichever side is playing. `tools/build.mjs` copies `saw.js`. README updated.
- **Decided.** The hook hands `saw.js` the audio context, the pad's level gain (the node to connect to), the triangles' gains (to fade them) and the wobble (spec: it bends every pitched voice). Level 0.07 per voice; nothing was lowered.
- **Measured** (`docs/archive/2026-12-10-b5-saw-measurements/`). Audio thread at the defaults, median: radar 12.1 off, 12.9 on (+0.8); bloom 12.2 off, 13.5 on (+1.3). Output peak: highest 0.74, no sample over 0.9. Clicks while the switch was flipped ten times: 0 in 7 of 9 runs, 1 in 2 (largest jump 0.37, 0.5 s after the last off flip, cause not settled: the switch or a sandbox dropout).
- **Not checked.** How it sounds. The phone. Checked: `npm test`; the built page plays on the radar side and the bloom side in headless Chrome, Saw off, on, on before Play, without an error.

## 2026-12-10 · B4 · bloom side: colour

Model: Claude Opus 5.5 (agent). On branch `bloom-side`.

- **Done.** Rings over it: a switch in the Bloom tab's Start row (as in mockup 2). With it on, the melody rings play on the bloom side and read the stage's pitch classes. `bloom.js` `poolAt(b, T, ring, rings)`: ring i of N reads the old stage until the change (glide × (1 + stagger)) is i/N through, so low rings switch first, as `harmony.js` does on the radar; with no ring given it is still halfway, for the colour clouds. A hand change on the bloom side switches the rings low to high as on the radar. The Melody tab is unchanged. The bloom canvas forgets ring hits (they are heard there, not drawn). Fine: a slider under the editor buttons, -50 to +50 cents, for the selected voice in the selected stage. It is always shown and greyed out until a voice is selected, so the panel keeps its height. Test added: rings switch low to high on every change of every progression. README updated.
- **Decided.** Cents belong to one voice in one stage, written into the stage's pitch (61.75 is D4 at -25), so a third can be pure in one chord and not in the next, and Mine keeps them with no new field. A pitch is its nearest half step plus the cents; 62.5 counts as D4 at +50. − ½ and + ½ keep the cents. Fine edits glide while it plays and make a Mine copy of a built-in progression, like any edit. Rings over it is off by default and off after Reset; switching it is not a glide. The rings read whole pitch classes, so cents do not move the melody.
- **Not checked.** How any of it sounds. The phone itself. Checked: `npm test`; the built page in headless Chrome plays on the radar side and on the bloom side, with the rings silent, then playing with Rings over it; a voice selected, Fine moved, a half step after it, the panel height unchanged, without an error.

## 2026-12-10 · B3 · bloom side: make

Model: Claude Opus 5.5 (agent). On branch `bloom-side`.

- **Done.** The editor, as in mockup 3. A tap on the bloom canvas selects the stage under the finger (a 4% orange tint wherever that stage comes round); a tap within 14 px of a line also selects that voice (its line drawn thicker, a square outline round its mark on the playhead). The Bloom tab has a heading (Stage 3 of 6 · Voice 6) and one row of buttons under the progression: − ½, + ½, Copy, Add, Del. Every edit is a hand change, so while it plays the voices glide to it. Edited progressions are "Mine": kept in `localStorage` (`rdr.mine`) inside try/catch, listed under a Mine group in the progression select; if storage fails they live until the app closes. The six built-in ones are never changed: the first edit of one makes a copy, and the copy plays. At most 12 stages. `bloomHit` and the shared geometry in `screen.js`; `bProgOf` and `C.mine`, `C.sel` in `clock.js`. README updated.
- **Decided.** With no voice selected, − ½ and + ½ move the whole stage. Copy puts a duplicate right after the selected stage and selects it; Add puts a copy of stage 1 at the end and selects it; Del removes the selected stage, never the last one. Pitches stay within MIDI 21 to 108. A copy keeps the built-in name, numbered if that name is already in Mine. Mine entries cannot be removed or renamed; the row did not ask. Before turn 0 a tap selects the last stage, since the stages loop and the start is not a stage. Reset and a new progression clear the selection; Reset keeps Mine.
- **Not checked.** How any of it sounds. The phone itself. Checked: `npm test`; the built page in headless Chrome plays on the radar side and on the bloom side, a tap, steps, copy, add, delete and a reload with Mine, and with `localStorage` throwing, without an error.

## 2026-12-10 · B2 · bloom side: play

Model: Claude Opus 5.5 (agent). On branch `bloom-side`.

- **Done.** The view button cycles Radar, Pad, Bloom and names the view that comes next. On the bloom side `clock.js` gives the pad voices and the bass the pitches from `bloom.js` in place of `harmony.js`; the rings fire no notes. A flip into or out of the bloom side is a hand change: the voices glide from where they are over the new side's Glide (at least a quarter of a lap). The canvas draws time left to right (six stages across, the playhead in the middle), pitch bottom to top, one line per voice in the layer colours, the past bright and the future dim, dotted stage rules with a mark at the foot, a glowing square per voice on the playhead, and the radar's lattice and colour clouds (the stage's pitch classes, cross-fading through the change). No note names, letters or numbers. On the bloom side the Harmony tab is named Bloom and shows its own card: progression select, Stage length, Glide, Stagger, Order select, Unison start. The panel keeps its height. `tools/build.mjs` copies `bloom.js`. v24 archived as `docs/archive/2026-12-10-v24-sound-engine/` (the screenshot is the mockups' real v24 shot). README says what the bloom side does.
- **Decided.** The bloom settings live in the same settings object (`bProg`, `stageLaps`, `bGlide`, `stagger`, `bOrder`, `unison`); the bass pitch stays the engine's C2 default, since `bass` there is the bass level. Changing the progression, order, unison or stage length by hand glides like a flip. The lines are drawn from the pad's own pitches, so right after a flip the past shows the voices held where the flip began. The pitch range of the canvas is the progression's, widened to take in where a flip began. The voice strip on the bloom side marks the stage's notes.
- **Not checked.** How any of it sounds. The phone itself.

## 2026-12-10 · B1 · bloom side: engine

Model: Claude Opus 5.5 (agent). On branch `bloom-side`; the page does not use it yet.

- **Done.** `bloom.js`, a pure module: stages of 8 pitches (fractions allowed), stage length and glide in laps for the whole progression, the smoothstep curve per voice with `off_k = stagger * glide * rank_k / 7`, six orders (together, low to high, high to low, largest leap first, largest leap last, seeded random), a unison or cluster start, the bass on the stage's lowest pitch class near `bass`, the rings' pool switching when the change is halfway. Six progressions as data: line cliché, modal bloom, top-note pedal, planing, ii-V-I, cluster. Tests in `tests/engines.test.mjs`.
- **Decided.** The glide is shortened to `stageLaps / (1 + stagger)` when needed, so every change ends inside its stage. The bass follows voice 0's offset. "Fewest voices" is tested as: voice 0 reaches the new lowest pitch class, any other voice stays if its pitch class is in the new stage, and the movers must bring every missing pitch class; every change, the loop back to stage 1 included, meets it exactly. Planing is the exception: every voice moves by the same interval, so the test checks that instead. The line cliché runs its line in the bass (A G# G F# F E). The cluster is the start (8 pitches within a quarter tone around D4), not a stage, so with unison off it starts on D major. A progression may be passed as an object in place of an index, for the editor.
- **Not checked.** How any of it sounds.

## 2026-12-10 · bloom side: approved, mockups, build prompt

Model: Claude Fable 5.2. No change to the app. On branch `bloom-side`, so no APK is built for it.

- **Decided by Pedro.** The bloom side is approved. One APK at the end, not one per step. He wants to try the Bloom sound: last, as a module he can switch on and off, that does not interfere with the current sound engine.
- **Asked by Pedro:** a prompt for an Opus chat that runs Opus agents in sequence through every step in one session, and screenshots of both sides before he commits the tokens.
- **Done.** `docs/archive/2026-12-10-bloom-side-mockups/`: the radar today (a real screenshot of v24), the bloom side playing and the bloom side in edit (drawn on the real page; mockups, not a build). `docs/archive/2026-12-10-bloom-side-build-prompt.md`: six rows, one agent each, all work on `bloom-side`, one push to `main` at the end. Rows B1 to B6 added to the backlog at his request.

## 2026-12-10 · proposal: a bloom side

Model: Claude Fable 5.2. No change to the app.

- **Asked by Pedro:** study bpmcalc Bloom and Chord Glide, then a quick proposal and a plan for a flip side to the radar, with the same UI language and ideally the same sound engine. He approves before anything is built.
- **Done.** `docs/archive/2026-12-10-bloom-side-proposal.md`: staged chords he writes, one new pure module, the pad voices as they are, three steps. Chord Glide's page refused the fetch a third time.
- **Pushed** the v24 commit to `main` on his word.

## 2026-12-10 · sound engine: drive click, one reverb, one note filter (v24)

Model: Claude Fable 5.2.

- **Asked by Pedro:** "I want to fix the sound engine, to avoid crackles and pops." Row added and closed in this commit at his request; a chat did not propose it. He also asked to keep the Bloom and Chord Glide study, as a secondary thread.
- **Measured first.** `docs/archive/2026-12-10-sound-engine-measurements/`. Two findings. One: moving Drive off zero made a jump of 1.03 in the output, a full-scale pop, because `apply()` swapped the shaper's curve (and its 2x path) while it played; 58 clicks in 3 s of small moves. Two: the two reverbs were most of the audio thread's work: the main one about 10 points of 17.5 at the defaults, the drum's own another 9 as soon as the drum sounded, even with "own effects" off.
- **Also found.** The jam test's 82 "clicks outside control moves" are the thump's own Punch click and its echoes, not faults. No other control clicks on the desktop.
- **Done, `sound.js` only.** (1) Drive is one fixed tanh curve that is never swapped; the slider moves the gain into it, the gain out of it, and a dry path that plays at zero. Same formula as before at every setting: tanh(kx)/tanh(k), k = 1 + 40 x drive, then 1/(1 + 5 x drive). Same for the drum's drive. (2) One reverb, not two. The level now sits before the reverb, and the drum's own reverb is a second send into it. A reverb is linear, so the sound is the same; only a level change made while a tail rings now leaves that tail alone. (3) Melody notes pass one shared 2200 Hz filter in place of one filter each.
- **Measured after.** Drive moves: 0 clicks (was 58 and 36). Audio thread: defaults 17.4 to 15.3, drum 0.6 25.0 to 15.6, everything at once 35.9 to 25.6, heavy notes 26.6 to 25.0. `npm test` passes; smoke and a 45 s jam: no errors.
- **Not changed.** The reverb's sound. Its 4 s tail is still more than half of the cost at the defaults (a 2 s tail measured 11.5 against 17.5). Shortening it changes the sound, so it is Pedro's call.
- **Not checked.** Whether the crackle on the phone is gone. This is the fourth fix made without hearing the phone. The first finding is a proven pop; the second lowers a cost that is only the lead suspect.
- **Study filed.** `docs/archive/2026-12-10-bloom-chord-glide-study.md`: how bpmcalc Bloom works, what little could be read of Chord Glide (its page refused the fetch), and five differences from `harmony.js`. Research only.
- **Archived.** v23, with a screenshot.

## 2026-12-08 · haptics (v23)

Model: Claude Sonnet 5.5.

- **Asked by Pedro,** after the play test: haptics for Play/Pause, the pad, the radar's interactions and the principal functions. Row added and closed in this commit at his request; a chat did not propose it.
- **Done.** `navigator.vibrate` in `index.html`, no dependency: one `buzz(ms)` helper, one tap at a time and at least 30 ms apart. Play 25 ms, Stop 15, Dice 25, Reset 40, tabs 10, radar and pad switch 15, radar trigger bar 12 on and 8 off, pad finger landing 15, a new scale note under a finger 10, a chord note 18. Nothing on sliders, nothing on note hits, nothing in `sound.js` or the engines.
- **Decided.** The Capacitor haptics plugin (light, medium, heavy impacts) was left out: it is a dependency and needs a sync. If `vibrate`'s one-strength buzz feels too crude on the phone, that is the next step, and Pedro's to call.
- **Checked.** `npm test`; headless Chrome with `navigator.vibrate` stubbed: play, view switch, a finger drawn up the pad, view back, dice, reset, stop gave the expected taps and no errors. Not checked: how it feels on the phone, whether Android's WebView honours taps of 8 to 12 ms, and whether it changes the crackle (the play-test script on the phone should be run with and without it).
- **Archived.** v22, with a screenshot.

## 2026-12-08 · the play test, run

Model: Claude Sonnet 5.5 main chat (thin); one Sonnet 5.5 agent per test. No change to the app.

- **Asked by Pedro:** run `docs/TEST.md` as written.
- **Done.** T1 to T5 and the summary, all under `docs/tests/` (scripts in `tools/tests/`). The summary agent could not write its file (subagents may not write report files); the main chat wrote `summary.md` from the agent's returned text.
- **Found, desktop headless Chrome.** Audio thread 9.1% of a core stopped, 12.8% at defaults, 31.8% with everything on; drum 0.6 is the largest single cost. No late notes in 120 s of jam (0 of 1,454 clean, 0 of 1,436 frozen). No sample above 0.9 (peak 0.892). Moving Drive clicks (16 in a sweep, jump 0.283; `apply()` swaps the shaper curve); hSpan and loop one click each. 82 clicks outside control moves in the clean jam, 71 frozen, cause per move not found.
- **Not found.** The cause of the crackle on the phone. Nothing here can hear the phone or time its audio thread; cost stays the lead suspect, unconfirmed. `tools/tests/` T5 left the 8-step listening script in `docs/tests/phone.md` for Pedro. `AudioContext.playbackStats` exists in headless Chromium 158; not added to the app.
- **Rejected.** Fixing anything or adding rows: no row asks for it.
- **Row TEST closed.**

## 2026-12-08 · the play test, planned

Model: Claude Fable 5.2. No change to the app.

- **Asked by Pedro,** v22 still crackling as things stack: a plan for a full suite of tests in a Sonnet chat with Sonnet agents, a thin main chat, low token use, and nothing lost if a chat drops. "I want to mess around with it and change effects... loads are going to go up and down, and the app should be able to handle it."
- **Done.** `docs/TEST.md`: five tests and a summary, one agent each, every result pushed as its own file under `docs/tests/` the moment it exists. Tests only: no fixes, no proposals. Row TEST is in the queue.
- **A first reading, while checking the method works.** Desktop headless Chrome, v22: the audio thread takes 16% of one core at the defaults and 32% with every effect up and many notes. That makes cost the lead suspect on a phone.

## 2026-12-08 · crackle when effects are stacked (v22)

Model: Claude Fable 5.2.

- **Reported by Pedro,** after testing v21: "as you start stacking effects and more things, the sound starts to crackle and pop."
- **Measured once.** With every effect at full, 3% of samples reach the bend of the ceiling, peak 0.88; with effects at 60%, none. So it is not level. That leaves the phone's audio thread running out of time, which cannot be measured off the phone.
- **Done.** Less work per sample, same sound intended: the phaser's four filters, the tone sweep and the wobble on every oscillator are now worked out once per audio block instead of once per sample (v21 had added the last two at the costly rate), and the output ceiling no longer oversamples.
- **Checked.** `npm test`, and the page loads and plays with every effect up, no errors. Not checked: the phone.
- **Archived.** v21.

## 2026-12-08 · the history, part four

Model: Claude Fable 5.2. No change to the app.

- **Asked by Pedro.** Changelog and history updated, "especially for this lean process adoption and test, because that'll be important for the portfolio".
- **Done.** `docs/HISTORY.md` gains Part four: the crackle on earphones, the backlog cut from 15 rows to none, the process he did not ask for, the lean process as now written, its first test, where the AI was wrong, what is unconfirmed, the numbers. One line in `portfolio/notes.md` pointing at it.

## 2026-12-08 · R1 and R3 · the split and two effects (v20, v21); a leaner run guide

Model: Claude Fable 5.2.

- **Asked by Pedro.** "Do it now", of the two rows left. Then: no lengthy smoke tests, no proposals, no rewriting and endless fixing; rdr is built independently of his other projects' processes.
- **R1 (v20).** The player is three modules, `clock.js`, `sound.js`, `screen.js`, with `index.html` wiring them to the controls. No change in behaviour intended.
- **R3 (v21).** Two FX sliders, both off by default: Tone sweep and Tape wobble.
- **Run guide.** `docs/RUN.md` and `CLAUDE.md` now ask for `npm test` and one look that the page loads and plays. The smoke, peak and click scripts stay in `tools/` for reported faults only.
- **Checked.** `npm test`; the page loads and plays with both new sliders at zero and at full, no errors. R1 also passed smoke and peak once before the guide changed. Not heard by anyone.
- **Archived.** v19 and v20 under `docs/archive/`.

## 2026-12-08 · rules: no proposals, no outside process

Model: Claude Fable 5.2. No change to the app.

- **Asked by Pedro.** "Do it now and stop proposing things. That's for other projects, not this one." Then, on seeing the checks and archiving run for R1: "I did not tell you to adopt this process. This product is supposed to stay lean... make a rule to not adopt any process from outside the repo."
- **Done.** Two rules in `CLAUDE.md`: no proposals, and no process from outside this repo. `docs/RUN.md` no longer tells a chat to add proposals or to end with the next row's prompt. R1 and R3 are in the queue on his word.

## 2026-12-08 · backlog: cut to two rows

Model: Claude Fable 5.2. No change to the app.

- **Asked by Pedro.** Given the list of what each remaining row delivers: "I didn't ask for r4 throught to r11 and p2. Delete."
- **Done.** Deleted R4 (save and recall), R5 (per-bar transpose control), R6 (sounds pass against the friend's app), R7 (asymmetric range), R8 (tab labels as icons), R10 (Play Store release), R11 (echo timed to the free drum) and P2 (share the friend's app). Vetoed, not done.
- **Left.** R1 (split the player) and R3 (tape wobble and Tone auto-sweep), proposed. Nothing waits on Pedro.
- **Still in the repo.** The store kit under `store/` and the per-bar transpose in `engine.js` are untouched; only the rows are gone.

## 2026-12-08 · backlog: the five checks deleted

Model: Claude Fable 5.2. No change to the app.

- **Asked by Pedro.** On hearing the backlog held 15 open rows: "How did we go from lean architecture to a 16 row backlog?" Then: "Delete the five listening holds".
- **Done.** Deleted from "For Pedro": P1 (listen to v12), P3 (look at the icon), P4 (hold v15 on the Y700), P5 (play the touch pad), P6 (listen to v19 for the crackle). None was done; they are dropped, not closed. What they asked is still unconfirmed by his ears and hands.
- **Kept.** P2 (share the friend's app): it is not a check, and R6 waits on it. Veto it too if wrong.
- **Why the list grew.** `docs/RUN.md` step 6 tells every chat to add proposals, and nothing leaves without a veto. The rule is unchanged; changing it was offered, not asked for.

## 2026-12-08 · R18 · crackles on note hits (v19)

Model: Claude Fable 5.2. Player only; the engines are untouched.

- **Reported by Pedro.** "I still hear crackles and pops when certain notes hit, even on my anker liberty 5 pro earphones." So it is not the phone speaker, which was R12's suspect.
- **Measured first.** A new tool, `tools/clicks.py`, records what reaches the output, flags sample jumps that stand out from the audio around them, and logs how far ahead of the audio clock each note is scheduled. On a desktop, v18 at the defaults: no clicks in 24 s, peak 0.69. So the signal itself is clean; whatever crackles happens on the phone.
- **Found: notes scheduled late.** The player looked 0.12 s ahead from a 25 ms timer on the same thread that draws the radar. With the page frozen 200 ms at a time (what a busy phone does), 6 of 48 notes were scheduled in the past, the worst by 34 ms; at 400 ms, 16 of 48, the worst by 229 ms. A note scheduled in the past has already passed its 40 ms attack, so it starts at or near full level: a tick on that note only. Even on an idle desktop, with the drum on, some hits had 6 to 18 ms to spare. v18 added six large gradients a frame, and its frame rate on the phone was never checked.
- **Found: the ceiling could be beaten.** One run in four of the heaviest peak case (drum 100%, full punch, duck and bass at 100%) read 1.03, two samples over 1.0. The soft ceiling stopped at 0.98 and its 2x oversampling can overshoot the curve.
- **Not found.** Clicks from the duck (none with Punch at 0), or from note ends. The ceiling is only touched at the defaults once a lap, when three rings hit together, and then barely.
- **Done.** The scheduler looks 0.3 s ahead instead of 0.12, and no note or thump is ever given a time in the past (at least 5 ms ahead), so a late one keeps its attack. The audio context asks for the `playback` buffer instead of the smallest one: steadier output on a phone, the usual cure for dropouts. The ceiling stops at 0.9 instead of 0.98.
- **Costs.** A change to the melody, the chord or the view is heard up to 0.3 s later (was 0.12); notes already scheduled still sound for 0.3 s after Stop. The touch pad answers a little later because of the larger buffer; how much is the phone's choice and was not measured. If the pad feels slow, the buffer is one word in `initAudio`. The very top of the loudness range is slightly lower.
- **Measured after.** Frozen 200 ms: no note late, least lead 178 ms. Frozen 400 ms: none late (6 pushed to the 5 ms floor). Peaks 0.65 at the defaults, 0.85 to 0.87 with the drum at 100%, heaviest case 0.81 to 0.85 over six runs, nothing over 1.0. `npm test` passes; smoke: STOP, 12 pitches, no errors in all four cases, pad case unchanged.
- **Not checked.** Whether the crackle is gone. Late notes are proven possible, not proven to be what Pedro hears; dropouts from a small buffer cannot be reproduced off the phone. Nothing on screen changed, so the page was not looked at again.
- **Rejected.** Lowering levels or touching the voices: the signal measured clean, and the sounds are settled. Lightening the radar drawing: unmeasured on the phone, and with 0.3 s of lead it no longer reaches the sound.
- **Archived.** v18 as `docs/archive/2026-12-08-v18-radar-look/`, with its screenshot.

## 2026-12-08 · R17 · the radar look (v18)

Model: Claude Opus 5.5. Player only (the drawing); engines and sound untouched.

- **Asked by Pedro.** Make the radar something people keep looking at; the trail he asked for at the restyle had come out as a pulsing ring. Visual only, calm, no letters or numbers, drawn from the music's own settings with no controls: "the way that we are visualizing the sound, not a visualizer of the sound".
- **How.** A silent test page first (`docs/archive/2026-12-08-radar-look-bench/`), the cheapest way to iterate on looks without the audio. Four rounds on it, then built into the app.
- **The chat, 09:52 to 10:13.** Videos vs a test page: test page (no render or encode, tweakable, ports back). Note names and labels proposed, rejected. Contour field and user-stepped layers proposed, rejected: not a visualizer, no controls. Bench round 1 (09:56): kept glide warp and tail, tail to swell and thin with the note, ripples cut, asked for a black-based background gradient. Round 2 (09:59): the gradient must follow the chord progression over the whole square, not the notes; asked for a muted Tron-ish grid. Round 3 (10:02): squares and sweep wedge too bright. Round 4 (10:04): "Yep, this is it." Built at 10:05; the first push was blocked by the session's permissions and went through once Pedro accepted it.
- **History.** `docs/HISTORY.md` gains Part three: the radar look.
- **Done.** Every dot drags a comet tail that swells on a hit and thins back over the note's length. Ring outlines breathe with their notes and warp while the chord glides, alternating direction per change. The chord colours the whole tile as a faint nebula (one cloud per chord tone, pitch class mod 6 picks the colour), cross-fading over the glide. A muted scope grid: lattice, dashed range rings, bearing spokes, a sweep with a faint wedge. Trigger squares translucent instead of white. The echo ring is gone. Works in all three layouts; the pad view is unchanged.
- **Rejected.** Note names and interval labels ("Nobody cares about that"). A per-pixel contour field (a visualizer, and heavy). Ripples spreading from each hit ("too much confusion"). A background glow that followed the notes (he wanted it to follow the chords).
- **Left out, to be vetoed if wrong.** The long-exposure memory trace and the wide centre thump ripple from the bench; he passed over both. The existing small thump ripple stays.
- **Checked.** `npm test` passes; smoke: STOP, 12 pitches, no errors in all four cases, pad case unchanged. Looked at phone (412 x 915) and tablet on its side. Not checked: frame rate on the phone and the Y700 (six large gradients a frame).
- **Archived.** v17 as `docs/archive/2026-12-08-v17-pad-rings-stop/`, with its screenshot.

## 2026-12-08 · the history, part two

Model: Claude Fable 5.2. No change to the app.

- **Asked by Pedro.** "Tell what's left as a story, go through the chat and push."
- **Done.** `docs/HISTORY.md` gains Part two: after the repo, covering 01:53 to 03:25 and v12 to v17. Timeline by the minute, the crackle and the measurement, the deleted melody, the bass, six mockups in six minutes, three layouts, the merge with the portfolio chat, the touch pad, "automated or vibey", where the AI was wrong, what is still unconfirmed, and the numbers. Pedro's words are quoted as he wrote them, spelling included.
- **Screenshots added** for v13 and v14, the two versions that had none.
- **Not done.** `portfolio/case.toml` and `case.md` still tell the story up to the first push. Their structure is checked by the portfolio repo's own tests, which this chat cannot run; `portfolio/notes.md` points the next rewrite at Part two.

## 2026-12-08 · R16 · on the pad, the rings stop (v17)

Model: Claude Fable 5.2. Player only.

- **Pedro, on v16:** "When i switch to pad, the idea is that the ring notes stop. Only the chord pads stay. So it's either automated or vibey." I had built the opposite (rings playing underneath) on my own suggestion, which he had agreed to before hearing it.
- **Done.** While the pad is showing, the rings fire no notes. The chords and the bass carry on, and so do the drum and the noise if they are up. Switching back to the radar brings the rings in again from wherever the loop is. The lines no longer light for ring notes, since there are none.
- **Kept, to be vetoed if wrong.** The drum keeps playing on the pad. He named only the ring notes and the chord pads; the drum is off unless he raised it.
- **Checked.** Smoke: 5 seconds of Play on the pad start no ring note; the touch still plays and slides. `npm test` passes.
- **Archived.** v16 as `docs/archive/2026-12-08-v16-touch-pad/`.

## 2026-12-08 · R15 · the touch pad (v16)

Model: Claude Fable 5.2. Player only; the engines are untouched, still 239 lines.

- **Asked by Pedro.** A toggle between the radar and a pad to slide fingers on, multi-touch, drawing melodies by feel, always landing on the notes of the scale or chord. He asked whether that made sense or was "going back to Groovebox and making it super heavyweight". Answer given: it makes sense and is light, because the notes, the range and the glide already exist; it turns into Groovebox only with recording or looping, a second sound, or its own settings tab. He agreed with all of it and added: theremin-like, inside those constraints, "with a little bit of flair that still creates that little bit of dissonance that makes it interesting". Playing it in the middle of the tablet, on his lap, is fine.
- **Built.** A small switch in the corner of the radar tile turns it into the pad. Up and down is pitch across the Melody tab's range; left to right is brightness. One line per note of the scale; the current chord's notes are brighter and named. Up to four fingers, each a held voice (triangle plus a little sawtooth) through the song's effects, ducked like the rest.
- **The flair.** A finger always aims at the nearest scale note, so it cannot rest out of key. While it moves the pitch leans towards where the finger really is, by up to a third of the way, and that lean dies away in about a third of a second once the finger stops. A vibrato grows over the first second of a held note. Pitch changes glide. So sweeping is loose and slightly sour, and stopping resolves.
- **The rings keep playing underneath.** Each note they fire lights its line on the pad for as long as it sounds, so the machine's melody is visible while you play over it. The pad also works with Play stopped.
- **Decided.** Snap to the scale, highlight the chord: chord notes alone are four per octave and too sparse to play. A held note therefore does not move when the chord changes; only the bright lines do. This corrects what I told Pedro beforehand ("a held note glides to its new place"), which would only be true if the pad snapped to the chord.
- **Not built, on purpose.** No recording, no looping, no sound choice, no settings of its own.
- **Checked.** Smoke gained a pad case: with Play stopped, two touches each start three held oscillators, and a slide from low to high moved the voice from 223 Hz to 587 Hz, no errors. Peak: nothing over 1.0. Screenshots of the pad being played, phone and tablet, are with the v15 layout shots.
- **Not checked.** Real multi-touch (the test drives one pointer), how the lean and vibrato feel under a finger, and how it sounds. The 0.34 lean, the 0.35 s settle and the vibrato depth are first guesses.
- **Archived.** v15 as `docs/archive/2026-12-08-v15-tablet-fullscreen/`.

## 2026-12-08 · R14 · tablet layouts and full screen (v15)

Model: Claude Fable 5.2. Player, page and Android wrapper; the engines are untouched.

- **Asked by Pedro.** Build the approved mockups (E landscape, F portrait) so the app is responsive on his Legion Y700, and on both tablet and phone get rid of the Android bar with the clock and battery and go full screen.
- **Three layouts from one page.** `arrange()` picks one from the window size and sets it as a class on `<main>`. **phone**: as before. **port** (600 px or wider, upright): the phone layout at full width with the sliders in two columns, grouped under their headings; nothing scrolls, FX included. **land** (900 px or wider, on its side, at least 560 px tall): three equal columns, the radar in the middle, a panel under each thumb with sliders from the top, Play on the left and Dice and Reset on the right, each side's five tabs at the bottom with short names.
- **Two panels, one set of controls.** In landscape each side has its own tabs, so two layers are open at once. Every control still exists once: a card lives in one panel, and picking a tab that is open on the other side swaps the two. Sliders are now wrapped in a group per heading so a group stays whole in a column.
- **Full screen, APK.** `MainActivity` hides the status and navigation bars (a swipe from the edge shows them briefly), hides them again when the app regains focus, and draws under a camera cut-out; the page pads itself with the safe-area insets. Phones stay upright; tablets (600 dp or more on the short side) turn freely. The manifest's portrait lock is gone, replaced by that rule in code.
- **Full screen, web.** A browser cannot hide the system bar for a page. Added `manifest.webmanifest` (display: fullscreen) and home-screen icons, so the site added to the home screen opens without browser or system bars. `tools/build.mjs` copies them; `tools/make_icon.py` draws the icons.
- **Rejected on the way** (all in `docs/archive/2026-12-08-tablet-mockups/`): faders (B), a wide radar with thin columns (A), everything anchored to the bottom (D).
- **Checked.** `npm test`; smoke (12 pitches, no errors, four cases); screenshots at 412 x 915, 800 x 1280 and 1280 x 800, and the tab swap in landscape, in `docs/archive/2026-12-08-v15-layout-shots/`. No panel scrolls in either tablet layout with the default or the longest tab.
- **A bug caught by the screenshot.** The first landscape render put the radar in the right column and Play above the sliders: the phone layout's ordering rules were still applying. Fixed before commit.
- **Not checked.** The Java cannot be compiled here; the APK workflow is its first test. Nothing was seen on a real tablet, and thumb reach is a guess until Pedro holds it.

## 2026-12-08 · merge and push of the held work

Model: Claude Fable 5.2. No change to the app beyond R12 and R13 below.

- **Pedro lifted the hold** ("the repo is already available... be non-destructive"). The remote had two commits from the portfolio case-study chat. Merged, not rebased; nothing dropped. The changelog keeps every entry from both sides; `docs/RUN.md` keeps the smoke step and the portfolio line.
- **Portfolio kept true.** `portfolio/case.toml`: the engine-lines stat goes from 231 to 239 (the bass note added 8 lines to `harmony.js`). `portfolio/notes.md` gains four dated lines: the crackle, the deleted voice Pedro caught by ear, the bass and duck, and the tablet mockups.
- **Acknowledged.** The portfolio chat corrected my "about 100 minutes" in `docs/HISTORY.md` to 77. It was right.
- **Checked before pushing.** `npm test`, `tools/smoke.py` (12 pitches, no errors, four cases) and `tools/peak.py` (nothing over 1.0) on the merged tree.
- **Archived.** v14 as `docs/archive/2026-12-08-v14-thump-bass/`.

## 2026-12-08 · tablet layout, mockups only

Model: Claude Fable 5.2. No change to the app. Held locally.

- **Asked by Pedro.** A suggestion, as a JPEG or two, for playing rdr on his Lenovo Legion Y700 in landscape with both thumbs. Not to be developed yet.
- **Made.** Two static mockups at 1280 x 800 in `docs/archive/2026-12-08-tablet-mockups/`. Both put the radar in the centre, a column of controls under each thumb, Play at the bottom left and Dice and Reset at the bottom right. Each column has its own five tabs, so two different tabs are open at once. A keeps the phone's rows; B turns them into vertical faders in banks of five.
- **Recommended: A.** Every control of a tab fits without scrolling or banks, it reuses the phone's panel, and a 4 cm sideways slide is inside a thumb's reach where an 8 cm fader is not.
- **Pedro's answer, and mockup C.** He likes A but finds the radar too big and the columns too thin for moving sliders; he proposed three equal columns with the circle centred in the middle one. `rdr-tablet-C-equal-columns.jpg` shows it: slider tracks roughly twice as long as in A, the circle about two thirds the diameter, and empty space above and below it in the centre column.
- **Mockup D, bottom-anchored.** Pedro: tabs at the bottom, Play, Dice and Reset right above them, sliders right above those and pushed down, so the thumbs never travel up to switch controls. `rdr-tablet-D-bottom-anchored.jpg` shows it on the equal columns of C. Shorter tabs leave the spare room at the top of the column.
- **D rejected; E and F.** Pedro on D: "Nah, turns out I don't like it. Move the sliders to the top. Keep the controls on the bottom. It's more balanced as a page." `rdr-tablet-E-landscape.jpg`: three equal columns, sliders from the top, Play or Dice and Reset then the tabs at the bottom of each side column. `rdr-tablet-F-portrait.jpg` (800 x 1280): the phone layout with the sliders in two columns, shown on FX, the longest tab, which fits with room to spare and the radar at full width. He asked to see these before anything is developed.
- **Pedro also asked** that v12, v13 and v14 be kept in the archive while nothing is pushed. v12 and v13 are there; v14 is the working version and is archived before the next change, as the run guide says.

## 2026-12-08 · R13 · a thump that can be heard, and a bass note (v14)

Model: Claude Fable 5.2. Held locally with R12; nothing pushed.

- **Asked by Pedro.** The drum should be able to be punchier, or louder when not punchy, or have some side-chaining so the thumps are heard. And the chords need a bass note as a deep foundation.
- **Drum.** All three. Punch now reaches further: at the top it starts the pitch drop higher, drops faster, opens the filter and adds a 20 ms click. Level reaches 30% higher. A new Duck slider dips melody, pad and bass under each hit (up to 75%) and lets them back over about a tenth of a second plus a share of the thump's length. This was proposed row R2, now done. Melody, pad and bass pass through one gain node so the thump can duck them without ducking itself.
- **Bass.** `harmony.js` gains `bassAt`: the chord's root in the octave nearest C2, gliding with the same curve as the pad voices (8 lines; the file is 80). The player holds a sine plus a quieter triangle on it. A Bass note slider sits in the Harmony tab under "Foundation", on by default at 60%. On the pad strip it is the tall white mark. It follows hand changes with the same glide, and it is ducked with the rest.
- **Decided.** The bass octave is fixed, not another dial. Punch stays one slider.
- **Checked.** Tests: the bass is always the chord's root after a glide (A1, F2, C2, G1 in the default progression), stays between G1 and G2, and never jumps. Smoke: 12 pitches, no errors, all four cases. Peaks: 0.68 at the defaults, 0.86 to 0.90 with the drum at 100% in every combination tried; nothing over 1.0.
- **Rebalanced to fit.** Bass, drum and bus levels were lowered after the first measurement put the defaults at 0.80. At 0.68 the defaults sit slightly inside the soft ceiling's bend, which starts at 0.6.
- **Not checked.** How any of it sounds, whether the thump now cuts through, and whether the bass is deep enough or too much on phone speakers.
- **Archived.** v13 as `docs/archive/2026-12-08-v13-thump-fix/` before the change (no screenshot: nothing on screen changed from v12).

## 2026-12-08 · R12 · thump crackle (v13)

Model: Claude Fable 5.2. Player only; the engines are untouched. Held locally at Pedro's request while another task works in the repo; pushed when he says.

- **Reported by Pedro (from P1).** With the drum up, on the phone's speakers, clipping and cracks.
- **Measured first.** The signal reaching the output was tapped in headless Chrome for 9 s in four settings. Peaks before the fix: 0.42 with no drum, 0.78 with the drum at 100%, 0.86 with the drum on its own effects. No sample went over 1.0, so it was not digital clipping.
- **Most likely cause, not proven.** A near full-scale sine sweeping down to 42 Hz. Phone speakers cannot play that and distort trying. A second suspect: the default compressor, whose fast attack bends bass.
- **Done.** Thump: peak 0.9 to 0.5, onset 4 ms to 8 ms, resting pitch 42 Hz to 52 Hz, and a quiet octave above so small speakers have something to play. Output: a gentler compressor (threshold -14 dB, ratio 4, attack 12 ms), a 30 Hz high-pass, and a soft ceiling that is straight up to 0.6 and bends to a stop just under 1. Drive curves are rebuilt only when their own slider moves, because swapping a curve under sound can click.
- **A bug I introduced and Pedro caught.** The first cut of this fix deleted the melody voice by mistake: the edit that rewrote the thump sliced away the function next to it. The pad droned on one note and no melody played. Pedro: "Its playing a single note, nothing is changing." My peak measurement had passed anyway, because it only measured loudness. The first set of "after" numbers was therefore taken with no melody and is void.
- **So there is now a smoke check.** `tools/smoke.py` plays the built app in headless Chrome and counts the distinct pitches started and the page errors, with the screen wake lock present, missing, returning nothing, and throwing. `tools/peak.py` is the loudness measurement. Both are in the run guide. The wake-lock call is also wrapped so a browser that mishandles it cannot stop playback.
- **Measured after, with the melody playing.** Peaks 0.54 at the defaults, 0.73 with the drum at 100%, 0.78 on its own effects, 0.82 in the heaviest case (drum, pad and drive all up). Nothing over 1.0. Smoke: 12 distinct pitches in 12 s, no errors, in all four wake-lock cases.
- **Not checked.** Whether the crackle is gone. That needs Pedro's phone. The defaults are slightly louder than v12 (0.54 against 0.42).
- **Archived.** v12 as `docs/archive/2026-12-08-v12-repo/` before the change.
## 2026-12-08 · the portfolio case study

Model: Claude Opus 5.5, one claude.ai chat in the Learning Project, no agents. Run from `docs/CASE-PROMPT.md` of apcanario/portfolio on Pedro's word ("Add rdr as a new project to the Portfolio"). No change to the app.

- **Done.** `portfolio/`: case.toml (four stats, eleven timeline points, nine decisions: six held, three need work, three key), case.md, notes.md, five diagrams (screens, the lean rule, the chord switch, the system, the loop) and eight shots (the four store screenshots and v01, v02, v04, v09 from the archive, at 720 px). The system diagram was redrawn forward-only and the loop's last role renamed Deploy after the portfolio's tests failed on routing and on a name too long for the brief. `docs/RUN.md` gains the portfolio line at step 6. `tools/build.mjs` copies named files only, so `portfolio/` never reaches `dist/` or the APK.
- **Corrected.** `docs/HISTORY.md`, Numbers: "about 100 minutes" from 00:19 to 01:36 is 77 minutes, and the restyle came at 01:37, not "about 20 more". The case uses 77.
- **Not done.** The opening passage (`why`) is pending: Pedro writes it in the portfolio's `docs/NARRATIVE.md`.

## 2026-12-08 · after R0 · two decisions

Model: Claude Fable 5.2. No change to the app.

- **Decided by Pedro.** The lowercase name `rdr` stands. Music stopping with the screen off is fine as it is; proposed row R9 is withdrawn and noted under Carried.
- **Checked.** The first APK build succeeded (run 47966292969, `rdr-debug.apk`, 4.3 MB) and contains the app files and the bundled font. Pages deploy succeeded. Neither was opened on a device by Claude.

## 2026-12-08 · R0 · the repo (v12)

Model: Claude Fable 5.2, one claude.ai Project chat, no agents.

- **Done.** The app from the design chat moved into this repo and named rdr. README, CLAUDE.md, SPEC, HISTORY, RUN, INSTALL, this changelog and the backlog written. Every earlier version saved under `docs/archive/` with a screenshot. Icon set, Play Store icon, feature graphic, four store screenshots and listing text. Capacitor Android wrapper (`com.apcanario.rdr`), Pages and APK workflows on the groovebox recipe.
- **App changes against v11.** Space Mono is bundled in `fonts/` instead of loaded from Google, so the app needs no network. Title is `rdr`. Safe-area padding for edge-to-edge screens. The screen is asked to stay on while playing (web wake lock where the browser allows it; in the APK the window flag keeps it on whenever the app is in front). The APK is locked to portrait.
- **Decided.** The app's name is written lowercase, `rdr`, like grv, rstr and rlx. No build step: `npm run build` only copies files. Tests run on Node alone. Debug-signed APK only, with a committed debug key so updates install over each other.
- **Archive, how it was made.** The chat overwrote each version with the next. The archive was rebuilt by replaying the saved edit scripts over the original files; the replay ends byte-identical to the live app (index.html, engine.js, harmony.js, pulse.js), which proves v04 to v11. v01 to v03 and the page of v04 to v06 were retyped from the chat and are consistent with every later script but have no end-to-end proof. Scripts and base files: `docs/archive/2026-12-08-rebuild/`.
- **Not done.** No Play Store release build (needs a private signing key and an AAB). No tablet screenshots. Nothing is saved between sessions.
- **Not checked.** How anything sounds. Claude cannot hear; only Pedro's listening during the chat stands behind the sound.

## 2026-12-08 · the design chat (v00 to v11)

Model: Claude Fable 5.2. The story is in `docs/HISTORY.md`; each version is in `docs/archive/`.

- **v11 · 01:39 · full-width radar.** The radar tile spans the screen width like every other element; the circle stays centred.
- **v10 · 01:37 · restyle.** Space Mono, square corners, 1px outlines, one colour per tab with a 5% tint when selected, sliders as a line and a square, title and help text removed, radar fixed with the controls scrolling beneath. Radar gains a rim scale, cross hairs, square bar markers, a fading trail behind a dot that fired and an echo ring. Rejected: a topographic background behind the rings. Changed from Pedro's palette: green, blue and purple use the brighter Cinema Atlas values, because the darker ones were hard to read as 1px lines.
- **v09 · 01:30 · drum and waves.** `pulse.js`. Drum tab: level, punch, length, hits, random; tempo synced to the lap or free at its own bpm; effects from the song or three of its own. Noise can swell like waves. Decided by Pedro: the thump starts routed through the song's effects, with a toggle. Not built: ducking.
- **v08 · 01:24 · effects.** FX tab: tone, drive (warm to fuzz on one slider), chorus, phaser, echo timed to the loop, reverb, noise and noise colour (brown to white on one slider). The status line under the rings deleted, because its changing length moved the controls.
- **v07 · 01:20 · range and tabs.** Centre, Octaves and Gap on both layers; Melody, Harmony and Sound tabs. Removed: the note-collection picker and the chromatic scale. Fixed: evenly spaced rings collapsing onto the same note names. Not built: asymmetric range.
- **v06 · 01:14 · hand changes glide.** Changing root, scale or progression glides the pad and staggers the rings, as at a chord change. Lives in the player, since the engines keep no state.
- **v05 · 01:10 · harmony.** `harmony.js`: eight held voices, chords stacked from the scale, nearest-note voice leading, glide measured in laps, rings switching chord low to high. Decided: chords drive the melody; the melody controls are untouched.
- **v04 · 00:58 · one model.** Melody engine rewritten: a few rings, one to three dots each dealt by a seed, Spread and Grid, a ring glows when it plays. Removed: fan, groups, swing, shift, shapes and their picker.
- **v03 · 00:54 · mixed.** Single dots for melody plus two shaped rings as a quieter pulse, as a default. Superseded by v04 within minutes.
- **v02 · 00:50 · shapes.** Dots per ring, drawn as polygons in the ring's colour. Looked better, sounded more chaotic.
- **v01 · 00:46 · engine and bench.** First `engine.js` (one dot per ring, speed, fan, groups, swing, shift, eight bars) and a test page to hear it.
- **v00 · 00:22 · spiral spike.** Research on Harmony Bloom published as a teardown page with a playable reconstruction.
