import { THREE, group, box, rbox, cyl, ball, mesh, mat, glow, gold, halo, decal, rng, S, prog, lerp, clamp, outBack } from '../core.js';
import { phil, mood } from '../phil.js';
// Kühlschrank von innen: Phil steckt in Wackelpudding. Milch, Gurkenglas, Ei beschuldigen ihn. Tür zu = Licht aus → das Ei kann nichts GESEHEN haben.
const C0 = 24.4, END = 48.6, OFF0 = 35.45, ON1 = 40.95;
export function build(E) {
  const { scene } = E, r = rng(14); scene.background = new THREE.Color(0x20304f); scene.fog = null; const MB = c => new THREE.MeshLambertMaterial({ color: c, flatShading: true });
  // Gehäuse (x ±2,2 · y 0–6 · z −1,9…1,3)
  const wall = 0xdff1f7; box(4.5, 6.4, .1, 0xc4e4ef, 0, 3, -1.95, scene, { cast: false }); [-1, 1].forEach(s => { box(.14, 6.4, 3.3, wall, s * 2.25, 3, -.3, scene, { cast: false }); [1.6, 3.9].forEach(y => rbox(.06, .08, 2.8, .02, 0xb2d3e2, s * 2.16, y, -.3, scene, { cast: false })); rbox(.3, 6.8, .2, .06, 0xe8604c, s * 2.44, 3, 1.35, scene); }); box(4.5, .14, 3.3, wall, 0, 6.2, -.3, scene, { cast: false }); rbox(5.2, .3, .2, .06, 0xe8604c, 0, 6.3, 1.35, scene); rbox(5.2, .5, .2, .06, 0xe8604c, 0, -.32, 1.37, scene);
  for (let i = 0; i < 5; i++) box(4.3, .03, .04, 0xa9cfe0, 0, .8 + i * 1.1, -1.88, scene, { cast: false }); box(4.4, .1, 3.2, 0x9fd0e4, 0, -.05, -.3, scene, { cast: false }); for (let i = 0; i < 12; i++) box(.03, .02, 3.1, 0xd6f2fb, -2 + i * .364, .01, -.3, scene, { cast: false });
  const lampM = new THREE.MeshLambertMaterial({ color: 0xfff6d0, emissive: 0xfff0b0, emissiveIntensity: 1 }); rbox(1.3, .16, .6, .06, lampM, 0, 6.05, -.4, scene, { cast: false }); const lh = halo(0xfff0b0, 4, 0, 5.9, 0, scene, .5);
  // Glasboden oben mit Vorräten
  box(4.3, .08, 2.2, new THREE.MeshLambertMaterial({ color: 0xbdeaf8, transparent: true, opacity: .55 }), 0, 3.85, -.8, scene, { cast: false }); rbox(4.3, .13, .08, .03, 0xfaffff, 0, 3.85, .32, scene);
  const ch = group(-1.35, 3.9, -.5, scene), cs = new THREE.Shape(); cs.moveTo(0, 0); cs.lineTo(1.1, 0); cs.lineTo(0, .75); cs.closePath(); mesh(new THREE.ExtrudeGeometry(cs, { depth: .6, bevelEnabled: false }), 0xffc23d, -.4, 0, -.3, ch); [[-.15, .3], [.2, .16], [-.2, .1]].forEach(([x, y]) => ball(.07, 0xe09a20, x, y, .31, ch, { s: [1, 1, .3], cast: false }));
  const kt = group(.1, 3.9, -.7, scene); cyl(.2, .24, .8, 10, 0xe23a34, 0, .4, 0, kt); cyl(.05, .16, .3, 8, 0xfff6e0, 0, .95, 0, kt); rbox(.3, .3, .04, .02, 0xfff6e0, 0, .4, .23, kt, { cast: false }); [0, 1, 2, 3].forEach(i => ball(.22, [0xe8604c, 0x3aa35c, 0xffc23d, 0xe8604c][i], .85 + (i % 3) * .4, 4.1 + (i === 3 ? .34 : 0), -.5 + (i % 2) * .15 - (i === 3 ? 0 : 0), scene, { d: 1 }));
  const lt = group(-1.35, 0, -1.2, scene); for (let i = 0; i < 7; i++) ball(.45, i % 2 ? 0x5dbb4e : 0x7ad05a, Math.cos(i) * .25, .5 + (i % 3) * .14, Math.sin(i) * .2, lt, { d: 1, s: [1, .9, .8] });
  // Gesichter
  const all = [], face = (g, x, y, z, s, bc = 0x17152a) => { const f = group(x, y, z, g), A = { f, em: new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0 }) }; f.scale.setScalar(s); A.eyes = [-1, 1].map(q => { const e = group(q * .15, 0, 0, f); ball(.115, A.em, 0, 0, 0, e, { s: [1, 1.1, .4], cast: false }); e.userData.p = ball(.055, 0x17152a, 0, 0, .04, e, { s: [1, 1, .4], cast: false }); return e; }); A.brows = [-1, 1].map(q => rbox(.2, .05, .05, .015, bc, q * .15, .18, .03, f, { cast: false })); A.mouth = ball(.11, 0x5a1626, 0, -.24, 0, f, { s: [1, .3, .35], cast: false }); all.push(A); return A; };
  // Milch
  const mk = group(0, 0, 0, scene); rbox(.86, 1.35, .7, .04, 0xfaffff, 0, .68, 0, mk); box(.87, .34, .71, 0x3f8fe0, 0, .26, 0, mk, { cast: false }); const rs = new THREE.Shape(); rs.moveTo(-.35, 0); rs.lineTo(.35, 0); rs.lineTo(0, .42); rs.closePath(); mesh(new THREE.ExtrudeGeometry(rs, { depth: .84, bevelEnabled: false }), 0x3f8fe0, .42, 1.35, 0, mk, { r: [0, -Math.PI / 2, 0] }); rbox(.84, .2, .08, .02, 0xfaffff, 0, 1.82, 0, mk); decal('MILK', .6, .26, 0, .27, .362, mk, { fg: '#fffaf0', size: 140 }); const Fm = face(mk, 0, 1.02, .36, 1);
  // Gurkenglas
  const pk = group(0, 0, 0, scene); for (let i = 0; i < 5; i++) { const a = i * 1.256; const c = cyl(.12, .12, .8, 8, 0x4f9a35, Math.cos(a) * .22, .55, Math.sin(a) * .18, pk, { cast: false }); ball(.12, 0x4f9a35, Math.cos(a) * .22, .95, Math.sin(a) * .18, pk, { cast: false }); } cyl(.46, .46, 1.25, 18, new THREE.MeshLambertMaterial({ color: 0xc6ee9a, transparent: true, opacity: .5, depthWrite: false }), 0, .66, 0, pk); cyl(.42, .42, .2, 18, 0xe8a52a, 0, 1.38, 0, pk); cyl(.44, .44, .06, 18, 0xffc23d, 0, 1.32, 0, pk); const Fp = face(pk, 0, .86, .46, 1);
  const bt = group(1.25, 0, -.5, scene); rbox(1.15, .8, .9, .05, 0xffd95a, 0, .4, 0, bt); rbox(1.17, .5, .92, .04, 0xfff6e0, 0, .38, 0, bt, { cast: false }); decal('BUTTER', .8, .26, 0, .4, .47, bt, { fg: '#c98a10', size: 130 });
  // Ei mit Beinchen; hinten klebt Sahne
  const eg = group(0, 0, 0, scene), eb = group(0, 0, 0, eg); ball(.46, 0xffe2c0, 0, .66, 0, eb, { s: [1, 1.24, 1], d: 3 }); [-1, 1].forEach(s => rbox(.18, .14, .26, .05, 0xe8604c, s * .16, .07, .06, eb)); const Fe = face(eb, 0, .8, .43, .95, 0x8a5636), fro = group(0, .68, -.44, eb); [[0, 0, .24], [.17, .1, .15], [-.17, .06, .16], [.06, -.18, .14], [-.1, .2, .13], [0, -.32, .08]].forEach(([x, y, q]) => ball(q, 0xff8fc0, x, y, 0, fro, { s: [1, 1, .45], d: 1 })); ball(.09, 0xe23a34, 0, .12, -.12, fro); for (let i = 0; i < 9; i++) box(.03, .09, .03, [0xffc23d, 0x5fc0ff, 0xffffff][i % 3], Math.cos(i * 2.1) * .16, Math.sin(i * 1.7) * .16, -.1, fro, { r: [0, 0, i], cast: false });
  // Kuchenplatte
  const kp = group(0, 0, 1.0, scene); cyl(.6, .5, .07, 24, 0xfaffff, 0, .05, 0, kp); const slice = group(0, .1, 0, kp), ss = new THREE.Shape(); ss.moveTo(0, 0); ss.lineTo(.62, .24); ss.lineTo(.62, -.24); ss.closePath(); [[.0, .13, 0xf0c070], [.13, .06, 0xff8fc0], [.19, .13, 0xf0c070], [.32, .08, 0xff8fc0]].forEach(([y, h, c]) => mesh(new THREE.ExtrudeGeometry(ss, { depth: h, bevelEnabled: false }), c, -.3, y, 0, slice, { r: [-Math.PI / 2, 0, 0] })); ball(.09, 0xe23a34, .12, .47, 0, slice); for (let i = 0; i < 12; i++) box(.05, .04, .05, i % 3 ? 0xf0c070 : 0xff8fc0, -.35 + r() * .8, .1, -.4 + r() * .7, kp, { r: [r(), r(), 0], cast: false });
  // Wackelpudding um Phils Beine
  const Ph = phil(); scene.add(Ph.g); const jl = group(0, 0, -.45, scene), jm = new THREE.MeshLambertMaterial({ color: 0x35d06a, transparent: true, opacity: .72, flatShading: true }); cyl(.62, .86, .78, 10, jm, 0, .45, 0, jl); cyl(.98, .9, .07, 24, 0xfaffff, 0, .04, 0, jl);
  // Tür von außen (schlägt von rechts zu)
  const dg = group(2.45, 0, 1.55, scene); rbox(4.9, 6.9, .22, .1, 0xe8604c, -2.45, 3, 0, dg); rbox(4.4, 6.4, .05, .06, 0xf27a62, -2.45, 3, .12, dg, { cast: false }); rbox(.14, 1.7, .2, .06, 0xfff6e0, -4.4, 2.9, .24, dg); const nt = group(-2.5, 3.4, .16, dg); rbox(1.7, 1.2, .03, .01, 0xfff3a8, 0, 0, 0, nt, { r: [0, 0, -.05] }); decal('DO NOT', 1.4, .4, 0, .24, .03, nt, { fg: '#17152a', size: 130, r: [0, 0, -.05] }); decal('EAT CAKE', 1.5, .4, 0, -.2, .03, nt, { fg: '#c02a28', size: 130, r: [0, 0, -.05] }); ball(.12, 0x3a7ce0, 0, .62, .08, nt); [[-1.2, 4.9, 0xffc23d], [-3.5, 5.0, 0x5fc0a0], [-1.3, 1.5, 0x8a5cd0]].forEach(([x, y, c]) => rbox(.36, .36, .1, .08, c, x, y, .18, dg, { r: [0, 0, x] })); const mo = group(-3.4, 1.6, .16, dg); cyl(.42, .42, .06, 24, 0x17152a, 0, 0, 0, mo, { r: [Math.PI / 2, 0, 0] }); ball(.3, 0xffe9a0, 0, 0, .04, mo, { s: [1, 1, .2] }); ball(.26, 0x17152a, .14, .08, .07, mo, { s: [1, 1, .2] });
  const spot = halo(0xffe9a0, 2.6, 0, .75, 0, scene, 0);
  return t => {
    // Licht: in der Rückblende (Tür zu) aus
    const shut = S(t, 11.55, 12.15) * (1 - S(t, 13.45, 13.95)), off = t >= OFF0 && t < ON1 ? (t < OFF0 + .75 ? 0 : S(t, 36.35, 36.42)) : 0, cl2 = S(t, 35.5, 36.1) * (t < 36.45 ? 1 : 0);
    const L = { sun: 0xfff4e0, si: 2.0, from: [-2.5, 8, 10], to: [0, 1.2, 0], sky: 0xf4fcff, ground: 0x8fc0d8, hi: 1.8, r: 7 }, Dk = { ...L, sun: 0x6a8aff, si: .12, sky: 0x4a66c0, ground: 0x1a2450, hi: .42 }; E.light(off ? Dk : L); lampM.emissiveIntensity = off ? 0 : 1; lampM.color.set(off ? 0x445070 : 0xfff6d0); lh.material.opacity = off ? 0 : .45; all.forEach(A => A.em.emissiveIntensity = off ? 1 : 0); scene.background.set(off ? 0x070b1c : 0x20304f);
    dg.rotation.y = 2.2 * (1 - Math.max(shut, cl2)); dg.visible = t > 11.3 && t < 14.05 || t > 35.4 && t < 36.45;
    const mad = t < 8.0 || t > 46.6, u = t > 46.6 ? t - END : t, hop = (q, k = 9) => Math.abs(Math.sin(t * k + q));
    // Phil im Pudding
    let m = {}, arms = null, wob = Math.sin(t * 5) * .05; if (mad && t < 4.4 || t > 47.75) { m = { panic: 1, lx: Math.sin(t * 6) }; wob = Math.sin(t * 9) * .1; }
    else if (t < 8.0) { m = { lx: Math.sin(t * 4) * .9, brow: -.4 }; arms = 'shrug'; } else if (t < 11.2) m = { panic: 1, ly: -.4 }; else if (t < 14) m = { lx: .4, ly: -.2 };
    else if (t < 21.2) { m = { lx: t < 16.4 ? -1 : t < 18.6 ? .9 : .9, turn: t < 16.4 ? -.45 : .4, nod: .1, panic: S(t, 19.6, 19.9) }; arms = m.panic < .3 ? 'chin' : null; }
    else if (t < C0) { m = { lx: Math.sin(t * 4), ly: -.3 }; arms = 'chin'; }
    else if (t < 34.5) { const q = t - C0, sd = S(q, 5.4, 5.7) * (1 - S(q, 8.2, 8.4)); m = { lx: q < 3 ? Math.sin(t * 2.2) : 0, turn: q < 3 ? .35 * Math.sin(t * 2.2) : 0, panic: S(q, 3, 3.2) * (1 - S(q, 5.2, 5.5)) + S(q, 8.3, 8.6), sad: sd }; arms = q < 3 ? 'chin' : null; }
    else if (t < 35.45) { m = { lx: .8, turn: .35, brow: .35 }; arms = 'pointR'; } else if (t < ON1) { m = { lx: Math.sin(t * 5), wide: 1.3 }; arms = 'grope'; } else if (t < 43.7) { m = { lx: .8, turn: .35, ly: -.2, joy: S(t, 42.8, 43.0) * .6 }; arms = 'pointR'; }
    else if (t < 45.5) { m = { joy: 1 }; wob = Math.sin(t * 11) * .09; } else { const k = S(t, 46.0, 46.4); m = { joy: .5 * (1 - S(t, 47.0, 47.3)), ly: -.7 * (1 - k), lx: .3 }; arms = 'eat'; }
    Ph.g.position.set(0, .18 + (t > 43.7 && t < 45.5 ? hop(0) * .06 : 0), -.45); Ph.g.rotation.set(0, 0, wob); mood(Ph, t, m); jl.rotation.z = wob * .7; jl.scale.set(1 + .03 * Math.sin(t * 10), 1 + .04 * Math.sin(t * 10 + 2), 1); const f = (A, a, b, c) => A.rotation.set(a, b, c), w1 = Math.sin(t * 10), aL = Ph.armL, aR = Ph.armR;
    if (arms === 'shrug') { f(aL, -.5, 0, -1.35 - .15 * w1); f(aR, -.5, 0, 1.35 + .15 * w1); } if (arms === 'chin') { f(aL, -2.25, 0, .55 + .05 * w1); f(aR, -.8, 0, -.3); } if (arms === 'pointR') { f(aR, -1.35, 0, .75 + .06 * w1); f(aL, -.5, 0, -.5); } if (arms === 'grope') { f(aL, -1.5, 0, -.5 + .5 * Math.sin(t * 4)); f(aR, -1.5, 0, .5 + .5 * Math.cos(t * 3.6)); } const bite = S(t, 46.0, 46.4) * (1 - S(t, 47.35, 47.7)); if (arms === 'eat') { f(aL, lerp(-.9, -2.2, bite) + (t > 46.4 && t < 47.3 ? .12 * w1 : 0), 0, .35); f(aR, -.5, 0, .2); }
    // Kuchen
    kp.position.set(-.02, 0, 1.0); Ph.g.updateMatrixWorld(true); const held = t > 45.75 && t < 47.8, hp = aL.localToWorld(new THREE.Vector3(0, -.74, .12)); if (held) { const k = S(t, 45.75, 45.95) * (1 - S(t, 47.4, 47.75)); slice.position.set(lerp(0, hp.x + .02, k), lerp(.1, hp.y - .1, k), lerp(0, hp.z + .1 - 1.0, k)); slice.scale.setScalar(1); } else { slice.position.set(0, .1, 0); slice.scale.setScalar(1); } slice.rotation.y = -Math.PI / 2 + .3;
    // Zutaten: [Gruppe, Gesicht, Grundplatz, Phase]
    const T = [[mk, Fm, -1.25, .05, 0], [pk, Fp, 1.25, -.5, 1.3], [eg, Fe, 1.08, .8, 2.4]], TK = [[13.95, 16.35], [16.35, 18.6], [18.6, 21.1]];
    T.forEach(([g, F, x0, z0, ph], i) => { const [a, b] = TK[i], talk = t > a && t < b || t < 8 && Math.sin(t * 2 + ph * 2) > 0 || t > 47.0, me = t > a && t < b; let x = x0, z = z0, y = 0, ry = -x0 * .28, rz = 0, brow = .1, lx = -Math.sign(x0) * .8, ly = .5, mo2 = .3, sl = 0;
      if (t < 8 || t > 47.0) { const k = t > 47 ? S(t, 47, 47.3) : 1; x = x0 * (1 - .2 * k); y = hop(ph, 8) * .12 * k; rz = Math.sin(t * 8 + ph) * .07 * k; brow = .45 * k; mo2 = talk ? .4 + .8 * Math.abs(Math.sin(t * 13 + ph)) : .4; }
      else if (t < 11.2) { y = hop(ph, 6) * .06; brow = .4; mo2 = .6; } else if (me) { ry = -x0 * .1; lx = 0; ly = 0; brow = i === 2 ? .35 : -.1; mo2 = .3 + .8 * Math.abs(Math.sin(t * 13)); y = hop(0, 9) * .06; if (i === 0) sl = S(t, 15.0, 15.2); if (i === 1 && t > 17.4) { rz = .1 * Math.sin(t * 14); } if (i === 2 && t > 19.6) { lx = -1; rz = .1 + .05 * Math.sin(t * 12); } }
      else if (t < 34.5) { lx = Math.sin(t * 1.9 + ph) * .9; ly = 0; brow = t > C0 ? -.15 : .1; rz = Math.sin(t * 2.3 + ph) * .035; y = t > C0 ? Math.max(0, Math.sin(t * Math.PI + ph)) * .04 : 0; ry = -x0 * .12; }
      else if (t < 43.7) { if (i === 2) { brow = -.45; lx = t < ON1 ? Math.sin(t * 7) : 0; mo2 = .5; rz = Math.sin(t * 26) * .025; ry = Math.PI * S(t, 41.6, 42.3) + (t < 41 ? -.1 : 0); } else { lx = off ? Math.sin(t * 4 + ph) : 1 * (i ? 1 : 1); if (i === 1) lx = off ? Math.sin(t * 5) : -.5; ly = -.3; brow = off ? -.2 : .35; } }
      else if (t < 47) { if (i === 2) { ry = lerp(Math.PI, .3, S(t, 43.75, 44.2)); brow = -.45; ly = -.8; mo2 = .3; } else { const c = t < 45.4, g2 = S(t, 45.9, 46.1); y = c ? hop(ph, 9) * .15 : 0; mo2 = c ? .9 : .3 + .8 * g2; brow = -.2 - .2 * g2; } }
      g.position.set(x, y + (i === 1 ? .82 : 0), z); g.rotation.set(0, ry, rz); const bl = sl > .5 ? .12 : ((t * .39 + ph) % 1) < .04 && !off && t > 1 ? .1 : 1; F.eyes.forEach(e => { e.scale.y = bl; e.userData.p.position.x = lx * .045; e.userData.p.position.y = ly * .04; }); F.brows.forEach((q, k) => { q.rotation.z = (k ? 1 : -1) * brow; q.position.y = .18 + (brow < 0 ? .04 : 0); }); F.mouth.scale.set(.9, clamp(mo2, .2, 1.3), .35); });
    spot.position.set(1.1, .75, .4); spot.material.opacity = t > 34.5 && t < 35.4 ? .7 : t > ON1 && t < 43.6 ? .55 : 0;
  };
}
const IN = (t, x, y, z, a, b, c) => [t, [x, y, z], [a, b, c], 50];
export const shots = [
  { t0: 0, k: [IN(0, -.1, 1.75, 5.5, 0, 1.3, 0), IN(4.4, .15, 1.7, 5.0, 0, 1.3, 0)] },
  { t0: 4.4, k: [IN(4.4, -.5, 1.5, 3.1, 0, .35, 1), IN(5.9, 0, 1.6, 3.6, 0, .6, .6), IN(8.0, .1, 1.8, 5.4, 0, 1.2, 0)] },
  { t0: 8.0, k: [IN(8.0, -.9, .7, 4.6, 0, 1.35, 0), IN(11.2, .7, .8, 4.2, 0, 1.4, 0)] },
  { t0: 11.2, k: [IN(11.2, .4, 2.5, 7.6, 0, 2.4, 0), IN(12.5, .1, 2.8, 7.8, 0, 2.9, 0), IN(14.0, 0, 2.5, 7.0, 0, 2.3, 0)] },
  { t0: 14.0, k: [IN(14, -1.0, 1.4, 3.6, -1.15, 1.1, 0), IN(16.4, -1.2, 1.3, 2.9, -1.2, 1.1, 0)] },
  { t0: 16.4, k: [IN(16.4, 1.35, 2.2, 3.1, 1.2, 1.8, -.5), IN(18.6, 1.25, 2.1, 2.5, 1.22, 1.85, -.5)] },
  { t0: 18.6, k: [IN(18.6, .9, 1.2, 4.0, 1.0, .85, 1), IN(19.6, .9, 1.1, 3.6, .9, .85, 1), IN(21.15, .5, 1.4, 5.2, .35, 1.0, .3)] },
  { t0: 21.15, k: [IN(21.15, -.3, 2.2, 6.8, 0, 1.75, 0), IN(24.4, 0, 2.2, 7.6, 0, 1.95, 0), IN(34.5, 0, 2.15, 7.2, 0, 1.9, 0)] },
  { t0: 34.5, k: [IN(34.5, 1.2, 1.2, 3.7, 1.05, .85, 1), IN(35.45, 1.15, 1.1, 3.2, 1.08, .85, 1)] },
  { t0: 35.45, k: [IN(35.45, .3, 2.5, 7.6, 0, 2.6, 0), IN(36.42, .1, 2.5, 7.4, 0, 2.6, 0)] },
  { t0: 36.42, k: [IN(36.42, 0, 1.8, 5.8, 0, 1.4, 0), IN(37.9, .1, 1.7, 5.3, .1, 1.35, 0), IN(ON1, .6, 1.4, 4.2, .7, 1.0, .6)] },
  { t0: ON1, k: [IN(ON1, 1.0, 1.3, 4.0, 1.0, .85, 1), IN(43.7, 1.1, 1.2, 3.0, 1.1, .75, 1)] },
  { t0: 43.7, k: [IN(43.7, .2, 1.8, 5.6, 0, 1.4, 0), IN(45.5, 0, 1.6, 5.1, 0, 1.25, 0), IN(47.0, -.1, 1.6, 4.8, 0, 1.25, 0), IN(END, -.1, 1.75, 5.5, 0, 1.3, 0)] }];
export const exposure = 1.18;
export const whips = [];
export const countdown = { t0: C0, n: 10, y: 1640 };
const hd = (a, b, x, o = {}) => ({ t0: a, t1: b, txt: x, y: 250, size: 92, ...o }), rw = (a, i, x, st) => ({ t0: a, t1: 34.35, txt: x, y: 330 + i * 84, size: 60, style: st });
export const texts = [
  hd(-1, 2.1, 'STUCK IN A FRIDGE', { size: 104 }), hd(2.2, 4.35, 'THE FOOD IS FURIOUS', { style: 'red', size: 96 }), hd(4.6, 6.2, 'WHO ATE THE CAKE?'), hd(6.4, 7.95, 'THEY BLAME PHIL', { style: 'red', size: 100, y: 190 }), hd(8.15, 9.6, 'FIND THE THIEF'), hd(9.75, 11.1, 'OR PHIL IS DESSERT', { style: 'red', size: 96 }), hd(11.3, 12.4, 'LAST NIGHT', { style: 'dark' }), hd(12.5, 13.95, 'DOOR SHUT', { style: 'yellow', size: 116 }),
  hd(14.9, 16.35, '"I WAS ASLEEP"', { size: 104, y: 300 }), hd(17.3, 18.55, '"I HEARD CHEWING"', { size: 100, y: 300, style: 'bgreen' }), hd(19.5, 21.1, '"I SAW PHIL DO IT!"', { size: 98, y: 200, style: 'yellow' }),
  hd(21.3, 34.35, 'WHO IS LYING?', { size: 96, y: 225 }), rw(21.6, 0, 'MILK: "I WAS ASLEEP"', 'bblue'), rw(21.85, 1, 'PICKLES: "I HEARD CHEWING"', 'bgreen'), rw(22.1, 2, 'EGG: "I SAW PHIL DO IT"', 'yellow'), rw(22.8, 3, 'LAST NIGHT, DOOR SHUT', 'dark'),
  hd(34.55, 35.4, 'THE EGG!', { style: 'green', size: 130 }), hd(35.6, 36.4, 'DOOR SHUT...', { style: 'yellow' }), hd(36.5, 37.9, 'LIGHT OFF', { size: 120 }), hd(38.05, 39.3, 'PITCH BLACK'), hd(39.5, 40.9, '"I SAW PHIL"? NOPE.', { style: 'red', size: 92 }), hd(42.6, 43.65, 'FROSTING!', { style: 'red', size: 120 }), hd(43.85, 45.5, 'PHIL IS INNOCENT', { style: 'green', size: 100 }), hd(46.3, 48.3, 'UH... PHIL?')];
