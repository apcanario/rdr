// Three faults that a fresh player met (row RD-3): two fingers zoomed the page beside the pad, an edited progression was gone from view after a reload, and the page jumped on a desk while it loaded.
//   node tests/front/player.mjs [git:<commit>|<folder>]
// Two fingers of the browser's own test input are no real fingers: this proves what the page allows, not how a phone feels.
import { browser, open, SCREENS, serve } from './app.mjs';

const s = await serve(process.argv[2]), b = await browser(), bad = [], ok = (c, m) => { if (!c) bad.push(m); };
let count = 0;

// 1. Two fingers spread, each from its own place. The instrument (the picture, the strip, the rows of Play and of the tabs, the sliders) stays; on the words of the settings it still enlarges the page, for a person who needs that.
const middle = (q, i = 0) => [q, i];
const STAY = { 'the row of Play': [middle('#play'), middle('#reset')], 'the two ends of Play': [['#play', 0, 0.3], ['#play', 0, 0.7]], 'the tabs': [['#tabsL [role=tab]', 1], ['#tabsL [role=tab]', 3]],
  'Play and a tab': [middle('#play'), ['#tabsL [role=tab]', 3]], 'the pad': [['#plate', 0, 0.3], ['#plate', 0, 0.6]], 'the pad and View': [['#plate', 0, 0.3], middle('#view')], 'the pad and Play': [middle('#plate'), middle('#play')],
  'the strip': [['#strip', 0, 0.3], ['#strip', 0, 0.7]], 'two sliders': [middle('#s_rings'), middle('#s_spread')], 'a tab and a word': [['#tabsL [role=tab]', 1], middle('.sl label', 1)] };
const GROW = { 'the words of the settings': [middle('.sl label', 0), middle('.sl label', 3)] };
async function spread(screen, name, ends, grows) {
  const c = await b.newContext(SCREENS[screen]), p = await c.newPage(), cdp = await c.newCDPSession(p);
  try {
    await p.goto(s.url); await p.waitForSelector('#plate');
    if (/pad/.test(name)) { await p.tap('#view'); await p.tap('#play'); }
    const at = await p.evaluate(all => all.map(([q, i, x = 0.5]) => { const r = document.querySelectorAll(q)[i].getBoundingClientRect(); return { x: r.x + r.width * x, y: r.y + r.height / 2 }; }), ends);
    const send = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints }), [l, r] = at[0].x <= at[1].x ? at : [at[1], at[0]];
    const points = d => [{ id: 1, x: l.x - d, y: l.y - d }, { id: 2, x: r.x + d, y: r.y + d }];
    await send('touchStart', points(0).slice(0, 1)); await send('touchStart', points(0));
    const held = () => p.evaluate(async () => (await import(new URL('clock.js', location))).C.touches.size);
    if (name === 'the pad') ok(await held() === 2, `${screen}, ${name}: ${await held()} notes sound, not 2`);
    for (let d = 4; d <= (grows ? 24 : 80); d += 4) { await send('touchMove', points(d)); await p.waitForTimeout(8); }
    if (name === 'the pad') ok(await held() === 2, `${screen}, ${name}: ${await held()} notes sound after the spread, not 2`);
    if (/pad/.test(name)) ok(await p.textContent('#play') === 'Stop', `${screen}, ${name}: the music stopped`);
    await send('touchEnd', []); await p.waitForTimeout(150);
    const scale = await p.evaluate(() => visualViewport.scale); count++;
    ok(grows ? scale > 1.1 : scale === 1, `${screen}, two fingers on ${name}: the page is ${scale.toFixed(2)} times as large`);
    if (!grows) return;
    // the way back: one finger on the tabs moves the enlarged page, and two on the words make it small again. The test input counts in pixels of the page, from the corner that is seen
    const look = () => p.evaluate(() => { const v = visualViewport, on = q => { const r = document.querySelector(q).getBoundingClientRect(); return { x: r.x + r.width / 2 - v.offsetLeft, y: r.y + r.height / 2 - v.offsetTop }; }; return { left: v.offsetLeft, top: v.offsetTop, scale: v.scale, wide: v.width, high: v.height, tab: [...document.querySelectorAll('#tabsL [role=tab]')].map((_, i) => on(`#tabsL [role=tab]:nth-child(${i + 1})`)) }; });
    const was = await look(), t = was.tab.find(q => q.x > 0 && q.y > 0 && q.x < was.wide && q.y < was.high);
    if (t) { for (const way of [-1, 1]) { await send('touchStart', [{ id: 1, ...t }]); for (let d = 10; d <= 60; d += 10) await send('touchMove', [{ id: 1, x: t.x + way * d, y: t.y + way * d }]); await send('touchEnd', []); await p.waitForTimeout(400); const now = await look(); if (now.left !== was.left || now.top !== was.top) break; if (way === 1) ok(false, `${screen}: one finger on a tab does not move the enlarged page`); } }
    else ok(screen === 'land', `${screen}: no tab is in the enlarged page`);   // a tablet has its tabs at the foot, far from the words
    const w = await p.evaluate(() => { const v = visualViewport; return [...document.querySelectorAll('.sl label')].filter(e => { const r = e.getBoundingClientRect(); return e.checkVisibility() && document.elementFromPoint(r.right - 8, r.y + r.height / 2) === e; }).map(e => { const r = e.getBoundingClientRect(); return { x: r.right - 8 - v.offsetLeft, y: r.y + r.height / 2 - v.offsetTop }; }).filter(q => q.x > 0 && q.y > 0 && q.x < v.width && q.y < v.height); }), [m, n] = [w[0], w.at(-1)], half = { x: (m.x + n.x) / 2, y: (m.y + n.y) / 2 };
    const near = k => [m, n].map((q, i) => ({ id: i + 1, x: half.x + (q.x - half.x) * k, y: half.y + (q.y - half.y) * k }));
    ok(w.length > 1, `${screen}: no two words are seen in the enlarged page`); await send('touchStart', near(1)); for (let k = 0.95; k > 0.1; k -= 0.05) { await send('touchMove', near(k)); await p.waitForTimeout(8); } await send('touchEnd', []); await p.waitForTimeout(200);
    const end = (await look()).scale; ok(end < 1.05, `${screen}: two fingers on the words do not make the page small again, ${end.toFixed(2)}`);
  } finally { await c.close(); }
}

// 2. After a reload the list of the bloom side stands on the progression that was edited. What was saved before this row opens as it did.
const flat = n => Array.from({ length: 2 }, () => Array(8).fill(n)), OLD = [{ name: 'Planing', key: 'lydian', start: 55, stages: flat(60) }, { name: 'ii-V-I', key: 'C major', start: 60, stages: flat(62) }];
const shown = a => a.page.evaluate(() => { const l = document.querySelector('#bprog'); return l.selectedOptions[0].textContent; });
const stored = a => a.page.evaluate(() => localStorage.getItem('rdr.mine'));
const bloom = async a => { await a.tap('#view'); await a.tap('#view'); await a.tap('#tabsL [data-tab=harmony]'); };
const choose = (a, v) => a.page.selectOption('#bprog', String(v)), edit = async a => { await a.tap('#cv', [0.55, 0.97]); await a.tap('#bup'); };
const BACK = {
  'an edited one': { go: async a => { await choose(a, 3); await edit(a); }, is: 'Mine · Planing · lydian' },
  'the first of two': { go: async a => { await choose(a, 3); await edit(a); await choose(a, 4); await edit(a); await choose(a, 6); }, is: 'Mine · Planing · lydian' },
  'one of before, chosen': { saved: OLD, go: a => choose(a, 7), is: 'Mine · ii-V-I · C major' },
  'before, none chosen': { saved: OLD, go: async () => {}, is: 'Line cliché · A minor', same: true },
  'then a built-in one': { go: async a => { await edit(a); await choose(a, 2); }, is: 'Line cliché · A minor' },
  'then Reset': { go: async a => { await choose(a, 3); await edit(a); await a.tap('#reset'); }, is: 'Line cliché · A minor' },
  'a broken one before it': { saved: [{ name: 'broken' }, ...OLD], go: a => choose(a, 7), is: 'Mine · ii-V-I · C major' },
  // another page saved one more after this one was opened: a choice here must not throw that away
  'saved by another page': { saved: OLD, go: async a => { await a.page.evaluate(m => localStorage.setItem('rdr.mine', m), JSON.stringify([...OLD, { ...OLD[0], name: 'Other' }])); await choose(a, 7); }, is: 'Mine · ii-V-I · C major', has: 'Other' },
  'nothing edited': { go: a => choose(a, 2), is: 'Line cliché · A minor', empty: true },
};
async function back(name, { saved, go, is, same, has, empty }) {
  const a = await open(b, s.url, 'p390', { saved: saved && JSON.stringify(saved) });
  try {
    await bloom(a); await go(a); const text = await stored(a); await a.reload(); await bloom(a); const now = await shown(a); count++;
    ok(now === is, `reload, ${name}: the list says "${now}", not "${is}"`);
    if (same) ok(text === JSON.stringify(saved), `reload, ${name}: the storage changed`);
    if (has) ok(text.includes(has), `reload, ${name}: "${has}" is gone`);
    if (empty) ok(text === null, `reload, ${name}: something is stored`);
  } finally { await a.close(); }
}

// 3. Nothing that is seen moves while the page loads, with files that come at once and with late ones. The number is the browser's own, the sum of its layout shifts.
async function still(screen, late) {
  const c = await b.newContext(SCREENS[screen]), p = await c.newPage();
  try {
    if (late) await p.route(/\.(js|css|woff2)(\?.*)?$/, async r => { await new Promise(done => setTimeout(done, late)); await r.continue().catch(() => {}); });
    await p.addInitScript(() => { window.__moved = 0; new PerformanceObserver(l => { for (const e of l.getEntries()) window.__moved += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
    await p.goto(s.url); await p.waitForSelector('#plate'); await p.waitForTimeout(700);
    const moved = await p.evaluate(() => window.__moved); count++;
    ok(moved === 0, `${screen}, files ${late} ms late: the page moves while it loads, ${moved.toFixed(2)}`);
    ok(await p.locator('#play').isVisible(), `${screen}: Play is not seen`);
  } finally { await c.close(); }
}

try {
  for (const screen of ['p390', 'land']) { for (const [n, e] of Object.entries(STAY)) await spread(screen, n, e, false); for (const [n, e] of Object.entries(GROW)) await spread(screen, n, e, true); }
  for (const [n, x] of Object.entries(BACK)) await back(n, x);
  for (const screen of ['desk', 'desk2', 'port', 'land', 'p390', 'side']) for (const late of [0, 300]) await still(screen, late);
} finally { await b.close(); s.close(); }
console.log(bad.length ? `player FAILED, ${bad.length}:\n${bad.join('\n')}` : `player ok: ${count} cases, no zoom beside the pad, the edited progression is back, nothing moves while it loads`);
if (bad.length) process.exitCode = 1;
