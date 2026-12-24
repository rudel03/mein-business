// node engine/flat2d/render.mjs <song> <aus.mp4>            ganzes Video ohne Ton (3 Browser parallel)
// node engine/flat2d/render.mjs <song> <ordner> --stills 0.5,1.2  einzelne Bilder
import { createRequire } from 'module'; import { spawn, spawnSync } from 'child_process'; import { writeFileSync, mkdirSync, rmSync, existsSync, readFileSync } from 'fs'; import { fileURLToPath } from 'url'; import path from 'path';
const require = createRequire(import.meta.url); let pw; try { pw = require('playwright'); } catch { pw = require(spawnSync('npm', ['root', '-g']).stdout.toString().trim() + '/playwright'); }
const [song, out, mode, list] = process.argv.slice(2), FPS = 30, here = path.dirname(fileURLToPath(import.meta.url));
// Szenen ohne gelieferte Textzeile am Ende entfallen. Songtext liefert der Inhaber selbst: songs/<song>.text.txt, 1 Zeile pro Szene (nicht im Repo)
const tf = `${here}/songs/${song}.text.txt`, TEXT = existsSync(tf) ? readFileSync(tf, 'utf8').split(/\r?\n/).map(q => q.trim()).filter(Boolean) : [];
const br = await pw.chromium.launch({ args: ['--allow-file-access-from-files'] });
const open = async () => { const p = await br.newPage(); p.on('pageerror', e => { console.error('SEITE:', e.message); process.exitCode = 1; }); await p.goto('file://' + here + '/index.html?song=' + song); p.dauer = await p.evaluate('ready'); if (process.env.OHNE_TEXT) await p.evaluate('window.OHNE = 1'); if (TEXT.length) p.dauer = await p.evaluate(x => { window.TEXT = x; SONG.szenen.length = Math.min(SONG.szenen.length, x.length); return SONG.szenen.length * 4 * 60 / SONG.bpm; }, TEXT); return p; };
if (mode === '--stills') { mkdirSync(out, { recursive: true }); const p = await open(); let i = 0; for (const t of list.split(',')) writeFileSync(`${out}/s${String(i++).padStart(3, '0')}.jpg`, Buffer.from(await p.evaluate(`shot(${t})`), 'base64')); }
else {
  const K = 3, ps = await Promise.all(Array.from({ length: K }, open)), N = Math.round(ps[0].dauer * FPS), teile = [];
  await Promise.all(ps.map(async (p, k) => { const a = Math.round(N * k / K), b = Math.round(N * (k + 1) / K), f = `${out}.t${k}.mp4`; teile[k] = f;
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', FPS, '-i', '-', '-c:v', 'libx264', '-crf', '19', '-preset', 'fast', '-pix_fmt', 'yuv420p', f], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = a; i < b; i++) if (!ff.stdin.write(Buffer.from(await p.evaluate(`shot(${i / FPS}, 3)`), 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); }));
  writeFileSync(out + '.txt', teile.map(f => `file '${path.resolve(f)}'`).join('\n')); spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', out + '.txt', '-c', 'copy', '-movflags', '+faststart', out], { stdio: 'inherit' });
  [...teile, out + '.txt'].forEach(f => rmSync(f)); console.log('fertig', out, N, 'Bilder');
}
await br.close();
