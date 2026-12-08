def rep(s,a,b):
    assert s.count(a)==1,(a,s.count(a)); return s.replace(a,b)
e=open('engine.js').read()
a=e.index("//   pitch   p_i = snap("); b=e.index("export const SCALES")
e=e[:a]+"""//   range   ring i has a home pitch:  x = 2i/(N-1) - 1  (-1 centre ring .. +1 outer ring)
//           home_i = centre + sign(x) * |x|^(1 - 0.75*gap) * span * 6      span in octaves; gap 0 = even, 1 = pushed to the edges
//   pitch   the ring plays the allowed note nearest its home. Allowed = the scale, or, if the host passes
//           chord(turn, ring) -> pitch classes, that chord. The engine does not know where chords come from.

"""+e[b:]
a=e.index("export const COLLECTIONS"); b=e.index("export const DEFAULTS")
e=e[:a]+e[b:]
e=rep(e,"  root: 9, low: 57, high: 93,\n  collection: COLLECTIONS.min11,\n  scale: SCALES.minorPent,","  centre: 66, span: 2, gap: 0,   // where the rings sit: middle pitch, octaves covered, hollow middle\n  root: 9,\n  scale: SCALES.minorPent,")
e=rep(e,"  chord: null,            // (turn, ring) => [pitch classes]; null = use the collection as is","  chord: null,            // (turn, ring) => [pitch classes]; null = use the scale")
a=e.index("export function pitch("); b=e.index("// Every note that fires")
e=e[:a]+"""export function home(p, i) {
  const x = p.rings > 1 ? (2 * i) / (p.rings - 1) - 1 : 0;
  return p.centre + Math.sign(x) * Math.pow(Math.abs(x), 1 - 0.75 * p.gap) * p.span * 6;
}

export function pitch(p, i, transpose = 0, turn = 0) {
  const pcs = p.chord ? p.chord(turn, i) : p.scale.map((s) => (((p.root + s) % 12) + 12) % 12);
  const r = Math.round(home(p, i) + transpose);
  for (let d = 0; d <= 6; d++) {
    if (pcs.includes((((r - d) % 12) + 12) % 12)) return r - d;   // a tie goes to the lower note
    if (pcs.includes((((r + d) % 12) + 12) % 12)) return r + d;
  }
  return r;
}

"""+e[b:]
open('engine.js','w').write(e)

h=open('harmony.js').read()
h=rep(h,"//   voices   a fixed set of sustained voices. Voice k has a home pitch spread evenly from low to high.","//   voices   a fixed set of sustained voices. Voice k has a home pitch:  x = 2k/(K-1) - 1,\n//            home_k = centre + sign(x) * |x|^(1 - 0.75*gap) * span * 6     (same range formula as the melody rings)")
h=rep(h,"  low: 45, high: 84,             // range the pad voices spread across","  centre: 57, span: 3, gap: 0,   // where the voices sit: middle pitch, octaves covered, hollow middle")
h=rep(h,"  if (n < 0) { const c = nearest((h.low + h.high) / 2, pcs);","  if (n < 0) { const c = nearest(h.centre, pcs);")
h=rep(h,"    const home = h.low + ((h.high - h.low) * k) / Math.max(1, h.voices - 1);","    const x = h.voices > 1 ? (2 * k) / (h.voices - 1) - 1 : 0;\n    const home = h.centre + Math.sign(x) * Math.pow(Math.abs(x), 1 - 0.75 * h.gap) * h.span * 6;")
open('harmony.js','w').write(h)
