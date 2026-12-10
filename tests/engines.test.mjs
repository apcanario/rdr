import { events, layout, angle, pitch, DEFAULTS } from '../engine.js';
import * as H from '../harmony.js';
const N=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'], nm=p=>N[((p%12)+12)%12]+(Math.floor(p/12)-1);
const ok = (c, m) => { if (!c) { console.log('FAIL', m); process.exitCode = 1; } };
let p = { maxDots: 1, spread: 0, grid: 0 }, e = events(p, 0, 1);
console.log('arpeggio      ', e.map(x => nm(x.note)).join(' '));
ok(e.length === 5 && e.every((x, i) => x.ring === i) && e.every((x, i) => i === 0 || x.note > e[i - 1].note), 'rising');
ok(e.slice(1).every((x, i) => Math.abs(x.turn - e[i].turn - 0.2) < 1e-9), 'even gaps');
ok(layout({ maxDots: 3, spread: 1, grid: 16, rings: 7 }).flat().every(x => Math.abs(x * 16 - Math.round(x * 16)) < 1e-4), 'on grid');
for (let s = 1; s <= 50; s++) { const l = layout({ seed: s, maxDots: 3, rings: 6 }); ok(l[0].length === 1 && l.every(r => r.length >= 1 && r.length <= 3), 'dots'); }
// range: span and centre do what they say
const ring = (q) => [0,1,2,3,4].map(i => pitch({ ...DEFAULTS, ...q }, i));
for (const q of [{span:1},{span:2},{span:4},{span:2,centre:54},{span:2,centre:78},{span:4,gap:1}]) { const r = ring(q); console.log('melody', JSON.stringify(q).padEnd(24), r.map(nm).join(' '), '| width', r[4]-r[0]); }
ok(Math.abs((ring({span:4})[4]-ring({span:4})[0]) - 48) <= 8 && Math.abs((ring({span:1})[4]-ring({span:1})[0]) - 12) <= 8, 'span');
const g0 = ring({span:4}), g1 = ring({span:4,gap:1}); ok(g1[1] < g0[1] && g1[3] > g0[3], 'gap pushes outward');
for (const q of [{},{span:2},{span:5},{span:4,gap:1},{centre:45}]) { const h = { ...H.DEFAULTS, ...q }; console.log('pad   ', JSON.stringify(q).padEnd(24), H.targets(h, 0).map(nm).join(' ')); ok(H.targets(h,0).every((x,k,a)=>k===0||x>=a[k-1]),'ordered'); }
// geometry + windows + melody inside its chord
const h = { ...H.DEFAULTS };
p = { ...DEFAULTS, rings: 6, maxDots: 3, drift: 0.3, spread: 0.7, bars: [1,0,0,1,0,0,0,0], probability: 0.8, chord: (t, r) => H.poolAt(h, t, r, 6) };
e = events(p, 0, 12); const lay = layout(p); let bad = 0, n = 0;
for (const x of e) { const g = angle(p, x.ring, x.turn, lay[x.ring][x.dot]), b = x.bar / 8; if (Math.min(Math.abs(g - b), 1 - Math.abs(g - b)) > 1e-6) bad++; }
for (let t = 0; t < 12 - 1e-9; t += 0.01) n += events(p, t, Math.min(12, t + 0.01)).length;
ok(bad === 0, 'geometry'); ok(Math.abs(n - e.length) <= 1, 'windows'); ok(e.every(x => H.poolAt(h, x.turn, x.ring, 6).includes(x.note % 12)), 'melody in chord');
let prev = H.voicesAt(h, -0.001), mx = 0; for (let T = 0; T < 20; T += 0.001) { const v = H.voicesAt(h, T); v.forEach((q, k) => mx = Math.max(mx, Math.abs(q - prev[k]))); prev = v; } ok(mx < 0.05, 'pad continuous');
console.log(process.exitCode ? 'FAILED' : 'ok'); 
// bass: always the chord's root once the glide is over, never jumps, stays low
{ const hb = { ...H.DEFAULTS }; let pv = H.bassAt(hb, -0.001), jump = 0;
  for (let T = 0; T < 20; T += 0.001) { const b = H.bassAt(hb, T); jump = Math.max(jump, Math.abs(b - pv)); pv = b; }
  ok(jump < 0.05, 'bass continuous');
  for (let n = 0; n < 4; n++) { const b = H.bassAt(hb, n * 4 + 3.9); ok(((b % 12) + 12) % 12 === H.chordPcs(hb, n)[0] && b >= 29 && b <= 43, 'bass is the root, low'); }
  console.log('bass          ', [0, 1, 2, 3].map(n => nm(H.bassAt(hb, n * 4 + 3.9))).join(' ')); }
// pulse: even spacing, a fixed downbeat, repeatable, windows add up
import * as K from '../pulse.js';
ok(K.events({ hits: 4 }, 0, 1).every((x, i) => Math.abs(x.cycle - i / 4) < 1e-9), 'four on the floor');
ok(K.layout({ hits: 6, random: 1, seed: 9 })[0] === 0, 'downbeat fixed');
ok(JSON.stringify(K.events({ hits: 7, random: 1, seed: 5 }, 0, 3)) === JSON.stringify(K.events({ hits: 7, random: 1, seed: 5 }, 0, 3)), 'pulse repeatable');
{ let n = 0; for (let t = 0; t < 6 - 1e-9; t += 0.013) n += K.events({ hits: 5, random: 0.6, seed: 2 }, t, Math.min(6, t + 0.013)).length; ok(n === K.events({ hits: 5, random: 0.6, seed: 2 }, 0, 6).length, 'pulse windows'); }
console.log(process.exitCode ? 'pulse FAILED' : 'pulse ok');
// bloom: voicings written well, curve continuous, staggers end inside the stage, bass and pool follow the stage
import * as B from '../bloom.js';
{ const pc = (p) => ((Math.round(p) % 12) + 12) % 12;
  // fewest voices a change can move: voice 0 must reach the new lowest pitch class, every other voice
  // may stay only on a pitch class of the new stage, and the movers must bring every missing pitch class
  const fewest = (from, to) => { const tgt = new Set(to.map(pc)), kept = new Set([pc(to[0])]); let movers = 0, upper = 0;
    from.forEach((p, k) => { if (k === 0 ? pc(p) === pc(to[0]) : tgt.has(pc(p))) kept.add(pc(p)); else { movers++; if (k) upper++; } });
    return movers + Math.max(0, [...tgt].filter((q) => !kept.has(q)).length - upper); };
  B.PROGRESSIONS.forEach((pr, i) => { const b = { ...B.DEFAULTS, progression: i }, L = pr.stages.length;
    ok(pr.stages.every((s) => s.length === 8 && s.every((p, k) => k === 0 || p >= s[k - 1])), pr.name + ': 8 voices, low to high');
    for (let n = 1; n <= L; n++) { const f = B.stage(b, n - 1), t = B.stage(b, n), moved = t.filter((p, k) => p !== f[k]).length;
      if (pr.parallel) ok(t.every((p, k) => p - f[k] === t[0] - f[0]), pr.name + ' ' + n + ': parallel');
      else ok(moved === fewest(f, t), pr.name + ' ' + n + ': moves ' + moved + ', fewest ' + fewest(f, t));
      ok(t.every((p, k) => Math.abs(p - f[k]) <= 7), pr.name + ' ' + n + ': no leap over a fifth'); }
    console.log('bloom ', pr.name.padEnd(15), pr.stages.map((s) => s.map(nm).join(' ')).join(' | '));
    for (const order of B.ORDERS) { const q = { ...b, order, stagger: 1, glide: 8 }; let pv = B.voicesAt(q, -0.001), pb = B.bassAt(q, -0.001), mx = 0;
      for (let T = 0; T < 2 * L * q.stageLaps; T += 0.002) { const v = B.voicesAt(q, T), bb = B.bassAt(q, T); v.forEach((x, k) => mx = Math.max(mx, Math.abs(x - pv[k]))); mx = Math.max(mx, Math.abs(bb - pb)); pv = v; pb = bb; }
      ok(mx < 0.2, pr.name + ' ' + order + ': continuous');
      for (let n = 0; n < L; n++) ok(B.voicesAt(q, (n + 1) * q.stageLaps - 1e-9).every((x, k) => Math.abs(x - B.stage(q, n)[k]) < 1e-6), pr.name + ' ' + order + ': change ends inside the stage'); }
    for (let n = 0; n < L; n++) { const s = B.stage(b, n), bb = B.bassAt(b, n * 4 + 3.99);
      ok(pc(bb) === pc(Math.min(...s)) && Math.abs(bb - b.bass) <= 6, pr.name + ': bass is the lowest pitch class, near the bass pitch');
      const half = n * 4 + B.glideLaps(b) * 1.6 / 2;
      ok(B.poolAt(b, half - 0.01).join() === B.pcs(b, n - 1).join() && B.poolAt(b, half + 0.01).join() === B.pcs(b, n).join(), pr.name + ': pool switches halfway');
      const span = B.glideLaps(b) * 1.6, at = (i) => n * 4 + span * i / 5;
      ok([0, 1, 2, 3, 4].every((i) => (i === 0 || B.poolAt(b, at(i) - 0.01, i, 5).join() === B.pcs(b, n - 1).join()) && B.poolAt(b, at(i) + 0.01, i, 5).join() === B.pcs(b, n).join()), pr.name + ': rings switch low to high'); }
    const u = B.voicesAt(b, -0.5); ok(Math.max(...u) - Math.min(...u) <= 0.5, pr.name + ': unison start');
    ok(B.voicesAt({ ...b, unison: false }, -0.5).join() === pr.stages[0].join(), pr.name + ': unison off starts on stage 1'); });
  const b = { ...B.DEFAULTS, progression: 1 }, offs = (order, n) => B.change({ ...b, order }, n).offs;
  ok(offs('low to high', 2).every((x, k, a) => k === 0 || x > a[k - 1]) && offs('high to low', 2).every((x, k, a) => k === 0 || x < a[k - 1]), 'bloom order by pitch');
  ok(offs('together', 2).every((x) => x === 0), 'bloom together');
  { const c = B.change({ ...b, order: 'largest leap first' }, 4), d = (k) => Math.abs(c.to[k] - c.from[k]), r = [...c.offs.keys()].sort((i, j) => c.offs[i] - c.offs[j]);
    ok(r.every((k, i) => i === 0 || d(k) <= d(r[i - 1])), 'bloom largest leap first'); }
  ok(offs('random', 3).join() === offs('random', 3).join() && offs('random', 3).join() !== offs('random', 4).join(), 'bloom random from the seed');
  console.log(process.exitCode ? 'bloom FAILED' : 'bloom ok'); }
