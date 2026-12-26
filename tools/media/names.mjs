// The kit names a shot <screen>-<size>.png and puts it in store/phone/. README.md and the store listing know them as <folder of the size>/<screen>.png.
import { mkdirSync, readdirSync, renameSync } from 'node:fs';
for (const f of readdirSync('store/phone')) {
  const m = /^(.+)-(phone|tablet-7|tablet-10)\.png$/.exec(f); if (!m) continue;
  mkdirSync(`store/${m[2]}`, { recursive: true }); renameSync(`store/phone/${f}`, `store/${m[2]}/${m[1]}.png`);
}
