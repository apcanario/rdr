// tokens.css is built from design/tokens.json (npm run tokens) and committed. This fails when the two differ.
// Node alone, like the other checks: the deploy workflows run npm test with nothing installed.
import { readFileSync } from 'node:fs';
const NS = 'com.apcanario.toolkit';
const doc = JSON.parse(readFileSync('design/tokens.json', 'utf8'));
const base = doc.sets[doc.$extensions[NS].base ?? 'light'];
const value = (name, t) => {
  const spelled = t.$extensions?.[NS]?.css, alias = /^\{\w+\.([\w-]+)\}$/.exec(t.$value);
  if (spelled !== undefined) return spelled;
  if (alias) return `var(--${alias[1]})`;
  if (t.$type === 'dimension') return `${t.$value.value}${t.$value.unit}`;
  throw new Error(`${name}: give the token a css spelling in design/tokens.json`);
};
const want = doc.$extensions[NS].targets.map(({ set, at, selector }) => {
  if (at.length) throw new Error(`${selector}: this check does not read at-rules`);
  const own = doc.sets[set], lines = [];
  for (const tier of Object.keys({ ...base, ...own }))
    for (const [name, t] of Object.entries({ ...base[tier], ...own[tier] }))
      if (name in (own[tier] ?? {})) lines.push(`  --${name}: ${value(name, t)};\n`);
  return `${selector} {\n${lines.join('')}}\n`;
}).join('');
if (readFileSync('tokens.css', 'utf8') === want) console.log('tokens ok');
else { console.log('tokens FAILED: tokens.css differs from design/tokens.json. Run: npm run tokens. Expected:\n' + want); process.exitCode = 1; }
