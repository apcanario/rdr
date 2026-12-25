// What each control does today: a tap, a hold, a drag, Tab, the arrow keys; which vibration, when and how often; which calls to the
// audio, in which order and with which numbers; what is drawn; what is stored. record/behaviour.txt is the answer of the app, one block for each case.
// A case with `fault` shows a fault of today. A later session that repairs it changes the block and takes the word away.
// The engine at the end is from apcanario/esc test/front/cases.mjs, commit 475ccd8, with small edits.
import { createHash } from 'node:crypto';
import { open, pool } from './app.mjs';
import { lineOf } from './states.mjs';

const TABS = ['melody', 'harmony', 'sound', 'fx', 'drum'];
const RANGES = { melody: ['rings', 'maxDots', 'spread', 'grid', 'drift', 'probability', 'centre', 'span', 'gap'], harmony: ['chordLaps', 'glide', 'bass', 'hCentre', 'hSpan', 'hGap'], bloom: ['stageLaps', 'bGlide', 'stagger'], sound: ['loop', 'len', 'pad'],
  fx: ['tone', 'sweep', 'drive', 'chorus', 'phaser', 'wobble', 'echo', 'space', 'noise', 'ncol', 'waves', 'wlen'], drum: ['drum', 'dPunch', 'dLen', 'duck', 'dHits', 'dRand', 'dBpm', 'dDrive', 'dTone', 'dRev'] };
const tab = (r, t, side = 'L') => r.tap(`#tabs${side} [data-tab=${t}]`), view = async (r, n) => { for (let i = 0; i < n; i++) await r.tap('#view'); };
const bloom = async r => { await view(r, 2); await tab(r, 'harmony'); };
const place = async (r, t) => { if (t === 'bloom') await bloom(r); else await tab(r, t); if (t === 'drum') { await r.tap('#dSync'); await r.tap('#dOwn'); } };
const keys = list => async r => { for (const k of list) await r.key(k); };
const mine = (...p) => JSON.stringify(p), one = { name: 'Planing', key: 'lydian', start: 55, stages: [[39, 46, 50, 55, 57, 62, 67, 69.25], [41, 48, 52, 57, 59, 64, 69, 71]] };
const mark = k => `#cv ~ [data-part=radar] [data-el=mark]:nth-of-type(${k})`;
const range = a => `#cv ~ [data-part=touch-pad] [data-el=${a}]`;
const rim = k => [0.5 + 0.46 * Math.sin(k * Math.PI / 4), 0.5 - 0.46 * Math.cos(k * Math.PI / 4)];

export const CASES = [
  // ---- play, dice, reset ----
  { name: 'play: on, off, on', go: async r => { await r.tap('#play'); await r.wait(3000); await r.tap('#play'); await r.wait(2000); await r.tap('#play'); } },
  { name: 'play: two chords with every sound on', go: async r => { await r.give({ loop: 2, noise: 0.5, waves: 1, wlen: 3, drum: 1, duck: 1, dPunch: 1, echo: 0.5, sweep: 1, wobble: 1, probability: 0.5, drift: 0.5 }); await r.tap('#play'); await r.wait(18000); } },
  { name: 'play: many notes at one time', go: async r => { await r.give({ rings: 12, maxDots: 4, len: 6, loop: 2 }); await r.tap('#cv', rim(2)); await r.tap('#cv', rim(4)); await r.tap('#play'); await r.wait(5000); } },
  { name: 'play: a note, a finger and the saw leave nothing behind', go: async r => { await r.give({ loop: 2, len: 0.5 }); await r.tap('#play'); await r.wires(); await r.wait(8000); await r.tap('#play'); await r.wait(1000); await r.wires(); await view(r, 1); await r.many('#cv', [[0.2, 0.8], [0.6, 0.3]]); await r.wait(1000); await r.wires();
    await view(r, 1); await tab(r, 'harmony'); await r.tap('#saw'); await r.wires(); await r.tap('#saw', undefined, 1000); await r.wires(); } },
  { name: 'play: the drum at its own tempo', go: async r => { await place(r, 'drum'); await r.give({ drum: 0.8, dRand: 1, dHits: 7, dBpm: 133, dDrive: 0.5 }); await r.tap('#play'); await r.wait(4000); await r.tap('#dSync'); await r.wait(1000); } },
  { name: 'play: two taps in 0.1 s', go: async r => { await r.tap('#play', undefined, 100); await r.tap('#play', undefined, 100); await r.tap('#play'); } },
  { name: 'play: the phone has no sound', broken: 'audio', go: async r => { await r.tap('#play'); await r.tap('#play'); } },
  { name: 'dice: silent, then with music', go: async r => { await r.tap('#dice'); await r.tap('#dice'); await r.tap('#play'); await r.tap('#dice'); await r.wait(2000); } },
  { name: 'reset: after many changes, silent', go: async r => { await r.give({ rings: 9, drift: 0.4, echo: 1 }); await tab(r, 'harmony'); await r.choose('#root', 3); await r.choose('#scale', 'dorian'); await r.tap('#cv', rim(3)); await r.tap('#dice'); await r.tap('#reset'); } },
  { name: 'reset: with music, on the bloom side, a stage chosen', go: async r => { await bloom(r); await r.tap('#cv', [0.55, 0.97]); await r.tap('#saw'); await r.tap('#play'); await r.wait(1000); await r.tap('#reset'); await r.wait(1500); } },
  { name: 'reset: after each list and switch, layer by layer', go: async r => { await tab(r, 'drum'); await r.tap('#dSync'); await r.tap('#dOwn'); await r.tap('#reset'); await tab(r, 'harmony'); await r.choose('#root', 5); await r.choose('#scale', 'lydian'); await r.choose('#prog', 'i only'); await r.tap('#reset');
    await view(r, 2); await r.choose('#bprog', 3); await r.choose('#border', 'random'); for (const s of ['#unison', '#rover', '#saw']) await r.tap(s); await r.tap('#reset'); } },
  { name: 'dice and reset: two sides', screen: 'land', go: async r => { await r.tap('#dice'); await r.give({ rings: 8 }); await r.tap('#reset'); await r.tap('#play'); await r.tap('#dice'); await r.tap('#reset'); } },
  { name: 'keys: Enter and Space on each button', screen: 'desk', go: async r => { for (const s of ['#play', '#dice', '#reset', '#view']) { await r.focus(s); await r.key('Enter'); await r.key('Space'); } await tab(r, 'harmony'); await r.tap('#cv', [0.55, 0.97]); for (const s of ['#rover', '#bup', '#bcopy']) { await r.focus(s); await r.key('Enter'); await r.key('Space'); } await tab(r, 'drum'); for (const s of ['#dSync', '#dOwn']) { await r.focus(s); await r.key('Space'); await r.key('Enter'); } } },
  { name: 'vibration: two taps 29, 30 and 31 ms apart', go: async r => { for (const ms of [29, 30, 31]) { await r.tap('#dice', undefined, ms); await r.tap('#dice', undefined, 200); } } },
  // ---- the view button and the canvas ----
  { name: 'view: around two times, silent', go: async r => { await tab(r, 'harmony'); await view(r, 6); } },
  { name: 'view: around with music', go: async r => { await r.tap('#play'); await r.wait(1000); for (let i = 0; i < 3; i++) { await r.tap('#view'); await r.wait(1500); } } },
  { name: 'view: on while a finger is on the pad', go: async r => { await view(r, 1); await r.down('#cv', 400, [0.3, 0.6]); await r.click('#view'); await r.up(); await r.tap('#view'); } },
  { name: 'radar: a tap on each of the eight, and again', go: async r => { for (let k = 0; k < 8; k++) await r.tap('#cv', rim(k)); await r.tap('#cv', rim(0)); await r.tap('#cv', rim(5)); } },
  { name: 'radar: a tap in the middle, near the edge of it, in a corner', go: async r => { for (const p of [[0.5, 0.5], [0.5, 0.21], [0.5, 0.19], [0.97, 0.97], [0.62, 0.9]]) await r.tap('#cv', p); } },
  { name: 'radar: a drag over it', go: async r => { await r.drag('#cv', [rim(1), rim(2), rim(3)]); await r.up(); } },
  { name: 'pad: one finger, silent, then let go', go: async r => { await view(r, 1); await r.down('#cv', 500, [0.2, 0.8]); await r.drag('#cv', [[0.3, 0.7], [0.4, 0.55], [0.8, 0.3], [1.2, -0.1]], true); await r.wait(1500); await r.up(); await r.wait(1000); } },
  { name: 'pad: one finger with music, the saw on', go: async r => { await bloom(r); await r.tap('#saw'); await view(r, 2); await r.tap('#play'); await r.drag('#cv', [[0.3, 0.7], [0.5, 0.5]]); await r.up(); await r.tap('#play'); } },
  { name: 'pad: five fingers, one after the other', go: async r => { await view(r, 1); await r.many('#cv', [[0.1, 0.9], [0.3, 0.7], [0.5, 0.5], [0.7, 0.3], [0.9, 0.1]]); } },
  { name: 'pad: the system takes the finger', go: async r => { await view(r, 1); await r.down('#cv', 300, [0.5, 0.5]); await r.cancel(); } },
  { name: 'pad: its names, one stop for Tab, and a touch leaves the focus', screen: 'desk', go: async r => { await view(r, 1); await r.tree('.stage'); await r.focus('#view'); await r.key('Tab'); await r.focus('#play'); await r.tap('#cv', [0.4, 0.6]); await keys(['ArrowRight', 'ArrowUp'])(r); await r.mark(); } },
  { name: 'pad: the keys move the place, and hold a note', screen: 'desk', go: async r => { await view(r, 1); await r.focus('#view'); await keys(['Tab', 'ArrowUp', 'ArrowDown', 'PageUp', 'ArrowRight', 'PageDown', 'Shift+ArrowLeft', 'Shift+Tab', 'Tab', 'Tab', 'Shift+Tab'])(r);
    await r.hold('Enter'); await r.wait(1000); for (let i = 0; i < 5; i++) await r.hold('ArrowUp', 40); await r.letUp('ArrowUp'); await r.hold('Space'); await r.letUp('Enter'); await r.tree('#plate'); await r.letUp('Space'); await r.tree('#plate'); await keys(['End', 'ArrowUp', 'Home', 'ArrowDown', 'ArrowRight', 'End', 'Home'])(r); } },
  { name: 'pad: from edge to edge in steps, by the keys', screen: 'desk', go: async r => { await view(r, 1); await r.focus(range('y')); await r.key('Home', 0); await r.steps('ArrowUp', 'y'); await r.steps('PageDown', 'y'); await r.steps('ArrowRight', 'x'); await r.steps('Shift+ArrowLeft', 'x'); } },
  { name: 'pad: what lets go of the note of a key', screen: 'desk', go: async r => { await view(r, 1); await r.focus(range('y'));
    for (const [k, away] of [['Enter', () => r.key('Escape')], ['Space', () => r.key('Meta')], ['Enter', () => r.click('#reset')], ['ArrowUp', () => r.click('#reset')], ['Space', async () => { await r.hide(true); await r.hide(false); }], ['Enter', () => r.says('blur')], ['Enter', () => r.says('contextmenu')], ['Space', () => r.focus('#play')]]) { await r.focus(range('y')); await r.hold(k); await away(); await r.letUp(k); }
    await r.focus(range('y')); await r.hold('Enter'); await r.click('#view'); await r.hold('Enter'); await r.letUp('Enter'); await r.click('#view'); await r.click('#view'); await r.mark(); await r.focus(range('y')); await r.hold('Enter'); await r.hide(true); await r.mark(); } },
  { name: 'pad: a held note keeps its words when the settings change', screen: 'desk', go: async r => { await view(r, 1); await r.focus(range('y')); await r.hold('Space'); await r.give({ centre: 45 }); await r.tree('#plate'); await r.letUp('Space'); await r.tree('#plate'); } },
  { name: 'pad: a key that goes up as another one, or never', screen: 'desk', go: async r => { await view(r, 1); await r.focus(range('y')); await r.raw('keydown', 'PageUp', 'PageUp'); await r.raw('keyup', 'ArrowUp', 'ArrowUp'); await r.raw('keyup', 'PageUp', 'PageUp'); await r.raw('keydown', 'PageUp', 'PageUp'); await r.raw('keyup', 'ArrowUp', 'ArrowUp'); await r.raw('keydown', 'ArrowUp', 'ArrowUp'); await r.raw('keyup', 'PageUp', 'PageUp'); await r.raw('keyup', 'ArrowUp', 'ArrowUp'); await r.raw('keydown', 'Enter', 'Enter'); await r.raw('keydown', 'Enter', 'Enter'); await r.raw('keyup', 'Enter', 'Enter'); } },
  { name: 'pad: an older key that goes up leaves the note of the next one', screen: 'desk', go: async r => { await view(r, 1); await r.focus(range('y'));
    for (const away of [() => r.key('Escape'), () => r.click('#reset'), () => r.says('blur'), async () => { await r.focus('#play'); await r.focus(range('y')); }]) { await r.hold('Enter'); await away(); await r.hold('Space'); await r.letUp('Enter'); await r.wait(1000); await r.letUp('Space'); }
    await r.focus('#s_tone'); await r.hold('ArrowUp'); await r.focus(range('y')); await r.hold('Space'); await r.letUp('ArrowUp'); await r.wait(1000); await r.letUp('Space'); } },
  { name: 'pad: what does not let go of the note of a key', screen: 'desk', go: async r => { await view(r, 1); await r.focus('#s_tone'); await r.raw('keydown', 'ArrowUp', 'ArrowUp'); await r.says('blur'); await r.focus(range('y')); await r.hold('Enter'); await r.raw('keydown', 'ArrowUp', 'ArrowUp'); await r.raw('keyup', 'ArrowUp', 'ArrowUp'); await r.raw('keyup', 'PrintScreen', 'PrintScreen'); await r.key('Alt'); await r.key('Shift'); await r.letUp('Enter'); await r.hold('Tab'); await r.hold('Tab'); await r.letUp('Tab'); } },
  { name: 'pad: Control with an arrow does not end a held note', screen: 'desk', go: async r => { await view(r, 1); await r.focus(range('y')); await r.hold('Enter'); await r.key('Control+ArrowUp', 1000); await r.letUp('Enter'); } },
  { name: 'pad: a key that is held presses no button', screen: 'desk', go: async r => { await view(r, 1); for (const k of ['Enter', 'Space']) for (const s of ['#play', '#dice']) { await r.focus(range('y')); await r.hold(k); await r.tap(s); await r.hold(k); await r.hold(k); await r.letUp(k); } await r.key('Enter'); await r.key('Space'); } },
  { name: 'pad: the word is the note that sounds, and at rest the one that Enter plays', go: async r => { await view(r, 1); await r.tap('#cv', [0.5, 1 - 0.05525]); await r.tree('#plate'); await r.focus(range('y')); await r.hold('Enter'); await r.tree('#plate'); await r.letUp('Enter'); await r.down('#cv', 300, [0.5, 0.5]); await r.give({ centre: 50 }); await r.key('Enter'); await r.tree('#plate'); await r.up(); await r.tree('#plate'); } },
  { name: 'pad: the words on a phone with no sound', broken: 'audio', go: async r => { await view(r, 1); await r.focus(range('y')); await r.hold('PageUp'); await r.tree('#plate'); await r.letUp('PageUp'); await r.tree('#plate'); } },
  { name: 'pad: the keys with music, and a chord that changes under them', screen: 'desk', go: async r => { await view(r, 1); await r.give({ loop: 2 }); await r.tap('#play'); await r.focus(range('y')); await r.hold('Space'); await r.wait(9000); await r.hold('ArrowDown'); await r.letUp('ArrowDown'); await r.click('#play'); await r.letUp('Space'); await r.wait(500); } },
  { name: 'pad: fingers and keys together', go: async r => { await view(r, 1); await r.focus(range('y')); await r.mark(); await r.hold('Enter'); await r.many('#cv', [[0.1, 0.9], [0.3, 0.7], [0.5, 0.5], [0.7, 0.4]]); await r.mark(); await r.letUp('Enter'); await r.down('#cv', 300, [0.3, 0.3]); await r.hold('Space'); await r.up(); await r.letUp('Space'); await r.down('#cv', 300, [0.3, 0.3]); await r.hold('Space'); await r.letUp('Space'); await r.key('Escape'); await r.up(); await r.down('#cv', 300, [0.6, 0.6]); await r.hold('Enter'); await r.click('#view'); await r.up(); await r.letUp('Enter'); } },
  { name: 'pad: a screen reader moves the ranges, and the words follow the settings', go: async r => { await view(r, 1); await r.tree('#plate'); await r.told('y', 0.9, 'touch-pad'); await r.told('x', 0.25, 'touch-pad'); await r.tree('#plate'); await r.give({ centre: 45 }); await r.wait(0); await r.tree('#plate'); await tab(r, 'harmony'); await r.choose('#root', 6); await r.tree('#plate'); await r.tap('#reset'); await r.tree('#plate'); await r.told('y', 0.2, 'touch-pad', 100); await r.click('#view'); } },
  { name: 'pad: the mark of the keys, and none after a touch', go: async r => { await view(r, 1); await r.mark(); await r.tap('#cv', [0.4, 0.6]); await r.mark(); await r.focus('#view'); await r.key('Tab'); await r.mark(); await r.key('PageUp'); await r.mark(); await r.tap('#cv', [0.2, 0.3]); await r.mark(); await r.key('ArrowUp'); await r.mark(); } },
  { name: 'pad: the mark of the keys in forced colours', screen: 'desk', media: { forcedColors: 'active' }, go: async r => { await view(r, 1); await r.focus('#view'); await r.key('Tab'); await r.mark(); await r.tap('#cv', [0.2, 0.3]); await r.mark(); } },
  { name: 'pad: a fifth finger that is on the pad too', go: async r => { await view(r, 1); await r.many('#cv', [[0.1, 0.9], [0.3, 0.7], [0.5, 0.5], [0.7, 0.4], [0.9, 0.6]]); } },
  { name: 'pad: the view changes with four fingers down, and a finger comes back', go: async r => { await view(r, 1); await r.four('#cv', [[0.2, 0.8], [0.4, 0.6], [0.6, 0.4], [0.8, 0.2]]); } },
  { name: 'pad: a mouse', screen: 'desk', go: async r => { await view(r, 1); await r.drag('#cv', [[0.3, 0.7], [0.6, 0.4], [2, 0.4]]); await r.up(); await r.hover('#cv', [0.5, 0.5]); } },
  { name: 'bloom: a tap on each stage, on lines, between them', go: async r => { await bloom(r); for (const p of [[0.05, 0.97], [0.55, 0.97], [0.7, 0.97], [0.95, 0.97], [0.55, 0.3], [0.55, 0.5], [0.7, 0.42], [0.4, 0.6]]) await r.tap('#cv', p); } },
  { name: 'radar: the keys', screen: 'desk', go: async r => { await r.focus('#view'); await keys(['Tab', 'Space', 'ArrowRight', 'ArrowDown', 'Enter', 'Shift+Tab', 'Tab', 'ArrowLeft', 'End', 'Space', 'ArrowRight', 'ArrowUp', 'Home', 'Shift+Tab', 'Tab', 'Tab'])(r); await r.tap('#play'); await r.focus(mark(5)); await r.key('Space'); await r.wait(2000); } },
  { name: 'radar: a click with no finger, then Reset', go: async r => { for (const k of [1, 4, 8]) await r.click(mark(k)); await r.tap('#cv', rim(3)); await r.tree('#plate'); await r.tap('#reset'); await r.tree('#plate'); } },
  { name: 'radar and bloom: the other buttons of a mouse', screen: 'desk', go: async r => { for (const k of ['middle', 'right']) await r.button('#cv', k); await bloom(r); for (const k of ['middle', 'right']) await r.button('#cv', k); } },
  { name: 'bloom: the keys', screen: 'desk', go: async r => { await bloom(r); await r.focus('#view'); await keys(['Tab', 'ArrowUp', 'ArrowRight', 'ArrowRight', 'ArrowUp', 'ArrowUp', 'ArrowDown', 'End', 'ArrowUp', 'ArrowRight', 'End', 'ArrowRight', 'Home', 'Shift+Tab', 'Tab'])(r); await r.tap('#play'); await r.key('ArrowRight'); await r.focus('#cv ~ [data-part=bloom] [data-el=stage]'); await r.key('ArrowRight'); await r.tap('#bup'); await r.wait(1000); } },
  { name: 'bloom: the ranges as a screen reader moves them, and the names', go: async r => { await bloom(r); await r.tree('#plate'); await r.told('stage', 2); await r.told('line', 3); await r.tree('#plate'); await r.tap('#bcopy'); await r.tree('#plate'); await r.told('stage', 0); await r.tap('#cv', [0.55, 0.97]); await r.tree('#plate'); await r.choose('#bprog', 3); await r.tree('#plate'); } },
  { name: 'bloom: which line each pixel takes, and where the parts lie', go: async r => { for (let i = 0; i < 3; i++) { await r.lies(); if (i === 2) await r.column(0.66); await r.tap('#view'); } } },
  { name: 'strip: the names of the notes, silent, with music, on the bloom side', go: async r => { await r.tree('[data-part=strip]'); await r.give({ loop: 2 }); await r.tap('#play'); await r.wait(3000); await r.tree('[data-part=strip]'); await r.wait(8000); await r.tree('[data-part=strip]'); await view(r, 2); await r.wait(9000); await r.tree('[data-part=strip]'); await r.tap('#play'); await r.wait(2000); await r.tree('[data-part=strip]'); } },
  { name: 'pad: a note that is held while a tablet turns', screen: 'port', go: async r => { await view(r, 1); await r.down('#cv', 300, [0.4, 0.5]); await r.turn(1180, 820); await r.up(); } },
  // ---- the editor ----
  { name: 'editor: a stage up and down, silent', go: async r => { await bloom(r); await r.tap('#bup'); await r.tap('#cv', [0.55, 0.97]); await r.tap('#bup'); await r.tap('#bup'); await r.tap('#bdn'); } },
  { name: 'editor: one voice, its cents, with music', go: async r => { await bloom(r); await r.tap('#play'); await r.line(2); await r.tap('#bup'); await r.tap('#s_fine', [0.8, 0.5]); await r.drag('#s_fine', [[0.8, 0.5], [0.3, 0.5], [0.001, 0.5]]); await r.up(); await r.tap('#bdn'); await r.wait(1000); } },
  { name: 'editor: copy and add to twelve stages, delete to one', go: async r => { await bloom(r); await r.tap('#cv', [0.55, 0.97]); for (let i = 0; i < 4; i++) { await r.tap('#bcopy', undefined, 40); await r.tap('#badd', undefined, 40); } await r.tap('#bcopy'); for (let i = 0; i < 12; i++) await r.tap('#bdel', undefined, 40); } },
  { name: 'editor: fine, by the keys', screen: 'desk', go: async r => { await bloom(r); await r.line(3); await r.focus('#s_fine'); await keys(['ArrowRight', 'ArrowRight', 'PageUp', 'End', 'ArrowLeft', 'Home'])(r); } },
  { name: 'editor: fine, each value', go: async r => { await bloom(r); await r.line(4); await r.words('#s_fine'); } },
  { name: 'editor: Fine at -50 keeps its note, its word and its place', go: async r => { await bloom(r); await r.line(4); for (const fine of [-50, -40, -50, 0, -50]) await r.give({ fine }); for (const s of ['#bup', '#bcopy', '#badd']) await r.tap(s); await r.line(4); await r.tap('#bdel'); await r.line(4); await r.reload(); await bloom(r); await r.choose('#bprog', 6); await r.line(4); await r.give({ fine: -49 }); } },
  { name: 'editor: an old saved half of a half step, and a broken `low`', saved: mine({ ...one, stages: [[39, 46, 50, 54.5, 57, 62, 67, 69], one.stages[1]] }, { ...one, name: 'Broken', low: [[1]] }), go: async r => { await bloom(r); await r.choose('#bprog', 6); await r.line(3); await r.give({ fine: 49 }); await r.choose('#bprog', 7); await r.line(3); await r.give({ fine: -50 }); } },
  { name: 'editor: the stage on another progression, then on none', go: async r => { await bloom(r); await r.tap('#cv', [0.95, 0.97]); await r.choose('#bprog', 3); await r.tap('#cv', [0.95, 0.97]); await r.tap('#bup'); await r.choose('#bprog', 3); await r.tap('#cv', [0.55, 0.97]); await r.tap('#bup'); await r.reload(); await bloom(r); await r.choose('#bprog', 7); } },
  { name: 'storage: good, bad and broken progressions', saved: mine(one, { name: 'x' }, { ...one, stages: [[1, 2]] }, 7), go: async r => { await bloom(r); await r.choose('#bprog', 6); await r.wait(200); } },
  { name: 'storage: blocked', broken: 'storage', go: async r => { await bloom(r); await r.line(2); await r.tap('#s_fine', [0.8, 0.5]); await r.line(5); await r.tap('#bup'); await r.tap('#play'); } },
  { name: 'storage: full', broken: 'full', go: async r => { await bloom(r); await r.line(2); await r.tap('#s_fine', [0.8, 0.5]); await r.line(5); await r.tap('#bup'); } },
  { name: 'storage: no list', saved: '{"a":', go: async r => { await bloom(r); } },
  // ---- the tabs ----
  { name: 'tabs: a tap on each, and on the chosen one', go: async r => { for (const t of [...TABS, 'drum', 'melody']) await tab(r, t); } },
  { name: 'tabs: the panel goes to its top, also from the chosen one', go: async r => { await tab(r, 'fx'); await r.scroll('#panel', 150); await tab(r, 'fx'); await r.scroll('#panel', 150); await tab(r, 'melody'); await r.scroll('#panel', 90); await tab(r, 'fx'); } },
  { name: 'tabs: with music, on the bloom side and back', go: async r => { await r.tap('#play'); for (const t of ['harmony', 'sound']) await tab(r, t); await view(r, 2); for (const t of ['harmony', 'sound', 'harmony']) await tab(r, t); await view(r, 1); } },
  { name: 'tabs: two sides, each tab on the left, then on the right', screen: 'land', go: async r => { for (const s of ['L', 'R']) for (const t of [...TABS, 'drum']) await tab(r, t, s); } },
  { name: 'tabs: two sides, the place in each panel', screen: 'side2', go: async r => { await tab(r, 'drum', 'R'); await tab(r, 'fx'); await r.scroll('#panel', 60); await tab(r, 'melody', 'R'); await r.scroll('#panelR', 40); await tab(r, 'melody', 'R'); await tab(r, 'fx', 'R'); await r.scroll('#panelR', 40); await tab(r, 'drum'); await r.scroll('#panel', 30); await tab(r, 'harmony', 'R'); } },
  { name: 'tabs: two sides, on the bloom side', screen: 'land', go: async r => { await view(r, 2); await tab(r, 'harmony', 'R'); await tab(r, 'harmony'); await view(r, 1); await tab(r, 'harmony', 'R'); } },
  { name: 'tabs: two taps in 0.05 s', go: async r => { await tab2(r, 'harmony', 20); await tab2(r, 'sound', 29); await tab2(r, 'fx', 50); await tab2(r, 'drum', 400); } },
  { name: 'tabs: a press that leaves the tab', go: async r => { await r.down('#tabsL [data-tab=sound]', 200); await r.drag('#tabsL [data-tab=sound]', [[0.5, 0.5], [0.5, -3]], true); await r.up(); } },
  { name: 'tabs: the other buttons of a mouse', screen: 'desk', go: async r => { for (const k of ['middle', 'right']) await r.button('#tabsL [data-tab=sound]', k); } },
  { name: 'tabs: arrows, Home, End', screen: 'desk', go: async r => { await r.focus('#tabsL [data-tab=melody]'); await keys(['ArrowRight', 'ArrowRight', 'ArrowLeft', 'End', 'ArrowRight', 'Home'])(r); await r.focus('#tabsR [data-tab=fx]'); await keys(['ArrowRight', 'Home', 'ArrowLeft'])(r); } },
  { name: 'tabs: Enter and Space', screen: 'desk', go: async r => { await r.focus('#tabsL [data-tab=sound]'); await r.key('Enter'); await r.focus('#tabsL [data-tab=fx]'); await r.key('Space'); await r.focus('#tabsR [data-tab=drum]'); await r.key('Enter'); } },
  // ---- the switches ----
  { name: 'switches: bloom, each on and off, silent', go: async r => { await bloom(r); for (const s of ['#unison', '#rover', '#saw']) { await r.tap(s); await r.tap(s); } } },
  { name: 'switches: bloom, each on and off, with music', go: async r => { await bloom(r); await r.tap('#play'); for (const s of ['#unison', '#rover', '#saw']) { await r.tap(s, undefined, 1000); await r.tap(s, undefined, 1000); } } },
  { name: 'switches: the saw off for 649 and 650 ms', go: async r => { await bloom(r); await r.tap('#play'); await r.tap('#saw'); await r.tap('#saw', undefined, 500); await r.tap('#saw'); await r.tap('#saw', undefined, 0); await r.wait(649); await r.wait(1); } },
  { name: 'switches: drum, silent and with music', go: async r => { await tab(r, 'drum'); for (let i = 0; i < 2; i++) { await r.tap('#dSync'); await r.tap('#dOwn'); } await r.give({ drum: 1 }); await r.tap('#play'); await r.tap('#dSync'); await r.tap('#dOwn'); await r.wait(1000); } },
  { name: 'switches: two taps in 0.1 s on each', go: async r => { await bloom(r); for (const s of ['#unison', '#rover', '#saw']) { await r.tap(s, undefined, 100); await r.tap(s); } await tab(r, 'drum'); for (const s of ['#dSync', '#dOwn']) { await r.tap(s, undefined, 100); await r.tap(s); } } },
  { name: 'switches: Enter and Space', screen: 'desk', go: async r => { await bloom(r); for (const s of ['#unison', '#saw']) { await r.focus(s); await r.key('Enter'); await r.key('Space'); } } },
  // ---- the lists ----
  { name: 'lists: root, each value', go: async r => { await tab(r, 'harmony'); for (let i = 0; i < 12; i++) await r.choose('#root', i); } },
  { name: 'lists: scale and progression, each value', go: async r => { await tab(r, 'harmony'); for (const s of ['minorPent', 'majorPent', 'dorian', 'lydian', 'minor', 'major']) await r.choose('#scale', s); for (const s of ['i · iv', 'i · VII · VI · VII', 'i only', 'i · VI · III · VII']) await r.choose('#prog', s); } },
  { name: 'lists: with music, each one glides', go: async r => { await tab(r, 'harmony'); await r.tap('#play'); await r.choose('#root', 4); await r.wait(1500); await r.choose('#scale', 'major'); await r.wait(500); await r.choose('#prog', 'i · iv'); await r.wait(1500); } },
  { name: 'lists: bloom, each progression and order, with music', go: async r => { await bloom(r); await r.tap('#play'); for (let i = 1; i < 6; i++) await r.choose('#bprog', i); for (const o of ['together', 'low to high', 'high to low', 'largest leap first', 'random']) await r.choose('#border', o); } },
  { name: 'lists: the arrow keys', screen: 'desk', go: async r => { await tab(r, 'harmony'); await r.focus('#root'); await keys(['ArrowDown', 'ArrowUp', 'End'])(r); } },
  // ---- the ranges ----
  ...Object.keys(RANGES).map(t => ({ name: `ranges: ${t}, a tap and a drag on each, silent`, go: async r => { await place(r, t); for (const k of RANGES[t]) { await r.tap(`#s_${k}`, [0.3, 0.5], 50); await r.drag(`#s_${k}`, [[0.3, 0.5], [0.65, 0.5], [1.2, 0.5]]); await r.up(); } } })),
  ...Object.keys(RANGES).map(t => ({ name: `ranges: ${t}, a tap on each with music`, go: async r => { await place(r, t); if (t === 'drum') await r.give({ drum: 0.5 }); await r.tap('#play'); for (const k of RANGES[t]) await r.tap(`#s_${k}`, [0.8, 0.5], 300); } })),
  ...Object.keys(RANGES).map(t => ({ name: `ranges: ${t}, each value and its word`, go: async r => { await place(r, t); for (const k of RANGES[t]) await r.words(`#s_${k}`); } })),
  { name: 'ranges: the keys', screen: 'desk', go: async r => { await r.focus('#s_spread'); await keys(['ArrowRight', 'ArrowUp', 'ArrowLeft', 'PageUp', 'PageDown', 'End', 'Home', 'ArrowLeft', 'Tab', 'ArrowRight'])(r); } },
  { name: 'ranges: a hold with no move, then the system takes the finger', go: async r => { await r.down('#s_rings', 800, [0.3, 0.5]); await r.drag('#s_rings', [[0.3, 0.5], [0.5, 0.5]], true); await r.cancel(); } },
  { name: 'ranges: a finger that moves up on one scrolls the panel', go: async r => { await r.drag('#s_maxDots', [[0.5, 0.5], [0.5, 0], [0.5, -1], [0.5, -2], [0.5, -4]]); await r.up(); } },
  { name: 'ranges: a drag of twenty steps with music', go: async r => { await tab(r, 'fx'); await r.tap('#play'); await r.drag('#s_tone', Array.from({ length: 20 }, (_, i) => [0.95 - i * 0.04, 0.5])); await r.up(); } },
  { name: 'ranges: a tap on the word and on the value', go: async r => { await r.tap('#s_rings', [-0.3, 0.5]); await r.tap('#s_rings', [1.2, 0.5]); } },
  // ---- the page ----
  { name: 'page: the wheel of a mouse over a panel', screen: 'desk2', go: async r => { await tab(r, 'fx'); await r.wheel('#panel', 120); } },
  { name: 'page: every size where the layout changes, with music', go: async r => { await tab(r, 'sound'); await r.tap('#play'); for (const [w, h] of [[599, 900], [600, 900], [600, 600], [601, 600], [899, 700], [900, 700], [900, 559], [900, 560], [900, 901], [390, 844]]) await r.turn(w, h); } },
  { name: 'page: a little lower, as when the bar of the browser comes', go: async r => { await tab(r, 'fx'); await r.scroll('#panel', 60); await r.turn(390, 800); await r.turn(390, 844); } },
  { name: 'page: a tablet that turns, Melody on both sides', screen: 'land', go: async r => { await tab(r, 'melody', 'R'); await r.turn(820, 1180); await tab(r, 'melody'); await r.turn(1180, 820); } },
  { name: 'page: a tablet that turns, the keys keep their place', screen: 'desk', go: async r => { for (const [s, k] of [['#tabsR [aria-selected=true]', 'End'], ['#dice', 'Enter'], ['#s_loop', 'ArrowRight'], ['#s_drum', 'ArrowRight'], ['#play', 'Shift+Tab']]) { if (s === '#s_loop') await tab(r, 'sound'); await r.focus(s); await r.key(k); await r.turn(820, 1180); await r.key('Shift+Tab', 0); await r.key('Tab', 0); await r.turn(1280, 800); } } },
  { name: 'page: hidden and seen again while it plays', go: async r => { await r.tap('#play'); await r.hide(true); await r.wait(1000); await r.hide(false); } },
  { name: 'page: a tablet that turns, the same layer on both sides', screen: 'port', go: async r => { await tab(r, 'fx'); await r.turn(1180, 820); await tab(r, 'sound', 'R'); await tab(r, 'sound'); await r.turn(820, 1180); await tab(r, 'fx'); await r.turn(1180, 820); } },
  { name: 'page: Tab over it, a phone', screen: 'phonekeys', go: async r => { for (let i = 0; i < 20; i++) await r.key('Tab', 0); } },
  { name: 'page: Tab over it, two sides', screen: 'desk', go: async r => { for (let i = 0; i < 38; i++) await r.key('Tab', 0); } },
  { name: 'page: Shift+Tab from the end, the bloom side', screen: 'desk', go: async r => { await bloom(r); for (let i = 0; i < 40; i++) await r.key('Shift+Tab', 0); } },
  { name: 'click: with no finger and no key, as a screen reader does it', go: async r => { for (const s of ['#play', '#tabsL [data-tab=drum]', '#dSync', '#view', '#view', '#tabsL [data-tab=harmony]', '#unison', '#saw', '#dice', '#reset', '#play']) await r.click(s); } },
  { name: 'first: each kind of control, twice in one visit', go: async r => { for (let i = 0; i < 2; i++) { await tab(r, 'drum'); await r.tap('#dOwn'); await r.tap('#s_dPunch', [0.2 + i / 2, 0.5]); await tab(r, 'harmony'); await r.choose('#root', 2 + i); await r.tap('#play'); await r.tap('#cv', rim(6)); await view(r, 2); await tab(r, 'harmony'); await r.tap('#cv', [0.55, 0.97]); await r.tap('#bup'); await r.tap('#rover'); await view(r, 1); await tab(r, 'sound'); await tab(r, 'sound'); } await r.tree(); } },
  // ---- what a screen reader is told ----
  { name: 'names: the page', go: r => r.tree() },
  { name: 'names: each layer', go: async r => { for (const t of TABS.slice(1)) { await tab(r, t); await r.tree('#panel'); } } },
  { name: 'names: the bloom side', go: async r => { await bloom(r); await r.tree(); await r.tap('#unison'); await r.tap('#saw'); await r.tree('#panel'); } },
  { name: 'names: two sides', screen: 'land', go: async r => { await r.tree(); await tab(r, 'melody', 'R'); await r.tree('#colR'); } },
];
const tab2 = (r, t, ms) => r.tap(`#tabsL [data-tab=${t}]`, undefined, ms);

async function play(b, url, { name, fault, go, ...how }, names) {
  const a = await open(b, url, how.screen ?? 'p390', { ...how, names }), out = [`## ${name}${how.screen ? ` (${how.screen})` : ''}`];
  let was = await a.state();
  if (fault) out.push(`TODAY: FAULT: ${fault}`);
  if (how.saved || name === 'names: the page') out.push(`begins: ${Object.entries(was).map(([k, v]) => `${k}: ${v}`).join(', ')}`);
  if (how.saved || how.screen || how.broken || name === 'names: the page') out.push(`at time 0: ${a.first}`);
  await a.drawn(); // how often the page is measured while it loads is chance
  for (const l of a.loaded) out.push(`at the start: ${l.join(' ')}`);
  const after = async (text, ms) => {
    out.push(`- ${text}`);
    const begun = await a.log(); await a.run(ms); const log = [...begun, ...await a.log()], of = k => log.filter(l => l[0] === k).map(l => l[1]), now = await a.state();
    const buzz = of('buzz'), sound = of('audio');
    if (buzz.length) out.push(`    vibrates ${buzz.length > 1 ? `${buzz.length} times: ` : ''}${buzz.join(', ')}${buzz.length === 1 && sound.length ? (log.findIndex(l => l[0] === 'audio') < log.findIndex(l => l[0] === 'buzz') ? ' after the sound' : ' before the sound') : ''}`);
    for (const s of of('stored')) out.push(`    stores ${s.length > 90 ? `${s.slice(0, 80)}... ${s.length} letters, ${createHash('sha256').update(s).digest('hex').slice(0, 10)}` : s}`);
    for (const k of Object.keys(now)) if (now[k] !== was[k]) out.push(`    ${k}: ${was[k]} -> ${now[k]}`);
    const moves = [...new Set(of('motion'))].sort(); if (moves.length) out.push(`    moves ${moves.join(' · ')}`);
    for (const k of ['wake', 'says', 'error']) for (const l of of(k)) out.push(`    ${k} ${l}`);
    if (sound.length) out.push(`    audio ${sound.length} calls, ${createHash('sha256').update(sound.join('\n')).digest('hex').slice(0, 10)}`);
    const drawn = await a.drawn(); if (drawn) out.push(`    draws ${drawn}`);
    was = now;
  };
  const nice = s => (Array.isArray(s) ? `at ${s.map(Math.round)}` : s), part = p => (p ? ` at ${p.map(v => +v.toFixed(3))}` : ''), frames = () => a.page.evaluate(() => window.__still.frames());
  const touch = (type, touchPoints) => a.cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
  const r = {
    tap: async (s, p, ms = 400) => { await a.tap(s, p); await after(`tap ${nice(s)}${part(p)}`, ms); },
    down: async (s, ms = 400, p) => { await a.down(s, p); await after(`press ${nice(s)}${part(p)}`, ms); }, up: async () => { await a.up(); await after('let go', 400); }, hover: async (s, p) => { await a.move(s, p); await after(`over ${s}${part(p)}`, 100); },
    drag: async (s, points, on = false) => { for (const [i, p] of points.entries()) { await (i || on ? a.move(s, p) : a.down(s, p)); await after(`${i || on ? 'move to' : 'press'} ${s}${part(p)}`, 60); } },
    cancel: async () => { await touch('touchCancel', []); await frames(); await after('the system takes the touch', 400); },
    // fingers that come one after the other and stay, a move of all, then they go (one alone cannot go: the browser's protocol lets go of all)
    many: async (s, points) => { const at = await a.page.evaluate(([q, l]) => { const b = document.querySelector(q).getBoundingClientRect(); return l.map(([x, y], id) => ({ x: b.x + b.width * x, y: b.y + b.height * y, id })); }, [s, points]);
      for (let i = 1; i <= at.length; i++) { await touch('touchStart', at.slice(0, i)); await frames(); await after(`finger ${i} on ${s}`, 100); }
      const next = at.map(p => ({ ...p, y: p.y + 20 })); await touch('touchMove', next); await frames(); await after('all move 20 px down', 200);
      await touch('touchEnd', []); await frames(); await after('all let go', 400); },
    // fingers that are down while the view goes round; then they move, a fifth comes, and all go
    four: async (s, points) => { const at = await a.page.evaluate(([q, l]) => { const b = document.querySelector(q).getBoundingClientRect(); return l.map(([x, y], id) => ({ x: b.x + b.width * x, y: b.y + b.height * y, id })); }, [s, points]);
      for (let i = 1; i <= at.length; i++) { await touch('touchStart', at.slice(0, i)); await frames(); } await after(`${at.length} fingers`, 100); await r.click('#view'); const next = at.map(p => ({ ...p, y: p.y + 20 })); await touch('touchMove', next); await frames(); await after('they move', 100);
      await r.click('#view'); await r.click('#view'); await touch('touchStart', [...next, { x: at[0].x + 40, y: at[0].y, id: 9 }]); await frames(); await after('one more comes', 100); await touch('touchMove', at.map(p => ({ ...p, x: p.x + 9 })).concat({ x: at[0].x + 60, y: at[0].y, id: 9 })); await frames(); await after('all move', 100); await touch('touchEnd', []); await frames(); await after('all let go', 400); },
    key: async (k, ms = 400) => { await a.key(k); await after(`key ${k}`, ms); }, wait: ms => after(`wait ${ms / 1000} s`, ms),
    focus: async s => { await a.page.focus(s); await a.run(0); await after(`focus ${s}`, 0); },
    click: async s => { await a.page.evaluate(q => document.querySelector(q).click(), s); await frames(); await a.run(0); await after(`click ${s}`, 400); },
    // the surface of the view that is on lies on the big canvas, the words of the strip on the small one, and the page has their styles
    lies: async () => { out.push(...await a.page.evaluate(() => { const box = q => { const b = document.querySelector(q)?.getBoundingClientRect(); return b && [b.x, b.y, b.width, b.height]; }, off = (p, q) => box(p)?.map((v, i) => +(v - box(q)[i]).toFixed(3)).join(' ') ?? 'not there';
      return [`    the surface is off the canvas by ${off('#plate > :not([hidden]) > [data-el=surface]', '#cv')}, the words off the strip by ${off('[data-el=notes]', '#strip')}`, `    styles ${[...document.styleSheets].map(s => s.href?.split('/rdr/')[1] ?? 'the page').join(', ')}`]; })); },
    // the stage and the voice that a tap at each pixel of one column would take
    column: async x => { out.push(`    down the column at ${x}: ${await a.page.evaluate(async x => { const { bloomHit } = await import(new URL('screen.js', location)), c = document.querySelector('#cv'), list = []; for (let y = 0; y <= c.clientHeight; y++) { const { s, v } = bloomHit(c.clientWidth * x, y), one = `${s}/${v}`; if (list.at(-1)?.[0] !== one) list.push([one, y]); } return list.map(([k, y]) => `${k} from ${y}`).join(', '); }, x)}`); },
    // a range of a part, moved with no key and no finger
    told: async (el, v, of = 'bloom', ms = 400) => { await a.page.evaluate(([q, x, p]) => { const i = document.querySelector(`#cv ~ [data-part=${p}] [data-el=${q}]`); i.value = x; i.dispatchEvent(new Event('input', { bubbles: true })); }, [el, v, of]); await frames(); await a.run(0); await after(`the range ${el} is moved to ${v}`, ms); },
    // a key that goes down and stays (a second time: it repeats), and goes up
    hold: async (k, ms = 400) => { await a.page.keyboard.down(k); await frames(); await a.run(0); await after(`hold ${k}`, ms); }, letUp: async (k, ms = 400) => { await a.page.keyboard.up(k); await frames(); await a.run(0); await after(`let go of ${k}`, ms); },
    // a key until the range moves no more: how often, and each word on the way
    steps: async (k, el) => { const read = () => a.page.evaluate(q => { const i = document.querySelector(q); return [i.value, i.getAttribute('aria-valuetext')]; }, range(el)), words = []; let n = -1, was = [], now = await read();
      while (was[0] !== now[0] && n < 200) { n++; if (words.at(-1) !== now[1]) words.push(now[1]); was = now; await a.page.keyboard.press(k); now = await read(); } await frames(); await after(`${k} ${n} times, to ${now[0]}: ${words.length > 45 ? `${words.slice(0, 3).join(', ')} ... ${words.slice(-3).join(', ')}` : words.join(', ')}`, 400); },
    raw: async (type, code, key) => { await a.page.evaluate(([t, c, k]) => { document.activeElement.dispatchEvent(new KeyboardEvent(t, { code: c, key: k, bubbles: true, cancelable: true })); }, [type, code, key]); await frames(); await a.run(0); await after(`${type} with the code ${code}`, 400); },
    says: async type => { await a.page.evaluate(t => { dispatchEvent(new Event(t)); }, type); await frames(); await a.run(0); await after(`the window says ${type}`, 400); },
    // what a person sees of the keys on the pad: the line round it, the square at the place, and how far their colours are from the ground
    mark: async () => { out.push(await a.page.evaluate(() => { const p = document.querySelector('[data-part=touch-pad]'), o = getComputedStyle(p), s = getComputedStyle(p.firstElementChild, '::after'), rgb = c => c.match(/[\d.]+/g).slice(0, 3).map(Number);
      const light = c => { const [r, g, b] = rgb(c).map(v => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }, ground = getComputedStyle(document.body).backgroundColor, far = c => { const [x, y] = [light(c), light(ground)].sort((m, n) => n - m); return `${c} on ${ground}, ${((x + 0.05) / (y + 0.05)).toFixed(1)}:1`; };
      return `    the mark: ${o.outlineStyle === 'none' ? 'no line' : `a line of ${o.outlineWidth}, ${far(o.outlineColor)}`}; ${s.content === 'none' ? 'no square' : `a square of ${s.width} at ${s.left} from the left and ${s.bottom} from the foot, ${s.borderTopWidth}, ${far(s.borderTopColor)}`}; the view button ${/, 0\)$/.test(getComputedStyle(document.querySelector('#view')).backgroundColor) ? 'hides nothing' : 'has a ground'}`; })); },
    choose: async (s, v) => { await a.page.selectOption(s, String(v)); await frames(); await a.run(0); await after(`choose ${v} in ${s}`, 400); },
    give: async set => { await a.page.evaluate(o => { for (const [k, v] of Object.entries(o)) { const i = document.querySelector(`#s_${k}`); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); } }, set); await after(`the ranges at ${Object.entries(set).map(x => x.join(' ')).join(', ')}`, 0); },
    // the wobble is the node that holds the most: what has ended must not be among it
    wires: async () => { out.push(`    ${await a.page.evaluate(() => window.__still.wires())} parameters are held by the wobble`); },
    line: async v => { await r.tap('#cv', await lineOf(a, v)); },
    scroll: async (s, y) => { await a.page.evaluate(([q, v]) => { document.querySelector(q).scrollTop = v; }, [s, y]); await after(`${s} at ${y}`, 0); },
    wheel: async (s, y) => { await a.move(s); await a.page.mouse.wheel(0, y); await a.page.waitForFunction(q => document.querySelector(q).scrollTop > 0, s, { polling: 50, timeout: 3000 }).catch(() => {}); await after(`wheel over ${s}`, 0); },
    turn: async (width, height) => { await a.page.setViewportSize({ width, height }); await frames(); await after(`the screen is ${width} x ${height}`, 100); },
    button: async (s, button) => { await a.move(s); await a.page.mouse.down({ button }); await a.page.mouse.up({ button }); await frames(); await after(`${button} button on ${s}`, 400); },
    // each value of a range: its word, and in one sum the settings, the drawing and the audio that it gives
    words: async s => { const seen = await a.page.evaluate(q => { const i = document.querySelector(q), o = i.closest('.sl').querySelector('output'), n = Math.round((i.max - i.min) / i.step), list = []; let told = true;
      for (let k = 0; k <= n; k++) { i.value = +i.min + k * i.step; i.dispatchEvent(new Event('input', { bubbles: true })); told &&= i.getAttribute('aria-valuetext') === o.textContent; list.push(`${i.value} ${o.textContent}`); }
      return { list, told }; }, s), { list, told } = seen;
      const short = list.filter((l, i) => !i || l.slice(l.indexOf(' ')) !== list[i - 1].slice(list[i - 1].indexOf(' '))); await after(`${s}, ${list.length} values: ${short.length > 45 ? `${short.slice(0, 3).join(', ')} ... ${short.slice(-3).join(', ')}, ${createHash('sha256').update(short.join()).digest('hex').slice(0, 10)}` : short.join(', ')}`, 0); out.push(`    a screen reader is told ${told ? 'the same words' : 'the number'}`); },
    reload: async () => { await a.reload(); await a.drawn(); await after('reload', 0); },
    hide: async on => { await a.page.evaluate(h => { Object.defineProperty(document, 'hidden', { value: h, configurable: true }); Object.defineProperty(document, 'visibilityState', { value: h ? 'hidden' : 'visible', configurable: true }); document.dispatchEvent(new Event('visibilitychange', { bubbles: true })); }, on); await after(on ? 'the page is hidden' : 'the page is seen again', 400); },
    tree: async (s = 'body') => { out.push(...(await a.page.locator(s).ariaSnapshot()).split('\n').map(l => `    ${l}`)); // the tree prints the number of a slider and not its words
      out.push(...await a.page.evaluate(q => [...document.querySelector(q).querySelectorAll('[aria-valuetext]')].filter(x => x.checkVisibility()).map(x => `    ${x.id || x.getAttribute('aria-label')} is told as "${x.getAttribute('aria-valuetext')}"`), s));
      out.push(...await a.page.evaluate(q => [...document.querySelector(q).querySelectorAll('output:not([aria-live=off])')].filter(x => x.checkVisibility()).map(x => `    the word "${x.textContent}" is told two times`), s)); } };
  try { await go(r); return out.join('\n'); } catch (e) { throw new Error(`case "${name}": ${e.message}`); } finally { await a.close(); }
}
/** The behaviour of the app as text. only: the cases whose name begins with one of these. */
export async function behaviour(b, url, workers, names, only) {
  const list = CASES.filter(c => !only || only.some(n => c.name.startsWith(n)));
  return (await pool(list, workers, c => play(b, url, c, names))).join('\n\n') + '\n';
}
