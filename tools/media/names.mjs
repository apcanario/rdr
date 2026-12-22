// The kit names a shot <screen>-<size>.png. README.md and the store listing know them as <screen>.png.
import { readdirSync, renameSync } from 'node:fs';
for (const f of readdirSync('store/phone'))
  if (f.endsWith('-phone.png')) renameSync(`store/phone/${f}`, `store/phone/${f.replace('-phone', '')}`);
