---
id: 19-hk-60-a-second-theme
type: code
size: M
state: done
blocked_by: []
touches: look.js, rows.js, rows.css, flat.js, front/theme.js, main.js, screen.js, index.html, tools/build.mjs, tools/themed.mjs, tests/look, tests/front/look.mjs, docs/themes.md
needs_pedro:
place: C-cloud
model:
done_when: the page of rdr is equal to its record; a build with a theme of another folder works; the tests are green; saved work opens as before
claim:
closed: 2026-12-30
---

# HK-60. The app can take a second theme

The part of chords in rdr, for hikite: named places, one file with all that a theme can say (`look.js`), and `node tools/build.mjs --theme <folder> --out <folder> --name <name>`. Pedro approved the drawing on 30 December 2026, 14:16 UTC. How it works: `docs/themes.md`.
