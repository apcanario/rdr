// The app the media kit photographs: dist/ as built, plus the harness. Written to .media/app.
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
await import('../build.mjs');
rmSync('.media', { recursive: true, force: true });
cpSync('dist', '.media/app', { recursive: true });
cpSync('tools/media/harness.js', '.media/app/harness.js');
const page = readFileSync('dist/index.html', 'utf8');
writeFileSync('.media/app/index.html', page.replace('<head>', '<head>\n<script src="harness.js"></script>'));
