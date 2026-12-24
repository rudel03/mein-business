// 2D-Trickfilm-Renderer (Canvas). Aufruf: node render2d.mjs plan.json out.mp4 [--stills t1,t2] [--from a --to b]
// plan: {scene, words:[[start,end,wort]], total, fps}. Rendert mit mehreren Seiten gleichzeitig (deterministisch: Bild hängt nur von t ab).
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url'; import os from 'node:os';
const ROOT = path.dirname(fileURLToPath(import.meta.url)); const [planP, out] = process.argv.slice(2);
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const plan = JSON.parse(fs.readFileSync(planP)); const fps = plan.fps || 60;
const ty = { '.js': 'text/javascript', '.html': 'text/html', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': ty[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const br = await chromium.launch(); const url = `http://127.0.0.1:${srv.address().port}/index.html`;
const open = async () => { const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.error('SEITENFEHLER', e.message)); await p.goto(url); await p.waitForFunction(() => window.init); await p.evaluate(x => window.init(x), plan); return p; };
const sub = +(arg('--unschaerfe') || 5); // Zwischenbilder für Bewegungsunschärfe
const shot = async (p, t) => Buffer.from((await p.evaluate(([t, n]) => window.frame(t, n), [t, sub])).split(',')[1], 'base64');
const st = arg('--stills');
if (st) { const p = await open(); for (const t of st.split(',')) fs.writeFileSync(`${out}_${(+t).toFixed(2).padStart(5, '0')}.jpg`, await shot(p, +t)); }
else { const a = Math.round((arg('--from') || 0) * fps), b = Math.round((arg('--to') || plan.total) * fps), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'r2d-')); let n = a; const t0 = Date.now();
  await Promise.all(Array.from({ length: 4 }, async () => { const p = await open(); while (n < b) { const f = n++; fs.writeFileSync(path.join(dir, String(f - a).padStart(5, '0') + '.jpg'), await shot(p, f / fps)); } }));
  console.error(`${b - a} Bilder in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  spawnSync('ffmpeg', ['-y', '-v', 'error', '-framerate', String(fps), '-i', path.join(dir, '%05d.jpg'), '-c:v', 'libx264', '-preset', 'fast', '-crf', '22', '-pix_fmt', 'yuv420p', out], { stdio: 'inherit' }); fs.rmSync(dir, { recursive: true }); }
await br.close(); srv.close();
