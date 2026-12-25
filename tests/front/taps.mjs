// Each tap counts, and counts one time. Real touches and a real mouse in Chromium, in real time, on the app as it is; throw.mjs beside it has the strokes with 1 to 5 fingers.
//   node tests/front/taps.mjs [git:<commit>|<folder>] [way,...]
// Each way is what comes before the tap or goes on beside it. The taps go in turn to a button, a tab, a list and the track of a slider: a click, a click, the open list, the new value. Never two.
// `rolls`: the list is in the panel that still rolls, so a tap there only stops it. `none`: this is no tap, and nothing may answer.
import { browser, pool, SCREENS, serve } from './app.mjs';

const [from, only] = process.argv.slice(2), wait = ms => new Promise(done => setTimeout(done, ms)), ROUNDS = 2;
const SLIDER = '#s_rings', TARGETS = ['#dice', '#tabsL [data-tab=sound]', '#root', '#s_chordLaps'];
const drag = async (r, how = {}) => { const [x, y] = await r.at(how.on ?? SLIDER); await r.stroke([[x, y]], [[[8, -8]], [[20, -22]], [[34, -38]], [[50, -55]]]); };
const beside = (on, way) => async r => { const a = await r.at(on), [x, y, , h] = await r.box('#strip'), b = [x + 60, y + h / 2]; await r.stroke([a, b], [...way.map(p => [p, [0, 0]]), ...[45, 90, 135].map(k => [way.at(-1), [k, 0]])]); };
const WAYS = {
  'alone, with a mouse': { screen: 'desk' },
  'alone': {},
  'while music plays, four times slower': { music: true, slow: 4 },
  'after a quick stroke from a slider that rolls the panel': { before: drag, rolls: true },
  'after such a stroke, while music plays, four times slower': { before: drag, rolls: true, music: true, slow: 4 },
  'four quick taps in a row': { taps: 4 },
  'four quick taps in a row, while another finger rests on the pad': { view: 1, hold: '#cv', taps: 4 },
  'two fingers at one time': { and: '#reset' },
  'on a page that stands still for 0.2 s at each tap': { stall: 200 },
  'on a page that stands still for 0.3 s, a while after a tap beside another finger': { earlier: 1300, stall: 300 },
  'with a move of 12 px, soon after a tap beside another finger': { earlier: 250, goes: [12, 0] },
  'no tap: a finger that rests, beside another one': { hold: '#strip', rest: 600, none: true },
  'no tap: a finger that moves away, beside another one': { hold: '#strip', goes: [0, -30], none: true },
  'after a stroke with a finger that goes from a button': { before: beside('#reset', [[5, 37], [11, 73], [16, 110]]) },
  'after a stroke with a finger that scrolls the panel': { before: beside('#panel', [[4, -25], [8, -50], [11, -75], [15, -100]]) },
  'after a stroke with a finger that goes from a slider': { before: beside(SLIDER, [[5, 14], [9, 28], [14, 41], [18, 55]]) },
  'while another finger rests on the pad': { view: 1, hold: '#cv' },
  'while another finger rests on the strip': { hold: '#strip' },
};

async function play(b, url, name) {
  const { screen = 'p390', view = 0, music, slow, before, hold, rolls, taps = 1, and, stall, rest = 40, goes, none, earlier } = WAYS[name], mouse = screen === 'desk', context = await b.newContext({ ...SCREENS[screen], serviceWorkers: 'block' }), page = await context.newPage(), cdp = await context.newCDPSession(page), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  try {
    await page.goto(url); await page.waitForSelector('#plate', { state: 'attached' });
    for (let i = 0; i < view; i++) await page.evaluate(() => document.querySelector('#view').click());
    if (music) await page.evaluate(() => document.querySelector('#play').click());
    if (slow) await cdp.send('Emulation.setCPUThrottlingRate', { rate: slow });
    await page.evaluate(stall => { window.seen = [];
      const pick = HTMLSelectElement.prototype.showPicker; HTMLSelectElement.prototype.showPicker = function () { window.seen.push(`#${this.id}`); return pick.call(this); };
      addEventListener('mousedown', e => { if (e.target.matches('select') && !e.defaultPrevented) window.seen.push(`#${e.target.id}`); });
      addEventListener('click', e => { if (e.target.matches('button')) window.seen.push(e.target.dataset.tab ? `#tabsL [data-tab=${e.target.dataset.tab}]` : `#${e.target.id}`); });
      addEventListener('input', e => { if (e.target.matches('input') && !window.seen.includes(`#${e.target.id}`)) window.seen.push(`#${e.target.id}`); });
      if (stall) for (const type of ['pointerup', 'touchend']) addEventListener(type, () => { const t = performance.now(); while (performance.now() - t < stall / 2); }); }, stall);
    const box = q => page.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }, q), at = async q => { const [x, y, w, h] = await box(q); return [x + w * 0.4, y + h / 2]; };
    let time = Date.now() / 1000; const send = (type, touchPoints, ms = 8) => { time = Math.max(time + ms / 1000, Date.now() / 1000); return cdp.send('Input.dispatchTouchEvent', { type, touchPoints, timestamp: time }); };
    const stroke = async (starts, steps) => { const pts = k => starts.map(([x, y], i) => ({ id: i + 1, x: x + (k ? k[i][0] : 0), y: y + (k ? k[i][1] : 0) })); for (let n = 1; n <= starts.length; n++) await send('touchStart', pts().slice(0, n)); for (const s of steps) await send('touchMove', pts(s)); await send('touchEnd', []); };
    const lost = {}, twice = {}, targets = taps > 1 || and || none || earlier ? TARGETS.slice(0, 2) : TARGETS;
    for (let i = 0; i < ROUNDS * targets.length; i++) {
      const q = targets[i % targets.length], card = q === '#root' || q === '#s_chordLaps' ? 'harmony' : 'melody';
      await page.evaluate(([t, s, k]) => { document.activeElement?.blur(); document.querySelector('#panel').scrollTop = 0; document.querySelector(`#tabsL [data-tab=${t}]`).click(); const el = document.querySelector(s); if (el.matches('input')) { el.value = k ? 1 : 8; el.dispatchEvent(new Event('input')); } }, [card, q, i % 2]);
      await wait(600); // a throw of before is over
      if (before) await before({ at: s => at(s === SLIDER && card === 'harmony' ? '#s_glide' : s), box, stroke });
      const p = await at(q), held = hold ? [{ id: 1, x: (await at(hold))[0], y: (await at(hold))[1] }] : [];
      if (earlier) { const [x, y] = await at('#strip'), rest = { id: 1, x, y }, tap = { id: 2, x: p[0], y: p[1] }; await send('touchStart', [rest]); await send('touchStart', [rest, tap]); await send('touchEnd', [tap], 40); await wait(130 + (stall ?? 0)); await send('touchEnd', []); await wait(earlier); }
      await page.evaluate(() => { window.seen = []; });
      if (hold) await send('touchStart', held);
      if (mouse) { await page.mouse.move(...p); await page.mouse.down(); await page.mouse.up(); }
      else for (let k = 0; k < taps; k++) {
        const tap = { id: 9 + k, x: p[0], y: p[1] }, more = and ? [{ id: 20, x: (await at(and))[0], y: (await at(and))[1] }] : []; await send('touchStart', [...held, tap], 60); if (and) await send('touchStart', [tap, ...more]);
        if (goes) { tap.x += goes[0]; tap.y += goes[1]; await send('touchMove', [...held, tap]); }
        await send('touchEnd', hold ? [tap] : [], rest);
      }
      const still = none || (rolls && q === '#root'), wants = still ? 0 : taps;
      if (wants) await page.waitForFunction(([s, n]) => window.seen.filter(x => x === s).length >= n, [q, wants], { timeout: 500, polling: 10 }).catch(() => {});
      await wait(200); // one too many would come now
      if (hold) await send('touchEnd', [], 40);
      for (const [s, w] of [[q, wants], ...(and ? [[and, 1]] : [])]) { const n = await page.evaluate(x => window.seen.filter(y => y === x).length, s); if (n < w) lost[s] = (lost[s] ?? 0) + w - n; if (n > w) twice[s] = (twice[s] ?? 0) + n - w; }
      if (q === '#root') { await page.keyboard.press('Escape'); await wait(50); }
    }
    if (errors.length) throw new Error(errors.join('; '));
    return { lost, twice, all: ROUNDS * targets.length * (and ? 2 : taps) };
  } catch (e) { throw new Error(`${name}: ${e.message}`); } finally { await context.close(); }
}

const t0 = Date.now(), b = await browser(), s = await serve(from);
try {
  const names = Object.keys(WAYS).filter(n => !only || only.split(',').some(o => n.startsWith(o))); if (!names.length) throw new Error(`no way ${only}`);
  const got = await pool(names, 4, n => play(b, s.url, n)), sum = o => Object.values(o).reduce((m, n) => m + n, 0), bad = got.reduce((m, g) => m + sum(g.lost) + sum(g.twice), 0);
  const say = (o, w) => Object.entries(o).map(([q, n]) => `, ${q} ${n} ${w}`).join('');
  names.forEach((n, i) => console.log(`${n}: ${sum(got[i].lost)} of ${got[i].all} taps lost${say(got[i].lost, 'lost')}${say(got[i].twice, 'too many')}`));
  console.log(`${bad ? 'LOST' : 'ok'}: ${bad} of ${got.reduce((m, g) => m + g.all, 0)} taps gave no answer, or one too many; ${Math.round((Date.now() - t0) / 1000)} s`);
  process.exitCode = bad ? 1 : 0;
} finally { s.close(); await b.close(); }
