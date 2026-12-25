// Logo + Banner aus den Kanalfiguren. Aufruf: node engine2d/branding.mjs <zielordner>
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const R = path.dirname(fileURLToPath(import.meta.url)), out = process.argv[2], ty = { '.js': 'text/javascript', '.html': 'text/html', '.woff2': 'font/woff2' };
const s = http.createServer((q, r) => { const f = path.join(R, q.url); if (!f.startsWith(R) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': ty[path.extname(f)] || '' }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => console.error(e.message)); await p.goto(`http://127.0.0.1:${s.address().port}/branding.html`); await p.waitForFunction(() => window.mal);
for (const [n, v, f] of [['logo', 'gelb', 'logo-gelb'], ['logo', 'lila', 'logo-lila'], ['banner', '', 'banner']]) fs.writeFileSync(path.join(out, f + '.png'), Buffer.from((await p.evaluate(([n, v]) => window.mal(n, v), [n, v])).split(',')[1], 'base64'));
await b.close(); s.close();
