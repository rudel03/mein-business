// Motivation m002 „Scheiß auf Montag“ – Neon-Look nach Referenz 07 + Inhaber-Feedback 16.12.2026:
// schwarz, leuchtendes Perspektiv-Gitter, weiße Neon-Strichmännchen, Pink = schlecht, Gelb = Zahlen, Gold/Cyan = gut,
// schnelle Pop-Ins, Zoom-Kicks an jedem Schnitt, Wackler bei Treffern. Oberes Drittel bleibt frei für die Satz-Untertitel.
import * as THREE from 'three';
import { stick, rest, walk, pop, polyline, mat } from './einprozent.js';

const ease = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const out3 = (t) => 1 - Math.pow(1 - t, 3);
const c01 = (t) => Math.max(0, Math.min(1, t));
const lerp = (a, b, t) => a + (b - a) * t;
const PINK = 0xff2d6f, YEL = 0xffd400, GOLD = 0xffb020, CYAN = 0x22e6ff, WHITE = 0xf4f4f4, GREY = 0x5a5a66, PURPLE = 0x5a2cff;
const FY = -2.2; // Boden

export const fx = { exposure: 1.0, bloom: [0.22, 0.3, 0.6] };
export const sky = new Proxy({}, { get: () => 'black' });

// ---------- Bausteine ----------
const css = (hex) => '#' + hex.toString(16).padStart(6, '0');
function neon(text, { color = WHITE, h = 0.8, font = 'Anton' } = {}) {
  const cv = document.createElement('canvas'), g = cv.getContext('2d'), fs = 220, pad = 70;
  g.font = `${fs}px ${font}`; const w = Math.ceil(g.measureText(text).width) + pad * 2; cv.width = w; cv.height = Math.ceil(fs * 1.3) + pad * 2;
  g.font = `${fs}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; const c = css(color), x = w / 2, y = cv.height / 2 + fs * 0.04;
  g.shadowColor = c; g.fillStyle = c; g.shadowBlur = 10; g.fillText(text, x, y); g.shadowBlur = 0; g.fillText(text, x, y);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const H = h * cv.height / fs;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(H * w / cv.height, H), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false, fog: false }));
  m.renderOrder = 10; return m;
}
function neonCounter(s, fmt, opts, pos, parent = s) {
  const o = { last: null, mesh: null, scale: 1, set(v) { const t = fmt(v); if (t === o.last) return; o.last = t;
    if (o.mesh) { parent.remove(o.mesh); o.mesh.geometry.dispose(); o.mesh.material.map.dispose(); o.mesh.material.dispose(); }
    o.mesh = neon(t, opts); o.mesh.position.set(...pos); o.mesh.scale.setScalar(o.scale); parent.add(o.mesh); } };
  return o;
}
// Hintergrund (Inhaber 16.12.: kein Gitterboden) – Bild mit ruhigen Animationen füllen: schwebende Lichtpunkte, kleine Plus/Ringe,
// große, langsam drehende Umriss-Formen weit hinten, dazu nur eine feine kurze Bodenlinie unter den Figuren.
function grid(s, color = PURPLE) {
  const g = new THREE.Group(); const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(0.55), toneMapped: false, transparent: true, opacity: 0.8, fog: false });
  const mf = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(0.3), toneMapped: false, transparent: true, opacity: 0.7, fog: false });
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const parts = []; const dot = new THREE.SphereGeometry(0.035, 6, 4), plus = new THREE.BoxGeometry(0.16, 0.03, 0.01), ring = new THREE.TorusGeometry(0.09, 0.015, 6, 20);
  for (let i = 0; i < 70; i++) { const kind = i % 7 === 0 ? 'plus' : i % 5 === 0 ? 'ring' : 'dot'; let o;
    if (kind === 'plus') { o = new THREE.Group(); const a = new THREE.Mesh(plus, m), b = new THREE.Mesh(plus, m); b.rotation.z = Math.PI / 2; o.add(a, b); }
    else o = new THREE.Mesh(kind === 'ring' ? ring : dot, m);
    o.userData = { x: rnd() * 9 - 4.5, y: rnd() * 9, z: -1.5 - rnd() * 6, v: 0.15 + rnd() * 0.35, ph: rnd() * 6.28, sc: 0.6 + rnd() * 1.2 }; g.add(o); parts.push(o); }
  const big = []; for (const [x, y, z, r, n] of [[-2.6, 3.2, -9, 1.6, 6], [2.8, 0.2, -10, 2.0, 4], [-2.2, -1.4, -8, 1.1, 64]]) {
    const pts = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
    const o = polyline(pts2(pts), 0xffffff, 0.025); o.traverse(q => { if (q.material) q.material = mf; }); o.position.set(x, y, z); g.add(o); big.push(o); }
  const floor = new THREE.Group(); for (let i = 0; i < 9; i++) { const w = 0.6, b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.025, 0.02), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 * (1 - Math.abs(i - 4) / 5), toneMapped: false, fog: false })); b.position.set((i - 4) * w, FY - 0.02, 0); floor.add(b); }
  g.add(floor); s.add(g); g.userData = { m, mf, parts, big }; return g;
}
const scroll = (g, t, v = 2) => { const sp = 0.4 + v * 0.08; // Geschwindigkeit des Hintergrunds folgt der Energie der Einstellung
  for (const o of g.userData.parts) { const u = o.userData; o.position.set(u.x + Math.sin(t * 0.7 + u.ph) * 0.15, -3.5 + ((u.y + t * u.v * sp) % 9), u.z);
    o.scale.setScalar(u.sc * (0.75 + 0.25 * Math.sin(t * 2.5 + u.ph))); o.rotation.z = t * 0.5 + u.ph; }
  g.userData.big.forEach((o, i) => { o.rotation.z = t * (i % 2 ? -0.12 : 0.09) * sp; }); };
const gcol = (g, a, b, k) => { const c = new THREE.Color().lerpColors(new THREE.Color(a), new THREE.Color(b), c01(k)); g.userData.m.color.copy(c).multiplyScalar(0.55); g.userData.mf.color.copy(c).multiplyScalar(0.3); };
function pts2(arr, z = 0) { return arr.map(([x, y]) => new THREE.Vector3(x, y, z)); }
function rrectPts(w, h, r = 0.15, n = 6) {
  const p = []; const cs = [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, Math.PI / 2], [-w / 2 + r, -h / 2 + r, Math.PI], [w / 2 - r, -h / 2 + r, 1.5 * Math.PI]];
  for (const [cx, cy, a0] of cs) for (let i = 0; i <= n; i++) { const a = a0 + i / n * Math.PI / 2; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  p.push(p[0]); return pts2(p);
}
const rrect = (w, h, color, r = 0.15, tube = 0.045) => polyline(rrectPts(w, h, r), color, tube);
function circlePts(r, n = 48, a0 = Math.PI / 2, dir = -1) { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + dir * i / n * Math.PI * 2; p.push([Math.cos(a) * r, Math.sin(a) * r]); } return pts2(p); }
function xMark(size = 2.4, color = PINK) {
  const g = new THREE.Group(); for (const r of [0.785, -0.785]) { const m = new THREE.Mesh(new THREE.BoxGeometry(size, 0.2, 0.05), mat(color)); m.rotation.z = r; g.add(m); }
  g.visible = false; return g;
}
function slam(m, k, from = 2.6) { m.visible = k > 0; const e = out3(c01(k)); m.scale.setScalar(lerp(from, 1, e)); }
function shake(cam, t, t0, amp = 0.12) { if (t < t0) return; const k = Math.exp(-(t - t0) * 6) * amp; cam.position.x += Math.sin(t * 91) * k; cam.position.y += Math.sin(t * 73 + 1) * k; }
function C(cam, px, py, pz, lx = 0, ly = 0.9, lz = 0) { cam.position.set(px, py, pz); cam.lookAt(lx, ly + 0.6, lz); } // +0.6: Inhalt tiefer, oben Platz für Untertitel
function battery() {
  const g = new THREE.Group(); g.add(rrect(1.1, 1.9, WHITE, 0.14)); const nub = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.14, 0.05), mat(WHITE)); nub.position.y = 1.03; g.add(nub);
  g.userData.bars = []; for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.32, 0.04), mat(CYAN)); b.position.y = -0.7 + i * 0.42; g.add(b); g.userData.bars.push(b); }
  g.userData.level = (k) => g.userData.bars.forEach((b, i) => { b.visible = i < Math.ceil(k * 4); b.material.color.setHex(k < 0.3 ? PINK : CYAN); });
  return g;
}
function calendar(label, color = WHITE, labelColor = color, w = 1.9, h = 2.0) {
  const g = new THREE.Group(); g.add(rrect(w, h, color, 0.16));
  const bar = new THREE.Mesh(new THREE.BoxGeometry(w - 0.12, 0.05, 0.04), mat(color)); bar.position.y = h / 2 - 0.45; g.add(bar);
  for (const x of [-w / 4, w / 4]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.035, 8, 20), mat(color)); r.position.set(x, h / 2 + 0.02, 0.02); g.add(r); }
  if (label) { const t = neon(label, { color: labelColor, h: h * 0.38 }); t.position.y = -0.22; g.add(t); g.userData.label = t; }
  return g;
}
function hourglass(color = WHITE) {
  const g = new THREE.Group(); g.add(polyline(pts2([[-0.7, 1], [0.7, 1], [0.08, 0], [0.7, -1], [-0.7, -1], [-0.08, 0], [-0.7, 1]]), color, 0.05));
  for (const y of [1.1, -1.1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 0.05), mat(color)); b.position.y = y; g.add(b); }
  const sand = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.5, 3), mat(YEL)); sand.position.y = -0.7; g.add(sand); g.userData.sand = sand; return g;
}
function clock(color = WHITE, r = 0.6) {
  const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.TorusGeometry(r, 0.045, 8, 48), mat(color)));
  const hand = (l, w) => { const h = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(w, l, 0.04), mat(color)); m.position.y = l / 2; h.add(m); g.add(h); return h; };
  g.userData.hm = hand(r * 0.8, 0.05); g.userData.hh = hand(r * 0.5, 0.07); return g;
}
function couch(color = PURPLE) {
  const g = new THREE.Group();
  g.add(polyline(pts2([[-1.5, 0], [-1.5, 1.1], [-1.15, 1.1], [-1.15, 0.55], [1.15, 0.55], [1.15, 1.1], [1.5, 1.1], [1.5, 0]]), color, 0.05));
  g.add(polyline(pts2([[-1.15, 1.1], [-1.15, 1.6], [1.15, 1.6], [1.15, 1.1]], -0.3), color, 0.05));
  g.add(polyline(pts2([[-1.15, 0.55], [1.15, 0.55]], 0.35), color, 0.05));
  g.position.y = FY; return g;
}
function sit(p) { rest(p); const u = p.userData; u.lL.rotation.set(-Math.PI / 2, 0, -0.15); u.lR.rotation.set(-Math.PI / 2, 0, 0.15); u.sL.rotation.set(Math.PI / 2, 0, 0); u.sR.rotation.set(Math.PI / 2, 0, 0); }
function jack(p, t, f = 2.2) { rest(p); const u = p.userData, k = (1 - Math.cos(t * f * Math.PI * 2)) / 2;
  u.aL.rotation.z = lerp(-0.3, -2.7, k); u.aR.rotation.z = lerp(0.3, 2.7, k); u.lL.rotation.z = lerp(-0.1, -0.45, k); u.lR.rotation.z = lerp(0.1, 0.45, k);
  u.body.position.y = 0.92 + Math.sin(k * Math.PI) * 0.15; }
function hips(p) { rest(p); const u = p.userData; u.aL.rotation.z = -0.75; u.fL.rotation.z = 1.9; u.aR.rotation.z = 0.75; u.fR.rotation.z = -1.9; u.lL.rotation.z = -0.22; u.lR.rotation.z = 0.22; }
function fist(p, k = 1) { const u = p.userData; u.aR.rotation.z = lerp(0.35, 2.85, k); u.fR.rotation.z = lerp(-0.1, 0.25, k); }
function tint(p, hex) { p.traverse(o => { if (o.material && o.material.color) o.material.color.setHex(hex); }); }
function tintLerp(p, a, b, k) { const ca = new THREE.Color(a), cb = new THREE.Color(b); p.traverse(o => { if (o.material && o.material.color) o.material.color.lerpColors(ca, cb, c01(k)); }); }
function fig(color = WHITE, r = 0.06) { const p = stick(color, r); p.traverse(o => { if (o.material) o.material = o.material.clone(); }); return p; }
function girl(color = GOLD) { const p = fig(color); const tail = polyline(pts2([[0.12, 0.12], [0.36, 0.1], [0.42, -0.22]]), color, 0.06); p.userData.head.add(tail); return p; }
function sparks(s, n = 40, color = YEL, size = 0.05) {
  const g = new THREE.Group(); for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(size, 6, 4), mat(color)); const a = Math.random() * Math.PI * 2, e = Math.random() * 1.2 - 0.2;
    m.userData.v = new THREE.Vector3(Math.cos(a) * Math.cos(e), Math.sin(e) + 0.4, Math.sin(a) * Math.cos(e) * 0.5).multiplyScalar(2 + Math.random() * 3); g.add(m); }
  g.userData.burst = (k) => { g.children.forEach(m => { m.visible = k > 0 && k < 1.4; const tt = k * 0.9; m.position.copy(m.userData.v).multiplyScalar(tt); m.position.y -= 3 * tt * tt; m.scale.setScalar(Math.max(0.01, 1.2 - k)); }); };
  s.add(g); return g;
}
function shockRing(color = CYAN) { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 8, 64), mat(color, 1)); m.rotation.x = Math.PI / 2; m.visible = false;
  m.userData.go = (k) => { m.visible = k > 0 && k < 1; m.scale.setScalar(0.2 + out3(c01(k)) * 5); m.material.opacity = 1 - c01(k); m.material.transparent = true; }; return m; }
function cone(color = WHITE, h = 7, r = 1.8, o = 0.13) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 40, 1, true), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false }));
  m.position.y = FY + h / 2; return m;
}
function rain(s, n = 140, color = 0x9fd8ff) {
  const g = new THREE.Group(); for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.32, 0.02), mat(color, 0.8)); m.userData.o = [Math.random() * 7 - 3.5, Math.random() * 8, Math.random() * 4 - 2.5, 7 + Math.random() * 3]; g.add(m); }
  g.userData.tick = (t) => g.children.forEach(m => { const [x, y, z, v] = m.userData.o; m.position.set(x, FY + ((y - t * v) % 8 + 8) % 8, z); m.rotation.z = 0.12; });
  s.add(g); return g;
}
function bubble(w, h, color, tail = -1) { const g = rrect(w, h, color, 0.3, 0.05); const t = polyline(pts2([[tail * 0.2, -h / 2], [tail * 0.45, -h / 2 - 0.45], [tail * 0.55, -h / 2]]), color, 0.05); const G = new THREE.Group(); G.add(g, t); return G; }
function thought(w, h, color = PINK) {
  const G = new THREE.Group(); const p = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 2; p.push([Math.cos(a) * w / 2, Math.sin(a) * h / 2]); }
  G.add(polyline(pts2(p), color, 0.05)); for (const [x, y, r] of [[-0.35, -h / 2 - 0.3, 0.14], [-0.6, -h / 2 - 0.65, 0.09]]) { const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.04, 8, 24), mat(color)); m.position.set(x, y, 0); G.add(m); }
  return G;
}
function sun(color = GOLD) { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.06, 8, 48), mat(color)));
  for (let i = 0; i < 10; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.3, 0.04), mat(color)); const a = i / 10 * Math.PI * 2; r.position.set(Math.cos(a) * 0.85, Math.sin(a) * 0.85, 0); r.rotation.z = a - Math.PI / 2; g.add(r); } return g; }
function cloud(color = 0x9fd8ff) { const p = [[-1, -0.35], [1, -0.35]]; const arc = (cx, cy, r, a0, a1) => { for (let i = 0; i <= 10; i++) { const a = a0 + (a1 - a0) * i / 10; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  arc(0.75, -0.05, 0.3, -Math.PI / 2, Math.PI * 0.75); arc(0.1, 0.2, 0.5, 0.1, Math.PI * 0.95); arc(-0.65, -0.05, 0.32, Math.PI * 0.3, Math.PI * 1.5); p.push([-1, -0.35]);
  return polyline(pts2(p), color, 0.05); }
function star(color = YEL, r = 0.32) { const p = []; for (let i = 0; i <= 10; i++) { const a = Math.PI / 2 + i / 10 * Math.PI * 2; const rr = i % 2 ? r * 0.45 : r; p.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return polyline(pts2(p), color, 0.035); }
function bookmark(color = YEL) { return polyline(pts2([[-0.17, 0.24], [0.17, 0.24], [0.17, -0.24], [0, -0.1], [-0.17, -0.24], [-0.17, 0.24]]), color, 0.03); }
function plane(color = CYAN) { const g = new THREE.Group(); g.add(polyline(pts2([[0.6, 0], [-0.45, 0.32], [-0.25, 0], [0.6, 0], [-0.45, -0.25], [-0.25, 0]]), color, 0.04)); return g; }
function pushup(p, k, wob = 0) { rest(p); const u = p.userData; const h = lerp(0.72, 0.38, k), ang = Math.asin(h / 1.52), th = Math.PI / 2 - ang;
  p.rotation.z = th + wob; for (const a of [u.aL, u.aR]) { a.rotation.z = -th; a.scale.y = h / 0.7; } u.fL.rotation.z = u.fR.rotation.z = 0;
  u.lL.rotation.z = u.lR.rotation.z = u.sL.rotation.z = u.sR.rotation.z = 0; }
function flipPages(s, n, w, h, color, pos) { const arr = []; for (let i = 0; i < n; i++) { const g = new THREE.Group(); const m = rrect(w, h, color, 0.16, 0.035); m.position.y = -h / 2; g.add(m); g.position.set(pos[0], pos[1] + h / 2, pos[2] + 0.02 * i); s.add(g); arr.push(g); }
  return (t, rate) => arr.forEach((g, i) => { const ph = (t * rate + i / n) % 1; g.rotation.x = -ph * 2.2; g.visible = ph < 0.85; g.traverse(o => { if (o.material) { o.material.transparent = true; o.material.opacity = 1 - ph; } }); }); }

// ---------- Einstellungen ----------
// Regel (Inhaber 16.12.): alles geordnet + chronologisch – jedes Objekt erscheint GENAU auf seinem Wort (c.at('wort')),
// vorher ist es nicht da; Bildaufbau aufgeräumt (wenige Dinge, klare Plätze).
const P = (m, t, T, sp = 5) => pop(m, (t - T) * sp);
const hookShot = (make, key) => ({
  setup(s, c) { c.g = grid(s, 0x2a1460); c.o = make(); c.o.position.set(0, 0.2, 0); s.add(c.o); c.x = xMark(3.0); c.x.position.set(0, 0.2, 0.3); s.add(c.x); c.sp = sparks(s, 24, PINK); c.sp.position.set(0, 0.2, 0.3); },
  update(t, d, cam, c) { const T = c.at(key, 0.5) + 0.12; scroll(c.g, t, 3); P(c.o, t, 0); c.o.rotation.y = Math.sin(t * 2) * 0.12;
    const k = c01(t / T); if (c.o.userData.level) c.o.userData.level(1 - k); if (c.o.userData.sand) c.o.userData.sand.scale.setScalar(1 - k * 0.7);
    slam(c.x, (t - T) * 7); c.sp.userData.burst((t - T) * 1.6); gcol(c.g, 0x2a1460, PINK, 1 - Math.abs(t - T - 0.08) * 4);
    C(cam, 0, 0.5, lerp(10.0, 8.4, out3(c01(t / d)))); shake(cam, t, T, 0.12); },
});

export const shots = {
  // 1 „Scheiß auf Motivation. | Scheiß auf Montag. | Scheiß auf irgendwann.“ – X genau auf dem Schlüsselwort
  x_moti: hookShot(battery, 'motivation'),
  x_montag: hookShot(() => calendar('MO'), 'montag'),
  x_irgend: hookShot(() => { const g = new THREE.Group(); const h = hourglass(); g.add(h); g.userData.sand = h.userData.sand; return g; }, 'irgendwann'),

  // 2 „Denn weißt du, wer auf Montag [Kalender] wartet [Uhr]? Dein Kumpel [Couch + Figur].“
  couch: {
    setup(s, c) { c.g = grid(s, PURPLE); c.couch = couch(PURPLE); s.add(c.couch); c.p = fig(WHITE); c.p.position.set(0, FY + 0.55 - 0.92 + 0.05, 0.1); c.p.rotation.y = 0.55; s.add(c.p);
      c.ph = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.36, 0.03), mat(CYAN)); s.add(c.ph);
      c.cal = calendar('MO', WHITE, PINK, 1.2, 1.25); c.cal.position.set(-1.2, 1.7, -0.5); s.add(c.cal); c.cl = clock(WHITE, 0.55); c.cl.position.set(1.2, 1.7, -0.5); s.add(c.cl); },
    update(t, d, cam, c) { scroll(c.g, t, 0.6); sit(c.p); const u = c.p.userData; u.aL.rotation.set(-1.1, 0, -0.25); u.aR.rotation.set(-1.1, 0, 0.25); u.fL.rotation.set(-0.5, 0, 0.3); u.fR.rotation.set(-0.5, 0, -0.3);
      u.head.rotation.x = 0.25; u.body.rotation.x = -0.12; c.p.updateMatrixWorld(true); const a = new THREE.Vector3(); u.fR.userData.end.getWorldPosition(a); c.ph.position.set(a.x, a.y + 0.08, a.z + 0.05);
      const tK = c.at('kumpel', d * 0.7); P(c.cal, t, c.at('montag', 0.6)); P(c.cl, t, c.at('wartet', 1.0)); P(c.couch, t, tK - 0.05); P(c.p, t, tK); c.ph.visible = c.p.visible;
      c.cl.userData.hm.rotation.z = -t * 6; c.cl.userData.hh.rotation.z = -t * 0.5;
      C(cam, 0, 0.6, lerp(9.6, 8.6, ease(c01(t / d))), 0, 0.5); },
  },
  // 3 „Seit einem Jahr will er ab Montag ins Gym. Das sind 52 Montage.“ – Zähler läuft genau bis „Montage“
  montage: {
    setup(s, c) { c.g = grid(s, PURPLE); c.cal = calendar(null, WHITE, WHITE, 2.4, 2.6); c.cal.position.set(0, 0.6, 0); s.add(c.cal);
      c.mo = neon('MO', { color: WHITE, h: 0.36 }); c.mo.position.set(0, 1.6, 0.05); s.add(c.mo);
      c.flip = flipPages(s, 4, 2.3, 1.95, GREY, [0, -0.08, 0.05]);
      c.n = neonCounter(s, v => String(v), { color: YEL, h: 1.1 }, [0, 0.25, 0.3]); },
    update(t, d, cam, c) { scroll(c.g, t, 0.8); const t0 = c.at('jahr', 0.3), t1 = c.at('montage', d - 0.6); const k = ease(c01((t - t0) / (t1 - t0)));
      c.n.set(Math.max(1, Math.round(1 + 51 * k))); c.flip(t, k > 0 && k < 1 ? 1.5 + 4 * Math.sin(k * Math.PI) : 0.0001);
      if (t > t1) c.n.mesh.scale.setScalar(1 + 0.2 * Math.max(0, 1 - (t - t1) * 3)); P(c.cal, t, 0); P(c.mo, t, 0.05);
      C(cam, 0, 0.6, lerp(9.0, 8.0, out3(c01(t / d))), 0, 0.5); },
  },
  // 4 „Und er zahlt [Münzen] jeden Monat 30 Euro [−30 €]. Fürs Nicht-Hingehen [Schloss wackelt].“
  gym: {
    setup(s, c) { c.g = grid(s, PURPLE); c.couch = couch(PURPLE); c.couch.scale.setScalar(0.6); c.couch.position.set(-1.45, FY, 0); s.add(c.couch);
      c.p = fig(WHITE); c.p.scale.setScalar(0.6); c.p.position.set(-1.45, FY + (0.55 - 0.92 + 0.05) * 0.6, 0.1); c.p.rotation.y = 0.55; s.add(c.p);
      c.door = rrect(1.25, 2.5, CYAN, 0.08); c.door.position.set(1.45, FY + 1.25, 0); s.add(c.door);
      c.sign = neon('GYM', { color: CYAN, h: 0.5 }); c.sign.position.set(1.45, FY + 3.05, 0); s.add(c.sign);
      c.lock = new THREE.Group(); const sh = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.04, 8, 20, Math.PI), mat(PINK)); sh.position.y = 0.16; const bd = rrect(0.44, 0.36, PINK, 0.05, 0.04); c.lock.add(sh, bd); c.lock.position.set(1.45, FY + 1.2, 0.1); s.add(c.lock);
      c.coins = []; for (let i = 0; i < 4; i++) { const m = neon('€', { color: YEL, h: 0.42 }); s.add(m); c.coins.push(m); }
      c.minus = neon('−30 €', { color: PINK, h: 0.42 }); c.minus.position.set(1.45, FY + 3.75, 0.2); s.add(c.minus); },
    update(t, d, cam, c) { scroll(c.g, t, 0.6); sit(c.p); const tz = c.at('zahlt', 0.3), te = c.at('euro', 1.5), tn = c.at('nicht', d * 0.7);
      c.coins.forEach((m, i) => { const ph = (t - tz) * 0.9 - i / 4; const k = ph - Math.floor(ph); m.visible = ph > 0; const x = lerp(-1.3, 1.3, k);
        m.position.set(x, FY + 1.0 + Math.sin(k * Math.PI) * 1.8, 0.3); m.scale.setScalar(k > 0.85 ? (1 - k) / 0.15 : 1); });
      P(c.minus, t, te); c.lock.rotation.z = t > tn ? Math.sin(t * 30) * 0.08 * Math.exp(-(t - tn) * 2) : 0; P(c.lock, t, tn - 0.1);
      C(cam, 0, 0.7, 8.6, 0, 0.6); },
  },
  // 5 „Deine Freundin [Figur]. Jeden Januar [Kalender] ein neues Leben [Hampelmann + Funken].“
  januar: {
    setup(s, c) { c.g = grid(s, GOLD); c.p = girl(GOLD); c.p.position.set(-0.7, FY, 0); s.add(c.p); c.cal = calendar('JAN', GOLD, GOLD, 1.4, 1.5); c.cal.position.set(1.0, 1.3, -0.3); s.add(c.cal);
      c.sp = sparks(s, 30, YEL, 0.045); c.sp.position.set(-0.7, 0.3, 0); },
    update(t, d, cam, c) { scroll(c.g, t, 1.5); const tl = c.at('leben', d * 0.75); P(c.p, t, c.at('freundin', 0.2)); P(c.cal, t, c.at('januar', 1));
      if (t > tl) jack(c.p, t - tl, 1.8); else rest(c.p); c.sp.userData.burst((t - tl) * 1.1);
      C(cam, 0.15, 0.4, 8.4, 0.15, 0.5); },
  },
  // 6a „Jeden Februar [JAN kippt → FEB] wieder das alte [Figur wird grau, sackt zusammen].“
  februar: {
    setup(s, c) { c.g = grid(s, GREY); c.p = girl(GOLD); c.p.position.set(-0.7, FY, 0); s.add(c.p); c.cal = calendar('FEB', GREY, GREY, 1.4, 1.5); c.cal.position.set(1.0, 1.3, -0.3); s.add(c.cal);
      c.old = calendar('JAN', GOLD, GOLD, 1.4, 1.5); c.old.position.set(1.0, 1.3, -0.28); s.add(c.old); },
    update(t, d, cam, c) { scroll(c.g, t, 0.3); const tf = c.at('februar', 0.3), ta = c.at('alte', d * 0.7); const f = c01((t - tf) * 3), k = c01((t - ta) * 3);
      rest(c.p); const u = c.p.userData; u.head.position.y = 0.95 - 0.12 * k; u.aL.rotation.z = -0.12 * k - 0.35 * (1 - k); u.aR.rotation.z = -u.aL.rotation.z; u.body.position.y = 0.92 - 0.05 * k; tintLerp(c.p, GOLD, GREY, k);
      c.old.rotation.x = -f * 2.2; c.old.visible = f < 0.9; c.cal.visible = f > 0.3;
      C(cam, 0.15, lerp(0.4, 0.8, k), lerp(8.4, 9.0, k), 0.15, 0.5); },
  },
  // 6b „Und du [Spot an]?“
  du: {
    setup(s, c) { c.g = grid(s, PINK); c.p = fig(WHITE); c.p.position.set(0, FY, 0); s.add(c.p); c.cone = cone(PINK, 8, 1.6, 0.05); s.add(c.cone); },
    update(t, d, cam, c) { scroll(c.g, t, 1); rest(c.p); c.p.userData.head.rotation.x = -0.2; const T = c.at('du', 0.2); c.cone.visible = t > T - 0.05;
      const k = out3(c01((t - T + 0.1) / 0.45)); C(cam, 0, lerp(0.5, -0.2, k), lerp(12, 6.4, k), 0, lerp(0.5, -0.3, k)); },
  },
  // 7 „Du speicherst [Lesezeichen füllen] Videos wie dieses. Für später. Aber [fallen raus] später kommt nie [X].“
  handy: {
    setup(s, c) { c.g = grid(s, PURPLE); c.ph = rrect(2.4, 3.9, WHITE, 0.32, 0.06); c.ph.position.set(0, 0.1, 0); s.add(c.ph);
      c.notch = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.06, 0.04), mat(WHITE)); c.notch.position.set(0, 1.85, 0); s.add(c.notch);
      c.bm = []; for (let i = 0; i < 16; i++) { const b = bookmark(YEL); b.position.set(-0.75 + (i % 4) * 0.5, 1.3 - Math.floor(i / 4) * 0.62, 0.05); s.add(b); b.userData.p0 = b.position.clone(); b.userData.v = (i * 0.37) % 1; c.bm.push(b); }
      c.x = xMark(2.6); c.x.position.set(0, 0.1, 0.3); s.add(c.x); },
    update(t, d, cam, c) { scroll(c.g, t, 0.6); P(c.ph, t, 0); P(c.notch, t, 0); const t0 = c.at('speicherst', 0.2), t1 = c.at('später', d * 0.45), T = c.at('aber', d * 0.6), tn = c.at('nie', d - 0.6);
      c.bm.forEach((b, i) => { const at = t0 + (t1 - t0) * i / 16; pop(b, Math.min((t - at) * 6, 1)); if (t > T) { const f = t - T - b.userData.v * 0.3; if (f > 0) { b.position.y = b.userData.p0.y - 4 * f * f; b.rotation.z = f * (b.userData.v - 0.5) * 6; } b.traverse(o => { if (o.material) o.material.color.setHex(GREY); }); } });
      if (t > T) c.ph.traverse(o => { if (o.material) o.material.color.setHex(PINK); });
      slam(c.x, (t - tn) * 7); C(cam, 0, 0.5, lerp(9.4, 8.4, out3(c01(t / d))), 0, 0.4); shake(cam, t, tn, 0.1); },
  },
  // 8a „Jetzt [Schockwelle + Licht] hör mir zu.“
  zuhoeren: {
    setup(s, c) { c.g = grid(s, CYAN); c.p = fig(WHITE); c.p.position.set(0, FY, 0); s.add(c.p); c.cone = cone(CYAN, 8, 1.7, 0.04); s.add(c.cone);
      c.r1 = shockRing(CYAN); c.r1.position.y = FY + 0.02; s.add(c.r1); },
    update(t, d, cam, c) { scroll(c.g, t, 2); rest(c.p); const T = c.at('jetzt', 0.05); c.r1.userData.go((t - T) * 1.4); c.cone.visible = t > T;
      const k = out3(c01((t - T) / 0.3)); C(cam, 0, lerp(2.0, 0.3, k), lerp(14, 7.4, k), 0, 0.3); shake(cam, t, T, 0.14); },
  },
  // 8b „Motivation [Welle zeichnet sich] ist ein Gefühl [Figur auf der Welle].“
  gefuehl: {
    setup(s, c) { c.g = grid(s, CYAN); c.dots = []; for (let i = 0; i < 110; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), mat(CYAN)); s.add(m); c.dots.push(m); }
      c.p = fig(WHITE); c.p.scale.setScalar(0.6); s.add(c.p); },
    update(t, d, cam, c) { scroll(c.g, t, 1); const t0 = c.at('motivation', 0), tg = c.at('gefühl', d * 0.6);
      const y = (x) => 0.1 + Math.sin(x * 1.6 - t * 3) * 0.8; const n = c.dots.length, draw = c01((t - t0) / Math.max(0.3, tg - t0));
      c.dots.forEach((m, i) => { const x = -2.6 + i / (n - 1) * 5.2; const v = y(x); m.position.set(x, v - 0.6, 0); m.visible = i / n < draw; m.material.color.setHex(v > 0.1 ? GOLD : PINK); });
      rest(c.p); const v = y(0); c.p.position.set(0, v - 0.6, 0.05); c.p.rotation.z = Math.atan(Math.cos(-t * 3) * 1.3) * 0.4; c.p.userData.aL.rotation.z = -1.3; c.p.userData.aR.rotation.z = 1.3; P(c.p, t, tg);
      C(cam, 0, 0.6, 8.4, 0, 0.3); },
  },
  // 9 „Und Gefühle kommen [Sonne, Figur jubelt] und gehen [Wolke + Regen, Figur hängt]. Wie das Wetter [wechselt].“
  wetter: {
    setup(s, c) { c.g = grid(s, 0x3050a0); c.sun = sun(GOLD); c.sun.position.set(-1.2, 1.5, 0); s.add(c.sun); c.cl = cloud(); c.cl.position.set(1.2, 1.5, 0); s.add(c.cl);
      c.rain = rain(s, 50); c.p = fig(WHITE); c.p.position.set(0, FY, 0.3); s.add(c.p); },
    update(t, d, cam, c) { scroll(c.g, t, 0.8); const tk = c.at('kommen', 0.4), tg = c.at('gehen', d * 0.4), tw = c.at('wetter', d * 0.7);
      let ph = t < tg ? 1 : 0; if (t > tw) ph = (Math.sin((t - tw) * 4 + 1.6) + 1) / 2; // 1 = Sonne, 0 = Regen
      P(c.sun, t, tk); P(c.cl, t, tg); c.sun.rotation.z = t * 0.6; tintLerp(c.sun, 0x3a2a10, GOLD, ph); tintLerp(c.cl, 0x1a2a40, 0x9fd8ff, 1 - ph);
      c.rain.userData.tick(t); c.rain.visible = t > tg && ph < 0.5; c.rain.position.x = 1.2;
      rest(c.p); const u = c.p.userData, h = t > tk ? ph : 0.5; u.aL.rotation.z = lerp(-0.12, -2.5, h); u.aR.rotation.z = lerp(0.12, 2.5, h); u.head.position.y = 0.95 - 0.1 * (1 - h); tintLerp(c.p, GREY, WHITE, h);
      C(cam, 0, 0.6, 8.8, 0, 0.6); },
  },
  // 10 „Die Leute [Figur auf Podest], die du bewunderst [Fans nacheinander], haben auch nicht jeden Tag Bock [Gedankenblase].“
  bock: {
    setup(s, c) { c.g = grid(s, GOLD); c.pod = rrect(1.5, 0.7, GOLD, 0.05); c.pod.position.set(0, FY + 0.35, 0); s.add(c.pod); c.p = fig(GOLD, 0.065); c.p.position.set(0, FY + 0.7, 0); s.add(c.p);
      c.fans = []; for (const [x, z] of [[-1.9, 0.8], [1.9, 0.8], [-1.2, 1.3], [1.2, 1.3]]) { const f = fig(GREY, 0.05); f.scale.setScalar(0.65); f.position.set(x, FY, z); s.add(f); c.fans.push(f); }
      c.th = thought(2.3, 1.1, PINK); c.th.position.set(0.9, 1.95, 0.2); s.add(c.th); c.tt = neon('KEIN BOCK', { color: PINK, h: 0.42 }); c.tt.position.set(0.9, 1.95, 0.25); s.add(c.tt); },
    update(t, d, cam, c) { scroll(c.g, t, 0.6); hips(c.p); const tl = c.at('leute', 0.1), tb = c.at('bewunderst', d * 0.3), tk = c.at('bock', d * 0.8);
      P(c.pod, t, tl - 0.05); P(c.p, t, tl); c.fans.forEach((f, i) => { rest(f); f.userData.head.rotation.x = -0.3; f.userData.aR.rotation.z = 0.35 + Math.max(0, Math.sin(t * 6 + i)) * 2.2; pop(f, (t - tb - i * 0.12) * 5); f.scale.multiplyScalar(0.65); });
      P(c.th, t, tk); P(c.tt, t, tk + 0.08); if (t > tk) c.p.userData.head.position.y = 0.95 - 0.07 * c01((t - tk) * 3);
      C(cam, 0, 0.4, 8.6, 0, 0.5); },
  },
  // 11a „Sie machen es trotzdem [Blase durchgestrichen, fliegt weg].“ – läuft durch den Regen
  trotzdem: {
    setup(s, c) { c.g = grid(s, GOLD); c.p = fig(GOLD, 0.065); c.p.position.set(0, FY, 0); s.add(c.p); c.rain = rain(s, 70); c.th = thought(2.3, 1.1, PINK); s.add(c.th);
      c.tt = neon('KEIN BOCK', { color: PINK, h: 0.42 }); s.add(c.tt); c.x = xMark(2.4); s.add(c.x); },
    update(t, d, cam, c) { scroll(c.g, t, 7); walk(c.p, t * 1.7, 0.9); c.rain.userData.tick(t); const T = c.at('trotzdem', d * 0.5);
      slam(c.x, (t - T) * 6); const k = c01((t - T - 0.3) * 3); [c.th, c.tt, c.x].forEach((m, i) => m.position.set(0.3 - k * 3, 1.6 + k * 2, 0.2 + i * 0.05));
      C(cam, lerp(2.0, 1.5, t / d), 0.4, 7.8, 0, 0.3); shake(cam, t, T, 0.08); },
  },
  // 11b „Also: Mach es [Liegestütz] schlecht [1 von 3 Sternen].“
  schlecht: {
    setup(s, c) { c.g = grid(s, CYAN); c.p = fig(WHITE); c.p.position.set(0.9, FY, 0); s.add(c.p); c.st = [0, 1, 2].map(i => { const m = star(i === 0 ? YEL : GREY); m.position.set(-0.9 + i * 0.9, 1.2, 0); s.add(m); return m; }); },
    update(t, d, cam, c) { scroll(c.g, t, 1); const tm = c.at('mach', 0.2), ts = c.at('schlecht', d * 0.6); const ph = t > tm ? (1 - Math.cos((t - tm) * 2.4 * Math.PI)) / 2 : 0;
      pushup(c.p, ph * 0.8, Math.sin(t * 23) * 0.04 * (t > tm)); c.st.forEach((m, i) => P(m, t, ts + i * 0.1));
      C(cam, 0, 0.3, 7.8, 0, 0.1); },
  },
  // 12a „Mach es müde [leerer Akku + Zzz].“
  muede: {
    setup(s, c) { c.g = grid(s, CYAN); c.p = fig(WHITE); c.p.position.set(0, FY, 0); s.add(c.p); c.b = battery(); c.b.scale.setScalar(0.5); c.b.position.set(-1.0, 1.3, 0); s.add(c.b);
      c.z = [0, 1, 2].map(i => { const m = neon('Z', { color: CYAN, h: 0.3 + i * 0.1 }); s.add(m); return m; }); },
    update(t, d, cam, c) { scroll(c.g, t, 2.5); walk(c.p, t * 0.8, 0.45); c.p.userData.head.position.y = 0.88; const T = c.at('müde', d * 0.5); c.b.userData.level(0.15); P(c.b, t, T);
      c.z.forEach((m, i) => { const k = ((t - T) * 0.8 + i / 3) % 1; m.visible = t > T; m.position.set(0.3 + k * 0.9, 0.3 + k * 1.4, 0); m.material.opacity = 1 - k; m.material.transparent = true; });
      C(cam, 0.9, 0.3, 7.6, 0, 0.3); },
  },
  // 12b „Aber mach es heute [Stempel HEUTE].“
  heute: {
    setup(s, c) { c.g = grid(s, CYAN); c.cal = calendar('HEUTE', GOLD, GOLD, 2.4, 2.2); c.cal.position.set(0, 0.4, 0); s.add(c.cal); c.r = shockRing(GOLD); c.r.position.y = FY + 0.02; s.add(c.r);
      c.sp = sparks(s, 40, GOLD); c.sp.position.set(0, 0.4, 0.2); },
    update(t, d, cam, c) { const T = c.at('heute', d * 0.5); scroll(c.g, t, 3); slam(c.cal, (t - T) * 7);
      c.r.userData.go((t - T) * 1.4); c.sp.userData.burst((t - T) * 1.3); gcol(c.g, CYAN, GOLD, (t - T) * 4); C(cam, 0, 0.5, 8.2, 0, 0.5); shake(cam, t, T, 0.16); },
  },
  // 13a „2 Minuten [Timer 2:00] reichen für den Anfang [läuft los, Figur legt los].“
  timer: {
    setup(s, c) { c.g = grid(s, GOLD); c.ring = polyline(circlePts(1.6, 72), GOLD, 0.06); c.ring.position.set(0, -0.6, -0.2); s.add(c.ring); c.p = fig(WHITE); c.p.scale.setScalar(0.75); c.p.position.set(0, -1.75, 0); s.add(c.p);
      c.n = neonCounter(s, v => `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`, { color: YEL, h: 0.75 }, [0, 1.75, 0.2]); },
    update(t, d, cam, c) { scroll(c.g, t, 1.5); const t2 = c.at('2', 0.05), ta = c.at('anfang', d * 0.7); const k = c01((t - ta) / 6); c.n.set(Math.round(120 * (1 - k))); P(c.n.mesh, t, t2);
      c.ring.userData.draw(c01((t - t2) * 3) * (1 - k) + 0.001); if (t > ta) jack(c.p, t - ta, 2.2); else rest(c.p); P(c.p, t, c.at('minuten', 0.4));
      C(cam, 0, 0.3, 8.4, 0, 0.2); },
  },
  // 13b „Und in einem Jahr [Tag 1→365, du in Gold] fragt dich genau dieser Kumpel [kommt rein]:“
  spaeter: {
    setup(s, c) { c.g = grid(s, GOLD); c.me = fig(GOLD, 0.07); c.me.scale.setScalar(1.12); c.me.position.set(0.9, FY, 0); s.add(c.me); c.k = fig(GREY); c.k.position.set(-3.2, FY, 0.2); s.add(c.k);
      c.n = neonCounter(s, v => `TAG ${v}`, { color: YEL, h: 0.45 }, [0, 2.2, 0]); },
    update(t, d, cam, c) { scroll(c.g, t, 1.5); hips(c.me); const tj = c.at('jahr', 0.3), tf = c.at('fragt', d * 0.4), tk = c.at('dieser', d * 0.6), te = c.at('kumpel', d * 0.85) + 0.3;
      c.n.set(Math.max(1, Math.round(365 * ease(c01((t - tj + 0.2) / Math.max(0.4, tf - tj)))))); c.me.scale.setScalar(1.12); pop(c.me, (t - tj) * 5); c.me.scale.multiplyScalar(1.12);
      const k = c01((t - tk) / Math.max(0.4, te - tk)); c.k.rotation.y = 0.9; if (k > 0 && k < 1) walk(c.k, t, 0.5); else rest(c.k); c.k.position.x = lerp(-3.2, -0.9, ease(k));
      C(cam, -0.2, 0.4, 8.4, 0, 0.5); },
  },
  // 14a „Wie hast du das geschafft [Sprechblase ?!]?“
  frage: {
    setup(s, c) { c.g = grid(s, GOLD); c.me = fig(GOLD, 0.07); c.me.scale.setScalar(1.12); c.me.position.set(0.9, FY, 0); s.add(c.me); c.k = fig(GREY); c.k.position.set(-0.9, FY, 0.2); c.k.rotation.y = 0.5; s.add(c.k);
      c.b = bubble(1.5, 1.2, WHITE, -1); c.b.position.set(-0.6, 1.25, 0.3); s.add(c.b); c.q = neon('?!', { color: YEL, h: 0.75 }); c.q.position.set(-0.6, 1.25, 0.35); s.add(c.q); },
    update(t, d, cam, c) { scroll(c.g, t, 0.8); hips(c.me); rest(c.k); const tw = c.at('wie', 0.1), tg = c.at('geschafft', d * 0.6), a = c01((t - tw) * 4);
      const u = c.k.userData; u.aL.rotation.z = lerp(-0.35, -2.3, a); u.aR.rotation.z = lerp(0.35, 2.3, a); u.fL.rotation.z = -0.6 * a; u.fR.rotation.z = 0.6 * a;
      P(c.b, t, tw); P(c.q, t, tg); C(cam, -0.4, 0.3, 7.6, -0.3, 0.4); },
  },
  // 14b „Und du sagst: Ich hab an einem Dienstag [Kalender DI + Funken + Sonnenaufgang] angefangen [Faust hoch].“
  dienstag: {
    setup(s, c) { c.g = grid(s, GOLD); c.sunrise = new THREE.Mesh(new THREE.CircleGeometry(3, 64, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0xff8a10, toneMapped: false, fog: false, transparent: true, opacity: 0.35 }));
      c.sunrise.position.set(0, FY - 8, -24); s.add(c.sunrise);
      c.me = fig(GOLD, 0.07); c.me.scale.setScalar(1.12); c.me.position.set(0.7, FY, 0); s.add(c.me); c.k = fig(GREY); c.k.position.set(-1.1, FY, 0.2); c.k.rotation.y = 0.5; s.add(c.k);
      c.cal = calendar('DI', GOLD, YEL, 1.5, 1.6); c.cal.position.set(-0.3, 1.3, 0.2); s.add(c.cal); c.sp = sparks(s, 40, YEL); c.sp.position.set(-0.3, 1.3, 0.3); },
    update(t, d, cam, c) { scroll(c.g, t, 1.2); const td = c.at('dienstag', d * 0.6), ta = c.at('angefangen', d * 0.8); rest(c.me); fist(c.me, c01((t - ta) * 4)); rest(c.k); c.k.userData.head.rotation.x = -0.15;
      slam(c.cal, (t - td) * 6); c.sp.userData.burst((t - td) * 1.2); c.sunrise.position.y = FY - 8 + 8 * out3(c01((t - td) * 0.9)) - 0.3; c.sunrise.visible = t > td;
      C(cam, 0, 0.5, 8.6, 0, 0.6); shake(cam, t, td, 0.1); },
  },
  // 15 „Schick [Flieger startet] das dem einen Freund [trifft, er leuchtet auf], der immer noch auf Montag [MO-Kalender] wartet [X, er steht auf].“
  cta: {
    setup(s, c) { c.g = grid(s, PURPLE); c.couch = couch(PURPLE); c.couch.scale.setScalar(0.7); c.couch.position.set(0.9, FY, 0); s.add(c.couch);
      c.k = fig(GREY); c.k.scale.setScalar(0.7); c.k.position.set(0.9, FY + (0.55 - 0.92 + 0.05) * 0.7, 0.1); s.add(c.k);
      c.cal = calendar('MO', GREY, PINK, 1.0, 1.05); c.cal.position.set(-0.9, 1.2, -0.3); s.add(c.cal); c.x = xMark(1.4); c.x.position.set(-0.9, 1.2, 0); s.add(c.x); c.pl = plane(CYAN); s.add(c.pl);
      c.trail = []; for (let i = 0; i < 20; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 4), mat(CYAN)); s.add(m); c.trail.push(m); } c.sp = sparks(s, 30, CYAN); c.sp.position.set(0.9, -1.2, 0.3); },
    update(t, d, cam, c) { scroll(c.g, t, 0.8); const ts = c.at('schick', 0.1), tf = c.at('freund', d * 0.4), tm = c.at('montag', d * 0.7), tw = c.at('wartet', d * 0.85);
      const path = (k) => new THREE.Vector3(lerp(-2.8, 0.9, k), -1.0 + Math.sin(k * Math.PI) * 1.4 + (1 - k) * 0.6, 0.3);
      const k = c01((t - ts) / Math.max(0.4, tf - ts)); const p = path(k), q = path(Math.min(1, k + 0.01)); c.pl.position.copy(p); c.pl.rotation.z = Math.atan2(q.y - p.y, q.x - p.x); c.pl.visible = t > ts && k < 1;
      c.trail.forEach((m, i) => { const kk = k - i * 0.02; m.visible = t > ts && kk > 0 && k < 1; m.position.copy(path(Math.max(0, kk))); m.scale.setScalar(1 - i / 20); });
      c.sp.userData.burst((t - tf) * 1.2); const h = c01((t - tw) * 2.5); tintLerp(c.k, GREY, GOLD, c01((t - tf) * 3));
      c.k.rotation.y = -0.55 * (1 - h); if (h <= 0) sit(c.k); else { rest(c.k); fist(c.k, h); c.k.position.y = lerp(FY + (0.55 - 0.92 + 0.05) * 0.7, FY, h); }
      P(c.cal, t, tm); slam(c.x, (t - tw) * 6); gcol(c.g, PURPLE, GOLD, h);
      C(cam, 0, 0.5, 8.6, 0, 0.6); },
  },
};
