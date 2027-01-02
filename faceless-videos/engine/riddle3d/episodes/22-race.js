import { THREE, group, box, rbox, cyl, ball, mesh, glow, decal, S, prog, lerp, clamp, outBack, rng } from '../core.js';
import { phil, mood } from '../phil.js';
import { bear, owl, fox, pose } from '../animals.js';
// Wettrennen auf die Kamera zu (+z). Phil überholt den Fuchs (Platz 2) → Phil ist jetzt Zweiter, nicht Erster: Die Eule läuft noch vorn.
export const T = { why: 3.85, rule: 6.45, pass: 7.6, ask: 10.0, cnt: 12.6, ans: 22.75, sec: 24.05, why1: 25.0, third: 28.3, owl: 29.4, first: 31.2, last: 32.45 };
export function build(E) {
  const { scene } = E; scene.background = new THREE.Color(0xa6dcf2); scene.fog = new THREE.Fog(0xc4e8f2, 26, 60); const R = rng(7), LEN = 48;
  const W = group(0, 0, 0, scene); box(90, .2, 90, 0x86c868, 0, -.12, -20, W, { cast: false }); box(5.4, .06, 90, 0xe08a5a, 0, 0, -20, W, { cast: false }); [-2.7, 0, 2.7].forEach(x => box(x ? .14 : .08, .07, 90, 0xfffaf0, x, .005, -20, W, { cast: false }));
  [[-13, -40, 11], [6, -46, 14], [20, -40, 11]].forEach(([x, z, s]) => ball(s, 0x6db85f, x, -3, z, W, { cast: false, s: [1.5, .8, 1] })); ball(1.6, glow(0xffe07a, 1), -7, 17, -40, W, { cast: false }); [[-4, 13, -34], [6, 15, -36]].forEach(([x, y, z]) => [[0, 1.5], [1.7, 1.1], [-1.7, 1.2]].forEach(([a, r]) => ball(r, glow(0xffffff, .4), x + a, y, z, W, { cast: false, s: [1.2, .75, .6] })));
  const mv = []; const add = (g, z) => mv.push([g, z]); for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, z = i * LEN / 26, q = .8 + R() * .5, g = group(s * (4.6 + R() * 3.4), 0, 0, scene); cyl(.2 * q, .27 * q, 1.7 * q, 7, 0x8a5636, 0, .85 * q, 0, g); if (i % 3) { ball(1.15 * q, 0x3f9a63, 0, 2.5 * q, 0, g, { d: 1 }); ball(.8 * q, 0x55b06f, .5 * q, 3.2 * q, .2, g, { d: 1 }); } else [[1.2, 2.0], [.95, 2.9], [.6, 3.7]].forEach(([r, y]) => mesh(new THREE.ConeGeometry(r * q, 1.3 * q, 7), 0x3f9a63, 0, y * q, 0, g)); add(g, z); }
  const FC = [0xe8604c, 0xffc23d, 0x3d7fc0, 0x5fd0a5]; for (let i = 0; i < 24; i++) [-1, 1].forEach(s => { const g = group(s * 3.15, 0, 0, scene); cyl(.04, .05, 1.1, 6, 0xfffaf0, 0, .55, 0, g); mesh(new THREE.ConeGeometry(.17, .4, 3), FC[i % 4], s * -.02 + .2, .95, 0, g, { r: [0, 0, -Math.PI / 2] }); add(g, i * 2); }); for (let i = 0; i < 16; i++) { const g = group(0, 0, 0, scene); box(5.2, .065, .16, 0xf0a878, 0, .003, 0, g, { cast: false }); add(g, i * 3); }
  const arch = group(0, 0, 0, scene); [-1, 1].forEach(s => cyl(.14, .14, 5, 8, 0xfffaf0, s * 3.1, 2.5, 0, arch)); rbox(6.6, 1.25, .2, .06, 0xe8604c, 0, 4.7, 0, arch); decal('BIG FOREST RACE', 5.8, .95, 0, 4.7, .12, arch, { fg: '#fffaf0', size: 130 }); add(arch, 18.5);
  // Läufer
  const band = (A, c, y, r) => mesh(new THREE.TorusGeometry(r, .055, 7, 22), c, 0, y, -.02, A.head, { r: [Math.PI / 2 - .1, 0, 0] });
  const B = bear(); B.head.children.slice(-6).forEach(x => x.visible = false); B.body.children.slice(-2).forEach(x => x.visible = false); band(B, 0xd8322e, .5, .43); const nap = group(0, .78, .3, B.body); mesh(new THREE.ConeGeometry(.42, .62, 4), 0xfffaf0, 0, -.3, .16, nap, { r: [Math.PI - .18, Math.PI / 4, 0], s: [1, 1, .35] }); ball(.12, 0xfffaf0, 0, .02, .18, nap); const tongue = ball(.1, 0xf07a86, .06, -.09, .16, B.jaw, { s: [.9, .5, 1.2] });
  const sil = 0xd8dee8; { const f = group(0, -.52, .05, B.armR); cyl(.03, .03, .7, 7, sil, 0, -.32, 0, f); rbox(.26, .07, .05, .02, sil, 0, -.66, 0, f); [-.1, 0, .1].forEach(x => rbox(.045, .26, .045, .015, sil, x, -.8, 0, f)); const k = group(0, -.52, .05, B.armL); cyl(.035, .035, .35, 7, 0x5a3f56, 0, -.12, 0, k); rbox(.13, .6, .035, .015, sil, 0, -.58, 0, k); }
  const F = fox(), O = owl(); band(F, 0x3d7fc0, .42, .42); band(O, 0xffc23d, .46, .42); scene.add(B.g, F.g, O.g); const P = phil(); scene.add(P.g); band(P, 0xfffaf0, .4, .4); B.g.scale.setScalar(1.35); P.g.scale.setScalar(1.12); F.g.scale.setScalar(1.05);
  const store = c => c.map(m => [m, m.position.clone()]), LG = new Map([[P, store(P.legs.children)], [B, store(B.g.children.slice(0, 4))], [F, store(F.g.children.slice(0, 4))], [O, store(O.g.children.slice(0, 4))]]);
  const step = (A, t, ph, f = 8) => { const L = LG.get(A), n = L.length / 2; L.forEach(([m, p], i) => { const a = Math.sin(t * f + ph + (i < n ? 0 : Math.PI)); m.position.set(p.x, p.y + Math.max(0, a) * .16, p.z + Math.cos(t * f + ph + (i < n ? 0 : Math.PI)) * .24); }); return Math.abs(Math.sin(t * f + ph)) * .1; };
  const disc = (s, c) => { const g = group(0, 0, 0, scene); cyl(.42, .42, .08, 28, 0xfffaf0, 0, 0, 0, g, { r: [Math.PI / 2, 0, 0] }); cyl(.37, .37, .1, 28, c, 0, 0, 0, g, { r: [Math.PI / 2, 0, 0] }); decal(s, .72, .5, 0, 0, .06, g, { fg: '#ffffff', size: 118 }); return g; };
  const D = { owl: disc('1ST', 0xe09a1f), phil: disc('2ND', 0x1f9e5f), fox: disc('3RD', 0x3d7fc0), bear: disc('4TH', 0xd8322e) };
  const flag = group(0, 0, 0, scene); rbox(1.75, .62, .1, .05, 0xfffaf0, 0, 0, 0, flag); decal('2ND PLACE', 1.65, .5, 0, 0, .06, flag, { fg: '#17152a', size: 112 }); mesh(new THREE.ConeGeometry(.16, .24, 4), 0xfffaf0, 0, -.42, 0, flag, { r: [Math.PI, 0, 0] });
  const cup = group(0, 0, 0, scene); cyl(.2, .1, .34, 14, 0xffb52e, 0, .3, 0, cup); cyl(.14, .16, .1, 12, 0x8a5636, 0, 0, 0, cup); cyl(.04, .04, .14, 8, 0xffb52e, 0, .1, 0, cup);
  const L = { sun: 0xfff0cc, si: 2.2, from: [-5, 12, 12], to: [0, 1, 0], sky: 0xffffff, ground: 0x9ab86a, hi: 1.6, r: 10 };
  return t0 => {
    const alt = t0 >= 100, C = t0 >= 110, Bh = alt && !C, r = t0 % 10, t = C ? T.pass + .8 + r : Bh ? r : t0; E.light(L); const v = Bh ? 0 : 6.5; mv.forEach(([g, z]) => { g.position.z = 12 - ((z + t * v) % LEN + LEN) % LEN; }); arch.position.z = Bh ? -4.5 : arch.position.z; arch.visible = Bh || t < T.why;
    const all = t >= T.why && t < T.rule && !alt, race = t < T.rule && !alt, rule = !Bh && t >= T.rule && t < T.ans, line = t >= T.ans && !alt, end = t >= T.last && !alt;
    // Positionen
    const k = S(t, T.pass, T.pass + 1.9), pos = all ? [-.85, -1.5] : line ? [-.85, 1.0] : rule ? [-.85, lerp(-3.4, 1.5, k)] : [-.35, .4], bp = line || all ? [-.95, -4.3] : Bh ? [.95, -.5] : [.8, lerp(-2.6, -2.1, prog(t, 0, 6))], h = [step(P, t, 0, Bh ? 0 : 9), step(B, t, 1, Bh ? 0 : 7), step(F, t, 2), step(O, t, .5)];
    P.g.position.set(pos[0], h[0], pos[1]); B.g.position.set(bp[0], h[1], bp[1]); F.g.position.set(.95, h[2], line ? -1.5 : all ? 1.0 : -.7); O.g.position.set(1.0, h[3], 4.3); B.g.visible = race || line || Bh; F.g.visible = rule || line || all; O.g.visible = line || all; [P, F, O, B].forEach(A => A.g.rotation.x = Bh ? 0 : .1);
    const sw = Math.sin(t * 9) * .95; const back = race && t > T.why - .3 ? 0 : 0; let m; if (race) m = { panic: 0, brow: -.5, lx: .6, turn: .28 * (1 - S(t, T.why, T.why + .4)), wide: 1.25, lax: sw - .3, rax: -sw - .3 }; else if (Bh) m = { sad: .4, lx: .9, turn: .5, brow: -.5 }; else if (rule && t < T.ask) m = { joy: C ? 1 : .0, lx: .5 * k, turn: .35 * Math.sin(k * Math.PI), brow: .1, lax: sw - .3, rax: -sw - .3 }; else if (t < T.ans) m = { lx: .5 * Math.sin(t * 1.3), ly: .7, brow: -.2, lax: sw - .3, rax: -sw - .3 }; else if (t < T.last) m = { lx: .5, ly: -.3, brow: t < T.why1 ? -.5 : .1, lax: sw - .3, rax: -sw - .3 }; else m = { panic: S(t, T.last + 3.2, T.last + 3.5) }; mood(P, r + (t - t % 10), m);
    pose(B, t, { ph: .3, lx: end ? .3 : -.4, ly: -.1, turn: Bh ? -.4 : end ? .1 : -.12, brow: .28, tilt: .05 * Math.sin(t * 7), lax: -2.35 + .12 * Math.sin(t * 7), rax: -2.35 - .12 * Math.sin(t * 7), laz: .45, raz: .45 }); B.jaw.rotation.x = .35 + .1 * Math.sin(t * 7); tongue.position.x = .06 * Math.sin(t * 5);
    const fs = Math.sin(t * 8 + 2) * .9; pose(F, t, { ph: .6, lx: line ? -.4 : -.6 * k, turn: -.45 * S(t, T.pass + .6, T.pass + 1.4) * (line ? .4 : 1), brow: line && !end ? -.4 : -.25 * k, lax: fs - .3, rax: -fs - .3, wide: end ? 1.25 : 1 }); if (end) F.head.rotation.y = -.75; const os = Math.sin(t * 8) * .8; pose(O, t, { ph: .1, turn: t >= T.owl && t < T.last ? -.2 : 0, lax: os - .3, rax: -os - .3 });
    // Schilder
    flag.visible = rule && t < T.ask && !C || C; { const p = outBack(prog(t, T.rule + .15, T.rule + .45)); flag.scale.setScalar(Math.max(.01, p)); flag.position.set(.95, 2.75 + .04 * Math.sin(t * 5), -.6); } cup.visible = C; if (C) cup.position.set(pos[0], 2.95 + h[0], pos[1]);
    [['owl', T.first, 2.0, 1.6, 4.3], ['phil', T.sec, -.85, 2.95, 1.0], ['fox', T.third, .95, 2.75, -1.5], ['bear', T.last + .5, -.95, 3.35, -4.3]].forEach(([n, a, x, y, z]) => { const g = D[n], p = prog(t, a, a + .3); g.visible = line && t >= a && !(end && t > T.last + 1.9 && n === 'bear'); g.position.set(x, y, z); g.scale.setScalar(Math.max(.01, outBack(p)) * (n === 'bear' ? 1.25 : 1)); });
  };
}
const N = (t, p, l) => [t, p, l, 50], W0 = [2.2, 6.2, 13.6], W1 = [0, 1.35, -.2];
export const shots = [
  { t0: 0, k: [N(0, [.1, 1.75, 5.6], [.15, 1.55, -.6]), N(T.why, [.1, 1.75, 5.2], [.15, 1.55, -.6])] },
  { t0: T.why, k: [N(T.why, W0, W1), N(T.rule, [2.1, 6.15, 13.35], W1)] },
  { t0: T.rule, k: [N(T.rule, [.5, 2.7, 7.8], [.05, 1.6, -.5]), N(T.ask, [.5, 2.7, 7.8], [.05, 1.6, -.3]), N(T.ask + .8, [.3, 2.6, 8.8], [.05, 1.9, -.2]), N(T.ans, [.3, 2.6, 8.5], [.05, 1.9, -.2])] },
  { t0: T.ans, k: [N(T.ans, W0, W1), N(T.last, [2.0, 6.1, 13.1], W1)] },
  { t0: T.last, k: [N(T.last, [-.7, 2.2, .75], [-.75, 1.75, -4.3]), N(38, [-.7, 2.1, .1], [-.8, 1.7, -4.3])] },
  { t0: 100, k: [N(100, [.2, 1.8, 6.0], [.3, 1.6, 0]), N(102, [.2, 1.8, 5.6], [.3, 1.6, 0])] },
  { t0: 110, k: [N(110, [.5, 2.7, 7.8], [.05, 1.8, -.3]), N(112, [.5, 2.7, 7.4], [.05, 1.8, -.3])] }];
export const exposure = 1.05;
export const whips = [];
export const countdown = { t0: T.cnt, n: 10, y: 1720 };
export const fade = () => 0;
const hd = (a, b, x, o = {}) => ({ t0: a, t1: b, txt: x, y: 250, size: 100, ...o });
export const texts = [
  hd(T.why + .3, T.rule - .1, '4 RUNNERS', { size: 120 }),
  hd(T.pass + 1.9, T.ask - .05, 'PASSED!', { style: 'yellow', size: 110 }),
  hd(T.ask + .3, T.ans - .05, 'WHAT PLACE IS HE IN NOW?', { y: 230, size: 96 }), hd(T.ask + .9, T.ans - .05, 'HE PASSED THE RUNNER IN 2ND PLACE', { y: 335, size: 58, style: 'yellow' }),
  hd(T.ans + .1, T.sec - .1, 'NOT 1ST', { style: 'red', size: 150 }), hd(T.sec, T.why1 - .05, '2ND PLACE!', { style: 'green', size: 150 }),
  hd(T.why1 + .2, T.owl - .05, "HE TOOK THE FOX'S PLACE", { size: 94 }), hd(T.owl + .2, T.last - .05, 'THE OWL IS STILL 1ST', { size: 100 })];
