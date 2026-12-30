// The app with another theme, for tools/build.mjs --theme (docs/themes.md). The folder has tokens.css, style.css and front/theme.js. The rest of front/, fonts/ and public/ are optional: front/parts.css is linked last, and public/ is laid over the root.
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url))), PARTS = ['radar', 'bloom', 'strip'].map(p => `lib/instruments/${p}.css`), START = 'main.js';
const swap = (text, a, b, where) => { if (text.split(a).length !== 2) throw new Error(`${where}: ${a} is not there one time`); return text.replace(a, () => b); };
/** Is b the folder a, or in it? */
export const holds = (a, b) => (b + sep).startsWith(a.endsWith(sep) ? a : a + sep);
const plain = name => name.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

export function themed(args) {
  const said = {}; for (let i = 0; i < args.length; i += 2) { const k = args[i].replace(/^--/, ''); if (!['theme', 'out', 'name'].includes(k) || !args[i + 1]) throw new Error(`${args[i]}: node tools/build.mjs --theme <folder> --out <folder> [--name <name>]`); said[k] = args[i + 1]; }
  if (!said.theme || !said.out) throw new Error('node tools/build.mjs --theme <folder> --out <folder> [--name <name>]');
  const theme = resolve(said.theme), out = resolve(said.out), { name } = said, gone = ['tokens.css', 'style.css', 'front/theme.js'].filter(f => !existsSync(join(theme, f))); if (gone.length) throw new Error(`the theme has no ${gone.join(', ')}`);
  // the folder is emptied first, so it never holds the app or the theme, and never lies in them
  for (const [a, b] of [[out, ROOT], [out, theme], [out, process.cwd()], [ROOT, out], [theme, out]]) if (holds(a, b)) throw new Error(`${a} holds ${b}: choose another folder for --out`);
  rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });

  // the scripts that the page needs: from main.js on, what each one imports. The named places come in with look.js
  const LOOK = swap(readFileSync(join(ROOT, 'look.js'), 'utf8'), 'const rows = null;', "import { rows } from './rows.js';", 'look.js').replace(', rows };', () => `${name ? `, name: ${JSON.stringify(name)}` : ''}, rows };`);
  const files = new Map(), read = f => f === 'look.js' ? LOOK : readFileSync(f.startsWith('front/') ? join(theme, f) : join(ROOT, f), 'utf8'), scripts = new Set([START]);
  for (const f of scripts) { const text = read(f); files.set(f, text); for (const [, to] of text.matchAll(/^(?:import|export)\b[^'"]*?['"](\.[^'"]+)['"]/gm)) scripts.add(posix.join(posix.dirname(f), to)); }
  for (const f of ['rows.css', ...PARTS]) files.set(f, readFileSync(join(ROOT, f), 'utf8')); for (const f of ['tokens.css', 'style.css']) files.set(f, readFileSync(join(theme, f), 'utf8'));
  for (const f of ['front', 'fonts', 'public']) if (existsSync(join(theme, f))) cpSync(join(theme, f), f === 'public' ? out : join(out, f), { recursive: true });
  if (!existsSync(join(out, 'privacy.html'))) cpSync(join(ROOT, 'privacy.html'), join(out, 'privacy.html'));

  // the page: its own sheets go out, those of the places and of the theme come in. The name of the installed app, its icon and its line for a search are only those of rdr
  const parts = existsSync(join(theme, 'front/parts.css')) ? ['front/parts.css'] : [], sheet = f => `<link rel="stylesheet" href="${f}">`; if (parts.length) files.set(parts[0], readFileSync(join(theme, parts[0]), 'utf8'));
  let page = readFileSync(join(ROOT, 'index.html'), 'utf8').replace(/<!--[^]*?-->\n?/g, '').replace(/<style>[^]*?<\/style>\n/, '').replace(/<link rel="(?:modulepreload|stylesheet|manifest|icon)"[^>]*>\n?/g, '').replace(/<script type="importmap">.*?<\/script>\n/, '').replace(/<meta name="description"[^>]*>\n/, '');
  page = swap(page, '</head>', `${['tokens.css', ...PARTS, 'rows.css', 'style.css', ...parts].map(sheet).join('\n')}\n</head>`, 'index.html'); page = swap(page, '<title>rdr</title>', `<title>${plain(name ?? 'rdr')}</title>`, 'index.html');
  page = swap(page, `<script type="module" src="${START}">`, `${[...scripts].slice(1).map(f => `<link rel="modulepreload" href="${f}">`).join('')}<script type="module" src="${START}">`, 'index.html');
  files.set('index.html', page);

  // each script and sheet has one stamp, made from all of them: a page from a cache never meets a file of another version
  const stamp = createHash('sha256').update([...files].flat().join('\0')).digest('hex').slice(0, 10);
  for (const [f, text] of files) { mkdirSync(dirname(join(out, f)), { recursive: true });
    writeFileSync(join(out, f), f.endsWith('.js') ? text.replace(/^((?:import|export)\b[^'"\n]*?)(['"])(\.[^'"]+\.js)\2/gm, `$1$2$3?v=${stamp}$2`) : f === 'index.html' ? text.replace(/(src|href)="([\w./-]+\.(?:js|css))"/g, `$1="$2?v=${stamp}"`) : text.replace(/url\(([\w./-]+\.css)\)/g, `url($1?v=${stamp})`)); }
  console.log(`${out}: the app with the theme of ${theme}, stamp ${stamp}`);
}
