import { THREE, group, box, rbox, cyl, ball, mesh, glow, decal, S, prog, lerp, clamp, outBack } from '../core.js';
import { phil, mood } from '../phil.js';
import { bear, pose } from '../animals.js';
// Dunkle Hütte, ein Streichholz, Kerze, Lampe, Kamin: Zuerst brennt immer das Streichholz (Falle: Kerze). Der Bär sitzt von Anfang an im Dunkeln.
export const T = { rule: 3.7, c: 4.3, l: 5.1, f: 6.3, ask: 7.6, cnt: 10.1, ans: 20.25, mt: 21.5, why1: 22.8, two: 25.6, lc: 26.4, ll: 27.2, lf: 28.2, last: 29.5, see: 30.1 };
export function build(E) {
  const { scene } = E; scene.background = new THREE.Color(0x1a2244); scene.fog = null; const W = group(0, 0, 0, scene);
  box(16, .2, 14, 0x8a5a3c, 0, -.1, 2, W, { cast: false }); for (let y = 0; y < 14; y++) cyl(.34, .34, 16, 10, y % 2 ? 0x9a6a48 : 0xa87552, 0, .3 + y * .62, -2.9, W, { r: [0, 0, Math.PI / 2], cast: false });
  const wn = group(-.15, 4.55, -2.5, W); rbox(1.7, 1.6, .12, .05, 0x6b4028, 0, 0, 0, wn); box(1.42, 1.32, .05, glow(0x3a4f96, .7), 0, 0, .06, wn, { cast: false }); ball(.27, glow(0xfff2b8, 1), .3, .25, .08, wn, { cast: false, s: [1, 1, .1] }); box(.07, 1.32, .08, 0x6b4028, 0, 0, .09, wn); box(1.42, .07, .08, 0x6b4028, 0, 0, .09, wn);
  const snow = Array.from({ length: 16 }, (_, i) => { const m = ball(.045, glow(0xffffff, .9), 0, 0, .1, wn, { cast: false }); m.userData.o = i; return m; });
  const flame = (par, x, y, z, s) => { const g = group(x, y, z, par); mesh(new THREE.ConeGeometry(.11, .34, 9), glow(0xff7a10, .55), 0, .17, 0, g, { cast: false }); ball(.11, glow(0xff7a10, .55), 0, .03, 0, g, { cast: false }); mesh(new THREE.ConeGeometry(.06, .2, 8), glow(0xfff2a0, 1), 0, .1, .06, g, { cast: false }); const h = new THREE.PointLight(0xffb45a, 0, 9, 1.4); h.position.set(0, .2, .5); g.add(h); g.userData = { s, h }; return g; };
  const fl = (g, on, r, o, li) => { g.visible = on > 0; g.scale.set(g.userData.s * on * (1 + .08 * Math.sin(r * 17 + o)), g.userData.s * on * (1 + .14 * Math.sin(r * 13 + o * 2)), g.userData.s * on); g.userData.h.intensity = li * on; };
  // Kamin
  const K = group(1.25, 0, -2.3, W); rbox(2.0, 2.9, .7, .06, 0x8d8798, 0, 1.45, 0, K); for (let i = 0; i < 6; i++) for (let k = 0; k < 3; k++) rbox(.56, .36, .06, .03, (i + k) % 2 ? 0xa39cad : 0x7d778a, (k - 1) * .62 + (i % 2) * .08, .3 + i * .46, .36, K, { cast: false }); box(1.3, 1.35, .1, 0x1c1826, 0, 1.25, .37, K, { cast: false }); rbox(2.3, .18, .95, .04, 0x6b4028, 0, 2.95, .05, K); [-.25, .25].forEach((x, i) => cyl(.12, .12, .95, 9, 0x8a5636, 0, .82 + i * .16, .5 + i * .05, K, { r: [0, .2 * (i ? 1 : -1), Math.PI / 2] })); const fF = flame(K, 0, 1.0, .6, 2.2), fF2 = flame(K, -.3, .95, .55, 1.5), fF3 = flame(K, .3, .95, .55, 1.6);
  // Tisch
  const tb = group(0, 0, 1.1, scene); rbox(4.7, .16, 1.5, .06, 0xc97b45, 0, .92, 0, tb); box(4.5, .22, 1.3, 0xb36a38, 0, .75, 0, tb); [-1, 1].forEach(s => cyl(.11, .09, .85, 8, 0x9a6238, s * 2.0, .42, .5, tb));
  const cd = group(-1.6, 1.0, 1.25, scene); cyl(.3, .24, .07, 18, 0xffc23d, 0, .04, 0, cd); cyl(.14, .15, .62, 14, 0xfffaf0, 0, .36, 0, cd); cyl(.015, .015, .1, 5, 0x17152a, 0, .7, 0, cd); const fC = flame(cd, 0, .74, 0, .95);
  const lp = group(-.72, 1.0, 1.3, scene); cyl(.28, .32, .16, 16, 0xd8322e, 0, .08, 0, lp); cyl(.23, .23, .52, 16, new THREE.MeshLambertMaterial({ color: 0xcfe8ff, transparent: true, opacity: .4, depthWrite: false }), 0, .43, 0, lp, { cast: false }); [-1, 1].forEach(s => cyl(.025, .025, .55, 6, 0xd8322e, s * .24, .43, 0, lp)); cyl(.16, .28, .16, 16, 0xd8322e, 0, .76, 0, lp); mesh(new THREE.TorusGeometry(.2, .025, 6, 18, Math.PI), 0xffc23d, 0, .82, 0, lp); const fL = flame(lp, 0, .24, 0, .95);
  const tags = [['CANDLE', -1.6, .84, 1.95, .92], ['LAMP', -.68, .84, 1.95, .72], ['FIREPLACE', 1.25, 3.2, -1.75, 1.75]].map(([s, x, y, z, w]) => { const g = group(x, y, z, scene); rbox(w, .36, .07, .04, glow(0xfff3d2, .35), 0, 0, 0, g); decal(s, w * .9, .3, 0, 0, .05, g, { fg: '#17152a', size: w > 1.5 ? 120 : 150 }); return g; });
  const P = phil(); scene.add(P.g); P.g.scale.setScalar(1.12); const ma = group(0, -.62, .08, P.armR), ms = group(0, 0, 0, ma); cyl(.035, .035, .62, 7, 0xe8c48a, 0, .3, 0, ms); ball(.075, 0xd8322e, 0, .64, 0, ms, { s: [1, 1.3, 1] }); const fM = flame(ms, 0, .68, 0, 1.15);
  const B = bear(); scene.add(B.g); B.head.children.slice(-6).forEach(x => x.visible = false); B.body.children.slice(-2).forEach(x => x.visible = false); ball(.3, 0xd9a878, 0, .38, .3, B.body, { s: [1.05, 1.15, .6] }); const stick = group(0, -.55, .1, B.armL); stick.rotation.x = 1.0; cyl(.03, .03, 1.1, 7, 0x8a5636, 0, 0, .5, stick, { r: [Math.PI / 2, 0, 0] }); [0, .2].forEach(z => cyl(.12, .12, .17, 12, 0xfffaf0, 0, 0, .95 + z, stick, { r: [Math.PI / 2, 0, 0] }));
  const dark = new THREE.MeshLambertMaterial({ color: 0x7a5a50, emissive: 0x0c0a18, flatShading: true }), bm = []; B.g.traverse(o => { if (o.isMesh) { let e = false; B.eyes.forEach(q => q.traverse(z => { if (z === o) e = true; })); if (!e) bm.push([o, o.material]); } }); const ew = B.eyes.map(e => { const g = group(0, 0, .03, e); ball(.085, glow(0xfff6c8, 1), 0, 0, 0, g, { s: [1, 1, .5], cast: false }); ball(.045, 0x10142c, 0, 0, .035, g, { s: [1, 1, .4], cast: false }); return g; });
  const N0 = { sun: 0xa9bcff, si: 1.5, from: [-4, 10, 12], to: [0, 1.6, 0], sky: 0xa3b4ff, ground: 0x55558a, hi: 1.3, r: 9 }, N1 = { sun: 0xffd9a8, si: 1.8, from: [-3, 10, 12], to: [0, 1.6, 0], sky: 0xffeedd, ground: 0xa8785a, hi: 1.45, r: 9 };
  return t0 => {
    const alt = t0 >= 100, C = t0 >= 110, Bh = alt && !C, r = t0 % 100, t = C ? T.see + .3 + r % 10 : Bh ? .5 + r % 10 : t0, on = (a, d = .35) => t >= a ? outBack(prog(t, a, a + d)) : 0;
    const a = S(t, T.mt, T.mt + .4) * .3 + S(t, T.lc, T.lc + .4) * .15 + S(t, T.ll, T.ll + .4) * .15 + S(t, T.lf, T.lf + .5) * .4; E.mix(N0, N1, a);
    fl(fM, t < T.last ? on(T.mt) : 0, r, 0, 2.2); fl(fC, on(T.lc), r, 1, 1.2); fl(fL, on(T.ll), r, 2, 1.2); fl(fF, on(T.lf), r, 3, 3); fl(fF2, on(T.lf + .1), r, 4, 0); fl(fF3, on(T.lf + .15), r, 5, 0);
    // Bär: bis zum Schluss nur Umriss und Augen
    const see = t >= T.lf + .2; bm.forEach(([o, m]) => o.material = see ? m : dark); ew.forEach(g => g.visible = !see); stick.visible = false; const ck = S(t, T.cnt, T.ans - .6) - S(t, T.ans, T.ans + .5); B.g.position.set(-1.25 + .5 * ck + .07 * Math.sin(r * 1.7), .06 * Math.abs(Math.sin(r * 2.4)) + .18 * ck, -1.35); B.g.scale.setScalar(1.5); B.g.rotation.y = .18; const bk = t > 2.3 && t < 2.45 ? .1 : 1; pose(B, r, { ph: .3, lx: see ? .6 : .5, ly: -.3, turn: .12, nod: .05, brow: .1, tilt: .04 * Math.sin(r * 2), lax: see ? -2.5 + .25 * Math.sin(r * 9) : -.2, rax: -.2, laz: see ? .35 : .1 }); B.eyes.forEach(e => e.scale.y *= bk); B.jaw.rotation.x = see ? .3 : 0; B.g.visible = true;
    // Schilder
    tags.forEach((g, i) => { const s = [T.c, T.l, T.f][i], q = prog(t, s, s + .3); g.visible = t >= s && t < T.last && !Bh; g.scale.setScalar(Math.max(.01, outBack(q)) * (i === 0 && t > T.c && t < T.c + .6 ? 1.08 : 1)); });
    snow.forEach(m => { const o = m.userData.o; m.position.set(-.62 + (o * .37) % 1.24 + .04 * Math.sin(r * 2 + o), .6 - (r * .45 + o * .173) % 1.2, .1); });
    // Countdown: Kerze, Lampe, Kamin-Schild hüpfen nacheinander, Phils Blick folgt
    const cq = t > T.cnt && t < T.ans - .5, ci = Math.floor((t - T.cnt) / 1.1) % 3, hp = i => cq && ci === i ? Math.sin(((t - T.cnt) / 1.1 % 1) * Math.PI) : 0;
    cd.position.y = 1.0 + .16 * hp(0); lp.position.y = 1.0 + .16 * hp(1); cd.scale.setScalar(1.12 + .12 * hp(0)); lp.scale.setScalar(1 + .12 * hp(1)); tags.forEach((g, i) => { if (cq) g.scale.setScalar(1 + (i ? .2 : .08) * hp(i)); });
    // Phil mit Streichholz
    P.g.position.set(.2, 0, -.05); P.g.rotation.y = 0; let m; if (t < T.rule) m = { lx: .9 * Math.sin(r * 2.1), ly: .1, turn: .35 * Math.sin(r * 2.1), brow: -.55, wide: 1.25 }; else if (t < T.ask) m = { lx: t < T.l ? -.9 : t < T.f ? -.6 : .9, ly: t < T.f ? -.7 : .3, turn: t < T.f ? -.25 : .3, nod: .08, brow: -.2 }; else if (t < T.ans) m = { lx: cq ? [-.95, -.6, .9][ci] : 0, ly: cq && ci === 2 ? .2 : -.4, turn: cq ? [-.35, -.2, .35][ci] * S((t - T.cnt) / 1.1 % 1, 0, .25) : 0, brow: -.3 }; else if (t < T.last) m = { lx: t < T.lc ? .7 : t < T.lf ? -.8 : .8, ly: t < T.lc ? .3 : -.2, brow: .15, turn: t < T.lc ? .12 : t < T.lf ? -.2 : .25 }; else m = { panic: S(t, T.see + .35, T.see + .65), lx: -.9, turn: -.5 * S(t, T.last, T.last + .4), brow: -.5, wide: 1.3 };
    mood(P, r, m); const hold = t < T.last; ms.visible = hold; if (hold) { P.armR.rotation.set(-2.05, 0, .3 + .13 * Math.sin(r * 2.6)); ma.rotation.set(2.05, 0, -.1); ma.scale.setScalar(1.35); }
  };
}
const N = (t, p, l) => [t, p, l, 50];
export const shots = [
  { t0: 0, k: [N(0, [-.1, 2.5, 7.9], [-.15, 2.25, 0]), N(T.rule - .2, [-.1, 2.5, 7.5], [-.15, 2.25, 0]), N(T.rule + .6, [0, 2.9, 9.9], [0, 2.4, 0]), N(T.ans, [0, 2.9, 9.8], [0, 2.4, 0])] },
  { t0: T.ans, k: [N(T.ans, [0, 2.9, 9.8], [0, 2.4, 0]), N(T.two, [0, 2.9, 9.5], [0, 2.4, 0]), N(T.two + .6, [0, 2.9, 9.9], [0, 2.4, 0]), N(33.4, [0, 2.8, 9.3], [0, 2.35, 0])] },
  { t0: 100, k: [N(100, [.1, 2.5, 7.6], [.05, 2.2, 0]), N(102, [.1, 2.5, 7.2], [.05, 2.2, 0])] },
  { t0: 110, k: [N(110, [0, 2.9, 9.9], [0, 2.4, 0]), N(112, [0, 2.8, 9.5], [0, 2.4, 0])] }];
export const exposure = 1.15;
export const whips = [];
export const countdown = { t0: T.cnt, n: 10, y: 1700 };
export const fade = () => 0;
const hd = (a, b, x, o = {}) => ({ t0: a, t1: b, txt: x, y: 250, size: 100, ...o });
export const texts = [
  hd(.25, T.rule - .1, '1 MATCH LEFT', { style: 'yellow', size: 120 }), hd(T.ask + .3, T.ans - .05, 'WHAT DO YOU LIGHT FIRST?', { y: 205, size: 92 }), hd(T.ask + .7, T.ans - .05, '1 MATCH LEFT', { style: 'yellow', y: 325, size: 88 }),
  hd(T.ans + .1, T.mt - .1, 'NOT THE CANDLE', { style: 'red', size: 120 }), hd(T.mt, T.why1 - .05, 'THE MATCH!', { style: 'green', size: 150 }), hd(T.why1 + .2, T.two - .05, 'NO MATCH, NO FIRE', { size: 110 }), hd(T.see, 32.6, 'HELLO, BEAR!', { style: 'yellow', size: 125 })];
