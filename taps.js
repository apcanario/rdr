// Taps. The browser gives a finger no click in two cases: something still rolls after a quick stroke, for example the panel, and the tap only stops it, also on a button that is not in the panel;
// and another finger is on the glass. The page then hears pointerup and nothing more. So a tap on a button or a list that gets no answer of the browser gets it here.
// What stays: in the panel that rolls a tap stops it and presses nothing; a finger that moves or rests is no tap.
const MOVE = 10, REST = 450, WAIT = 80, LATE = 1000, STOPS = 100;   // px; then ms
const down = new Map(), rolled = new WeakMap(), waits = new Map(), given = new Map();   // finger -> its tap; a panel -> when it last moved; an element -> its taps that wait, and when it got an answer from here
const list = (m, el) => { if (!m.has(el)) m.set(el, []); return m.get(el); };

function answer(el) {
  if (el.disabled || !el.getClientRects().length) return;
  list(given, el).push(performance.now());
  if (el.localName !== 'select') el.click(); else try { el.showPicker(); } catch { el.focus(); }   // an old browser cannot open a list from here
}
const on = (type, f) => addEventListener(type, f, { capture: true, passive: type === 'scroll' });
on('scroll', e => { rolled.set(e.target, performance.now()); });
on('pointerdown', e => {
  const el = e.target.closest?.('button,select'); if (!el) return;
  if (e.pointerType !== 'touch') { given.delete(el); return; }
  const now = performance.now(), panel = el.closest('.panel');
  if (!panel || !(now - rolled.get(panel) < STOPS)) down.set(e.pointerId, { el, x: e.clientX, y: e.clientY, at: e.timeStamp });
});
on('pointermove', e => { const t = down.get(e.pointerId); if (t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > MOVE) down.delete(e.pointerId); });
on('pointercancel', e => { down.delete(e.pointerId); });
on('pointerup', e => {
  const t = down.get(e.pointerId); down.delete(e.pointerId); if (!t || e.timeStamp - t.at > REST) return;
  const all = list(waits, t.el), id = setTimeout(() => { all.splice(all.indexOf(id), 1); answer(t.el); }, WAIT); all.push(id);
});
// The answer of the browser: a click, and for a list the mouse button that opens it. It is that of the oldest tap that waits. One that comes after the answer from here is one too many.
function came(e) {
  const el = e.target.closest?.('button,select'); if (!el || !e.isTrusted || !e.detail || (el.localName === 'select') !== (e.type === 'mousedown')) return;
  const id = waits.get(el)?.shift(); if (id !== undefined) { clearTimeout(id); return; }
  const last = given.get(el)?.shift(); if (last !== undefined && performance.now() - last < LATE) { e.preventDefault(); e.stopImmediatePropagation(); }
}
on('click', came); on('mousedown', came);
