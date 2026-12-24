// The parts that rdr gives to the library: docs/plans/rdr-2/lib/ has them, parts/ is a plain copy, and the app runs on the copy. Each file is the same in both.
// And the files of each part, as the library wants them (apcanario/toolkit, ui/lib/instruments/ and ui/guide.md).
import { existsSync, readdirSync, readFileSync } from 'node:fs';
const FROM = 'docs/plans/rdr-2/lib/instruments', TO = 'parts/instruments', OURS = ['core.js', 'instruments/frames.js']; // the two that lead to lib/: only here
const PARTS = ['radar', 'bloom', 'strip'], read = f => readFileSync(f, 'utf8'), ships = f => /\.(js|css)$/.test(f);
function differ(from, to) {
  const bad = [];
  for (const f of Object.keys(from)) if (ships(f)) { if (!(f in to)) bad.push(`${TO}/${f}: missing`); else if (from[f] !== to[f]) bad.push(`${TO}/${f}: not the file of ${FROM}/. Change it there and copy it`); }
  for (const f of Object.keys(to)) if (!(f in from)) bad.push(`${TO}/${f}: not in ${FROM}/`);
  return bad;
}
const all = dir => Object.fromEntries(readdirSync(dir).filter(f => !OURS.includes(`instruments/${f}`)).map(f => [f, read(`${dir}/${f}`)])), from = all(FROM), to = all(TO), bad = differ(from, to);
for (const f of OURS) { const line = read(`parts/${f}`).replace(/\/\/.*$/gm, '').trim(); if (line !== `export * from '${f === 'core.js' ? '../lib/core.js' : '../../lib/instruments/frames.js'}';`) bad.push(`parts/${f}: it only leads to lib/`); }
// the test finds a letter that differs, a file that is gone and one that is new
if (differ(from, { ...to, 'radar.js': `${to['radar.js']} ` }).length !== 1 || differ(from, Object.fromEntries(Object.entries(to).slice(1))).length !== 1 || differ(from, { ...to, 'new.js': '' }).length !== 1) bad.push('the test does not find a planted difference');

for (const part of PARTS) {
  for (const end of ['js', 'css', 'html', 'json', 'guide.json']) if (!from[`${part}.${end}`]) bad.push(`${FROM}/${part}.${end}: missing`);
  if (bad.length) continue;
  const js = from[`${part}.js`], html = from[`${part}.html`], contract = JSON.parse(from[`${part}.json`]), guide = JSON.parse(from[`${part}.guide.json`]);
  if (contract.part !== part || guide.part !== part) bad.push(`${part}: a file has another name in it`);
  for (const name of [...js.matchAll(/^export (?:const|function) (\w+)/gm)].map(m => m[1])) if (!JSON.stringify(contract.calls).includes(name)) bad.push(`${part}.json: calls does not name ${name}`);
  const places = Object.keys(contract.elements).flatMap(k => k.split(', '));
  for (const [, el] of html.matchAll(/data-el="([^"]+)"/g)) if (!places.includes(el)) bad.push(`${part}.json: elements does not name ${el}`);
  // the guide itself is the matter of ui/guide-check.mjs of the toolkit: here only that its examples are there
  if (!guide.examples[0].good || guide.examples.some(e => !from[e.markup])) bad.push(`${part}.guide.json: the first example is good, and each has its file`);
}
console.log(bad.length ? `parts FAILED:\n${bad.join('\n')}` : `parts ok: ${Object.keys(to).length} files are those of ${FROM}/`);
if (bad.length) process.exitCode = 1;
