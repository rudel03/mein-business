// Nur Vorschau: dieselben Einstellungen in verschiedenen Bühnen-Looks (name = look__shot)
import { setLook } from './spielstand.js';
import { shots as W } from './willenskraft.js';
import { shots as F } from './fortschritt.js';
export const fx = { exposure: 1.0, bloom: [0.28, 0.5, 0.85], noCut: true };
export const sky = new Proxy({}, { get: () => 'black' });
const all = { ...W, ...F };
const opts = { color: {}, teal: { color: 0x0f3d44, ring: 0x2c6a72 }, wine: { color: 0x3a1420, ring: 0x6a2c3c } };
export const shots = new Proxy({}, { get: (_, name) => { const [look, sh] = String(name).split('__'); const o = all[sh];
  return { setup(s, c) { setLook(look === 'teal' || look === 'wine' ? 'color' : look, opts[look] || {}); o.setup(s, c); }, update: (...a) => o.update(...a) }; } });
