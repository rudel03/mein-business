import { THREE, group, box, rbox, cyl, ball, mesh, glow, decal, S, prog, lerp, clamp, outBack, rng } from '../core.js';
import { phil, mood } from '../phil.js';
import { bear, pose } from '../animals.js';
// 10 Pfund Federn gegen 10 Pfund Ziegel: gleich schwer, die Waage steht gerade (Falle: Federn sind leichter).
export const T = { why: 3.5, lb1: 4.5, rule: 6.75, lb2: 7.9, ask: 10.3, cnt: 12.6, ans: 22.75, same: 24.1, why1: 25.45, last: 28.9, both: 29.7, br: 30.75 };
export function build(E) {
  const { scene } = E; scene.background = new THREE.Color(0xa9dcf2); scene.fog = new THREE.Fog(0xc8ebf2, 22, 60); const R = rng(4), W = group(0, 0, 0, scene);
  box(70, .2, 60, 0x7cc66a, 0, -.1, -16, W, { cast: false }); box(3.4, .03, 30, 0xe3c48f, 0, .01, -6, W, { cast: false }); [[-7, -24, 9, 12], [6, -28, 12, 17], [16, -25, 9, 11], [-17, -27, 11, 14]].forEach(([x, z, r, h]) => { mesh(new THREE.ConeGeometry(r, h, 7), 0x8b9cc4, x, h / 2 - .5, z, W, { cast: false }); mesh(new THREE.ConeGeometry(r * .36, h * .36, 7), 0xfffaf0, x, h * .82 - .45, z, W, { cast: false }); });
  [[-3.6, -4], [3.9, -5], [-5.2, -8], [5.6, -9], [-3.4, -11], [3.2, -12]].forEach(([x, z]) => { const g = group(x, 0, z, W); cyl(.18, .24, .9, 8, 0x8a5636, 0, .45, 0, g); [[1.15, 1.5, 1.4], [.9, 1.3, 2.2], [.6, 1.1, 2.95]].forEach(([r, h, y]) => mesh(new THREE.ConeGeometry(r, h, 8), 0x3f9a5c, 0, y, 0, g)); }); [[-2.5, 12, -30], [5, 14.5, -32]].forEach(([x, y, z]) => [[0, 1.3], [1.5, .9], [-1.5, 1]].forEach(([a, r]) => ball(r, glow(0xffffff, .4), x + a, y, z, W, { cast: false, s: [1.2, .75, .6] })));
  // Säcke: Federn riesig, Ziegel klein
  const sign = (par, a, w, y, z) => { const g = group(0, y, z, par); rbox(w, .62, .06, .04, 0xfffaf0, 0, 0, 0, g); decal('10 LB', w * .9, .36, 0, .1, .045, g, { fg: '#d8322e', size: 150 }); decal(a, w * .9, .2, 0, -.19, .045, g, { fg: '#17152a', size: 130 }); return g; };
  const F = group(0, 0, 0, scene), fl = group(0, 0, 0, F); mesh(new THREE.IcosahedronGeometry(.95, 2), 0xf3ecff, 0, .88, 0, fl, { s: [1, .93, .8] }); cyl(.42, .3, .3, 12, 0xf3ecff, 0, 1.82, 0, fl); mesh(new THREE.TorusGeometry(.31, .05, 7, 18), 0x6f5bd0, 0, 1.7, 0, fl, { r: [Math.PI / 2, 0, 0] }); [-.5, -.15, .2, .55].forEach((a, i) => { const g = group(a * .4, 1.95, 0, fl); g.rotation.z = -a; ball(.11, [0xffffff, 0xffa3c6, 0x8fd0ff, 0xffe08a][i], 0, .25, 0, g, { s: [1, 3, .35] }); }); const sF = sign(F, 'FEATHERS', 1.25, .9, .8);
  const Q = group(0, 0, 0, scene); mesh(new THREE.IcosahedronGeometry(.46, 2), 0xb99a6b, 0, .4, 0, Q, { s: [1.12, .9, .85] }); [[-.16, .1], [.14, -.1], [0, .5]].forEach(([x, a]) => rbox(.36, .2, .22, .02, 0xc8503a, x, .8, 0, Q, { r: [0, a, .25 - x] })); const sQ = sign(Q, 'BRICKS', .98, .36, .44), st = cyl(.55, .62, .55, 12, 0x8a5636, 1.3, .27, .9, scene); const stT = cyl(.5, .5, .03, 12, 0xe0b27a, 1.3, .56, .9, scene);
  // Waage
  const V = group(0, 0, .5, scene); cyl(.55, .7, .25, 16, 0x33304a, 0, .12, 0, V); cyl(.1, .13, 4.0, 10, 0x5b6b86, 0, 2.0, 0, V); ball(.2, 0xffc23d, 0, 4.1, 0, V); const bm = group(0, 3.85, 0, V); rbox(3.0, .16, .16, .05, 0xffc23d, 0, 0, 0, bm); const pan = [-1, 1].map(() => { const g = group(0, 0, 0, V); cyl(.86, .7, .1, 22, 0x5b6b86, 0, 0, 0, g); [[-.75, 0], [.75, 0]].forEach(([x]) => { const L = Math.hypot(x, 2.45); cyl(.02, .02, L, 5, 0x33304a, x / 2, 1.24, 0, g, { r: [0, 0, Math.atan2(x, 2.45)] }); }); return g; }); const eq = group(0, 2.3, .5, V); cyl(.42, .42, .08, 28, 0x2fae6b, 0, 0, 0, eq, { r: [Math.PI / 2, 0, 0] }); [-.1, .1].forEach(y => rbox(.42, .1, .05, .02, 0xffffff, 0, y, .06, eq));
  const P = phil(); scene.add(P.g); P.g.scale.setScalar(1.12); const B = bear(); scene.add(B.g); B.head.children.slice(-6).forEach(x => x.visible = false); B.body.children.slice(-2).forEach(x => x.visible = false); ball(.3, 0xd9a878, 0, .38, .3, B.body, { s: [1.05, 1.15, .6] }); cyl(.62, .62, .06, 20, 0x3aa35c, 0, .56, -.02, B.head); cyl(.33, .38, .34, 16, 0x3aa35c, 0, .74, -.02, B.head); cyl(.385, .385, .09, 16, 0xffc23d, 0, .62, -.02, B.head); mesh(new THREE.TorusGeometry(.42, .08, 7, 20), 0xe8604c, 0, .9, 0, B.body, { r: [Math.PI / 2, 0, 0] });
  const L = { sun: 0xfff0d0, si: 2.0, from: [-5, 12, 12], to: [0, 1.5, 0], sky: 0xffffff, ground: 0xa8c890, hi: 1.55, r: 9 };
  return t0 => {
    const alt = t0 >= 100, C = t0 >= 110, Bh = alt && !C, r = t0 % 100, t = C ? T.br + .8 + r % 10 : Bh ? T.ask + 1 + r % 10 : t0; E.light(L); const sol = t >= T.ans && t < T.last, end = t >= T.last, hook = t < T.why;
    V.visible = sol; st.visible = stT.visible = !sol && !end; const ang = sol ? .16 * Math.exp(-(t - T.ans) * 2.2) * Math.cos((t - T.ans) * 6.5) : 0; bm.rotation.z = ang; pan.forEach((g, i) => { const s = i ? 1 : -1; g.position.set(s * 1.32 * Math.cos(ang), 3.85 + s * 1.32 * Math.sin(ang) - 2.5, 0); }); eq.visible = sol && t >= T.same; eq.scale.setScalar(Math.max(.01, outBack(prog(t, T.same, T.same + .3))));
    [[sF, T.lb1], [sQ, T.lb2]].forEach(([g, s]) => g.scale.setScalar(1 + .18 * Math.sin(prog(t, s, s + .5) * Math.PI)));
    const hf = !alt && t > T.why && t < T.why + 1 ? Math.abs(Math.sin((t - T.why) * 6.28)) * .12 : 0, hq = !alt && t > T.rule && t < T.rule + 1 ? Math.abs(Math.sin((t - T.rule) * 6.28)) * .12 : 0;
    if (sol) { F.position.set(pan[0].position.x, pan[0].position.y + .05, .5); F.scale.setScalar(.88); Q.position.set(pan[1].position.x, pan[1].position.y + .05, .5); Q.scale.setScalar(1); } else if (end) { const a = S(t, T.last, T.last + .5), sw = .05 * Math.sin(r * 5), yB = t >= T.br ? .18 : 0; Q.position.set(sw * .6, lerp(3.4, 2.35 - yB, a), .05); Q.scale.setScalar(1.05); F.position.set(sw * 1.1, lerp(5.2, 3.2 - yB, S(t, T.both - .5, T.both)), .05); F.scale.setScalar(.8); } else { F.position.set(-1.2, hf, .8); F.scale.setScalar(1); Q.position.set(1.3, .57 + hq, .9); Q.scale.setScalar(1.08); } Q.visible = true; F.visible = !end || t >= T.both - .5;
    // Phil
    let m; if (sol) { P.g.visible = false; m = {}; } else if (end) { P.g.visible = true; P.g.position.set(0, t >= T.br ? -.18 : 0, .1); P.g.rotation.y = 0; m = { panic: 0, sad: t >= T.br ? .5 : 0, lx: 0, ly: .8, brow: -.5, wide: 1.25 }; } else { P.g.visible = true; P.g.position.set(.25, 0, -.35); P.g.rotation.y = 0; const w = t < T.why ? 1 : 0; m = { lx: hook ? .8 * Math.sin(r * 2) : t < T.rule ? -.9 : t < T.ask ? .9 : .9 * Math.sin(t * 1.3), ly: hook ? .1 : -.5, turn: hook ? 0 : t < T.rule ? -.35 : t < T.ask ? .35 : .35 * Math.sin(t * 1.3), brow: -.45, wide: 1.1 }; } mood(P, r, m); if (end) { P.armL.rotation.set(-2.75, 0, -.25); P.armR.rotation.set(-2.75, 0, .25); } if (t >= T.cnt && t < T.ans) P.armR.rotation.set(-2.2, 0, -.55);
    // Bär
    B.g.scale.setScalar(1.45); if (end) { const j = S(t, T.br - .45, T.br); B.g.visible = t >= T.br - .45; B.g.position.set(.05 * Math.sin(r * 5) * 1.5, lerp(8, 4.5, j), -.02); B.g.scale.setScalar(.95); B.g.rotation.y = 0; } else { B.g.visible = !sol; B.g.position.set(1.15, 0, -1.55); B.g.rotation.y = sol ? 0 : -.2; } const pt = hook || t >= T.why && t < T.ask; pose(B, r, { ph: .3, lx: sol ? .7 * Math.sin(t * 2) : -.4, ly: end ? -.5 : -.4, brow: .12, tilt: .04 * Math.sin(r * 2), lax: end ? -2.3 + .2 * Math.sin(r * 8) : hook ? -1.2 + .15 * Math.sin(r * 5) : t < T.rule ? -1.3 : -.3, rax: end ? -2.3 - .2 * Math.sin(r * 8) : t >= T.rule && t < T.ask ? -1.0 : -.25, laz: end ? .4 : .2, raz: end ? .4 : .15 }); B.jaw.rotation.x = end ? .35 : hook ? .15 + .15 * Math.sin(r * 12) : .1;
  };
}
const N = (t, p, l) => [t, p, l, 50];
export const shots = [
  { t0: 0, k: [N(0, [0, 2.5, 9.8], [0, 1.95, 0]), N(T.ask, [0, 2.3, 9.2], [0, 1.9, 0]), N(T.ask + .8, [0, 2.5, 9.9], [0, 2.2, 0]), N(T.ans, [0, 2.5, 9.6], [0, 2.2, 0])] },
  { t0: T.ans, k: [N(T.ans, [0, 2.9, 10.2], [0, 2.5, 0]), N(T.last, [0, 2.8, 9.6], [0, 2.5, 0])] },
  { t0: T.last, k: [N(T.last, [0, 2.9, 11.6], [0, 3.3, 0]), N(34, [0, 2.9, 12.2], [0, 3.5, 0])] },
  { t0: 100, k: [N(100, [0, 2.3, 9.2], [0, 1.9, 0]), N(102, [0, 2.2, 8.8], [0, 1.9, 0])] },
  { t0: 110, k: [N(110, [0, 2.9, 12], [0, 3.4, 0]), N(112, [0, 2.9, 11.5], [0, 3.4, 0])] }];
export const exposure = 1.0;
export const whips = [];
export const countdown = { t0: T.cnt, n: 10, y: 1700 };
export const fade = () => 0;
const hd = (a, b, x, o = {}) => ({ t0: a, t1: b, txt: x, y: 250, size: 100, ...o });
export const texts = [
  hd(T.lb1, T.rule - .05, '10 POUNDS OF FEATHERS', { size: 96 }), hd(T.lb2, T.ask - .05, '10 POUNDS OF BRICKS', { size: 100 }), hd(T.ask + .3, T.ans - .05, 'WHICH BAG IS LIGHTER?', { style: 'yellow', size: 100 }),
  hd(T.ans + .1, T.same - .1, 'NOT THE FEATHERS', { style: 'red', size: 110 }), hd(T.same, T.why1 - .05, 'THE SAME!', { style: 'green', size: 150 }), hd(T.why1 + .2, T.last - .05, '10 POUNDS = 10 POUNDS', { style: 'green', size: 96 })];
