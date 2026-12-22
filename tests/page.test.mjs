// The page takes its colours and its font stack from tokens.css. Without the link it has none, and nothing else fails.
import { readFileSync } from 'node:fs';
if (/<link\s[^>]*href="tokens\.css"/.test(readFileSync('index.html', 'utf8').replace(/<!--.*?-->/gs, ''))) console.log('page ok');
else { console.log('page FAILED: index.html does not link tokens.css'); process.exitCode = 1; }
