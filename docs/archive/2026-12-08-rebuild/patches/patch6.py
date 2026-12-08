e=open('engine.js').read()
a=e.index("export function pitch("); b=e.index("// Every note that fires")
e=e[:a]+"""const pc = (n) => ((n % 12) + 12) % 12;
function near(r, pcs) {
  for (let d = 0; d <= 11; d++) {
    if (pcs.includes(pc(r - d))) return r - d;   // a tie goes to the lower note
    if (pcs.includes(pc(r + d))) return r + d;
  }
  return r;
}

// Rings are worked out from the centre outwards. A ring avoids the note names of the two rings inside it,
// so evenly spaced homes do not all collapse onto the same one or two notes.
export function pitch(p, i, transpose = 0, turn = 0) {
  const used = [];
  let n = 0;
  for (let j = 0; j <= i; j++) {
    const pcs = p.chord ? p.chord(turn, j) : p.scale.map((s) => pc(p.root + s));
    const free = pcs.filter((x) => !used.slice(-2).includes(x));
    n = near(Math.round(home(p, j)), free.length ? free : pcs);
    used.push(pc(n));
  }
  return near(n + transpose, p.chord ? p.chord(turn, i) : p.scale.map((s) => pc(p.root + s)));
}

"""+e[b:]
assert "//   pitch   the ring plays the allowed note nearest its home." in e
e=e.replace("//   pitch   the ring plays the allowed note nearest its home.","//   pitch   the ring plays the allowed note nearest its home, skipping the note names of the two rings inside it.")
open('engine.js','w').write(e)
