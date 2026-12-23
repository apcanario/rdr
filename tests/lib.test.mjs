// lib/ is a copy of the toolkit's behaviour library. It is changed there and taken again, never edited here:
//   python3 <clone of the toolkit>/ui/take.py --into lib      (python3 <clone>/ui/take.py --check lib does what this test does)
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
const lock = JSON.parse(readFileSync('lib/lock.json', 'utf8')), names = Object.keys(lock.files), sha = f => createHash('sha256').update(readFileSync(`lib/${f}`)).digest('hex'), there = readdirSync('lib');
const bad = [
  ...lock.repo === 'apcanario/toolkit' && /^[0-9a-f]{40}$/.test(lock.commit) && names.length ? [] : ['lock.json does not name the repo, one whole commit and a file'],
  ...names.filter(f => !there.includes(f)).map(f => `lib/${f} is missing`),
  ...names.filter(f => there.includes(f) && sha(f) !== lock.files[f]).map(f => `lib/${f} was changed by hand: change it in ${lock.repo} and take it again`),
  ...there.filter(f => f !== 'lock.json' && !names.includes(f)).map(f => `lib/${f} is not in the lock`)];
console.log(bad.length ? `lib FAILED:\n${bad.join('\n')}` : 'lib ok');
if (bad.length) process.exitCode = 1;
