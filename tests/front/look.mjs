// The page with a theme: tests/look/, the drawing that Pedro approved on 30 December 2026, over the named places (rows.js, flat.js, docs/themes.md). In Chromium, with movement ON unless a line says still.
//   node tests/front/look.mjs [a word of the names]
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, sep } from 'node:path';
import { browser, pool, ROOT } from './app.mjs';

const dir = mkdtempSync(join(tmpdir(), 'rdr-look-')), bad = [], only = process.argv[2] ?? '', TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const made = spawnSync(process.execPath, [join(ROOT, 'tools/build.mjs'), '--theme', join(ROOT, 'tests/look'), '--out', join(dir, 'out'), '--name', 'chords'], { cwd: dir, encoding: 'utf8' }); if (made.status) throw new Error(made.stderr);
// the page of rdr stands on the same site, so both have one storage
const server = createServer((q, r) => { const path = new URL(q.url, 'http://x').pathname, own = path.startsWith('/rdr/'), root = own ? ROOT : join(dir, 'out'), f = join(root, (own ? path.slice(4) : path).replace(/\/$/, '/index.html')); try { if (!f.startsWith(root + sep)) throw 0; const b = readFileSync(f); r.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' }); r.end(b); } catch { r.writeHead(path === '/favicon.ico' ? 204 : 404); r.end(); } });
await new Promise(done => server.listen(0, '127.0.0.1', done)); const url = `http://127.0.0.1:${server.address().port}/`, b = await browser();

const phone = (width, height) => ({ viewport: { width, height }, isMobile: true, hasTouch: true }), desk = (width, height) => ({ viewport: { width, height } });
const SCREENS = { 'phone 320': phone(320, 568), 'phone 360': phone(360, 740), 'phone 390': phone(390, 844), 'side 667': phone(667, 375), 'side 932': phone(932, 430), 'tablet 820': phone(820, 1180), 'desk 900': desk(900, 560), 'desk 1280': desk(1280, 800), 'desk 1920': desk(1920, 1080) };
const state = p => p.evaluate(async () => { const at = performance.getEntriesByType('resource').map(e => e.name).find(n => /[^s]\/clock\.js/.test(n)), { C } = await import(at); return { view: C.view, playing: C.playing, T: C.T, bars: C.P.bars.join(''), sel: C.sel && { ...C.sel }, mine: C.mine.length, touches: C.touches.size, seed: C.P.seed, P: { ...C.P, chord: 0 }, scale: C.scaleKey, prog: C.progKey }; });
const jobs = [], test = (name, screen, go, more = {}) => { if (name.includes(only)) jobs.push({ name: `${name}, ${screen}`, screen, go, more }); };
async function run({ name, screen, go, more }) {
  const c = await b.newContext({ colorScheme: 'dark', reducedMotion: 'no-preference', ...SCREENS[screen], ...more }), p = await c.newPage(), touch = !!SCREENS[screen].hasTouch, says = m => bad.push(`${name}: ${m}`); p.setDefaultTimeout(8000);
  p.on('pageerror', e => says(e.message)); p.on('console', m => { if (m.type() === 'error') says(m.text()); });
  const press = async (q, o) => touch ? p.tap(q, o) : p.click(q, o), ok = (v, m) => { if (!v) says(m); }, rest = () => p.waitForFunction(() => document.getAnimations().every(a => a.playState !== 'running'));
  try { await p.goto(url); await p.waitForSelector('.places'); await rest(); await go({ p, c, press, ok, rest, touch, state: () => state(p) }); } catch (e) { says(e.message.split('\n').slice(0, 3).join(' ')); } finally { await c.close(); }
}

// 1. In each group of each view: all in sight, nothing cut, each target 44 px, the picture has room
const GROUPS = ['melody', 'harmony', 'sound', 'fx', 'drum'];
for (const s of Object.keys(SCREENS)) test('the places', s, async ({ p, press, ok, rest }) => {
  for (const view of ['radar', 'bloom']) { if (view === 'bloom') { await press('[data-key=bloom]'); await rest(); }
    for (const g of GROUPS) { await press(`[data-tab=${g}]`); await rest();
      for (const l of await p.evaluate(() => { const out = [], say = m => out.push(m), box = e => e.getBoundingClientRect(), W = innerWidth, H = innerHeight;
        if (document.documentElement.scrollWidth > W || document.documentElement.scrollHeight > H) say('the page is larger than the window');
        for (const q of ['bar', 'work', 'own', 'main', 'second', 'groups', 'tiles']) { const r = box(document.querySelector(`[data-slot=${q}]`)); if (r.left < -.5 || r.right > W + .5 || r.top < -.5 || r.bottom > H + .5 || !r.width || !r.height) say(`${q} is not in the window`); }
        const work = box(document.querySelector('[data-slot=work]')); if (work.height < 150) say(`the picture is ${work.height} px high`);
        for (const e of document.querySelectorAll('.places :is(button, a, input)')) { if (!e.checkVisibility({ visibilityProperty: true }) || e.closest('[data-slot=work]')) continue; const r = box(e); if (r.width < 43.5 || r.height < 43.5) say(`${e.textContent || e.id} is ${r.width.toFixed()} x ${r.height.toFixed()}`); if (e.localName === 'button' && e.scrollWidth > e.clientWidth + 1 && !e.querySelector('.calm')) say(`${e.textContent} is cut`); }
        for (const e of document.querySelectorAll('.places :is(label, output)')) if (e.checkVisibility() && e.scrollWidth > e.clientWidth + 1) say(`${e.textContent} is cut`);
        return out; })) ok(false, `${view}, ${g}: ${l}`); } }
});

// 2. A finger drags over each slider: the bar stays where it is, the value goes one way, and it reaches both ends
for (const s of ['phone 360', 'phone 390', 'desk 1280']) for (const g of [...GROUPS, 'stages']) test('a drag', s, async ({ p, press, ok, rest }) => {
  if (g === 'stages') { await press('[data-key=bloom]'); await rest(); const r = await p.locator('.behind').boundingBox(); await press('.behind [data-el=surface]', { position: { x: r.width / 2, y: await p.evaluate(() => { const c = document.querySelector('.behind'); return c.clientHeight * (1 - (57 - 30) / 58); }) } }); }
  else await press(`[data-tab=${g}]`);
  if (g === 'drum') { for (const [id, v] of [['dSync', 0], ['dOwn', 1]]) { if (await p.locator(`[data-pick=${id}]`).isVisible()) await press(`[data-pick=${id}]`); await press(`[data-item=${id}] [value="${v}"]`); } }
  const ids = await p.evaluate(() => [...document.querySelectorAll('[data-pane]:not([hidden]) .item')].filter(e => e.querySelector('input') && !/** @type {any} */ (document.querySelector(`[data-pick=${e.dataset.item}]`)).hidden).map(e => e.dataset.item)); ok(ids.length >= { melody: 9, harmony: 6, sound: 3, fx: 12, drum: 10, stages: 4 }[g], `only ${ids}`);
  const cdp = await p.context().newCDPSession(p);
  for (const id of ids) { if (await p.locator(`[data-pick=${id}]`).isVisible()) await press(`[data-pick=${id}]`); const q = `[data-item=${id}] input`; await p.locator(q).scrollIntoViewIfNeeded(); await rest();
    const r = await p.locator(q).boundingBox(), y = r.y + r.height / 2, xs = Array.from({ length: 41 }, (_, i) => r.x + 1 + (r.width - 2) * i / 40), got = [];
    const at = (type, x) => SCREENS[s].hasTouch ? cdp.send('Input.dispatchTouchEvent', { type: { down: 'touchStart', move: 'touchMove', up: 'touchEnd' }[type], touchPoints: type === 'up' ? [] : [{ x, y }] }) : type === 'move' ? p.mouse.move(x, y) : type === 'down' ? p.mouse.move(x, y).then(() => p.mouse.down()) : p.mouse.up();
    await at('down', xs[0]); for (const x of xs) { await at('move', x); got.push(await p.evaluate(q => { const e = document.querySelector(q), o = e.parentElement.querySelector('output'), r = e.getBoundingClientRect(); return { v: +e.value, x: r.x, w: r.width, cut: o.scrollWidth > o.clientWidth + 1, text: o.textContent, said: e.getAttribute('aria-valuetext') }; }, q)); } await at('up', 0);
    const [lo, hi] = await p.evaluate(q => { const e = document.querySelector(q); return [+e.min, +e.max]; }, q);
    ok(got.every(o => o.x === got[0].x && o.w === got[0].w), `${id}: the bar moves under the finger, ${[...new Set(got.map(o => `${o.text}: ${o.w.toFixed(1)}`))].join(', ')}`); ok(got.every((o, i) => !i || o.v >= got[i - 1].v), `${id}: it went back, ${got.map(o => o.v)}`); ok(got[0].v === lo && got.at(-1).v === hi, `${id}: from ${got[0].v} to ${got.at(-1).v}, not ${lo} to ${hi}`); ok(got.every(o => !o.cut && o.text === o.said), `${id}: a word is cut, or not the one that is said`); }
});

// 3. Each key of each list sets its list, and stands in sight then
for (const s of ['phone 360', 'desk 1280']) test('the lists', s, async ({ p, press, ok, rest, state }) => {
  for (const [view, tab, id, count] of [['radar', 'harmony', 'root', 12], ['radar', 'harmony', 'scale', 6], ['radar', 'harmony', 'prog', 4], ['bloom', 'harmony', 'bprog', 6], ['bloom', 'harmony', 'border', 6], ['bloom', 'drum', 'dSync', 2], ['bloom', 'drum', 'dOwn', 2]]) {
    if ((await state()).view !== view) await press(`[data-key=${view}]`); await press(`[data-tab=${tab}]`); if (await p.locator(`[data-pick=${id}]`).isVisible()) await press(`[data-pick=${id}]`); await rest(); const keys = `[data-item=${id}] .names > button`, n = await p.locator(keys).count(); ok(n === count, `${id} has ${n} keys, not ${count}`);
    for (let i = 0; i < n; i++) { await p.locator(keys).nth(i).evaluate(e => e.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' })); await p.waitForTimeout(30); await press(`${keys} >> nth=${i}`); const now = await p.evaluate(q => [...document.querySelectorAll(q)].map(e => e.getAttribute('aria-pressed')).indexOf('true'), keys); ok(now === i, `${id}: after a press on ${i}, ${now} is on`); }
    const P = await state(), v = await p.locator(keys).last().getAttribute('value'); ok(String({ root: P.P.root, scale: P.scale, prog: P.prog, bprog: P.P.bProg, border: P.P.bOrder, dSync: P.P.dSync, dOwn: P.P.dOwn }[id]) === v, `${id}: the app did not take ${v}`);
  }
});

// 4. The views, the doors, and a double tap on each of them: the second tap is not for what came
for (const s of ['phone 390', 'side 932', 'desk 1280']) test('the doors', s, async ({ p, press, ok, rest, state, touch }) => {
  const twice = async q => { const r = await p.locator(q).boundingBox(), x = r.x + r.width / 2, y = r.y + r.height / 2; for (let i = 0; i < 2; i++) await (touch ? p.touchscreen.tap(x, y) : p.mouse.click(x, y)); await p.waitForTimeout(450); await rest(); }, focus = () => p.evaluate(() => document.activeElement.dataset.key);
  await press('[data-key=bloom]'); await rest(); ok((await state()).view === 'bloom', 'Bloom does not open'); ok(await p.locator('.front').isHidden(), 'the front is still there'); const was = await state(); await twice('[data-key=pull]'); let now = await state(); ok(now.view === 'radar' && now.bars === was.bars, `a double tap on the pull: ${now.view}, ${now.bars}`);
  await twice('[data-key=menu]'); ok(await p.locator('[data-slot=door]').isVisible(), 'a double tap on the menu does not leave it open'); ok(await focus() === 'done', `the focus is on ${await focus()}`); ok(await p.locator('[data-slot=work]').evaluate(e => e.inert), 'what is under the menu still hears'); ok(await p.locator('[data-key=privacy]').getAttribute('href') === 'privacy.html', 'the link to privacy is another one');
  await twice('[data-key=done]'); ok(await p.locator('[data-slot=door]').isHidden(), 'done does not close the menu'); ok(await focus() === 'menu', `the focus is on ${await focus()}`); now = await state(); ok(now.view === 'radar' && now.bars === was.bars, 'a double tap on done changed the picture');
  await press('[data-key=menu]'); await p.keyboard.press('Escape'); await rest(); ok(await p.locator('[data-slot=door]').isHidden(), 'Escape does not close the menu'); await press('[data-key=pad]'); await rest(); ok((await state()).view === 'pad', 'Pad does not open');
  // Dice hears each tap of a quick row
  const seeds = new Set(); for (let i = 0; i < 4; i++) { await press('[data-key=dice]'); seeds.add((await state()).seed); } ok(seeds.size > 2, `four taps on Dice gave ${seeds.size} patterns`);
});

// 5. What a finger does on the picture: the trigger points where they are drawn, the stage and the voice under it, a note on the pad
for (const s of ['phone 390', 'side 667', 'desk 1280']) test('the picture', s, async ({ p, press, ok, rest, state, touch }) => {
  const front = await p.locator('.front').boundingBox(), R = Math.min(front.width, front.height) / 2 - 24, bars = [...(await state()).bars];
  for (let k = 0; k < 8; k++) { await press('.front [data-part=radar] [data-el=surface]', { position: { x: front.width / 2 + R * Math.sin(k / 4 * Math.PI), y: front.height / 2 - R * Math.cos(k / 4 * Math.PI) } }); bars[k] = bars[k] === '1' ? '0' : '1'; ok((await state()).bars === bars.join(''), `trigger point ${k + 1}: ${(await state()).bars}`);
    const m = await p.locator('[data-el=mark]').nth(k).boundingBox(); ok(Math.abs(m.x + m.width / 2 - front.x - front.width / 2 - R * Math.sin(k / 4 * Math.PI)) < 1.5, `the mark ${k + 1} of the keys is not where it is drawn`); }
  await press('[data-key=bloom]'); await rest(); const lines = await p.locator('.behind').boundingBox();
  for (const [part, stage] of [[.55, 0], [.9, 1]]) { await press('.behind [data-el=surface]', { position: { x: lines.width * part, y: lines.height - 12 } }); const { sel } = await state(); ok(sel?.s === stage && sel.v === -1, `a press at ${part}: ${JSON.stringify(sel)}`); ok(await p.locator('#bup').isVisible() && await p.locator('[data-pick=fine]').isHidden(), 'the keys of the stage are not open'); }
  await press('.behind [data-el=surface]', { position: { x: lines.width * .79, y: lines.height * (1 - (45 - 30) / 58) } }); const { sel } = await state(); ok(sel?.s === 0 && sel.v === 0, `the lowest line: ${JSON.stringify(sel)}`);
  await press('#bup'); ok((await state()).mine === 1, 'an edit made no copy');
  await press('[data-key=pad]'); await rest(); if (touch) { const cdp = await p.context().newCDPSession(p), at = [[.3, .3], [.6, .7]].map(([x, y], id) => ({ id, x: front.x + front.width * x, y: front.y + front.height * y })); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at }); ok((await state()).touches === 2, 'two fingers are not two notes'); await p.evaluate(() => /** @type {any} */ (document.querySelector('[data-key=menu]')).click()); ok((await state()).touches === 0, 'a note goes on under the menu'); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); }
});

// 6. What is saved: each home has its own, and neither reads, changes or deletes that of the other. The page of rdr stands beside it
test('what is saved', 'phone 390', async ({ p, press, ok, rest, state }) => {
  const OLD = JSON.stringify([{ name: 'Planing', key: 'lydian', start: 55, stages: [Array(8).fill(60), Array(8).fill(61)], open: 1 }]), all = () => p.evaluate(() => ({ ...localStorage })); await p.evaluate(m => { localStorage.setItem('rdr.mine', m); }, OLD); await p.reload(); await p.waitForSelector('.places'); ok((await state()).mine === 0, 'it reads what rdr saved');
  await press('[data-key=bloom]'); await rest(); await press('.behind [data-el=surface]', { position: { x: 300, y: 200 } }); await press('#bup'); let now = await all(); ok(now['rdr.mine'] === OLD && Object.keys(now).sort().join() === 'look.chords.mine,rdr.mine', `the storage has ${Object.keys(now)}`);
  await p.reload(); await p.waitForSelector('.places'); await press('[data-key=bloom]'); await press('[data-tab=harmony]'); await rest(); ok(await p.locator('[data-item=bprog] [aria-pressed=true]').textContent() === 'Mine · Line cliché · A minor', 'the edited chords are not open again'); await press('[data-key=reset]'); ok((await state()).P.bProg === 0, 'Reset does not go back');
  const saved = (await all())['look.chords.mine']; await p.goto(`${url}rdr/`); await p.waitForSelector('#plate'); const own = await p.evaluate(() => ({ list: [...document.querySelectorAll('#bprog optgroup option')].map(o => o.textContent).join(), at: /** @type {any} */ (document.querySelector('#bprog')).value, places: !!document.querySelector('.places') })); ok(own.list === 'Mine · Planing · lydian' && own.at === '6' && !own.places, `rdr shows ${JSON.stringify(own)}`); now = await all(); ok(now['look.chords.mine'] === saved && now['rdr.mine'] === OLD, 'the page of rdr changed what the other home saved');
});

// 7. Start, the word in the key, frames while it plays, and none when all is at rest
for (const s of ['phone 390', 'desk 1280']) for (const reducedMotion of ['no-preference', 'reduce']) test(`it plays, ${reducedMotion}`, s, async ({ p, press, ok, state }) => {
  const main = p.locator('[data-slot=main]'); ok(await main.getAttribute('aria-label') === 'Start', 'the key does not say Start'); await press('[data-slot=main]'); await p.waitForFunction(() => document.querySelector('.places').hasAttribute('data-playing')); ok(await main.getAttribute('aria-label') === 'Stop', 'the key does not say Stop'); const T = (await state()).T; await p.waitForTimeout(700); ok((await state()).T > T, 'the time stands');
  await press('[data-key=pad]'); await press('[data-key=bloom]'); await press('[data-key=radar]'); await press('[data-slot=main]'); ok(!(await state()).playing && await main.getAttribute('aria-label') === 'Start', 'it does not stop');
  await p.evaluate(() => { const own = window.requestAnimationFrame; /** @type {any} */ (window).__frames = 0; window.requestAnimationFrame = f => { /** @type {any} */ (window).__frames++; return own(f); }; }); await p.waitForFunction(async () => { const n = /** @type {any} */ (window).__frames; await new Promise(r => setTimeout(r, 300)); return /** @type {any} */ (window).__frames === n; }, undefined, { polling: 50 });
}, { reducedMotion });

// 8. Two fingers do not enlarge the instrument; the window turns while something is open; light and dark
test('it turns', 'phone 390', async ({ p, press, ok, rest }) => { await press('[data-tab=fx]'); await press('[data-pick=space]'); for (const [w, h] of [[844, 390], [1280, 800], [390, 844]]) { await p.setViewportSize({ width: w, height: h }); await rest(); await p.waitForTimeout(100); ok(await p.locator('[data-item=space] input').isVisible(), `Reverb is gone at ${w} x ${h}`); ok(await p.locator('[data-item=tone] input').isVisible() === (w === 1280), `Tone at ${w} x ${h}`); const c = await p.evaluate(() => { const e = /** @type {HTMLCanvasElement} */ (document.querySelector('#cv')); return [e.width, e.clientWidth, e.height, e.clientHeight]; }); ok(c[0] === c[1] && c[2] === c[3], `the canvas is ${c} at ${w} x ${h}`); } });
test('light and dark', 'phone 390', async ({ p, ok }) => { const ink = () => p.evaluate(() => { const c = /** @type {HTMLCanvasElement} */ (document.querySelector('.low canvas')), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let s = ''; for (let i = 0; i < d.length; i += 4) if (d[i + 3] === 255) { s = [...d.slice(i, i + 3)].join(); break; } return `${s} ${document.querySelector('meta[name=theme-color]').getAttribute('content')}`; }), was = await ink(); await p.emulateMedia({ colorScheme: 'light' }); await p.waitForTimeout(100); const now = await ink(); ok(was.endsWith('#19191a') && now.endsWith('#e6e5e1') && was.split(' ')[0] !== now.split(' ')[0], `the colours: ${was}, then ${now}`); });
test('high contrast', 'phone 390', async ({ p, ok }) => { ok(await p.evaluate(() => getComputedStyle(document.querySelector('[data-tab=melody]')).outlineStyle) === 'solid', 'what is on has no mark'); }, { forcedColors: 'active' });

// 9. Keys: Tab reaches each place, the groups go with the arrows, and a tap after a quick stroke on a row is not lost
test('the keys', 'desk 1280', async ({ p, ok, state }) => { const seen = new Set(); for (let i = 0; i < 40; i++) { await p.keyboard.press('Tab'); seen.add(await p.evaluate(() => document.activeElement.closest('[data-slot]')?.getAttribute('data-slot') + (document.activeElement.closest('[data-part=radar]') ? ' radar' : ''))); } for (const s of ['bar-start', 'work radar', 'own', 'tiles', 'groups', 'second', 'main']) ok(seen.has(s), `Tab does not reach ${s}: ${[...seen]}`); await p.focus('[data-tab=melody]'); await p.keyboard.press('ArrowDown'); ok(await p.evaluate(() => /** @type {any} */ (document.activeElement).dataset.tab) === 'harmony' && await p.locator('[data-item=root]').isVisible(), 'the arrow down does not go to Harmony'); await p.focus('[data-key=pull]'); await p.keyboard.press('Enter'); ok((await state()).view === 'bloom', 'Enter on the pull does nothing'); });
for (const q of ['[data-slot=tiles] .names:visible', '[data-slot=groups] .names', '.front [data-part=radar] [data-el=surface]', '.low']) test(`a tap after a stroke on ${q}`, 'phone 360', async ({ p, press, ok, state }) => { const cdp = await p.context().newCDPSession(p), r = await p.locator(q).first().boundingBox(); let lost = 0; for (let i = 0; i < 6; i++) { const was = (await state()).seed, y = r.y + r.height / 2, way = i % 2 ? -1 : 1; await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 180, y }] }); for (let d = 1; d < 5; d++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 180 + way * d * 25, y }] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await press('[data-key=dice]'); await p.waitForTimeout(120); if ((await state()).seed === was) lost++; } ok(lost === 0, `${lost} of 6 taps lost`); });

const t0 = performance.now(); try { await pool(jobs, 8, run); } finally { await b.close(); server.close(); rmSync(dir, { recursive: true, force: true }); }
console.log(bad.length ? `look FAILED, ${bad.length}:\n${bad.join('\n')}` : `look ok: ${jobs.length} ways through the page with a theme, ${((performance.now() - t0) / 1000).toFixed()} s`); if (bad.length) process.exitCode = 1;
