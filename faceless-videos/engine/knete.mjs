// node knete.mjs plan.json out.mp4 [--from s --to s] | --stills t1,t2 --size 540
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(fileURLToPath(import.meta.url)), A = process.argv.slice(2), opt = (k, d) => { const i = A.indexOf('--' + k); return i < 0 ? d : A[i + 1]; };
const plan = JSON.parse(fs.readFileSync(A[0])), out = A[1]; plan.W = +opt('size', 1080); plan.H = Math.round(plan.W * 16 / 9);
const ty = { '.js': 'text/javascript', '.html': 'text/html' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': ty[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0, '127.0.0.1');
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 200, height: 200 } });
p.on('pageerror', e => console.error('FEHLER', e.message)); p.on('console', m => m.type() === 'error' && console.error('KONSOLE', m.text()));
await p.goto(`http://127.0.0.1:${srv.address().port}/${plan.seite || "knete.html"}`); await p.waitForFunction(() => window.init); const st = await p.evaluate(x => window.init(x), plan);
const shot = async t => Buffer.from((await p.evaluate(t => window.frame(t), t)).split(',')[1], 'base64');
if (opt('stills')) { const l = opt('stills') === 'alle' ? st.map((s, i) => s + ((st[i + 1] ?? plan.total) - s) * +opt('pos', .65)) : opt('stills').split(',').map(Number); const t0 = Date.now(); let n = 0; for (const t of l) fs.writeFileSync(`${out}_${String(n++).padStart(2, '0')}.jpg`, await shot(t)); console.log(l.map((t, i) => i + ':' + t.toFixed(2)).join(' '), (Date.now() - t0) / l.length, 'ms/Bild'); }
else { const f0 = Math.round(+opt('from', 0) * 30), f1 = Math.round(+opt('to', plan.total) * 30); const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'fast', '-crf', '17', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] }); const t0 = Date.now(); for (let f = f0; f < f1; f++) { if (!ff.stdin.write(await shot(f / 30))) await new Promise(r => ff.stdin.once('drain', r)); if ((f - f0) % 30 === 0) console.log(f - f0, '/', f1 - f0, ((Date.now() - t0) / 1000).toFixed(0) + ' s'); } ff.stdin.end(); await new Promise(r => ff.on('close', r)); }
await b.close(); srv.close();
