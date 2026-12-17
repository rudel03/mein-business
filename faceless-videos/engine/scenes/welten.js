// Welten-Baukasten für „Motivation 2.0“ (Inhaber 17.12.2026: „die Bühne ist immer gleich … es soll dynamisch sein, Szenenwechsel, spektakulär“).
// Jede Einstellung = eigene Welt (Himmel, Licht, Boden, Wetter). Hier liegen die wiederverwendbaren Teile:
// Hintergrund/Licht, Blitz-Fläche vor der Kamera, Partikel (Regen, Wind, Speed-Linien), Sterne, Wolken, Handy mit scrollendem Feed,
// Couch, Akku, Laptop, Kalenderblätter, Stadt-Fenster, Lichtkegel und neue Posen (liegen, sitzen, knien, klettern, rennen).
import * as THREE from 'three';
import { c01, lerp, out3, ease, WHITE, GREY, YEL, RED, txt, basic, pts2, rrectPts, reset, walkPose } from './spielstand.js';
import { polyline } from './einprozent.js';

export const SKIN = 0xe4d8cc;
export const S = (c, r = 0.6, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, ...o });
export const glowM = (c, op = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: op < 1, opacity: op, toneMapped: false });
export const add = (s, o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); s.add(o); return o; };
export const box = (w, h, d, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.castShadow = true; o.receiveShadow = true; return o; };
export const CAM = (camera, px, py, pz, lx, ly, lz) => { camera.position.set(px, py, pz); camera.lookAt(lx, ly, lz); };
export const camLerp = (camera, k, p0, p1, l0, l1) => CAM(camera, lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k), lerp(p0[2], p1[2], k), lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k), lerp(l0[2], l1[2], k));
export function shake(camera, t, t0, amp = 0.06, len = 0.35) { const k = c01(1 - (t - t0) / len); if (t < t0 || k <= 0) return; camera.position.x += Math.sin(t * 73) * amp * k; camera.position.y += Math.cos(t * 61) * amp * k; }
export function rnd(seed = 7) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

// ---------- Hintergrund & Licht ----------
export function amb(s, v, col) { s.children.forEach((o) => { if (o.isAmbientLight) { o.intensity = v; if (col !== undefined) o.color.setHex(col); } }); }
export function grad(s, stops) { const cv = document.createElement('canvas'); cv.width = 4; cv.height = 512; const g = cv.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 512);
  stops.forEach(([p, c]) => gr.addColorStop(p, c)); g.fillStyle = gr; g.fillRect(0, 0, 4, 512); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; s.background = t; return t; }
export function ground(s, color, rough = 0.8, size = 80, extra = {}) { const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), S(color, rough, extra)); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; s.add(m); return m; }
export function shadowed(L, size = 1024, ext = 6) { L.castShadow = true; L.shadow.mapSize.set(size, size); L.shadow.bias = -0.0006; L.shadow.radius = 4;
  if (L.isDirectionalLight) { const c = L.shadow.camera; c.left = -ext; c.right = ext; c.top = ext; c.bottom = -ext; c.near = 0.5; c.far = 60; } return L; }
export function dirLight(s, col, int, p, tgt = [0, 0, 0], shadow = false, ext = 6) { const L = new THREE.DirectionalLight(col, int); L.position.set(...p); L.target.position.set(...tgt); if (shadow) shadowed(L, 1024, ext); s.add(L, L.target); return L; }
// Fläche direkt vor der Kamera: Blitz / Weiß- oder Gold-Flash / Abblende
export function flashPlane(s, col = 0xffffff) { const m = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, toneMapped: false, depthTest: false, depthWrite: false, fog: false }));
  m.renderOrder = 999; m.frustumCulled = false; s.add(m); const dir = new THREE.Vector3();
  m.userData.set = (camera, o, c) => { dir.set(0, 0, -1).applyQuaternion(camera.quaternion); m.position.copy(camera.position).addScaledVector(dir, 0.4); m.quaternion.copy(camera.quaternion); m.material.opacity = c01(o); m.visible = o > 0.003; if (c !== undefined) m.material.color.setHex(c); };
  return m; }
export const flick = (x) => x < 0 ? 0 : x < 0.07 ? 1 : x < 0.13 ? 0.15 : x < 0.32 ? 0.1 + 0.9 * (1 - (x - 0.13) / 0.19) : Math.max(0.1, 0.3 * Math.exp(-(x - 0.32) * 3)); // Blitz-Verlauf
function coneTex() { const cv = document.createElement('canvas'); cv.width = 2; cv.height = 256; const g = cv.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, 'rgba(255,255,255,0.03)'); gr.addColorStop(1, 'rgba(255,255,255,1)'); g.fillStyle = gr; g.fillRect(0, 0, 2, 256); return new THREE.CanvasTexture(cv); }
// sichtbarer Lichtkegel von top nach bot
export function lightCone(s, top, bot, r, col = 0xffffff, op = 0.05) { const m = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 40, 1, true), new THREE.MeshBasicMaterial({ color: col, map: coneTex(), transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false }));
  const a = new THREE.Vector3(...top), b = new THREE.Vector3(...bot); const d = a.distanceTo(b); m.scale.set(r, d, r); m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), a.clone().sub(b).normalize()); s.add(m); return m; }

// ---------- Partikel ----------
// Striche, die sich mit vel durch eine Kiste bewegen (Regen, Sturm, Speed-Linien, aufsteigende Funken). tick(t, k) – k blendet aus/ein.
export function streaks(s, { n = 400, box: bx = [[-4, 4], [-1, 8], [-4, 2]], len = 0.5, th = 0.012, color = 0xaab8d0, op = 0.5, vel = [0, -12, 0], seed = 7 } = {}) {
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(th, len, th), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, toneMapped: false, depthWrite: false }), n);
  im.frustumCulled = false; s.add(im); const r = rnd(seed); const base = []; for (let i = 0; i < n; i++) base.push([r(), r(), r(), 0.7 + r() * 0.6]);
  const v = new THREE.Vector3(...vel); const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize());
  const M = new THREE.Matrix4(), P = new THREE.Vector3(), Sc = new THREE.Vector3(1, 1, 1); const span = bx.map(([a, b]) => b - a);
  const md = (x, m) => ((x % m) + m) % m;
  const tick = (t, k = 1) => { im.visible = k > 0.01; im.material.opacity = op * c01(k);
    for (let i = 0; i < n; i++) { const [a, b, c, sp] = base[i]; P.set(bx[0][0] + md(a * span[0] + v.x * sp * t, span[0]), bx[1][0] + md(b * span[1] + v.y * sp * t, span[1]), bx[2][0] + md(c * span[2] + v.z * sp * t, span[2]));
      M.compose(P, q, Sc); im.setMatrixAt(i, M); } im.instanceMatrix.needsUpdate = true; };
  tick(0); return { im, tick };
}
export function stars(s, n = 900, R = 45, size = 1.8, seed = 3) { const r = rnd(seed); const p = [];
  for (let i = 0; i < n; i++) { const th = r() * Math.PI * 2, ph = Math.acos(r() * 1.6 - 0.6); p.push(R * Math.sin(ph) * Math.cos(th), R * Math.cos(ph) * 0.9 + 4, -Math.abs(R * Math.sin(ph) * Math.sin(th)) - 6); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size, sizeAttenuation: false, toneMapped: false, fog: false, transparent: true, opacity: 0.85 })); s.add(pts); return pts; }
export function clouds(s, { n = 120, R = 16, y = 0, col = 0xffe9e2, seed = 5, emissive = 0x5a3a40 } = {}) { const r = rnd(seed); const g = new THREE.Group(); const geo = new THREE.SphereGeometry(1, 14, 10);
  const m = S(col, 1.0, { emissive, emissiveIntensity: 0.6 });
  for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, d = 1.5 + Math.sqrt(r()) * R; const o = new THREE.Mesh(geo, m); const sc = 0.7 + r() * 1.3;
    o.scale.set(sc * 1.6, sc * 0.45, sc * 1.2); o.position.set(Math.cos(a) * d, y + (r() - 0.5) * 0.6, Math.sin(a) * d - 2); g.add(o); } s.add(g); return g; }
export function sunDisc(s, pos, r = 3, col = 0xffe2a0) { const g = new THREE.Group(); const d = new THREE.Mesh(new THREE.CircleGeometry(r, 64), glowM(col)); g.add(d);
  const h = new THREE.Mesh(new THREE.CircleGeometry(r * 2.6, 64), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.12, toneMapped: false, depthWrite: false })); h.position.z = -0.1; g.add(h);
  const rays = []; for (let i = 0; i < 12; i++) { const ry = new THREE.Mesh(new THREE.PlaneGeometry(r * 0.25, r * 9), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, toneMapped: false, depthWrite: false }));
    const piv = new THREE.Group(); piv.rotation.z = i / 12 * Math.PI * 2; ry.position.y = r * 4.5; piv.add(ry); g.add(piv); rays.push(piv); }
  g.position.set(...pos); s.add(g); g.userData.tick = (t) => { rays.forEach((p, i) => (p.rotation.z = i / 12 * Math.PI * 2 + t * 0.08)); h.scale.setScalar(1 + Math.sin(t * 1.3) * 0.04); }; return g; }

// ---------- Texturen ----------
function canvasTex(w, h, draw) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const HUES = ['#3d5a8a', '#7a4a7e', '#b8683c', '#3f7f6e', '#8a3d4f', '#5a5f9e', '#a08a3a'];
// Handy-Feed (Kacheln, Kreise, Herzen), oben/unten nahtlos wiederholbar
export function feedTex(seed = 4) { const r = rnd(seed); const t = canvasTex(512, 2048, (g, w, h) => { g.fillStyle = '#0f1016'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 512) { g.fillStyle = '#c9cbd6'; g.beginPath(); g.arc(46, y + 40, 20, 0, 7); g.fill(); g.fillStyle = '#5c5f6e'; g.fillRect(80, y + 28, 170, 12); g.fillRect(80, y + 48, 100, 10);
    g.fillStyle = HUES[Math.floor(r() * HUES.length)]; g.fillRect(16, y + 78, w - 32, 340); g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.arc(w * (0.3 + r() * 0.4), y + 200 + r() * 120, 60 + r() * 50, 0, 7); g.fill();
    g.fillStyle = '#ff5d73'; g.font = '700 40px sans-serif'; g.fillText('♥', 20, y + 470); g.fillStyle = '#8d90a0'; g.fillRect(80, y + 448, 120, 12); g.fillRect(230, y + 448, 70, 12); } });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 0.42); return t; }
// Handy-Karte für den Tunnel (Rahmen + Inhalt), optional mit rotem „NICHT JETZT“-Stempel
export function cardTex(stamp = false, seed = 9, words = ['NICHT', 'JETZT']) { const r = rnd(seed); return canvasTex(256, 460, (g, w, h) => { g.fillStyle = '#0c0d12'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d8dae4'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12);
  g.fillStyle = HUES[Math.floor(r() * HUES.length)]; g.fillRect(22, 60, w - 44, 220); g.fillStyle = '#6a6d7c'; g.fillRect(22, 300, 150, 14); g.fillRect(22, 326, 100, 12); g.fillStyle = '#c9cbd6'; g.beginPath(); g.arc(36, 36, 13, 0, 7); g.fill();
  if (stamp) { g.save(); g.translate(w / 2, h / 2); g.rotate(-0.35); g.strokeStyle = '#ff4d5e'; g.lineWidth = 9; g.strokeRect(-112, -42, 224, 84); g.fillStyle = '#ff4d5e'; g.font = '900 42px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(words[0], 0, -16); g.fillText(words[1], 0, 22); g.restore(); } }); }
export function calTex(day, month = 'DEZ') { return canvasTex(256, 300, (g, w, h) => { g.fillStyle = '#f3f1ec'; g.fillRect(0, 0, w, h); g.fillStyle = '#d63a48'; g.fillRect(0, 0, w, 70);
  g.fillStyle = '#ffffff'; g.font = '800 40px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(month, w / 2, 37);
  g.fillStyle = '#1c1c22'; g.font = '900 150px Inter, sans-serif'; g.fillText(String(day), w / 2, 185); }); }
export function cityTex(seed = 2) { const r = rnd(seed); return canvasTex(1024, 640, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#050816'); gr.addColorStop(1, '#1a2244'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#e8ecff'; g.beginPath(); g.arc(800, 120, 38, 0, 7); g.fill();
  for (let x = 0; x < w;) { const bw = 50 + r() * 110, bh = 140 + r() * 380; g.fillStyle = '#0a0d1c'; g.fillRect(x, h - bh, bw, bh);
    for (let wy = h - bh + 14; wy < h - 10; wy += 22) for (let wx = x + 8; wx < x + bw - 12; wx += 18) if (r() < 0.28) { g.fillStyle = r() < 0.8 ? '#ffd98a' : '#9fc6ff'; g.fillRect(wx, wy, 8, 11); }
    x += bw + 4; } }); }

// ---------- Objekte ----------
// Handy: Gehäuse + Bildschirm mit scrollendem Feed. userData.scroll(off), userData.screen
export function phone(scale = 1) { const g = new THREE.Group(); const body = box(1.0, 2.0, 0.1, S(0x17171c, 0.3)); g.add(body);
  const tex = feedTex(); const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 1.9), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, color: 0xdde4ff })); scr.position.z = 0.052; g.add(scr);
  const notch = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.05), glowM(0x000000)); notch.position.set(0, 0.9, 0.054); g.add(notch);
  g.scale.setScalar(scale); g.userData = { tex, screen: scr, scroll: (o) => { tex.offset.y = ((o % 1) + 1) % 1; } }; return g; }
export function couch(col = 0x3b3f52) { const g = new THREE.Group(); const m = S(col, 0.92); g.add(add(new THREE.Group(), box(2.0, 0.45, 0.9, m), 0, 0.225, 0));
  g.add(add(new THREE.Group(), box(2.0, 0.8, 0.25, m), 0, 0.62, -0.45)); for (const x of [-1.1, 1.1]) g.add(add(new THREE.Group(), box(0.22, 0.62, 0.92, m), x, 0.31, 0));
  for (const x of [-0.5, 0.5]) g.add(add(new THREE.Group(), box(0.92, 0.12, 0.75, S(new THREE.Color(col).multiplyScalar(1.15).getHex(), 0.95)), x, 0.5, 0.05)); return g; }
export function battery(w = 0.7, h = 0.34) { const g = new THREE.Group(); g.add(polyline(rrectPts(w, h, 0.07, 5), WHITE, 0.022)); const nub = new THREE.Mesh(new THREE.BoxGeometry(0.05, h * 0.4, 0.03), basic(WHITE)); nub.position.x = w / 2 + 0.04; g.add(nub);
  const fill = new THREE.Mesh(new THREE.BoxGeometry(1, h - 0.1, 0.02), basic(WHITE)); g.add(fill);
  g.userData.set = (k, col) => { const L = Math.max(0.0001, (w - 0.1) * c01(k)); fill.scale.x = L; fill.position.x = -w / 2 + 0.05 + L / 2; if (col !== undefined) fill.material.color.setHex(col); }; g.userData.set(1); return g; }
export function laptop(scale = 1) { const g = new THREE.Group(); const m = S(0xc9cad2, 0.35); const base = box(0.52, 0.03, 0.36, m); g.add(base);
  const lid = new THREE.Group(); lid.position.set(0, 0.015, -0.18); g.add(lid); const back = box(0.52, 0.34, 0.02, m); back.position.y = 0.17; lid.add(back);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.47, 0.29), glowM(0x8fb4dc)); scr.position.set(0, 0.17, 0.011); lid.add(scr);
  for (let i = 0; i < 5; i++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(i ? 0.3 - (i % 2) * 0.08 : 0.2, 0.018), glowM(0x2a3550)); l.position.set(-0.08 + (i ? 0.03 - (i % 2) * 0.04 : -0.02), 0.08 - i * 0.04, 0.0012); scr.add(l); }
  const kb = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.2), S(0x3a3b42, 0.6)); kb.rotation.x = -Math.PI / 2; kb.position.set(0, 0.016, -0.02); g.add(kb);
  g.userData = { screen: scr, open: (k) => { lid.rotation.x = lerp(-Math.PI / 2 + 0.03, 0.22, k); scr.visible = k > 0.35; } }; g.userData.open(0); g.scale.setScalar(scale); return g; }
export function barbell() { const g = new THREE.Group(); const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 2.3, 12), S(0xa4a4ac, 0.25, { metalness: 0.7 })); bar.rotation.z = Math.PI / 2; g.add(bar);
  for (const sx of [-1, 1]) for (const [x, r] of [[0.78, 0.38], [0.9, 0.3]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.09, 36), S(0x232328, 0.6)); p.rotation.z = Math.PI / 2; p.position.x = sx * x; p.castShadow = true; g.add(p); }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return g; }
// Text, dessen linke Kante fest steht (für Tipp-Animationen): mehrere Fassungen, eine sichtbar
export function typer(parent, text, { h = 0.16, color = WHITE, glow = 0, x = 0, y = 0, z = 0, cursor = YEL } = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); const parts = [];
  for (let i = 1; i <= text.length; i++) { if (text[i - 1] === ' ' && i < text.length) { parts.push(null); continue; } const m = txt(text.slice(0, i), { h, color, glow }); const W = m.geometry.parameters.width; m.position.x = W / 2 - 0.3 * h; m.visible = false; g.add(m); parts.push(m); }
  const cur = new THREE.Mesh(new THREE.BoxGeometry(0.022, h * 1.25, 0.01), basic(cursor)); g.add(cur);
  g.userData.set = (n, t) => { n = Math.max(0, Math.min(text.length, Math.floor(n))); let shown = null; for (let i = n; i >= 1; i--) if (parts[i - 1]) { shown = parts[i - 1]; break; }
    parts.forEach((p) => p && (p.visible = p === shown)); const W = shown ? shown.geometry.parameters.width - 0.6 * h : 0; cur.position.x = W + 0.03 + (n > 0 && text[n - 1] === ' ' ? h * 0.25 : 0); cur.visible = Math.floor(t * 2.6) % 2 === 0 || false; };
  g.userData.set(0, 0); return g; }

// ---------- Figuren-Posen ----------
export function R0(p) { reset(p); const u = p.userData; u.tilt.position.set(0, 0, 0); u.head.rotation.set(0, 0, 0); u.fig.rotation.x = 0; }
export function lie(p) { R0(p); p.userData.tilt.rotation.x = -Math.PI / 2; }
export function sitPose(p, lean = -0.22, legs = -1.2) { R0(p); const u = p.userData; u.lL.rotation.x = u.lR.rotation.x = legs; u.lL.rotation.z = 0.06; u.lR.rotation.z = -0.06; u.body.rotation.x = lean; }
export function kneel(p, k) { R0(p); const u = p.userData; u.lL.rotation.x = u.lR.rotation.x = 1.45 * k; u.tilt.position.y = -0.6 * k; u.body.rotation.x = 0.5 * k; u.aL.rotation.x = u.aR.rotation.x = 0.35 * k; u.head.rotation.x = 0.45 * k; }
export function climb(p, t, f = 5) { R0(p); const u = p.userData; const s = Math.sin(t * f); u.aL.rotation.x = -2.75 + 0.4 * s; u.aR.rotation.x = -2.75 - 0.4 * s; u.aL.rotation.z = -0.25; u.aR.rotation.z = 0.25;
  u.lL.rotation.x = -0.5 * Math.max(0, s); u.lR.rotation.x = -0.5 * Math.max(0, -s); u.body.position.y = 0.04 * Math.sin(t * f * 2); u.head.rotation.x = -0.35; }
export function run(p, t, f = 2.7, amp = 1.45) { walkPose(p, t, f, amp); const u = p.userData; u.tilt.position.set(0, 0, 0); u.head.rotation.set(0, 0, 0); u.body.rotation.x = 0.26; }
export function goldify(p, col = 0xffc94a, em = 0xffa418, ei = 0.75) { p.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.setHex(col); o.material.emissive = new THREE.Color(em); o.material.emissiveIntensity = ei; o.material.roughness = 0.35; } }); return p; }
