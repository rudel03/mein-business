import { THREE, group, box, rbox, cyl, ball, mesh, glow, decal, S, prog, lerp, clamp, outBack } from '../core.js';
import { phil, mood } from '../phil.js';
import { bear, pose } from '../animals.js';
// 5 Gläser, du nimmst 3 → DU hast 3 (Falle: 2 = was auf dem Tisch bleibt).
export const T = { why: 3.4, num: 3.8, rule: 6.2, take: 6.6, ask: 8.8, cnt: 11.7, ans: 21.85, three: 23.0, why1: 24.2, two: 27.1, last: 30.2, wake: 30.7, zero: 31.75 };
const X = i => -.78 + i * .54;
export function build(E) {
  const { scene } = E; scene.background = new THREE.Color(0x4a5a8c); scene.fog = null; const W = group(0, 0, 0, scene);
  // Blockhütte bei Nacht
  box(16, .2, 14, 0x8a5a3c, 0, -.1, 2, W, { cast: false }); for (let y = 0; y < 14; y++) cyl(.34, .34, 16, 10, y % 2 ? 0x9a6a48 : 0xa87552, 0, .3 + y * .62, -2.9, W, { r: [0, 0, Math.PI / 2], cast: false });
  const wn = group(-1.25, 4.45, -2.5, W); rbox(1.7, 1.7, .12, .05, 0x6b4028, 0, 0, 0, wn); box(1.42, 1.42, .05, 0x23305e, 0, 0, .06, wn, { cast: false }); ball(.27, glow(0xfff2b8, 1), .25, .25, .08, wn, { cast: false, s: [1, 1, .1] }); [[-.4, .4], [-.2, -.1], [.45, -.35]].forEach(([x, y]) => ball(.035, glow(0xffffff, 1), x, y, .1, wn, { cast: false, d: 0 })); box(.07, 1.42, .08, 0x6b4028, 0, 0, .09, wn); box(1.42, .07, .08, 0x6b4028, 0, 0, .09, wn);
  const sg = group(1.05, 5.05, -2.45, W); rbox(2.0, .95, .1, .05, 0xffc23d, 0, 0, 0, sg); decal("BEAR'S", 1.7, .42, 0, .2, .07, sg, { fg: '#17152a', size: 140 }); decal('HONEY', 1.7, .42, 0, -.21, .07, sg, { fg: '#17152a', size: 150 });
  const tb = group(0, 0, 1.1, scene); rbox(4.7, .16, 1.6, .06, 0xc97b45, 0, .92, 0, tb); box(4.5, .22, 1.4, 0xb36a38, 0, .75, 0, tb); [-1, 1].forEach(s => [-1, 1].forEach(z => cyl(.11, .09, .85, 8, 0x9a6238, s * 2.0, .42, z * .55, tb)));
  const jars = [...Array(5)].map(() => { const g = group(0, 0, 0, scene); cyl(.22, .2, .4, 16, glow(0xffa51f, .45), 0, .2, 0, g); cyl(.2, .2, .1, 16, 0xfffaf0, 0, .45, 0, g); cyl(.225, .225, .17, 16, 0xfff3d2, 0, .2, 0, g, { cast: false }); ball(.05, 0x8a5636, 0, .2, .215, g, { cast: false, s: [1, 1, .4] }); return g; });
  const num = [...Array(5)].map((_, i) => { const g = group(0, 0, 0, scene); cyl(.22, .22, .06, 24, 0xfffaf0, 0, 0, 0, g, { r: [Math.PI / 2, 0, 0], cast: false }); cyl(.185, .185, .075, 24, 0x17152a, 0, 0, 0, g, { r: [Math.PI / 2, 0, 0], cast: false }); decal(String(i + 1), .33, .35, 0, 0, .045, g, { fg: '#ffffff', size: 150 }); return g; });
  const sk = group(-1.62, 1.0, 1.2, scene), sb = group(0, 0, 0, sk); mesh(new THREE.IcosahedronGeometry(.42, 2), 0xb99a6b, 0, .36, 0, sb, { s: [1, .95, .85] }); const nk = group(0, .78, 0, sk); cyl(.26, .2, .22, 12, 0xb99a6b, 0, 0, 0, nk); mesh(new THREE.TorusGeometry(.2, .035, 7, 18), 0xe8604c, 0, -.08, 0, nk, { r: [Math.PI / 2, 0, 0] }); decal('YOU', .5, .28, 0, .36, .38, sk, { fg: '#17152a', size: 170 });
  const pl = ['YOU', 'BEAR'].map((s, i) => { const g = group(i ? 1.22 : -1.21, .86, 1.95, scene); rbox(i ? 1.15 : 1.6, .42, .08, .04, i ? 0x8a5636 : 0x2fae6b, 0, 0, 0, g); decal(s, 1.05, .34, 0, 0, .06, g, { fg: '#ffffff', size: 160 }); return g; });
  const B = bear(); scene.add(B.g); B.head.children.slice(-6).forEach(x => x.visible = false); B.body.children.slice(-2).forEach(x => x.visible = false); ball(.3, 0xd9a878, 0, .38, .3, B.body, { s: [1.05, 1.15, .6] }); const cap = group(0, .56, -.03, B.head); mesh(new THREE.ConeGeometry(.36, .75, 14), 0x5b86c9, .1, .3, 0, cap, { r: [0, 0, -.3] }); mesh(new THREE.TorusGeometry(.35, .08, 8, 20), 0xfffaf0, 0, 0, 0, cap, { r: [Math.PI / 2, 0, 0] }); ball(.1, 0xfffaf0, .24, .66, 0, cap);
  const lid = B.eyes.map(e => { const g = group(e.position.x, e.position.y, e.position.z + .05, B.head); mesh(new THREE.TorusGeometry(.085, .022, 6, 12, Math.PI), 0x17152a, 0, .03, 0, g, { r: [0, 0, Math.PI], cast: false }); return g; });
  const zz = [0, 1, 2].map(() => { const g = group(0, 0, 0, scene); decal('Z', .5, .5, 0, 0, 0, g, { fg: '#ffffff', size: 200 }); return g; });
  const P = phil(); scene.add(P.g); P.g.scale.setScalar(1.12);
  const L = { sun: 0xffe2b8, si: 1.75, from: [-3, 10, 12], to: [0, 1.6, 0], sky: 0xdfe6ff, ground: 0xa8785a, hi: 1.5, r: 9 };
  return t0 => {
    const alt = t0 >= 100, C = t0 >= 110, Bh = alt && !C, r = t0 % 100, t = C ? T.wake + .1 + (r % 10) * .5 : Bh ? T.num + 1 + r % 10 : t0; E.light(L); const hook = t < T.why, sol = t >= T.ans, end = t >= T.last, aw = S(t, T.wake, T.wake + .3);
    // Bär
    B.g.position.set(.72, .1 + .12 * aw, -.55); B.g.scale.setScalar(1.42); const sn = Math.sin(r * 1.9); pose(B, r, { ph: .3, lx: -.9 * aw, ly: -.1, nod: lerp(.3 + .05 * sn, 0, aw), turn: lerp(.12, -.5, aw), tilt: lerp(.2, 0, aw), brow: lerp(0, .3, aw), lax: lerp(-.85, -1.5, S(t, T.zero - .3, T.zero)), rax: lerp(-.85, -1.4, S(t, T.zero - .3, T.zero)), laz: lerp(.1, -.35, S(t, T.zero - .3, T.zero)), raz: lerp(.1, -.35, S(t, T.zero - .3, T.zero)) }); B.jaw.rotation.x = aw > .5 ? .3 : .12 + .1 * sn; if (aw < .5) B.eyes.forEach(e => e.visible = false); else B.eyes.forEach(e => e.visible = true); lid.forEach(g => g.visible = aw < .5);
    zz.forEach((g, i) => { const k = (r * .32 + i / 3) % 1; g.visible = aw < .3; g.position.set(1.35 + k * .55 + .1 * Math.sin(k * 7 + i), 2.95 + k * 1.0, .3); g.scale.setScalar(.45 + k * .8); });
    // Gläser: in den Sack, beim Lösen wieder heraus, am Ende beim Bären
    let inS = 0; jars.forEach((g, i) => { const s = T.take + i * .65, q = i < 3 ? prog(t, s, s + .5) : 0; let x = X(i) + .1, y = 1.0, z = 1.35, sc = 1, vis = true; if (i < 3) { if (q > 0) { x = lerp(x, -1.62, q); y = 1 + Math.sin(q * Math.PI) * .85 + q * .75; z = lerp(1.35, 1.2, q); if (q >= 1) { inS++; vis = false; } } if (sol) { const e = prog(t, T.three - .25 + i * .1, T.three + .2 + i * .1); vis = e > 0; x = lerp(-1.62, -1.75 + i * .54, e); y = 1 + Math.sin(e * Math.PI) * .5; z = 1.4; sc = Math.max(.01, e); } } else if (sol) x = .95 + (i - 3) * .54; if (end) { const e = prog(t, T.zero + (i % 3) * .07, T.zero + .5 + (i % 3) * .07), tx = .72 + (i - 2) * .44; y = 1 + (i < 3 ? Math.sin(e * Math.PI) * .7 : 0); x = lerp(x, tx, e); } if (hook && i === 0) x += .012 * Math.sin(r * 22); g.visible = vis; g.position.set(x, y, z); g.scale.setScalar(sc);
      const b = num[i], bs = sol ? (i < 3 ? T.why1 + .35 + i * .3 : 1e9) : T.num + i * .24, bp = prog(t, bs, bs + .25), off = sol ? t >= T.last + .3 : t >= T.take - .05; b.visible = vis && t >= bs && !off; b.position.set(x, 1.21, 1.62); b.scale.setScalar(Math.max(.01, outBack(bp) * .92)); });
    sk.visible = t < T.three - .15; const pf = clamp(inS / 3), pu = 1 + .1 * Math.max(0, 1 - Math.abs(t - T.take - .5 - (inS - 1) * .65) * 5) * (inS > 0 ? 1 : 0); sb.scale.set(lerp(.72, 1.12, pf) * pu, lerp(.75, 1.05, pf), lerp(.72, 1.1, pf) * pu);
    pl.forEach((g, i) => { const s = i ? T.two + .2 : T.three + .1; g.visible = t >= s && !end; g.scale.setScalar(Math.max(.01, outBack(prog(t, s, s + .3)))); });
    // Phil
    P.g.position.set(-1.38, 0, -.05); P.g.rotation.y = .35; let m; if (hook) m = { lx: .9, ly: -.3 + .5 * Math.sin(r * 1.5), brow: -.45, wide: 1.15, turn: .25 }; else if (t < T.ask) m = { lx: t < T.take ? .7 : .4, ly: -.6, nod: .12, brow: -.2 }; else if (!sol) m = { lx: t < T.cnt + 5 ? .7 : -.4, ly: t < T.cnt + 5 ? 0 : .7, brow: -.3, turn: .1 }; else if (!end) m = { joy: S(t, T.three, T.three + .3) * (1 - S(t, T.why1, T.why1 + .4)), ly: -.5, lx: t > T.two ? .8 : -.1 }; else m = { panic: S(t, T.wake + .2, T.wake + .5) * (1 - S(t, T.zero + .5, T.zero + .9)), sad: S(t, T.zero + .5, T.zero + .9), lx: .8, turn: .3, brow: -.5 }; mood(P, r, m);
    if (hook) P.armR.rotation.set(-1.35 + .08 * Math.sin(r * 3), 0, -.1 + .1 * Math.sin(r * 2.2)); if (t >= T.take && t < T.take + 2 && !alt) { const q = ((t - T.take) % .65) / .65; P.armR.rotation.set(-1.5 - .4 * Math.sin(q * Math.PI), 0, lerp(.1, -.5, q)); }
  };
}
const N = (t, p, l) => [t, p, l, 50];
export const shots = [
  { t0: 0, k: [N(0, [0, 2.6, 9.9], [0, 2.4, 0]), N(T.why, [0, 2.5, 9.6], [0, 2.4, 0]), N(T.why + .7, [0, 2.8, 9.7], [0, 2.4, 0]), N(T.ask, [0, 2.8, 9.5], [0, 2.4, 0]), N(T.ask + .8, [0, 2.8, 10], [0, 2.55, 0]), N(T.ans, [0, 2.8, 9.8], [0, 2.55, 0])] },
  { t0: T.ans, k: [N(T.ans, [0, 2.9, 9.7], [0, 2.4, 0]), N(T.last, [0, 2.8, 9.4], [0, 2.4, 0]), N(35, [0, 2.7, 9.2], [0, 2.4, 0])] },
  { t0: 100, k: [N(100, [0, 2.7, 8.2], [0, 1.9, .4]), N(102, [0, 2.6, 7.9], [0, 1.9, .4])] },
  { t0: 110, k: [N(110, [0, 2.6, 9.4], [0, 2.3, 0]), N(112, [0, 2.5, 8.8], [0, 2.3, 0])] }];
export const exposure = 1.0;
export const whips = [];
export const countdown = { t0: T.cnt, n: 10, y: 1700 };
export const fade = () => 0;
const hd = (a, b, x, o = {}) => ({ t0: a, t1: b, txt: x, y: 250, size: 100, ...o });
export const texts = [
  hd(T.num, T.rule - .05, '5 JARS', { size: 130 }), hd(T.rule + .15, T.ask - .05, 'YOU TAKE 3', { style: 'yellow', size: 125 }),
  hd(T.ask + .3, T.ans - .05, 'HOW MANY DO YOU HAVE?', { y: 205, size: 96 }), hd(T.ask + .6, T.ans - .05, '5 JARS. YOU TOOK 3.', { style: 'yellow', y: 325, size: 84 }),
  hd(T.ans + .1, T.three - .1, 'NOT 2', { style: 'red', size: 150 }), hd(T.three, T.why1 - .05, '3 JARS!', { style: 'green', size: 150 }), hd(T.why1 + .2, T.two - .05, 'YOU TOOK 3 = YOU HAVE 3', { style: 'green', size: 88 }), hd(T.two + .2, T.last - .05, 'THE OTHER 2: BEAR', { size: 104 }), hd(T.zero + .1, 35, 'NOW YOU HAVE 0', { style: 'red', size: 118 })];
