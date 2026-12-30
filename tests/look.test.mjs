// One app with more than one theme (look.js, docs/themes.md). The theme of rdr is empty, so its page is as before (npm run front holds that); another folder gives another look.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import own from '../front/theme.js';
import { LOOK, stored } from '../look.js';
import { holds } from '../tools/themed.mjs';

const ROOT = resolve('.'), bad = [], ok = (c, m) => { if (!c) bad.push(m); }, read = f => readFileSync(f, 'utf8'), dir = mkdtempSync(join(tmpdir(), 'rdr-look-'));
ok(JSON.stringify(own) === '{}' && LOOK.rows === null && LOOK.key === null, 'the theme of rdr is not empty');
ok(stored('mine') === 'rdr.mine' && stored('mine', 'other') === 'other.mine', 'the name in the storage is changed');
for (const f of readdirSync('.').filter(f => f.endsWith('.js') && f !== 'look.js')) ok(!/['"`]rdr\./.test(read(f)), `${f} names a thing in the storage by itself: use stored() of look.js`);
const head = read('look.js').split('import ')[0]; for (const k of Object.keys(LOOK).filter(k => k !== 'rows')) ok(new RegExp(`^//   .*\\b${k}\\b`, 'm').test(head), `the head of look.js does not say what "${k}" is`);
ok(holds('/', ROOT) && holds(ROOT, ROOT) && holds(ROOT, join(ROOT, 'x')) && !holds(ROOT, `${ROOT}-2`), 'the build does not know which folder holds the app'); // not tried with a build: that empties the folder
const doc = read('docs/themes.md'); for (const k of Object.keys(LOOK).filter(k => k !== 'rows')) ok(doc.includes(`\`${k}`), `docs/themes.md does not say what "${k}" is`);

try {
  // the app as another repo gets it: only what `files` names, in a node_modules, and built from the folder of that repo
  const pack = JSON.parse(spawnSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], { encoding: 'utf8' }).stdout), list = (Array.isArray(pack) ? pack[0] : Object.values(pack)[0]), app = join(dir, 'node_modules/rdr'), names = list.files.map(f => f.path);
  for (const f of names) { mkdirSync(join(app, f, '..'), { recursive: true }); cpSync(f, join(app, f)); }
  ok(list.unpackedSize < 400_000 && !names.some(f => /^(docs|tests|android|portfolio|fastlane|backlog)\//.test(f)), `the package has ${names.length} files and ${list.unpackedSize} bytes`);
  const theme = join(dir, 'theme'), out = join(dir, 'out'), go = (...more) => spawnSync(process.execPath, [join(app, 'tools/build.mjs'), '--theme', 'theme', '--out', 'out', ...more], { cwd: dir, encoding: 'utf8' }), all = () => readdirSync(out, { recursive: true }).map(String).sort();
  mkdirSync(join(theme, 'front'), { recursive: true }); mkdirSync(join(theme, 'fonts')); mkdirSync(join(theme, 'public'));
  for (const [f, text] of [['tokens.css', ':root{--x:1}'], ['style.css', 'body{color:red}'], ['front/theme.js', "export default { key: 'other' };\n"], ['front/parts.css', 'i{color:red}'], ['fonts/one.woff2', 'x'], ['public/privacy.html', 'its own']]) writeFileSync(join(theme, f), text);
  const got = go('--name', 'R & <b>'); ok(got.status === 0, `the build with a theme: ${got.stderr}`);
  if (got.status === 0) {
    const page = read(join(out, 'index.html')), stamp = /main\.js\?v=(\w{10})"/.exec(page)?.[1];
    ok(page.includes('<title>R &amp; &lt;b&gt;</title>') && read(join(out, 'look.js')).includes('name: "R & <b>"'), 'the name is not on the page'); ok(!/manifest|name="description"|rel="icon"|importmap|<style>|plate\.css/.test(page), 'the page still has what is only of rdr');
    ok(/tokens\.css[^]*rows\.css[^]*style\.css[^]*front\/parts\.css/.test(page), 'the sheets are not in their order'); ok(read(join(out, 'style.css')) === 'body{color:red}' && read(join(out, 'front/theme.js')).includes("key: 'other'") && existsSync(join(out, 'fonts/one.woff2')) && read(join(out, 'privacy.html')) === 'its own', 'the files of the theme are not there');
    // each file that the page and the scripts name is there, with the one stamp, and none is there for nothing
    const named = new Set(['index.html']), links = f => [...read(join(out, f)).matchAll(f.endsWith('.html') ? /(?:src|href)="([^":#]+\.(?:js|css)[^"]*)"/g : /^(?:import|export)\b[^'"\n]*?['"](\.[^'"]+)['"]/gm)].map(m => m[1]);
    for (const f of named) if (/\.(html|js)$/.test(f)) for (const to of links(f)) { ok(to.endsWith(`?v=${stamp}`), `${f}: ${to} has not the stamp ${stamp}`); named.add(join(f, '..', to.replace(/\?.*/, ''))); }
    for (const f of named) ok(existsSync(join(out, f)), `${f} is asked for and not there`); for (const f of all().filter(f => /\.(js|css)$/.test(f))) ok(named.has(f), `${f} is there and nobody asks for it`);
    ok(!existsSync(join(dir, 'dist')) && !existsSync(join(app, 'dist')), 'the build of a theme wrote dist/');
    const before = stamp; writeFileSync(join(theme, 'style.css'), 'body{color:blue}'); ok(go().status === 0 && !read(join(out, 'index.html')).includes(before), 'a new sheet has the stamp of the old one');
    rmSync(join(theme, 'public'), { recursive: true }); go(); ok(read(join(out, 'privacy.html')) === read('privacy.html') && read(join(out, 'index.html')).includes('<title>rdr</title>'), 'with no page about privacy and no name, those of rdr are not there');
  }
  const no = (why, ...args) => { const r = args.length ? spawnSync(process.execPath, [join(app, 'tools/build.mjs'), ...args], { cwd: dir, encoding: 'utf8' }) : go(); ok(r.status !== 0 && why.test(r.stderr), `the build does not say ${why}: ${r.stderr.slice(0, 200)}`); };
  no(/--out/, '--theme', 'theme'); no(/--theme/, '--them', 'theme'); for (const to of ['.', 'theme', 'theme/x', 'node_modules/rdr/x', 'node_modules']) no(/choose another folder/, '--theme', 'theme', '--out', to);
  rmSync(join(theme, 'style.css')); no(/the theme has no style\.css/); ok(existsSync(join(theme, 'tokens.css')) && existsSync(join(app, 'main.js')), 'a build that was refused took files away');
} finally { rmSync(dir, { recursive: true, force: true }); }
ok(existsSync(join(ROOT, 'main.js')), 'the app is gone');
console.log(bad.length ? `look FAILED:\n${bad.join('\n')}` : 'look ok: the theme of rdr is empty, and the app is built with another one from another folder'); if (bad.length) process.exitCode = 1;
