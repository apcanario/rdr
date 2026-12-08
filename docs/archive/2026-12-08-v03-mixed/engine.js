// Spiral engine. Pure maths: no audio, no DOM, no clock, no state.
// Time is measured in TURNS (1 turn = one loop). The host owns tempo:
// it advances turns by dt / loopSeconds and asks for the events in a window.
//
//   speed   v_i = max(0.05, 1 + S * i/(N-1))            outer rings faster (S>0) or slower (S<0)
//   delay   o_i = G + spread_i + (i odd ? E : 0)         in turns
//           spread_i = Q > 0 ? floor(i*Q/N)/Q : F*i/N    Q groups rings into Q chords; F fans them out
//   dots    ring i carries n_i evenly spaced dots (a polygon); all of them play the ring's note
//   fire    a dot of ring i crosses bar b (b = k/8) at turn  T = (m/n_i + b + o_i) / v_i   for every integer m
//   pitch   p_i = snap( low + C[i mod k] + 12*floor(i/k) )   folded under `high`, forced into the scale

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
  rings: 12,              // N
  dots: null,             // dots per ring, e.g. [1,2,3,4]; cycled if shorter than rings; null = 1 each
  speed: 0,               // S  -1..1
  fan: 0.5,               // F  0..1 turns across all rings
  groups: 0,              // Q  0 = off, else rings snap to Q time points
  swing: 0,               // E  delay on every second ring, in turns
  shift: 0,               // G  whole pattern, in turns
  bars: [1, 0, 0, 0, 0, 0, 0, 0],
  barTranspose: [0, 0, 0, 0, 0, 0, 0, 0], // semitones per bar, applied before the scale
  probability: 1,         // 0..1
  root: 9, low: 45, high: 93,
  collection: COLLECTIONS.min11,
  scale: SCALES.minorPent,
  seed: 1,
};

export const speed = (p, i) => Math.max(0.05, 1 + p.speed * (p.rings > 1 ? i / (p.rings - 1) : 0));

export const delay = (p, i) =>
  p.shift + (p.groups > 0 ? Math.floor((i * p.groups) / p.rings) / p.groups : (p.fan * i) / p.rings) + (i % 2 ? p.swing : 0);

export const count = (p, i) => (p.dots && p.dots.length ? Math.max(1, p.dots[i % p.dots.length] | 0) : 1);

// Where dot j of ring i is at turn T, 0..1 around the circle. For drawing only.
export const angle = (p, i, T, j = 0) => (((speed(p, i) * T - delay(p, i) + j / count(p, i)) % 1) + 1) % 1;

export function pitch(p, i, transpose = 0) {
  const c = p.collection, k = c.length;
  let n = p.low + c[i % k] + 12 * Math.floor(i / k) + transpose;
  while (n > p.high) n -= 12;
  for (let g = 0; g < 12 && !p.scale.includes((((n - p.root) % 12) + 12) % 12); g++) n--;
  return n;
}

// Repeatable 0..1 from (seed, ring, bar, lap): the same hit always gets the same answer.
function rand(seed, i, k, m) {
  let h = (seed * 374761393 + i * 668265263 + k * 2147483647 + m * 1274126177) | 0;
  h = Math.imul(h ^ (h >>> 13), 1103515245); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

// Every note that fires with T0 <= turn < T1, sorted by time.
export function events(params, T0, T1) {
  const p = { ...DEFAULTS, ...params }, out = [];
  for (let i = 0; i < p.rings; i++) {
    const v = speed(p, i), o = delay(p, i), n = count(p, i);
    for (let k = 0; k < 8; k++) {
      if (!p.bars[k]) continue;
      const b = k / 8;
      for (let m = Math.ceil(n * (v * T0 - b - o)); (m / n + b + o) / v < T1; m++) {
        if (rand(p.seed, i, k, m) >= p.probability) continue;
        out.push({ turn: (m / n + b + o) / v, ring: i, dot: ((-m % n) + n) % n, bar: k, note: pitch(p, i, p.barTranspose[k]), velocity: (n > 1 ? 0.6 : 1) * (0.6 + 0.4 * rand(p.seed + 7, i, k, m)) }); // shaped rings sit under the melody
      }
    }
  }
  return out.sort((a, b) => a.turn - b.turn);
}
