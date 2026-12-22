// Screenshots only; tools/media/build.mjs puts this into .media/app, never into dist/. A virtual clock takes the
// place of the audio clock: a click on Play runs 3.6 s of the player at once, then stops, so two runs draw the same pixels.
(() => {
  let t = 0, frames = [];
  const ticks = [], stops = new Map();
  Object.defineProperty(BaseAudioContext.prototype, 'currentTime', { get: () => t });
  const stop = OscillatorNode.prototype.stop;
  OscillatorNode.prototype.stop = function (when) { stops.set(this, when); stop.call(this, when); };
  window.setInterval = fn => ticks.push(fn);
  window.requestAnimationFrame = fn => frames.push(fn);
  addEventListener('DOMContentLoaded', () => document.getElementById('play').addEventListener('click', () => {
    for (let i = 1; i <= 144; i++) {
      t = i * 0.025;
      for (const [o, when] of stops) if (when <= t) { stops.delete(o); if (o.onended) o.onended(); o.onended = null; }
      ticks.forEach(f => f());
      const due = frames; frames = []; due.forEach(f => f());
    }
    document.body.dataset.ready = '1';
  }));
})();
