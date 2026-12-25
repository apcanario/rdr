// A tap after a quick stroke. The browser takes a finger that leaves the glass while it moves for a throw, also where nothing scrolls,
// and the next tap then only stops the throw: `pointerup` comes and no `click`. So the button does nothing, up to a second later and more.
//   node tests/front/throw.mjs [git:<commit>|<folder>] [place,...]    real touches in Chromium, on the app as it is, in real time (front.mjs holds time still, and a throw needs time)
// Each place where a finger draws gets quick strokes of three kinds in turn, with one to five fingers, and after each stroke one tap on Dice. Each tap must give its click.
// Then the same with one finger more that rests on a button, on the panel that scrolls or on a slider, and lifts with the others.
//   node tests/front/throw.mjs . open    that finger moves too. The browser gives no click then: taps.js does. Part of the check since 25 Dec 2026
import { browser, pool, SCREENS, serve } from './app.mjs';

// place -> [taps on the view button before it, what the fingers draw on]
const PLACES = { radar: [0, '#cv'], strip: [0, '#strip'], 'touch pad': [1, '#cv'], bloom: [2, '#cv'] }, TIMES = 12, FINGERS = [1, 2, 3, 4, 5];
// three ways of a finger, in px from where it came down, each step in 8 ms: a flick, one that goes out and comes back to where it began, and one that begins with 3 px, too little to count for a finger alone
const STEP = 8, WAYS = { flick: [45, 90, 135], 'there and back': [40, 20, 4, -3], 'a small first step': [3, 7, 11, 16, 20, 24, 28, 32, 36] };
// the finger beside the stroke: where it is, and its way when it moves too: it goes first, in px to the right and down
const BESIDE = { button: ['#reset', [[5, 37], [11, 73], [16, 110]]], scroll: ['#panel', [[4, -25], [8, -50], [11, -75], [15, -100]]], slider: ['.panel input[type=range]', [[5, 14], [9, 28], [14, 41], [18, 55]]] };
const [from, only] = process.argv.slice(2), wait = ms => new Promise(done => setTimeout(done, ms));
const isOpen = only === 'open', places = Object.keys(PLACES).filter(p => !only || isOpen || only.split(',').includes(p));
const jobs = [...(isOpen ? [] : places.flatMap(place => FINGERS.map(fingers => ({ place, fingers })))), ...Object.keys(BESIDE).flatMap(beside => places.map(place => ({ place, fingers: 1, beside })))];

async function play(b, url, { place, fingers, beside }) {
  const [views, spot] = PLACES[place], context = await b.newContext({ ...SCREENS.p390, serviceWorkers: 'block' }), page = await context.newPage(), cdp = await context.newCDPSession(page), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  try {
    await page.goto(url); await page.waitForSelector('#plate', { state: 'attached' });
    for (let i = 0; i < views; i++) await page.evaluate(() => document.querySelector('#view').click());
    // A page that has work to do, as an app that plays on a phone: then more taps are lost, and the red is sure.
    await page.evaluate(() => { window.ups = window.clicks = window.strokes = 0; const dice = document.querySelector('#dice'); dice.addEventListener('pointerup', () => { window.ups++; }); dice.addEventListener('click', () => { window.clicks++; });
      for (const end of ['pointerup', 'pointercancel']) addEventListener(end, e => { if (e.target !== dice) window.strokes++; }, true);
      setInterval(() => { const t = performance.now(); while (performance.now() - t < 12); }, 25); });
    const box = q => page.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }, q), [x, y, w, h] = await box(spot), [dx, dy, dw, dh] = await box('#dice');
    const [there, goes] = BESIDE[beside] ?? [], r = there && await box(there), more = (k = 0) => (r ? [{ id: 1, x: r[0] + r[2] * 0.4 + (k && goes[k - 1][0]), y: r[1] + r[3] * 0.5 + (k && goes[k - 1][1]) }] : []);
    let time = Date.now() / 1000; const send = (type, touchPoints, ms = STEP) => { time = Math.max(time + ms / 1000, Date.now() / 1000); return cdp.send('Input.dispatchTouchEvent', { type, touchPoints, timestamp: time }); };
    // The numbers go in the order in which the fingers land, as on a phone: in another order the browser throws nothing, and no tap is lost
    // the fingers begin beside each other, and go to the right and a little up. The first one stays where it is while the others land: a jump of it would be the first step of the stroke
    const at = (n, k) => Array.from({ length: n }, (_, i) => ({ id: i + 2, x: x + w * (0.1 + 0.09 * i) + k, y: y + h * (fingers > 1 ? 0.35 + 0.12 * i : 0.6) - k * Math.min(6, h / 12) / 45 }));
    const names = Object.keys(WAYS), lost = Object.fromEntries(names.map(k => [k, 0]));
    for (let i = 1; i <= TIMES; i++) {
      if (r) await send('touchStart', more());
      for (let n = 1; n <= fingers; n++) await send('touchStart', [...more(), ...at(n, 0)]);
      if (isOpen) for (let k = 1; k <= goes.length; k++) await send('touchMove', [...more(k), ...at(fingers, 0)]);
      const way = names[i % names.length]; for (const k of WAYS[way]) await send('touchMove', [...more(isOpen ? goes.length : 0), ...at(fingers, k)]);
      await send('touchEnd', []);
      const before = await page.evaluate(() => { window.ups = 0; return window.clicks; });
      await send('touchStart', [{ id: 9, x: dx + dw / 2, y: dy + dh / 2 }], 60); await send('touchEnd', [], 40);
      const up = await page.waitForFunction(() => window.ups === 1, undefined, { timeout: isOpen ? 1500 : 5000 }).catch(e => { if (!isOpen) throw e; }); // the finger was on the button. Beside a finger that scrolls the button may hear nothing at all
      if (!up || !await page.waitForFunction(n => window.clicks > n, before, { timeout: 1500, polling: 10 }).then(() => true, () => false)) lost[way]++;
    }
    const strokes = await page.evaluate(() => window.strokes); const all = (fingers + (r ? 1 : 0)) * TIMES; if (!isOpen && strokes !== all) throw new Error(`${strokes} of ${all} fingers were seen`);
    if (errors.length) throw new Error(errors.join('; '));
    return lost;
  } catch (e) { throw new Error(`${place}, ${fingers} fingers${beside ? `, beside a ${beside}` : ''}: ${e.message}`); } finally { await context.close(); }
}

const t0 = Date.now(), b = await browser(), s = await serve(from);
try {
  if (!jobs.length) throw new Error(`no place ${only}: ${Object.keys(PLACES).join(', ')}`);
  const lost = await pool(jobs, 4, j => play(b, s.url, j)), sum = o => Object.values(o).reduce((m, n) => m + n, 0), all = lost.reduce((m, o) => m + sum(o), 0);
  for (const beside of new Set(jobs.map(j => j.beside))) for (const place of places) for (const way of Object.keys(WAYS)) { const row = jobs.map((j, i) => (j.place === place && j.beside === beside ? `${j.fingers} finger${j.fingers > 1 ? 's' : ''} ${lost[i][way]}` : '')).filter(Boolean);
    if (row.length) console.log(`${place}, ${way}${beside ? `, beside a finger ${isOpen ? 'that goes from' : 'on'} a ${beside}` : ''}: ${row.join(', ')} of ${TIMES / Object.keys(WAYS).length} taps lost`); }
  console.log(`${all ? 'LOST' : 'ok'}: ${all} of ${jobs.length * TIMES} taps after a quick stroke gave no click; ${Math.round((Date.now() - t0) / 1000)} s`);
  process.exitCode = all ? 1 : 0;
} finally { s.close(); await b.close(); }
