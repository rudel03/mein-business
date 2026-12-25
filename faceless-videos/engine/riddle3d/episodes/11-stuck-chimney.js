import { THREE, group, box, rbox, cyl, ball, rock, mesh, mat, glow, gold, halo, decal, rng, S, prog, lerp, clamp, outBack } from '../core.js';
import { phil, mood, run } from '../phil.js';
import { bear, pose } from '../animals.js';
// Blockhütte des Bären: Phil steckt kopfüber im Kamin (Öffnung x ±0,8 · y 0,2–1,95, Füße im Schacht). Drei Geschenke, alle Etiketten falsch.
// Etikett → Inhalt: COOKIES → beides, COAL → Kekse, BOTH → Kohle (siehe check_logic.py).
const C0 = 28.5, SX = [-.92, 0, .92], BZ = 1.2, FY = 2.6, FZ = -.42, BW = .76, BH = .5;
const LABEL = ['COOKIES', 'COAL', 'BOTH'], INHALT = ['mix', 'cookie', 'coal'], START = [2, 0, 1], T_IN = [14.45, 11.5, 13.0]; // START = Platz vor dem Mischen, T_IN = Inhalt erscheint
function cookie(par, x, y, z, s = 1, o = {}) { const g = group(x, y, z, par); cyl(.13, .125, .05, 12, 0xe0a050, 0, 0, 0, g, { cast: false }); [[.05, .04], [-.06, .03], [0, -.07], [.08, -.04], [-.04, -.02]].forEach(([a, b]) => box(.035, .03, .035, 0x4a2618, a, .03, b, g, { r: [0, a * 20, 0], cast: false })); g.scale.setScalar(s); if (o.r) g.rotation.set(...o.r); return g; }
function coal(par, x, y, z, s = 1, seed = 1) { return rock(.12 * s, 0x3a3a4c, x, y, z, par, seed, { j: .5 }); }
export function build(E) {
  const { scene } = E, r = rng(11); scene.background = new THREE.Color(0x15203c); scene.fog = null;
  // Raum
  for (let i = 0; i < 22; i++) box(.56, .12, 9, i % 2 ? 0xb06f42 : 0xa3653b, -5.9 + i * .56, -.06, 3, scene, { cast: false });
  const wall = (x0, x1, y0, y1, z = -.32) => { for (let y = y0; y < y1 - .01; y += .42) { const h = Math.min(.4, y1 - y); rbox(x1 - x0, h, .16, .05, Math.round(y / .42) % 2 ? 0x2f7470 : 0x2a6965, (x0 + x1) / 2, y + h / 2, z, scene, { cast: false }); } };
  wall(-4, -1.15, 0, 6.2); wall(1.15, 1.5, 0, 2.12); wall(2.5, 4.2, 0, 2.12); wall(1.15, 4.2, 2.1, 6.2);
  // Kamin aus Ziegeln: zwei Pfeiler, Sturz, Schacht
  const brick = (x0, x1, y0, y1, z, d) => { box(x1 - x0, y1 - y0, d, 0x8a4438, (x0 + x1) / 2, (y0 + y1) / 2, z - d / 2 - .02, scene); let row = 0; for (let y = y0; y < y1 - .02; y += .165, row++) for (let x = x0 - (row % 2 ? .19 : 0); x < x1 - .02; x += .38) { const a = Math.max(x0, x + .012), b = Math.min(x1, x + .368), h = Math.min(.145, y1 - y - .01); if (b - a > .05) box(b - a, h, .06, [0xd0644c, 0xc4583f, 0xb94f3c, 0xd97258][Math.floor(r() * 4)], (a + b) / 2, y + h / 2 + .01, z, scene, { cast: false }); } };
  brick(-1.2, -.8, 0, 1.95, 0, .12); brick(.8, 1.2, 0, 1.95, 0, .12); brick(-1.2, 1.2, 1.95, 6.2, 0, .12);
  box(.1, 1.95, 1, 0x5a3140, -.85, .97, -.6, scene); box(.1, 1.95, 1, 0x5a3140, .85, .97, -.6, scene); box(1.8, 6, .1, 0x3a2638, 0, 3, -1.12, scene, { cast: false }); // Innenraum
  rbox(2.75, .2, 1.95, .05, 0x8f8798, 0, .1, -.22, scene); rbox(2.75, .17, .5, .05, 0x7a4526, 0, 2.08, .12, scene); // Sockel und Sims
  [-.2, .22, .02].forEach((x, i) => cyl(.09, .09, 1.0, 8, 0x54405e, x * .4, .3 + (i === 2 ? .15 : 0), -.88 + (i - 1) * .06, scene, { r: [0, 0, Math.PI / 2 + (i - 1) * .1] }));
  // Weihnachtsschmuck
  [[-.95, 0xe8604c], [-.62, 0x3aa35c], [.62, 0xffc23d], [.95, 0xe8604c]].forEach(([x, c]) => { const k = group(x, 1.98, .4, scene); rbox(.2, .32, .09, .04, c, 0, -.2, 0, k); rbox(.29, .15, .09, .05, c, .05, -.38, 0, k); rbox(.24, .1, .11, .03, 0xfff6e4, 0, -.05, 0, k); });
  const wr = group(0, 3.0, .12, scene); mesh(new THREE.TorusGeometry(.44, .14, 7, 18), 0x2f8f4e, 0, 0, 0, wr); for (let i = 0; i < 9; i++) ball(.06, i % 2 ? 0xe8604c : 0xffc23d, Math.cos(i * .7) * .44, Math.sin(i * .7) * .44, .13, wr, { d: 1 }); [-1, 1].forEach(s => rbox(.24, .17, .08, .03, 0xe23f45, s * .13, -.44, .14, wr, { r: [0, 0, s * .4] })); ball(.07, 0xe23f45, 0, -.44, .18, wr);
  const bulbs = []; const kette = (x0, x1, y, sag, n, z) => { for (let i = 0; i < n; i++) { const u = i / (n - 1), c = [0xff6a5a, 0xffd04a, 0x5fe0a0, 0x6ab8ff][i % 4], m = new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: 1 }); bulbs.push(m); ball(.055, m, lerp(x0, x1, u), y - sag * 4 * u * (1 - u), z, scene, { cast: false, d: 1, s: [1, 1.35, 1] }); } }; kette(-2.6, 0, 4.35, .35, 12, .2); kette(0, 2.6, 4.35, .35, 12, .2);
  [4.9, 5.7].forEach(y => rbox(9, .3, .4, .06, 0x7a4526, 0, y, .3 + (y - 4.9), scene));
  const tr = group(-1.95, 0, .05, scene); cyl(.12, .15, .5, 8, 0x6e4229, 0, .25, 0, tr); [[.95, 1.25, .95], [.78, 1.1, 1.65], [.58, .95, 2.3], [.38, .75, 2.85]].forEach(([a, h, y], i) => mesh(new THREE.ConeGeometry(a, h, 9), i % 2 ? 0x37a05a : 0x2f8f4e, 0, y, 0, tr, { r: [0, i, 0] })); for (let i = 0; i < 24; i++) { const v = i / 24, y = .75 + v * 2.2, a = i * 2.4, R = .86 * (1 - v * .8), c = [0xff6a5a, 0xffd04a, 0x6ab8ff, 0xf58ac0][i % 4], m = new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: .7 }); bulbs.push(m); ball(.065, m, Math.cos(a) * R, y, Math.sin(a) * R, tr, { d: 1, cast: false }); } mesh(new THREE.OctahedronGeometry(.17), gold(), 0, 3.35, 0, tr, { s: [1, 1.3, .6] }); halo(0xffd070, 1.2, 0, 3.35, .1, tr, .5);
  cyl(1.75, 1.75, .03, 32, 0xb83a48, 0, .012, 2.05, scene, { cast: false, s: [1, 1, .72] }); cyl(1.5, 1.5, .035, 32, 0xf3e2c4, 0, .014, 2.05, scene, { cast: false, s: [1, 1, .72] }); cyl(1.32, 1.32, .04, 32, 0xc9495a, 0, .016, 2.05, scene, { cast: false, s: [1, 1, .72] });
  // Tür rechts mit Schneenacht dahinter
  box(1.6, 2.6, .05, 0x9fc4ea, 2.0, 1.2, -1.6, scene, { cast: false }); box(1.8, .1, 1.4, 0xf4f8ff, 2.0, .0, -1.0, scene, { cast: false }); [-1, 1].forEach(s => rbox(.1, 2.2, .24, .03, 0xf3e2c4, 2 + s * .5, 1.08, -.27, scene)); rbox(1.12, .12, .24, .03, 0xf3e2c4, 2, 2.14, -.27, scene);
  const door = group(2.45, 0, -.27, scene); rbox(.88, 2.05, .09, .03, 0xc94f3d, -.45, 1.04, 0, door); [.6, 1.45].forEach(y => rbox(.6, .6, .04, .02, 0xdb6a55, -.45, y, .05, door)); ball(.06, gold(), -.8, 1.05, .1, door); const flakes = [...Array(16)].map(() => ball(.03, 0xffffff, 0, 0, 0, scene, { cast: false, d: 0 }));
  // Geschenke
  const cols = [[0x2fa8c8, 0xfff2d4], [0x8a5cd0, 0xffc23d], [0x3aa35c, 0xf25a5a]], B = LABEL.map((L, i) => { const g = group(0, 0, 0, scene), [c, rb] = cols[i], w = .05, A = { g };
    [-1, 1].forEach(s => { box(w, BH, BW, c, s * (BW / 2 - w / 2), BH / 2, 0, g); box(BW, BH, w, c, 0, BH / 2, s * (BW / 2 - w / 2), g); box(w * .5, BH, .13, rb, s * (BW / 2 + .008), BH / 2, 0, g, { cast: false }); }); box(BW - .04, .04, BW - .04, c, 0, .03, 0, g, { cast: false });
    const l = A.lid = group(0, BH, 0, g); rbox(BW + .08, .13, BW + .08, .02, c, 0, .065, 0, l); box(.13, .015, BW + .09, rb, 0, .135, 0, l, { cast: false }); box(BW + .09, .015, .13, rb, 0, .135, 0, l, { cast: false }); box(.13, .13, .012, rb, 0, .065, BW / 2 + .045, l, { cast: false }); [-1, 1].forEach(s => mesh(new THREE.TorusGeometry(.1, .038, 6, 12), rb, s * .1, .2, 0, l, { r: [0, .3 * s, s * .5], s: [1.15, .8, 1] })); ball(.05, rb, 0, .16, 0, l, { d: 1 });
    const T = A.tag = group(0, BH * .47, BW / 2 + .02, g); rbox(.72, .3, .03, .01, 0xfff6e0, 0, 0, 0, T, { cast: false }); decal(L, .68, .27, 0, 0, .02, T, { fg: '#17152a', size: 118 });
    const P = A.pile = group(0, 0, 0, g); for (let k = 0; k < 14; k++) { const lay = k < 9 ? 0 : 1, a = (k % 9) * 2.4, R = lay ? .1 : .06 + .2 * Math.sqrt((k + 1) / 9), x = Math.cos(a) * R, z = Math.sin(a) * R, y = lay * .13, ty = INHALT[i] === 'mix' ? (k % 2 ? 'cookie' : 'coal') : INHALT[i]; if (ty === 'cookie') cookie(P, x, y, z, 1.05, { r: [.5 + r() * .5, a, r() * .6 - .3] }); else coal(P, x, y, z, 1, k + i * 20); }
    return A; });
  const burst = [...Array(12)].map((_, i) => cookie(scene, 0, 0, 0, 1)), piece = coal(scene, 0, 0, 0, 1.25, 5), bCookie = cookie(scene, 0, 0, 0, 1.3), soot = [...Array(14)].map((_, i) => ball(.035 + .02 * r(), 0x2b2432, 0, 0, 0, scene, { cast: false, d: 0 }));
  const match = group(0, 0, 0, scene); cyl(.018, .018, .42, 6, 0xf0d2a0, 0, .21, 0, match); const fl = mesh(new THREE.OctahedronGeometry(.075), glow(0xffa030, 1), 0, .5, 0, match, { s: [1, 1.7, 1], cast: false }); mesh(new THREE.OctahedronGeometry(.04), glow(0xfff2b0, 1), 0, .47, .05, match, { cast: false }); const mh = halo(0xffa040, 1.5, 0, .5, .05, match, .7);
  const bb = bear(); scene.add(bb.g); const Ph = phil(); scene.add(Ph.g); const aL = Ph.armL, aR = Ph.armR, v = new THREE.Vector3(), dn = new THREE.Vector3(0, -1, 0);
  const aim = (arm, x, y, z, k = 1) => { arm.parent.updateWorldMatrix(true, false); v.set(x, y, z); arm.parent.worldToLocal(v).sub(arm.position); const d = v.length(); v.normalize(); const q = new THREE.Quaternion().setFromUnitVectors(dn, v); arm.quaternion.slerp(q, k); arm.scale.y = lerp(1, clamp(d / .59, .8, 1.35), k); };
  const paw = (A, s) => { A.updateWorldMatrix(true, false); return A.localToWorld(new THREE.Vector3(0, -.56, .1)); };
  return t => {
    E.light({ sun: 0xffe2b8, si: 2.35, from: [-3.2, 7, 10], to: [0, .8, 0], sky: 0xffeedd, ground: 0x9a86b8, hi: 1.6, r: 6.5 }); bulbs.forEach((m, i) => { m.emissiveIntensity = .55 + .5 * (Math.sin(t * 3 + i * 2.1) > 0 ? 1 : .1); });
    const go = t >= 52.65, hang = !go || t > 57.05;
    // Phil
    let m = {}, sway = Math.sin(t * 3.1) * .07, y = FY, tilt = 0, arms = 'flail', ry = 0; aL.scale.y = aR.scale.y = 1; const grabK = S(t, 42.9, 43.7) * (1 - S(t, 44.75, 45.15)), D = 13;
    if (hang) {
      if (t < 3.2 || t > 57) { m = { panic: 1, lx: Math.sin(t * 5) }; sway = Math.sin(t * 4.5) * .15; y += Math.sin(t * 9) * .05; if (t > 57) y = FY + 1.9 * (1 - S(t, 57.05, 57.4)); }
      else if (t < 5.8) { const k = S(t, 3.7, 4.1); m = { panic: 1 - k * .7, lx: -k, turn: -.5 * k }; }
      else if (t < 7.7) { m = { joy: .55, lx: -1, turn: -.4 }; arms = 'dangle'; }
      else if (t < 9.95) { m = { panic: 1, lx: -.8 }; sway = Math.sin(t * 8) * .12; y += .12 * S(t, 8.6, 9.1); }
      else if (t < 16) { m = { lx: Math.sin((t - 10) * 1.5) * .9, ly: .6 }; arms = 'dangle'; }
      else if (t < 21) { const o = S(t, 17.95, 18.25) * (1 - S(t, 19.2, 19.4)), p = S(t, 19.3, 19.6); m = { joy: .5 * (1 - S(t, 17.8, 18.1)), panic: p, lx: o ? .9 * Math.sin(t * 6) : 0, ly: -.4 * o, brow: -.4 * o }; arms = p > .4 ? 'flail' : o > .4 ? 'shrug' : 'dangle'; }
      else if (t < 24.4) { m = { lx: Math.sin(t * 2.4) * .8, brow: -.2 }; arms = 'reach'; }
      else if (t < C0) { m = { lx: Math.sin((t - 24.4) * 2.2), ly: .5, brow: -.25 }; arms = 'dangle'; }
      else if (t < 38.6) { const c = t < 31.8, p = S(t, 31.8, 32.1) * (1 - S(t, 34.5, 34.8)), z = S(t, 34.7, 35.1) * (1 - S(t, 37.0, 37.2)), e = S(t, 37.1, 37.3); m = { panic: Math.max(p, e), sleep: z, ly: c ? -.7 : 0, lx: c ? Math.sin(t * 4) * .4 : 0, brow: c ? -.3 : 0 }; arms = c ? 'count' : z > .4 ? 'dangle' : 'flail'; sway = z > .3 ? Math.sin(t * 1.8) * .13 : sway; }
      else if (t < 40.5) { m = { joy: .7, lx: .8 }; arms = 'dangle'; }
      else if (t < 45.4) { m = { lx: .9 * (1 - S(t, 44.2, 44.6)), ly: .3, brow: -.25, joy: .5 * S(t, 44.5, 44.8) }; arms = 'grab'; y -= .3 * grabK; tilt = -.27 * grabK; sway *= 1 - grabK; }
      else { m = { lx: t < 49.5 ? -.9 : .1, ly: .6, joy: .8 * S(t, 51.3, 51.7) }; arms = 'dangle'; }
      Ph.g.position.set(0, y, FZ); Ph.g.rotation.set(tilt, ry, Math.PI + sway);
    } else if (t < 55.75) { const k = S(t, 52.7, 53.35), p = prog(t, 52.7, 53.35), a = Math.PI * (1 - k), cx = lerp(0, -.78, k), cz = lerp(FZ, 1.35, S(t, 52.7, 53.1)), cy = lerp(1.7, .9, k * k) + Math.sin(p * Math.PI) * .25 - .1 * Math.sin(prog(t, 53.35, 53.6) * Math.PI); Ph.g.position.set(cx + .9 * Math.sin(a), cy - .9 * Math.cos(a), cz); ry = .15 * k + 2.4 * S(t, 55.4, 55.75); Ph.g.rotation.set(0, p < 1 ? 0 : ry, a); m = { joy: 1 - S(t, 54.9, 55.2) * .6, panic: 1 - k, lx: S(t, 54.9, 55.2) }; arms = null; }
    else { const [a, b, c, d] = run(t, [-.78, 0, 1.35], [0, .2, FZ], 55.75, 56.4), up = prog(t, 56.45, 57.05); Ph.g.position.set(a, b + 4.2 * up * up, c); Ph.g.rotation.set(0, lerp(d, Math.PI * 2, S(t, 56.3, 56.45)), 0); m = { joy: S(t, 56.4, 56.6) }; arms = null; }
    mood(Ph, t, m); const f = (A, a, b, c) => A.rotation.set(a, b, c), w1 = Math.sin(t * D), w2 = Math.sin(t * D + 2);
    if (arms === 'flail' && !(t > 31.8 && t < 34.6 && Math.floor(t * 1.1) % 2)) { f(aL, -2.7 + .35 * w1, 0, -.75 - .3 * w2); f(aR, -2.7 + .35 * w2, 0, .75 + .3 * w1); }
    if (arms === 'dangle') { f(aL, -2.75 + .1 * Math.sin(t * 2.6), 0, -.42); f(aR, -2.75 + .1 * Math.sin(t * 2.6 + 1), 0, .42); }
    if (arms === 'shrug') { f(aL, -.5, 0, -1.7); f(aR, -.5, 0, 1.7); }
    if (arms === 'reach') { const q = Math.sin(t * 5) * .3; f(aL, -2.3 + q, 0, -.4); f(aR, -2.3 - q, 0, .4); }
    if (arms === 'count') { f(aL, -1.45 + .25 * w1 * .6, 0, .25); f(aR, -1.45 - .25 * w1 * .6, 0, -.25); }
    if (arms === 'grab') { f(aR, -2.75, 0, .42); f(aL, -2.75, 0, -.42); Ph.g.updateMatrixWorld(true); aim(aL, .72, .68, .28, grabK); const h = S(t, 44.35, 44.7); if (h > 0) aim(aL, lerp(.72, .66, h), lerp(.68, 1.02, h), lerp(.28, .5, h), 1); }
    Ph.g.updateMatrixWorld(true); piece.visible = t > 44.0 && t < 52.65; if (piece.visible) { const p = aL.localToWorld(new THREE.Vector3(0, -.72 / aL.scale.y, .05)); piece.position.copy(p); }
    soot.forEach((s, i) => { const u = (t * .7 + i * .137) % 1, on = t < 5 || t > 56.5 || t > 52.65 && t < 53.6; s.visible = on; s.position.set(Math.sin(i * 9) * .65, lerp(1.95, .25, u * u), -.1 + Math.cos(i * 5) * .15); });
    // Bär
    let bx = 1.52, bz = .55, by = 0, br = -.45, bp = { ph: .4, lx: -.7 }; bb.g.visible = t > 3.25;
    if (t < 5.8) { const [a, , c, , mv] = run(t, [2.0, 0, -1.2], [1.52, 0, .55], 3.45, 4.5); bx = a; bz = c; by = mv ? Math.abs(Math.sin(t * 11)) * .08 : 0; const wo = S(t, 4.5, 4.8); bp = { ph: .4, wide: 1 + .35 * wo, brow: -.4 * wo, lx: -.8, turn: -.4 * wo, laz: .25 + .5 * wo, raz: .25 + .5 * wo }; }
    else if (t < 7.7) bp = { ph: .4, lx: -.2, ly: .4, nod: -.1, brow: -.2, rax: -.2, lax: -1.5 - .1 * Math.sin(t * 6), laz: -.1, tilt: Math.sin(t * 4) * .08 };
    else if (t < 9.95) bp = { ph: .4, lx: -.8, brow: .38, turn: -.3, lax: -1.7, laz: .05, nod: .08 };
    else if (t < 16) bp = { ph: .4, lx: -.6, ly: -.7, nod: .18 };
    else if (t < 21) { const g = S(t, 18.3, 18.6); bp = { ph: .4, lx: -.8, ly: -.6 * (1 - g), brow: .4 * g, turn: -.35 * g, nod: .15 * (1 - g), laz: .18 + .5 * g, raz: .18 + .5 * g }; }
    else if (t < 38.6) { const c = t > C0; bp = { ph: .4, lx: c ? -.8 + .5 * Math.sin(t * .8) : -.6, ly: -.4, nod: .06 + (c ? Math.max(0, Math.sin(t * Math.PI * 2)) * .04 : 0), lax: -.7, rax: -.7, laz: -.35, raz: -.35 }; }
    else if (t < 49.5) { bx += .4 * S(t, 40.4, 41.0) * (t < 45.4 ? 1 : 0); bp = { ph: .4, lx: -.7, ly: -.5, nod: .12, brow: -.2, turn: -.2 }; }
    else if (t < 52.65) { const j = S(t, 51.35, 51.6); bx = 1.52; by = j * Math.abs(Math.sin(t * 9)) * .14; bp = { ph: .4, lx: -.8, ly: -.6 * (1 - j), brow: .38 * (1 - S(t, 51.0, 51.3)), wide: 1 + .3 * j, lax: -2.7 * j, rax: -2.7 * j, laz: .3, raz: .3, talk: j > .5 }; }
    else { const pk = S(t, 52.6, 52.75) * (1 - S(t, 53.1, 53.4)), pt = S(t, 56.0, 56.3); bx = lerp(1.25, .62, pk); bz = .75; br = lerp(-.4, -.9, pk) * (1 - .5 * pt); bp = { ph: .4, lx: lerp(-.8, .3, pt), turn: -.2, talk: t > 53.6 && t < 55.4, lax: lerp(-.3, -1.5, Math.max(pk, S(t, 53.6, 53.8) * (1 - pt))), laz: pk ? -.1 : .0, rax: lerp(-.3, -1.4, pk), raz: .18 + 1.5 * pt, brow: -.3 * S(t, 55.5, 55.8), wide: 1 + .25 * S(t, 55.9, 56.2) }; if (pt) bp.rax = 0; }
    bb.g.position.set(bx, by, bz); bb.g.rotation.y = br; pose(bb, t, bp); bb.g.updateMatrixWorld(true); const pw = paw(bb.armL); match.visible = t > 7.75 && t < 9.95; match.position.copy(pw); match.rotation.z = .25; const fk = 1 + .18 * Math.sin(t * 31); fl.scale.set(fk, 1.7 * fk, fk); mh.material.opacity = .6 + .15 * Math.sin(t * 27); bCookie.visible = t > 6.3 && t < 7.7 || t > 53.4; bCookie.position.copy(pw); bCookie.rotation.set(Math.PI / 2, 0, .3);
    door.rotation.y = 1.9 * S(t, 3.05, 3.4) * (1 - S(t, 4.7, 5.1)) + 1.9 * S(t, 55.9, 56.3); flakes.forEach((s, i) => { const u = (t * .35 + i * .19) % 1; s.position.set(1.55 + (i * .37 % 1) * .9, 2.2 - u * 2.2, -1.2 + (i % 3) * .2); });
    // Geschenke
    B.forEach((A, i) => { const g = A.g, t0 = 10.05 + START[i] * .16, dp = prog(t, t0, t0 + .4); let x = SX[START[i]], z = BZ, yy = dp < 1 ? 3.2 * (1 - dp * dp) : Math.abs(Math.sin(prog(t, t0 + .4, t0 + .7) * Math.PI)) * .1, rot = 0; g.visible = t > t0 && t < 52.65 || t >= 52.65 && i === 1; const mx = S(t, 15.45, 16.55);
      if (mx > 0) { const e = Math.sin(mx * Math.PI), sl = lerp(START[i], i, mx), an = mx * Math.PI * 4 + (START[i] + (((i - START[i]) % 3 + 3) % 3) * mx) * 2.094 - 2.6; x = lerp(lerp(SX[0], SX[2], sl / 2), Math.cos(an) * .78, e > .35 ? 1 : e / .35); z = lerp(BZ, BZ + .35 + Math.sin(an) * .6, e > .35 ? 1 : e / .35); rot = mx * Math.PI * 4; }
      const op = S(t, T_IN[i] - .35, T_IN[i] - .05) * (1 - S(t, 15.2, 15.45)); let lid = op, pu = op * outBack(prog(t, T_IN[i] - .1, T_IN[i] + .3)), T = 1;
      if (i < 2 && t > 40.4 && t < 45.4) x -= 1.15 * S(t, 40.5, 41.0);
      if (i === 2 && t > 40.4) { const h = S(t, 40.5, 41.1); x = lerp(SX[2], .74, h); z = lerp(BZ, .34, h); yy = .2 * h + Math.sin(h * Math.PI) * .5; lid = S(t, 42.4, 42.8); pu = .25 + .55 * S(t, 44.4, 44.7); }
      if (i === 0 && t > 45.4) { lid = S(t, 48.0, 48.35); pu = outBack(prog(t, 48.15, 48.55)); } if (i === 1 && t > 49.4) { lid = S(t, 51.2, 51.4); pu = outBack(prog(t, 51.25, 51.6)); }
      const wob = i === 0 && t > 47.2 && t < 48 || i === 1 && t > 50.5 && t < 51.2 || t > 19.5 && t < 20.7 ? Math.sin(t * 30 + i) * .045 : 0; if (t >= 52.65) { x = 1.2; z = 1.45; lid = 0; pu = 1; }
      g.position.set(x, yy, z); g.rotation.set(0, rot, wob); A.lid.position.set(-.34 * lid * (i === 2 && t > 40 ? -1 : 1), BH + .22 * Math.sin(Math.min(1, lid) * Math.PI) - .0 * lid + .16 * lid, -.3 * lid); A.lid.rotation.set(-.75 * lid, 0, .35 * lid * (i === 2 && t > 40 ? -1 : 1)); A.lid.visible = t < 52.65; A.pile.visible = lid > .02 || t >= 52.65; A.pile.position.y = lerp(.12, BH - .02, clamp(pu, 0, 1.15));
      const tg = outBack(prog(t, 16.75 + i * .2, 17.05 + i * .2)); A.tag.visible = t > 16.75 + i * .2; A.tag.scale.setScalar(Math.max(.01, tg)); A.tag.rotation.z = [.05, -.04, .05][i]; });
    burst.forEach((c, i) => { const u = t - 51.3 - (i % 4) * .06, a = i * .524; c.visible = u > 0 && u < 1.2 && t < 52.65; c.position.set(SX[1] + Math.cos(a) * u * .9, .6 + 3.6 * u - 4.2 * u * u, BZ + Math.sin(a) * u * .6); c.rotation.set(t * 6 + i, i, t * 4); });
  };
}
const WIDE = (t, dz = 0) => [t, [0, 1.9, 7.9 + dz], [0, 1.28, 0], 50];
export const shots = [
  { t0: 0, k: [[0, [.25, 1.25, 2.95], [0, 1.22, -.4], 50], [3.15, [-.2, 1.35, 3.6], [0, 1.4, -.4], 50]] },
  { t0: 3.15, k: [[3.15, [.2, 1.6, 5.4], [1.35, 1.3, -.2], 50], [4.6, [.3, 1.7, 5.6], [.85, 1.35, 0], 50], [5.8, [.3, 1.7, 5.3], [.8, 1.35, 0], 50]] },
  { t0: 5.8, k: [[5.8, [.5, 1.65, 4.9], [.85, 1.35, .1], 50], [7.65, [.55, 1.65, 4.4], [.85, 1.35, .1], 50], [8.4, [.3, 1.45, 3.9], [.72, 1.35, 0], 50], [9.9, [.3, 1.4, 3.6], [.68, 1.32, 0], 50]] },
  { t0: 9.9, k: [[9.9, [0, 2.5, 7.8], [0, 1.0, .3], 50], [11.4, [-.35, 2.2, 7.1], [-.12, .95, .7], 50], [13.2, [0, 2.2, 6.9], [0, .95, .7], 50], [14.9, [.35, 2.2, 7.0], [.12, .95, .7], 50], [16.3, [0, 2.3, 7.4], [0, .9, .7], 50], [17.8, [0, 1.9, 6.5], [0, 1.0, .6], 50], [19.2, [.1, 1.8, 6.6], [.1, 1.1, .4], 50], [21.0, [0, 1.8, 6.4], [0, 1.05, .5], 50]] },
  { t0: 21.0, k: [[21.0, [-.6, 1.9, 6.7], [0, 1.05, .4], 50], [24.4, [.5, 2.0, 7.1], [0, 1.05, .4], 50], WIDE(27.6, .1), WIDE(38.6, -.25)] },
  { t0: 38.6, k: [[38.6, [.5, 1.7, 5.6], [.45, .95, .4], 50], [40.5, [.7, 1.6, 4.5], [.6, .85, .6], 50], [41.6, [.65, 1.75, 4.0], [.45, .95, .1], 50], [43.6, [.55, 1.6, 3.5], [.43, .87, .1], 50], [45.4, [.5, 1.5, 3.35], [.43, .87, .2], 50]] },
  { t0: 45.4, k: [[45.4, [0, 2.1, 6.0], [-.1, .85, .5], 50], [47.2, [-.5, 2.0, 4.6], [-.55, .75, .9], 50], [49.4, [-.6, 1.95, 4.2], [-.6, .75, .9], 50], [50.4, [.1, 2.0, 4.6], [.2, .8, .8], 50], [51.3, [.15, 2.0, 4.8], [.3, .95, .7], 50], [52.65, [.2, 1.9, 5.6], [.35, 1.1, .5], 50]] },
{ t0: 52.65, k: [[52.65, [.1, 1.8, 6.9], [.05, 1.2, 0], 50], [54.0, [.05, 1.7, 6.4], [.1, 1.12, .3], 50], [55.4, [.15, 1.7, 6.5], [.2, 1.15, 0], 50], [56.1, [.5, 1.75, 7.0], [.6, 1.2, 0], 50], [56.9, [.5, 1.7, 6.8], [.52, 1.25, -.1], 50], [57.55, [.26, 1.27, 3.1], [0, 1.23, -.4], 50], [57.8, [.25, 1.25, 2.95], [0, 1.22, -.4], 50]] }];
export const exposure = 1.32;
export const whips = [];
export const countdown = { t0: C0, n: 10, y: 1600 };
const hd = (a, b, x, o = {}) => ({ t0: a, t1: b, txt: x, y: 250, size: 92, ...o }), sub = (a, b, x, o = {}) => ({ t0: a, t1: b, txt: x, y: 366, size: 62, style: 'yellow', ...o }), un = (a, b, x, i, st) => ({ t0: a, t1: b, txt: x, at: [i === 2 && a > 41 ? .74 : SX[i], i === 2 && a > 41 ? .2 : 0, i === 2 && a > 41 ? .75 : BZ + .4], dy: 60, size: 50, style: st });
export const texts = [
  hd(-1, 3.1, 'STUCK UPSIDE DOWN'), { t0: .35, t1: 3.1, txt: 'PHIL', x: 850, y: 1240, size: 60, style: 'yellow' }, hd(3.35, 5.75, 'THE OWNER IS HOME'), hd(5.95, 7.65, 'COOKIES = RESCUE', { style: 'green' }), hd(7.85, 9.85, 'COAL = FIRE', { style: 'red', size: 104 }),
  hd(10.05, 15.4, '3 PRESENTS'), un(11.75, 15.2, 'ALL COOKIES', 0, 'yellow'), un(13.2, 15.2, 'ALL COAL', 1, 'dark'), un(14.65, 15.2, 'BOTH', 2, 'cream'), hd(16.6, 18.15, 'JUST READ THE LABELS'), hd(18.3, 19.4, 'WRITTEN BY PHIL'), hd(19.5, 21.0, 'EVERY LABEL IS WRONG', { style: 'red' }),
  hd(21.2, 24.3, 'ONE BOX, ONE GRAB'), hd(24.5, 38.55, 'WHICH BOX DOES HE OPEN?', { size: 88 }), sub(25.0, 38.55, 'HE NEEDS THE BOX OF ALL COOKIES'), { t0: 25.6, t1: 38.55, txt: 'EVERY LABEL IS WRONG', y: 466, size: 62, style: 'red' }, { t0: 26.2, t1: 38.55, txt: 'ONE GRAB, NO PEEKING', y: 566, size: 62, style: 'yellow' },
  hd(38.7, 40.4, 'THE BOX THAT SAYS BOTH', { style: 'green', size: 88 }), hd(41.1, 43.6, 'NOT BOTH = ALL ONE THING', { size: 84 }), hd(44.55, 45.3, 'COAL!', { style: 'dark', size: 110 }), hd(45.6, 47.1, 'COAL IS TAKEN'), un(48.3, 49.4, 'COOKIES + COAL', 0, 'green'), hd(47.2, 49.4, 'SO THIS IS THE MIX'), hd(49.7, 51.3, 'AND THIS ONE?'), hd(51.4, 52.6, 'ALL COOKIES!', { style: 'green', size: 116 }),
  hd(52.8, 53.75, 'PHIL IS OUT!', { style: 'green' }), hd(53.85, 55.2, 'WHICH ONE DID YOU PICK?', { size: 88 }), hd(55.4, 57.1, 'UH, PHIL?'), { t0: 56.1, t1: 57.0, txt: 'DOOR', at: [2, 2.35, -.2], size: 60, style: 'yellow' }];
