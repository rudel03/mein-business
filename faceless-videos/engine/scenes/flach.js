// 2D-Flach-Look (Referenz motivation/10, 18.12.2026, Inhaber: „2D-Animation genau wie in diesem Referenzvideo, so schön animiert“).
// Alles liegt flach auf der Ebene z ≈ 0, Kamera schaut frontal (wirkt wie 2D-Motion-Design):
//  - schwarzer Raum, feines Punkt-Raster, weiche Lichtkegel von oben, gestrichelte Bodenlinie
//  - flache weiße Figur (Kreis-Kopf + abgerundeter Körper + Stummel-Arm), gestrichelte Ellipse am Boden
//  - dünne weiße Linien-Grafik (Monitor, Tisch, Fenster, Kalender-Kacheln, Achsen, Kurven), gesperrte Mini-Titel über großen Zahlen
//  - Glow über Bloom, Bewegung: elastisches Pop-In, Zählwerke, Gleiten, Arm-/Körper-Animation – keine Überblendungen
// Koordinaten: Kamera z = 10 (FOV 55) → Bild ≈ 5,9 breit × 10,4 hoch. Oberes Drittel (y > CY + 1) bleibt für die Untertitel frei.
import * as THREE from 'three';
import { c01, lerp, out3, ease, txt, title, P, A } from './spielstand.js';

export const W = 0xf2f2f2, G = 0x7d7d86, D = 0x2c2c33, BG = 0x0a0a0c;
export const GROUND = -3.0;           // Bodenlinie (Welt-y)
export const flat = (c = W, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, toneMapped: false, depthWrite: o >= 1 });
export const mesh = (geo, c = W, o = 1) => new THREE.Mesh(geo, flat(c, o));
export const at = (o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); return o; };
export const md1 = (x) => ((x % 1) + 1) % 1;
export const back = (k) => { k = c01(k); const s = 1.7; return 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); }; // Ease-out mit Überschwinger

// ---------- Formen ----------
function rrShape(w, h, r) { const s = new THREE.Shape(); const x = -w / 2, y = -h / 2; r = Math.min(r, w / 2, h / 2);
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; }
export function fillRect(w, h, r = 0.04, c = W, o = 1) { return mesh(new THREE.ShapeGeometry(rrShape(w, h, r), 6), c, o); }
export function outline(w, h, r = 0.08, t = 0.035, c = W, o = 1) { // Rahmen als Fläche mit Loch (scharf, gleich dick)
  const s = rrShape(w, h, r); s.holes.push(rrShape(w - 2 * t, h - 2 * t, Math.max(0.005, r - t))); return mesh(new THREE.ShapeGeometry(s, 6), c, o); }
export function panel(w, h, { r = 0.1, t = 0.035, c = W, fill = 0x111114 } = {}) { const g = new THREE.Group(); g.add(outline(w, h, r, t, c)); g.add(at(fillRect(w - t, h - t, r, fill, 0.96), 0, 0, -0.01)); return g; }
export function disc(r, c = W, o = 1) { return mesh(new THREE.CircleGeometry(r, 48), c, o); }
export function ringF(r, t = 0.03, c = W, o = 1) { return mesh(new THREE.RingGeometry(r - t, r, 64), c, o); }
export function seg(x0, y0, x1, y1, t = 0.035, c = W, o = 1) { const L = Math.hypot(x1 - x0, y1 - y0); const m = fillRect(L + t, t, t / 2, c, o); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0); m.rotation.z = Math.atan2(y1 - y0, x1 - x0); return m; }
export function dashLine(x0, x1, y, { dash = 0.16, gap = 0.12, t = 0.022, c = G, o = 1 } = {}) { const g = new THREE.Group(); for (let x = x0; x < x1; x += dash + gap) g.add(at(fillRect(Math.min(dash, x1 - x), t, 0.004, c, o), x + Math.min(dash, x1 - x) / 2, y, 0)); return g; }
export function dashEllipse(rx, ry, { n = 22, t = 0.018, c = G, o = 0.9 } = {}) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + 0.55) / n * Math.PI * 2;
    g.add(seg(Math.cos(a0) * rx, Math.sin(a0) * ry, Math.cos(a1) * rx, Math.sin(a1) * ry, t, c, o)); } return g; }
// gezeichnete Linie durch Punkte: userData.draw(k) zeigt nur den Anfang (0…1) → Linie „wächst“
export function path(pts, { t = 0.04, c = W, o = 1 } = {}) { const g = new THREE.Group(); const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const segs = []; for (let i = 1; i < pts.length; i++) { const m = seg(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], t, c, o); g.add(m); segs.push(m); }
  g.userData = { len: L[L.length - 1], draw: (k) => { const lim = k * L[L.length - 1]; segs.forEach((m, i) => { const a = L[i], b = L[i + 1]; if (lim <= a) { m.visible = false; return; } m.visible = true;
      const f = Math.min(1, (lim - a) / (b - a)); const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]; const xe = lerp(x0, x1, f), ye = lerp(y0, y1, f); m.scale.x = Math.max(0.001, f);
      m.position.set((x0 + xe) / 2, (y0 + ye) / 2, 0); }); },
    tip: (k) => { const lim = c01(k) * L[L.length - 1]; for (let i = 1; i < L.length; i++) if (lim <= L[i]) { const f = (lim - L[i - 1]) / (L[i] - L[i - 1]); return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; } return pts[pts.length - 1]; } };
  return g; }

// ---------- Raum ----------
function radialTex(inner = 1, outer = 0) { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d'); const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, `rgba(255,255,255,${inner})`); gr.addColorStop(1, `rgba(255,255,255,${outer})`); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(cv); return t; }
function coneTex() { const cv = document.createElement('canvas'); cv.width = 128; cv.height = 512; const g = cv.getContext('2d');
  const gv = g.createLinearGradient(0, 0, 0, 512); gv.addColorStop(0, 'rgba(255,255,255,0.0)'); gv.addColorStop(0.15, 'rgba(255,255,255,0.9)'); gv.addColorStop(1, 'rgba(255,255,255,0.25)'); g.fillStyle = gv; g.fillRect(0, 0, 128, 512);
  g.globalCompositeOperation = 'destination-in'; const gh = g.createLinearGradient(0, 0, 128, 0); gh.addColorStop(0, 'rgba(0,0,0,0)'); gh.addColorStop(0.5, 'rgba(0,0,0,1)'); gh.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gh; g.fillRect(0, 0, 128, 512);
  return new THREE.CanvasTexture(cv); }
let _rt = null, _ct = null;
export function glowSpot(r = 2, o = 0.12, c = W) { _rt = _rt || radialTex(); const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: _rt, color: c, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); return m; }
// Lichtkegel von oben auf (x, yBoden); userData.set(o)
export function cone(x, yTop, yBot, wTop = 0.6, wBot = 3.2, o = 0.09) { _ct = _ct || coneTex(); const h = yTop - yBot; const geo = new THREE.BufferGeometry();
  const v = new Float32Array([-wTop / 2, h / 2, 0, wTop / 2, h / 2, 0, -wBot / 2, -h / 2, 0, wBot / 2, -h / 2, 0]); geo.setAttribute('position', new THREE.BufferAttribute(v, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 1, 1, 1, 0, 0, 1, 0]), 2)); geo.setIndex([0, 2, 1, 1, 2, 3]);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: _ct, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
  m.position.set(x, (yTop + yBot) / 2, -0.5); m.userData.set = (oo) => { m.material.opacity = oo; }; return m; }
// Grundraum: Hintergrund, Punkt-Raster, Bodenlinie, Lichtkegel. Gibt { cones } zurück.
export function room(s, { spots = [0], dots = true, floor = true, cy = 0, spotO = 0.085, wide = 16 } = {}) {
  s.background = new THREE.Color(BG); s.fog = null; s.children.filter((o) => o.isLight).forEach((o) => { o.intensity = 0; });
  if (dots) { const p = []; for (let x = -wide; x <= wide; x += 0.42) for (let y = -9; y <= 12; y += 0.42) p.push(x, y + cy, -1);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    s.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x3a3a44, size: 2.2, sizeAttenuation: false, toneMapped: false }))); }
  if (floor) s.add(dashLine(-wide, wide, GROUND, { c: 0x6a6a74, t: 0.02, dash: 0.2, gap: 0.14 }));
  const cones = spots.map((x) => { const c = cone(x, GROUND + 11, GROUND, 0.5, 3.4, spotO); s.add(c); const gl = at(glowSpot(1.8, 0.07), x, GROUND + 0.6, -0.6); s.add(gl); c.userData.glow = gl; return c; });
  return { cones };
}

// ---------- Figur (flach) ----------
// p.userData: head, body, arm (rechter Stummel-Arm vor dem Körper), armB (hinterer Arm, meist verborgen), shadow (gestrichelte Ellipse), set(pose…)
// Blickrichtung über scale.x = ±1. Höhe ≈ 1,75 (Kopf oben bei y ≈ 1,6 über dem Boden).
export function figure({ c = W, s = 1, o = 1 } = {}) {
  const p = new THREE.Group(); const root = new THREE.Group(); p.add(root);
  const bsh = new THREE.Shape(); const bw = 0.82, bh = 0.95; bsh.moveTo(-bw / 2, 0); bsh.lineTo(bw / 2, 0); bsh.lineTo(bw / 2, bh - 0.36); bsh.quadraticCurveTo(bw / 2, bh, 0.05, bh);
  bsh.lineTo(-0.05, bh); bsh.quadraticCurveTo(-bw / 2, bh, -bw / 2, bh - 0.36); bsh.lineTo(-bw / 2, 0);
  const body = mesh(new THREE.ShapeGeometry(bsh, 12), c, o); root.add(body);
  const head = at(disc(0.29, c, o), 0, bh + 0.36, 0.01); root.add(head);
  const mkArm = (z, col) => { const a = new THREE.Group(); a.position.set(0.12, bh - 0.17, z); const m = fillRect(0.66, 0.17, 0.085, col, o); m.position.x = 0.3; a.add(m); return a; };
  const arm = mkArm(0.03, c); root.add(arm); const armB = mkArm(-0.02, 0xbdbdc4); armB.visible = false; root.add(armB);
  // Kontur-Glanz: dünne dunkle Linie trennt Arm vom Körper
  const sh = dashEllipse(0.62, 0.11); sh.position.set(0, 0.0, -0.05); p.add(sh);
  p.scale.setScalar(s);
  p.userData = { root, body, head, arm, armB, shadow: sh, base: s };
  setArm(p, -1.25); return p;
}
// Arm-Winkel (Rad, 0 = waagerecht nach vorn, + = hoch, -1,3 ≈ hängt)
export function setArm(p, a, b) { p.userData.arm.rotation.z = a; if (b !== undefined) { p.userData.armB.visible = true; p.userData.armB.rotation.z = b; } }
export function stand(p, t, k = 1) { const u = p.userData; u.root.position.y = 0; u.root.rotation.z = 0; u.root.scale.set(1, 1 + Math.sin(t * 2.4) * 0.012 * k, 1); u.head.position.x = 0; }
// Gehen: wippen + leichtes Neigen; x-Verschiebung macht der Aufrufer
export function walk(p, t, f = 2.2, k = 1) { const u = p.userData; const ph = t * f * Math.PI * 2; u.root.position.y = Math.abs(Math.sin(ph)) * 0.07 * k; u.root.rotation.z = -0.06 * k; u.root.scale.set(1, 1, 1);
  u.arm.rotation.z = -1.25 + Math.sin(ph) * 0.35 * k; }
// Zusammensacken (k 0…1): Körper staucht, Kopf sinkt, Arm hängt
export function sag(p, k) { const u = p.userData; u.root.scale.set(1 + 0.05 * k, 1 - 0.1 * k, 1); u.head.position.x = 0.12 * k; u.root.rotation.z = -0.12 * k; u.arm.rotation.z = lerp(u.arm.rotation.z, -1.45, k); }
// Jubeln/Hüpfen
export function hop(p, t, k = 1, f = 2.6) { const u = p.userData; u.root.position.y = Math.max(0, Math.sin(t * f * Math.PI * 2)) * 0.22 * k; u.arm.rotation.z = lerp(-1.25, 1.25 + Math.sin(t * 14) * 0.15, k); }
// Klatschen (kleine Figuren): Arm wippt
export function clap(p, t, k = 1, ph = 0) { const u = p.userData; u.arm.rotation.z = lerp(-1.25, 0.25 + Math.sin(t * 22 + ph) * 0.4, k); u.root.position.y = Math.abs(Math.sin(t * 11 + ph)) * 0.05 * k; }
// Tippen am Tisch: Arm nach vorn, kleine Bewegung
export function type(p, t, k = 1) { const u = p.userData; u.arm.rotation.z = lerp(-1.25, 0.05 + Math.sin(t * 18) * 0.06, k); u.root.position.y = 0; }
// Figur mit Ein-/Ausblenden (alle Materialien)
export function opa(o, v) { o.traverse((m) => { if (m.material) { m.material.transparent = true; m.material.opacity = v; m.material.depthWrite = false; } }); o.visible = v > 0.003; }

// ---------- Möbel & Geräte (Linien) ----------
export function desk(w = 2.2, h = 1.05) { const g = new THREE.Group(); g.add(at(fillRect(w, 0.06, 0.02), 0, h, 0)); g.add(at(fillRect(0.05, h, 0.01), -w / 2 + 0.12, h / 2, 0)); g.add(at(fillRect(0.05, h, 0.01), w / 2 - 0.12, h / 2, 0)); return g; }
// Monitor: Rahmen + dunkle Fläche + Fuß; userData.screen = Gruppe für Inhalt (Ursprung = Bildmitte), sw/sh = Bildgröße
export function monitor(w = 1.6, h = 1.05) { const g = new THREE.Group(); const fr = panel(w, h, { r: 0.09, t: 0.04, fill: 0x16161a }); fr.position.y = h / 2 + 0.2; g.add(fr);
  g.add(at(fillRect(0.08, 0.2, 0.01), 0, 0.1, 0)); g.add(at(fillRect(0.5, 0.05, 0.02), 0, 0.02, 0)); const sc = new THREE.Group(); sc.position.set(0, h / 2 + 0.2, 0.02); g.add(sc);
  g.userData = { screen: sc, sw: w - 0.16, sh: h - 0.16, frame: fr }; return g; }
// Inhalt „Schnitt-Programm“: Abspiel-Feld + Spuren-Balken
export function editorUI(sw, sh, seed = 1) { const g = new THREE.Group(); const pv = at(fillRect(sw * 0.5, sh * 0.42, 0.03, 0x34343c), 0, sh * 0.2, 0); g.add(pv); const pl = at(playIcon(0.09), 0, sh * 0.2, 0.01); g.add(pl);
  let r = seed; const rn = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (let row = 0; row < 3; row++) { let x = -sw / 2 + 0.08; const y = -sh * 0.12 - row * 0.11; while (x < sw / 2 - 0.15) { const w = 0.12 + rn() * 0.3; g.add(at(fillRect(Math.min(w, sw / 2 - 0.08 - x), 0.07, 0.01, row === 1 ? 0x9a9aa4 : 0x5d5d66), x + w / 2, y, 0)); x += w + 0.04; } }
  return g; }
export function playIcon(r = 0.1, c = W) { const g = new THREE.Group(); g.add(ringF(r, r * 0.16, c)); const s = new THREE.Shape(); s.moveTo(-r * 0.3, -r * 0.4); s.lineTo(r * 0.45, 0); s.lineTo(-r * 0.3, r * 0.4); g.add(mesh(new THREE.ShapeGeometry(s), c)); return g; }
export function windowF(w = 1.1, h = 1.1) { const g = new THREE.Group(); g.add(outline(w, h, 0.02, 0.035)); g.add(fillRect(0.035, h, 0)); g.add(fillRect(w, 0.035, 0)); return g; }
export function phoneF(w = 0.42, h = 0.78) { const g = new THREE.Group(); g.add(panel(w, h, { r: 0.07, t: 0.03 })); g.add(at(fillRect(w * 0.3, 0.025, 0.01, G), 0, h / 2 - 0.07, 0.01)); return g; }
// Kachel (Video-/Tages-Kachel): Rahmen, Inhalt = Play-Icon oder Text
export function tile(w = 0.5, h = 0.36, content = 'play') { const g = new THREE.Group(); g.add(panel(w, h, { r: 0.04, t: 0.022, fill: 0x18181c }));
  if (content === 'play') g.add(at(playIcon(Math.min(w, h) * 0.22), 0, 0, 0.01)); else if (content) g.add(at(txt(content, { h: h * 0.32, weight: 800, glow: 0 }), 0, 0, 0.01)); return g; }
export function checkF(s = 0.3, c = W, t = 0.05) { const g = new THREE.Group(); g.add(seg(-0.3 * s, 0, -0.08 * s, -0.22 * s, t, c)); g.add(seg(-0.08 * s, -0.22 * s, 0.34 * s, 0.26 * s, t, c)); return g; }
export function crossF(s = 0.3, c = W, t = 0.05) { const g = new THREE.Group(); g.add(seg(-s / 2, -s / 2, s / 2, s / 2, t, c)); g.add(seg(-s / 2, s / 2, s / 2, -s / 2, t, c)); return g; }
// Mini-Titel (gesperrt, grau) + große Zahl; userData.set(v)
export function stat(name, fmt = (v) => String(v), { h = 0.62, c = W } = {}) { const g = new THREE.Group(); const tl = title(name, h * 0.2, 0xb0b0b8); tl.position.y = h * 0.78; g.add(tl);
  let last = null, m = null; g.userData.set = (v) => { const s = fmt(v); if (s === last) return; last = s; if (m) { g.remove(m); m.geometry.dispose(); m.material.map.dispose(); m.material.dispose(); } m = txt(s, { h, color: c, weight: 900, glow: 6 }); g.add(m); };
  return g; }
export const label = (t, h = 0.15, c = 0xd8d8de) => title(t, h, c);
export const big = (t, h = 0.5, c = W) => txt(t, { h, color: c, weight: 900, glow: 6 });
// Konfetti/Papierfetzen: n flache Rechtecke, fallen + drehen; userData.tick(t)
export function confetti(n = 40, { x = [-2.5, 2.5], y0 = 4, seed = 3, c = W } = {}) { const g = new THREE.Group(); let r = seed; const rn = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const it = []; for (let i = 0; i < n; i++) { const m = fillRect(0.09 + rn() * 0.08, 0.05, 0.01, c, 0.9); g.add(m); it.push({ m, x: lerp(x[0], x[1], rn()), v: 1.6 + rn() * 1.6, d: rn() * 0.6, sp: (rn() - 0.5) * 9, ph: rn() * 6 }); }
  g.userData.tick = (t) => it.forEach((o) => { const tt = Math.max(0, t - o.d); o.m.visible = t > o.d; o.m.position.set(o.x + Math.sin(tt * 3 + o.ph) * 0.15, y0 - tt * o.v, 0.05); o.m.rotation.z = tt * o.sp; }); return g; }
export { P, A, c01, lerp, out3, ease, txt, title };
