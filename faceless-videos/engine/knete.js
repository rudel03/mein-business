// Knet-Look (Vorlage: BusinessBruder_Eiswuerfel_Neu_35s, 22.12.2026): runde Figuren, große Glanzaugen, Mimik, kräftige Farben.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { THREE };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const back = (x) => { x = clamp(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
export const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
// LOOK2 (plan.look = 2): weicher Samtrand wie echte Knete, matter; ohne den Schalter bleibt der freigegebene Look unverändert
export const M = (color, o = {}) => globalThis.LOOK2 ? new THREE.MeshPhysicalMaterial({ color, roughness: 0.55, metalness: 0, sheen: .45, sheenRoughness: .5, sheenColor: new THREE.Color(color).lerp(new THREE.Color(0xffffff), .35), ...o }) : new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0, envMapIntensity: 0.55, ...o });
export const glow = (color, k = 1.6) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), toneMapped: false });
const sh = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };
export const box = (w, h, d, c, r = 0.06, o) => sh(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 5, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), c.isMaterial ? c : M(c, o)));
export const ball = (r, c, o) => sh(new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), c.isMaterial ? c : M(c, o)));
export const caps = (r, l, c, o) => sh(new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 8, 18), c.isMaterial ? c : M(c, o)));
export const cyl = (a, b, h, c, o) => sh(new THREE.Mesh(new THREE.CylinderGeometry(a, b, h, 28), c.isMaterial ? c : M(c, o)));
export const at = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
export const group = (...a) => { const g = new THREE.Group(); a.forEach(x => g.add(x)); return g; };
export function tex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); } return t;
}
export function sign(text, w, h, bg, fg, { border, glowK = 0, size = 0.62, r = 0.12 } = {}) { // Schild mit Text
  const t = tex(1024, Math.round(1024 * h / w), (g, W, H) => { g.clearRect(0, 0, W, H); g.fillStyle = bg; g.beginPath(); g.roundRect(6, 6, W - 12, H - 12, r * H); g.fill();
    if (border) { g.strokeStyle = border; g.lineWidth = H * 0.06; g.beginPath(); g.roundRect(H * .06, H * .06, W - H * .12, H - H * .12, r * H); g.stroke(); }
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = H * size; g.font = `900 ${s}px Mont`; const m = g.measureText(text).width; if (m > W * .88) { s *= W * .88 / m; g.font = `900 ${s}px Mont`; } g.fillText(text, W / 2, H * .53); });
  const mat = glowK ? new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, color: new THREE.Color(glowK, glowK, glowK) }) : new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: .5, envMapIntensity: .4 });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
}

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
function limb(r, c) { const m = sh(new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 18), c)); m.userData.link = (a, b) => { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).addScaledVector(d, .5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(UP, d.normalize()); }; return m; }

export function mouthParts(z, s = 1) {
  const g = new THREE.Group(); g.position.set(0, -0.2 * s, z);
  const half = new THREE.Shape(); half.moveTo(-.15, 0); half.quadraticCurveTo(-.155, -.2, 0, -.2); half.quadraticCurveTo(.155, -.2, .15, 0); half.quadraticCurveTo(0, .025, -.15, 0);
  const open = new THREE.Group();
  const dark = new THREE.Mesh(new THREE.ShapeGeometry(half, 16), M(0x4a0d1c, { roughness: .8 })); open.add(dark);
  const tg = new THREE.Mesh(new THREE.CircleGeometry(.075, 24), M(0xf0606a, { roughness: .5 })); tg.position.set(0, -.145, .004); tg.scale.set(1.15, .6, 1); open.add(tg);
  const te = new THREE.Mesh(new THREE.PlaneGeometry(.24, .042), M(0xffffff, { roughness: .3 })); te.position.set(0, -.016, .006); open.add(te);
  const line = sh(new THREE.Mesh(new THREE.TorusGeometry(.13, .013, 8, 24, Math.PI * .7), M(0x7a2c1e))); line.geometry.rotateZ(Math.PI * 1.15); line.geometry.translate(0, .1, 0);
  g.add(open, line); g.scale.setScalar(s);
  g.userData.set = (o, smile) => { open.visible = o > .08; line.visible = !open.visible; open.scale.set(1 - .18 * o + (smile > .5 ? .15 : 0), .25 + o * 1.05, 1); line.scale.y = smile || .05; line.position.y = smile < 0 ? -.05 : 0; };
  return g;
}
const PG = {}; const pupilGeo = (r, k) => { k = Math.round(k * 20) / 20; return PG[r + '_' + k] ||= new THREE.SphereGeometry(r * 1.015, 28, 14, 0, Math.PI * 2, 0, .66 * k); };
export function eyes(r, dx, y, z, skin, brow) {
  const out = [], g = new THREE.Group(), sk = M(skin);
  for (const s of [-1, 1]) {
    const e = new THREE.Group(); e.position.set(s * dx, y, z); e.scale.set(1, 1.08, .62);
    e.add(ball(r, 0xffffff, { roughness: .12, envMapIntensity: .8 }));
    const p = new THREE.Group(); const pu = new THREE.Mesh(new THREE.SphereGeometry(r * 1.012, 28, 14, 0, Math.PI * 2, 0, .66), M(0x0c0a10, { roughness: .08 })); pu.rotation.x = Math.PI / 2; p.add(pu);
    const h1 = new THREE.Mesh(new THREE.SphereGeometry(r * .17, 12, 10), glow(0xffffff, 1)); h1.position.set(-r * .2, r * .3, r * .97); const h2 = h1.clone(); h2.scale.setScalar(.5); h2.position.set(r * .22, -r * .22, r * .97);
    e.add(p, h1, h2);
    const lid = sh(new THREE.Mesh(new THREE.SphereGeometry(r * 1.07, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), sk)); lid.material.side = THREE.DoubleSide; e.add(lid);
    g.add(e); let b = null;
    if (brow !== undefined) { b = caps(r * .24, r * 1.35, brow); b.rotation.z = Math.PI / 2; g.add(b); }
    out.push({ s, e, p, h1, h2, lid, b });
  }
  g.userData.set = ({ look = [0, 0], lid = 0, raise = 0, angry = 0, pupil = 1, big = 1 }) => out.forEach(o => {
    o.p.rotation.set(-look[1] * .5, look[0] * .5, 0); o.p.children[0].geometry = pupilGeo(r, pupil);
    o.h1.position.set(-r * .2 + look[0] * r * .42, r * .3 + look[1] * r * .3, r * .99); o.h2.position.set(r * .22 + look[0] * r * .42, -r * .2 + look[1] * r * .3, r * .99);
    o.e.scale.set(big, 1.08 * big, .62); o.h1.visible = lid < .27; o.h2.visible = lid < .6; o.lid.rotation.x = -Math.PI / 2 + clamp(lid) * Math.PI * .98;
    if (o.b) { o.b.position.set(o.s * dx, y + r * 1.32 * big + raise * r * .5, z + r * .3); o.b.rotation.z = Math.PI / 2 - o.s * angry * .5; }
  });
  return g;
}

export function person({ skin = 0xf7cda4, shirt = 0x35c9b4, pants = 0x1d2a63, hat = 'beanie', hatC = 0xf6c52c, brow = 0xa9682c, hairC = 0x2d1b18, stache = false, bow = false, straps = false } = {}) {
  const g = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group(); g.add(body); body.add(head);
  const sk = M(skin, { roughness: .5 }), shm = M(shirt, { roughness: .5 }), pm = M(pants);
  const torso = box(.78, .82, .5, shm, .22); torso.position.y = 1.02; body.add(torso);
  const nk = cyl(.15, .17, .2, sk); nk.position.y = 1.47; body.add(nk);
  const hips = box(.76, .3, .5, pm, .13); hips.position.y = .62; g.add(hips);
  if (straps) { for (const s of [-1, 1]) { const st = box(.1, .84, .53, hatC, .045); st.position.set(s * .21, 1.02, 0); body.add(st); } const be = box(.8, .1, .53, 0xf4f6fa, .045); be.position.y = .72; body.add(be); }
  if (bow) { const f = box(.34, .6, .08, 0xffffff, .04); f.position.set(0, 1.08, .24); body.add(f); for (const s of [-1, 1]) { const b = ball(.1, 0xe5243b); b.scale.set(1.15, .85, .6); b.position.set(s * .1, 1.36, .3); body.add(b); } const k = ball(.05, 0xb3152b); k.position.set(0, 1.36, .35); body.add(k); }
  for (const s of [-1, 1]) { const l = caps(.14, .32, pm); l.position.set(s * .19, .36, 0); g.add(l); const sho = box(.27, .19, .44, 0xffffff, .09); sho.position.set(s * .2, .1, .07); g.add(sho); }
  head.position.y = 1.5;
  const sk2 = box(1.02, 1.12, .92, sk, .4); sk2.position.y = .55; head.add(sk2);
  const face = new THREE.Group(); face.position.y = .55; head.add(face);
  for (const s of [-1, 1]) { const e = ball(.13, sk); e.scale.set(.7, 1, .8); e.position.set(s * .53, -.02, 0); face.add(e); }
  const ey = eyes(.19, .225, .1, .38, skin, brow); face.add(ey);
  const nose = ball(.1, M(new THREE.Color(skin).offsetHSL(-.012, .05, -.035), { roughness: .45 })); nose.position.set(0, -.09, .5); face.add(nose);
  const mo = mouthParts(.468, 1); mo.position.y = stache ? -.27 : -.22; face.add(mo);
  for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.CircleGeometry(.09, 24), new THREE.MeshBasicMaterial({ color: 0xff7a6a, transparent: true, opacity: .28 })); c.position.set(s * .33, -.16, .452); c.rotation.y = s * .3; face.add(c); }
  if (stache) for (const s of [-1, 1]) { const a = caps(.055, .14, brow); a.position.set(s * .1, -.195, .5); a.rotation.z = Math.PI / 2 - s * .42; const b = caps(.042, .06, brow); b.position.set(s * .225, -.225, .47); b.rotation.z = Math.PI / 2 + s * .35; face.add(a, b); }
  const hm = M(hat === 'hair' || hat === 'long' ? hairC : hatC, { roughness: .55 });
  if (hat === 'beanie') { const a = box(1.12, .3, 1.02, hm, .14); a.position.y = 1.0; const b = box(1.0, .34, .92, hm, .17); b.position.y = 1.19; const c = ball(.05, hm); c.position.y = 1.38; head.add(a, b, c); }
  else { const a = box(1.16, .36, 1.06, hm, .18); a.position.set(0, 1.03, -.02); const b = box(.86, .28, .8, hm, .14); b.position.set(-.05, 1.27, -.02); b.rotation.z = .06; const c = box(.62, .2, .5, hm, .1); c.position.set(.07, 1.42, 0); c.rotation.z = -.14; const d = box(1.08, hat === 'long' ? 1.1 : .62, .5, hm, .2); d.position.set(0, hat === 'long' ? .5 : .76, -.28); head.add(a, b, c, d); }
  const shades = group(); for (const s of [-1, 1]) { const l = box(.4, .27, .06, M(0x0b0b12, { roughness: .1 }), .06); l.position.set(s * .23, .1, .55); shades.add(l); } shades.add(at(box(.9, .06, .06, 0x0b0b12, .03), 0, .2, .55)); shades.visible = false; face.add(shades);
  const drops = [0, 1, 2].map(i => { const d = ball(.04, M(0x8fdcff, { roughness: .05, emissive: 0x3aa0ff, emissiveIntensity: .4 })); d.scale.y = 1.5; d.visible = false; face.add(d); return d; });
  // Arme (Zwei-Knochen)
  const arms = [-1, 1].map(s => { const up = limb(.125, shm), lo = limb(.115, shm), j1 = ball(.155, shm), j2 = ball(.12, shm), ha = ball(.14, sk); const th = ball(.055, sk); body.add(up, lo, j1, j2, ha, th); return { s, up, lo, j1, j2, ha, th }; });
  const setArm = (a, t) => { const S = V(a.s * .42, 1.27, 0), T = V(...t), U = .4, L = .38; const d = T.clone().sub(S); let D = Math.min(d.length(), U + L - .005); d.normalize(); T.copy(S).addScaledVector(d, D);
    const x = (U * U - L * L + D * D) / (2 * D), h = Math.sqrt(Math.max(0, U * U - x * x)); const hint = V(a.s * 1, -.55, -.25); hint.addScaledVector(d, -hint.dot(d)).normalize(); const E = S.clone().addScaledVector(d, x).addScaledVector(hint, h);
    a.up.userData.link(S, E); a.lo.userData.link(E, T); a.j1.position.copy(S); a.j2.position.copy(E); a.ha.position.copy(T); a.th.position.set(T.x - a.s * .09, T.y + .1, T.z + .05); };
  const o = { g, body, head, face, arms, shades, hand: s => arms[s < 0 ? 0 : 1].ha,
    set(t, p = {}) { const { mouth = 0, smile = 1, lean = [0, 0, 0], hr = [0, 0, 0], L = [-.52, .62, .1], R = [.52, .62, .1], sweat = 0, tears = 0, cool = false } = p;
      const bl = (t * .37 + (o.seed || 0)) % 1; const blink = bl < .035 ? Math.sin(bl / .035 * Math.PI) : 0;
      ey.userData.set({ ...p, lid: Math.max(p.lid || 0, blink) }); mo.userData.set(mouth, smile);
      const br = Math.sin(t * 2.6 + (o.seed || 0) * 5) * .012; body.rotation.set(...lean); body.scale.set(1 + br * .5, 1 + br, 1 + br * .5);
      head.rotation.set(hr[0] - mouth * .06, hr[1] + Math.sin(t * 1.3 + (o.seed || 0)) * .025, hr[2] + Math.sin(t * 1.9) * .015); head.scale.set(1 - mouth * .015, 1 + mouth * .035, 1);
      setArm(arms[0], L); setArm(arms[1], R); shades.visible = cool;
      drops.forEach((d, i) => { const q = (t * (tears ? 1.5 : .7) + i / 3) % 1; d.visible = !!(sweat || tears); if (tears) d.position.set((i % 2 ? 1 : -1) * .3, -.05 - q * .5, .48); else d.position.set((i === 1 ? -1 : 1) * (.42 + i * .02), .38 - q * .55, .36); d.scale.setScalar(Math.sin(q * Math.PI)); }); } };
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); o.seed = 0; return o;
}

export function penguin() { // Pate im Anzug
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body); const bk = M(0x1b2036, { roughness: .4 }), wh = M(0xffffff, { roughness: .5 }), or = M(0xff9a1f);
  const b = ball(.62, bk); b.scale.set(1, 1.18, .9); b.position.y = .82; body.add(b);
  const be = ball(.5, wh); be.scale.set(.8, 1.18, .72); be.position.set(0, .8, .31); body.add(be);
  const suit = ball(.645, M(0x23273d)); suit.scale.set(1, .85, .9); suit.position.y = .5; body.add(suit);
  const tie = box(.17, .42, .06, 0xe5243b, .03); at(tie, 0, .72, .69, -.02); const kn = box(.14, .1, .08, 0xe5243b, .035); at(kn, 0, .95, .67); body.add(tie, kn);
  for (const s of [-1, 1]) { const bu = ball(.035, 0xf6c52c); bu.position.set(s * .2, .42, .6); body.add(bu); }
  const head = new THREE.Group(); head.position.y = 1.5; body.add(head);
  const h = ball(.56, bk); h.scale.set(1.05, .92, .95); head.add(h);
  for (const s of [-1, 1]) { const w = ball(.3, wh); w.scale.set(1, 1.1, .8); w.position.set(s * .2, -.03, .29); head.add(w); }
  const ey = eyes(.17, .2, .04, .45, 0x2b3150, 0x0d1020); head.add(ey);
  const up = new THREE.Mesh(new THREE.ConeGeometry(.15, .3, 24), or); up.rotation.x = Math.PI / 2; up.scale.set(1.15, 1, .5); up.position.set(0, -.15, .66); const lo = up.clone(); lo.scale.set(.95, .8, .35); lo.position.set(0, -.2, .62); head.add(lo, up);
  const br = cyl(.72, .74, .07, 0x2a2f49); br.position.y = .36; br.rotation.x = -.06; const cr = cyl(.42, .5, .36, 0x2a2f49); cr.position.y = .55; const bd = cyl(.505, .515, .1, 0xe5243b); bd.position.y = .43; head.add(br, cr, bd);
  const fl = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(s * .56, 1.02, .08); const f = ball(.3, bk); f.scale.set(.32, 1.15, .6); f.position.y = -.3; p.add(f); body.add(p); return p; });
  for (const s of [-1, 1]) { const f = ball(.2, or); f.scale.set(1, .4, 1.35); f.position.set(s * .24, .08, .22); g.add(f); }
  g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; });
  return { g, body, head, fl, seed: .3, set(t, p = {}) { const { mouth = 0, hr = [0, 0, 0], L = .25, R = .25, lean = [0, 0, 0] } = p; const bl = (t * .29 + .3) % 1, k = bl < .03 ? Math.sin(bl / .03 * Math.PI) : 0;
    ey.userData.set({ ...p, lid: Math.max(p.lid || 0, k) }); lo.rotation.x = Math.PI / 2 + mouth * .75; lo.position.y = -.2 - mouth * .09; up.rotation.x = Math.PI / 2 - mouth * .15;
    head.rotation.set(...hr); body.rotation.set(...lean); fl[0].rotation.z = -L; fl[1].rotation.z = R; } };
}
export function penguinCrowd(n, place) { // viele einfache Pinguine
  const parts = [[new THREE.SphereGeometry(.5, 14, 10), 0x1b2036, [0, .7, 0], [1, 1.35, .9]], [new THREE.SphereGeometry(.4, 14, 10), 0xffffff, [0, .62, .2], [.95, 1.25, .75]], [new THREE.SphereGeometry(.13, 10, 8), 0xffffff, [-.16, 1.1, .36], [1, 1.1, .6]], [new THREE.SphereGeometry(.13, 10, 8), 0xffffff, [.16, 1.1, .36], [1, 1.1, .6]],
    [new THREE.SphereGeometry(.065, 8, 6), 0x050508, [-.15, 1.09, .44], [1, 1, .5]], [new THREE.SphereGeometry(.065, 8, 6), 0x050508, [.15, 1.09, .44], [1, 1, .5]], [new THREE.ConeGeometry(.09, .22, 10).rotateX(Math.PI / 2), 0xff9a1f, [0, .97, .52], [1.2, .6, 1]], [new THREE.BoxGeometry(.09, .32, .05), 0xe5243b, [0, .62, .52], [1, 1, 1]], [new THREE.CylinderGeometry(.46, .46, .05, 16), 0x2a2f49, [0, 1.3, 0], [1, 1, 1]], [new THREE.CylinderGeometry(.27, .32, .24, 16), 0x2a2f49, [0, 1.42, 0], [1, 1, 1]]];
  const g = new THREE.Group(), A = new THREE.Matrix4(), B = new THREE.Matrix4(), q = new THREE.Quaternion();
  const ms = parts.map(([geo, c, p, s]) => { const m = new THREE.InstancedMesh(geo, M(c), n); m.frustumCulled = false; m.castShadow = false; g.add(m); return [m, new THREE.Matrix4().compose(V(...p), new THREE.Quaternion(), V(...s))]; });
  g.userData.update = t => { for (let i = 0; i < n; i++) { const [x, y, z, ry, s] = place(i, t); q.setFromEuler(new THREE.Euler(0, ry, Math.sin(t * 7 + i * 1.7) * .08)); A.compose(V(x, y + Math.abs(Math.sin(t * 7 + i * 1.7)) * .06, z), q, V(s, s, s)); for (const [m, l] of ms) m.setMatrixAt(i, B.multiplyMatrices(A, l)); } ms.forEach(([m]) => m.instanceMatrix.needsUpdate = true); };
  return g;
}

// ---- Requisiten
let _ice; export function iceMat() { if (_ice) return _ice; const t = tex(512, 512, (g, W, H) => { const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#d8f5ff'); gr.addColorStop(.5, '#8fdcf8'); gr.addColorStop(1, '#5cbcec'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 22; g.strokeRect(8, 8, W - 16, H - 16); g.lineWidth = 7; g.lineCap = 'round';
  for (const [x, y, a] of [[190, 170, .4], [330, 340, 2.2], [150, 390, 4]]) for (let k = 0; k < 3; k++) { let X = x, Y = y, b = a + k * 2.1; g.beginPath(); g.moveTo(X, Y); for (let j = 0; j < 3; j++) { X += Math.cos(b) * 45; Y += Math.sin(b) * 45; b += (j % 2 ? -.7 : .6); g.lineTo(X, Y); } g.stroke(); } });
  return _ice = new THREE.MeshStandardMaterial({ map: t, roughness: .1, transparent: true, opacity: .93, emissive: 0x2a86c0, emissiveIntensity: .28, envMapIntensity: 1 }); }
export const iceCube = (s = .5) => box(s, s, s, iceMat(), s * .13);
export function iceBag(label = 'EIS') { const g = new THREE.Group(), m = M(0xdff2fb, { roughness: .2, emissive: 0x7fc4e8, emissiveIntensity: .12 }); const b = box(.8, .86, .46, m, .2); b.position.y = .43; const t = box(.42, .3, .28, m, .12); t.position.y = .9; const k = cyl(.09, .13, .1, 0x9ed4ef); k.position.y = 1.03; const s = sign(label, .5, .34, '#1f66d1', '#ffffff'); s.position.set(0, .46, .237); g.add(b, t, k, s); for (let i = 0; i < 4; i++) { const c = iceCube(.11); at(c, .2 + (i % 2) * .09, .14 + (i >> 1) * .09, .22, i, i * 2, i); g.add(c); } return g; }
export function moneyStack(n = 5) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const b = box(.56, .1, .32, 0x45c878, .03); at(b, 0, .05 + i * .102, 0, 0, (rnd(i + n) - .5) * .1); const w = box(.13, .105, .33, 0xf3fff2, .02); w.position.copy(b.position); w.rotation.copy(b.rotation); g.add(b, w); } g.userData.n = k => g.children.forEach((c, i) => c.visible = (i >> 1) < k); return g; }
export function bill() { return new THREE.Mesh(new THREE.PlaneGeometry(.3, .16), new THREE.MeshStandardMaterial({ color: 0x3fc774, side: THREE.DoubleSide, roughness: .6 })); }
export function rain(n, geo, colors, spread, h, speed = 1) { // Konfetti / Geldregen
  const m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .6 }), n), d = new THREE.Object3D(), c = new THREE.Color(); m.frustumCulled = false;
  for (let i = 0; i < n; i++) m.setColorAt(i, c.set(colors[i % colors.length]));
  m.userData.update = t => { for (let i = 0; i < n; i++) { const y = h - ((t * speed * (.6 + rnd(i) * .7) + rnd(i + 50) * h) % h); d.position.set((rnd(i + 9) - .5) * spread[0] + Math.sin(t * 2 + i) * .15, y, (rnd(i + 21) - .5) * spread[1]); d.rotation.set(t * 3 * rnd(i) + i, t * 2 + i, i); d.updateMatrix(); m.setMatrixAt(i, d.matrix); } m.instanceMatrix.needsUpdate = true; };
  return m;
}
export function phone() { const g = group(box(.17, .34, .04, 0x14141c, .035)); const s = new THREE.Mesh(new THREE.PlaneGeometry(.14, .29), glow(0x3ef08a, 1)); s.position.z = .022; const s2 = s.clone(); s2.rotation.y = Math.PI; s2.position.z = -.022; g.add(s, s2); return g; }
export function cup(c) { const g = group(cyl(.1, .075, .24, M(c, { roughness: .15 }))); const r = new THREE.Mesh(new THREE.TorusGeometry(.105, .012, 8, 24), M(0xffffff)); r.rotation.x = Math.PI / 2; r.position.y = .13; g.add(r); return g; }
export function tag(text) { const g = new THREE.Group(); const b = box(.95, .46, .04, 0xf8dc4a, .04); const s = sign(text, .9, .42, '#f8dc4a', '#1a1408', { size: .6 }); s.position.z = .024; g.add(b, s); return g; }
