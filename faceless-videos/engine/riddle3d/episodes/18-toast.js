import { THREE, group, box, rbox, cyl, ball, mesh, glow, decal, S, prog, lerp, clamp, outBack } from '../core.js';
import { phil, mood } from '../phil.js';
import { fox, pose } from '../animals.js';
// Lagerfeuer: Pfanne für 2 Toasts, 3 Toasts × 2 Seiten, 1 min je Seite → 3 min. Plan: 1a+2a | 1b+3a | 2b+3b.
// Zeitplan: „vier Minuten“-Einschub gestrichen (4,6 s), Lösung als ein Bild pro Minute. V: neue Zeit → Szenenzeit, W: Szenenzeit → neue Zeit
const SEG = [[0, 0, 13.09], [13.1, 17.7, 31.69], [27.1, 31.7, 34.29], [30.4, 34.3, 38.39], [33.7, 38.4, 42.6], [37.0, 42.85, 45.14], [40.9, 45.15, 60]]; // [neu, Szene, Szene höchstens]
const V = t => { if (t >= 100) return t; let q = SEG[0]; for (const x of SEG) if (t >= x[0]) q = x; return Math.min(q[2], q[1] + t - q[0]); }, W = x => { let q = SEG[0]; for (const y of SEG) if (x >= y[1] - .001) q = y; return x - q[1] + q[0]; };
const C0 = 20.0, RAW = new THREE.Color(0xfbe3b0), GOLD = new THREE.Color(0xd9822b), BLACK = new THREE.Color(0x2a2226);
const P1 = [-.5, 1.25, .7], P2 = [.52, 1.25, .7], OUT = [1.95, 1.18, .75], PL = [-1.95, 1.2, .75];
const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
export function build(E) {
  const { scene } = E; scene.background = new THREE.Color(0xffd8a8); scene.fog = new THREE.Fog(0xffd8a8, 16, 40);
  const W = group(0, 0, 0, scene); cyl(30, 30, .3, 40, 0x8cc06a, 0, -.15, 0, W, { cast: false }); cyl(4.4, 4.6, .06, 30, 0xd9b27a, 0, .01, .6, W, { cast: false }); [[-6, -5, 1.3], [-3.4, -7, 1.6], [0, -8.5, 1.8], [3.6, -6.8, 1.5], [6.2, -5, 1.25], [-8.4, -8, 1.9], [8.6, -8.5, 2]].forEach(([x, z, s], i) => { cyl(.22 * s, .28 * s, 1.2 * s, 7, 0x8a5636, x, .6 * s, z, W); [0, 1, 2].forEach(k => mesh(new THREE.ConeGeometry((1.35 - k * .32) * s, 1.5 * s, 8), i % 2 ? 0x3f9a63 : 0x2f8757, x, (1.7 + k * .85) * s, z, W)); });
  ball(1.5, glow(0xfff0b0, 1), -5.5, 8.5, -22, W, { cast: false }); const tent = group(3.9, 0, -3.4, W); mesh(new THREE.ConeGeometry(1.7, 2.3, 4), 0xe8604c, 0, 1.1, 0, tent, { r: [0, .78, 0] }); mesh(new THREE.ConeGeometry(.75, 1.5, 3), 0x5a2a30, 0, .72, .75, tent, { r: [0, .52, 0], cast: false });
  // Tisch, Kocher, Pfanne
  const tb = group(0, 0, .7, scene); rbox(5.6, .2, 2.1, .06, 0xb8794a, 0, .88, 0, tb); [-.7, 0, .7].forEach(z => box(5.62, .02, .05, 0x8f5a34, 0, .99, z, tb, { cast: false })); [[-2.5, -.7], [2.5, -.7], [-2.5, .7], [2.5, .7]].forEach(([x, z]) => cyl(.13, .15, .85, 8, 0x8f5a34, x, .42, z, tb));
  const stove = cyl(.75, .85, .12, 24, 0x4a5166, 0, 1.04, .7, scene), fire = [...Array(8)].map((_, i) => mesh(new THREE.ConeGeometry(.09, .22, 5), glow(i % 2 ? 0xffc23d : 0xff7a2e, .9), Math.cos(i * .785 + .39) * 1.14, 1.09, .7 + Math.sin(i * .785 + .39) * 1.14, scene, { cast: false }));
  const pan = group(0, 1.14, .7, scene); cyl(1.12, 1.0, .07, 36, 0x2b2f3d, 0, 0, 0, pan); mesh(new THREE.TorusGeometry(1.14, .06, 8, 40), 0x3d4356, 0, .08, 0, pan, { r: [Math.PI / 2, 0, 0] }); rbox(.2, .1, 1.2, .05, 0x8a3a2e, 0, .08, 1.65, pan);
  const plate = group(PL[0], 1.0, PL[2], scene); cyl(.62, .45, .08, 28, 0xfffaf0, 0, .04, 0, plate); cyl(.62, .62, .02, 28, 0x3d7fc0, 0, .085, 0, plate, { cast: false }); cyl(.54, .54, .025, 28, 0xfffaf0, 0, .09, 0, plate, { cast: false }); rbox(1.25, .08, 1.15, .04, 0xe3b27a, OUT[0], 1.03, OUT[2], scene);
  // Toasts mit zwei Seiten
  const toast = n => { const g = group(0, 0, 0, scene), A = { g }; rbox(.86, .13, .82, .06, 0xc98a4a, 0, 0, .04, g); rbox(.92, .13, .3, .06, 0xc98a4a, 0, 0, -.33, g); A.f = [1, -1].map(s => { const m = new THREE.MeshLambertMaterial({ color: RAW.clone() }); rbox(.74, .02, .7, .01, m, 0, s * .068, .04, g, { cast: false }); rbox(.8, .02, .24, .01, m, 0, s * .068, -.31, g, { cast: false }); const d = n && decal(String(n), .62, .62, 0, s * .085, 0, g, { fg: '#17152a', size: 150, r: [s > 0 ? -Math.PI / 2 : Math.PI / 2, 0, 0] }); return m; }); return A; }; // f[0] oben, f[1] unten
  const To = [1, 2, 3].map(toast), Bu = [toast(0), toast(0)]; const smoke = [...Array(7)].map(() => ball(.16, new THREE.MeshLambertMaterial({ color: 0x4a4552, transparent: true, opacity: .6 }), 0, 0, 0, scene, { cast: false, recv: false, d: 1 }));
  // Uhr
  const ck = group(0, 1.0, -.55, scene); rbox(1.5, .72, .3, .1, 0xe8604c, 0, .4, 0, ck); rbox(1.26, .5, .06, .04, 0x17152a, 0, .4, .15, ck); const sc = {}; ['3:00', '2:00', '1:00', '0:00', 'x'].forEach(x => sc[x] = decal(x === 'x' ? '0:00' : x, 1.15, .46, 0, .4, .2, ck, { fg: x === 'x' ? '#ff6a5a' : '#5df0b0', size: 140 })); ck.position.x = 0;
  // Figuren
  const F = fox(); scene.add(F.g); F.g.scale.setScalar(1.25); const fk = group(0, -.52, .1, F.armR); cyl(.025, .03, .6, 6, 0xc9d2e4, 0, 0, .25, fk, { r: [Math.PI / 2, 0, 0] }); [-.06, 0, .06].forEach(x => cyl(.014, .014, .2, 5, 0xc9d2e4, x, 0, .62, fk, { r: [Math.PI / 2, 0, 0] })); rbox(.24, .03, .04, .01, 0xc9d2e4, 0, 0, .53, fk, { s: [.7, 1, 1] }); const bib = rbox(.5, .42, .05, .02, 0xfffaf0, 0, .62, .36, F.body, { r: [-.12, 0, 0] });
  const Ph = phil(); scene.add(Ph.g); Ph.g.scale.setScalar(1.15); const bite = toast(0); const cake = group(0, 0, 0, scene); [0, 1, 2, 3].forEach(i => cyl(.5 - i * .02, .5 - i * .02, .12, 20, i % 2 ? 0xe8a850 : 0xd98a35, (i % 2) * .04, i * .13, 0, cake)); rbox(.2, .08, .2, .02, 0xfff3a8, 0, .5, 0, cake); const bub = group(0, 0, 0, scene); ball(1, glow(0xffffff, .55), 0, 0, 0, bub, { s: [1.05, .8, .2], cast: false, d: 3 }); ball(.18, glow(0xffffff, .55), -.75, -.85, 0, bub, { s: [1, 1, .4], cast: false }); ball(.11, glow(0xffffff, .55), -.95, -1.12, 0, bub, { s: [1, 1, .4], cast: false });
  const L = { sun: 0xffe6c0, si: 2.3, from: [-6, 10, 9], to: [0, 1, 0], sky: 0xffeed8, ground: 0xb0945a, hi: 1.55, r: 7 };
  // hop: von a nach b im Bogen, dreht dabei um tw halbe Drehungen
  const hop = (g, a, b, k, r0, r1, h = .9) => { const e = S(k, 0, 1), p = mix(a, b, e); g.position.set(p[0], p[1] + Math.sin(k * Math.PI) * h, p[2]); g.rotation.set(lerp(r0, r1, e), 0, 0); };
  return t0 => {
    const r = t0 >= 100 ? (t0 % 10) : t0, t = V(r); E.light(L); fire.forEach((f, i) => f.scale.y = 1 + .3 * Math.sin(r * 9 + i * 2)); const PI = Math.PI;
    // Farbe je Seite: Garzeit 0…1; Seite 0 = zuerst unten
    const show = [false, false, false], cook = [[0, 0], [0, 0], [0, 0]]; To.forEach(x => { x.g.visible = false; x.g.scale.setScalar(1); });
    const put = (i, p, r = 0) => { To[i].g.visible = true; To[i].g.position.set(...p); To[i].g.rotation.set(r, 0, 0); };
    const burnt = t < 6.4; Bu.forEach((b, i) => { b.g.visible = burnt; b.g.position.set(...(i ? P2 : P1)); b.g.rotation.set(0, i ? .2 : -.15, 0); b.f.forEach(m => m.color.copy(BLACK)); }); smoke.forEach((s, i) => { const k = (t * .35 + i / 7) % 1; s.visible = burnt; s.position.set((i % 2 ? .5 : -.5) + Math.sin(k * 5 + i) * .15, 1.4 + k * 1.7, .7); s.scale.setScalar(.5 + k * 1.3); s.material.opacity = .65 * (1 - k); });
    if (t > 32.9 && t < 42.8) smoke.forEach((s, i) => { const k = (r * .45 + i / 7) % 1; s.visible = true; s.material.color.set(0xfff6ea); s.position.set((i % 2 ? .55 : -.5) + Math.sin(k * 4 + i) * .12, 1.45 + k * 1.1, .2); s.scale.setScalar(.45 + k * .9); s.material.opacity = .5 * (1 - k); }); else smoke.forEach(s => s.material.color.set(0x4a4552));
    let clock = '3:00';
    if (t >= 6.4 && t < 8.9) [0, 1, 2].forEach(i => { const k = outBack(prog(t, 6.5 + i * .28, 6.8 + i * .28)); put(i, [-1.05 + i * 1.05, 1.32, .75]); To[i].g.scale.setScalar(Math.max(.01, k)); });
    else if (t >= 8.9 && t < 10.7) { put(0, P1); cook[0][0] = prog(t, 8.9, 9.7); if (t > 9.75) hop(To[0].g, P1, P1, prog(t, 9.75, 10.25), 0, PI); }
    else if (t >= 10.7 && t < 13.1) { put(0, P1); put(1, P2); const k = prog(t, 11.4, 12.1), b = prog(t, 12.2, 12.8); put(2, OUT); if (k > 0) hop(To[2].g, OUT, [.9, 1.5, .7], k, 0, 0, .5); if (b > 0) hop(To[2].g, [.9, 1.5, .7], OUT, b, 0, 0, .35); }
    else if (t >= 13.1 && t < 17.7) { clock = t < 13.6 ? '3:00' : t < 14.1 ? '2:00' : t < 15.2 ? '1:00' : 'x'; cook[2][0] = prog(t, 14.85, 15.2); const o = prog(t, 14.1, 14.5), n = prog(t, 14.35, 14.85); cook[0] = cook[1] = [prog(t, 13.1, 13.6), prog(t, 13.6, 14.1)]; hop(To[0].g, P1, mix(PL, PL, 0), o, PI, PI, .5); hop(To[1].g, P2, [PL[0], PL[1] + .15, PL[2]], o, PI, PI, .7); To[0].g.visible = To[1].g.visible = true; put(2, OUT); hop(To[2].g, OUT, P1, n, 0, 0, .5); }
    else if (t >= 17.7 && t < 31.7) { [0, 1, 2].forEach(i => put(i, [OUT[0], OUT[1] + i * .15, OUT[2]])); }
    else if (t >= 31.7) {
      const f = (a, b) => prog(t, a, b); clock = t < 34.3 ? '3:00' : t < 38.4 ? '2:00' : t < 42.6 ? '1:00' : '0:00';
      cook[0] = [f(32.9, 33.9), f(35.6, 37.3)]; cook[1] = [f(32.9, 33.9), f(39.7, 41.4)]; cook[2] = [f(35.6, 37.3), f(39.7, 41.4)];
      put(0, P1, 0); hop(To[0].g, OUT, P1, f(32.3, 32.7), 0, 0, .5); if (t > 34.4) hop(To[0].g, P1, P1, f(34.45, 35.0), 0, PI); if (t > 38.5) hop(To[0].g, P1, PL, f(38.55, 39.1), PI, PI, .6);
      put(1, P2, 0); hop(To[1].g, [OUT[0], OUT[1] + .15, OUT[2]], P2, f(32.75, 33.2), 0, 0, .5); const wait = [OUT[0], OUT[1], OUT[2] - .02]; if (t > 34.4) hop(To[1].g, P2, wait, f(34.45, 35.0), 0, PI, .8); if (t > 38.9) hop(To[1].g, wait, P1, f(38.95, 39.5), PI, PI, .7);
      put(2, [OUT[0], OUT[1] + .3, OUT[2] - .02]); if (t < 34.7) To[2].g.position.set(OUT[0], OUT[1] + .3 * (1 - f(32.3, 33.2)), OUT[2]); else hop(To[2].g, OUT, P2, f(34.75, 35.35), 0, 0, .45); if (t > 38.5) hop(To[2].g, P2, P2, f(38.55, 39.1), 0, PI);
      if (t >= 42.8) { [0, 1, 2].forEach(i => { put(i, [PL[0] + (i - 1) * .1, PL[1] + i * .15, PL[2]], PI); cook[i] = [1, 1]; }); if (t < 45.15) [0, 1, 2].forEach(i => { put(i, [-1.05 + i * 1.05, 1.32, .75], PI); To[i].g.scale.setScalar(Math.max(.01, outBack(prog(t, 42.9 + i * .22, 43.15 + i * .22)))); }); }
    }
    To.forEach((x, i) => { x.f[1].color.copy(RAW).lerp(GOLD, cook[i][0]); x.f[0].color.copy(RAW).lerp(GOLD, cook[i][1]); }); for (const k in sc) sc[k].visible = k === clock; ck.visible = !(t0 >= 0 && t < 4.1);
    // Fuchs links, Phil rechts hinter dem Tisch
    const bt = t > 45.15 && t < 50, eat = bt ? S(t, 45.4, 45.9) : 0, no = t > 15.2 && t < 17.7; F.g.position.set(-1.45, .28, -.75); F.g.rotation.y = .35; const chew = bt && t > 45.95 && t < 47.0; pose(F, r, { ph: .4, lx: bt ? (t > 47 ? .9 : 0) : t < 2.1 ? .9 : .9, ly: bt ? -.1 : 0, turn: t < 4.1 ? .55 * S(t, .1, .9) : no ? .3 * Math.sin((t - 15.2) * 5) : bt ? (t > 47.0 ? .45 * S(t, 47.0, 47.4) : 0) : .35, brow: bt && t > 47 ? .25 : t < 6.4 || no ? -.3 : 0, talk: chew || no, lax: lerp(-.6, -2.0, eat * (t < 46.2 ? 1 : 1 - S(t, 46.9, 47.3))), laz: lerp(.1, -.45, eat), rax: -1.1 + (t < 4.1 ? .15 * Math.sin(t * 5) : 0), raz: .1, tilt: bt && t > 47 ? .12 : 0 });
    bite.g.visible = bt && t < 47.2; if (bt) { F.g.updateMatrixWorld(true); const v = new THREE.Vector3(0, -.62, .12).applyMatrix4(F.armL.matrixWorld); bite.g.position.copy(v); bite.g.rotation.set(1.3, 0, .2); bite.g.scale.setScalar(.7); bite.f.forEach(m => m.color.copy(GOLD)); if (t < 45.9) To[2].g.visible = false; To[2].g.visible = false; }
    const pc = S(t, 47.35, 47.7) * (bt ? 1 : 0); bub.visible = cake.visible = pc > .02; bub.position.set(-.55, 4.35, -.9); bub.scale.setScalar(Math.max(.01, pc) * .95); cake.position.set(-.55, 4.1, -.5); cake.scale.setScalar(Math.max(.01, pc)); cake.rotation.y = t * .6; cake.rotation.x = .3;
    let m; if (t < 4.1) m = { panic: .75, lx: -.7, turn: -.3 }; else if (t < 6.4) m = { lx: -.6, brow: -.45, turn: -.25 }; else if (t < 13.1) m = { ly: -.9, lx: -.3, nod: .15 }; else if (t < 15.2) m = { ly: -.8, brow: -.2 }; else if (t < 17.7) m = { sad: .8, lx: -.6 }; else if (t < 30.1) { const q = t - C0; m = q < 4 ? { lx: Math.sin(t * 1.7), ly: -.5, turn: .2 * Math.sin(t * 1.7) } : q < 7 ? { lx: -.9, turn: -.35, brow: -.4 } : { ly: -.8, lx: -.3, brow: -.3 }; } else if (t < 31.7) m = { joy: S(t, 30.3, 30.6) }; else if (t < 42.85) m = { ly: -.9, lx: -.3, nod: .15 }; else if (t < 45.2) m = { joy: .9 }; else if (t < 47.2) m = { lx: -.9, turn: -.45, brow: .1 }; else m = { sad: S(t, 47.5, 47.9), lx: -.8, turn: -.3 };
    const fly = t > 9.7 && t < 10.3 || t > 34.4 && t < 35 || t > 38.5 && t < 39.2; Ph.g.position.set(1.4, .28, -.75); Ph.g.rotation.y = -.35; mood(Ph, r, m); if (t > 4.1 && t < 6.4) Ph.armR.rotation.set(-2.7, 0, .3); if (t >= 17.7 && t < 30.1) Ph.armL.rotation.set(-2.2, 0, .55); if (fly) Ph.armL.rotation.set(-1.9, 0, .2);
  };
}
const N = (t, p, l) => [t, p, l, 50];
export const shots = [
  { t0: 0, k: [N(0, [0, 3.2, 7.1], [0, 1.75, 0]), N(2.05, [0, 3.1, 6.7], [0, 1.75, 0])] },
  { t0: 2.05, k: [N(2.05, [.2, 2.4, 3.5], [-1.25, 2.1, -.6]), N(4.1, [.1, 2.4, 3.1], [-1.25, 2.1, -.6])] },
  { t0: 4.1, k: [N(4.1, [.8, 2.4, 4.2], [1.3, 1.95, -.6]), N(6.4, [.9, 2.4, 3.8], [1.3, 1.95, -.6])] },
  { t0: 6.4, k: [N(6.4, [0, 4.4, 6.0], [0, 1.4, .3]), N(8.9, [0, 4.4, 5.7], [0, 1.4, .3])] },
  { t0: 8.9, k: [N(8.9, [-.1, 5.2, 5.0], [-.1, 1.3, .7]), N(10.7, [-.1, 5.2, 4.8], [-.1, 1.3, .7])] },
  { t0: 10.7, k: [N(10.7, [.35, 5.9, 5.8], [.35, 1.1, .6]), N(13.1, [.35, 5.8, 5.6], [.35, 1.1, .6])] },
  { t0: 17.7, k: [N(17.7, [0, 4.4, 8.6], [0, 1.95, 0]), N(30.1, [0, 4.3, 8.1], [0, 1.95, 0])] },
  { t0: 30.1, k: [N(30.1, [1.0, 2.4, 4.4], [1.3, 1.95, -.6]), N(31.7, [1.0, 2.4, 4.0], [1.3, 1.95, -.6])] },
  { t0: 31.7, k: [N(31.7, [0, 7.9, 8.1], [0, 1.1, .55]), N(42.59, [0, 7.8, 7.7], [0, 1.1, .55])] },
  { t0: 42.85, k: [N(42.85, [0, 4.4, 6.0], [0, 1.4, .3]), N(46.7, [0, 4.4, 5.7], [0, 1.4, .3])] },
  { t0: 45.15, k: [N(45.15, [-.8, 2.5, 4.2], [-1.45, 2.05, -.6]), N(47.05, [-.8, 2.5, 3.8], [-1.45, 2.05, -.6])] },
  { t0: 47.05, k: [N(47.05, [0, 3.2, 8.0], [0, 2.5, -.4]), N(49.9, [0, 3.2, 7.5], [0, 2.5, -.4])] },
  { t0: 100, k: [N(100, [-.9, 2.3, 3.4], [-1.4, 2.05, -.6]), N(102, [-.9, 2.3, 2.9], [-1.4, 2.05, -.6])] },
  { t0: 110, k: [N(110, [0, 3.6, 3.4], [0, 1.4, .5]), N(112, [.2, 3.2, 3.8], [.3, 1.6, .2])] }];
shots.forEach(q => { if (q.t0 < 100) { const d = W(q.t0) - q.t0, e = q.t0 === 31.7 ? 36.99 : 0; q.t0 += d; q.k.forEach((k, i) => { k[0] = i && e || k[0] + d; }); } });
export const exposure = 1.08;
export const whips = [];
export const countdown = { t0: W(C0), n: 10, y: 1620 };
const hd = (a, b, x, o = {}) => ({ t0: a, t1: b, txt: x, y: 250, size: 100, ...o });
export const fade = () => 0;
export const texts = [
  hd(6.6, 8.8, '3 TOASTS, 3 MINUTES', {}), hd(9.3, 10.65, '1 MINUTE PER SIDE', { style: 'yellow' }), hd(11.1, 13.0, 'ONLY 2 FIT', { size: 120 }),
  hd(18.0, 30.0, 'HOW IN 3 MINUTES?', { y: 215, size: 104 }), hd(18.6, 30.0, '3 TOASTS, 1 MINUTE PER SIDE', { y: 325, size: 66, style: 'yellow' }), hd(19.0, 30.0, 'ONLY 2 FIT', { y: 412, size: 66, style: 'yellow' }),
  hd(30.4, 31.6, 'SWAP!', { style: 'green', size: 170, y: 290 }), hd(31.9, 34.25, 'MINUTE 1:  1 + 2', { style: 'yellow', size: 120 }), hd(34.5, 37.5, 'MINUTE 2:  1 + 3', { style: 'yellow', size: 120 }), hd(38.6, 41.6, 'MINUTE 3:  2 + 3', { style: 'yellow', size: 120 }), hd(43.0, 46.6, '3 MINUTES!', { style: 'green', size: 130 })];
texts.forEach(q => { const d = W(q.t0) - q.t0; q.t0 += d; q.t1 += d; });
