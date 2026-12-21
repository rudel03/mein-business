// Nur Vorschau: dieselben Einstellungen mit verschiedenen Bühnen + Figuren (name = look~figur__shot, figur optional)
import { setLook, setFigure } from './spielstand.js';
import { shots as W } from './willenskraft.js';
import { shots as F } from './fortschritt.js';
export const fx = { exposure: 1.0, bloom: [0.28, 0.5, 0.85], noCut: true };
export const sky = new Proxy({}, { get: () => 'black' });
const all = { ...W, ...F };
const opts = { color: {}, teal: { color: 0x0f3d44, ring: 0x2c6a72 }, wine: { color: 0x3a1420, ring: 0x6a2c3c } };
const figOpts = { mint: ['chibi', { color: 0xa8e6cf }], pink: ['chibi', {}] };
for (const t of ['sport', 'buero', 'student', 'handwerk', 'laeufer']) figOpts[t] = ['person', { type: t }];
export const shots = new Proxy({}, { get: (_, name) => { const [head, sh] = String(name).split('__'); const [look, fig = 'bean'] = head.split('~'); const o = all[sh];
  return { setup(s, c) { setLook(look === 'teal' || look === 'wine' ? 'color' : look, opts[look] || {}); const [fn, fo] = figOpts[fig] || [fig, {}]; setFigure(fn, fo); o.setup(s, c); }, update: (...a) => o.update(...a) }; } });
