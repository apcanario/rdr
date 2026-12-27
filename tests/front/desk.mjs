// The layout with three columns, on a desk (row DT-6): each word is at least 14 px high, has contrast and fits its place; a tab says the word that it says on a phone;
// and a mouse, and the keys, come to each control and move it. That a phone stays as it is, is held by front.mjs.
//   node tests/front/desk.mjs [git:<commit>|<folder>]
import { chromium } from 'playwright-core';
import { serve } from './app.mjs';

const LEAST = 14, CONTRAST = 7, WORDS = ['Melody', 'Harmony', 'Sound', 'FX', 'Drum'], TABS = ['melody', 'harmony', 'sound', 'fx', 'drum'];
const SIZES = [[1024, 768], [1440, 900], [1920, 1080], [1024, 600], [900, 560]]; // the last two: a low window, whose panels scroll, and the smallest one with three columns
const s = await serve(process.argv[2]), bad = new Set();
// A bar that takes room must be there. The letters of one browser are as wide as they are drawn, those of the other a whole number of pixels, as on some computers: there a word of 14 px is 5% wider
const LETTERS = { 'free letters': 'none', 'whole letters': 'full' }, browsers = await Promise.all(Object.values(LETTERS).map(h => chromium.launch({ ignoreDefaultArgs: ['--hide-scrollbars'], args: [`--font-render-hinting=${h}`] })));
let count = 0;

/** In the page: what is wrong with the words that are seen now. */
function words([least, contrast]) {
  const out = [], pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgb = c => { pen.fillStyle = '#000'; pen.fillStyle = c; pen.fillRect(0, 0, 1, 1); return [...pen.getImageData(0, 0, 1, 1).data].slice(0, 3); };
  const light = c => { const [r, g, l] = rgb(c).map(v => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * l; };
  const ground = light(getComputedStyle(document.body).backgroundColor);
  for (const e of document.querySelectorAll('main *')) {
    if (!e.checkVisibility() || e.closest('#plate, [data-part=strip], option')) continue;
    const own = [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()), after = getComputedStyle(e, '::after'), drawn = /^"[^"]+"$/.test(after.content);
    if (!own && !drawn && e.localName !== 'select') continue;
    const css = drawn ? after : getComputedStyle(e), text = drawn ? after.content.slice(1, -1) : e.localName === 'select' ? e.selectedOptions[0].textContent : e.textContent, name = `"${text}"`, size = parseFloat(css.fontSize);
    if (size < least) out.push(`${name} is ${size} px`);
    const clear = +getComputedStyle(e).opacity, [mine, under] = [rgb(css.color), rgb(getComputedStyle(document.body).backgroundColor)], c = (light(`rgb(${mine.map((v, i) => v * clear + under[i] * (1 - clear))})`) + 0.05) / (ground + 0.05), coloured = e.matches('.sub, .on, #play, [aria-selected=true]'); // a colour of a layer has the contrast that it has: 4.5 is the floor. What is off is dimmer: 3
    if (c < (e.disabled ? 3 : coloured ? 4.5 : contrast)) out.push(`${name} has a contrast of ${c.toFixed(1)}`);
    if (e.localName === 'select') { pen.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`; if (pen.measureText(text).width > e.clientWidth - 10 - 19) out.push(`${name} does not fit in its list`); }
    else if (e.scrollWidth > e.clientWidth && e.clientWidth || e.scrollHeight > e.clientHeight + 1 && e.localName === 'button') out.push(`${name} does not fit`);
  }
  // the sides: what stands in a panel begins and ends where the row under it does
  for (const [panel, row] of [['#panel', '#trL'], ['#panelR', '#trR']]) { const r = document.querySelector(row).getBoundingClientRect();
    for (const l of document.querySelectorAll(`${panel} .sl, ${panel} .row, ${panel} .sub`)) { const q = l.getBoundingClientRect(); if (l.checkVisibility() && (Math.abs(q.left - r.left) > 0.5 || Math.abs(q.right - r.right) > 0.5)) out.push(`a line of ${panel} is at ${q.left} to ${q.right}, the row under it at ${r.left} to ${r.right}`); } }
  if (document.documentElement.scrollWidth > innerWidth) out.push('the page is wider than the window');
  return out;
}

async function one([width, height], b, letters) {
  const p = await (await b.newContext({ viewport: { width, height } })).newPage(), at = `${width} x ${height}, ${letters}`, ok = (c, m) => { if (!c) bad.add(`${at}: ${m}`); };
  p.on('pageerror', e => bad.add(`${at}: ${e.message}`));
  await p.addInitScript(() => { window.__fonts = new Set(); const f = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function (...a) { window.__fonts.add(parseFloat(this.font)); return f.apply(this, a); }; });
  await p.goto(s.url); await p.waitForSelector('#plate'); await p.evaluate(() => document.fonts.ready);
  ok(await p.evaluate(() => document.querySelector('main').className) === 'land', 'not three columns');
  const look = async where => { count++; for (const m of await p.evaluate(words, [LEAST, CONTRAST])) ok(false, `${where}: ${m}`); };
  const value = id => p.evaluate(i => document.getElementById(i).value, id), centre = q => p.evaluate(x => { const r = document.querySelector(x).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, q);
  const tab = (side, t) => p.click(`#tabs${side} [data-tab=${t}]`);
  // each control of a panel: the wheel brings it into view, the mouse is on it and not on what lies over it, and a drag moves a slider
  const mouse = async panel => {
    const ids = await p.evaluate(q => [...document.querySelectorAll(`${q} :is(input, select, button, a)`)].filter(e => e.checkVisibility() && !e.disabled).map(e => e.id), panel), [px, py] = await centre(panel);
    for (const id of ids) {
      const seen = () => p.evaluate(([i, q]) => { const e = document.getElementById(i), r = e.getBoundingClientRect(), h = document.querySelector(q).getBoundingClientRect(); return r.top >= h.top - 1 && r.bottom <= h.bottom + 1 && e === document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); }, [id, panel]);
      if (!await seen()) { await p.mouse.move(px, py); for (const way of [-2000, 40, 40, 40, 40, 40, 40, 40, 40]) { await p.mouse.wheel(0, way); await p.waitForTimeout(60); if (await seen()) break; } }
      ok(await seen(), `the mouse does not come to #${id}`); count++;
      if (!id.startsWith('s_')) continue;
      const [x, y, w] = await p.evaluate(i => { const r = document.getElementById(i).getBoundingClientRect(); return [r.x, r.y + r.height / 2, r.width]; }, id), was = await value(id);
      await p.mouse.move(x + w * 0.2, y); await p.mouse.down(); const low = await value(id); await p.mouse.move(x + w * 0.8, y, { steps: 3 }); const high = await value(id); await p.mouse.up();
      ok(+low < +high, `a drag does not move #${id}: ${was}, ${low}, ${high}`);
    }
  };
  // Tab goes over all that is seen, from the first to the last; one stop in each row of tabs, and what has the keys shows it, whole
  const keys = async where => {
    const want = await p.evaluate(() => [...document.querySelectorAll('main :is(input, select, button, a)')].filter(e => e.checkVisibility() && !e.disabled && e.tabIndex >= 0 && !e.closest('#plate')).map(e => e.id || `${e.closest('.tabs').id} ${e.dataset.tab}`)), got = new Set();
    await p.evaluate(() => { document.activeElement.blur(); getSelection().removeAllRanges(); }); await p.mouse.click(1, 1);
    for (let i = 0; i < want.length + 6; i++) { await p.keyboard.press('Tab');
      const now = await p.evaluate(() => { const e = document.activeElement; if (e === document.body) return null; if (e.closest('#plate')) return { id: '#plate' };
        const c = getComputedStyle(e), r = e.getBoundingClientRect(), out = parseFloat(c.outlineOffset) + parseFloat(c.outlineWidth), h = e.closest('.panel')?.getBoundingClientRect(), cut = h && (r.left - out < h.left - 0.5 || r.right + out > h.right + 0.5 || r.top - out < h.top - 0.5 || r.bottom + out > h.bottom + 0.5);
        return { id: e.id || `${e.closest('.tabs').id} ${e.dataset.tab}`, mark: c.outlineStyle !== 'none' && out > 0, cut, seen: !h || r.top < h.bottom && r.bottom > h.top }; });
      if (!now) break; got.add(now.id); if (now.id === '#plate') continue;
      ok(now.mark, `${where}: #${now.id} has the keys and does not show it`); ok(!now.cut, `${where}: the mark of #${now.id} is cut`); ok(now.seen, `${where}: #${now.id} has the keys and is not seen`);
      if (now.id.startsWith('s_')) { const was = await value(now.id), way = await p.evaluate(i => { const e = document.getElementById(i); return e.value === e.max ? ['ArrowLeft', 'ArrowRight'] : ['ArrowRight', 'ArrowLeft']; }, now.id); await p.keyboard.press(way[0]); ok(await value(now.id) !== was, `${where}: an arrow key does not move #${now.id}`); await p.keyboard.press(way[1]); } }
    for (const id of want) ok(got.has(id), `${where}: Tab does not come to #${id}`); ok(got.has('#plate'), `${where}: Tab does not come to the picture`); count++;
  };
  try {
    for (const side of ['L', 'R']) { const said = await p.evaluate(q => [...document.querySelectorAll(`${q} button`)].map(e => getComputedStyle(e, '::after').content.slice(1, -1)), `#tabs${side}`); ok(said.join() === WORDS.join(), `the tabs say ${said}`); }
    // the longest words that a value has: first as it comes, then each slider at its two ends
    for (const end of ['', 'min', 'max']) {
      if (end) await p.evaluate(e => { for (const i of document.querySelectorAll('.sl input')) { i.value = i.id === 's_loop' ? 2 : i[e]; i.dispatchEvent(new Event('input', { bubbles: true })); } }, end);
      for (const t of TABS) { await tab('R', t); await look(`${t}, right ${end}`); await tab('L', t); await look(`${t}, left ${end}`); }
    }
    await p.click('#reset');
    await tab('L', 'melody'); await tab('R', 'drum'); await p.click('#dSync'); await p.click('#dOwn'); await look('the free drum'); await mouse('#panel'); await mouse('#panelR'); await keys('Melody and the free drum');
    await tab('L', 'sound'); await tab('R', 'fx'); await mouse('#panel'); await mouse('#panelR'); await keys('Sound and FX'); await p.click('#reset');
    // the bar of a panel that scrolls is seen, and there is none where all is seen
    const bars = await p.evaluate(() => { const e = document.querySelector('#panelR'); return { over: e.scrollHeight > e.clientHeight, room: e.offsetWidth - e.clientWidth, thumb: getComputedStyle(e, '::-webkit-scrollbar').display }; });
    ok(!bars.over || bars.room > 0 && bars.thumb !== 'none', 'FX goes on under the edge and no bar says so'); if (height >= 768) ok(!bars.over, 'FX does not fit');
    // the radar: a click on a trigger point; the pad: a held and dragged mouse is one finger; the bloom side: a click picks a stage
    const box = await p.locator('#cv').boundingBox(), spot = (x, y) => [box.x + box.width * x, box.y + box.height * y], clock = f => p.evaluate(`import(new URL('clock.js', location)).then(({ C }) => (${f})(C))`);
    const r = Math.min(box.width, box.height) * 0.465, bar = await clock('C => C.P.bars[2]'); await p.mouse.click(box.x + box.width / 2 + r, box.y + box.height / 2); ok(await clock('C => C.P.bars[2]') !== bar, 'a click does not turn a trigger point');
    await p.click('#view'); await p.mouse.move(...spot(0.3, 0.7)); await p.mouse.down(); const one = await clock('C => [...C.touches.values()].map(t => t.target)[0]'); await p.mouse.move(...spot(0.6, 0.2), { steps: 4 }); const two = await clock('C => [...C.touches.values()].map(t => t.target)[0]'); await look('the pad, held'); await p.mouse.up();
    ok(one > 0 && two > one && await clock('C => C.touches.size') === 0, `the mouse does not hold and drag a note: ${one}, ${two}`);
    const fonts = await p.evaluate(() => [...window.__fonts]); ok(fonts.length > 0 && Math.min(...fonts) >= LEAST, `the names on the pad are ${fonts} px`);
    await p.click('#view'); await tab('L', 'harmony'); await tab('R', 'fx'); await look('the bloom side, no stage'); await p.mouse.click(...spot(0.55, 0.97)); await look('the bloom side, a stage');
    ok(/^Stage \d/.test(await p.textContent('#bsel')), 'a click does not pick a stage'); await mouse('#panel'); await keys('the bloom side');
  } finally { await p.context().close(); }
}
try { for (const [i, l] of Object.keys(LETTERS).entries()) await Promise.all(SIZES.map(z => one(z, browsers[i], l))); } finally { await Promise.all(browsers.map(x => x.close())); s.close(); }
const all = [...bad]; console.log(all.length ? `desk FAILED, ${all.length}:\n${all.slice(0, 40).join('\n')}${all.length > 40 ? `\nand ${all.length - 40} more` : ''}` : `desk ok: ${count} looks and ways at ${SIZES.map(z => z.join(' x ')).join(', ')}, no word under ${LEAST} px, all in reach of a mouse and of the keys`);
if (all.length) process.exitCode = 1;
