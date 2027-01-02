import { THREE, group, box, rbox, cyl, ball, mesh, glow, mat, decal, S, prog, lerp, clamp, outBack } from '../core.js';
import { phil, mood } from '../phil.js';
import { bear, pose } from '../animals.js';
// Aufgeschnittenes Treppenhaus mit 6 Stockwerken, 5 Treppen. Lösung: 1→3 = 2 Treppen = 2 min, 1→6 = 5 Treppen = 5 min (Falle: 4).
const H = 3.3, X = 1.95, C0 = 20.7, ZF = [1.15, -.35];
// Weg: s = Stockwerke seit Stock 1 (0…5); Treppe i läuft abwechselnd nach rechts (vorn) und links (hinten)
function at(s) { const i = Math.min(4, Math.floor(s)), p = s - i, d = i % 2 ? -1 : 1, q = clamp(p / .84), k = S(p, .84, 1), zn = i === 4 ? -.1 : ZF[(i + 1) % 2]; return { x: d * lerp(-X, X, q), y: (i + q) * H, z: lerp(ZF[i % 2], zn, k), d }; }
// ab 32,9 s zusätzlicher Satz „Count the stairs“: neue Zeit → alte Szenenzeit (V), Einstellungen alt → neu (W)
const V = t => t < 32.9 || t > 90 ? t : t < 35.75 ? 32.9 : t < 39.95 ? t - 2.85 : t < 44.45 ? Math.min(41.84, t - 2.25) : t - 2.6, W = x => x < 33 || x > 90 ? x : x < 38 ? x + 2.25 : x + 2.6;
export function build(E) {
  const { scene } = E; scene.background = new THREE.Color(0x9fd8ee); scene.fog = null;
  const W = group(0, 0, 0, scene); box(60, .3, 30, 0x8fcf86, 0, -.36, -6, W, { cast: false }); box(60, .06, 3, 0xd9d2c4, 0, -.2, 4.4, W, { cast: false });
  [[-8, -7, 1.1], [8.4, -8, 1.3], [-10.5, -11, 1.5]].forEach(([x, z, s]) => { cyl(.25 * s, .3 * s, 2 * s, 7, 0x9a6238, x, s, z, W); ball(1.5 * s, 0x4fae6a, x, 3 * s, z, W, { d: 1 }); ball(1.05 * s, 0x63c27a, x + .7 * s, 3.8 * s, z + .3, W, { d: 1 }); });
  const clouds = []; [[-7, 12, -14, 1], [8, 17, -15, 1.3], [-9, 21, -16, 1.2]].forEach(([x, y, z, s]) => [[0, 0, 1], [1.1, -.15, .75], [-1.1, -.1, .8]].forEach(([a, b, r]) => clouds.push(ball(r * s, glow(0xffffff, .35), x + a * s, y + b * s, z, W, { cast: false, s: [1.2, .8, .7] }))));
  // Haus
  const wall = [0xffd9a0, 0xf6b9a8, 0xbfe0c8, 0xb9cdf0, 0xf0d58c, 0xd8c0ee], B = group(0, 0, 0, scene), num = [];
  for (let f = 0; f < 6; f++) { const y = f * H; const hh = f === 5 ? H + 2.2 : H; box(7.6, hh, .2, wall[f], 0, y + hh / 2, -2.3, B, { cast: false }); box(7.8, .2, f ? 1.35 : 5, 0xfff6e6, 0, y - .1, f ? -1.6 : .2, B);
    const n = group(2.95, y + 1.75, -2.15, B); cyl(.58, .58, .08, 24, 0x2c3a5a, 0, 0, 0, n, { r: [Math.PI / 2, 0, 0], cast: false }); decal(String(f + 1), .95, .95, 0, 0, .06, n, { fg: '#fff6e0', size: 150 }); num.push(n);
    const d = group(.3, y, -2.15, B); rbox(1.25, 2.3, .12, .04, 0xfff6e6, 0, 1.12, 0, d); rbox(1.02, 2.1, .14, .04, f === 5 ? 0x3d7fc0 : f ? 0xa8744a : 0x8a5636, 0, 1.05, .03, d); ball(.07, 0xffc23d, .36, 1.0, .14, d); if (!f || f === 5) { rbox(1.0, .4, .06, .03, 0xfff6e0, 0, 1.62, .13, d); decal(f ? 'PHIL' : 'BEAR', .95, .38, 0, 1.62, .17, d, { fg: '#17152a', size: 128 }); }
    const e = group(-2.7, y, -2.15, B); rbox(1.6, 2.5, .12, .04, 0x7d879c, 0, 1.22, 0, e); [-1, 1].forEach(s => rbox(.64, 2.2, .14, .03, 0xb9c3d6, s * .34, 1.1, .04, e)); if (!f) { const sg = group(0, 1.25, .2, e); sg.rotation.z = .07; rbox(1.7, .62, .06, .03, 0xd8322e, 0, 0, 0, sg); decal('BROKEN', 1.6, .56, 0, 0, .05, sg, { fg: '#fff6e0', size: 118 }); } }
  [-1, 1].forEach(s => box(.24, 6 * H + 2.3, 2.2, 0xe8604c, s * 3.9, 3 * H + 1.1, -1.35, B)); box(8.3, .3, 2.6, 0xc94a3a, 0, 6 * H + 2.25, -1.35, B); for (let i = 0; i < 5; i++) box(1.2, .5, .2, 0xe8604c, -3.2 + i * 1.6, 6 * H + 2.6, -.2, B);
  // Treppen
  const fl = [...Array(5)].map((_, i) => { const d = i % 2 ? -1 : 1, z = ZF[i % 2], m = new THREE.MeshLambertMaterial({ color: 0xfff1d8, flatShading: true }), g = group(0, i * H, z, B); for (let k = 0; k < 12; k++) box(.4, .12, 1.15, m, d * lerp(-X + .12, X - .02, (k + .5) / 12), (k + 1) * H / 12 - .1, 0, g); const L = Math.hypot(2 * X, H), a = Math.atan2(H, 2 * X) * d; [-.5, .5].forEach(q => box(L, .12, .07, 0xc98a55, 0, H / 2 - .22, q, g, { r: [0, 0, a] })); box(1.2, .14, 1.5 + .9, 0xfff1d8, d * (X + .48), H - .08, (i % 2 ? .35 : -.35) - (i % 2 ? 0 : .15), g);
    const b = group(-d * .15, H * .5 + .95, 1.0 - z * .3 + .2, g); cyl(.62, .62, .1, 28, 0x17152a, 0, 0, 0, b, { r: [Math.PI / 2, 0, 0], cast: false }); const mm = decal(String(i + 1), 1, 1, 0, 0, .07, b, { fg: '#ffc23d', size: 150 }); const m1 = group(-d * .15, H * .5 + .95, 1.0 - z * .3 + .2, g); rbox(1.75, .66, .1, .05, 0x17152a, 0, 0, 0, m1, { cast: false }); decal('1 MIN', 1.6, .6, 0, 0, .07, m1, { fg: '#ffc23d', size: 128 }); return { m, b, m1, g }; });
  // Phil + Sofa + Bär
  const C = group(0, 0, 0, scene), Ph = phil(); C.add(Ph.g); const so = group(0, 2.02, 0, C), cu = 0x2f9c95, cd = 0x24807a; rbox(2.7, .34, 1.1, .1, cd, 0, .17, 0, so); rbox(2.3, .22, .9, .1, cu, 0, .42, .06, so); rbox(2.7, .95, .3, .12, cu, 0, .72, -.46, so); [-1, 1].forEach(s => { rbox(.32, .72, 1.1, .12, cu, s * 1.3, .52, 0, so); cyl(.06, .05, .16, 8, 0x9a6238, s * 1.15, -.06, .4, so); cyl(.06, .05, .16, 8, 0x9a6238, s * 1.15, -.06, -.4, so); });
  const lay = group(0, .92, .1, so), bb = bear(); lay.add(bb.g); const zz = [0, 1, 2].map(i => decal('Z', .42, .42, 0, 0, 0, so, { fg: '#ffffff', size: 150 })); const key = group(0, 0, 0, scene);
  const Lg = { sun: 0xfff0d8, si: 2.3, from: [-6, 14, 16], to: [0, 4, 0], sky: 0xe2f2ff, ground: 0xc9a07a, hi: 1.6, r: 14 };
  return r => {
    const t = V(r);
    clouds.forEach(c => { c.userData.x ??= c.position.x; c.position.x = c.userData.x + Math.max(0, t - 17) * .16 * (t < 30.8 ? 1 : 0); });
    let s, wake = 0, walk = true, m = {}, tt = t;
    if (t >= 100 && t < 110) { s = .02; walk = false; m = { panic: .6, lx: -1, turn: -.6 }; } else if (t >= 110) { s = .35 + (t - 110) * .06; }
    else if (t < 4.88) s = .1 + t * .06; else if (t < 8.85) { s = .4; walk = false; } else if (t < 13.1) s = 2 * S(t, 9.2, 12.4) * 0 + 2 * prog(t, 9.1, 12.5); else if (t < 17) s = 2.12 + (t - 13.1) * .15; else if (t < 30.8) s = 2.75 + (t - 17) * .08; else if (t < 32.8) s = 4.1 + (t - 30.8) * .1; else if (t < 37.7) s = 4.3 + (t - 32.8) * .06; else s = Math.min(5, 4.6 + (t - 37.7) * .11);
    if (s >= 5 || s <= .021) walk = false; const p = at(Math.max(0, s)), top = t > 41.8 && t < 90;
    if (t >= 8.85 && t < 13.1 && s >= 2) walk = false; const dir = top ? .15 : p.d * .75, st = walk ? Math.abs(Math.sin(t * 6)) * .07 : 0; C.position.set(top ? .1 : p.x, (top ? 5 * H : p.y) + st, top ? -.7 : p.z); C.rotation.y = 0;
    const jb = top ? S(t, 41.95, 42.2) * (1 - S(t, 43.05, 43.4)) : 0; if (!top && t < 100) m = t > 30.8 && t < 32.8 ? { panic: .15, ly: .2 } : { brow: -.35, lx: p.d * .4, nod: -.05 + st }; if (top) m = t < 43.2 ? { joy: jb } : t < 44.6 ? { ly: .9, brow: -.3 } : { sad: S(t, 46.0, 46.4), ly: -.2 };
    mood(Ph, t, { ...m, joy: 0 }); if (m.joy) { Ph.mouth.scale.set(1.05, .9, 1); Ph.tongue.visible = true; C.position.y += Math.abs(Math.sin(t * 8)) * .1 * jb; } Ph.g.rotation.y = dir; Ph.armL.rotation.set(-2.95, 0, .16); Ph.armR.rotation.set(-2.95, 0, -.16); Ph.legs.children.forEach((c, i) => { const o = c.userData.o ??= c.position.z; c.position.z = o + (walk ? Math.sin(t * 6 + (i < 3 ? 0 : Math.PI)) * .13 : 0); });
    so.rotation.z = (walk ? Math.sin(t * 3) * .025 : 0); so.position.y = 1.98; so.rotation.y = top ? .06 : p.d * .12;
    wake = top ? S(t, 43.25, 43.8) : 0; const br = Math.sin(t * 1.7) * .02; // schläft auf der Seite, setzt sich am Ende auf
    lay.rotation.z = lerp(Math.PI / 2 - .02, 0, wake); lay.position.set(lerp(1.02, 0, wake), lerp(.98, .42, wake) + br, lerp(.12, .12, wake)); bb.g.scale.setScalar(.98); pose(bb, t, { ph: .4, wide: wake > .4 ? 1 : .07, lx: 0, ly: wake ? -.6 : 0, turn: 0, tilt: wake ? 0 : -.2, brow: wake ? .15 : 0, lax: wake ? -.4 : -.5, rax: wake ? lerp(-.4, t > 44.5 ? -1.3 : -2.6, S(t, 43.7, 44)) : -.3, talk: t > 44.4 && t < 46 });
    zz.forEach((z, i) => { const k = (t * .4 + i / 3) % 1; z.visible = wake < .1; z.position.set(-1.0 - k * .35 + Math.sin(k * 5) * .1, 1.35 + k * 1.1, .5); z.scale.setScalar(.35 + k * .8); });
    // Treppen aufleuchten
    const all = S(r, 34.65, 34.9) * (1 - S(r, 35.45, 35.75)), lit = i => t >= 32.85 && t < 37.7 ? Math.max(all, (i === 0 ? S(t, 34.3, 34.5) : i === 1 ? S(t, 34.9, 35.1) : 0)) : t >= 37.7 && t < 41.85 ? S(t, 39.0 + i * .33, 39.15 + i * .33) : 0; fl.forEach(({ m: q, b, m1 }, i) => { const v = lit(i); q.color.setHex(0xfff1d8).lerp(new THREE.Color(0xffb52e), v); q.emissive.setHex(0xff9a1e); q.emissiveIntensity = .35 * v; const a = t >= 37.7 && t < 41.85 ? outBack(prog(t, 39.0 + i * .33, 39.25 + i * .33)) : 0, c = t > 32.9 && t < 37.7 && i < 2 ? outBack(prog(t, 35.9 + i * .25, 36.2 + i * .25)) : 0; b.visible = a > .02; b.scale.setScalar(Math.max(.01, a)); m1.visible = c > .02; m1.scale.setScalar(Math.max(.01, c)); });
    fl[0].g.visible = !(t > 44.5 && t < 46); const cy = C.position.y; E.light({ ...Lg, r: t > 17 && t < 30.8 || t > 37.7 && t < 41.8 || t >= 110 ? 16 : 7, from: [-6, cy + 12, 16], to: [0, t > 17 && t < 30.8 || t > 37.7 && t < 41.8 ? 9 : t > 4.88 && t < 6.7 ? 1.5 : t > 6.7 && t < 8.85 ? 17 : t > 32.8 && t < 37.7 ? 4 : t > 44.5 && t < 46 ? 1.5 : cy + 1.5, 0] });
  };
}
const N = (t, p, l) => [t, p, l, 50], T = 5 * H;
export const shots = [
  { t0: 0, k: [N(0, [-.9, 2.6, 8.6], [-1.1, 1.95, .8]), N(2.6, [-.6, 2.9, 8.2], [-.75, 2.3, .8])] },
  { t0: 2.6, k: [N(2.6, [-1.5, 4.4, 5.6], [-1.05, 3.6, .9]), N(4.88, [-1.2, 4.6, 5.3], [-.65, 4.0, .9])] },
  { t0: 4.88, k: [N(4.88, [-2.5, 1.5, 4.6], [-2.7, 1.35, -2]), N(6.65, [-2.5, 1.5, 4.0], [-2.7, 1.35, -2])] },
  { t0: 6.65, k: [N(6.65, [1.2, T + 1.7, 5.6], [1.35, T + 1.35, -2]), N(8.85, [1.2, T + 1.7, 5.0], [1.35, T + 1.35, -2])] },
  { t0: 8.85, k: [N(8.85, [-1.6, 3.0, 10.4], [-1.4, 2.7, .4]), N(10.6, [0, 5.0, 17.0], [0, 5.0, 0]), N(13.1, [0, 5.4, 17.2], [0, 5.4, 0])] },
  { t0: 13.1, k: [N(13.1, [-1.2, 2 * H + 2.6, 9.2], [-.9, 2 * H + 2.2, .8]), N(17, [.5, 2 * H + 4.0, 9.2], [.7, 2 * H + 3.6, .8])] },
  { t0: 17, k: [N(17, [.5, 2 * H + 4.0, 9.2], [.7, 2 * H + 3.6, .8]), N(19.4, [0, 11.5, 32.6], [0, 12.6, 0]), N(30.8, [-.8, 11.5, 32.2], [0, 12.6, 0])] },
  { t0: 30.8, k: [N(30.8, [-1.4, 4 * H + 2.4, 8.2], [-1.3, 4 * H + 2.4, .8]), N(32.8, [-1.0, 4 * H + 2.7, 7.6], [-1.0, 4 * H + 2.6, .8])] },
  { t0: 32.8, k: [N(32.8, [0, 4.4, 14.6], [0, 4.2, 0]), N(37.7, [0, 4.4, 13.6], [0, 4.2, 0])] },
  { t0: 37.7, k: [N(37.7, [0, 11.5, 31.4], [0, 12, 0]), N(41.85, [0, 11.5, 30.6], [0, 12, 0])] },
  { t0: 41.85, k: [N(41.85, [.3, T + 2.2, 7.2], [.2, T + 1.9, -.6]), N(43.15, [.3, T + 2.3, 6.8], [.2, T + 2.0, -.6])] },
  { t0: 43.15, k: [N(43.15, [-.3, T + 3.6, 5.4], [.1, T + 3.1, -.6]), N(44.5, [-.2, T + 3.7, 5.2], [.1, T + 3.2, -.6])] },
  { t0: 44.5, k: [N(44.5, [.9, 1.6, 5.2], [.6, 1.4, -2]), N(46.0, [.7, 1.6, 4.4], [.5, 1.4, -2])] },
  { t0: 46.0, k: [N(46.0, [.3, T + 2.6, 8.0], [.2, T + 2.6, -.6]), N(47.5, [.3, T + 2.5, 7.4], [.2, T + 2.6, -.6])] },
  { t0: 100, k: [N(100, [-1.6, 1.9, 7.4], [-2.2, 1.8, 0]), N(102, [-1.6, 1.9, 7.0], [-2.2, 1.8, 0])] },
  { t0: 110, k: [N(110, [0, 9.5, 25], [0, 9.6, 0]), N(112, [0, 9.0, 22], [0, 8.6, 0])] }];
export const exposure = 1.08;
export const whips = [];
export const countdown = { t0: C0, n: 10, y: 1150, x: 145 };
const hd = (a, b, x, o = {}) => ({ t0: a, t1: b, txt: x, y: 250, size: 96, ...o });
export const fade = () => 0;
export const texts = [
  hd(7.6, 8.8, 'PHIL: FLOOR 6', { style: 'yellow' }), hd(9.9, 13.0, 'FLOOR 1 TO 3 = 2 MIN', { style: 'yellow', size: 92 }), hd(13.7, 16.9, 'SAME SPEED ALL THE WAY', { size: 88 }),
  hd(18.0, 30.7, 'HOW LONG TO FLOOR 6?', { y: 215, size: 96 }), hd(19.0, 30.7, 'FLOOR 1 TO 3 = 2 MIN', { y: 325, size: 78, style: 'yellow' }),
  hd(30.95, 31.7, 'NOT 4', { style: 'red', size: 150, y: 290 }), hd(31.75, 32.75, '5 MINUTES!', { style: 'green', size: 140, y: 290 }),
  hd(47.2, 48.55, 'BEAR: FLOOR 1', { style: 'yellow' }), hd(33.2, 35.7, 'COUNT STAIRS, NOT FLOORS', { size: 88 }), hd(37.1, 39.85, '1 TO 3 = 2 STAIRCASES', { style: 'yellow', size: 92 }), hd(41.3, 43.0, '1 TO 6 = 5 STAIRCASES', { size: 92 }), hd(43.1, 44.4, '5 MINUTES!', { style: 'green', size: 120 })];
shots.forEach(q => { q.t0 = W(q.t0); q.k.forEach(k => { k[0] = W(k[0]); }); });
