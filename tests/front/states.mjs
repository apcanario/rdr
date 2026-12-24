// Every state of the app that a move of its controls to the library can touch. Each one begins on a fresh page (app.mjs) and ends in a picture.
// Time stands: run(ms) moves it. A canvas is compared call by call in each state, and as pixels in the pictures.
const nth = (row, n) => `${row} button:nth-child(${n})`;
const tab = async (a, t, side = 'L') => { await a.tap(`#tabs${side} [data-tab=${t}]`); };
const view = async (a, v) => { for (let i = ['radar', 'pad', 'bloom'].indexOf(v); i > 0; i--) await a.tap('#view'); };
const play = async (a, ms = 3000) => { await a.tap('#play'); await a.run(ms); };
const to = async (a, s, y = 1e4) => { await a.page.evaluate(([q, v]) => { document.querySelector(q).scrollTop = v; }, [s, y]); };
// a value as a finger gives it: the range, its words, the sound and the drawing
const give = (a, id, v) => a.page.evaluate(([q, x]) => { const i = document.querySelector(q); i.value = x; i.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v]);
const choose = (a, id, v) => a.page.selectOption(id, String(v));
const bloom = async a => { await view(a, 'bloom'); await tab(a, 'harmony'); };
const stage = async a => { await bloom(a); await a.tap('#cv', [0.55, 0.97]); }; // between the lines: a stage and no voice
// a tap on the line of the third voice: the app itself says where it is (at 0.66 of the width the first change is done, and the lines are apart)
export const lineOf = (a, v) => a.page.evaluate(async v => { const { bloomHit } = await import(new URL('screen.js', location)), c = document.querySelector('#cv'), ys = []; for (let y = 0; y < c.clientHeight; y++) if (bloomHit(c.clientWidth * 0.66, y).v === v) ys.push(y); return [0.66, (ys[ys.length >> 1] + 0.5) / c.clientHeight]; }, v);
const line = async a => { await a.tap('#cv', await lineOf(a, 2)); };
const voice = async a => { await bloom(a); await line(a); };
const finger = async a => { await view(a, 'pad'); await a.down('#cv', [0.3, 0.7]); await a.run(200); await a.move('#cv', [0.6, 0.4]); await a.run(300); };
const focus = async (a, w) => { await a.key('Shift'); await a.page.focus(w); };
const TABS = ['melody', 'harmony', 'sound', 'fx', 'drum'], none = async () => {};
const of = (list, f) => Object.fromEntries(list.map(f));

// each control: the way to it, and where it is
const CONTROLS = { view: [none, '#view'], play: [none, '#play'], dice: [none, '#dice'], reset: [none, '#reset'], tab: [none, '#tabsL [data-tab=sound]'], 'tab-on': [none, '#tabsL [data-tab=melody]'], range: [none, '#s_rings'],
  root: [a => tab(a, 'harmony'), '#root'], scale: [a => tab(a, 'harmony'), '#scale'], prog: [a => tab(a, 'harmony'), '#prog'], bprog: [bloom, '#bprog'], border: [bloom, '#border'],
  unison: [bloom, '#unison'], rover: [bloom, '#rover'], saw: [bloom, '#saw'], bdn: [stage, '#bdn'], bup: [stage, '#bup'], bcopy: [stage, '#bcopy'], badd: [stage, '#badd'], bdel: [stage, '#bdel'], 'bdn-off': [bloom, '#bdn'],
  fine: [voice, '#s_fine'], dsync: [a => tab(a, 'drum'), '#dSync'], down: [a => tab(a, 'drum'), '#dOwn'], 'range-low': [a => tab(a, 'fx'), '#s_wlen'] };
const every = (kind, act) => Object.fromEntries(Object.entries(CONTROLS).map(([k, [way, where]]) => [`${kind}-${k}`, async a => { await way(a); await act(a, where); await a.run(200); }]));
const FOCUS = every('focus', focus), PRESS = every('press', (a, w) => a.press(w)), HOVER = every('hover', (a, w) => a.move(w));

// ---- the layout with one panel: a phone, a phone on its side, a tablet upright ----
const TAB = { ...of(TABS, t => [t, a => tab(a, t)]), ...of(TABS, t => [`${t}-end`, async a => { await tab(a, t); await to(a, '#panel'); }]), bloom, 'bloom-end': async a => { await bloom(a); await to(a, '#panel'); } };
export const EVERY = { home: none, ...TAB,
  playing: a => play(a), 'playing-start': async a => { await a.tap('#play'); await a.run(60); }, 'playing-harmony': async a => { await tab(a, 'harmony'); await play(a); }, stopped: async a => { await play(a); await a.tap('#play'); await a.run(1000); },
  'chord-glides': async a => { await give(a, '#s_loop', 2); await play(a, 9000); }, 'chord-by-hand': async a => { await tab(a, 'harmony'); await play(a); await choose(a, '#root', 2); await a.run(1500); },
  thump: async a => { await tab(a, 'drum'); await give(a, '#s_drum', 1); await play(a, 2100); }, 'bars-more': async a => { await a.tap('#cv', [0.96, 0.5]); await a.tap('#cv', [0.5, 0.96]); await a.tap('#cv', [0.5, 0.04]); },
  'all-rings': async a => { for (const [k, v] of [['rings', 12], ['maxDots', 4], ['drift', 1], ['grid', 0]]) await give(a, `#s_${k}`, v); await play(a, 2000); },
  pad: a => view(a, 'pad'), 'pad-finger': finger, 'pad-after': async a => { await finger(a); await a.up(); await a.run(300); }, 'pad-playing': async a => { await view(a, 'pad'); await play(a); },
  'bloom-playing': async a => { await bloom(a); await play(a); }, 'bloom-glides': async a => { await bloom(a); await give(a, '#s_loop', 2); await play(a, 9000); }, 'bloom-stage': stage, 'bloom-voice': voice,
  'bloom-lit': async a => { await bloom(a); for (const b of ['#unison', '#rover', '#saw']) await a.tap(b); }, 'bloom-mine': async a => { await stage(a); await a.tap('#bup'); await a.tap('#bcopy'); await to(a, '#panel', 0); },
  'drum-free': async a => { await tab(a, 'drum'); await a.tap('#dSync'); await a.tap('#dOwn'); await a.run(100); }, 'drum-free-end': async a => { await tab(a, 'drum'); await a.tap('#dSync'); await a.tap('#dOwn'); await to(a, '#panel'); },
  'range-start': a => a.tap('#s_rings', [0.001, 0.5]), 'range-end': a => a.tap('#s_rings', [0.999, 0.5]), 'range-held': async a => { await a.down('#s_spread', [0.4, 0.5]); await a.move('#s_spread', [0.7, 0.5]); await a.run(100); },
  'all-low': async a => { await a.page.evaluate(() => { for (const i of document.querySelectorAll('.sl input[type=range]')) { i.value = i.min; i.dispatchEvent(new Event('input', { bubbles: true })); } }); await tab(a, 'fx'); },
  'all-high': async a => { await a.page.evaluate(() => { for (const i of document.querySelectorAll('.sl input[type=range]')) { i.value = i.max; i.dispatchEvent(new Event('input', { bubbles: true })); } }); await tab(a, 'drum'); },
};
// ---- the layout with two panels, each with its own tabs: which layer is on which side ----
const pairs = TABS.flatMap(l => TABS.filter(r => r !== l).map(r => [l, r])), two = async (a, l, r) => { await tab(a, l); await tab(a, r, 'R'); };
export const TWO = { home: none, ...of(pairs, ([l, r]) => [`${l}+${r}`, a => two(a, l, r)]), playing: a => play(a), pad: a => view(a, 'pad'), 'pad-finger': finger,
  'bloom-left': async a => { await view(a, 'bloom'); await tab(a, 'harmony'); }, 'bloom-right': async a => { await view(a, 'bloom'); await tab(a, 'harmony', 'R'); }, 'bloom-right-voice': async a => { await view(a, 'bloom'); await tab(a, 'harmony', 'R'); await line(a); },
  'bloom-playing': EVERY['bloom-playing'], 'bloom-lit': EVERY['bloom-lit'], 'swap-left': a => tab(a, 'fx'), 'swap-right': a => tab(a, 'melody', 'R'), 'drum-free-right': async a => { await tab(a, 'drum', 'R'); await a.tap('#dSync'); await a.tap('#dOwn'); },
  'press-right-tab': a => a.press('#tabsR [data-tab=sound]'), 'press-right-tab-on': a => a.press('#tabsR [data-tab=fx]'), 'focus-right-tab': a => focus(a, '#tabsR [data-tab=fx]'), 'range-held-right': async a => { await a.down('#s_echo', [0.4, 0.5]); await a.move('#s_echo', [0.7, 0.5]); await a.run(100); },
  'back-from-upright': async a => { await tab(a, 'drum', 'R'); await a.page.setViewportSize({ width: 820, height: 1180 }); await a.page.evaluate(() => window.__still.frames()); await a.page.setViewportSize({ width: 1180, height: 820 }); await a.page.evaluate(() => window.__still.frames()); } };
const WISHES = { 'more-contrast': { media: { contrast: 'more' }, go: none }, 'forced-colours': { media: { forcedColors: 'active' }, go: none }, 'forced-colours-bloom': { media: { forcedColors: 'active' }, go: stage }, 'low-playing': { low: true, go: a => play(a) },
  'mine-saved': { saved: JSON.stringify([{ name: 'Planing', key: 'lydian', start: 55, stages: [[39, 46, 50, 55, 57, 62, 67, 69.25]] }]), go: async a => { await bloom(a); await choose(a, '#bprog', 6); await a.run(100); } }, 'before-the-script': { unstarted: true, go: none }, 'dark-wish': { media: { colorScheme: 'dark' }, go: none },
  'no-sound': { broken: 'audio', go: a => a.tap('#play') } };
const some = (all, names) => Object.fromEntries(names.map(k => { if (!all[k]) throw new Error(`no state ${k}`); return [k, all[k]]; }));
const SHORT = some(EVERY, ['home', 'melody-end', 'harmony', 'fx-end', 'bloom', 'bloom-end', 'drum-free', 'playing', 'pad-finger', 'bloom-voice', 'range-end']);
export const STATES = { p360: SHORT, p390: { ...EVERY, ...FOCUS, ...PRESS, ...WISHES }, p412: SHORT, p320: SHORT, side: SHORT, port: EVERY, land: TWO, desk: { ...some(TWO, ['home', 'playing', 'melody+harmony', 'bloom-left', 'bloom-right', 'swap-left', 'pad-finger']), ...HOVER } };
// The gate (GATE_TIER=small) takes a picture of these alone: what the values do not hold (a font file, the thumb, what lies over what, the pixels of the canvas).
export const PICTURES = ['home', 'playing', 'chord-glides', 'thump', 'bloom', 'bloom-end', 'bloom-lit', 'bloom-voice', 'bloom-glides', 'pad-finger', 'drum-free', 'fx-end', 'all-high', 'focus-tab', 'focus-range', 'press-play', 'more-contrast']
  .map(n => `p390 ${n}`).concat('p320 home', 'p360 harmony', 'p412 playing', 'p412 bloom', 'side home', 'port melody', 'port fx', 'port bloom', 'land home', 'land bloom-right', 'land melody+harmony', 'desk home', 'desk hover-tab');
