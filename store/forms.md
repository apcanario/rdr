# rdr: the answers for the forms of Google Play

Play Console: **Monitor and improve > Policy and programs > App content**. The words of a form can differ from these; the facts stay the same.

| Form | Answer |
|---|---|
| Privacy policy | `https://apcanario.github.io/rdr/privacy.html` |
| Ads | **No**, the app has no ads |
| App access | **All functionality is available** without special access (no login) |
| Target audience and content | **18 and over** only (proposal, as for rlx) |
| Data safety: does the app collect or share any of the required user data types? | **No** |
| Data safety, if it asks more | Nothing is sent, so nothing is encrypted on its way; nothing is kept by me, so there is nothing to delete |
| Advertising ID | **No** |
| Government app | **No** |
| Financial features | **None** of these |
| Health | **None** of these |
| News app, if asked | **No** |
| Permissions | `INTERNET` only, from the framework; nothing uses it |
| Backup | `allowBackup` is **false** in the manifest (PL-21, before the first bundle): Android copies nothing of the app into the Google account of the person, so the saved progressions stay on the phone, as the privacy page says |
| Type, price | App, **Free**, no purchases in the app |
| Category | **Music & Audio** |
| Tags | ambient, generative, relaxation |
| Contact e-mail (public) | `pedro.canario.92@gmail.com`, the address on the other privacy pages |

**Target age.** Each age group under 18 brings more rules, and a group under 13 brings the Families policy. The age group is not the content rating: the rating stays "for everyone". Leave **Restrict Minor Access** without a tick. The other choice is 13 and over.

## Content rating (IARC)
**Content rating > Start**: your e-mail address, category **All other app types**.

| Question | Answer |
|---|---|
| Violence, fear | No |
| Sexuality, nudity | No |
| Bad language | No |
| Drugs, alcohol, tobacco | No |
| Gambling, or a game like it | No |
| Users can talk, or see content of others in the app | No. A file goes out only when the person saves or shares it |
| Shares the place of the user | No |
| Sells digital goods | No |
| Is a web browser or a search engine | No |

An instrument. All sound is made by the app. Expected: the lowest rating in each region (PEGI 3, ESRB Everyone).

## The proof, from the code (26 December 2026)

| Claim | How it was checked |
|---|---|
| No request in the code | A search of `dist/` for `fetch`, `XMLHttpRequest`, `sendBeacon`, `WebSocket` and addresses with http: none but the name of the SVG format and, since PL-8, the link to the privacy page. That one opens only when the person taps it, in the browser of the phone |
| No request in use | The built page, played on a phone and two tablet sizes in a browser: each request was for a file of the app |
| What is stored | `localStorage`, one key, `rdr.mine`: the progressions that a person saves, with a mark at the one that is chosen (RD-3). No database, no cookie |

Look at this again each time a library or a permission is added. It was read from the code and seen in a browser.
