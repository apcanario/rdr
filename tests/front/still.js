// Runs in the page before the app. It holds time and chance still, and writes down what the app does with the phone.
// The app is not changed: what it calls (clock, audio, vibration, storage) is replaced under it.
// Time moves only in __still.run(ms): Date, performance.now, timers, animation frames, the audio clock, and each CSS transition
// and animation. The browser's own animation clock is stopped by app.mjs (playback rate 0). The counter comes from
// apcanario/toolkit tokens/capture.mjs; the audio here is a stand-in that writes each call down and makes no sound.
// From apcanario/esc test/front/still.js, commit 475ccd8. The parts "the audio", "the canvas" and "what the app is in" are rdr's own.
(() => {
  const frame = window.requestAnimationFrame.bind(window); // the real one: an input arrives with a frame
  let t = 0, ids = 0, seed = 1;
  const epoch = Date.UTC(2026, 0, 1), queue = new Map(), log = [], Real = Date;
  let lost = 0, held = null, away = false; // the audio clock: how long it stood in all, and since when it stands now (a phone call). away: the page is behind another
  const say = (kind, what, at = t) => log.push(window.__stamp ? [kind, what, at] : [kind, what]); // the long runs (run.mjs) want the time of each line
  const add = (fn, at, every, args) => { queue.set(++ids, { fn, at, every, args }); return ids; };
  const wait = ms => Math.max(1, Number(ms) || 0);
  window.setTimeout = (fn, ms, ...args) => add(fn, t + wait(ms), 0, args);
  window.setInterval = (fn, ms, ...args) => add(fn, t + wait(ms), wait(ms), args);
  window.requestAnimationFrame = fn => { const id = add(fn, (Math.floor(t / 16) + 1) * 16, 0); queue.get(id).frame = true; return id; };
  window.clearTimeout = window.clearInterval = window.cancelAnimationFrame = id => { queue.delete(id); };
  window.Date = class extends Real { constructor(...a) { super(...(a.length ? a : [epoch + t])); } static now() { return epoch + t; } };
  performance.now = () => t;
  Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ---- the phone: vibration, storage, wake lock ----
  const locks = []; // the browser takes them away when the page is hidden
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') for (const l of locks.splice(0)) l.released = true; }, true);
  Object.defineProperty(Navigator.prototype, 'vibrate', { value: p => { say('buzz', JSON.stringify(p)); return true; } });
  Object.defineProperty(Navigator.prototype, 'wakeLock', { value: { request: async () => { say('wake', 'on'); if (window.__broken === 'late lock') await new Promise(done => window.setTimeout(done, 300)); if (document.visibilityState === 'hidden') throw new Error('the page is hidden'); const lock = { released: false, release: async () => { say('wake', 'off'); lock.released = true; } }; locks.push(lock); return lock; } } });
  const put = Storage.prototype.setItem;
  if (window.__broken === 'storage') Object.defineProperty(window, 'localStorage', { get() { throw new Error('the storage is blocked'); } });
  Storage.prototype.setItem = function (k, v) { if (window.__broken === 'full') throw new Error('the storage is full'); say('stored', `${k} ${v}`); return put.call(this, k, v); };

  // ---- the audio: each node and parameter has a number; each call and each written property is a line. The time is the held clock ----
  let nodes = 0; const wires = new Set(), ends = new Map(); // ends: when a node was told to stop
  const sum = list => { let h = 0x811c9dc5; for (const v of list) h = Math.imul(h ^ Math.round(v * 1e5), 0x01000193); return (h >>> 0).toString(16); };
  const num = v => (typeof v === 'number' ? +v.toFixed(5) : v?.id ?? (v?.length > 9 && typeof v !== 'string' ? `list ${v.length} ${sum(v)}` : typeof v === 'function' ? 'a function' : v));
  // a property that the app writes is a line too: type, curve, buffer, loop, onended, automationRate
  const told = (o, id) => new Proxy(o, { set(x, k, v) { x[k] = v; if (k !== 'v') say('audio', `${id}.${String(k)}=${num(v)}`); return true; } });
  class Param { constructor(id) { this.id = id; this.v = 0; } get value() { return this.v; } set value(v) { this.v = v; } }
  for (const m of ['setValueAtTime', 'linearRampToValueAtTime', 'exponentialRampToValueAtTime', 'setTargetAtTime', 'cancelScheduledValues'])
    Param.prototype[m] = function (...a) { if (m !== 'cancelScheduledValues') this.v = a[0]; say('audio', `${this.id}.${m}(${a.map(num)})`); return this; };
  const make = (kind, params) => function (...how) { const id = `${kind}${++nodes}`, o = { id, connect: x => { say('audio', `${id}>${x.id ?? 'out'}`); if (x instanceof Param) wires.add(`${id}>${x.id}`); return x; },
    // wires is what is held. To let go of a parameter of a voice that has ended makes no sound, so it is no line; of one that still sounds it is. As in the browser, only what is connected can go
    disconnect: x => { if (!x) { say('audio', `${id}.disconnect`); for (const w of wires) if (w.startsWith(`${id}>`)) wires.delete(w); return; }
      if (!wires.delete(`${id}>${x.id}`)) throw new Error(`${id} is not connected to ${x.id}`); if (!((ends.get(x.id.split('.')[0]) ?? Infinity) <= sounding() + 1e-6)) say('audio', `${id}.disconnect(${x.id})`); },
    start: (...a) => say('audio', `${id}.start(${a.map(num)})`),
    stop: (...a) => { ends.set(id, (a[0] ?? 0) * 1000); say('audio', `${id}.stop(${a.map(num)})`); const at = (a[0] ?? 0) * 1000, end = () => (sounding() + 1e-6 < at ? add(end, t + Math.max(1, at - sounding()), 0) : o.onended?.()); add(end, Math.max(t, at + lost), 0); } }; // the note ends when it was told to: rdr counts its voices there
    if (how.length) say('audio', `${id} made with ${how.map(num)}`);
    for (const p of params) { const q = `${id}.${p}`; o[p] = told(new Param(q), q); } return told(o, id); };
  const sounding = () => (held ?? t) - lost;
  class Fake { constructor(how) { this.state = 'running'; this.sampleRate = 800; this.destination = { id: 'speaker' }; say('audio', `made ${JSON.stringify(how)}`); if (window.__broken === 'audio') throw new Error('no audio'); }
    get currentTime() { return sounding() / 1000; }
    async resume() { this.state = 'running'; say('audio', 'resume'); } async suspend() { this.state = 'suspended'; say('audio', 'suspend'); }
    createBuffer(ch, n, rate) { const d = Array.from({ length: ch }, () => new Float32Array(n)); return { get id() { return `buffer ${n} ${rate} ${d.map(sum)}`; }, duration: n / rate, getChannelData: i => d[i] }; } }
  for (const [k, p] of Object.entries({ Gain: ['gain'], BiquadFilter: ['frequency', 'Q', 'detune'], Convolver: [], DynamicsCompressor: ['threshold', 'knee', 'ratio', 'attack', 'release'],
    WaveShaper: [], Delay: ['delayTime'], Oscillator: ['frequency', 'detune'], BufferSource: [] })) Fake.prototype[`create${k}`] = make(k, p);
  window.AudioContext = Fake;

  // ---- the canvas: each call and each property goes on to the real one, and into two sums: of the picture (from one clearRect to the next) and of all since the last question ----
  const sheets = new Map(), all = { n: 0, frames: 0, h: 0x811c9dc5 }, G = CanvasRenderingContext2D.prototype;
  const mix = (h, a) => { if (typeof a === 'number') return Math.imul(h ^ Math.round(a * 1e4), 0x01000193); // 0.0001 of a pixel
    if (Array.isArray(a)) return a.reduce(mix, h ^ a.length); const w = a instanceof CanvasGradient ? `gradient ${a.sum}` : String(a); for (let i = 0; i < w.length; i++) h = Math.imul(h ^ w.charCodeAt(i), 0x01000193); return h; };
  // for the long runs: each picture is a line, with the size of both canvases, what the pen is set to before it begins, and a sum of all that is drawn on both
  let picture = null; const shut = () => { if (picture) say('frame', `${picture.head} ${sheets.get(picture.c).n} ${hex(sheets.get(picture.c).h)} ${last(document.querySelector('#strip'))}`, picture.at); picture = null; };
  const PEN = ['lineWidth', 'lineCap', 'lineJoin', 'globalAlpha', 'globalCompositeOperation', 'font', 'textBaseline', 'strokeStyle', 'fillStyle'];
  const begin = c => { shut(); const g = c.getContext('2d'), s = document.querySelector('#strip'), m = g.getTransform(), n = s.getContext('2d').getTransform(); picture = { c, at: t, head: `${c.width}x${c.height} ${s.width}x${s.height} ${mix(0, [...PEN.map(k => g[k]), m.a, m.d, m.e, m.f, n.a, n.d]) >>> 0}` }; queueMicrotask(shut); };
  const mark = (c, k, a) => { if (window.__stamp && k === 'clearRect' && c.id === 'cv') begin(c); if (!sheets.has(c)) sheets.set(c, { n: 0, h: 0x811c9dc5 }); const s = sheets.get(c); if (k === 'clearRect') { s.n = 0; s.h = 0x811c9dc5; if (c.id === 'cv') all.frames++; }
    for (const x of [s, all]) { x.n++; x.h = mix(mix(x.h, k), a); } };
  for (const [k, d] of Object.entries(Object.getOwnPropertyDescriptors(G))) {
    if (d.set) Object.defineProperty(G, k, { ...d, set(v) { mark(this.canvas, k, [v]); d.set.call(this, v); } });
    else if (typeof d.value === 'function' && k !== 'constructor') G[k] = function (...a) { mark(this.canvas, k, a); const r = d.value.apply(this, a); if (r instanceof CanvasGradient) r.sum = mix(mix(0x811c9dc5, k), a); return r; };
  }
  const stop = CanvasGradient.prototype.addColorStop; CanvasGradient.prototype.addColorStop = function (...a) { this.sum = mix(this.sum, a); return stop.apply(this, a); };
  const hex = h => (h >>> 0).toString(16).padStart(8, '0'), last = c => { const s = sheets.get(c); return s ? `${hex(s.h)} in ${s.n} calls` : 'nothing drawn'; };
  const drawn = () => { const out = all.n ? `${all.frames} pictures, ${all.n} calls, ${hex(all.h)}` : ''; Object.assign(all, { n: 0, frames: 0, h: 0x811c9dc5 }); return out; };

  // ---- names: the id, or the place under the nearest id. A part that moves gets its old name in names.json ----
  const over = window.__names ?? {}, by = new Map(), hidden = new Set();
  function bind() { by.clear(); hidden.clear(); for (const [old, now] of Object.entries(over)) { const el = now && document.querySelector(now); if (el) by.set(el, old); } }
  function name(el) {
    if (by.has(el)) return by.get(el);
    if (el === document.documentElement || el === document.body) return el.localName;
    const own = el.id ? '#' + el.id : el.parentElement ? `${name(el.parentElement)}/${[...el.parentElement.children].indexOf(el)}` : el.localName;
    return own in over ? `new ${own}` : own; // the old name went to another element
  }

  // ---- motion: each transition and animation stands at the time that run() gives it ----
  const seen = new Map();
  const words = a => { const e = a.effect, x = e.getTiming(), where = name(e.target) + (e.pseudoElement ?? '');
    const what = a.transitionProperty ?? a.animationName ?? e.getKeyframes().map(({ computedOffset, offset, composite, easing, ...k }) =>
      `${computedOffset}:${Object.entries(k).sort().map(([p, v]) => `${p} ${v}`).join(',')}${easing === 'linear' ? '' : ` ${easing}`}`).join(' > ');
    return `${where} ${what} ${x.duration}ms${x.delay ? ` after ${x.delay}ms` : ''} ${x.easing}`; };
  function adopt() { for (const a of document.getAnimations()) if (!seen.has(a)) { a.pause(); a.currentTime = 0; seen.set(a, 0); say('motion', words(a)); } }
  function move(ms) { for (const [a, at] of [...seen]) { const end = a.effect ? a.effect.getComputedTiming().endTime : 0;
    if (a.playState === 'idle' || a.playState === 'finished') seen.delete(a);
    else if (at + ms >= end) { seen.delete(a); a.finish(); } else { seen.set(a, at + ms); a.currentTime = at + ms; } } }
  const turn = async () => { for (let i = 0; i < 12; i++) await null; };
  async function timers(ms) { // a timer that is late comes now, not at its old time; one that repeats does not catch up
    const end = t + ms;
    for (;;) { let id, next;
      for (const [k, v] of queue) if (v.at <= end && !(away && v.frame) && (!next || v.at < next.at)) { id = k; next = v; }
      if (!next) break;
      t = Math.max(t, next.at); if (next.every) next.at = Math.max(next.at + next.every, t + (away ? 1000 : t > next.at ? next.every : 0)); else queue.delete(id);
      next.fn(...(next.args ?? [t])); await turn(); }
    t = end;
  }
  async function run(ms) { // in small steps, so that an effect that begins on the way has its right age; a long wait in large ones
    await turn(); adopt();
    for (let left = ms; left > 0;) { const step = Math.min(left, ms > 5000 ? 1000 : 20); await timers(step); move(step); await turn(); adopt(); left -= step; }
  }

  // ---- what a page looks like: every computed value of every element, its box, its words ----
  const PSEUDO = ['::before', '::after', '::backdrop', '::marker', '::details-content', '::-webkit-scrollbar'];
  let list; // a custom property shows in what it makes; the others are written in other words by another version of Chromium, and the app sets none
  const SKIP = /^(--.*|frame-sizing|margin-trim|position-visibility|text-decoration-inset|background-blend-mode)$/;
  function look() { // a style is a list of numbers in `values`; equal styles are one row of `styles`
    const values = new Map(), styles = new Map(), at = (map, v) => { if (!map.has(v)) map.set(v, map.size); return map.get(v); };
    const all = s => at(styles, list.map(p => at(values, s.getPropertyValue(p).replace(/^none(, none)+$/, 'none'))).join());
    bind(); list ??= [...getComputedStyle(document.body)].filter(p => !SKIP.test(p)).sort();
    const out = {};
    for (const el of [document.documentElement, document.body, ...document.body.querySelectorAll('*:not(script, link)')]) {
      const s = getComputedStyle(el), r = el.getBoundingClientRect(), key = name(el);
      out[key] = { tag: el.localName, style: all(s), box: [r.x, r.y, r.width, r.height, el.scrollTop, el.scrollHeight].map(v => +v.toFixed(3)).join(' '),
        text: [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.data.trim()).join('|') + (el.title ? ` (title: ${el.title})` : '') };
      for (const p of PSEUDO) {
        if (p === '::backdrop' && !el.matches(':modal, :popover-open')) continue;
        if (p === '::details-content' && el.localName !== 'details') continue;
        if (p === '::-webkit-scrollbar' && s.overflowY !== 'auto') continue;
        if (p === '::marker' && s.display !== 'list-item') continue;
        const q = getComputedStyle(el, p); if (/before|after/.test(p) && q.content === 'none') continue;
        out[key + p] = { tag: p, style: all(q), box: '', text: q.content };
      }
    }
    for (const c of document.querySelectorAll('canvas')) { const d = last(c); out[`${name(c)}::drawing`] = { tag: 'drawing', style: out[name(c)].style, box: `${c.width} ${c.height}`, text: d }; } // the last picture, call by call
    const head = [`title ${document.title}`, `lang ${document.documentElement.lang}`, ...[...document.querySelectorAll('meta[name=theme-color], meta[name=viewport]')].map(m => `${m.name} ${m.content}`), ...[...document.querySelectorAll('link:not([href^="lib/"], [href="plate.css"], [rel=modulepreload])')].map(l => `${l.rel} ${l.getAttribute('href')}`)].join(' | ');
    return { list, values: [...values.keys()], styles: [...styles.keys()], out, head };
  }

  // ---- what the app is in, in the words of a person. Read from the look or from ARIA, so it says the same after a change of parts ----
  // The settings are read from clock.js itself (the module that the page has): no change of the front end may change one of them, or its type.
  const on = el => el.classList.contains('on') || ['aria-checked', 'aria-pressed', 'aria-selected'].some(a => el.getAttribute(a) === 'true');
  const seenBy = el => !!el && el.checkVisibility({ visibilityProperty: true });
  const few = list => list.join(' + ') || '-';
  function state() {
    bind();
    const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], a = document.activeElement, out = {}, C = window.__clock.C;
    out.layout = $('main').className; out.view = `${C.view}, its button says ${$('#view').textContent}${on($('#view')) ? ' and is lit' : ''}`; out.play = $('#play').textContent; out.sounds = String(C.playing);
    for (const [k, s] of [['left tab', '#tabsL'], ['right tab', '#tabsR']]) out[k] = few($$(`${s} button`).filter(b => seenBy(b) && on(b)).map(b => b.getAttribute('aria-label')));
    for (const [k, s] of [['left panel', '#panel'], ['right panel', '#panelR']]) { out[k] = few($$(`${s} .card`).filter(seenBy).map(c => c.id.slice(2))); out[`${k} is at`] = String($(s).scrollTop); }
    out['tab words'] = $$('[role=tab]').filter(seenBy).map(b => getComputedStyle(b, '::after').content.slice(1, -1)).join(' ');
    out['lit'] = few($$('#panel button, #panelR button').filter(on).map(b => b.id)); out.off = few($$('button, input, select').filter(x => x.disabled && !x.closest('[data-part]')).map(name)); // the ranges of a part are in the trees of names
    out['drum words'] = `${$('#dSync').textContent}, ${$('#dOwn').textContent}`; out.stage = $('#bsel').textContent;
    for (const s of $$('select')) out[s.id] = `${s.selectedOptions[0]?.textContent} (${s.options.length})`;
    for (const i of $$('.sl input[type=range]')) out[i.id] = `${i.value} "${i.closest('.sl').querySelector('output').textContent}"${seenBy(i.closest('.sl')) || !seenBy(i.closest('.card')) ? '' : ' not there'}`;
    for (const [k, v] of Object.entries(C.P)) if (!['chord', 'scale'].includes(k)) out[`setting ${k}`] = JSON.stringify(v);
    out['setting scale'] = `${C.scaleKey} ${C.P.scale}`; out['setting chords'] = C.progKey; out.chosen = JSON.stringify(C.sel); out.mine = JSON.stringify(C.mine.map(p => `${p.name}: ${p.stages.map(s => s.join(' ')).join(' / ')}`)); out.fingers = String(C.touches.size);
    out.down = few($$('button:active, select:active, input:active').map(name));
    out.address = `${history.length} ${location.hash}`;
    out.focus = a && a !== document.body ? `${name(a)}${a.matches(':focus-visible') ? ' (ring)' : ''}` : 'nothing';
    return out;
  }
  // late: the page does nothing for so long, the sound goes on. call: the phone rings, the audio clock stands and the timers go on.
  // behind: another page is in front: no frames, a timer each second, and the page is told
  const late = ms => { t += ms; }, call = on => { if (on) held = t; else if (held !== null) { lost += t - held; held = null; } };
  const behind = on => { away = on; Object.defineProperty(document, 'hidden', { value: on, configurable: true }); Object.defineProperty(document, 'visibilityState', { value: on ? 'hidden' : 'visible', configurable: true }); document.dispatchEvent(new Event('visibilitychange', { bubbles: true })); };
  window.__still = { late, call, behind, skip: SKIP.source, frames: () => new Promise(done => frame(() => frame(done))), run, look, state, drawn, wires: () => Math.max(0, ...Object.values(Object.groupBy(wires, w => w.split('>')[0])).map(l => l.length)), last: () => last(document.querySelector('#cv')), name: el => (bind(), name(el)), log: () => log.splice(0) };
  addEventListener('error', e => say('error', e.message)); addEventListener('unhandledrejection', e => say('error', String(e.reason)));
})();
