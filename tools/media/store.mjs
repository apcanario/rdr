// The screenshots of the store listing, each in the frame that all apps of the family have, and media.lock.
//   npm run store     the icon set and the banner (tools/make_icon.py, needs Pillow), then this
// The app is the one of this folder, played by harness.js: its own controls are set and its time is held, so two runs give the same pixels.
import { createHash } from 'node:crypto';
import { globSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { serve, browser } from '../../tests/front/app.mjs';

// The folders of the pictures have the names that `fastlane supply` knows.
const IMAGES = 'fastlane/metadata/android/en-US/images';
// The frame at a width of 1080 px, and how many pictures of a kind there are. A wider picture has each number times width / 1080.
const FRAME = { ground: '#1c1d1f', violet: '#C79BF2', margin: 80, type: 76, baseline: 160, circle: { x: 795.6, y: 240, r: 34 }, top: 320, corner: 24 };
const SIZES = { phoneScreenshots: { width: 1080, height: 1920, scale: 40 / 17 }, sevenInchScreenshots: { width: 1296, height: 2304, scale: 16 / 9 }, tenInchScreenshots: { width: 1620, height: 2880, scale: 2 } };

// [file, caption, sizes, what a person does]. The captions stand in the listing (full_description.txt) or in the app (plate.js, the name of the pad).
const set = (page, values) => page.evaluate(v => { for (const [k, x] of Object.entries(v)) { const i = document.getElementById(`s_${k}`); i.value = x; i.dispatchEvent(new Event('input', { bubbles: true })); } }, values);
const tab = (page, name) => page.click(`#tabsL [data-tab=${name}]`);
const play = async (page, seconds) => { await page.evaluate(s => { window.playFor = s; }, seconds); await page.click('#play'); };
const all = Object.keys(SIZES);
const SCREENS = [
  ['01-melody', 'The radar', all, async page => { await set(page, { rings: 6, spread: 0.55, drift: 0.2 }); await play(page, 11.4); }],
  ['02-bloom', 'Chords that bloom', all, async page => { await page.click('#view'); await page.click('#view'); await tab(page, 'harmony'); await page.selectOption('#bprog', '1'); await play(page, 21); }],
  ['03-pad', 'Touch pad', ['phoneScreenshots'], async page => { await page.click('#view'); await tab(page, 'sound'); await play(page, 9); await hold(page); }],
  ['04-fx', 'Texture', ['phoneScreenshots'], async page => { await tab(page, 'harmony'); await page.selectOption('#prog', { index: 1 }); await tab(page, 'fx'); await set(page, { rings: 7, tone: 0.8, sweep: 0.3, drive: 0.15, chorus: 0.35, phaser: 0.2, echo: 0.45, space: 0.6 }); await play(page, 17.2); }],
  ['05-drum', 'A soft thump', ['phoneScreenshots'], async page => { await tab(page, 'drum'); await set(page, { rings: 4, maxDots: 3, drum: 0.55, duck: 0.3, dHits: 4 }); await play(page, 27); }],
];
// Three fingers that draw on the pad and rest there.
async function hold(page) {
  const box = await page.locator('#cv').boundingBox(), cdp = await page.context().newCDPSession(page);
  const from = [[0.12, 0.72], [0.42, 0.62], [0.66, 0.2]], to = [[0.3, 0.8], [0.56, 0.42], [0.8, 0.34]], steps = 24;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, touchPoints = from.map(([x, y], id) => ({ id, x: box.x + box.width * (x + (to[id][0] - x) * t), y: box.y + box.height * (y + (to[id][1] - y) * t + 0.03 * Math.sin(t * 6 + id)) }));
    await cdp.send('Input.dispatchTouchEvent', { type: i ? 'touchMove' : 'touchStart', touchPoints });
    await page.evaluate(() => window.run(0.05));
  }
}

const harness = readFileSync('tools/media/harness.js', 'utf8'), font = readFileSync('node_modules/@fontsource/dm-sans/files/dm-sans-latin-800-normal.woff2').toString('base64');
const app = await serve(), chrome = await browser(), bad = [], done = [];
async function picture([name, caption, , act], size) {
  const { width, height, scale } = SIZES[size], k = width / 1080, f = FRAME, w = width - 2 * f.margin * k, h = height - (f.top + f.margin) * k;
  const context = await chrome.newContext({ viewport: { width: Math.round(w / scale), height: Math.round(h / scale) }, deviceScaleFactor: scale, isMobile: true, hasTouch: true });
  await context.addInitScript(harness);
  context.setDefaultTimeout(120000);   // a click on Play plays all its seconds before it returns
  const page = await context.newPage(); page.on('pageerror', e => bad.push(`${size}/${name}: ${e.message}`));
  await page.goto(app.url); await page.evaluate(() => document.fonts.ready);
  await act(page); await page.evaluate(() => document.activeElement?.blur());
  const shot = (await page.screenshot()).toString('base64'); await context.close();
  if (caption.split(' ').length > 4) bad.push(`${name}: the caption has more than 4 words`);
  const paper = await chrome.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await paper.setContent(`<style>@font-face{font-family:"DM Sans";font-weight:800;src:url(data:font/woff2;base64,${font})}body{margin:0}</style>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 1080 ${height / k}" style="display:block"><rect width="100%" height="100%" fill="${f.ground}"/>
<text x="${f.margin}" y="${f.baseline}" font-family="DM Sans" font-weight="800" font-size="${f.type}" fill="#fff">${caption}</text>
<circle cx="${f.circle.x}" cy="${f.circle.y}" r="${f.circle.r}" fill="${f.violet}"/></svg>
<img src="data:image/png;base64,${shot}" style="position:absolute;left:${f.margin * k}px;top:${f.top * k}px;width:${w}px;height:${h}px;border-radius:${f.corner * k}px">`);
  const over = await paper.evaluate(async () => { await document.fonts.load('800 76px "DM Sans"'); await document.images[0].decode(); return document.fonts.check('800 76px "DM Sans"') ? document.querySelector('text').getBBox().width : 1e9; });
  if (over > 1080 - 2 * f.margin) bad.push(`${name}: the caption is wider than the app screen, or has not its font`);
  done.push([size, name, await paper.screenshot()]); await paper.close();
}
const jobs = SCREENS.flatMap(s => s[2].map(size => [s, size]));
try { await Promise.all([1, 2, 3].map(async () => { for (let j; (j = jobs.shift());) await picture(...j); })); } catch (e) { bad.push(e.message); }   // three at a time
await chrome.close(); app.close();
if (bad.length) { console.log(`store FAILED, no screenshot is changed:\n${bad.join('\n')}`); process.exit(1); }
for (const size of all) { rmSync(`${IMAGES}/${size}`, { recursive: true, force: true }); mkdirSync(`${IMAGES}/${size}`, { recursive: true }); }
for (const [size, name, png] of done) writeFileSync(`${IMAGES}/${size}/${name}.png`, png);
writeFileSync('media.lock', globSync(['android/app/src/main/res/mipmap-*/*.png', 'icons/*.png', `${IMAGES}/*.png`, `${IMAGES}/*/*.png`, 'portfolio/shots/*.jpg']).sort().map(f => `${createHash('sha256').update(readFileSync(f)).digest('hex')}  ${f}\n`).join(''));
console.log('store ok: the pictures and media.lock are written');
