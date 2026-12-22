// Motivation m001 „1 Prozent“ – Look aus kanaele/motivation/stil.md:
// schwarzer Hintergrund, weiße Strichmännchen + Linien, EIN Akzent (Gold), Kinetic Typography, keine harten Schnitte (fx.noCut → Überblendung über Schwarz).
import * as THREE from 'three';
const ease = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const c01 = (t) => Math.max(0, Math.min(1, t));
const lerp = (a, b, t) => a + (b - a) * t;
const WHITE = 0xf2f2f2, GREY = 0x5c5c5c, GOLD = 0xffc23a;

export const fx = { noCut: true, exposure: 1.0 };
export const sky = new Proxy({}, { get: () => 'black' });

// ---------- Bausteine ----------
const mat = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, toneMapped: false });
function seg(len, r, color) { // Linie von (0,0) nach unten (−y), Drehpunkt oben
  const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), mat(color));
  m.position.y = -len / 2; g.add(m); const j = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), mat(color)); g.add(j);
  const end = new THREE.Group(); end.position.y = -len; g.add(end); const j2 = j.clone(); end.add(j2); g.userData.end = end; return g;
}
export function stick(color = WHITE, r = 0.045) { // Füße bei y=0, Höhe ≈ 2
  const root = new THREE.Group(); const body = new THREE.Group(); body.position.y = 0.92; root.add(body);
  const torso = seg(0.72, r, color); torso.rotation.z = Math.PI; body.add(torso); // zeigt nach oben
  const head = new THREE.Mesh(new THREE.TorusGeometry(0.2, r, 10, 32), mat(color)); head.position.y = 0.72 + 0.23; body.add(head);
  const sh = new THREE.Group(); sh.position.y = 0.6; body.add(sh);
  const limb = (parent, x, l1, l2) => { const a = seg(l1, r, color); a.position.x = x; parent.add(a); const b = seg(l2, r, color); a.userData.end.add(b); return [a, b]; };
  const [aL, fL] = limb(sh, 0, 0.36, 0.34), [aR, fR] = limb(sh, 0, 0.36, 0.34);
  const [lL, sL] = limb(body, 0, 0.46, 0.46), [lR, sR] = limb(body, 0, 0.46, 0.46);
  Object.assign(root.userData, { body, head, aL, fL, aR, fR, lL, sL, lR, sR, color });
  rest(root); return root;
}
function rest(p) { const u = p.userData; u.body.rotation.set(0, 0, 0); u.body.position.y = 0.92;
  u.aL.rotation.set(0, 0, -0.35); u.aR.rotation.set(0, 0, 0.35); u.fL.rotation.set(0, 0, 0.1); u.fR.rotation.set(0, 0, -0.1);
  u.lL.rotation.set(0, 0, -0.14); u.lR.rotation.set(0, 0, 0.14); u.sL.rotation.set(0, 0, 0.05); u.sR.rotation.set(0, 0, -0.05); u.head.rotation.set(0, 0, 0); }
function walk(p, t, amp = 0.5) { rest(p); const u = p.userData, s = Math.sin(t * 6.5);
  u.lL.rotation.z = s * amp; u.lR.rotation.z = -s * amp; u.sL.rotation.z = Math.max(0, -s) * 0.6; u.sR.rotation.z = Math.max(0, s) * 0.6;
  u.aL.rotation.z = -s * amp * 0.8; u.aR.rotation.z = s * amp * 0.8; u.body.position.y = 0.92 + Math.abs(Math.cos(t * 6.5)) * 0.04; }
function breathe(p, t) { rest(p); p.userData.body.position.y = 0.92 + Math.sin(t * 2) * 0.01; p.userData.head.rotation.z = Math.sin(t * 0.8) * 0.04; }

function txt(text, { color = '#f2f2f2', h = 0.7, weight = 900, font = 'Inter, "Inter Display", "DejaVu Sans", sans-serif' } = {}) {
  const cv = document.createElement('canvas'); const g = cv.getContext('2d'); const fs = 200;
  g.font = `${weight} ${fs}px ${font}`; const w = Math.ceil(g.measureText(text).width) + 40; cv.width = w; cv.height = fs * 1.3;
  g.font = `${weight} ${fs}px ${font}`; g.fillStyle = color; g.textBaseline = 'middle'; g.fillText(text, 20, cv.height / 2);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(h * w / cv.height, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false }));
  m.renderOrder = 10; m.userData.base = m.scale.clone(); return m;
}
function counter(scene, fmt, opts, pos) { // Text, der nur bei Wertänderung neu gezeichnet wird
  const o = { last: null, mesh: null, set(v) { const s = fmt(v); if (s === o.last) return; o.last = s;
    if (o.mesh) { scene.remove(o.mesh); o.mesh.geometry.dispose(); o.mesh.material.map.dispose(); o.mesh.material.dispose(); }
    o.mesh = txt(s, opts); o.mesh.position.set(...pos); scene.add(o.mesh); } };
  return o;
}
function pop(m, k) { const s = c01(k); const e = s < 1 ? 1 - Math.pow(1 - s, 3) * Math.cos(s * 6) : 1; m.visible = s > 0.001; m.scale.setScalar(Math.max(0.001, e)); }
function fadeIn(m, k) { m.visible = k > 0.001; m.traverse(o => { if (o.material) { o.material.transparent = true; o.material.opacity = c01(k); } }); }
function polyline(pts, color, r = 0.035) { // aus vielen Stücken → kann schrittweise „gezeichnet“ werden
  const g = new THREE.Group(); const up = new THREE.Vector3(0, 1, 0);
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; const d = new THREE.Vector3().subVectors(b, a); const L = d.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 8), mat(color)); m.position.copy(a).addScaledVector(d, 0.5);
    m.quaternion.setFromUnitVectors(up, d.normalize()); g.add(m);
    const j = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), mat(color)); j.position.copy(b); g.add(j); }
  g.userData.draw = (k) => { const n = g.children.length / 2; g.children.forEach((c, i) => c.visible = Math.floor(i / 2) < k * n); };
  return g;
}
function dashed(y, x0, x1, color = GREY) { const g = new THREE.Group(); for (let x = x0; x < x1; x += 0.3) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 0.02), mat(color)); m.position.set(x + 0.08, y, 0); g.add(m); } return g; }
const cam0 = (cam, z0, z1, y0, y1, p, ly = null) => { cam.position.set(0, lerp(y0, y1, ease(p)), lerp(z0, z1, ease(p))); cam.lookAt(0, ly ?? lerp(y0, y1, ease(p)), 0); };
const ground = (scene, w = 6, y = 0, color = GREY) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.03, 0.03), mat(color)); m.position.y = y; scene.add(m); return m; };

// ---------- Einstellungen ----------
export const shots = {
  // 1 Hook: „Du musst nicht motiviert sein. Du musst nur 1 Prozent besser werden.“
  hook: {
    setup(s, c) { c.p = stick(); c.p.position.y = -1.6; s.add(c.p); ground(s, 4, -1.6);
      c.no = txt('MOTIVATION', { color: '#5c5c5c', h: 0.42 }); c.no.position.set(0, 1.3, 0); s.add(c.no);
      c.strike = new THREE.Mesh(new THREE.BoxGeometry(1, 0.05, 0.02), mat(WHITE)); c.strike.position.set(0, 1.3, 0.01); s.add(c.strike);
      c.one = txt('1 %', { color: '#ffc23a', h: 1.9 }); c.one.position.set(0, 1.15, 0.05); s.add(c.one); },
    update(t, d, cam, c) { breathe(c.p, t); const p = t / d;
      pop(c.no, p * 6); c.strike.scale.x = Math.max(0.001, c01((p - 0.18) * 6) * 3.4); c.strike.visible = p > 0.18;
      const k = c01((p - 0.5) * 5); c.no.visible = k < 0.99; c.strike.visible = c.strike.visible && k < 0.05; fadeIn(c.no, 1 - k);
      pop(c.one, (p - 0.52) * 4); c.p.userData.head.rotation.x = -0.3 * k;
      cam0(cam, 10.5, 9, 0, 0, p); },
  },
  // 2a „Ich meine nicht: morgen ein komplett neues Leben.“
  neu: {
    setup(s, c) { c.a = txt('NEUES', { h: 0.9 }); c.a.position.set(0, 1.0, 0); c.b = txt('LEBEN', { h: 0.9 }); c.b.position.set(0, 0.0, 0); s.add(c.a, c.b);
      c.x = new THREE.Group(); for (const r of [0.6, -0.6]) { const m = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.08, 0.02), mat(GREY)); m.rotation.z = r; c.x.add(m); } c.x.position.set(0, 0.5, 0.05); s.add(c.x);
      c.p = stick(GREY); c.p.position.set(0, -2.2, 0); c.p.scale.setScalar(0.6); s.add(c.p); },
    update(t, d, cam, c) { const p = t / d; pop(c.a, p * 5); pop(c.b, p * 5 - 0.3); breathe(c.p, t);
      c.x.visible = p > 0.55; c.x.scale.setScalar(ease(c01((p - 0.55) * 5)) + 0.001);
      const g = c01((p - 0.55) * 4); [c.a, c.b].forEach(m => m.material.color.setScalar(1 - g * 0.65));
      cam0(cam, 9.5, 9, 0, 0, p); },
  },
  // 2b „Ich meine: heute eine Seite mehr. Eine Liegestütze mehr.“
  seite: {
    setup(s, c) { ground(s, 5, -1.2);
      c.book = new THREE.Group(); const L = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.9, 0.02), mat(WHITE)); L.position.x = -0.36; const R = L.clone(); R.position.x = 0.36; c.book.add(L, R);
      c.page = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.9, 0.02), mat(GOLD)); c.page.geometry.translate(0.35, 0, 0); c.book.add(c.page); c.book.position.set(0, 1.9, 0); s.add(c.book);
      c.p1 = txt('+1 SEITE', { color: '#ffc23a', h: 0.45 }); c.p1.position.set(0, 0.95, 0.05); s.add(c.p1);
      c.p = stick(); s.add(c.p);
      c.p2 = txt('+1 LIEGESTÜTZE', { color: '#ffc23a', h: 0.45 }); c.p2.position.set(0, -1.72, 0.05); s.add(c.p2); },
    update(t, d, cam, c) { const p = t / d; c.book.visible = true;
      c.page.rotation.y = -Math.PI * ease(c01((p - 0.1) * 3)); pop(c.p1, (p - 0.25) * 4);
      rest(c.p); const u = c.p.userData; const ph = p > 0.5 ? (1 - Math.cos((p - 0.5) / 0.45 * Math.PI * 2)) / 2 : 0; // eine Wiederholung, Füße bleiben am Boden
      const h = lerp(0.72, 0.38, Math.min(1, ph)), ang = Math.asin(h / 1.52), th = Math.PI / 2 - ang;
      c.p.position.set(1.0, -1.2, 0); c.p.rotation.z = th;
      for (const a of [u.aL, u.aR]) { a.rotation.z = -th; a.scale.y = h / 0.7; } u.fL.rotation.z = u.fR.rotation.z = 0; u.fL.scale.y = u.fR.scale.y = 1;
      u.lL.rotation.z = u.lR.rotation.z = u.sL.rotation.z = u.sR.rotation.z = 0;
      pop(c.p2, (p - 0.62) * 4); cam0(cam, 9.5, 9, 0, 0, p); },
  },
  // 3 „1 Prozent. Das merkt keiner. Nicht mal du.“
  merkt: {
    setup(s, c) { ground(s, 5, -1.4); c.a = stick(); c.a.position.set(-0.9, -1.4, 0); c.b = stick(); c.b.position.set(0.9, -1.4, 0); c.b.scale.setScalar(1.01); s.add(c.a, c.b);
      c.lens = new THREE.Group(); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.05, 10, 40), mat(GOLD)); const h = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.8, 8), mat(GOLD)); h.position.set(0.55, -0.7, 0); h.rotation.z = 0.65; c.lens.add(ring, h); s.add(c.lens);
      c.q = txt('?', { color: '#ffc23a', h: 1.1 }); c.q.position.set(0, 2.2, 0); s.add(c.q); },
    update(t, d, cam, c) { const p = t / d; breathe(c.a, t); breathe(c.b, t + 1);
      const k = ease(c01(p * 1.4)); c.lens.position.set(lerp(-1.0, 1.0, (Math.sin(p * Math.PI * 2 - 1.5) + 1) / 2), 0.4 + Math.sin(p * 9) * 0.05, 0.4);
      pop(c.q, (p - 0.55) * 4); c.a.userData.head.rotation.z = 0.25 * c01((p - 0.6) * 4); c.b.userData.head.rotation.z = -0.25 * c01((p - 0.6) * 4);
      cam0(cam, 9.5, 8.6, 0, 0, k); },
  },
  // 4 „Aber rechne mal nach. Jeden Tag 1 Prozent besser. Ein ganzes Jahr lang.“
  jahr: {
    setup(s, c) { c.dots = []; const cols = 15, rows = 25, sp = 0.19; for (let i = 0; i < 365; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.075, 14), mat(0x2a2a2a));
        m.position.set((i % cols - (cols - 1) / 2) * sp, 2.0 - Math.floor(i / cols) * sp, 0); s.add(m); c.dots.push(m); }
      c.cnt = counter(s, v => `TAG ${v}`, { color: '#ffc23a', h: 0.55 }, [0, 2.75, 0.05]); },
    update(t, d, cam, c) { const p = t / d; const n = Math.round(365 * ease(c01((p - 0.15) / 0.8)));
      c.dots.forEach((m, i) => { const on = i < n; m.material.color.setHex(on ? GOLD : 0x2a2a2a); m.scale.setScalar(on && i > n - 8 ? 1.5 : 1); });
      c.cnt.set(Math.max(1, n)); cam0(cam, 9.4, 9.0, 0.1, 0.1, p); },
  },
  // 5 „1,01. 365-mal mit sich selbst malgenommen.“
  formel: {
    setup(s, c) { c.a = txt('1,01', { h: 1.6 }); c.a.position.set(-0.35, 0.3, 0); s.add(c.a); c.e = txt('365', { color: '#ffc23a', h: 0.75 }); c.e.position.set(1.75, 1.25, 0); s.add(c.e);
      c.x = []; for (let i = 0; i < 18; i++) { const m = txt('× 1,01', { color: '#5c5c5c', h: 0.28 }); m.position.set((i % 3 - 1) * 1.6, -1.3 - Math.floor(i / 3) * 0.34, 0); s.add(m); c.x.push(m); } },
    update(t, d, cam, c) { const p = t / d; pop(c.a, p * 5); pop(c.e, (p - 0.3) * 4); c.x.forEach((m, i) => pop(m, (p - 0.35 - i * 0.03) * 8)); cam0(cam, 9.6, 9.0, 0, -0.1, p); },
  },
  // 6 „Da kommt nicht 4 raus. Nicht 10. Sondern fast 38.“
  hoch: {
    setup(s, c) { const X0 = -2.3, X1 = 2.3, Y0 = -2.0, Y1 = 2.2, max = 37.78; const pts = [];
      for (let i = 0; i <= 120; i++) { const d = i / 120 * 365; pts.push(new THREE.Vector3(lerp(X0, X1, i / 120), Y0 + (Math.pow(1.01, d) - 1) / (max - 1) * (Y1 - Y0), 0)); }
      c.curve = polyline(pts, GOLD, 0.045); s.add(c.curve); c.pts = pts;
      s.add(Object.assign(ground(s, 4.8, Y0), {})); const yv = (v) => Y0 + (v - 1) / (max - 1) * (Y1 - Y0);
      c.l4 = dashed(yv(4), X0, X1); c.l10 = dashed(yv(10), X0, X1); s.add(c.l4, c.l10);
      c.t4 = txt('4', { color: '#8a8a8a', h: 0.34 }); c.t4.position.set(-2.1, yv(4) + 0.2, 0); c.t10 = txt('10', { color: '#8a8a8a', h: 0.34 }); c.t10.position.set(-2.05, yv(10) + 0.2, 0); s.add(c.t4, c.t10);
      c.cnt = counter(s, v => `× ${v.toFixed(1).replace('.', ',')}`, { color: '#ffc23a', h: 0.8 }, [-0.6, 2.9, 0.05]);
      c.dot = stick(GOLD, 0.04); c.dot.scale.setScalar(0.32); s.add(c.dot); },
    update(t, d, cam, c) { const p = t / d; const k = ease(c01((p - 0.05) / 0.85)); c.curve.userData.draw(k);
      const i = Math.min(120, Math.floor(k * 120)); c.dot.position.copy(c.pts[i]); walk(c.dot, t, 0.5); c.cnt.set(Math.pow(1.01, k * 365));
      pop(c.t4, p * 6); pop(c.t10, p * 6 - 0.5); cam0(cam, 9.4, 9.0, 0.3, 0.3, p); },
  },
  // 7 „Und andersrum? Jeden Tag 1 Prozent schlechter. Nach einem Jahr bleibt fast nichts übrig. 0,03.“
  runter: {
    setup(s, c) { const X0 = -1.9, X1 = 2.3, Y0 = -2.0, Y1 = 1.6; const pts = [];
      for (let i = 0; i <= 120; i++) { const d = i / 120 * 365; pts.push(new THREE.Vector3(lerp(X0, X1, i / 120), Y0 + Math.pow(0.99, d) * (Y1 - Y0), 0)); }
      c.curve = polyline(pts, 0x9a9a9a, 0.04); s.add(c.curve); c.pts = pts; ground(s, 4.8, Y0);
      c.cnt = counter(s, v => `× ${v.toFixed(2).replace('.', ',')}`, { color: '#f2f2f2', h: 0.8 }, [0.6, 2.6, 0.05]);
      c.p = stick(0x9a9a9a, 0.045); c.p.scale.setScalar(0.45); s.add(c.p); },
    update(t, d, cam, c) { const p = t / d; const k = ease(c01((p - 0.05) / 0.85)); c.curve.userData.draw(k);
      const i = Math.min(120, Math.floor(k * 120)); c.p.position.copy(c.pts[i]); walk(c.p, t * 0.6, 0.35);
      c.p.scale.setScalar(0.45 * lerp(1, 0.35, k)); c.p.userData.head.rotation.x = 0.4 * k; c.cnt.set(Math.pow(0.99, k * 365)); cam0(cam, 9.2, 9.0, 0.2, 0.2, p); },
  },
  // 8 „Am ersten Tag liegen beide Wege nur 2 Prozent auseinander. Unsichtbar.“
  tag1: {
    setup(s, c) { ground(s, 4, -1.3); c.a = stick(GOLD); c.b = stick(0x9a9a9a); c.a.position.set(-0.7, -1.3, 0); c.b.position.set(0.7, -1.3, 0); s.add(c.a, c.b);
      const bar = (y, col) => { const m = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.3, 0.02), mat(col)); m.geometry.translate(1.8, 0, 0); m.position.set(-1.8, y, 0); s.add(m); return m; };
      c.ba = bar(1.45, GOLD); c.bb = bar(1.0, 0x9a9a9a);
      c.la = txt('1,01', { color: '#ffc23a', h: 0.32 }); c.la.position.set(-1.45, 1.85, 0.05); c.lb = txt('0,99', { color: '#9a9a9a', h: 0.32 }); c.lb.position.set(-1.45, 0.6, 0.05); s.add(c.la, c.lb);
      c.t = txt('TAG 1', { h: 0.6 }); c.t.position.set(0, 2.55, 0.05); s.add(c.t); c.d = txt('2 % – UNSICHTBAR', { color: '#ffc23a', h: 0.36 }); c.d.position.set(0, -1.75, 0.05); s.add(c.d); },
    update(t, d, cam, c) { const p = t / d; breathe(c.a, t); breathe(c.b, t + 0.7); const k = ease(c01(p * 2.2));
      c.ba.scale.x = Math.max(0.001, k * 1.0); c.bb.scale.x = Math.max(0.001, k * 0.98); c.ba.visible = c.bb.visible = k > 0.03; pop(c.la, p * 4 - 0.3); pop(c.lb, p * 4 - 0.5);
      pop(c.t, p * 5); pop(c.d, (p - 0.45) * 4); cam0(cam, 9.0, 8.6, 0.2, 0.1, p); },
  },
  // 9 „Nach einem Jahr sind es zwei völlig verschiedene Menschen.“
  getrennt: {
    setup(s, c) { const step = (dir, col, n) => { const pts = [new THREE.Vector3(0, -0.6, 0)]; let x = 0, y = -0.6; for (let i = 0; i < n; i++) { x += dir * 0.32; pts.push(new THREE.Vector3(x, y, 0)); y += dir > 0 ? 0.3 : -0.3; pts.push(new THREE.Vector3(x, y, 0)); } return polyline(pts, col, 0.03); };
      c.up = step(1, GOLD, 7); c.dn = step(-1, 0x7a7a7a, 5); s.add(c.up, c.dn);
      c.a = stick(GOLD); c.a.scale.setScalar(0.5); c.b = stick(0x7a7a7a); c.b.scale.setScalar(0.5); s.add(c.a, c.b);
      c.t = txt('TAG 365', { h: 0.6 }); c.t.position.set(0, 2.6, 0.05); s.add(c.t); },
    update(t, d, cam, c) { const p = t / d; const k = ease(c01(p * 1.3)); c.up.userData.draw(k); c.dn.userData.draw(k);
      const ka = Math.min(6.99, k * 7), ia = Math.floor(ka); c.a.position.set((ia + 1) * 0.32, -0.6 + ia * 0.3 + (ka - ia > 0.5 ? 0.3 : 0), 0);
      const kb = Math.min(4.99, k * 5), ib = Math.floor(kb); c.b.position.set(-(ib + 1) * 0.32, -0.6 - ib * 0.3 - 0.3, 0);
      walk(c.a, t, 0.45); breathe(c.b, t); c.b.userData.head.rotation.x = 0.5; c.b.userData.body.rotation.z = 0.15;
      pop(c.t, (p - 0.2) * 4); cam0(cam, 8.4, 10.5, 0.1, 0.4, p); },
  },
  // 10a „Genau deshalb hören die meisten auf. Nach einer Woche sehen sie nichts.“
  woche: {
    setup(s, c) { c.g = ground(s, 30, -1.5); c.ticks = []; for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.25, 0.03), mat(GREY)); m.position.set(i * 1.2, -1.4, 0); s.add(m); c.ticks.push(m); }
      c.p = stick(); c.p.position.set(0, -1.5, 0); s.add(c.p);
      c.bar = new THREE.Group(); const fr = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.36, 0.02), mat(0x262626)); c.fill = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.36, 0.03), mat(GOLD)); c.fill.geometry.translate(1.6, 0, 0); c.fill.position.x = -1.6; c.bar.add(fr, c.fill); c.bar.position.set(0, 1.8, 0); s.add(c.bar);
      c.t = txt('WOCHE 1', { h: 0.5 }); c.t.position.set(0, 2.5, 0.05); s.add(c.t); },
    update(t, d, cam, c) { const p = t / d; const x = p * 7.2; c.p.position.x = x; walk(c.p, t, 0.5);
      c.fill.scale.x = 0.01 + 0.06 * p; c.bar.position.x = x; c.t.position.x = x; pop(c.t, p * 5);
      cam.position.set(x, 0.2, 9); cam.lookAt(x, 0.2, 0); },
  },
  // 10b „Und denken, es bringt nichts.“
  aufhoeren: {
    setup(s, c) { ground(s, 6, -1.5); c.p = stick(); c.p.position.set(0, -1.5, 0); s.add(c.p);
      c.t = txt('BRINGT NICHTS?', { color: '#8a8a8a', h: 0.5 }); c.t.position.set(0, 1.9, 0.05); s.add(c.t);
      const bench = new THREE.Group(); const top = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.05, 0.05), mat(GREY)); top.position.y = 0.45; bench.add(top);
      for (const x of [-0.45, 0.45]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.45, 0.05), mat(GREY)); l.position.set(x, 0.225, 0); bench.add(l); } bench.position.set(0, -1.5, -0.05); s.add(bench); c.bench = bench; },
    update(t, d, cam, c) { const p = t / d; const k = ease(c01((p - 0.1) * 2.5)); rest(c.p); const u = c.p.userData;
      u.body.position.y = 0.92 - 0.42 * k; u.lL.rotation.z = -1.4 * k; u.lR.rotation.z = -1.4 * k; u.sL.rotation.z = 1.6 * k; u.sR.rotation.z = 1.6 * k; // setzt sich hin
      u.head.rotation.x = 0.0; u.body.rotation.z = 0.0; u.head.position.y = 0.95 - 0.12 * k; u.aL.rotation.z = -0.15; u.aR.rotation.z = 0.15;
      c.p.userData.color; const g = 1 - 0.55 * k; c.p.traverse(o => o.material && o.material.color.setHex(WHITE).multiplyScalar(g)); pop(c.t, (p - 0.35) * 4);
      cam0(cam, 8.5, 7.8, 0, -0.3, p); },
  },
  // 11a „Wie beim Training. Ein Tag macht keinen Unterschied.“
  training1: {
    setup(s, c) { ground(s, 5, -1.6); c.p = stick(WHITE, 0.04); c.p.position.set(0, -1.6, 0); s.add(c.p); c.bar = barbell(WHITE); s.add(c.bar);
      c.t = txt('1 TAG', { h: 0.6 }); c.t.position.set(0, 2.2, 0.05); s.add(c.t); },
    update(t, d, cam, c) { lift(c, t, d, 0.6); pop(c.t, t / d * 5); cam0(cam, 8.8, 8.4, 0, 0, t / d); },
  },
  // 11b „Ein Jahr macht alles.“
  training2: {
    setup(s, c) { ground(s, 5, -1.6); c.p = stick(GOLD, 0.085); c.p.position.set(0, -1.6, 0); c.p.scale.set(1.08, 1.08, 1); s.add(c.p); c.bar = barbell(GOLD, 3); s.add(c.bar);
      c.t = txt('1 JAHR', { color: '#ffc23a', h: 0.7 }); c.t.position.set(0, 2.2, 0.05); s.add(c.t); },
    update(t, d, cam, c) { lift(c, t, d, 1.2); pop(c.t, t / d * 5); cam0(cam, 8.8, 8.0, 0, 0, t / d); },
  },
  // 12 „Du musst heute nicht gewinnen. Du musst heute nur nicht aufhören.“
  treppe: {
    setup(s, c) { const pts = []; let x = -2.2, y = -2.2; pts.push(new THREE.Vector3(x, y, 0)); for (let i = 0; i < 26; i++) { x += 0.35; pts.push(new THREE.Vector3(x, y, 0)); y += 0.3; pts.push(new THREE.Vector3(x, y, 0)); }
      c.st = polyline(pts, WHITE, 0.03); s.add(c.st); c.pts = pts;
      c.sun = new THREE.Mesh(new THREE.CircleGeometry(0.6, 48), mat(GOLD)); c.sun.position.set(4.4, 6.1, -0.5); s.add(c.sun);
      c.halo = new THREE.Mesh(new THREE.CircleGeometry(1.1, 48), mat(GOLD, 0.18)); c.halo.position.set(4.4, 6.1, -0.6); s.add(c.halo);
      c.p = stick(); c.p.scale.setScalar(0.55); s.add(c.p);
      c.t1 = txt('NICHT GEWINNEN.', { color: '#8a8a8a', h: 0.38 }); c.t2 = txt('NICHT AUFHÖREN.', { color: '#ffc23a', h: 0.46 }); s.add(c.t1, c.t2); },
    update(t, d, cam, c) { const p = t / d; c.st.userData.draw(1); const steps = 1 + p * 14, i = Math.floor(steps), f = steps - i;
      const x = -2.2 + 0.35 * i + 0.35 * Math.min(1, f * 1.4), y = -2.2 + 0.3 * (i - 1) + 0.3 * c01((f - 0.6) * 3);
      c.p.position.set(x - 0.15, y, 0); walk(c.p, t, 0.45);
      cam.position.set(x + 0.4, y + 1.0, 7.5); cam.lookAt(x + 0.4, y + 1.2, 0);
      c.t1.position.set(x + 0.4, y + 3.1, 0.05); c.t2.position.set(x + 0.4, y + 2.55, 0.05);
      pop(c.t1, p * 5); pop(c.t2, (p - 0.5) * 4); c.halo.scale.setScalar(1 + Math.sin(t * 2) * 0.05); },
  },
  // 13 „Was ist dein 1 Prozent für heute? Schreib's in die Kommentare.“
  cta: {
    setup(s, c) { ground(s, 4, -1.7); c.p = stick(); c.p.position.set(0, -1.7, 0); s.add(c.p);
      c.t = txt('DEIN 1 %', { color: '#ffc23a', h: 0.9 }); c.t.position.set(0, 2.7, 0.05); c.t2 = txt('FÜR HEUTE?', { h: 0.55 }); c.t2.position.set(0, 1.85, 0.05); s.add(c.t, c.t2);
      c.k = txt('↓ KOMMENTIER', { color: '#ffc23a', h: 0.4 }); c.k.position.set(0, 1.2, 0.05); s.add(c.k); },
    update(t, d, cam, c) { const p = t / d; breathe(c.p, t); const u = c.p.userData; const k = ease(c01(p * 3));
      u.aR.rotation.set(-1.45 * k, 0, 0.35 - 0.15 * k); u.fR.rotation.z = 0; // zeigt in die Kamera
      pop(c.t, p * 5); pop(c.t2, p * 5 - 0.4); pop(c.k, (p - 0.45) * 4); cam0(cam, 9.0, 8.4, 0, 0, p); },
  },
};

function barbell(color, plates = 1) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.4, 8), mat(color)); b.rotation.z = Math.PI / 2; g.add(b);
  for (const sx of [-1, 1]) for (let i = 0; i < plates; i++) { const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.32 + i * 0.03, 0.32 + i * 0.03, 0.07, 20), mat(color)); pl.rotation.z = Math.PI / 2; pl.position.x = sx * (0.95 + i * 0.1); g.add(pl); }
  return g; }
function lift(c, t, d, speed) { // Überkopfdrücken: Hantel immer in den Händen
  rest(c.p); const u = c.p.userData; const ph = (1 - Math.cos(t * speed * Math.PI * 2 / 1.6)) / 2; // 0 = Schulter, 1 = oben
  u.aL.rotation.z = lerp(-2.0, -2.9, ph); u.aR.rotation.z = lerp(2.0, 2.9, ph); u.fL.rotation.z = lerp(-1.9, -0.25, ph); u.fR.rotation.z = lerp(1.9, 0.25, ph);
  c.p.updateMatrixWorld(true); const a = new THREE.Vector3(), b = new THREE.Vector3(); u.fL.userData.end.getWorldPosition(a); u.fR.userData.end.getWorldPosition(b);
  c.bar.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, 0); }
export { rest, walk, breathe, txt, counter, pop, fadeIn, polyline, mat, barbell, lift };
