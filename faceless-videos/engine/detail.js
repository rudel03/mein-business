// Detail-Baukasten (seit 15.12.2026, Inhaber: „Umgebung zu schlicht … detaillierter, sauberer animiert, jedes Video unique“)
// Prozedurale Texturen (Putz, Ziegel, Pflaster, Holz, Dachziegel, Schnee) + Instanzen (viele Fenster/Ziegel = wenige Zeichenaufrufe)
// + fertige Kulissen je Video: Altbau-Straße an Silvester (017), Weihnachtsmarkt (018), verschneite Vorstadt (019), Dächerlandschaft (020)
// + Innenraum mit Details. Konvention wie überall: Darsteller um den Ursprung, Kamera bei +z, Kulisse dahinter (z < −2) bzw. seitlich (|x| > 3).
import * as THREE from 'three';
import * as W from './world.js';

let seedR = 7; const rnd = () => (seedR = (seedR * 9301 + 49297) % 233280) / 233280; const reseed = (s) => { seedR = s; };
const pick = (a) => a[Math.floor(rnd() * a.length) % a.length];

// ---------- prozedurale Texturen ----------
const texCache = new Map();
function canvasTex(key, w, h, draw, rep = [1, 1]) {
  const k = key + rep.join('x');
  if (texCache.has(k)) return texCache.get(k);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d'); draw(c, w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 4;
  texCache.set(k, t); return t;
}
function noise(c, w, h, n, a, light = true) { for (let i = 0; i < n; i++) { const v = light ? 255 : 0; c.fillStyle = `rgba(${v},${v},${v},${rnd() * a})`; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); } }
export const TX = {
  plaster: (rep) => canvasTex('plaster', 256, 256, (c, w, h) => { reseed(3); c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); noise(c, w, h, 3000, 0.08, false); noise(c, w, h, 1500, 0.15); }, rep),
  brick: (rep) => canvasTex('brick', 256, 256, (c, w, h) => { reseed(5); c.fillStyle = '#d9d2c5'; c.fillRect(0, 0, w, h); const bh = 16, bw = 48;
    for (let y = 0; y < h; y += bh) for (let x = -((y / bh) % 2) * bw / 2; x < w; x += bw) { const v = 150 + rnd() * 60; c.fillStyle = `rgb(${v},${v * 0.45},${v * 0.33})`; c.fillRect(x + 2, y + 2, bw - 4, bh - 4); } noise(c, w, h, 1500, 0.12, false); }, rep),
  cobble: (rep) => canvasTex('cobble', 256, 256, (c, w, h) => { reseed(8); c.fillStyle = '#3a3c40'; c.fillRect(0, 0, w, h); const s = 21;
    for (let y = 0; y < h; y += s) for (let x = ((y / s) % 2) * s / 2 - s; x < w; x += s) { const v = 95 + rnd() * 50; c.fillStyle = `rgb(${v},${v},${v + 6})`; c.beginPath(); c.roundRect(x + 2, y + 2, s - 4, s - 4, 5); c.fill(); } }, rep),
  asphalt: (rep) => canvasTex('asphalt', 256, 256, (c, w, h) => { reseed(9); c.fillStyle = '#4a4e55'; c.fillRect(0, 0, w, h); noise(c, w, h, 6000, 0.12); noise(c, w, h, 6000, 0.15, false); }, rep),
  wood: (rep) => canvasTex('wood', 256, 256, (c, w, h) => { reseed(11); const pw = 32; for (let x = 0; x < w; x += pw) { const v = 120 + rnd() * 50; c.fillStyle = `rgb(${v},${v * 0.66},${v * 0.4})`; c.fillRect(x, 0, pw, h);
      for (let i = 0; i < 14; i++) { c.strokeStyle = `rgba(60,30,10,${0.1 + rnd() * 0.15})`; c.beginPath(); const xx = x + rnd() * pw; c.moveTo(xx, 0); c.bezierCurveTo(xx + 4, h / 3, xx - 4, h * 2 / 3, xx, h); c.stroke(); }
      c.fillStyle = 'rgba(30,15,5,0.7)'; c.fillRect(x, 0, 2, h); } }, rep),
  tiles: (rep) => canvasTex('tiles', 256, 256, (c, w, h) => { reseed(13); c.fillStyle = '#5a1e14'; c.fillRect(0, 0, w, h); const tw = 32, th = 22;
    for (let y = 0; y < h; y += th) for (let x = ((y / th) % 2) * tw / 2 - tw; x < w; x += tw) { const v = 150 + rnd() * 40; c.fillStyle = `rgb(${v},${v * 0.38},${v * 0.26})`; c.beginPath(); c.roundRect(x + 1, y, tw - 2, th - 3, [0, 0, 10, 10]); c.fill();
      c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(x + 1, y + th - 6, tw - 2, 3); } }, rep),
  slate: (rep) => canvasTex('slate', 256, 256, (c, w, h) => { reseed(15); c.fillStyle = '#23262c'; c.fillRect(0, 0, w, h); const tw = 28, th = 18;
    for (let y = 0; y < h; y += th) for (let x = ((y / th) % 2) * tw / 2 - tw; x < w; x += tw) { const v = 60 + rnd() * 25; c.fillStyle = `rgb(${v},${v + 3},${v + 10})`; c.fillRect(x + 1, y + 1, tw - 2, th - 2); } }, rep),
  snow: (rep) => canvasTex('snow', 256, 256, (c, w, h) => { reseed(17); c.fillStyle = '#eef3fa'; c.fillRect(0, 0, w, h); noise(c, w, h, 2500, 0.05, false); noise(c, w, h, 400, 0.9); }, rep),
  wallpaper: (rep) => canvasTex('wallpaper', 128, 128, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,0.06)'; for (let x = 0; x < w; x += 16) c.fillRect(x, 0, 6, h); c.fillStyle = 'rgba(0,0,0,0.05)'; for (let y = 8; y < h; y += 32) for (let x = 8; x < w; x += 32) { c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); } }, rep),
  parquet: (rep) => canvasTex('parquet', 256, 256, (c, w, h) => { reseed(21); for (let y = 0; y < h; y += 16) for (let x = ((y / 16) % 3) * 20 - 64; x < w; x += 64) { const v = 140 + rnd() * 50; c.fillStyle = `rgb(${v},${v * 0.7},${v * 0.45})`; c.fillRect(x, y, 63, 15); } }, rep),
};
export function mat(color, map, opts = {}) { return new THREE.MeshStandardMaterial({ color, map: map || null, roughness: opts.rough ?? 0.9, metalness: opts.metal ?? 0, emissive: opts.emissive ?? 0x000000, emissiveIntensity: opts.ei ?? 1, flatShading: opts.flat ?? false, transparent: !!opts.transparent, opacity: opts.opacity ?? 1 }); }
export function tbox(w, h, d, color, map, opts) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, map, opts)); m.castShadow = true; m.receiveShadow = true; return m; }
const at = (o, x, y, z) => (o.position.set(x, y, z), o);

// ---------- Instanz-Sammler: viele gleiche Teile = 1 Zeichenaufruf ----------
const UNIT = { box: new THREE.BoxGeometry(1, 1, 1), ball: new THREE.SphereGeometry(0.5, 10, 7), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 10), cone: new THREE.ConeGeometry(0.5, 1, 8) };
export class Batch {
  constructor() { this.groups = new Map(); this.d = new THREE.Object3D(); }
  add(kind, color, x, y, z, sx, sy, sz, ry = 0, opts = {}) {
    const key = kind + '|' + color + '|' + JSON.stringify(opts);
    if (!this.groups.has(key)) this.groups.set(key, { kind, color, opts, mats: [] });
    const d = this.d; d.position.set(x, y, z); d.rotation.set(opts.rx || 0, ry, opts.rz || 0); d.scale.set(sx, sy, sz); d.updateMatrix();
    this.groups.get(key).mats.push(d.matrix.clone()); }
  flush(parent) {
    for (const g of this.groups.values()) { const o = g.opts; const m = o.basic ? new THREE.MeshBasicMaterial({ color: g.color, transparent: !!o.transparent, opacity: o.opacity ?? 1 })
      : new THREE.MeshStandardMaterial({ color: g.color, roughness: o.rough ?? 0.85, metalness: o.metal ?? 0, emissive: o.emissive ?? 0, emissiveIntensity: o.ei ?? 1, flatShading: true });
      const im = new THREE.InstancedMesh(UNIT[g.kind], m, g.mats.length); g.mats.forEach((mm, i) => im.setMatrixAt(i, mm)); im.castShadow = !o.noShadow; im.receiveShadow = true; im.instanceMatrix.needsUpdate = true; parent.add(im); }
    this.groups.clear(); }
}

// ---------- Lichter (billig: leuchtende Kugel + Halo + Lichtfleck am Boden) ----------
const glowTex = () => canvasTex('glow', 128, 128, (c, w, h) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
export function halo(color = 0xffd27a, size = 1.2, opacity = 0.8) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.set(size, size, 1); return s; }
export function lightPool(color = 0xffc870, r = 2.5, opacity = 0.35) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 24), new THREE.MeshBasicMaterial({ map: glowTex(), color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending })); m.rotation.x = -Math.PI / 2; m.position.y = 0.03; return m; }
export function streetLamp({ h = 4.2, color = 0xffd9a0, pool = true, style = 'alt' } = {}) {
  const g = new THREE.Group(); const dark = 0x1f2328;
  g.add(at(W.cyl(0.09, 0.13, h, dark, 8), 0, h / 2, 0)); g.add(at(W.cyl(0.18, 0.22, 0.35, dark, 8), 0, 0.17, 0));
  if (style === 'alt') { g.add(at(W.cyl(0.05, 0.28, 0.3, dark, 6), 0, h + 0.15, 0)); g.add(at(W.cyl(0.26, 0.16, 0.5, 0xfff3d0, 6, { emissive: color, emissiveIntensity: 1.6 }), 0, h - 0.2, 0)); g.add(at(W.cyl(0.02, 0.3, 0.22, dark, 6), 0, h + 0.4, 0)); }
  else { g.add(at(W.box(0.9, 0.08, 0.12, dark), 0.4, h, 0)); g.add(at(W.box(0.5, 0.06, 0.2, 0xfff3d0, { emissive: color, emissiveIntensity: 1.6 }), 0.7, h - 0.06, 0)); }
  const hl = halo(color, 1.6, 0.7); hl.position.set(style === 'alt' ? 0 : 0.7, h - 0.2, 0); g.add(hl);
  if (pool) { const p = lightPool(color, 2.4, 0.3); p.position.x = style === 'alt' ? 0 : 0.7; g.add(p); }
  return g; }

// ---------- Rauch/Dampf (generisch, animiert über Ticker) ----------
export function puffs(scene, at3, { n = 8, color = 0xd8d8d8, size = 0.25, rise = 2.2, speed = 0.35, drift = [0.6, 0, 0], opacity = 0.55 } = {}) {
  const ps = []; for (let i = 0; i < n; i++) { const b = new THREE.Mesh(UNIT.ball, new THREE.MeshLambertMaterial({ color, transparent: true, opacity, depthWrite: false })); scene.add(b); ps.push(b); }
  scene.userData.tickers.push((t) => ps.forEach((b, i) => { const k = (t * speed + i / n) % 1; b.position.set(at3[0] + drift[0] * k + Math.sin(t * 1.3 + i) * 0.08, at3[1] + k * rise, at3[2] + drift[2] * k); b.scale.setScalar(size * (0.6 + k * 2.4)); b.material.opacity = opacity * Math.sin(Math.PI * Math.min(1, k * 1.2)); }));
  return ps; }

// ---------- Feuerwerk mit Leuchtspur + Funkenregen (017) ----------
export function fireworks(scene, { n = 4, area = [-10, 10], y = [9, 14], z = [-18, -12], cols = [0xff3b3b, 0xffd400, 0x2ecc71, 0x3b82f6, 0xff66cc, 0xffffff] } = {}) {
  const shells = [];
  for (let k = 0; k < n; k++) { const g = new THREE.Group(); const c = cols[k % cols.length]; const sp = [];
    for (let i = 0; i < 48; i++) { const b = new THREE.Mesh(UNIT.ball, new THREE.MeshBasicMaterial({ color: c, transparent: true })); b.scale.setScalar(0.14); const a = i * 2.399, e = Math.acos(1 - 2 * (i + 0.5) / 48); b.userData.dir = new THREE.Vector3(Math.sin(e) * Math.cos(a), Math.cos(e), Math.sin(e) * Math.sin(a)); g.add(b); sp.push(b); }
    const trail = new THREE.Mesh(UNIT.ball, new THREE.MeshBasicMaterial({ color: 0xfff1c4 })); trail.scale.setScalar(0.12); scene.add(trail); const h = halo(c, 7, 0); g.add(h);
    const base = new THREE.Vector3(area[0] + (area[1] - area[0]) * ((k * 0.37 + 0.13) % 1), y[0] + (y[1] - y[0]) * ((k * 0.61) % 1), z[0] + (z[1] - z[0]) * ((k * 0.29) % 1));
    g.position.copy(base); scene.add(g); shells.push({ g, sp, trail, h, base, off: k / n }); }
  scene.userData.tickers.push((t) => shells.forEach((s) => { const k = (t * 0.32 + s.off) % 1;
    if (k < 0.3) { const q = k / 0.3; s.trail.visible = true; s.trail.position.set(s.base.x, s.base.y * (0.15 + 0.85 * (1 - (1 - q) ** 2)), s.base.z); s.g.visible = false; }
    else { const q = (k - 0.3) / 0.7; s.trail.visible = false; s.g.visible = true; const r = 4.2 * (1 - (1 - q) ** 3); s.sp.forEach((b) => { b.position.copy(b.userData.dir).multiplyScalar(r); b.position.y -= q * q * 2.2; b.material.opacity = 1 - q; b.scale.setScalar(0.16 * (1 - q * 0.6)); }); s.h.material.opacity = Math.max(0, 0.6 - q * 1.2); } }));
  return shells; }

// ---------- Fassaden (Altbau / Vorstadt) ----------
// Fenster mit Rahmen, Sprosse, Fensterbank, Licht oder dunkel, manchmal Vorhang/Pflanze
function windowAt(b, x, y, z, w, h, { lit = 0.5, frame = 0xf4f1ea, warm = 0xffc870, ry = 0, sill = true, deep = 0.12 } = {}) {
  const on = rnd() < lit; const glass = on ? warm : 0x1c2433; const c = Math.cos(ry), s = Math.sin(ry);
  const P = (dx, dz) => [x + dx * c + dz * s, z - dx * s + dz * c];
  let [px, pz] = P(0, -deep * 0.5); b.add('box', glass, px, y, pz, w, h, 0.04, ry, on ? { emissive: warm, ei: 0.9 + rnd() * 0.5 } : { rough: 0.2, metal: 0.3 });
  [px, pz] = P(0, 0.02); for (const [dx, dy, sw, sh] of [[-w / 2, 0, 0.08, h + 0.08], [w / 2, 0, 0.08, h + 0.08], [0, h / 2, w + 0.08, 0.08], [0, -h / 2, w + 0.08, 0.08], [0, 0.08, w, 0.05], [0, 0, 0.05, h]]) { const [qx, qz] = P(dx, 0.02); b.add('box', frame, qx, y + dy, qz, sw, sh, 0.06, ry); }
  if (sill) { [px, pz] = P(0, 0.1); b.add('box', 0xcfc8bb, px, y - h / 2 - 0.06, pz, w + 0.25, 0.07, 0.22, ry); }
  if (on && rnd() < 0.45) { [px, pz] = P(-w * 0.3, -deep * 0.3); b.add('box', pick([0xc0392b, 0xf2e6c9, 0x2f6fde, 0x7d5a3c]), px, y + 0.05, pz, w * 0.32, h * 0.95, 0.02, ry); }
  if (rnd() < 0.15) { [px, pz] = P(w * 0.2, 0.05); b.add('ball', 0x3f8f3a, px, y - h / 2 + 0.12, pz, 0.28, 0.24, 0.2, ry); }
  return on; }

// Altbau-Fassade: Sockel, Gesimse, 3–5 Geschosse, Balkone, Fallrohr, Haustür, Dach mit Gauben + Schornstein
export function altbau(b, parent, { x = 0, z = 0, w = 7, floors = 4, color = 0xe8dccb, ry = 0, door = true, lit = 0.5, roof = true, snow = false } = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g); const fh = 3.1, H = 1.0 + floors * fh;
  const wall = tbox(w, H, 8, color, TX.plaster([w / 4, H / 4])); wall.position.set(0, H / 2, -4); g.add(wall);
  const lb = new Batch();
  lb.add('box', 0x8f8678, 0, 0.5, 0.06, w + 0.02, 1.0, 0.14); // Sockel
  for (let f = 1; f <= floors; f++) lb.add('box', 0xf6f1e7, 0, 1.0 + f * fh - 0.25, 0.08, w + 0.04, 0.16, 0.2); // Gesimse
  lb.add('box', 0xf6f1e7, 0, H - 0.05, 0.14, w + 0.2, 0.3, 0.32);
  const cols = Math.max(2, Math.round(w / 1.9)); const step = w / cols;
  for (let f = 0; f < floors; f++) for (let i = 0; i < cols; i++) { const wx = -w / 2 + step * (i + 0.5); const wy = 1.0 + f * fh + 1.45;
    if (f === 0 && door && i === Math.floor(cols / 2)) continue;
    windowAt(lb, wx, wy, 0.02, 0.95, 1.6, { lit, warm: pick([0xffc870, 0xffd9a0, 0xffb860]) });
    lb.add('box', 0xf6f1e7, wx, wy + 0.95, 0.06, 1.15, 0.14, 0.12); // Fensterverdachung
    if (f > 0 && rnd() < 0.18) { lb.add('box', 0xbdb5a6, wx, wy - 1.0, 0.45, 1.5, 0.12, 0.9); for (let k = 0; k < 7; k++) lb.add('box', 0x23262b, wx - 0.66 + k * 0.22, wy - 0.55, 0.88, 0.03, 0.8, 0.03); lb.add('box', 0x23262b, wx, wy - 0.15, 0.88, 1.5, 0.05, 0.05); } }
  if (door) { const dx = -w / 2 + step * (Math.floor(cols / 2) + 0.5);
    lb.add('box', 0xcfc8bb, dx, 1.55, 0.05, 1.6, 3.0, 0.12); lb.add('box', pick([0x5a3b22, 0x2e4a3a, 0x3a3f58, 0x7b2a22]), dx, 1.3, 0.1, 1.2, 2.5, 0.08); lb.add('box', 0xffc870, dx, 2.85, 0.1, 1.1, 0.35, 0.05, 0, { emissive: 0xffc870, ei: 0.8 });
    for (let s = 0; s < 3; s++) lb.add('box', 0x9e9a92, dx, 0.08 + s * 0.15, 0.35 + (2 - s) * 0.22, 1.8 - s * 0.1, 0.15, 0.3);
    const lamp = halo(0xffd27a, 1.0, 0.8); lamp.position.set(dx + 0.95, 2.6, 0.3); g.add(lamp); lb.add('box', 0xfff1c4, dx + 0.95, 2.6, 0.18, 0.14, 0.22, 0.14, 0, { emissive: 0xffd27a, ei: 1.5 }); }
  const pipeX = w / 2 - 0.15; lb.add('cyl', 0x8a8f96, pipeX, H / 2, 0.15, 0.12, H, 0.12, 0, { metal: 0.5, rough: 0.4 }); for (let y = 1; y < H; y += 2.2) lb.add('box', 0x6b7077, pipeX, y, 0.15, 0.18, 0.05, 0.18);
  lb.flush(g);
  if (roof) { const rh = 2.6; const shape = new THREE.Shape(); shape.moveTo(-w / 2 - 0.3, 0); shape.lineTo(w / 2 + 0.3, 0); shape.lineTo(w / 2 + 0.3, 0.01); shape.lineTo(-w / 2 - 0.3, 0.01);
    const rf = tbox(w + 0.6, 0.2, 5.2, snow ? 0xf2f6fb : 0xffffff, snow ? TX.snow([2, 2]) : TX.tiles([w / 2, 2.5])); rf.position.set(0, H + rh / 2 - 0.1, -1.8); rf.rotation.x = 0.6; g.add(rf);
    const rf2 = tbox(w + 0.6, 0.2, 5.2, 0x4a2018, TX.tiles([w / 2, 2.5])); rf2.position.set(0, H + rh / 2 - 0.1, -6.2); rf2.rotation.x = -0.6; g.add(rf2);
    const fill = tbox(w, rh * 0.9, 6.6, 0x6b2a1e); fill.position.set(0, H + rh * 0.4, -4); fill.scale.set(1, 1, 0.85); g.add(fill);
    if (rnd() < 0.7) { const gx = (rnd() - 0.5) * (w - 2); const dorm = tbox(1.4, 1.2, 1.2, color, TX.plaster()); dorm.position.set(gx, H + 0.9, -0.9); g.add(dorm); const dg = W.box(0.8, 0.7, 0.05, rnd() < lit ? 0xffc870 : 0x1c2433, rnd() < lit ? { emissive: 0xffc870, emissiveIntensity: 1 } : undefined); dg.position.set(gx, H + 0.9, -0.28); g.add(dg); const dr = tbox(1.6, 0.12, 1.5, 0x5a1e14, TX.tiles()); dr.position.set(gx, H + 1.55, -0.9); g.add(dr); }
    const ch = tbox(0.7, 1.8, 0.7, 0x9a4a36, TX.brick([0.6, 1.5])); ch.position.set((rnd() - 0.5) * w * 0.7, H + rh, -3.2); g.add(ch); g.userData.chimney = ch; }
  g.userData.H = H; return g; }

// Altbau-Straßenzug: Fassadenreihe entlang x (Front zeigt nach +z) mit Gehweg, Bordstein, Laternen, Bäumen, Autos, Fahrrädern, Tonnen
export function altbauRow(scene, { z = -8, from = -22, to = 22, lit = 0.55, snow = false, cars = true, seed = 4, colors = [0xe8dccb, 0xd9c2a6, 0xc9d3dc, 0xe3c7c0, 0xd6dcc4, 0xeadfb4, 0xb9c2c9] } = {}) {
  reseed(seed); const g = new THREE.Group(); scene.add(g); const b = new Batch(); let x = from;
  while (x < to) { const w = 6 + Math.floor(rnd() * 3); altbau(b, g, { x: x + w / 2, z, w, floors: 3 + Math.floor(rnd() * 3), color: pick(colors), lit, snow }); x += w + 0.02; }
  // Gehweg (Platten) + Bordstein + Straße (Pflaster/Asphalt)
  const sw = tbox(to - from + 10, 0.16, 3.4, 0xbab4a8, TX.cobble([(to - from) / 2, 1.5])); sw.position.set((from + to) / 2, 0.08, z + 1.7); g.add(sw);
  b.add('box', 0x8c8a86, (from + to) / 2, 0.1, z + 3.45, to - from + 10, 0.2, 0.18);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(to - from + 40, 60), mat(0x6a6d72, TX.asphalt([20, 30]))); road.rotation.x = -Math.PI / 2; road.position.set((from + to) / 2, 0.005, z + 33.5); road.receiveShadow = true; g.add(road);
  for (let lx = from + 8.5; lx < to; lx += 9) { const l = streetLamp(); l.position.set(lx, 0.16, z + 3.0); g.add(l); }
  for (let tx = from + 6.5; tx < to; tx += 9) { const t = bareTree(1 + rnd() * 0.3, snow); t.position.set(tx, 0.16, z + 2.8); g.add(t); b.add('box', 0x5b4a3a, tx, 0.17, z + 2.8, 1.1, 0.04, 1.1); }
  for (let i = 0; i < 5; i++) { const bx = from + 3 + rnd() * (to - from - 6); bike(b, bx, 0.16, z + 1.0, rnd() < 0.5 ? 0 : Math.PI); }
  for (let i = 0; i < 4; i++) { const bx = from + 2 + rnd() * (to - from - 4); b.add('box', pick([0x2b5d34, 0x1f3f8a, 0x2a2a2a, 0x8a6a1a]), bx, 0.16 + 0.55, z + 0.5, 0.65, 1.1, 0.7); b.add('box', 0x1a1a1a, bx, 0.16 + 1.12, z + 0.5, 0.7, 0.06, 0.75); }
  if (cars) for (let cx = from + 3; cx < to - 2; cx += 5.2 + rnd() * 2.5) { if (rnd() < 0.25) continue; const c = carDetail(pick([0x2f3b4c, 0x8a1c1c, 0xd8d8d8, 0x1d4f7a, 0x3c3c3c, 0x6b7a4a]), snow); c.position.set(cx, 0, z + 4.6); c.rotation.y = Math.PI / 2 * (rnd() < 0.5 ? 1 : -1); g.add(c); }
  b.flush(g); return g; }

export function bareTree(s = 1, snow = false) { const g = new THREE.Group(); const bark = 0x4a3a2c;
  g.add(at(W.cyl(0.12 * s, 0.2 * s, 3.2 * s, bark, 7), 0, 1.6 * s, 0));
  const br = (len, y, a, tilt) => { const m = W.cyl(0.03 * s, 0.07 * s, len * s, bark, 5); m.position.set(Math.cos(a) * len * 0.35 * s, y * s, Math.sin(a) * len * 0.35 * s); m.rotation.set(Math.sin(a) * tilt, 0, -Math.cos(a) * tilt); g.add(m);
    if (snow) { const sn = W.box(0.08 * s, 0.03 * s, len * 0.6 * s, 0xffffff); sn.position.copy(m.position); sn.position.y += 0.06 * s; sn.rotation.copy(m.rotation); g.add(sn); } };
  for (let i = 0; i < 7; i++) br(1.6 - i * 0.12, 2.6 + i * 0.28, i * 2.3, 0.7);
  for (let i = 0; i < 6; i++) br(0.8, 3.3 + i * 0.2, i * 1.9 + 1, 0.9);
  return g; }
export function bike(b, x, y, z, ry = 0) { const c = Math.cos(ry); const col = pick([0xc0392b, 0x1e88e5, 0x2a2a2a, 0xf5f5f5]);
  for (const d of [-0.5, 0.5]) b.add('cyl', 0x111111, x + d * c, y + 0.35, z, 0.7, 0.04, 0.7, ry, { rx: 0, rz: Math.PI / 2 });
  b.add('box', col, x, y + 0.55, z, 0.9, 0.05, 0.05, ry); b.add('box', col, x + 0.2 * c, y + 0.45, z, 0.05, 0.4, 0.05, ry); b.add('box', 0x111111, x - 0.25 * c, y + 0.75, z, 0.25, 0.05, 0.1, ry); b.add('box', 0x555555, x + 0.45 * c, y + 0.8, z, 0.05, 0.05, 0.45, ry); }
export function carDetail(color = 0x2f3b4c, snow = false) { const g = new THREE.Group(); const body = mat(color, null, { rough: 0.35, metal: 0.4 });
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  add(new THREE.BoxGeometry(1.8, 0.55, 4.1), body, 0, 0.6, 0); add(new THREE.BoxGeometry(1.6, 0.5, 2.1), body, 0, 1.12, -0.25);
  const gl = mat(0x1a2330, null, { rough: 0.1, metal: 0.6 }); add(new THREE.BoxGeometry(1.62, 0.4, 1.7), gl, 0, 1.13, -0.25); add(new THREE.BoxGeometry(1.4, 0.36, 0.05), gl, 0, 1.12, 0.82).rotation.x = -0.5;
  for (const x of [-0.6, 0.6]) { add(new THREE.BoxGeometry(0.35, 0.15, 0.05), mat(0xfff6d8, null, { emissive: 0xfff1c4, ei: 0.6 }), x, 0.68, 2.06); add(new THREE.BoxGeometry(0.35, 0.12, 0.05), mat(0xb71c1c, null, { emissive: 0x8a0000, ei: 0.6 }), x, 0.72, -2.06); }
  add(new THREE.BoxGeometry(1.84, 0.12, 0.12), mat(0x222222), 0, 0.38, 2.05); add(new THREE.BoxGeometry(1.84, 0.12, 0.12), mat(0x222222), 0, 0.38, -2.05);
  const tire = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 14); const rim = new THREE.CylinderGeometry(0.2, 0.2, 0.28, 10);
  for (const [x, z] of [[-0.85, 1.35], [0.85, 1.35], [-0.85, -1.35], [0.85, -1.35]]) { const t = add(tire, mat(0x151515), x, 0.36, z); t.rotation.z = Math.PI / 2; const r = add(rim, mat(0xb0b4ba, null, { metal: 0.7, rough: 0.3 }), x, 0.36, z); r.rotation.z = Math.PI / 2; }
  if (snow) { add(new THREE.BoxGeometry(1.5, 0.14, 1.9), mat(0xffffff, TX.snow()), 0, 1.44, -0.25); add(new THREE.BoxGeometry(1.7, 0.1, 1.1), mat(0xffffff, TX.snow()), 0, 0.92, 1.4); }
  return g; }

// Böller-Reste + Konfetti auf dem Boden (017)
export function silvesterDebris(scene, { n = 260, area = [12, 6], center = [0, 0, 1] } = {}) { const b = new Batch(); reseed(23);
  for (let i = 0; i < n; i++) b.add('box', pick([0xd32f2f, 0xd32f2f, 0xffd400, 0x1e88e5, 0xf5f5f5, 0x2e7d32]), center[0] + (rnd() - 0.5) * area[0], 0.18, center[2] + (rnd() - 0.5) * area[1], 0.08 + rnd() * 0.1, 0.01, 0.05 + rnd() * 0.08, rnd() * 3, { noShadow: true });
  for (let i = 0; i < 14; i++) { const x = center[0] + (rnd() - 0.5) * area[0], z = center[2] + (rnd() - 0.5) * area[1]; b.add('cyl', 0xb71c1c, x, 0.22, z, 0.08, 0.3, 0.08, 0, { rz: Math.PI / 2 }); }
  for (let i = 0; i < 3; i++) { const x = center[0] + (rnd() - 0.5) * area[0], z = center[2] + (rnd() - 0.5) * area[1]; b.add('cyl', 0x4e6b2f, x, 0.4, z, 0.16, 0.48, 0.16); b.add('cyl', 0x111111, x, 0.66, z, 0.03, 0.06, 0.03); } // leere Sektflaschen
  b.flush(scene); }

// Silvester-Nachtstraße komplett (017): Häuserzeile, Feuerwerk, Rauchschwaden, Böller-Reste
export function silvesterStreet(scene, { z = -9, fw = 5, debris = true, party = true } = {}) {
  altbauRow(scene, { z, lit: 0.75, seed: 4 });
  altbauRow(scene, { z: z - 30, lit: 0.6, seed: 9, cars: false }).rotation.y = 0; // ferne Reihe für Tiefe
  fireworks(scene, { n: fw, z: [z - 14, z - 6], y: [12, 18], area: [-14, 14] });
  for (let i = 0; i < 3; i++) puffs(scene, [-8 + i * 8, 6, z - 4], { n: 6, color: 0x9aa0b8, size: 1.2, rise: 5, speed: 0.08, opacity: 0.18 });
  if (debris) silvesterDebris(scene, { center: [0, 0, z + 9], area: [16, 10] });
  if (party) { for (let i = 0; i < 4; i++) { const p = W.person({ shirt: [0x8e24aa, 0x1e88e5, 0xfb8c00, 0x2e7d32][i], hat: 'hair', hair: [0x3a2a1e, 0xd8b26a, 0x111111, 0x8d6e63][i] }); p.position.set(-10 + i * 6.5, 0.16, z + 2.2); p.rotation.y = 0.4 - i * 0.3; scene.add(p);
      scene.userData.tickers.push((t) => { W.pose.reset(p); p.userData.armR.rotation.z = -2.7 + Math.sin(t * 5 + i) * 0.3; p.userData.armL.rotation.z = 0.3; p.userData.hip.position.y = 0.95 + Math.abs(Math.sin(t * 4 + i)) * 0.06; }); } }
}

// Altbau-Front direkt hinter den Darstellern mit echter (beweglicher) Haustür bei x=0 (017 Türszenen)
export function altbauEntrance(scene, ctx, { doorColor = 0x6b4a2b, wall = 0xe8dccb, snow = false, number = '12' } = {}) {
  const g = new THREE.Group(); scene.add(g); reseed(31);
  const wallL = tbox(5, 7, 1, wall, TX.plaster([1.5, 2])); wallL.position.set(-3.3, 3.5, -0.85); g.add(wallL);
  const wallR = tbox(5, 7, 1, wall, TX.plaster([1.5, 2])); wallR.position.set(3.3, 3.5, -0.85); g.add(wallR);
  const top = tbox(1.6, 4.4, 1, wall, TX.plaster([0.5, 1.2])); top.position.set(0, 4.8, -0.85); g.add(top);
  const b = new Batch();
  b.add('box', 0x8f8678, 0, 0.45, -0.3, 11.6, 0.9, 0.12); b.add('box', 0xf6f1e7, 0, 3.2, -0.3, 11.6, 0.18, 0.22);
  b.add('box', 0xd8cbb5, 0, 2.7, -0.28, 2.1, 0.35, 0.26); for (const x of [-0.95, 0.95]) b.add('box', 0xd8cbb5, x, 1.3, -0.28, 0.22, 2.6, 0.26); // Portal
  for (const x of [-2.6, 2.6]) { windowAt(b, x, 1.85, -0.33, 1.0, 1.5, { lit: 0.8 }); b.add('box', 0xf6f1e7, x, 2.75, -0.28, 1.2, 0.14, 0.12); }
  for (const x of [-2.6, 0, 2.6]) { windowAt(b, x, 4.7, -0.33, 1.0, 1.6, { lit: 0.7 }); b.add('box', 0xf6f1e7, x, 5.65, -0.28, 1.2, 0.14, 0.12); }
  b.add('box', 0xd4af37, 1.35, 1.5, -0.3, 0.32, 0.5, 0.05, 0, { metal: 0.8, rough: 0.3 }); for (let i = 0; i < 4; i++) b.add('cyl', 0xf5f5f5, 1.35, 1.65 - i * 0.1, -0.27, 0.05, 0.03, 0.05, 0, { rx: Math.PI / 2 }); // Klingelschild
  b.add('box', 0x1f3f8a, -1.4, 2.3, -0.3, 0.32, 0.22, 0.04); // Hausnummer-Schild
  b.add('cyl', 0x8a8f96, -5.4, 3.5, -0.25, 0.14, 7, 0.14, 0, { metal: 0.5, rough: 0.4 });
  // Stufen, Fußmatte, Gehweg, Bordstein, Straße
  b.add('box', 0x9e9a92, 0, 0.075, 0.25, 2.2, 0.15, 0.9); b.add('box', 0x5d4037, 0, 0.16, 0.25, 0.9, 0.02, 0.5);
  b.add('box', 0x8c8a86, 0, 0.08, 3.2, 30, 0.16, 0.2);
  b.flush(g);
  const sw = tbox(30, 0.14, 3.4, 0xbab4a8, TX.cobble([10, 1.2])); sw.position.set(0, 0.08, 1.4); sw.receiveShadow = true; g.add(sw);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), mat(0x6a6d72, TX.asphalt([20, 14]))); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.002, 23); g.add(road);
  ctx.door = W.door(doorColor, { backing: true }); ctx.door.position.set(0, 0.15, -0.25); scene.add(ctx.door);
  const nr = tbox(0.34, 0.26, 0.03, 0x1e4f9c, null, { emissive: 0x1e4f9c, ei: 0.25 }); nr.position.set(-1.0, 2.35, -0.2); scene.add(nr); const nrr = tbox(0.3, 0.22, 0.01, 0xf5f5f5); nrr.position.set(-1.0, 2.35, -0.18); nrr.scale.set(1, 1, 1); scene.add(nrr);
  const lamp = halo(0xffd27a, 1.3, 0.9); lamp.position.set(1.4, 2.65, -0.1); scene.add(lamp); const lb = W.box(0.16, 0.24, 0.16, 0xfff1c4, { emissive: 0xffd27a, emissiveIntensity: 1.5 }); lb.position.set(1.4, 2.65, -0.25); scene.add(lb);
  const pl = new THREE.PointLight(0xffc98a, 5, 7, 1.6); pl.position.set(1.4, 2.5, 0.9); scene.add(pl);
  const sl = streetLamp(); sl.position.set(-3.8, 0.07, 2.7); scene.add(sl);
  if (snow) { const s = W.snowfall(scene, 200, 10, [0, 0, 1]); }
  return g; }

// ---------- Innenraum mit Details (Tapete, Parkett, Fußleiste, Fenster mit Nachtblick, Regal, Bilder, Pflanze, Lampe, Teppich) ----------
export function detailRoom(scene, { w = 9, d = 7, h = 3.0, wall = 0xefe2cf, floor = 0xc79a6a, night = true, view = 'city', rug = 0x8e3b3b } = {}) {
  const g = new THREE.Group(); scene.add(g); reseed(41);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat(floor, TX.parquet([w / 2, d / 2]))); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; g.add(f);
  const bw = tbox(w, h, 0.2, wall, TX.wallpaper([w, h])); bw.position.set(0, h / 2, -d / 2); g.add(bw);
  const lw = tbox(0.2, h, d, wall, TX.wallpaper([d, h])); lw.position.set(-w / 2, h / 2, 0); g.add(lw);
  const rw = tbox(0.2, h, d, wall, TX.wallpaper([d, h])); rw.position.set(w / 2, h / 2, 0); g.add(rw);
  const b = new Batch();
  b.add('box', 0xf6f1e7, 0, 0.06, -d / 2 + 0.12, w, 0.12, 0.04); b.add('box', 0xf6f1e7, -w / 2 + 0.12, 0.06, 0, 0.04, 0.12, d); b.add('box', 0xf6f1e7, w / 2 - 0.12, 0.06, 0, 0.04, 0.12, d);
  b.add('box', 0xf6f1e7, 0, h - 0.06, -d / 2 + 0.14, w, 0.12, 0.08); // Stuckleiste
  // Fenster mit Blick nach draußen
  const wx = w * 0.28; b.add('box', 0xf4f1ea, wx, 1.75, -d / 2 + 0.12, 1.7, 1.6, 0.06);
  const viewC = night ? 0x16213e : 0x9cc8ef; b.add('box', viewC, wx, 1.75, -d / 2 + 0.1, 1.5, 1.4, 0.02, 0, { emissive: viewC, ei: night ? 0.3 : 0.6 });
  if (view === 'city') for (let i = 0; i < 10; i++) b.add('box', 0xffc870, wx - 0.6 + rnd() * 1.2, 1.2 + rnd() * 0.9, -d / 2 + 0.115, 0.07, 0.1, 0.01, 0, { emissive: 0xffc870, ei: 1.2 });
  b.add('box', 0xf4f1ea, wx, 1.75, -d / 2 + 0.16, 0.05, 1.4, 0.04); b.add('box', 0xf4f1ea, wx, 1.75, -d / 2 + 0.16, 1.5, 0.05, 0.04); b.add('box', 0xe0d8c8, wx, 0.92, -d / 2 + 0.25, 1.9, 0.06, 0.3);
  for (const s of [-1, 1]) b.add('box', 0xb03a2e, wx + s * 1.05, 1.7, -d / 2 + 0.25, 0.35, 2.3, 0.05); // Vorhänge
  b.add('box', 0xf6f1e7, wx, 0.55, -d / 2 + 0.2, 1.2, 0.55, 0.1); for (let i = 0; i < 6; i++) b.add('box', 0xd8d2c4, wx - 0.5 + i * 0.2, 0.55, -d / 2 + 0.27, 0.06, 0.5, 0.02); // Heizkörper
  // Regal mit Büchern
  const sx = -w * 0.3; for (let r = 0; r < 4; r++) { b.add('box', 0x7a5232, sx, 0.4 + r * 0.55, -d / 2 + 0.35, 1.6, 0.05, 0.4); let bx = sx - 0.72; while (bx < sx + 0.7) { const bw2 = 0.06 + rnd() * 0.06, bh = 0.3 + rnd() * 0.15; b.add('box', pick([0xc0392b, 0x2f6fde, 0x2e7d32, 0xf2e6c9, 0x6d4c41, 0x37474f, 0xfdd835]), bx + bw2 / 2, 0.42 + r * 0.55 + bh / 2, -d / 2 + 0.35, bw2, bh, 0.28); bx += bw2 + 0.01; } }
  for (const x of [sx - 0.8, sx + 0.8]) b.add('box', 0x7a5232, x, 1.1, -d / 2 + 0.35, 0.05, 2.2, 0.42);
  // Bilderrahmen
  for (const [x, y, ww, hh, c] of [[0, 2.0, 0.7, 0.5, 0x6fa8d8], [-w / 2 + 0.12, 1.9, 0.05, 0.6, 0xe8a23a], [0.9, 2.15, 0.4, 0.4, 0x7dbb6a]]) { b.add('box', 0x2b2b2b, x, y, x === -w / 2 + 0.12 ? 0 : -d / 2 + 0.13, ww + 0.08, hh + 0.08, x === -w / 2 + 0.12 ? 0.8 : 0.03); b.add('box', c, x + (x === -w / 2 + 0.12 ? 0.02 : 0), y, x === -w / 2 + 0.12 ? 0 : -d / 2 + 0.15, x === -w / 2 + 0.12 ? 0.02 : ww, hh, x === -w / 2 + 0.12 ? 0.7 : 0.02); }
  // Pflanze
  b.add('cyl', 0xb5651d, w / 2 - 0.7, 0.25, -d / 2 + 0.6, 0.45, 0.5, 0.45); for (let i = 0; i < 9; i++) b.add('ball', 0x3f8f3a, w / 2 - 0.7 + Math.cos(i) * 0.2, 0.75 + (i % 3) * 0.25, -d / 2 + 0.6 + Math.sin(i) * 0.2, 0.35, 0.5, 0.35);
  b.flush(g);
  const r = new THREE.Mesh(new THREE.CircleGeometry(1.6, 32), mat(rug)); r.rotation.x = -Math.PI / 2; r.position.set(0, 0.01, 0.2); r.scale.x = 1.4; r.receiveShadow = true; g.add(r);
  const r2 = new THREE.Mesh(new THREE.RingGeometry(1.35, 1.45, 32), mat(0xe8c87a)); r2.rotation.x = -Math.PI / 2; r2.position.set(0, 0.015, 0.2); r2.scale.x = 1.4; g.add(r2);
  const lamp = new THREE.Group(); lamp.add(at(W.cyl(0.01, 0.01, 0.6, 0x222222, 4), 0, -0.3, 0)); lamp.add(at(W.cyl(0.12, 0.3, 0.25, 0xf2e6c9, 12, { emissive: 0xffd9a0, emissiveIntensity: 0.6 }), 0, -0.7, 0)); lamp.position.set(0.3, h, 0.3); g.add(lamp);
  const pl = new THREE.PointLight(0xffd9a0, 4, 8, 1.5); pl.position.set(0.3, h - 0.9, 0.3); g.add(pl);
  return g; }

// ---------- Weihnachtsmarkt (018) ----------
export function marketHut(b, parent, { x = 0, z = 0, ry = 0, w = 3.2, roofCol = 0x5d3a1a, goods = 'mugs', open = true } = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g); const wood = TX.wood([w / 1.2, 1]);
  const back = tbox(w, 2.5, 0.15, 0xffffff, wood); back.position.set(0, 1.25, -1.3); g.add(back);
  for (const sx of [-w / 2, w / 2]) { const s = tbox(0.12, 2.5, 1.5, 0xffffff, wood); s.position.set(sx, 1.25, -0.6); g.add(s); }
  const front = tbox(w, 1.05, 0.12, 0xffffff, wood); front.position.set(0, 0.52, 0.1); g.add(front);
  const lb = new Batch();
  lb.add('box', 0xc8995c, 0, 1.1, 0.2, w + 0.2, 0.08, 0.6); // Theke
  lb.add('box', 0x6d4c41, 0, 2.55, 0.15, w + 0.3, 0.3, 0.12); // Blende
  // Satteldach mit Schnee, Überstand
  const rs = tbox(w + 0.8, 0.12, 1.4, roofCol, TX.wood([2, 1])); rs.position.set(0, 3.0, -0.05); rs.rotation.x = -0.55; g.add(rs); const rs2 = tbox(w + 0.8, 0.12, 1.4, roofCol, TX.wood([2, 1])); rs2.position.set(0, 3.0, -1.25); rs2.rotation.x = 0.55; g.add(rs2);
  const sn = tbox(w + 0.82, 0.1, 1.42, 0xffffff, TX.snow()); sn.position.set(0, 3.09, -0.03); sn.rotation.x = -0.55; g.add(sn); const sn2 = tbox(w + 0.82, 0.1, 1.42, 0xffffff, TX.snow()); sn2.position.set(0, 3.09, -1.27); sn2.rotation.x = 0.55; g.add(sn2);
  lb.add('box', 0x5d3a1a, 0, 2.7, -0.6, w, 0.6, 1.6);
  // Tannengirlande mit Lichtern an der Dachkante
  for (let i = 0; i <= 16; i++) { const gx = -w / 2 - 0.3 + (w + 0.6) * i / 16; const sag = Math.sin(Math.PI * ((i % 8) / 8)) * 0.15; lb.add('ball', 0x2e6b30, gx, 2.48 - sag, 0.3, 0.32, 0.26, 0.26); if (i % 2 === 0) lb.add('ball', pick([0xffd27a, 0xffd27a, 0xff6b6b]), gx, 2.4 - sag, 0.42, 0.09, 0.09, 0.09, 0, { basic: true }); }
  // Waren an der Rückwand
  if (goods === 'mugs') for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) { const mx = -w / 2 + 0.35 + i * (w - 0.7) / 6; lb.add('cyl', pick([0xc62828, 0x1e88e5, 0x2e7d32, 0xfdd835, 0xffffff]), mx, 1.55 + r * 0.42, -1.15, 0.16, 0.2, 0.16); lb.add('box', 0x7a5232, mx, 1.43 + r * 0.42, -1.15, 0.3, 0.03, 0.2); }
  if (goods === 'hearts') for (let i = 0; i < 9; i++) { const hx = -w / 2 + 0.35 + (i % 5) * (w - 0.7) / 4; lb.add('box', 0xa0652d, hx, 1.9 - Math.floor(i / 5) * 0.5, -1.15, 0.32, 0.28, 0.04, 0.785); lb.add('box', 0xffffff, hx, 1.9 - Math.floor(i / 5) * 0.5, -1.12, 0.22, 0.03, 0.02); }
  if (goods === 'candles') for (let i = 0; i < 12; i++) lb.add('cyl', pick([0xf2e6c9, 0xc62828, 0xfdd835]), -w / 2 + 0.3 + (i % 6) * (w - 0.6) / 5, 1.3 + Math.floor(i / 6) * 0.5, -1.0, 0.12, 0.3, 0.12);
  // Innenlicht
  const hl = halo(0xffc870, 2.2, 0.55); hl.position.set(0, 1.9, -0.6); g.add(hl); lb.add('box', 0xfff1c4, 0, 2.3, -0.4, w * 0.7, 0.04, 0.04, 0, { emissive: 0xffd27a, ei: 1.6 });
  lb.flush(g); return g; }
export function bigTree(s = 3) { const g = new THREE.Group(); g.add(at(W.cyl(0.2 * s, 0.3 * s, 0.8 * s, 0x5a3b22, 7), 0, 0.4 * s, 0));
  for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry((1.3 - i * 0.22) * s, 1.1 * s, 12), mat(0x1f5e2c, null, { flat: true })); c.position.y = (0.95 + i * 0.6) * s; c.castShadow = true; g.add(c);
    const sn = new THREE.Mesh(new THREE.ConeGeometry((1.3 - i * 0.22) * s * 0.55, 0.35 * s, 12), mat(0xffffff, null, { flat: true })); sn.position.y = (1.35 + i * 0.6) * s; g.add(sn); }
  const b = new Batch(); for (let i = 0; i < 90; i++) { const hh = 0.6 + (i / 90) * 3.2; const rr = (1.35 - (hh - 0.5) / 3.4 * 1.25) * s; const a = i * 2.399; b.add('ball', pick([0xffd27a, 0xffd27a, 0xff5252, 0x82b1ff]), Math.cos(a) * rr, hh * s, Math.sin(a) * rr, 0.12 * s / 3, 0.12 * s / 3, 0.12 * s / 3, 0, { basic: true }); }
  b.flush(g); const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.25 * s), new THREE.MeshBasicMaterial({ color: 0xffe066 })); star.position.y = 4.2 * s; g.add(star); const h = halo(0xffe066, 2 * s, 0.8); h.position.y = 4.2 * s; g.add(h); return g; }
export function carousel(scene, { x = 0, z = 0, s = 1 } = {}) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g);
  g.add(at(W.cyl(3.2, 3.3, 0.35, 0xe8d5a6, 24), 0, 0.17, 0)); const rot = new THREE.Group(); g.add(rot);
  rot.add(at(W.cyl(0.35, 0.35, 3.6, 0xd4af37, 12), 0, 2.0, 0)); const roof = new THREE.Mesh(new THREE.ConeGeometry(3.6, 1.4, 24), mat(0xc62828, null, { flat: true })); roof.position.y = 4.4; roof.castShadow = true; rot.add(roof);
  const rim = W.cyl(3.6, 3.6, 0.4, 0xffffff, 24); rim.position.y = 3.65; rot.add(rim);
  const b = new Batch(); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; b.add('ball', 0xffd27a, Math.cos(a) * 3.62, 3.65, Math.sin(a) * 3.62, 0.12, 0.12, 0.12, 0, { basic: true }); } b.flush(rot);
  const horses = []; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const hg = new THREE.Group(); hg.position.set(Math.cos(a) * 2.3, 0, Math.sin(a) * 2.3); hg.rotation.y = -a;
    hg.add(at(W.cyl(0.04, 0.04, 3.3, 0xd4af37, 6), 0, 2.0, 0)); const body = W.box(0.35, 0.45, 1.1, [0xffffff, 0x8d6e63, 0x111111, 0xfdd835][i % 4]); body.position.y = 1.2; hg.add(body); const head = W.box(0.25, 0.55, 0.3, [0xffffff, 0x8d6e63, 0x111111, 0xfdd835][i % 4]); head.position.set(0, 1.55, 0.55); head.rotation.x = 0.4; hg.add(head); rot.add(hg); horses.push(hg); }
  scene.userData.tickers.push((t) => { rot.rotation.y = t * 0.5; horses.forEach((h, i) => { h.position.y = Math.sin(t * 2.5 + i) * 0.2; }); });
  const hl = halo(0xffd27a, 8, 0.35); hl.position.y = 3.5; g.add(hl); return g; }
export function stringCanopy(scene, { from = [-12, 4.2, -6], to = [12, 4.2, -6], n = 4, depth = 6, cols = [0xffd27a] } = {}) { const b = new Batch();
  for (let r = 0; r < n; r++) { const z = from[2] - r * depth / n; for (let i = 0; i <= 40; i++) { const k = i / 40; const x = from[0] + (to[0] - from[0]) * k; const y = from[1] - Math.sin(Math.PI * ((k * 4) % 1)) * 0.6; b.add('ball', cols[i % cols.length], x, y, z, 0.11, 0.11, 0.11, 0, { basic: true }); } }
  b.flush(scene); }
export function crowd(scene, { n = 10, area = [[-12, 12], [-4, 2]], walk = 0.5, hats = true, seed = 3 } = {}) { reseed(seed); const ps = [];
  for (let i = 0; i < n; i++) { const p = W.person({ shirt: pick([0x3b5bdb, 0xc92a2a, 0x2b8a3e, 0x5f3dc4, 0xe67700, 0x495057, 0x862e9c, 0x1864ab]), pants: pick([0x2a2f38, 0x343a40, 0x1c2a3a]), hat: hats && rnd() < 0.5 ? 'cap' : 'hair', cap: pick([0xc92a2a, 0xf1f3f5, 0x1864ab, 0x2b8a3e]), hair: pick([0x3a2a1e, 0xd8b26a, 0x111111, 0x8d6e63, 0xb0472a]) });
    if (rnd() < 0.5) { const sc = W.box(0.66, 0.12, 0.4, pick([0xc92a2a, 0xf1f3f5, 0x2b8a3e, 0xe67700])); sc.position.set(0, 0.72, 0); p.userData.torso.add(sc); } // Schal
    const x0 = area[0][0] + rnd() * (area[0][1] - area[0][0]), z0 = area[1][0] + rnd() * (area[1][1] - area[1][0]); p.position.set(x0, 0, z0); scene.add(p); ps.push(p);
    const mode = rnd() < walk ? 'walk' : 'stand'; const sp = (0.25 + rnd() * 0.35) * (rnd() < 0.5 ? 1 : -1); const ph = rnd() * 10; const hasMug = mode === 'stand' && rnd() < 0.7;
    if (hasMug) { const m = W.mug(pick([0xc62828, 0x1e88e5, 0x2e7d32])); m.scale.setScalar(1.3); m.position.set(0, -0.62, 0.12); p.userData.armR.add(m); }
    p.rotation.y = mode === 'walk' ? (sp > 0 ? Math.PI / 2 : -Math.PI / 2) : rnd() * Math.PI * 2;
    scene.userData.tickers.push((t) => { W.pose.reset(p); if (mode === 'walk') { const span = area[0][1] - area[0][0]; p.position.x = area[0][0] + ((((x0 - area[0][0]) + t * sp) % span) + span) % span; W.pose.walk(p, t + ph, 0.7); }
      else { p.userData.hip.position.y = 0.95 + Math.sin(t * 2 + ph) * 0.01; p.userData.head.rotation.y = Math.sin(t * 0.7 + ph) * 0.4; if (hasMug) p.userData.armR.rotation.x = -1.0 - Math.max(0, Math.sin(t * 0.8 + ph)) * 0.8; } }); }
  return ps; }
export function marketSquare(scene, { z = -6, trees = true, crowdN = 12, carouselOn = true, snowOn = true, seed = 5 } = {}) {
  reseed(seed); const g = new THREE.Group(); scene.add(g); const b = new Batch();
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), mat(0xe9eef5, TX.snow([40, 40]))); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; g.add(gr);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(60, 9), mat(0x8a8d93, TX.cobble([20, 3]))); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.01, z + 3.5); path.receiveShadow = true; g.add(path);
  const goods = ['mugs', 'hearts', 'candles', 'mugs', 'hearts']; const roofs = [0x5d3a1a, 0x7b2a22, 0x2e4a3a, 0x5d3a1a];
  for (let i = -3; i <= 3; i++) marketHut(b, g, { x: i * 4.0, z: z - Math.abs(i) * 0.4, ry: -i * 0.05, goods: goods[(i + 3) % 5], roofCol: roofs[(i + 3) % 4] });
  for (let i = -2; i <= 2; i++) marketHut(b, g, { x: i * 4.6 + 2, z: z - 12, goods: goods[(i + 5) % 5], roofCol: roofs[(i + 4) % 4] });
  stringCanopy(scene, { from: [-14, 4.4, z + 5], to: [14, 4.4, z + 5], n: 3, depth: 9 });
  if (trees) { const t = bigTree(2.6); t.position.set(-9, 0, z - 6); g.add(t); for (let i = 0; i < 8; i++) { const ft = W.xmasTree(1.2 + rnd() * 0.6); ft.position.set(-20 + i * 5.5 + rnd(), 0, z - 20 - rnd() * 4); g.add(ft); } }
  if (carouselOn) carousel(scene, { x: 10, z: z - 8, s: 0.8 });
  // Kirche/Rathaus im Hintergrund
  const ch = tbox(10, 9, 6, 0xd9c8a8, TX.plaster([3, 3])); ch.position.set(4, 4.5, z - 28); g.add(ch); const tw = tbox(3, 18, 3, 0xd9c8a8, TX.plaster([1, 5])); tw.position.set(-2, 9, z - 27); g.add(tw);
  const sp = new THREE.Mesh(new THREE.ConeGeometry(2.2, 6, 4), mat(0x2f5d50, null, { flat: true })); sp.rotation.y = Math.PI / 4; sp.position.set(-2, 21, z - 27); g.add(sp);
  const clk = W.box(1.4, 1.4, 0.1, 0xfff6d8, { emissive: 0xffe9a8, emissiveIntensity: 0.8 }); clk.position.set(-2, 14, z - 25.45); g.add(clk);
  for (let i = 0; i < 4; i++) windowAt(b, 1 + i * 2.2, 4.5, z - 24.98, 1.0, 2.6, { lit: 0.9, warm: 0xffd27a });
  // Stehtische mit Bechern, Heizpilz-Feuertonnen
  for (let i = 0; i < 4; i++) { const tx = -7 + i * 4.6, tz = z + 4.5 + (i % 2) * 1.2; b.add('cyl', 0x7a5232, tx, 0.55, tz, 0.08, 1.1, 0.08); b.add('cyl', 0x7a5232, tx, 1.1, tz, 0.9, 0.06, 0.9); b.add('cyl', 0x3a2a1e, tx, 0.05, tz, 0.6, 0.1, 0.6); for (let k = 0; k < 2; k++) b.add('cyl', pick([0xc62828, 0x1e88e5]), tx - 0.2 + k * 0.4, 1.2, tz, 0.13, 0.17, 0.13); }
  for (const tx of [-11, 11]) { b.add('cyl', 0x3b3b3b, tx, 0.45, z + 3, 0.7, 0.9, 0.7, 0, { metal: 0.6 }); const f = halo(0xff8a3c, 2.2, 0.8); f.position.set(tx, 1.1, z + 3); g.add(f); puffs(scene, [tx, 1.2, z + 3], { n: 5, color: 0x8a8a8a, size: 0.3, rise: 3, speed: 0.25, opacity: 0.3 }); }
  b.flush(g);
  crowd(scene, { n: crowdN, area: [[-12, 12], [z + 2.5, z + 6.5]], seed });
  if (snowOn) W.snowfall(scene, 500, 30, [0, 0, z + 4]);
  for (const lx of [-13, 13]) { const l = streetLamp({ color: 0xffd9a0 }); l.position.set(lx, 0, z + 7); g.add(l); }
  return g; }

// ---------- verschneite Vorstadt (019) ----------
export function suburbHouse(b, parent, { x = 0, z = 0, ry = 0, color = 0xf4efe6, w = 8, lit = 0.6, snowRoof = true, roofCol = 0x5a1e14, garage = true, smoke = true, scene = null, xmas = false } = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g); const H = 5.4, d = 7;
  const wall = tbox(w, H, d, color, TX.plaster([w / 3, 2])); wall.position.set(0, H / 2, -d / 2); g.add(wall);
  const lb = new Batch();
  lb.add('box', 0x8f8678, 0, 0.3, 0.03, w + 0.04, 0.6, 0.08);
  for (const wx of [-w / 4 - 0.5, w / 4 + 0.5]) { windowAt(lb, wx, 1.6, 0.02, 1.3, 1.3, { lit, frame: 0xffffff }); windowAt(lb, wx, 4.1, 0.02, 1.1, 1.1, { lit, frame: 0xffffff });
    for (const s of [-1, 1]) { lb.add('box', 0x2e4a3a, wx + s * 0.85, 1.6, 0.06, 0.32, 1.4, 0.05); lb.add('box', 0x2e4a3a, wx + s * 0.72, 4.1, 0.06, 0.3, 1.2, 0.05); } }
  lb.add('box', pick([0x7b2a22, 0x2e4a3a, 0x3a3f58, 0x5a3b22]), 0, 1.15, 0.05, 1.1, 2.2, 0.08); lb.add('box', 0xd4af37, 0.4, 1.1, 0.1, 0.06, 0.06, 0.06);
  lb.add('box', 0xffffff, 0, 2.5, 0.7, 2.0, 0.12, 1.5); for (const s of [-0.9, 0.9]) lb.add('cyl', 0xffffff, s, 1.25, 1.35, 0.12, 2.5, 0.12); // Vordach
  for (let i = 0; i < 2; i++) lb.add('box', 0xa8a39a, 0, 0.1 + i * 0.12, 1.0 + (1 - i) * 0.3, 1.8, 0.12, 0.4);
  const lamp = halo(0xffd27a, 0.9, 0.9); lamp.position.set(0.85, 2.0, 0.15); g.add(lamp); lb.add('box', 0xfff1c4, 0.85, 2.0, 0.08, 0.12, 0.2, 0.12, 0, { emissive: 0xffd27a, ei: 1.5 });
  if (xmas) { for (let i = 0; i < 30; i++) lb.add('ball', pick([0xff3b3b, 0xffd400, 0x2ecc71, 0x3b82f6]), -w / 2 + i * w / 29, H + 0.05, 0.3, 0.1, 0.1, 0.1, 0, { basic: true }); lb.add('ball', 0x2e7d32, -0.0, 1.9, 0.12, 0.45, 0.45, 0.12); }
  lb.flush(g);
  const rh = 2.8; for (const s of [-1, 1]) { const r = tbox(w + 0.8, 0.22, d / 2 / Math.cos(0.68) + 0.4, snowRoof ? 0xffffff : roofCol, snowRoof ? TX.snow([3, 2]) : TX.tiles([w / 2, 2.5])); r.position.set(0, H + rh / 2, -d / 2 + s * d / 4); r.rotation.x = s * 0.68; g.add(r); }
  const prism = new THREE.Shape(); prism.moveTo(-d / 2, 0); prism.lineTo(d / 2, 0); prism.lineTo(0, rh); prism.lineTo(-d / 2, 0);
  const pg = new THREE.ExtrudeGeometry(prism, { depth: w - 0.02, bevelEnabled: false }); const pm = new THREE.Mesh(pg, mat(color, TX.plaster())); pm.rotation.y = Math.PI / 2; pm.position.set(-w / 2 + 0.01, H, -d / 2); pm.castShadow = true; g.add(pm);
  if (snowRoof) { const eave = new Batch(); for (let i = 0; i < 14; i++) eave.add('cone', 0xe8f4ff, -w / 2 + 0.3 + i * (w - 0.6) / 13, H + 0.05 - 0.15, 0.25, 0.08, 0.3 + (i % 3) * 0.12, 0.08, 0, { rx: Math.PI, rough: 0.2 }); eave.flush(g); } // Eiszapfen
  const ch = tbox(0.7, 1.8, 0.7, 0x9a4a36, TX.brick([0.6, 1.5])); ch.position.set(w / 4, H + rh * 0.8, -d / 2 - 0.8); g.add(ch);
  if (snowRoof) { const cs = W.box(0.8, 0.15, 0.8, 0xffffff); cs.position.set(w / 4, H + rh * 0.8 + 0.95, -d / 2 - 0.8); g.add(cs); }
  if (smoke && scene) { const wp = new THREE.Vector3(w / 4, H + rh * 0.8 + 1.0, -d / 2 - 0.8); g.updateMatrixWorld(true); g.localToWorld(wp); puffs(scene, [wp.x, wp.y, wp.z], { n: 6, color: 0xc8ccd4, size: 0.35, rise: 3.5, speed: 0.18, drift: [1.4, 0, 0], opacity: 0.45 }); }
  if (garage) { const gx = w / 2 + 2.2; const gw = tbox(4, 3, 6, color, TX.plaster()); gw.position.set(gx, 1.5, -3); g.add(gw); const gd = W.box(3.0, 2.3, 0.08, 0xdedede); gd.position.set(gx, 1.15, 0.02); g.add(gd); for (let i = 0; i < 5; i++) { const l = W.box(3.0, 0.03, 0.03, 0xbdbdbd); l.position.set(gx, 0.3 + i * 0.45, 0.07); g.add(l); }
    const gr = tbox(4.4, 0.3, 6.4, snowRoof ? 0xffffff : 0x555555, snowRoof ? TX.snow() : null); gr.position.set(gx, 3.1, -3); g.add(gr); }
  return g; }
export function pine(s = 1, snow = true) { const g = new THREE.Group(); g.add(at(W.cyl(0.12 * s, 0.18 * s, 0.8 * s, 0x5a3b22, 6), 0, 0.4 * s, 0));
  for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry((1.2 - i * 0.25) * s, 1.3 * s, 9), mat(0x1f4d2b, null, { flat: true })); c.position.y = (1.1 + i * 0.7) * s; c.castShadow = true; g.add(c);
    if (snow) { const sc = new THREE.Mesh(new THREE.ConeGeometry((1.2 - i * 0.25) * s * 0.7, 0.5 * s, 9), mat(0xffffff, null, { flat: true })); sc.position.y = (1.45 + i * 0.7) * s; g.add(sc); } } return g; }
export function picketFence(b, x0, x1, z, { snow = true, col = 0xf5f5f5 } = {}) { for (let x = x0; x <= x1; x += 0.3) { b.add('box', col, x, 0.5, z, 0.1, 1.0, 0.05); b.add('cone', col, x, 1.05, z, 0.1, 0.12, 0.05); if (snow) b.add('box', 0xffffff, x, 1.12, z, 0.12, 0.05, 0.08); }
  for (const y of [0.3, 0.75]) b.add('box', col, (x0 + x1) / 2, y, z - 0.04, x1 - x0, 0.08, 0.03); }
export function hedge(b, x0, x1, z, { h = 1.1, snow = true } = {}) { for (let x = x0; x < x1; x += 0.7) { b.add('ball', 0x2f5a30, x, h * 0.55, z, 0.95, h * 1.1, 0.9); if (snow) b.add('ball', 0xffffff, x, h * 1.0, z, 0.85, 0.25, 0.8); } }
export function mailbox(b, x, z) { b.add('box', 0x37474f, x, 0.55, z, 0.08, 1.1, 0.08); b.add('box', 0xfdd835, x, 1.2, z, 0.45, 0.32, 0.3); b.add('box', 0xffffff, x, 1.4, z, 0.47, 0.06, 0.32); }
export function snowPile(b, x, z, s = 1) { for (let i = 0; i < 5; i++) b.add('ball', 0xf4f8fc, x + (i - 2) * 0.3 * s, 0.15 * s, z + (i % 2) * 0.2 * s, 0.8 * s, 0.5 * s, 0.7 * s); }
export function suburbStreet(scene, { z = -9, snow = true, lit = 0.5, seed = 6, plowed = true, xmas = false, sidewalkSnow = false } = {}) {
  reseed(seed); const g = new THREE.Group(); scene.add(g); const b = new Batch();
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), snow ? mat(0xeef3fa, TX.snow([60, 60])) : mat(0x5c9a3a)); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; g.add(gr);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(200, 7), mat(snow && !plowed ? 0xdfe6ee : 0x80848a, snow && !plowed ? TX.snow([40, 2]) : TX.asphalt([40, 2]))); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.01, z + 11); road.receiveShadow = true; g.add(road);
  const sw = new THREE.Mesh(new THREE.PlaneGeometry(200, 2.2), mat(sidewalkSnow ? 0xf2f6fb : 0xb5b2ac, sidewalkSnow ? TX.snow([40, 1]) : TX.cobble([60, 1]))); sw.rotation.x = -Math.PI / 2; sw.position.set(0, 0.02, z + 6.4); g.add(sw);
  if (snow && plowed) for (let x = -40; x < 40; x += 1.1) { b.add('ball', 0xf4f8fc, x, 0.12, z + 7.6, 1.3, 0.55, 0.7); b.add('ball', 0xf4f8fc, x + 0.5, 0.12, z + 14.5, 1.3, 0.55, 0.7); }
  const cols = [0xf4efe6, 0xe9d7c1, 0xd9e2ea, 0xe8d0c8, 0xdfe5cf, 0xf0e3b8];
  for (let i = -3; i <= 3; i++) { const hx = i * 14 + (rnd() - 0.5) * 2; suburbHouse(b, g, { x: hx, z, color: pick(cols), lit, snowRoof: snow, scene, xmas: xmas && rnd() < 0.6, garage: rnd() < 0.6 });
    picketFence(b, hx - 6.5, hx - 1.6, z + 4.8, { snow }); hedge(b, hx + 1.6, hx + 6.5, z + 4.8, { snow }); mailbox(b, hx - 1.2, z + 5.2);
    b.add('box', snow ? 0xdfe6ee : 0x9a968e, hx, 0.02, z + 3.0, 2.2, 0.04, 4.6); // Weg zur Tür
    const p = pine(0.9 + rnd() * 0.6, snow); p.position.set(hx + (rnd() < 0.5 ? -5 : 5), 0, z - 1.5); g.add(p);
    if (rnd() < 0.5) { const c = carDetail(pick([0x2f3b4c, 0x8a1c1c, 0xd8d8d8, 0x1d4f7a]), snow); c.position.set(hx + 9, 0, z + 2.4); c.rotation.y = 0.05; g.add(c); } }
  for (let lx = -41; lx < 40; lx += 12) { const l = streetLamp({ style: 'modern', pool: true }); l.position.set(lx, 0, z + 7.6); l.rotation.y = Math.PI / 2; g.add(l); }
  for (let i = 0; i < 14; i++) { const p = pine(1.6 + rnd(), snow); p.position.set(-45 + i * 7 + rnd() * 3, 0, z - 14 - rnd() * 6); g.add(p); }
  b.flush(g); return g; }

// ---------- Dächerlandschaft (020) ----------
export function roofscape(scene, { y = -0.0, z = -3, rows = 4, seed = 8, smoke = true, pigeons = true, church = true, ownRoof = true, slate = false } = {}) {
  reseed(seed); const g = new THREE.Group(); g.position.y = y; scene.add(g); const b = new Batch();
  // eigenes Dach (Darsteller steht drauf): flacher First bei y=0
  if (ownRoof) { const r1 = tbox(14, 0.25, 5, 0xffffff, slate ? TX.slate([7, 3]) : TX.tiles([7, 3])); r1.position.set(0, -1.15, 1.9); r1.rotation.x = 0.5; g.add(r1);
    const r2 = tbox(14, 0.25, 5, 0xffffff, slate ? TX.slate([7, 3]) : TX.tiles([7, 3])); r2.position.set(0, -1.15, -2.1); r2.rotation.x = -0.5; g.add(r2);
    b.add('box', 0x7a2a1e, 0, -0.02, -0.1, 14, 0.18, 0.4); // Firstziegel
    b.add('box', 0x6d6d6d, 0, -0.08, 0.5, 14, 0.06, 0.3); b.add('box', 0x6d6d6d, 0, -0.08, -0.7, 14, 0.06, 0.3); // Laufbretter
    b.add('box', 0x8a8f96, 4.5, 0.6, -0.4, 0.06, 1.4, 0.06, 0, { metal: 0.6 }); for (let i = 0; i < 3; i++) b.add('box', 0x8a8f96, 4.5, 0.9 + i * 0.2, -0.4, 0.9 - i * 0.2, 0.03, 0.03, 0, { metal: 0.6 }); // Antenne
    const dish = new THREE.Mesh(new THREE.SphereGeometry(0.4, 14, 8, 0, Math.PI * 2, 0, Math.PI / 3), mat(0xeeeeee, null, { metal: 0.3, rough: 0.4 })); dish.position.set(-4.2, 0.3, -0.9); dish.rotation.x = -1.1; g.add(dish); }
  const cols = [0x7a2a1e, 0x8b3a2b, 0x5a1e14, 0x3a3f48, 0x6d2a1a];
  for (let r = 0; r < rows; r++) { const zz = z - 7 - r * 8, yy = -3 - r * 1.0 + (r % 2) * 0.6; let x = -40;
    while (x < 40) { const w = 5 + rnd() * 4, hh = rnd() * 2.5; const tex = rnd() < 0.25 ? TX.slate([w / 2, 2]) : TX.tiles([w / 2, 2]); const col = rnd() < 0.25 ? 0xffffff : 0xffffff;
      for (const s of [-1, 1]) { const rf = tbox(w, 0.2, 4.6, col, tex); rf.position.set(x + w / 2, yy + hh, zz + s * 1.6); rf.rotation.x = s * 0.55; g.add(rf); }
      const body = tbox(w - 0.1, 10, 6.6, pick([0xe8dccb, 0xd9c2a6, 0xc9d3dc, 0xe3c7c0]), TX.plaster([1, 3])); body.position.set(x + w / 2, yy + hh - 6.2, zz); g.add(body);
      for (let k = 0; k < 1 + Math.floor(rnd() * 2); k++) { const cx = x + 0.8 + rnd() * (w - 1.6), cz = zz + (rnd() - 0.5) * 2; const ch = tbox(0.6, 1.4, 0.6, 0x9a4a36, TX.brick([0.5, 1])); ch.position.set(cx, yy + hh + 1.4, cz); g.add(ch); b.add('box', 0x6d2a1a, cx, yy + hh + 2.15, cz, 0.72, 0.1, 0.72);
        if (smoke && rnd() < 0.5) puffs(scene, [cx, y + yy + hh + 2.3, cz], { n: 5, color: 0xbfc3cc, size: 0.3, rise: 3, speed: 0.15, drift: [1.2, 0, 0], opacity: 0.4 }); }
      if (rnd() < 0.5) { const ax = x + rnd() * w; b.add('box', 0x6b7077, ax, yy + hh + 1.6, zz, 0.05, 1.6, 0.05, 0, { metal: 0.6 }); for (let i = 0; i < 4; i++) b.add('box', 0x6b7077, ax, yy + hh + 1.9 + i * 0.25, zz, 1.0 - i * 0.18, 0.03, 0.03, 0, { metal: 0.6 }); }
      if (rnd() < 0.4) { const dx2 = x + 1 + rnd() * (w - 2); const dm = tbox(1.2, 1.0, 1.0, 0xe8dccb, TX.plaster()); dm.position.set(dx2, yy + hh - 0.1, zz + 1.8); g.add(dm); b.add('box', rnd() < 0.5 ? 0xffc870 : 0x1c2433, dx2, yy + hh - 0.1, zz + 2.31, 0.7, 0.6, 0.03, 0, rnd() < 0.5 ? { emissive: 0xffc870, ei: 1 } : {}); }
      x += w + 0.05; } }
  if (church) { const cx = 12, cz = z - 34; const tw = tbox(4, 26, 4, 0xd9c8a8, TX.plaster([1, 6])); tw.position.set(cx, 3, cz); g.add(tw); const sp = new THREE.Mesh(new THREE.ConeGeometry(2.9, 9, 4), mat(0x2f5d50, null, { flat: true })); sp.rotation.y = Math.PI / 4; sp.position.set(cx, 20.5, cz); g.add(sp);
    const clk = new THREE.Mesh(new THREE.CircleGeometry(1.0, 24), new THREE.MeshBasicMaterial({ color: 0xfff6d8 })); clk.position.set(cx, 12, cz + 2.02); g.add(clk); b.add('box', 0x222222, cx, 12.3, cz + 2.05, 0.06, 0.7, 0.02); b.add('box', 0x222222, cx + 0.2, 12, cz + 2.05, 0.45, 0.06, 0.02); }
  b.flush(g);
  if (pigeons) { const birds = []; for (let i = 0; i < 6; i++) { const p = pigeon(); p.position.set(-6 + i * 0.5 + (i > 2 ? 2 : 0), 0.1, -0.1); p.rotation.y = rnd() * 6; g.add(p); birds.push(p); }
    scene.userData.tickers.push((t) => birds.forEach((p, i) => { p.userData.head.rotation.x = Math.max(0, Math.sin(t * 3 + i * 2)) * 0.8; p.position.x = -6 + i * 0.5 + (i > 2 ? 2 : 0) + Math.sin(t * 0.5 + i) * 0.15; })); }
  W.birds(scene, 5, [0, 12, -25]);
  return g; }
export function pigeon() { const g = new THREE.Group(); const body = W.ball(0.14, 0x8d939c, 1); body.scale.set(1, 0.85, 1.4); body.position.y = 0.14; g.add(body);
  const head = new THREE.Group(); head.position.set(0, 0.26, 0.15); g.add(head); head.add(W.ball(0.08, 0x6b7280, 1)); const beak = W.box(0.03, 0.03, 0.07, 0xe0a030); beak.position.set(0, -0.01, 0.09); head.add(beak);
  const neck = W.ball(0.07, 0x5f8f7a, 0); neck.position.set(0, 0.2, 0.1); g.add(neck); const tail = W.box(0.12, 0.03, 0.18, 0x5c626b); tail.position.set(0, 0.12, -0.2); tail.rotation.x = -0.3; g.add(tail);
  g.userData.head = head; return g; }

// ---------- lebendige Figuren: Blinzeln + Atmen (wird in index.html nach dem Aufbau jeder Einstellung angemeldet) ----------
export function animatePeople(scene) { const ppl = []; scene.traverse((o) => { if (o.userData && o.userData.eyes && o.userData.torso) ppl.push(o); });
  scene.userData.tickers.push((t) => ppl.forEach((p, i) => { const u = p.userData; const ph = (t * 0.29 + i * 0.37) % 1; const s = ph < 0.03 ? 0.12 : 1; u.eyes.forEach((e) => { e.scale.y = s; });
    u.torso.scale.set(1 + Math.sin(t * 2.2 + i) * 0.008, 1 + Math.sin(t * 2.2 + i) * 0.014, 1); })); }
