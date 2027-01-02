import { THREE, group, box, rbox, cyl, ball, mesh, glow, halo, decal, S, prog, lerp, clamp, outBack, rng } from '../core.js';
import { phil, mood } from '../phil.js';
import { bear, owl, fox, pose } from '../animals.js';
// Silvester zu viert: jeder stößt einmal mit jedem an → 3 + 2 + 1 = 6 (Falle: 4·3 = 12). Lösung als Linien zwischen vier Gläsern.
export const T = { why: 3.75, rule: 9.3, ask: 12.3, cnt: 14.8, ans: 25.0, six: 26.05, why1: 27.25, two: 32.1, one: 36.45, last: 40.75, hit: 42.15 };
const PAIR = [[0, 2, 28.3], [0, 1, 29.4], [0, 3, 30.5], [1, 2, 33.5], [1, 3, 34.6], [2, 3, 37.3]], GX = [[-.82, 1.62], [.82, 1.62], [-.78, .3], [.78, .3]];
export function build(E) {
  const { scene } = E; scene.background = new THREE.Color(0x2c2a5c); scene.fog = null; const R = rng(11), W = group(0, 0, 0, scene);
  box(18, .2, 14, 0x8a5a4a, 0, -.1, 2, W, { cast: false }); for (let i = -9; i <= 9; i++) box(.03, .02, 14, 0x704636, i * .85, .005, 2, W, { cast: false }); box(18, 13, .2, 0x4a4b94, 0, 6.5, -2.9, W, { cast: false }); for (let i = -9; i <= 9; i++) for (let k = 0; k < 9; k++) ball(.05, 0x6a6bb8, i * .9 + (k % 2) * .45, 1.8 + k * .85, -2.79, W, { cast: false, d: 0 }); box(18, 1.2, .08, 0x34356e, 0, .6, -2.75, W, { cast: false });
  // Girlande mit Lichtern
  const bulbs = []; for (let i = 0; i <= 14; i++) { const x = -3.5 + i * .5, y = 5.6 - .5 * Math.cos((x % 2.33) * 1.35) * .5; bulbs.push(ball(.1, glow([0xffc23d, 0xff6b5e, 0x5fd0a5, 0x6fb8ff][i % 4], 1), x, y, -2.6, W, { cast: false })); }
  // Regel-Banner
  const hb = group(0, 4.35, -2.6, scene); rbox(4.3, 1.1, .12, .06, 0xffc23d, 0, 0, 0, hb); decal('HAPPY NEW YEAR', 4.1, .85, 0, 0, .08, hb, { fg: '#17152a', size: 108 }); const bn = group(0, 4.35, -2.6, scene); rbox(4.3, 1.55, .12, .06, 0xfff3d2, 0, 0, 0, bn); decal('EVERYONE CLINKS', 4.0, .72, 0, .37, .08, bn, { fg: '#d8322e', size: 140 }); decal('ONCE WITH EVERYONE', 4.0, .66, 0, -.37, .08, bn, { fg: '#17152a', size: 118 });
  // Tisch
  const tb = group(0, 0, .95, scene); cyl(1.45, 1.45, .12, 40, 0xc97b45, 0, .98, 0, tb); cyl(1.2, 1.2, .02, 40, 0xfff3dd, 0, 1.05, 0, tb, { cast: false }); cyl(.2, .5, .95, 14, 0x8a5636, 0, .48, 0, tb);
  const cone = (A, c, y, x = 0) => { const g = group(x, y, -.02, A.head); mesh(new THREE.ConeGeometry(.2, .5, 14), c, 0, .22, 0, g); ball(.075, 0xfffaf0, 0, .5, 0, g); [.05, .2].forEach((h, i) => mesh(new THREE.TorusGeometry(.185 - i * .06, .022, 6, 18), 0xfffaf0, 0, h, 0, g, { r: [Math.PI / 2, 0, 0] })); };
  const P = phil(), B = bear(), F = fox(), O = owl(); [P, B, F, O].forEach(A => scene.add(A.g)); B.head.children.slice(-6).forEach(x => x.visible = false); B.body.children.slice(-2).forEach(x => x.visible = false); ball(.3, 0xd9a878, 0, .38, .3, B.body, { s: [1.05, 1.15, .6] }); [-1, 1].forEach(s => mesh(new THREE.ConeGeometry(.12, .26, 6), 0xd8322e, s * .14, .8, .42, B.body, { r: [0, 0, s * Math.PI / 2] })); cone(P, 0xe8604c, .64); cone(B, 0x3d7fc0, .62); cone(F, 0x5fd0a5, .56); cone(O, 0xffc23d, .52);
  P.g.scale.setScalar(1.12); B.g.scale.setScalar(1.25); const podest = [-1, 1].map(s => rbox(1.2, .42, 1, .06, 0x34356e, s * .72, .21, -.75, scene));
  const gm = new THREE.MeshLambertMaterial({ color: 0xe8f6ff, transparent: true, opacity: .28, depthWrite: false }), glass = (par, s = 1, big) => { const g = group(0, 0, 0, par); if (big) { cyl(.24, .22, .55, 16, 0xb8794a, 0, .28, 0, g); [.1, .46].forEach(y => cyl(.25, .25, .05, 16, 0xffc23d, 0, y, 0, g)); mesh(new THREE.TorusGeometry(.15, .045, 7, 16), 0x9a6238, .3, .28, 0, g); [[0, 0], [.1, .06], [-.1, .05], [0, -.1]].forEach(([x, z]) => ball(.12, 0xffd98a, x, .57, z, g, { d: 1 })); } else { cyl(.15, .11, .34, 16, glow(0xff9a1f, .35), 0, .2, 0, g); cyl(.175, .13, .46, 16, gm, 0, .25, 0, g, { cast: false }); cyl(.09, .09, .05, 14, 0xe8f6ff, 0, .02, 0, g); } g.scale.setScalar(s); return g; };
  const tg = GX.map(([x, z], i) => { const g = glass(scene, i === 1 ? 1 : 1.05, i === 1); g.position.set(x, 1.06, z); return g; });
  // Gläser in der Hand: Halter gleichen die Armdrehung aus
  const hP = group(0, -.62, .06, P.armR), hB = group(0, -.55, .06, B.armL), hF = group(0, -.55, .06, F.armR), hO = group(0, -.6, .06, O.armL), gP = glass(hP, 1.05), gB = glass(hB, 1.15, true), gF = glass(hF), gO = glass(hO); [gP, gB, gF, gO].forEach(g => { g.position.y = -.0; });
  const sh = [...Array(18)].map((_, i) => ({ m: i % 3 ? mesh(new THREE.TetrahedronGeometry(.06 + R() * .05), 0xe8f6ff, 0, 0, 0, scene, { cast: false }) : ball(.07 + R() * .05, 0xffa62e, 0, 0, 0, scene, { cast: false, d: 1 }), a: R() * 6.28, v: .6 + R() * 1.2, u: 1.2 + R() * 2.2 })), conf = [...Array(60)].map((_, i) => ({ m: box(.09, .02, .13, [0xffc23d, 0xff6b5e, 0x5fd0a5, 0x6fb8ff, 0xff8fb8][i % 5], 0, 0, 0, scene, { cast: false }), x: (R() - .5) * 6, z: -1.8 + R() * 4, v: .8 + R() * .7, o: R() * 6 }));
  // Linien + Zahlen
  const LC = [0xffc23d, 0xffc23d, 0xffc23d, 0xff6b5e, 0xff6b5e, 0x5fd0a5], LN = PAIR.map(([a, b], i) => { const A = new THREE.Vector3(GX[a][0], 1.34, GX[a][1]), Q = new THREE.Vector3(GX[b][0], 1.34, GX[b][1]), d = Q.clone().sub(A), g = group(0, 0, 0, scene), c = cyl(.045, .045, 1, 8, glow(LC[i], .8), 0, 0, 0, g, { cast: false }); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); const k = i === 2 || i === 3 ? .3 : i === 4 ? .58 : .5, n = group(A.x + d.x * k, 1.44, A.z + d.z * k, scene); n.rotation.x = -.9; cyl(.2, .2, .05, 24, 0xfffaf0, 0, 0, 0, n, { r: [Math.PI / 2, 0, 0], cast: false }); cyl(.17, .17, .065, 24, 0x17152a, 0, 0, 0, n, { r: [Math.PI / 2, 0, 0], cast: false }); decal(String(i + 1), .3, .32, 0, 0, .04, n, { fg: '#ffffff', size: 150 }); return { A, d, c, n }; });
  const L = { sun: 0xffe8c8, si: 1.7, from: [-4, 11, 12], to: [0, 1.6, 0], sky: 0xe8e8ff, ground: 0x9a7a8a, hi: 1.55, r: 9 };
  return t0 => {
    const alt = t0 >= 100, C = t0 >= 110, Bh = alt && !C, r = t0 % 100, t = C ? T.one + 1 + r % 10 : Bh ? T.why + r % 10 : t0; E.light(L); const hook = t < T.why, end = t >= T.last && !alt, duo = hook || end, held = t < T.ask, sol = t >= T.ans && !end;
    bulbs.forEach((b, i) => b.scale.setScalar(1 + .2 * Math.sin(r * 3 + i * 1.7))); tb.visible = !duo; bn.visible = !alt && t >= T.rule && t < T.ans; bn.scale.setScalar(Math.max(.01, outBack(prog(t, T.rule, T.rule + .35)))); hb.visible = !sol && !bn.visible; podest.forEach(p => p.visible = true);
    const px = duo ? -.98 : -1.62, bx = duo ? 1.08 : 1.68, z = duo ? .9 : .55; P.g.position.set(px, 0, z); B.g.position.set(bx, 0, z); P.g.rotation.y = duo ? .75 : .55; B.g.rotation.y = duo ? -.75 : -.55; F.g.position.set(-.72, .42, -.75); O.g.position.set(.72, .42, -.75); F.g.rotation.y = .12; O.g.rotation.y = -.12;
    // Ausholen und Anstoßen
    const h0 = end ? T.hit - T.last : 99, e = t - (end ? T.last : 0), sw = end ? S(t, T.hit - .22, T.hit) : hook ? .28 * Math.max(0, Math.sin(e * 2.6)) : 0, bk = end ? S(t, T.last, T.last + .5) : 1, broke = end && t >= T.hit, li = t - T.hit;
    pose(B, r, { ph: .3, lx: duo ? -.7 : sol ? 0 : -.2, ly: sol ? -.8 : 0, nod: sol ? .15 : 0, turn: duo ? -.15 : 0, brow: duo ? .2 : .1, tilt: .05 * Math.sin(r * 2.4), lax: duo ? lerp(-2.9, -1.45, sw) : held ? -2.1 + .1 * Math.sin(r * 4) : -.5, rax: -.2, laz: duo ? lerp(.55, -.28, sw) : .1 }); B.jaw.rotation.x = duo ? .3 : .12; hB.rotation.x = -(duo ? lerp(-2.9, -1.45, sw) : -2.1); hB.rotation.z = duo ? lerp(.25, .1, sw) : 0;
    let m; if (hook) m = { panic: 0, lx: .9, ly: .8, turn: .25, brow: -.55, wide: 1.3, tilt: -.08 }; else if (end) m = broke ? { sad: S(t, T.hit + .25, T.hit + .6), lx: .5, brow: -.5 } : { joy: 0, lx: .6, brow: .1 }; else if (sol) m = { ly: -.8, nod: .18, joy: 0, brow: t < T.six ? -.5 : 0 }; else if (t < T.ask) m = { lx: .2, brow: .05 }; else m = { lx: .5 * Math.sin(t * 1.2), ly: t < T.cnt + 5 ? .6 : -.6, brow: -.25 }; mood(P, r, m);
    const pr = duo ? -1.45 - .08 * Math.sin(r * 9) * (hook ? 1 : 0) : held ? -2.1 + .1 * Math.sin(r * 4 + 1) : -.5; if (held || end) P.armR.rotation.set(pr, 0, duo ? -.28 : .1); if (t >= T.ask && t < T.ans && !alt) P.armR.rotation.set(-2.2, 0, -.55); hP.rotation.x = -pr; pose(F, r, { ph: .6, lx: end || hook ? 0 : .1, ly: sol ? -.8 : 0, nod: sol ? .15 : 0, brow: .1, tilt: .06 * Math.sin(r * 2.2), rax: held || end ? -2.1 + .1 * Math.sin(r * 4 + 2) : -.4, lax: -.3 }); hF.rotation.x = 2.1; pose(O, r, { ph: .1, ly: sol ? -.8 : 0, nod: sol ? .15 : 0, tilt: .06 * Math.sin(r * 2 + 1), lax: held || end ? -2.1 + .1 * Math.sin(r * 4 + 3) : -.4, rax: -.3 }); hO.rotation.x = 2.1;
    F.g.visible = O.g.visible = true; gP.visible = (held || end) && !broke; gB.visible = held || end; gF.visible = gO.visible = held || end; tg.forEach((g, i) => { g.visible = !held && !end; let y = 0; if (sol) PAIR.forEach(([a, b, s]) => { if (a === i || b === i) y += Math.sin(prog(t, s, s + .3) * Math.PI) * .12; }); g.position.y = 1.06 + y; });
    LN.forEach(({ A, d, c, n }, i) => { const s = PAIR[i][2], p = alt ? 1 : S(t, s, s + .3), len = d.length(); c.visible = n.visible = sol && t >= s || C; c.scale.set(1, Math.max(.01, len * p), 1); c.position.set(A.x + d.x * p / 2, 1.34, A.z + d.z * p / 2); n.scale.setScalar(Math.max(.01, C ? 1 : outBack(prog(t, s + .15, s + .4)))); });
    sh.forEach(q => { const y = 1.75 + q.u * li - 4.6 * li * li; q.m.visible = broke && y > .05; q.m.position.set(.0 + Math.cos(q.a) * q.v * li, y, 1.6 + Math.sin(q.a) * q.v * li * .6); q.m.rotation.set(li * 9, li * 7 + q.a, 0); }); conf.forEach(q => { const k = ((r * q.v + q.o) % 6); q.m.visible = end; q.m.position.set(q.x + Math.sin(r * 2 + q.o) * .2, 6 - k, q.z); q.m.rotation.set(r * 3 + q.o, r * 2, q.o); });
  };
}
const N = (t, p, l) => [t, p, l, 50];
export const shots = [
  { t0: 0, k: [N(0, [0, 2.1, 6.4], [.05, 1.85, .4]), N(T.why, [0, 2.05, 5.9], [.05, 1.85, .4])] },
  { t0: T.why, k: [N(T.why, [0, 3.1, 9.9], [0, 2.3, 0]), N(T.rule - .1, [0, 3.0, 9.4], [0, 2.3, 0]), N(T.rule + .7, [0, 3.4, 8.2], [0, 3.35, -.5]), N(T.ask, [0, 3.4, 8.0], [0, 3.35, -.5])] },
  { t0: T.ask, k: [N(T.ask, [0, 3.3, 10.2], [0, 2.95, 0]), N(T.ans, [0, 3.3, 9.8], [0, 2.95, 0])] },
  { t0: T.ans, k: [N(T.ans, [0, 5.0, 7.7], [0, 1.75, .2]), N(T.why1, [0, 5.0, 7.6], [0, 1.75, .2]), N(T.why1 + .9, [0, 6.9, 5.6], [0, 1.45, .55]), N(T.last, [0, 6.9, 5.4], [0, 1.45, .55])] },
  { t0: T.last, k: [N(T.last, [0, 2.1, 6.4], [.05, 1.85, .4]), N(45.4, [0, 2.0, 5.9], [.0, 1.8, .4])] },
  { t0: 100, k: [N(100, [0, 3.1, 9.4], [0, 2.3, 0]), N(102, [0, 3.0, 8.8], [0, 2.3, 0])] },
  { t0: 110, k: [N(110, [0, 5.0, 6.5], [0, 1.6, .4]), N(112, [0, 5.0, 6.2], [0, 1.6, .4])] }];
export const exposure = 1.05;
export const whips = [];
export const countdown = { t0: T.cnt, n: 10, y: 1690 };
export const fade = () => 0;
const hd = (a, b, x, o = {}) => ({ t0: a, t1: b, txt: x, y: 250, size: 100, ...o });
export const texts = [
  hd(T.why + .4, T.rule - .1, '4 FRIENDS', { size: 120 }), hd(T.ask + .3, T.ans - .05, 'HOW MANY CLINKS?', { y: 220, size: 118 }),
  hd(T.ans + .1, T.six - .1, 'NOT 12', { style: 'red', size: 150 }), hd(T.six, T.why1 - .05, '6 CLINKS!', { style: 'green', size: 150 }),
  hd(T.why1 + .4, T.two - .05, 'PHIL: 3', { style: 'yellow', size: 120 }), hd(T.two + .4, T.one - .05, 'BEAR: 2 MORE', { style: 'red', size: 120 }), hd(T.one + .5, T.one + 2.3, 'FOX: 1 MORE', { style: 'green', size: 120 }), hd(T.one + 2.4, T.last - .05, '3 + 2 + 1 = 6', { size: 130 })];
