// The page takes its colours and its font stack from tokens.css. Without the link it has none, and nothing else fails.
// And the build, so the site and the APK, has each file that the page loads: scripts, styles, icons, and what these import, from index.html on.
// The walk is from apcanario/esc test/engines.test.mjs, commit 070c8f4.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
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
// The name under the icon is "KS RDR" (KS is Kuro Suite): in the browser from the manifest, in Android from the label of the application and that of the activity, which the launcher shows. The app stays the same one for the browser: the address of the start, the scope and no id of its own are what an installed app is known by.
const web = JSON.parse(read('manifest.webmanifest')), cap = JSON.parse(read('capacitor.config.json')), android = read('android/app/src/main/AndroidManifest.xml');
const string = k => new RegExp(`<string name="${k}">([^<]*)</string>`).exec(read('android/app/src/main/res/values/strings.xml'))?.[1];
const labels = [...android.matchAll(/android:label="([^"]*)"/g)].map(m => m[1]);
for (const [where, name] of [['manifest name', web.name], ['manifest short_name', web.short_name], ['capacitor appName', cap.appName], ...labels.map(l => [`Android label ${l}`, string(l.replace('@string/', ''))])]) ok(name === 'KS RDR', `${where} is "${name}" and not "KS RDR"`);
ok(labels.join() === '@string/app_name,@string/title_activity_main', `the Android labels are ${labels.join()}`);
ok(web.start_url === './' && web.scope === './' && !('id' in web), 'the browser would see another app: start_url, scope or id of the manifest is changed');
ok(cap.appId === 'com.apcanario.rdr' && string('package_name') === 'com.apcanario.rdr', 'the package name is changed');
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
