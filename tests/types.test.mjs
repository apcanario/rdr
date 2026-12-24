// The loose type check (apcanario/toolkit, gate/README.md): TypeScript reads the plain modules of the app and finds a wrong name, a wrong argument,
// a wrong use of the browser. By hand: npx tsc -p tsconfig.check.json. From apcanario/esc test/types.test.mjs, commit 070c8f4.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
const tsc = 'node_modules/typescript/bin/tsc', env = process.env, bad = [];
// The deploy of the site installs no package (pages.yml). It takes only main, and the check `gate` ran this on the way there. Everywhere else a missing package is red.
const deploy = env.GITHUB_ACTIONS === 'true' && env.GITHUB_WORKFLOW === 'Deploy to GitHub Pages' && env.GITHUB_REF === 'refs/heads/main';
const types = project => { const got = spawnSync(process.execPath, [tsc, '--pretty', 'false', '-p', project], { encoding: 'utf8' }); return { ok: got.status === 0, said: (got.stdout + got.stderr).trim() }; };
if (!existsSync(tsc)) { if (deploy) console.log('types left out: the deploy has no packages; the check gate ran it before the merge'); else bad.push('TypeScript is not here: run npm ci'); }
else {
  const app = types('tsconfig.check.json'), three = types('tests/types-bad/tsconfig.json').said; if (!app.ok) bad.push(app.said || 'the check stopped with no word');
  if (three.split('\n').length !== 3 || ![4, 5, 6].every(n => three.includes(`bad.js(${n},`))) bad.push(`the check does not find the three faults of tests/types-bad/bad.js:\n${three}`);
  if (!bad.length) console.log('types ok');
}
if (bad.length) { console.log(`types FAILED:\n${bad.join('\n')}`); process.exitCode = 1; }
