// The states of rdr for the toolkit's tokens/capture.mjs: node capture.mjs <dist> <out> <this file>
const tab = (page, t) => page.click(`#tabsL [data-tab=${t}]`);
const play = async (page, run) => { await page.click("#play"); await run(3600); };
const at = async (page, fx, fy) => { const b = await page.locator("#cv").boundingBox(); return [b.x + b.width * fx, b.y + b.height * fy]; };
const bloom = async (page) => { await page.click("#view"); await page.click("#view"); await tab(page, "harmony"); };
export const states = {
  start: async () => {},
  playing: play,
  harmony: async (page, run) => { await tab(page, "harmony"); await play(page, run); },
  sound: (page) => tab(page, "sound"),
  fx: (page) => tab(page, "fx"),
  drum: async (page, run) => { await tab(page, "drum"); await play(page, run); },
  pad: async (page, run) => {
    await page.click("#view");
    const [x, y] = await at(page, 0.6, 0.4);
    await page.mouse.move(x, y + 40); await page.mouse.down(); await page.mouse.move(x, y, { steps: 5 }); await run(1000);
  },
  bloom: async (page, run) => {
    await bloom(page); await play(page, run);
    const [x, y] = await at(page, 0.5, 0.5);
    await page.mouse.click(x, y); await run(100);
  },
};
