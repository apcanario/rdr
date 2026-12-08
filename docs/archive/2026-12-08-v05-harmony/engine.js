// Melody engine. Pure maths: no audio, no DOM, no clock, no state.
// Time is measured in TURNS (1 turn = one loop). The host owns tempo:
// it advances turns by dt / loopSeconds and asks for the events in a window.
//
//   rings   N rings, one note each, low in the centre, high outside
//   dots    ring i carries n_i dots, 1..maxDots, dealt by the seed (centre ring always 1, outer rings up to maxDots)
//   place   dot j of ring i sits at  a = j/n_i - i/N + spread * r / n_i     r = fixed random in -0.4..0.4 from the seed
//           spread 0 = even, rings staggered into a rising arpeggio; spread 1 = scattered inside each dot's own slice
//           grid > 0 snaps a to that many steps per turn
//   speed   v_i = max(0.05, 1 + drift * i/(N-1))        drift makes outer rings turn faster (or slower)
//   fire    a dot crosses bar b (b = k/8) at turn  T = (m + b - a) / v_i   for every integer m
//   pitch   p_i = snap( low + C[i mod k] + 12*floor(i/k) )   folded under `high`, forced into the scale
//   chord   optional. If the host passes chord(turn, ring) -> pitch classes, the ring plays the chord note nearest p_i.
//           The engine does not know where chords come from.

export const SCALES = {
  minorPent: [0, 3, 5, 7, 10], majorPent: [0, 2, 4, 7, 9],
  dorian: [0, 2, 3, 5, 7, 9, 10], lydian: [0, 2, 4, 6, 7, 9, 11],
  minor: [0, 2, 3, 5, 7, 8, 10], major: [0, 2, 4, 5, 7, 9, 11],
  chromatic: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
};
export const COLLECTIONS = {
  fifths: [0, 7], sus2: [0, 2, 7], maj9: [0, 4, 7, 11, 14],
  min11: [0, 3, 7, 10, 14, 17], quartal: [0, 5, 10, 15],
};
export const DEFAULTS = {
  rings: 5,
  maxDots: 2,
  spread: 0.4,            // 0..1
  grid: 16,               // 0 = off
  drift: 0,               // -1..1
  bars: [1, 0, 0, 0, 0, 0, 0, 0],
  barTranspose: [0, 0, 0, 0, 0, 0, 0, 0], // semitones per bar, applied before the scale
  probability: 1,         // 0..1
  root: 9, low: 57, high: 93,
  collection: COLLECTIONS.min11,
  scale: SCALES.minorPent,
  seed: 1,
  chord: null,            // (turn, ring) => [pitch classes]; null = use the collection as is
};

// Repeatable 0..1 from four integers: the same question always gets the same answer.
function rand(seed, a, b, c) {
  let h = (seed * 374761393 + a * 668265263 + b * 2147483647 + c * 1274126177) | 0;
  h = Math.imul(h ^ (h >>> 13), 1103515245); h ^= h >>> 16;
  h = Math.imul(h ^ (h >>> 15), 2246822519); h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
}
const wrap = (x) => ((x % 1) + 1) % 1;

export const speed = (p, i) => Math.max(0.05, 1 + p.drift * (p.rings > 1 ? i / (p.rings - 1) : 0));

export function dots(p, i) {
  const cap = 1 + (p.maxDots - 1) * (p.rings > 1 ? i / (p.rings - 1) : 0);
  return Math.min(p.maxDots, 1 + Math.floor(rand(p.seed, i, 91, 0) * cap));
}

// Resting positions (0..1 around the circle) of every dot, per ring. layout(p)[i] = [a, a, ...]
export function layout(params) {
  const p = { ...DEFAULTS, ...params }, out = [];
  for (let i = 0; i < p.rings; i++) {
    const n = dots(p, i), seen = new Set();
    for (let j = 0; j < n; j++) {
      let a = j / n - i / p.rings + (p.spread * 0.8 * (rand(p.seed, i, j, 17) - 0.5)) / n;
      if (p.grid > 0) a = Math.round(a * p.grid) / p.grid;
      seen.add(Math.round(wrap(a) * 1e6) / 1e6);   // two dots snapped onto one step count once
    }
    out.push([...seen].sort((x, y) => x - y));
  }
  return out;
}

// Where a dot resting at `a` on ring i is at turn T. For drawing only.
export const angle = (p, i, T, a) => wrap(speed(p, i) * T + a);

export function pitch(p, i, transpose = 0, turn = 0) {
  const c = p.collection, k = c.length;
  let n = p.low + c[i % k] + 12 * Math.floor(i / k) + transpose;
  while (n > p.high) n -= 12;
  for (let g = 0; g < 12 && !p.scale.includes((((n - p.root) % 12) + 12) % 12); g++) n--;
  if (p.chord) {
    const pcs = p.chord(turn, i);
    for (let d = 0; d <= 6; d++) {
      if (pcs.includes((((n - d) % 12) + 12) % 12)) return n - d;
      if (pcs.includes((((n + d) % 12) + 12) % 12)) return n + d;
    }
  }
  return n;
}

// Every note that fires with T0 <= turn < T1, sorted by time.
export function events(params, T0, T1) {
  const p = { ...DEFAULTS, ...params }, lay = layout(p), out = [];
  for (let i = 0; i < p.rings; i++) {
    const v = speed(p, i);
    lay[i].forEach((a, j) => {
      for (let k = 0; k < 8; k++) {
        if (!p.bars[k]) continue;
        const b = k / 8;
        for (let m = Math.ceil(v * T0 - b + a - 1e-9); (m + b - a) / v < T1; m++) {
          const turn = (m + b - a) / v;
          if (turn < T0 || rand(p.seed + 3, i, k * 64 + j, m) >= p.probability) continue;
          out.push({ turn, ring: i, dot: j, bar: k, note: pitch(p, i, p.barTranspose[k], turn), velocity: 0.6 + 0.4 * rand(p.seed + 7, i, k * 64 + j, m) });
        }
      }
    });
  }
  return out.sort((x, y) => x.turn - y.turn);
}
