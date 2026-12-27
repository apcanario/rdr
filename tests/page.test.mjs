// The page takes its colours and its font stack from tokens.css. Without the link it has none, and nothing else fails.
// And the build, so the site and the APK, has each file that the page loads: scripts, styles, icons, and what these import, from index.html on.
// The walk is from apcanario/esc test/engines.test.mjs, commit 070c8f4.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, posix } from 'node:path';

const read = f => readFileSync(f, 'utf8'), bad = [], ok = (c, m) => { if (!c) bad.push(m); };
ok(/<link\s[^>]*href="tokens\.css"/.test(read('index.html').replace(/<!--.*?-->/gs, '')), 'index.html does not link tokens.css');

const links = (f, text) => f.endsWith('.css') ? [...text.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/url\(\s*['"]?([^'")]+)|@import\s+['"]([^'"]+)/g)].map(m => m[1] ?? m[2])
  : f.endsWith('.html') ? [...text.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<(?:script|link|img)\b[^>]*?\s(?:src|href)=(?:"([^"]+)"|'([^']+)'|([^\s"'>]+))|url\(\s*['"]?([^'")]+)/g)].map(m => (m[1] ?? m[2] ?? m[3] ?? m[4]).replace(/\?.*/, ''))
    .concat([...text.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].flatMap(m => links('inline.js', m[1])))
  : f.endsWith('.webmanifest') ? JSON.parse(text).icons.map(i => i.src)
  : f.endsWith('.js') ? [...text.replace(/\/\*[\s\S]*?\*\/|(?<=^|\s)\/\/.*$/gm, '').matchAll(/(?:(?<![-.\w])from\s*|\bimport\s*\(?\s*|\bnew URL\(\s*)['"`]([^'"`]+)['"`]/g)].map(m => m[1]) : [];
function loaded(get = read) { const all = new Set(['index.html']); for (const f of all) if (/\.(html|css|js|webmanifest)$/.test(f)) for (const to of links(f, get(f))) if (!/^(data|https?):/.test(to)) all.add(posix.normalize(posix.join(dirname(f), to))); return [...all]; }
const list = /for \(const f of \[(.*?)\]\)/.exec(read('tools/build.mjs'))[1].match(/[^', ]+/g), missing = (files, l = list) => files.filter(f => !l.some(s => f === s || f.startsWith(`${s}/`)));
const files = loaded();
for (const f of ['main.js', 'engine.js', 'saw.js', 'lib/core.js', 'lib/tabs.js', 'fonts/space-mono-700.woff2', 'icons/icon-512.png', ...readdirSync('engines').filter(f => f.endsWith('.js') && !f.endsWith('-native.js')).map(f => `engines/${f}`)]) ok(files.includes(f), `${f} is not found from index.html`);
for (const f of files) ok(existsSync(f), `${f}: the page loads it and it is not there`);
for (const f of missing(files)) ok(false, `${f}: the page loads it and tools/build.mjs leaves it out`);
ok(JSON.parse(read('capacitor.config.json')).webDir === 'dist', 'the APK does not take dist/');
// Google Play: what a person saves stays on the phone, as the privacy page says, so Android copies nothing into a backup; and the link to that page (main.js) leaves the APK for the browser, for no other host may open inside the app.
ok(/<application\s[^>]*android:allowBackup="false"/.test(read('android/app/src/main/AndroidManifest.xml')), 'the Android manifest does not turn the backup off');
ok(existsSync('privacy.html') && read('main.js').includes("href:'https://apcanario.github.io/rdr/privacy.html',target:'_blank'") && !JSON.parse(read('capacitor.config.json')).server?.allowNavigation, 'the link to the privacy page is gone, or would open inside the app');
// The name under the icon is NAME, in small letters (ks is Kuro Suite); this line and the places that the test names are all there is to change: in the browser from the manifest, in Android from the label of the application and that of the activity, which the launcher shows. The app stays the same one for the browser: the address of the start, the scope and no id of its own are what an installed app is known by.
const NAME = 'ks rdr';
// The listing of Google Play stands in the folder that `fastlane supply` and scripts/release/release.py read, one folder for each language, and nowhere else: store/ has only the guide and the answers for the forms.
const LISTING = 'fastlane/metadata/android/en-US', IMAGES = `${LISTING}/images`, text = k => (existsSync(`${LISTING}/${k}.txt`) ? read(`${LISTING}/${k}.txt`).replace(/\n$/, '') : ''), inside = d => (existsSync(d) ? readdirSync(d).sort() : []);
for (const [k, most] of [['title', 30], ['short_description', 80], ['full_description', 4000]]) { const n = [...text(k)].length; ok(n > 0 && n <= most && text(k) === text(k).trim(), `${LISTING}/${k}.txt has ${n} characters: Google takes 1 to ${most}, and none may be a space at an end`); }
ok(inside('fastlane/metadata/android').join() === 'en-US', 'the listing has not the one language that this test reads');
ok(inside('store').join() === 'README.md,forms.md', `store/ has not only the guide and the forms: ${inside('store').join()}`);
for (const line of [text('short_description'), ...text('full_description').split('\n')].filter(l => l.length > 40)) for (const f of ['store/README.md', 'store/forms.md']) ok(!read(f).includes(line), `${f} has a second copy of the listing: ${line}`);
const web = JSON.parse(read('manifest.webmanifest')), cap = JSON.parse(read('capacitor.config.json')), android = read('android/app/src/main/AndroidManifest.xml');
const string = k => new RegExp(`<string name="${k}">([^<]*)</string>`).exec(read('android/app/src/main/res/values/strings.xml'))?.[1];
const labels = [...android.matchAll(/android:label="([^"]*)"/g)].map(m => m[1]);
for (const [where, name] of [['manifest name', web.name], ['manifest short_name', web.short_name], ['capacitor appName', cap.appName], ...labels.map(l => [`Android label ${l}`, string(l.replace('@string/', ''))]),
  ['title of the store listing', text('title')], ['name in docs/INSTALL.md', /^3\. Tap Install\. The name under the icon is "(.*)"\.$/m.exec(read('docs/INSTALL.md'))?.[1]]]) ok(name === NAME, `${where} is "${name}" and not "${NAME}"`);
ok(labels.join() === '@string/app_name,@string/title_activity_main', `the Android labels are ${labels.join()}`);
ok(web.start_url === './' && web.scope === './' && !('id' in web), 'the browser would see another app: start_url, scope or id of the manifest is changed');
ok(cap.appId === 'com.apcanario.rdr' && string('package_name') === 'com.apcanario.rdr', 'the package name is changed');
// The icon (row ICON): one drawing, design/icon.svg, whose text is fixed; tools/make_icon.py makes each file from it. Each file is there in its size, with the ground of the drawing behind the Android layers, and with no alpha where the ground is part of the picture (PNG colour type 2; 6 has alpha). Google wants the store icon in 32 bit, which is 6.
const png = f => { if (!existsSync(f)) return 'not there'; const b = readFileSync(f); return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)} type ${b[25]}`; }, res = 'android/app/src/main/res';
ok(createHash('sha256').update(readFileSync('design/icon.svg')).digest('hex') === 'bfc39374122fd4bf874700106a9bad2228e8e5454b0d48585a936360b174c42e', 'design/icon.svg is not the drawing that Pedro chose');
const pictures = [['icons/icon-192.png', 192, 2], ['icons/icon-512.png', 512, 2], [`${IMAGES}/icon.png`, 512, 6], ...Object.entries({ mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 }).flatMap(([d, k]) => [['', 48, 2], ['_round', 48, 6], ['_foreground', 108, 6], ['_monochrome', 108, 6]].map(([n, dp, type]) => [`${res}/mipmap-${d}/ic_launcher${n}.png`, dp * k, type]))];
for (const [f, size, type] of pictures) ok(png(f) === `${size}x${size} type ${type}`, `${f} is ${png(f)} and not ${size}x${size} type ${type}`);
// What Google Play takes (https://support.google.com/googleplay/android-developer/answer/9866151): the icon under 1 MB, a banner without alpha, and of each kind 2 to 8 screenshots, no side under 320 or over 3840 px, none more than 2 times as long as it is wide. rdr has at least 4 for the phone, in its size.
ok(existsSync(`${IMAGES}/icon.png`) && statSync(`${IMAGES}/icon.png`).size < 1024 * 1024, 'the icon of the store is not there, or not under 1 MB');
ok(png(`${IMAGES}/featureGraphic.png`) === '1024x500 type 2', `the banner is ${png(`${IMAGES}/featureGraphic.png`)}`);
for (const [kind, least, size] of [['phoneScreenshots', 4, '1080x1920'], ['sevenInchScreenshots', 2, '1296x2304'], ['tenInchScreenshots', 2, '1620x2880']]) {
  const shots = inside(`${IMAGES}/${kind}`), [w, h] = size.split('x').map(Number);
  ok(shots.length >= least && shots.length <= 8 && Math.min(w, h) >= 320 && Math.max(w, h) <= 3840 && Math.max(w, h) <= 2 * Math.min(w, h), `${IMAGES}/${kind}: ${shots.length} screenshots of ${size}`);
  for (const f of shots) ok(png(`${IMAGES}/${kind}/${f}`) === `${size} type 2`, `${IMAGES}/${kind}/${f} is ${png(`${IMAGES}/${kind}/${f}`)} and not ${size} type 2`);
}
// media.lock is of the images that are there, and of all: `npm run store` writes both.
const locked = read('media.lock').trim().split('\n').map(l => l.split('  ')), shown = [...pictures.map(p => p[0]), `${IMAGES}/featureGraphic.png`, ...['phoneScreenshots', 'sevenInchScreenshots', 'tenInchScreenshots'].flatMap(k => inside(`${IMAGES}/${k}`).map(f => `${IMAGES}/${k}/${f}`))];
for (const f of shown) ok(locked.some(l => l[1] === f), `${f} is not in media.lock`);
for (const [hash, f] of locked) { ok(existsSync(f) && createHash('sha256').update(readFileSync(f)).digest('hex') === hash, `${f} is not the image of media.lock`); }
for (const i of web.icons) ok(png(i.src).startsWith(`${i.sizes} `), `${i.src} is ${png(i.src)} and the manifest says ${i.sizes}`);
ok(read(`${res}/values/ic_launcher_background.xml`).includes('<color name="ic_launcher_background">#1C1D1F</color>'), 'the ground of the Android icon is not that of the drawing');
for (const f of ['ic_launcher', 'ic_launcher_round']) for (const l of ['background android:drawable="@color/ic_launcher_background"', 'foreground android:drawable="@mipmap/ic_launcher_foreground"', 'monochrome android:drawable="@mipmap/ic_launcher_monochrome"']) ok(read(`${res}/mipmap-anydpi-v26/${f}.xml`).includes(`<${l}/>`), `${f}.xml has no ${l}`);
// The browser is told of each module at once: the list in the page is that of the walk, with no module twice, none too many, and each at the address that the scripts ask for. Else a file is fetched for nothing, or late.
const said = [...read('index.html').replace(/<!--.*?-->/gs, '').matchAll(/<link rel="modulepreload" href="([^"]+)">/g)].map(m => m[1]), moved = Object.fromEntries(Object.entries(JSON.parse(/<script type="importmap">(.*?)<\/script>/.exec(read('index.html'))?.[1] ?? '{}').imports ?? {}).map(l => l.map(f => f.replace('./', ''))));
const first = (get = read) => { const all = new Set(['main.js']); for (const f of all) for (const to of links(f, get(f))) all.add(posix.normalize(posix.join(dirname(f), to))); return [...all].slice(1).map(f => moved[f] ?? f).sort().join(' '); };
ok([...said].sort().join(' ') === first(), `modulepreload in index.html is not the list of the modules:\n  there ${[...said].sort().join(' ')}\n  asked ${first()}`);
ok(first(f => (f === 'other/new.js' ? '' : read(f) + (f === 'saw.js' ? "\nimport './other/new.js';" : ''))).includes('other/new.js'), 'the test does not see a module that is not told');
// the walk itself: it finds a file that the list has lost, and one that a module takes from a new place
for (const f of files.filter(f => list.includes(f) && f !== 'index.html')) ok(missing(files, list.filter(x => x !== f)).join() === f, `the test does not see that ${f} is left out`);
ok(missing(loaded(f => (f === 'other/new.js' ? '' : read(f) + (f === 'saw.js' ? "\nimport './other/new.js';" : '')))).length === 1, 'the test does not see a new file');
for (const [f, more] of [['index.html', "<script type=module>import './other/new.js';</script>"], ['index.html', "<script src='other/new.js'></script>"], ['index.html', '<img src=other/new.js>'], ['tokens.css', '@import "other/new.js";'], ['saw.js', "new Worker(new URL('other/new.js', import.meta.url))"], ['saw.js', 'import(`./other/new.js`)']])
  ok(missing(loaded(x => (x === 'other/new.js' ? '' : read(x) + (x === f ? `\n${more}` : '')))).join() === 'other/new.js', `the test does not see ${more} in ${f}`);

console.log(bad.length ? `page FAILED:\n${bad.join('\n')}` : `page ok: ${files.length} files, each in the build`);
if (bad.length) process.exitCode = 1;
