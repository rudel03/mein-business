// Zusatz-Bausteine für den Spielstand-Look (Motivation m004/m005 …): Symbole + fertige Schluss-Einstellungen (Speichern / Kommentieren).
import * as THREE from 'three';
import { pop, polyline } from './einprozent.js';
import { c01, lerp, out3, ease, WHITE, GREY, DIM, YEL, RED, FY, txt, title, card, xMark, check, ring, bubble, bookmark, bean, reset, idle, cheer, P, A, stage, cam, pts2, basic } from './spielstand.js';

const std = (c = 0xececf0, r = 0.55) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
const shadow = (g) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };

export function phone(w = 1.0, h = 1.8) { const g = new THREE.Group(); g.add(card(w, h, WHITE, 0.03)); const sp = new THREE.Mesh(new THREE.BoxGeometry(w * 0.25, 0.03, 0.02), basic(GREY)); sp.position.y = h / 2 - 0.12; g.add(sp); return g; }
export function miniPhone() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.4, 0.04), std(0x2a2a30, 0.3)); g.add(b);
  const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.34), basic(0x9fd8ff)); sc.position.z = 0.021; g.add(sc); g.userData.screen = sc; return shadow(g); }
export function donut() { const m = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.05, 10, 24), std(0xe9e9ee, 0.5)); return shadow(m); }
export function flask(color = WHITE) { return polyline(pts2([[-0.07, 0.16], [-0.07, 0.03], [-0.16, -0.13], [0.16, -0.13], [0.07, 0.03], [0.07, 0.16]]), color, 0.018); }
export function moon(color = WHITE) { const p = []; for (let i = 0; i <= 20; i++) { const a = -Math.PI * 0.75 + i / 20 * Math.PI * 1.5; p.push([Math.cos(a) * 0.2, Math.sin(a) * 0.2]); }
  for (let i = 20; i >= 0; i--) { const a = -Math.PI * 0.6 + i / 20 * Math.PI * 1.2; p.push([0.09 + Math.cos(a) * 0.14, Math.sin(a) * 0.15]); } p.push(p[0]); return polyline(pts2(p), color, 0.018); }
export function pin(color = WHITE) { const g = new THREE.Group(); g.add(ring(0.12, color, 0.022)); g.add(polyline(pts2([[-0.11, -0.05], [0, -0.3], [0.11, -0.05]]), color, 0.022)); return g; }
export function clockIcon(color = WHITE) { const g = new THREE.Group(); g.add(ring(0.22, color, 0.022)); g.add(polyline(pts2([[0, 0.14], [0, 0], [0.1, 0]]), color, 0.022)); return g; }
export function table(w = 1.0) { const g = new THREE.Group(); const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, 0.55), std(0xd8d8de)); top.position.y = 0.72; g.add(top);
  for (const x of [-w / 2 + 0.06, w / 2 - 0.06]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.72, 0.05), std(0xbdbdc4)); l.position.set(x, 0.36, 0); g.add(l); } return shadow(g); }
export function chips() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.36, 0.1), std(0xffffff, 0.35)); g.add(b);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.09), basic(YEL)); s.position.z = 0.051; g.add(s); return shadow(g); }
export function sportBag() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.42, 8, 16), std(0xe6e6ea, 0.5)); b.rotation.z = Math.PI / 2; b.position.y = 0.17; g.add(b);
  const h = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.025, 8, 20, Math.PI), std(0xbdbdc4)); h.position.y = 0.32; g.add(h); return shadow(g); }
export function bed() { const g = new THREE.Group(); const f = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.32, 0.85), std(0xd5d5dc)); f.position.y = 0.16; g.add(f);
  const m = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.12, 0.8), std(0xf4f4f6, 0.7)); m.position.y = 0.38; g.add(m);
  const p = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.42, 6, 12), std(0xffffff, 0.8)); p.rotation.x = Math.PI / 2; p.scale.set(1.5, 1, 0.6); p.position.set(-0.5, 0.5, 0); g.add(p); g.userData.pillow = p;
  const hb = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.6, 0.85), std(0xc4c4cc)); hb.position.set(-0.75, 0.3, 0); g.add(hb); return shadow(g); }
export function bookBox() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.24), std(0xffffff, 0.5)); g.add(b); const s = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.065, 0.03), basic(YEL)); s.position.z = -0.11; g.add(s); return shadow(g); }
export function door() { const g = new THREE.Group(); g.add(card(0.95, 1.95, WHITE)); const k = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), basic(WHITE)); k.position.set(0.3, -0.05, 0.03); g.add(k); return g; }
export function notebook(w = 1.9, h = 1.55, name = '') { const g = card(w, h, WHITE); for (let i = 0; i < 5; i++) { const sp = ring(0.05, GREY, 0.012); sp.position.set(-w / 2 + 0.25 + i * (w - 0.5) / 4, h / 2, 0.02); g.add(sp); }
  if (name) { const t = title(name, 0.11); t.position.set(0, h / 2 - 0.2, 0.02); g.add(t); } return g; }
export function stairs(n = 5, w = 0.35, hh = 0.16) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, hh * (i + 1), 0.6), std(0xd0d0d6)); b.position.set(i * w, hh * (i + 1) / 2, 0); g.add(b); } return shadow(g); }
export function arrow(len = 0.5, color = WHITE) { return polyline(pts2([[-len / 2, 0], [len / 2, 0], [len / 2 - 0.1, 0.09], [len / 2, 0], [len / 2 - 0.1, -0.09]]), color, 0.022); }
export function labelCard(text, { w, h = 0.6, th = 0.22, color = WHITE, frame = WHITE } = {}) { const W = w || Math.max(1.0, text.length * th * 0.62 + 0.45);
  const g = card(W, h, frame); const t = txt(text, { h: th, color, glow: 4 }); t.position.z = 0.01; g.add(t); g.userData.w = W; return g; }

// Zimmer-Umriss (Rückwand, Seitenkanten, Boden) – Teile in userData.parts nacheinander aufploppen lassen
export function roomFrame(w = 3.0, h = 2.3, dz = 1.6, color = WHITE) { const g = new THREE.Group(); const parts = []; const L = (arr) => { const p = polyline(arr.map(([x, y, z]) => new THREE.Vector3(x, y, z)), color, 0.02); g.add(p); parts.push(p); return p; };
  const y0 = FY + 0.01, y1 = FY + h, zb = -dz / 2 - 0.4, zf = dz / 2;
  L([[-w / 2, y0, zf], [-w / 2, y0, zb], [w / 2, y0, zb], [w / 2, y0, zf]]);
  L([[-w / 2, y0, zb], [-w / 2, y1, zb]]); L([[w / 2, y0, zb], [w / 2, y1, zb]]); L([[-w / 2, y1, zb], [w / 2, y1, zb]]);
  L([[-w / 2, y1, zb], [-w / 2, y1, zf]]); L([[w / 2, y1, zb], [w / 2, y1, zf]]);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ color: 0x1a1a1f, roughness: 0.9 })); wall.position.set(0, FY + h / 2, zb - 0.01); wall.receiveShadow = true; g.add(wall); parts.unshift(wall);
  g.userData.parts = parts; return g; }
export function star(r = 0.16, color = YEL) { const p = []; for (let i = 0; i <= 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; p.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return polyline(pts2(p), color, 0.02); }
export function cabinet() { const g = new THREE.Group(); const m = std(0xd5d5dc); const body = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.0, 0.5), m); body.position.y = 1.0; g.add(body);
  for (const y of [0.65, 1.3]) { const sh = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.04, 0.46), std(0xbdbdc4)); sh.position.set(0, y, 0.03); g.add(sh); }
  const inner = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.9, 0.02), std(0x2a2a30, 0.9)); inner.position.set(0, 1.0, 0.0); g.add(inner); body.material = m; body.scale.z = 0.12; body.position.z = -0.25;
  const sides = [-0.44, 0.44].map((x) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.0, 0.5), m); b.position.set(x, 1.0, 0); g.add(b); return b; });
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.5), m); top.position.y = 2.0; g.add(top); const bot = top.clone(); bot.position.y = 0.02; g.add(bot);
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.62, 0.03), std(0xe8e8ee)); door.position.set(0, 1.66, 0.26); g.add(door); g.userData.door = door; return shadow(g); }

// ---------- Schluss-Einstellungen ----------
// „Speicher dir das …“ – Lesezeichen füllt sich; Karte mit Grund erscheint auf ihrem Wort
export function saveShot(cardText, keys = [], { th = 0.15, x = 0.3 } = {}) {
  return {
    setup(s, c) { c.st = stage(s); c.bm = bookmark(YEL); c.bm.position.set(0.12, -0.4, 0.3); s.add(c.bm);
      c.tag = cardText ? labelCard(cardText, { th }) : null; if (c.tag) { c.tag.position.set(x, 0.72, 0.35); s.add(c.tag); }
      c.p = bean(); c.p.position.set(-1.05, FY, 0); c.p.userData.fig.rotation.y = 0.5; s.add(c.p); },
    update(t, d, camera, c) { c.st.tick(t); const tS = A(c, ['speicher', 'speichere'], 0.1), tK = A(c, keys, tS + 0.7);
      P(c.bm, t, tS); const kf = out3((t - tS - 0.25) * 2.5); c.bm.userData.fill.visible = kf > 0; c.bm.userData.fill.scale.set(1, Math.max(0.001, kf), 1); c.bm.userData.fill.position.y = 0.6 * (1 - kf);
      if (c.tag) P(c.tag, t, tK); P(c.p, t, 0); reset(c.p); idle(c.p, t); c.p.userData.aR.rotation.z = lerp(0.1, 2.0, out3((t - tS) * 3)); c.p.userData.aR.rotation.x = -0.3 * out3((t - tS) * 3);
      c.st.aim(-0.3); cam(camera, 0, 0.95, lerp(7.0, 6.6, ease(t / d)), 0, -0.45); },
  };
}
// „Schreib in die Kommentare …“ – Blase mit Tipp-Punkten, dann Beispiel-Antwort
export function commentShot(head, answer, headKeys, answerKeys) {
  return {
    setup(s, c) { c.st = stage(s); c.bub = bubble(3.0, 1.05, WHITE); c.bub.position.set(0.15, 0.25, 0.3); s.add(c.bub);
      c.dots = []; for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), basic(GREY)); m.position.set(-0.1 + i * 0.25, 0.12, 0.34); s.add(m); c.dots.push(m); }
      c.t1 = title(head, 0.12, GREY); c.t1.position.set(0.15, 0.5, 0.34); s.add(c.t1); c.t2 = txt(answer, { h: 0.24, color: YEL, glow: 8 }); c.t2.position.set(0.15, 0.12, 0.34); s.add(c.t2);
      c.p = bean(); c.p.position.set(-1.05, FY, 0.2); c.p.userData.fig.rotation.y = 0.35; s.add(c.p); },
    update(t, d, camera, c) { c.st.tick(t); const tK = A(c, ['kommentare', 'kommentar'], 0.5), tH = A(c, headKeys, tK + 0.5), tA = A(c, answerKeys, d - 0.5);
      P(c.bub, t, tK); c.dots.forEach((m, i) => { m.visible = t > tK + 0.15 && t < tA; m.position.y = 0.12 + Math.max(0, Math.sin(t * 9 - i * 0.9)) * 0.07; });
      P(c.t1, t, tH); P(c.t2, t, tA); reset(c.p); idle(c.p, t); if (t > tA) cheer(c.p, c01((t - tA) * 4), t);
      c.st.aim(-0.2); cam(camera, 0, 0.95, lerp(7.0, 6.6, ease(t / d)), 0, -0.45); },
  };
}
// drei Regel-Karten (kleiner, oben) – für „Drei Regeln.“
export function threeCards(s) { const arr = []; for (let i = 0; i < 3; i++) { const g = new THREE.Group(); g.add(card(0.7, 0.85)); const v = txt(String(i + 1), { h: 0.42, color: YEL }); v.position.z = 0.01; g.add(v);
  g.position.set((i - 1) * 0.9, 0.25, 0.4); s.add(g); arr.push(g); } return arr; }
export { pop, polyline };
