import { THREE, group, box, rbox, cyl, ball, mesh, glow, decal, S, prog, lerp, clamp, outBack, rng } from '../core.js';
import { phil, mood } from '../phil.js';
import { bear, pose } from '../animals.js';
// Esszimmer des Bären: 4 Töchter, jede hat 1 Bruder = derselbe Bruder → 5 Kinder (Falle: 8). 8 Teller: 5 vor den Kindern, 3 übrig für den Papa.
export const T = { why: 3.2, rule: 6.55, ask: 11.4, cnt: 13.9, ans: 24.1, five: 24.95, why1: 26.15, bro: 27.8, same: 29.2, last: 32.5, dad: 33.6 };
export function build(E) {
  const { scene } = E; scene.background = new THREE.Color(0xf0c98a); scene.fog = null; const W = group(0, 0, 0, scene);
  box(16, .2, 14, 0xb87a4a, 0, -.1, 2, W, { cast: false }); for (let i = -8; i <= 8; i++) box(.03, .02, 14, 0x9a6238, i * .9, .005, 2, W, { cast: false }); box(16, 12, .2, 0xf2d3a0, 0, 6, -2.6, W, { cast: false }); for (let i = -9; i <= 9; i++) box(.45, 12, .02, 0xf7deb4, i * .9, 6, -2.49, W, { cast: false }); box(16, 1.1, .08, 0xfffaf0, 0, .55, -2.45, W, { cast: false }); box(16, .1, .14, 0xe0b27a, 0, 1.12, -2.42, W, { cast: false });
  // Tür
  const DX = -.95, dr = group(DX, 0, -2.45, scene); rbox(2.5, 3.95, .2, .05, 0x8a5636, 0, 1.95, 0, dr); box(2.1, 3.65, .06, 0x5b86c9, 0, 1.83, .09, dr, { cast: false }); ball(.3, glow(0xfff6d0, 1), .5, 3.1, .1, dr, { cast: false, s: [1, 1, .1] }); const leaf = group(-1.05, 0, .14, dr); rbox(2.1, 3.65, .12, .04, 0xc97b45, 1.05, 1.83, 0, leaf); [[1.05, 2.65], [1.05, .95]].forEach(([x, y]) => rbox(1.5, 1.25, .06, .03, 0xb36a38, x, y, .06, leaf, { cast: false })); ball(.09, 0xffc23d, 1.88, 1.75, .14, leaf); rbox(2.2, .62, .1, .05, 0x5a3520, 0, 4.35, .06, dr); decal('BEAR FAMILY', 2.05, .5, 0, 4.35, .13, dr, { fg: '#fff3d2', size: 108 });
  // Zettel
  const c = document.createElement('canvas'); c.width = 900; c.height = 860; { const q = c.getContext('2d'); q.fillStyle = '#fff3d2'; q.fillRect(0, 0, 900, 860); q.strokeStyle = '#9a6238'; q.lineWidth = 22; q.strokeRect(20, 20, 860, 820); q.textAlign = 'center'; q.textBaseline = 'middle'; [['4 DAUGHTERS', 185, 158, '#d8322e'], ['EACH ONE HAS', 430, 135, '#17152a'], ['1 BROTHER', 675, 205, '#1f6fd6']].forEach(([s, y, z, f]) => { q.fillStyle = f; q.font = z + 'px BC'; q.fillText(s, 450, y); }); } const bt = new THREE.CanvasTexture(c); bt.colorSpace = THREE.SRGBColorSpace; bt.anisotropy = 8;
  const sg = group(0, 0, 0, scene); rbox(1.9, 1.82, .08, .04, 0x9a6238, 0, 0, -.05, sg); sg.add(new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.72), new THREE.MeshLambertMaterial({ map: bt })));
  // Tisch + Bank + Lampe
  const tb = group(0, 0, 1.1, scene); rbox(4.5, .16, 1.5, .06, 0xc97b45, 0, .92, 0, tb); box(4.3, .2, 1.3, 0xb36a38, 0, .76, 0, tb); [-1, 1].forEach(s => [-1, 1].forEach(z => cyl(.1, .08, .85, 8, 0x9a6238, s * 1.95, .42, z * .55, tb))); rbox(1.2, .02, 1.52, .008, 0xe8604c, 0, 1.005, 0, tb, { cast: false }); const bench = rbox(4.5, .5, .7, .06, 0x9a6238, 0, .25, -.25, scene);
  const plates = [...Array(8)].map((_, i) => { const back = i < 5, g = group(back ? (i - 2) * .86 : (i - 6) * 1.05, 1.02, back ? .78 : 1.52, scene); cyl(.33, .24, .07, 22, 0xfffaf0, 0, .03, 0, g); cyl(.25, .25, .02, 22, 0xcfe3f2, 0, .07, 0, g, { cast: false }); [0, 1, 2].forEach(k => cyl(.22 - k * .012, .22 - k * .012, .06, 16, k % 2 ? 0xe8b05f : 0xd99a48, k % 2 * .02, .11 + k * .06, 0, g)); cyl(.13, .15, .03, 12, 0xffc23d, 0, .275, 0, g, { cast: false }); return g; });
  const strip = A => { A.head.children.slice(-6).forEach(x => x.visible = false); A.body.children.slice(-2).forEach(x => x.visible = false); ball(.3, 0xd9a878, 0, .38, .3, A.body, { s: [1.05, 1.15, .6] }); scene.add(A.g); return A; };
  const kids = [0, 1, 2, 3, 4].map(i => { const A = strip(bear()); if (i === 2) { ball(.4, 0x1f6fd6, 0, .46, -.04, A.head, { s: [1.1, .72, 1.05] }); rbox(.5, .06, .34, .03, 0x1a55a8, 0, .48, .47, A.head); } else { const b = group(0, .72, .12, A.head); [-1, 1].forEach(s => mesh(new THREE.ConeGeometry(.17, .34, 6), 0xff6fa5, s * .19, 0, 0, b, { r: [0, 0, s * Math.PI / 2] })); ball(.1, 0xffa3c6, 0, 0, .04, b); cyl(.36, .5, .3, 12, 0xff8fb8, 0, .2, 0, A.body, { s: [1.08, 1, .95] }); } return A; });
  const D = strip(bear()); [-1, 1].forEach(s => mesh(new THREE.ConeGeometry(.13, .28, 6), 0xd8322e, s * .15, .82, .42, D.body, { r: [0, 0, s * Math.PI / 2] })); ball(.08, 0x9a1f1c, 0, .82, .45, D.body); cyl(.52, .52, .05, 20, 0x33304a, 0, .62, -.02, D.head); cyl(.33, .33, .46, 18, 0x33304a, 0, .86, -.02, D.head); cyl(.335, .335, .09, 18, 0xd8322e, 0, .69, -.02, D.head);
  const sil = 0xd8dee8, cut = [group(0, -.52, .05, D.armR), group(0, -.52, .05, D.armL)]; { const [f, k] = cut; cyl(.03, .03, .7, 7, sil, 0, -.32, 0, f); rbox(.26, .07, .05, .02, sil, 0, -.66, 0, f); [-.1, 0, .1].forEach(x => rbox(.045, .26, .045, .015, sil, x, -.8, 0, f)); cyl(.035, .035, .35, 7, 0x5a3f56, 0, -.12, 0, k); rbox(.13, .6, .035, .015, sil, 0, -.58, 0, k); }
  const P = phil(); scene.add(P.g); P.g.scale.setScalar(1.12); rbox(.5, .56, .06, .04, 0xfffaf0, 0, .3, .32, P.body, { r: [-.06, 0, 0] }); const pot = group(0, 0, 0, scene); cyl(.42, .38, .5, 18, 0x5b6b86, 0, .25, 0, pot); cyl(.45, .45, .06, 18, 0x7d8dab, 0, .5, 0, pot); [-1, 1].forEach(s => rbox(.16, .08, .16, .03, 0x33304a, s * .48, .38, 0, pot)); cyl(.37, .37, .03, 18, 0xe8b05f, 0, .52, 0, pot, { cast: false }); const st = [...Array(5)].map(() => ball(.16, new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: .5 }), 0, 0, 0, scene, { cast: false, d: 1 }));
  const num = [0, 1, 2, 3, 4].map(i => { const g = group(0, 0, 0, scene), n = [1, 2, 5, 3, 4][i]; cyl(.25, .25, .06, 24, 0xfffaf0, 0, 0, 0, g, { r: [Math.PI / 2, 0, 0], cast: false }); cyl(.215, .215, .075, 24, i === 2 ? 0x1f6fd6 : 0xe0457f, 0, 0, 0, g, { r: [Math.PI / 2, 0, 0], cast: false }); decal(String(n), .38, .4, 0, 0, .045, g, { fg: '#ffffff', size: 145 }); return g; });
  const L = { sun: 0xfff0d8, si: 1.9, from: [-4, 11, 12], to: [0, 1.6, 0], sky: 0xffffff, ground: 0xd9b48c, hi: 1.7, r: 9 };
  return t0 => {
    const alt = t0 >= 100, C = t0 >= 110, Bh = alt && !C, r = t0 % 100, t = C ? T.why1 + r % 10 : Bh ? T.rule + r % 10 : t0; E.light(L);
    const hook = t < T.why, cook = t >= T.why && t < T.rule, rule = t >= T.rule && t < T.ask, cnt = t >= T.ask && t < T.ans, sol = t >= T.ans, end = t >= T.last && !alt;
    tb.visible = bench.visible = !hook && !rule; leaf.rotation.y = hook ? -lerp(.95, 1.9, S(t, 0, .6)) : 0;
    // Zettel: in der Hand des Bären, danach an der Wand
    sg.visible = rule || cnt || cook && false; if (rule) { sg.position.set(-.2, 1.5, 1.75); sg.scale.setScalar(1); } else { sg.position.set(1.25, 2.75, -2.3); sg.scale.setScalar(1.12); } sg.rotation.z = rule ? .02 * Math.sin(r * 2) : 0;
    // Bärenpapa
    D.g.visible = hook || rule || end; cut.forEach(g => g.visible = end); if (hook) { D.g.scale.setScalar(1.5); D.g.position.set(DX, 0, lerp(-2.0, -1.0, S(t, .1, 1.3))); D.g.rotation.y = .2; pose(D, r, { ph: .3, lx: .5, ly: -.7, nod: .16, turn: .2, brow: .1, lax: -.2, rax: -1.35 + .12 * Math.sin(r * 4), raz: .1 }); } else if (rule) { D.g.scale.setScalar(1.3); D.g.position.set(-.2, .72, .7); D.g.rotation.y = 0; pose(D, r, { ph: .3, lx: 0, ly: -.2, brow: .12, tilt: .04 * Math.sin(r * 2), lax: -1.15, rax: -1.15, laz: .42, raz: .42 }); } else if (end) { D.g.scale.setScalar(1.55); D.g.position.set(-.1, lerp(-3.2, .25, S(t, T.dad - .55, T.dad)), -1.55); D.g.rotation.y = 0; pose(D, r, { ph: .3, ly: -.8, nod: .14, brow: .1, lax: -2.4 + .12 * Math.sin(r * 8), rax: -2.4 - .12 * Math.sin(r * 8), laz: .5, raz: .5 }); D.jaw.rotation.x = .35; }
    // Kinder
    kids.forEach((A, i) => { const a = T.five - .1 + i * .07, p = alt ? 1 : prog(t, a, a + .35); A.g.visible = sol && p > 0; const back = 2 - i, hop = i === 2 && t >= T.same && !end && !alt ? Math.abs(Math.sin((t - T.same) * 5)) * .07 : 0; A.g.position.set((i - 2) * .86, lerp(-.8, .5, outBack(p)) + hop, -.22); A.g.scale.setScalar(.66); const look = t >= T.same && !end && i !== 2 && !alt; pose(A, r, { ph: i * .23, lx: look ? Math.sign(back) * .9 : 0, turn: look ? Math.sign(back) * .75 * S(t, T.same, T.same + .4) : .06 * Math.sin(r * 1.7 + i), ly: end ? .7 : -.1, nod: end ? -.2 : 0, brow: .1, tilt: .05 * Math.sin(r * 2.2 + i * 2), lax: C ? -1.6 + .5 * Math.sin(r * 11 + i) : -.9, rax: C ? -1.6 - .5 * Math.sin(r * 11 + i) : -.9, laz: .1, raz: .1 });
      const o = [0, 1, 0, 2, 3][i], s = i === 2 ? T.bro : T.why1 + .3 + o * .28, q = prog(t, s, s + .3), g = num[i]; g.visible = sol && !alt && t >= s && !end; g.position.set((i - 2) * .86, 2.1, .28); g.scale.setScalar(Math.max(.01, outBack(q))); });
    // Teller: 5 hinten, 3 vorn
    plates.forEach((g, i) => { const a = T.ans + .02 + i * .04; g.visible = sol; g.scale.setScalar(alt ? 1 : Math.max(.01, outBack(prog(t, a, a + .25)))); g.position.y = 1.02 + (end && i > 4 ? Math.abs(Math.sin((t - T.last) * 5 - i * .5)) * .1 : 0); });
    // Phil mit Topf
    pot.visible = cook || cnt; st.forEach((s, i) => { const k = (r * .45 + i / 5) % 1; s.visible = pot.visible; s.position.set(pot.position.x + Math.sin(i * 2 + k * 4) * .18, 1.65 + k * 1.1, pot.position.z); s.scale.setScalar(.5 + k); s.material.opacity = .5 * (1 - k); }); pot.position.set(cook ? 0 : -.2, 1.0, 1.0);
    let x = 1.0, z = .4, ry = -.75, m = {}; if (hook) { x = .82; z = .5; ry = -.35; m = { lx: -.8, ly: .7, turn: -.35, brow: -.5, wide: 1.2, nod: -.12 }; } else if (cook) { x = 0; z = -.1; ry = 0; m = { lx: 0, ly: -.6, nod: .15, brow: -.3 }; } else if (cnt) { const q = t - T.cnt; x = -.2; z = -.1; ry = 0; m = q < 5 ? { lx: .8, ly: .6, turn: .3, brow: -.2 } : { lx: -.3, ly: .7, nod: -.06, brow: -.35 }; }
    P.g.visible = hook || cook || cnt; P.g.position.set(x, 0, z); P.g.rotation.y = ry; mood(P, r, m); if (cook) { P.armR.rotation.set(-1.25 + .1 * Math.sin(r * 5), 0, -.5 + .15 * Math.cos(r * 5)); P.armL.rotation.set(-1.0, 0, -.35); } if (cnt) P.armR.rotation.set(-2.2, 0, -.55);
  };
}
const N = (t, p, l) => [t, p, l, 50];
export const shots = [
  { t0: 0, k: [N(0, [0, 1.9, 6.7], [-.05, 1.85, -1]), N(T.why, [0, 1.8, 6.4], [-.05, 1.8, -1])] },
  { t0: T.why, k: [N(T.why, [0, 2.6, 7.0], [0, 1.55, 0]), N(T.rule, [0, 2.5, 6.5], [0, 1.55, 0])] },
  { t0: T.rule, k: [N(T.rule, [-.2, 1.9, 6.7], [-.2, 2.15, 1]), N(T.ask, [-.2, 1.85, 6.4], [-.2, 2.1, 1])] },
  { t0: T.ask, k: [N(T.ask, [.1, 2.9, 9.6], [.1, 2.35, 0]), N(T.ans, [.1, 2.9, 9.1], [.1, 2.35, 0])] },
  { t0: T.ans, k: [N(T.ans, [0, 3.1, 9.0], [0, 1.85, 0]), N(T.why1, [0, 3.1, 8.7], [0, 1.85, 0]), N(T.last, [0, 3.0, 8.2], [0, 1.8, 0]), N(T.last + .9, [0, 3.2, 9.0], [0, 2.1, 0]), N(37, [0, 3.2, 8.7], [0, 2.1, 0])] },
  { t0: 100, k: [N(100, [-.2, 1.9, 6.7], [-.2, 1.95, 1]), N(102, [-.2, 1.85, 6.2], [-.2, 1.9, 1])] },
  { t0: 110, k: [N(110, [0, 3.0, 8.7], [0, 1.85, 0]), N(112, [0, 3.0, 8.3], [0, 1.85, 0])] }];
export const exposure = 1.0;
export const whips = [];
export const countdown = { t0: T.cnt, n: 10, y: 1640 };
export const fade = () => 0;
const hd = (a, b, x, o = {}) => ({ t0: a, t1: b, txt: x, y: 250, size: 100, ...o });
export const texts = [
  hd(T.ask + .3, T.ans - .05, 'HOW MANY KIDS?', { y: 230, size: 124 }),
  hd(T.ans + .1, T.five - .1, 'NOT 8', { style: 'red', size: 150 }), hd(T.five, T.why1 - .05, '5 KIDS!', { style: 'green', size: 160 }),
  hd(T.why1 + .2, T.bro - .1, '4 DAUGHTERS', { size: 120 }), hd(T.bro, T.same - .05, '+ 1 BROTHER', { size: 120 }), hd(T.same + .2, T.last - .05, 'ALL SHARE 1 BROTHER', { style: 'green', size: 104 }), hd(T.last + .3, T.dad + .2, '3 EXTRA PLATES', { size: 110 })];
