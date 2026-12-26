// The way to the privacy page inside the app, which Google Play asks for: a tap and the keys open the published page beside the app, and the app stays as it is.
// The page itself is not asked for: its address is answered here. In the APK Capacitor gives an address of another host to the browser of the phone; tests/page.test.mjs holds what that needs.
//   node tests/front/privacy.mjs [git:<commit>|<folder>]
import { browser, open, serve } from './app.mjs';

const PAGE = 'https://apcanario.github.io/rdr/privacy.html', s = await serve(process.argv[2]), b = await browser(), bad = [];
const ways = { tap: a => a.tap('#privacy'), 'Tab and Enter': async a => { await a.page.focus('#s_dRand'); await a.key('Tab'); await a.key('Enter'); } };
async function one(screen, name, side = 'L') {
  const a = await open(b, s.url, screen), ok = (c, m) => { if (!c) bad.push(`${screen}, ${name}: ${m}`); };
  try {
    await a.page.context().route(PAGE, r => r.fulfill({ contentType: 'text/html', body: 'the privacy page' }));
    await a.tap(`#tabs${side} [data-tab=drum]`); await a.tap('#play'); await a.run(500);
    const l = await a.page.evaluate(() => { const e = document.querySelector('#privacy'); e.scrollIntoView(); const r = e.getBoundingClientRect(); return { text: e.textContent, high: r.height, seen: e.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)) }; });
    ok(l.text === 'Privacy policy', `it says "${l.text}"`); ok(l.high >= 44, `${l.high} px high, a finger needs 44`); ok(l.seen, 'it is not seen');
    const opens = a.page.context().waitForEvent('page', { timeout: 5000 }).catch(() => null); await ways[name](a); const p = await opens;
    ok(p, 'nothing opens'); if (p) { await p.waitForURL(PAGE, { timeout: 5000 }).catch(() => {}); ok(p.url() === PAGE, `it opens ${p.url()}`); }
    ok(a.page.url() === s.url && await a.page.textContent('#play') === 'Stop', 'the app went away or stopped');
  } finally { await a.close(); }
}
try { await Promise.all([one('p390', 'tap'), one('p320', 'tap'), one('port', 'tap'), one('land', 'tap', 'R'), one('desk', 'tap'), one('phonekeys', 'Tab and Enter'), one('desk', 'Tab and Enter', 'R')]); } finally { await b.close(); s.close(); }
console.log(bad.length ? `privacy FAILED:\n${bad.join('\n')}` : 'privacy ok: the link opens the published page, 7 ways');
if (bad.length) process.exitCode = 1;
