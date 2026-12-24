// What the app gives in a long run: each note and each thump with its time, its pitch, its loudness and its length; where the held voices are;
// a sum of every call to the audio with its time; the vibrations, the screen lock, and each frame of the canvas (when, its size, all that is drawn).
// Time and chance are held by still.js, so a run is the same each time. record/run.txt.gz is the answer of the app of main.
// The idea and the tail of this file are from apcanario/esc test/front/run.mjs, commit 070c8f4; the runs and the words are rdr's own.
import { createHash } from 'node:crypto';
import { open, pool } from './app.mjs';

const sha = x => createHash('sha256').update(x).digest('hex').slice(0, 10), rim = k => [0.5 + 0.46 * Math.sin(k * Math.PI / 4), 0.5 - 0.46 * Math.cos(k * Math.PI / 4)];
const tab = (r, t) => r.tap(`#tabsL [data-tab=${t}]`), view = async (r, n) => { for (let i = 0; i < n; i++) await r.tap('#view'); }, bloom = async r => { await view(r, 2); await tab(r, 'harmony'); };
const LOUD = { drum: 0.8, dHits: 5, dRand: 0.7, duck: 0.6, dPunch: 0.7, noise: 0.4, waves: 0.8, wlen: 5, echo: 0.4, wobble: 0.5, sweep: 0.6 };
export const RUNS = [
  { name: 'radar: seed 2, as it comes, a minute', go: async r => { await r.tap('#play'); await r.wait(60000); await r.tap('#play'); await r.wait(1000); } },
  { name: 'radar: five seeds, all rings, drift, no grid, half of the notes', go: async r => { await r.give({ rings: 9, maxDots: 4, drift: 0.65, grid: 0, probability: 0.5, spread: 1, loop: 6, len: 1.2, gap: 0.5, span: 4 }); await r.tap('#cv', rim(3)); await r.tap('#play'); for (let i = 0; i < 5; i++) { await r.wait(7000); await r.tap('#dice'); } } },
  { name: 'radar: the drum with the rings, then at its own tempo, own effects', go: async r => { await r.give(LOUD); await tab(r, 'drum'); await r.tap('#play'); await r.wait(12000); await r.tap('#dSync'); await r.give({ dBpm: 133 }); await r.wait(12000); await r.tap('#dOwn'); await r.give({ dDrive: 0.5, dHits: 32, dRand: 0 }); await r.wait(6000); await r.tap('#dSync'); await r.wait(6000); } },
  { name: 'radar: the loop moves while it plays', go: async r => { await r.tap('#play'); for (const loop of [3, 2, 40, 13, 2, 8]) { await r.give({ loop, drum: 1 }); await r.wait(4321); } } },
  { name: 'radar: more notes than voices', go: async r => { await r.give({ rings: 12, maxDots: 4, len: 6, loop: 2, grid: 4 }); for (const k of [1, 2, 4, 6]) await r.tap('#cv', rim(k)); await r.tap('#play'); await r.wait(12000); } },
  { name: 'harmony: each list and range by hand, with music', go: async r => { await tab(r, 'harmony'); await r.give({ loop: 2, chordLaps: 2 }); await r.tap('#play'); await r.wait(9000); for (const [s, v] of [['#root', 3], ['#scale', 'dorian'], ['#prog', 'i · iv'], ['#scale', 'majorPent'], ['#root', 11]]) { await r.choose(s, v); await r.wait(2500); } await r.give({ hCentre: 70, hSpan: 5, hGap: 1 }); await r.wait(3000); await r.give({ glide: 0, chordLaps: 1 }); await r.wait(7000); await r.tap('#reset'); await r.wait(5000); } },
  { name: 'bloom: the rings over it, each progression, the saw', go: async r => { await bloom(r); await r.give({ loop: 2, stageLaps: 2 }); await r.tap('#rover'); await r.tap('#saw'); await r.tap('#play'); for (let i = 0; i < 6; i++) { await r.choose('#bprog', i); await r.wait(6000); } await r.tap('#saw'); await r.wait(2000); } },
  { name: 'bloom: silent rings, each order, a seed, an edit', go: async r => { await bloom(r); await r.give({ loop: 2, stageLaps: 3, bGlide: 6, stagger: 1 }); await r.tap('#play'); for (const o of ['together', 'random', 'high to low']) { await r.choose('#border', o); await r.wait(7000); } await r.tap('#dice'); await r.wait(4000); await r.tap('#cv', [0.55, 0.97]); await r.tap('#bup'); await r.tap('#bcopy'); await r.wait(7000); await r.tap('#unison'); await r.wait(3000); } },
  { name: 'pad: one finger over the notes, with music and the drum', go: async r => { await r.give(LOUD); await tab(r, 'harmony'); await view(r, 1); await r.tap('#play'); await r.wait(5000); await r.slide('#cv', Array.from({ length: 40 }, (_, i) => [0.1 + i * 0.02, 0.5 + 0.45 * Math.sin(i / 4)]), 35); await r.wait(3000); } },
  { name: 'pad: silent, two fingers, then five', go: async r => { await view(r, 1); await r.many('#cv', [[0.2, 0.8], [0.6, 0.3]], 1500); await r.wait(1500); await r.many('#cv', [[0.1, 0.9], [0.3, 0.7], [0.5, 0.5], [0.7, 0.3], [0.9, 0.1]], 400); await r.wait(1000); } },
  { name: 'around the three views with music', go: async r => { await r.give({ loop: 3 }); await r.tap('#play'); for (let i = 0; i < 7; i++) { await r.wait(3000); await r.tap('#view'); } } },
  { name: 'a busy page: the timers are late', go: async r => { await r.give({ loop: 2, ...LOUD }); await r.tap('#play'); await r.wait(3000); for (const ms of [120, 290, 310, 700, 3000]) { await r.late(ms); await r.wait(1500); } } },
  { name: 'a tab in the background and back', go: async r => { await r.give({ loop: 2, ...LOUD }); await r.tap('#play'); await r.wait(3000); await r.behind(true); await r.wait(9000); await r.behind(false); await r.wait(3000); await r.behind(true); await r.tap('#play'); await r.wait(2000); await r.behind(false); await r.wait(1000); } },
  { name: 'a phone call: the audio clock stands', go: async r => { await r.give({ loop: 2, ...LOUD }); await r.tap('#play'); await r.wait(4000); await r.call(true); await r.wait(5000); await r.call(false); await r.wait(4000); await r.call(true); await r.tap('#play'); await r.tap('#play'); await r.wait(1000); await r.call(false); await r.wait(4000); } },
  { name: 'on and off fast', go: async r => { for (let i = 0; i < 13; i++) await r.click('#play', 20 + 33 * i); await r.wait(3000); await r.tap('#play'); await r.wait(1000); } },
  { name: 'the screen lock comes late', broken: 'late lock', go: async r => { await r.click('#play', 100); await r.click('#play', 1000); for (let i = 0; i < 3; i++) await r.click('#play', 50); await r.wait(1000); await r.click('#play', 500); } },
  { name: 'a finger and the music start and stop the frames', go: async r => { await view(r, 1); for (let i = 0; i < 3; i++) { await r.many('#cv', [[0.3, 0.3 + i / 5]], 100); await r.wait(200); await r.click('#play', 50); await r.many('#cv', [[0.5, 0.5]], 60); await r.click('#play', 50); } await r.wait(500); } },
  { name: 'a phone that turns, and the same size again after each view', go: async r => { await r.tap('#play'); await r.wait(1000); await r.turn(844, 390); await r.turn(1180, 820); await r.turn(390, 844); for (let i = 0; i < 4; i++) { await r.tap('#view'); await r.resize(); await r.wait(500); } await r.tap('#view'); await r.tap('#play'); await r.turn(360, 740); await r.wait(500); } },
  { name: 'a phone with 2.625 pixels', screen: 'p412', go: async r => { await r.tap('#play'); await r.wait(2000); await view(r, 2); await r.wait(1000); await r.turn(412, 800); await r.wait(300); } },
  { name: 'low motion', low: true, go: async r => { await r.tap('#play'); await r.wait(5000); await r.tap('#play'); await r.wait(300); } },
  { name: 'three minutes, all sounds', go: async r => { await r.give({ ...LOUD, rings: 7, maxDots: 3, drift: -0.3, probability: 0.8, chordLaps: 3 }); await r.tap('#play'); await r.behind(true); await r.beat(180000); await r.behind(false); await r.wait(1000); } },
];

// ---- the log as lines ----
const at = ms => (ms / 1000).toFixed(3), five = v => +(+v).toFixed(5);
/** Each note and each thump that the calls make: [the time of the call, the line]. */
function sounds(calls) {
  const out = [], by = new Map(), get = id => { if (!by.has(id)) by.set(id, []); return by.get(id); };
  for (const [, text, t] of calls) { const m = /^(\w+?\d+)\.(.*)$/.exec(text); if (m) get(m[1]).push([m[2], t]); }
  const num = id => +/\d+$/.exec(id)[0], args = (id, re) => (by.get(id) ?? []).map(([x]) => re.exec(x)).filter(Boolean).map(m => m.slice(1).map(Number));
  for (const [id, list] of by) { if (!id.startsWith('Oscillator')) continue; const n = num(id), t = list[0][1];
    const one = list.map(([x]) => /^frequency\.value=(.*)$/.exec(x)).find(Boolean), env = `Gain${n + 3}`, up = args(env, /^gain\.exponentialRampToValueAtTime\((.*),(.*)\)$/), on = args(env, /^gain\.setValueAtTime\((.*),(.*)\)$/);
    if (list[0][0] === 'type=triangle' && one && up.length === 2) { out.push([t, `note ${five(one[1])} Hz at ${on[0][1]} loud ${up[0][0]} until ${up[1][1]}`]); continue; }
    const drop = args(id, /^frequency\.setValueAtTime\((.*),(.*)\)$/)[0], hit = args(`Gain${n + 4}`, /^gain\.exponentialRampToValueAtTime\((.*),(.*)\)$/);
    if (drop && hit.length === 2 && args(id, /^frequency\.exponentialRampToValueAtTime\((52),/).length) out.push([t, `thump ${drop[0]} Hz at ${drop[1]} loud ${hit[0][0]} until ${hit[1][1]}`]); }
  return out;
}
function tell(log, voices) {
  const out = [], of = k => log.filter(l => l[0] === k), calls = of('audio');
  out.push(...sounds(calls).map(([t, l]) => `    ${at(t)} ${l}`));
  if (calls.length) { const times = [...new Set(calls.map(l => l[2]))]; out.push(`    audio ${calls.length} calls at ${times.length} times, from ${at(times[0])} to ${at(times.at(-1))}, ${sha(calls.map(l => `${l[2]} ${l[1]}`).join('\n'))}`); }
  if (voices) out.push(`    ${voices}`);
  for (const k of ['buzz', 'wake', 'stored', 'error']) for (const l of of(k)) out.push(`    ${at(l[2])} ${k} ${k === 'stored' ? sha(l[1]) : l[1]}`);
  const f = of('frame'), kinds = [...new Set(f.map(l => l[1].split(' ').slice(0, 2).join(' ')))];
  for (const k of kinds) { const g = f.filter(l => l[1].startsWith(`${k} `)); out.push(`    frames ${k}: ${g.length}, from ${at(g[0][2])} to ${at(g.at(-1)[2])}, times ${sha(g.map(l => l[2]).join())}, drawn ${sha(g.map(l => l[1]).join())}`); }
  return out;
}
async function one(b, url, { name, go, screen = 'p390', ...how }) {
  const a = await open(b, url, screen, { ...how, script: 'window.__stamp = true;' }), out = [`## run: ${name}`];
  // where the eight voices and the bass are, and how far the turns are: the clock of the app says it
  const held = () => a.page.evaluate(async () => { const c = window.__clock; return `at turn ${+c.C.T.toFixed(6)}, the voices at ${c.padNow(c.C.T).map(v => +v.toFixed(4)).join(' ')}`; });
  const after = async (text, ms) => { await a.run(ms); out.push(`- ${text}`, ...tell(await a.log(), await held())); }, still = (f, ...x) => a.page.evaluate(([k, v]) => window.__still[k](...v), [f, x]);
  const frames = () => a.page.evaluate(() => window.__still.frames()), touch = (type, touchPoints) => a.cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
  const r = { tap: async (s, p, ms = 400) => { await a.tap(s, p); await after(`tap ${s}${p ? ` at ${p.map(five)}` : ''}`, ms); }, wait: ms => after(`wait ${ms / 1000} s`, ms),
    // with no finger: a real tap close to another one is sometimes a gesture for the browser, and then there is no click
    click: async (s, ms) => { await a.page.evaluate(q => document.querySelector(q).click(), s); await after(`click ${s}`, ms); },
    beat: async ms => { for (let left = ms; left > 0; left -= 60000) await after('a minute', Math.min(left, 60000)); },
    give: async set => { await a.page.evaluate(o => { for (const [k, v] of Object.entries(o)) { const i = document.querySelector(`#s_${k}`); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); } }, set); await after(`the ranges at ${Object.entries(set).map(x => x.join(' ')).join(', ')}`, 0); },
    choose: async (s, v) => { await a.page.selectOption(s, String(v)); await frames(); await after(`choose ${v} in ${s}`, 400); },
    slide: async (s, points, ms) => { await a.down(s, points[0]); await after(`a finger on ${s}`, ms); for (const p of points.slice(1)) { await a.move(s, p); await a.run(ms); } await after(`it goes over ${points.length} places`, 0); await a.up(); await after('let go', 1000); },
    many: async (s, points, ms) => { const box = await a.page.evaluate(q => { const b = document.querySelector(q).getBoundingClientRect(); return [b.x, b.y, b.width, b.height]; }, s), list = points.map(([x, y], id) => ({ x: box[0] + box[2] * x, y: box[1] + box[3] * y, id }));
      for (let i = 1; i <= list.length; i++) { await touch('touchStart', list.slice(0, i)); await frames(); await after(`finger ${i}`, 60); }
      await touch('touchMove', list.map((p, i) => ({ ...p, x: p.x + 8, y: p.y + 30 * (i % 2 ? -1 : 1) }))); await frames(); await after('all move', ms); await touch('touchEnd', []); await frames(); await after('all let go', 300); },
    late: async ms => { await still('late', ms); await after(`${ms / 1000} s with no timer`, 0); }, call: async on => { await still('call', on); await after(on ? 'the audio clock stands' : 'the audio clock goes on', 0); },
    behind: async on => { await still('behind', on); await after(on ? 'another page is in front' : 'the page is in view again', 0); }, resize: async () => { await a.page.evaluate(() => { dispatchEvent(new Event('resize')); }); await after('the window says that its size changed', 0); },
    turn: async (width, height) => { await a.page.setViewportSize({ width, height }); await frames(); await after(`the screen is ${width} x ${height}`, 300); } };
  try { await go(r); return out.join('\n'); } catch (e) { throw new Error(`run "${name}": ${e.message}`); } finally { await a.close(); }
}
/** The long runs of the app as text. only: the runs whose name begins with one of these. */
export async function runs(b, url, workers, only) { return (await pool(RUNS.filter(x => !only || only.some(n => `run: ${x.name}`.startsWith(n))), workers, x => one(b, url, x))).join('\n\n') + '\n'; }
