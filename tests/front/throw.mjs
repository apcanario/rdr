// A tap after a quick stroke. The browser takes a finger that leaves the glass while it moves for a throw, also where nothing scrolls,
// and the next tap then only stops the throw: `pointerup` comes and no `click`. So the button does nothing, up to a second later and more.
//   node tests/front/throw.mjs [git:<commit>] [stroke,...]    real touches in Chromium, on the app as it is, in real time (front.mjs holds time still, and a throw needs time)
// Each place where a finger draws gets quick strokes of two kinds in turn, with one to five fingers, and after each stroke one tap on Dice. Each tap must give its click.
import { browser, pool, SCREENS, serve } from './app.mjs';

// place -> [taps on the view button before it, what the fingers draw on]
const PLACES = { radar: [0, '#cv'], strip: [0, '#strip'], 'touch pad': [1, '#cv'], bloom: [2, '#cv'] }, TIMES = 8, FINGERS = [1, 2, 3, 4, 5];
// two ways of a finger, in px from where it came down, each step in 8 ms: a flick, and one that goes out and comes back to where it began
const STEP = 8, WAYS = { flick: [45, 90, 135], 'there and back': [40, 20, 4, -3] };
const [from, only] = process.argv.slice(2), wait = ms => new Promise(done => setTimeout(done, ms));
const jobs = Object.keys(PLACES).filter(p => !only || only.split(',').includes(p)).flatMap(place => FINGERS.map(fingers => ({ place, fingers })));

async function play(b, url, { place, fingers }) {
  const [views, spot] = PLACES[place], context = await b.newContext({ ...SCREENS.p390, serviceWorkers: 'block' }), page = await context.newPage(), cdp = await context.newCDPSession(page), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  try {
    await page.goto(url); await page.waitForSelector('#plate', { state: 'attached' });
    for (let i = 0; i < views; i++) await page.evaluate(() => document.querySelector('#view').click());
    // A page that has work to do, as an app that plays on a phone: then more taps are lost, and the red is sure.
    await page.evaluate(() => { window.ups = window.clicks = window.strokes = 0; const dice = document.querySelector('#dice'); dice.addEventListener('pointerup', () => { window.ups++; }); dice.addEventListener('click', () => { window.clicks++; });
      addEventListener('touchend', e => { if (e.target !== dice) window.strokes += e.changedTouches.length; }, { capture: true, passive: true });
      setInterval(() => { const t = performance.now(); while (performance.now() - t < 12); }, 25); });
    const box = q => page.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }, q), [x, y, w, h] = await box(spot), [dx, dy, dw, dh] = await box('#dice');
    let time = Date.now() / 1000; const send = (type, touchPoints, ms = STEP) => { time = Math.max(time + ms / 1000, Date.now() / 1000); return cdp.send('Input.dispatchTouchEvent', { type, touchPoints, timestamp: time }); };
    // the fingers begin beside each other, and go to the right and a little up
    const at = (n, k) => Array.from({ length: n }, (_, i) => ({ id: i + 1, x: x + w * (0.1 + 0.09 * i) + k, y: y + h * (n > 1 ? 0.35 + 0.12 * i : 0.6) - k * Math.min(6, h / 12) / 45 }));
    const names = Object.keys(WAYS), lost = Object.fromEntries(names.map(k => [k, 0]));
    for (let i = 1; i <= TIMES; i++) {
      for (let n = 1; n <= fingers; n++) await send('touchStart', at(n, 0));
      const way = names[i % names.length]; for (const k of WAYS[way]) await send('touchMove', at(fingers, k));
      await send('touchEnd', []);
      const before = await page.evaluate(() => window.clicks);
      await send('touchStart', [{ id: 9, x: dx + dw / 2, y: dy + dh / 2 }], 60); await send('touchEnd', [], 40);
      await page.waitForFunction(n => window.ups === n, i, { timeout: 5000 }); // the finger was on the button
      if (!await page.waitForFunction(n => window.clicks > n, before, { timeout: 1500, polling: 10 }).then(() => true, () => false)) lost[way]++;
    }
    const strokes = await page.evaluate(() => window.strokes); if (strokes !== fingers * TIMES) throw new Error(`${strokes} of ${fingers * TIMES} fingers were seen`);
    if (errors.length) throw new Error(errors.join('; '));
    return lost;
  } catch (e) { throw new Error(`${place}, ${fingers} fingers: ${e.message}`); } finally { await context.close(); }
}

const t0 = Date.now(), b = await browser(), s = await serve(from);
try {
  if (!jobs.length) throw new Error(`no place ${only}: ${Object.keys(PLACES).join(', ')}`);
  const lost = await pool(jobs, 4, j => play(b, s.url, j)), sum = o => Object.values(o).reduce((m, n) => m + n, 0), all = lost.reduce((m, o) => m + sum(o), 0);
  for (const place of new Set(jobs.map(j => j.place))) for (const way of Object.keys(WAYS)) console.log(`${place}, ${way}: ${jobs.map((j, i) => (j.place === place ? `${j.fingers} finger${j.fingers > 1 ? 's' : ''} ${lost[i][way]}` : '')).filter(Boolean).join(', ')} of ${TIMES / 2} taps lost`);
  console.log(`${all ? 'LOST' : 'ok'}: ${all} of ${jobs.length * TIMES} taps after a quick stroke gave no click; ${Math.round((Date.now() - t0) / 1000)} s`);
  process.exitCode = all ? 1 : 0;
} finally { s.close(); await b.close(); }
