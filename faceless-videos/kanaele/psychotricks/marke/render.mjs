// node render.mjs <Zielordner>  → logo.png (1600²) und banner.png (2560×1440)
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire(import.meta.url)('playwright'), ziel = process.argv[2] || '.', hier = path.dirname(fileURLToPath(import.meta.url));
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage(); p.on('pageerror', e => console.error(e)); await p.goto('file://' + hier + '/marke.html');
await p.waitForFunction(() => window.mal); fs.mkdirSync(ziel, { recursive: true });
for (const n of ['logo', 'banner']) fs.writeFileSync(path.join(ziel, n + '.png'), Buffer.from((await p.evaluate(n => window.mal(n), n)).split(',')[1], 'base64'));
await b.close();
