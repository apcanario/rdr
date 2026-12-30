# One app, more than one theme

**rdr is one app. Another home of it, such as hikite, gives only a theme: a folder.** The sound, the engines, the settings and what a person saves stand here, one time. The theme of rdr is empty (`front/theme.js`), so its own page is as it was, and it does not load the code of the places.

## The build
`node tools/build.mjs --theme <folder> --out <folder> [--name <the name on the page>]`

The three words mean the same as in esc and fnt. It works from any folder, also when rdr lies in `node_modules/` of another repo, and it needs no package. `dist/` is not touched. `files` in `package.json` keeps the package to the app: 0.3 MB.

| File of the theme | Takes the place of |
|---|---|
| `tokens.css`, `style.css` | `tokens.css`, `plate.css` and the sheet in `index.html` |
| `front/theme.js` | `front/theme.js`: what a sheet cannot say |
| `front/parts.css` | nothing; it is optional and comes last |
| `fonts/` | the fonts of rdr |
| `public/` | optional: files such as `privacy.html`, laid over the root |

`rows.css` lies under `style.css`: it says where the places are, and draws nothing. With a name, the title and the bar have it. The name of the installed app, the icon and the line for a search are only those of rdr, so a home adds its own. `tests/look/` is a theme that works: the drawing that Pedro approved.

## What a theme can say
All of it stands in `look.js`, with the answer of rdr for each. `front/theme.js` gives an object, or a function that gives one.

| Word | What |
|---|---|
| `key` | needed: the name in front of what is saved, as `hikite.chords`. Two homes on one site never touch what the other saved |
| `name` | the name on the page. `--name` sets it, and wins |
| `slots` | html for the empty places `bar-start` and `bar-end` |
| `words` | other words: by their name in `WORDS` of `rows.js`, by the name of a slider in `main.js` (`hCentre`), by the id of a button (`bdel`), or by the word in a list (`minorPent`) |
| `value` | what stands behind a slider, such as "loose" for a number. `fine` is the slider of the cents |
| `face` | the html in a key, such as a sign beside its word. The keys: `play`, `stop`, `blocked`, `dice`, `reset`, `menu`, `done`, `radar`, `pad`, `bloom`, `open` and `back` (the pull), `left` and `right` (the arrows), `unison`, `rover`, `saw`, `bdn`, `bup`, `bcopy`, `badd`, `bdel` |
| `colours` | the colours of the picture: `voices` (six), `ink`, `line`, `field`, `sun`, `quiet`. Each is a word of CSS, also `var()` and `light-dark()` |
| `bar` | the colour of the bar of the browser, dark and light |
| `privacy` | the address of the page about privacy |
| `start` | called one time, when the page stands |
| `drawn` | called when what stands in the places changed, or a word in a key |

The letters on the pad are those of `.front`, in its size.

## The places
Each has `data-slot`. On a phone they stand from the top to the foot in this order.

| Place | What stands there |
|---|---|
| `bar` | `bar-start`, name, Reset, `bar-end`, menu |
| `work` | `.behind`: the lines of the voices. `.front`: the rings or the pad, a door over them. The pull. `.low`: the held notes |
| `own` | Radar, Pad, Bloom |
| `line` | the open slider, or the keys of the open list |
| `tiles` | the names of what the group holds |
| `groups` | Melody, Harmony or Bloom, Sound, FX, Drum |
| `foot`: `second`, `main` | Dice; Start and Stop |
| `door` | the menu: name, how many chords are your own, privacy. Root: `data-door` |

- The root is `.places`. It has `data-view` (radar, pad, bloom), `data-group`, `data-playing`, `data-wide`.
- From 900 px (and 481 px high) the root has `data-wide`: groups at the left, all of the open group at the right, `line` is empty, and `--cut` says how much of the picture the front has.
- On a phone on its side (up to 480 px high) the picture stands at the left and the rows beside it.
- A row that is wider than its place is a `.lane`, with `data-left` and `data-right` for the arrows (`.go`).
- A key has `data-key`; what is on has `aria-pressed`, a group `aria-selected`. A control has `data-item`.
- A word behind a slider that begins with a number has `data-num`, for its letters.
- `--at` on a slider is where it stands, 0 to 1, and `--room` how wide its longest word is.
- A second press at the same place within 0.4 seconds does nothing after menu, done and the pull. A theme says `data-moves` on a key of its own.

## Where the app is not the drawing
| The drawing | The app |
|---|---|
| An edited progression is "Mine 1" | it has the name that rdr gives: "Mine · Line cliché · A minor". What is saved opens in the same way |
| "chromatic" is a scale | rdr does not offer it, and no sound changes here |
| No phone on its side is drawn | the picture stands at the left and the rows beside it, as in fnt. In one column the picture would have about 70 px |
| Order starts at "low to high" | "largest leap last", as in rdr |
| One finger on the pad | four, each with its mark |
| The lines show the pitches 30 to 88, the held notes 24 to 96 | the same, and more when a setting goes over that: no voice is out of view |
| The word behind a slider moves the end of its bar | the bar keeps its length: `--room` gives the word its place. On a desk all bars of a group have one length |

As in the drawing, the held notes show the eight voices and not the bass note. A screen reader says it.

## What was hard, for the row in hikite
1. **Two pictures at one time.** rdr has one canvas for its three views. The drawing has the rings on a door and the lines behind it. So `flat.js` draws on two, and `screen.js` gives its place to it.
2. **The lines show 12 turns, the part of the library six stages.** A press on them would take another stage than the one under the finger. `flat.js` hears the press itself and says it in the words of the part, so `main.js` knows no difference.
3. **The controls are moved, not made again.** A list becomes keys that set the list, and Tempo and Effects two keys each. What has no place stays in the old page, which is hidden: `main.js` finds each element by its id.
4. **A sheet of the theme for `button` also meets the eight trigger points,** which are buttons over the picture. `rows.css` holds them clear. A theme must not write `!important` there.
5. **The html of a key is written only when it is another one.** So a theme can put Start and Stop both in the key and slide one away (`[data-playing]`).
6. **In hikite `tools/apps.mjs` looks for the address of the privacy page in `index.html`.** Here a script makes the link: the theme says `privacy: '../privacy.html'`.

## The proof that rdr did not change
`npm run front`: 249 pictures, 126 cases and 21 long runs are equal to the record of before. `tests/look.test.mjs` holds the build and `tests/front/look.mjs` the page with a theme.
