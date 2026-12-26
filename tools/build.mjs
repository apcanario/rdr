// The app has no build step: it is a few files and a font folder. This only copies them into dist/,
// which is what GitHub Pages serves and what Capacitor wraps into the APK.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
for (const f of ['index.html', 'main.js', 'tokens.css', 'engine.js', 'harmony.js', 'pulse.js', 'bloom.js', 'clock.js', 'sound.js', 'saw.js', 'screen.js', 'plate.js', 'plate.css', 'taps.js', 'engines/clock.js', 'engines/haptics.js', 'engines/pitch.js', 'engines/sound-start.js', 'engines/stage.js', 'engines/wake-lock.js', 'lib/core.js', 'lib/strokes.js', 'lib/tabs.js', 'lib/instruments/frames.js', 'lib/instruments/touch-pad.js', 'lib/instruments/radar.js', 'lib/instruments/radar.css', 'lib/instruments/bloom.js', 'lib/instruments/bloom.css', 'lib/instruments/strip.js', 'lib/instruments/strip.css', 'fonts', 'icons', 'manifest.webmanifest']) cpSync(f, `dist/${f}`, { recursive: true });
// For the ten minutes after the deploy of row RDR-4: a page that a cache still holds asks for three parts at their old address, and this leads it to the new one. It may go in any later change.
mkdirSync('dist/parts/instruments', { recursive: true });
for (const f of ['radar', 'bloom', 'strip'].map(p => `instruments/${p}`)) { writeFileSync(`dist/parts/${f}.js`, `export * from '../../lib/${f}.js';\n`); writeFileSync(`dist/parts/${f}.css`, `@import "../../lib/${f}.css";\n`); }
console.log('dist/ ready');
