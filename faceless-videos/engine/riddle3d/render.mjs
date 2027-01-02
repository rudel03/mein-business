// node render.mjs <folge> <ausgabe> --stills 1,2,3 [--small]   |   node render.mjs <folge> <ausgabe.mp4> --range a b (Bilder)
import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright'), ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), [ep, out] = process.argv.slice(2), arg = n => process.argv.indexOf(n);
const small = arg('--small') > 0, W = small ? 432 : 1080, H = small ? 768 : 1920;
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': /\.m?js$/.test(f) ? 'text/javascript' : f.endsWith('.html') ? 'text/html' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0, '127.0.0.1');
await new Promise(r => srv.once('listening', r));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), pg = await b.newPage();
pg.on('pageerror', e => console.error('PAGE', e.message)); pg.on('console', m => m.type() === 'error' && console.error('CONSOLE', m.text()));
await pg.goto(`http://127.0.0.1:${srv.address().port}/riddle3d/index.html`); await pg.waitForFunction(() => window.ready); await pg.evaluate(([e, w, h]) => window.init(e, w, h), [ep, W, H]);
const shot = async t => Buffer.from((await pg.evaluate(t => window.frame(t), t)).split(',')[1], 'base64');
if (arg('--stills') > 0) { for (const t of process.argv[arg('--stills') + 1].split(',').map(Number)) fs.writeFileSync(`${out}_${t.toFixed(2).padStart(5, '0')}.jpg`, await shot(t)); }
else { const i = arg('--range'), a = +process.argv[i + 1], z = +process.argv[i + 2], T0 = Date.now();
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-threads', '2', '-crf', '16', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = a; f < z; f++) { if (!ff.stdin.write(await shot(f / 30))) await new Promise(r => ff.stdin.once('drain', r)); if ((f - a) % 50 === 0) console.error(`${f - a}/${z - a} ${((Date.now() - T0) / 1000) | 0}s`); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); }
await b.close(); srv.close();
