// Screenshots only; store.mjs puts this before the scripts of the app, in the browser and never in a file that ships. A virtual clock takes
// the place of the audio clock: a click on Play runs `playFor` seconds of the player at once, then time stands, so two runs draw the same pixels.
(() => {
  let t = 0, frames = [];
  const ticks = [], stops = new Map();
  Object.defineProperty(BaseAudioContext.prototype, 'currentTime', { get: () => t });
  const stop = OscillatorNode.prototype.stop;
  OscillatorNode.prototype.stop = function (when) { stops.set(this, when); stop.call(this, when); };
  window.setInterval = fn => ticks.push(fn);
  window.requestAnimationFrame = fn => frames.push(fn);
  window.run = seconds => {
    for (let i = Math.round(seconds / 0.025); i > 0; i--) {
      t += 0.025;
      for (const [o, when] of stops) if (when <= t) { stops.delete(o); if (o.onended) o.onended(); o.onended = null; }
      ticks.forEach(f => f());
      const due = frames; frames = []; due.forEach(f => f());
    }
  };
  addEventListener('DOMContentLoaded', () => document.getElementById('play').addEventListener('click', () => window.run(window.playFor)));
})();
