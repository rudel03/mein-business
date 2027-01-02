import { THREE, group, box, rbox, cyl, ball, mesh, glow, decal, S, prog, lerp, clamp, outBack } from '../core.js';
import { phil, mood } from '../phil.js';
import { bear, pose } from '../animals.js';
// 5 Bären, 5 Kuchen, 5 Minuten → jeder Bär braucht 5 Minuten für seinen Kuchen → 100 Bären, 100 Kuchen: ebenfalls 5 (Falle: 100).
export const T = { rule: 3.2, eat: 3.7, why: 7.2, ask: 11.1, cnt: 13.7, ans: 23.9, five: 24.92, why1: 26.2, two: 30.1, eat2: 31.4, last: 34.5, look: 36.0 };
export function build(E) {
  const { scene } = E; scene.fog = null; const K = group(0, 0, 0, scene), M = group(0, 0, 0, scene);
  // Backstube
  box(16, .2, 14, 0xc98f62, 0, -.1, 2, K, { cast: false }); box(16, 13, .2, 0x9fd6c4, 0, 6.5, -2.9, K, { cast: false }); for (let i = -9; i <= 9; i++) box(.4, 13, .02, 0xaee0cf, i * .9, 6.5, -2.79, K, { cast: false });
  const sh = rbox(4.6, .12, .5, .04, 0x9a6238, 0, 3.55, -2.5, K); const loaf = [-1.9, -1.1, 1.1, 1.9].map((x, i) => ball(.3, i % 2 ? 0xd99a48 : 0xc97b35, x, 3.8, -2.45, K, { s: [1.15, .75, .8] }));
  const tb = group(0, 0, 1.1, K); rbox(4.7, 1.0, 1.3, .06, 0xfffaf0, 0, .5, 0, tb); rbox(4.9, .14, 1.5, .05, 0xc97b45, 0, 1.0, 0, tb); decal("PHIL'S BAKERY", 3.6, .55, 0, .5, .67, tb, { fg: '#d8322e', size: 118 });
  const wed = (par, full) => { const g = group(0, 0, 0, par); if (full) cyl(.38, .3, .05, 22, 0xe8f0f6, 0, .025, 0, g); g.userData.w = [...Array(5)].map((_, i) => { const w = group(0, 0, 0, g), a = i * Math.PI * .4, G = (r, h) => new THREE.CylinderGeometry(r, r, h, 6, 1, false, a, Math.PI * .4 + .01); mesh(G(.3, .3), 0xffe3b0, 0, .2, 0, w); mesh(G(.32, .1), 0xff7fa8, 0, .39, 0, w); if (full) ball(.06, 0xd8322e, Math.sin(a + .63) * .19, .47, Math.cos(a + .63) * .19, w); return w; }); return g; };
  const eaten = (g, n) => g.userData.w.forEach((w, i) => w.visible = i >= n);
  const cakes = [...Array(5)].map((_, i) => { const g = wed(K, true); g.position.set((i - 2) * .84, 1.08, 1.2); g.scale.setScalar(1.05); return g; });
  const kids = [...Array(5)].map(() => { const A = bear(); A.head.children.slice(-6).forEach(x => x.visible = false); A.body.children.slice(-2).forEach(x => x.visible = false); ball(.3, 0xd9a878, 0, .38, .3, A.body, { s: [1.05, 1.15, .6] }); K.add(A.g); return A; });
  // Uhr: 5 Felder = 5 Minuten
  const tm = group(0, 0, 0, scene); cyl(.86, .86, .12, 40, 0x33304a, 0, 0, 0, tm, { r: [Math.PI / 2, 0, 0] }); const seg = [...Array(5)].map((_, i) => [0xfffaf0, glow(0xffb52e, .5)].map((c, k) => { const m = mesh(new THREE.CircleGeometry(.76, 14, Math.PI / 2 - (i + 1) * Math.PI * .4 + .03, Math.PI * .4 - .06), c, 0, 0, .07 + k * .004, tm, { cast: false }); return m; })); cyl(.43, .43, .05, 30, 0x33304a, 0, 0, .09, tm, { r: [Math.PI / 2, 0, 0], cast: false }); const dg = [0, 1, 2, 3, 4, 5].map(n => { const g = group(0, .06, .13, tm); decal(String(n), .5, .5, 0, 0, 0, g, { fg: '#ffffff', size: 150 }); return g; }); decal('MIN', .4, .18, 0, -.24, .13, tm, { fg: '#ffc23d', size: 150 });
  const clock = v => { const n = Math.min(5, Math.floor(v + .001)); seg.forEach((s, i) => s[1].visible = i < n); dg.forEach((g, i) => g.visible = i === n); };
  // Wiese mit 100 Bären und 100 Kuchen
  box(60, .2, 60, 0x7cc66a, 0, -.1, -8, M, { cast: false }); const crowd = [], lite = () => { const g = group(), c = 0x8a5636, l = 0xd9a878; ball(.4, c, 0, .42, 0, g, { d: 1, s: [1, 1.1, .85] }); ball(.24, l, 0, .4, .2, g, { d: 1, cast: false }); [-1, 1].forEach(s => { ball(.12, 0x6e4229, s * .36, .42, .26, g, { d: 1 }); }); const h = group(0, 1.0, 0, g); ball(.4, c, 0, .12, 0, h, { d: 2, s: [1.06, .94, .92] }); [-1, 1].forEach(s => { ball(.14, c, s * .32, .43, 0, h, { d: 1 }); ball(.075, 0xfffaf0, s * .15, .2, .33, h, { d: 1, cast: false }); ball(.045, 0x17152a, s * .15, .2, .385, h, { d: 1, cast: false }); }); ball(.19, l, 0, .02, .3, h, { d: 1, s: [1.1, .8, .8], cast: false }); ball(.07, 0x2a1a20, 0, .1, .46, h, { d: 1, cast: false }); return g; }, L0 = lite();
  for (let j = 0; j < 10; j++) for (let i = 0; i < 10; i++) { const g = L0.clone(true), x = (i - 4.5) * 1.0, z = -j * 1.45; g.position.set(x, 0, z); M.add(g); const c = wed(M); c.position.set(x, .02, z + .62); c.scale.setScalar(.95); crowd.push({ g, h: g.children[g.children.length - 1], c, x, z, o: (i * 7 + j * 3) % 10 }); }
  const P = phil(); scene.add(P.g); const ht = group(0, .5, -.02, P.head || P.g); cyl(.3, .27, .26, 14, 0xfffaf0, 0, .13, 0, ht); [[0, 0], [.18, .06], [-.18, .06], [.06, -.16], [-.07, .16]].forEach(([x, z]) => ball(.19, 0xfffaf0, x, .34, z, ht)); rbox(.5, .56, .06, .04, 0xfffaf0, 0, .3, .32, P.body, { r: [-.06, 0, 0] });
  const L = { sun: 0xfff0d8, si: 1.9, from: [-4, 11, 12], to: [0, 1.6, 0], sky: 0xffffff, ground: 0xd9c8a0, hi: 1.7, r: 9 }, L2 = { ...L, from: [-9, 20, 10], to: [0, 0, -6], r: 16 };
  return t0 => {
    const alt = t0 >= 100, C = t0 >= 110, Bh = alt && !C, r = t0 % 100, t = C ? T.why1 + r % 10 : Bh ? T.why + 1.7 + r % 10 : t0, meadow = t >= T.why && t < T.ans || t >= T.two, one = t >= T.ans && t < T.two; E.light(meadow ? L2 : L); scene.background = new THREE.Color(meadow ? 0xbfe6f5 : 0x9fd6c4); K.visible = !meadow; M.visible = meadow;
    const hook = t < T.rule, v = t < T.why ? clamp((t - T.eat) / 2.5) * 5 : one ? clamp((t - T.why1 - .3) / 2.6) * 5 : t >= T.two ? clamp((t - T.eat2) / 2.4) * 5 : 0, n = Math.floor(v + .001); clock(one && t < T.why1 ? 5 : v); tm.visible = !hook && t < T.why || one || t >= T.two && t < T.last; if (meadow) { tm.position.set(0, .6, 2.5); tm.scale.setScalar(1.35); tm.rotation.x = -1.1; } else { tm.position.set(0, one ? 3.35 : 4.75, one ? -1.6 : -2.6); tm.scale.setScalar(1.05); tm.rotation.x = 0; }
    kids.forEach((A, i) => { const a = -.45 + i * .07, p = hook ? outBack(prog(t, a, a + .6)) : 1; A.g.visible = !one || i === 2; A.g.position.set((i - 2) * .84, lerp(-1.1, .52, p), -.05); A.g.scale.setScalar(.68); const ch = v > 0 && v < 5; pose(A, r, { ph: i * .23, lx: 0, ly: -.8, nod: ch ? .16 + .12 * Math.sin(r * 11 + i) : hook ? .1 : 0, brow: .1, tilt: .05 * Math.sin(r * 2.2 + i * 2), lax: hook ? -2.3 + .25 * Math.sin(r * 9 + i) : -1.1, rax: hook ? -2.3 - .25 * Math.sin(r * 9 + i) : -1.1, laz: hook ? .3 : -.1, raz: hook ? .3 : -.1 }); A.jaw.rotation.x = hook ? .35 : ch ? .2 + .2 * Math.sin(r * 11 + i) : .1; });
    cakes.forEach((g, i) => { g.visible = !one || i === 2; eaten(g, one && t < T.why1 ? 0 : n); });
    const staring = t >= T.look; if (meadow) crowd.forEach(q => { const ch = t >= T.eat2 && v < 5, k = S(t, T.look, T.look + .35); eaten(q.c, t >= T.two ? n : 0); q.g.position.y = staring ? 0 : .03 * Math.max(0, Math.sin(r * 4 + q.o)); q.h.rotation.x = lerp(ch ? .2 + .18 * Math.sin(r * 11 + q.o) : t >= T.last ? .35 : .05, .08, t >= T.last ? k : 0); q.h.rotation.y = t >= T.last ? lerp(.1 * Math.sin(q.o), Math.atan2(-q.x, 2.7 - q.z), k) : .15 * Math.sin(r * 1.3 + q.o); });
    let m; if (hook) { P.g.position.set(0, 1.35, -1.5); P.g.rotation.y = 0; m = { panic: 1 }; } else if (!meadow) { P.g.position.set(0, 1.35, -1.5); P.g.rotation.y = 0; m = one ? { ly: -.6, brow: -.2 } : { sad: .6, ly: -.6, brow: -.5 }; } else { P.g.position.set(0, 0, 2.7); P.g.rotation.y = 0; m = staring ? { panic: S(t, T.look + .7, T.look + 1), lx: 0, wide: 1.3, brow: -.4 } : { lx: .3 * Math.sin(r), ly: .4, brow: -.3 }; }
    P.g.visible = !one && !(t >= T.two && t < T.last); sh.visible = !one; loaf.forEach(b => b.visible = !one); P.g.scale.setScalar(1.12); mood(P, r, m);
  };
}
const N = (t, p, l) => [t, p, l, 50];
export const shots = [
  { t0: 0, k: [N(0, [0, 2.9, 9.9], [0, 2.3, 0]), N(T.rule, [0, 2.8, 9.6], [0, 2.3, 0]), N(T.rule + .7, [0, 3.2, 10], [0, 2.8, 0]), N(T.why, [0, 3.2, 9.8], [0, 2.8, 0])] },
  { t0: T.why, k: [N(T.why, [0, 4.5, 9.5], [0, .8, -1]), N(T.why + 2.1, [0, 19, 7.5], [0, 0, -5.6]), N(T.ans, [0, 18.4, 7.2], [0, 0, -5.6])] },
  { t0: T.ans, k: [N(T.ans, [0, 2.7, 6.9], [0, 2.25, 0]), N(T.two, [0, 2.6, 6.4], [0, 2.25, 0])] },
  { t0: T.two, k: [N(T.two, [0, 19, 7.5], [0, 0, -5.4]), N(T.last, [0, 18.4, 7.2], [0, 0, -5.4])] },
  { t0: T.last, k: [N(T.last, [0, 4.4, 9.4], [0, 1.95, 1]), N(40, [0, 4.2, 8.8], [0, 1.95, 1])] },
  { t0: 100, k: [N(100, [0, 19, 7.5], [0, 0, -5.6]), N(102, [0, 17.8, 7], [0, 0, -5.6])] },
  { t0: 110, k: [N(110, [0, 2.7, 6.9], [0, 2.25, 0]), N(112, [0, 2.6, 6.5], [0, 2.25, 0])] }];
export const exposure = 1.0;
export const whips = [];
export const countdown = { t0: T.cnt, n: 10, y: 1700 };
export const fade = () => 0;
const hd = (a, b, x, o = {}) => ({ t0: a, t1: b, txt: x, y: 250, size: 100, ...o });
export const texts = [
  hd(T.rule + .3, T.why - .05, '5 BEARS, 5 CAKES, 5 MINUTES', { y: 220, size: 82 }), hd(T.why + 1.0, T.ask - .05, '100 BEARS, 100 CAKES', { size: 104 }),
  hd(T.ask + .3, T.ans - .05, '5 BEARS, 5 CAKES: 5 MINUTES', { y: 200, size: 78 }), hd(T.ask + .6, T.ans - .05, '100 BEARS, 100 CAKES: ?', { style: 'yellow', y: 325, size: 92 }),
  hd(T.ans + .1, T.five - .1, 'NOT 100', { style: 'red', size: 150 }), hd(T.five, T.why1 - .05, '5 MINUTES!', { style: 'green', size: 150 }), hd(T.why1 + .2, T.two - .05, '1 BEAR, 1 CAKE: 5 MINUTES', { y: 220, size: 86 }), hd(T.two + .3, T.last - .05, 'ALL AT THE SAME TIME', { style: 'green', size: 104 })];
