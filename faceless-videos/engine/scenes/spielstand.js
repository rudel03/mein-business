// Motivation m003 „66 Tage“ – „Spielstand-Look“ nach Referenz 08 (Inhaber 16.12.2026: „besonders die Art der Animation und der Gestaltung“):
// weiche, gesichtslose, matt-weiße 3D-Figuren im Scheinwerfer, dunkler Raum mit Spiegelboden, schwebender Staub, feines Punkt-Raster,
// Spiel-Anzeigen (kleiner Titel + große Zahl, die live zählt) über den Dingen, ruhige Kamera. Monochrom + EIN Akzent (Gelb, Rot nur für Abbruch).
// Regel Motivation: jedes Objekt erscheint GENAU auf seinem Wort (c.at), oberes Drittel bleibt frei für die Satz-Untertitel.
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { pop, polyline } from './einprozent.js';

const c01 = (t) => Math.max(0, Math.min(1, t));
const lerp = (a, b, t) => a + (b - a) * t;
const out3 = (t) => 1 - Math.pow(1 - c01(t), 3);
const ease = (t) => { t = c01(t); return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
const WHITE = 0xf2f2f2, GREY = 0x8a8a92, DIM = 0x45454d, YEL = 0xffd400, RED = 0xff4d5e;
const FY = -2.2; // Boden

export const fx = { exposure: 1.0, bloom: [0.28, 0.5, 0.85], noCut: true };
export const sky = new Proxy({}, { get: () => 'black' });

// ---------- Text & Anzeigen ----------
const css = (hex) => '#' + hex.toString(16).padStart(6, '0');
function txt(text, { color = WHITE, h = 0.4, weight = 800, glow = 10, track = 0 } = {}) {
  const cv = document.createElement('canvas'), g = cv.getContext('2d'), fs = 200, pad = 60;
  const font = `${weight} ${fs}px Inter, "DejaVu Sans", sans-serif`;
  g.font = font; if (track) g.letterSpacing = track + 'px';
  const w = Math.ceil(g.measureText(text).width) + pad * 2; cv.width = w; cv.height = Math.ceil(fs * 1.25) + pad * 2;
  g.font = font; if (track) g.letterSpacing = track + 'px';
  g.textAlign = 'center'; g.textBaseline = 'middle'; const c = css(color), x = w / 2 + track / 2, y = cv.height / 2 + fs * 0.05;
  g.fillStyle = c; if (glow) { g.shadowColor = c; g.shadowBlur = glow; g.fillText(text, x, y); } g.shadowBlur = 0; g.fillText(text, x, y);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const H = h * cv.height / fs;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(H * w / cv.height, H), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false, fog: false }));
  m.renderOrder = 10; m.userData.noReflect = true; return m;
}
const title = (t, h = 0.12, color = GREY) => txt(t, { h, color, weight: 700, glow: 0, track: 26 });
function counter(parent, fmt, opts, pos = [0, 0, 0]) {
  const o = { last: null, mesh: null, opts: { ...opts }, set(v) { const t = fmt(v); if (t === o.last) return; o.last = t;
    if (o.mesh) { parent.remove(o.mesh); o.mesh.geometry.dispose(); o.mesh.material.map.dispose(); o.mesh.material.dispose(); }
    o.mesh = txt(t, o.opts); o.mesh.position.set(...pos); parent.add(o.mesh); },
    color(hex) { if (o.opts.color === hex) return; o.opts.color = hex; const l = o.last; o.last = null; o.set.call(o, l === null ? '' : l, true); } };
  return o;
}
// Spiel-Anzeige: kleiner gesperrter Titel über großer Zahl (wie „NET WORTH $…“ in der Vorlage)
function hud(parent, name, fmt = (v) => String(v), { h = 0.42, color = WHITE } = {}) {
  const g = new THREE.Group(); const tl = title(name, h * 0.3); tl.position.y = h * 0.82; g.add(tl);
  const raw = { v: null }; const cnt = counter(g, (v) => fmt(v), { h, color });
  g.userData = { set: (v) => { raw.v = v; cnt.set(v); }, color: (hex) => { if (cnt.opts.color === hex) return; cnt.opts.color = hex; cnt.last = null; cnt.set(raw.v); } };
  parent.add(g); return g;
}

// ---------- Formen ----------
const basic = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, toneMapped: false });
function pts2(arr, z = 0) { return arr.map(([x, y]) => new THREE.Vector3(x, y, z)); }
function rrectPts(w, h, r = 0.12, n = 6) {
  const p = []; const cs = [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, Math.PI / 2], [-w / 2 + r, -h / 2 + r, Math.PI], [w / 2 - r, -h / 2 + r, 1.5 * Math.PI]];
  for (const [cx, cy, a0] of cs) for (let i = 0; i <= n; i++) { const a = a0 + i / n * Math.PI / 2; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  p.push(p[0]); return pts2(p);
}
function card(w, h, color = WHITE, tube = 0.025) { // Rahmen + dunkle Fläche (verdeckt den Hintergrund)
  const g = new THREE.Group(); g.add(polyline(rrectPts(w, h, 0.12), color, tube));
  const f = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.04, h - 0.04), new THREE.MeshStandardMaterial({ color: 0x141418, roughness: 0.8, transparent: true, opacity: 0.92 })); f.position.z = -0.02; g.add(f);
  return g;
}
function xMark(size = 0.5, color = RED, th = 0.07) { const g = new THREE.Group(); for (const r of [0.785, -0.785]) { const m = new THREE.Mesh(new THREE.BoxGeometry(size, th, 0.03), basic(color)); m.rotation.z = r; g.add(m); } return g; }
const check = (s = 1, color = YEL, tube = 0.04) => polyline(pts2([[-0.3 * s, 0], [-0.08 * s, -0.22 * s], [0.34 * s, 0.26 * s]]), color, tube);
const ring = (r = 0.18, color = WHITE, tube = 0.022) => new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 40), basic(color));
function quitIcon() { const g = new THREE.Group(); g.add(ring(0.22, RED, 0.025)); const x = xMark(0.26, RED, 0.045); x.position.z = 0.01; g.add(x); return g; }
function dashes(x0, x1, y, z, color = GREY, dash = 0.14, gap = 0.1, th = 0.018) {
  const g = new THREE.Group(); for (let x = x0; x < x1; x += dash + gap) { const m = new THREE.Mesh(new THREE.BoxGeometry(Math.min(dash, x1 - x), th, th), basic(color)); m.position.set(x + dash / 2, y, z); g.add(m); } return g;
}
function bar(w, h, name) { // Fortschrittsbalken mit Titel
  const g = new THREE.Group(); g.add(polyline(rrectPts(w, h, h / 2 - 0.01, 6), WHITE, 0.018));
  const fill = new THREE.Mesh(new THREE.BoxGeometry(1, h - 0.07, 0.02), basic(WHITE)); fill.position.x = -w / 2 + 0.035; g.add(fill);
  if (name) { const t = title(name, 0.11); t.position.y = h / 2 + 0.16; g.add(t); }
  g.userData = { fill, set: (k, col) => { const L = Math.max(0.0001, (w - 0.07) * c01(k)); fill.scale.x = L; fill.position.x = -w / 2 + 0.035 + L / 2; if (col !== undefined) fill.material.color.setHex(col); } };
  g.userData.set(0); return g;
}
function bubble(w, h, color = WHITE) { const g = card(w, h, color); g.add(polyline(pts2([[-w * 0.18, -h / 2], [-w * 0.3, -h / 2 - 0.32], [-w * 0.04, -h / 2]]), color, 0.025)); return g; }
function bookmark(color = YEL) {
  const g = new THREE.Group(); const shape = [[-0.42, 0.6], [0.42, 0.6], [0.42, -0.6], [0, -0.28], [-0.42, -0.6], [-0.42, 0.6]];
  g.add(polyline(pts2(shape), color, 0.035));
  const sh = new THREE.Shape(); sh.moveTo(-0.42, 0.6); for (const [x, y] of shape.slice(1)) sh.lineTo(x, y);
  const fill = new THREE.Mesh(new THREE.ShapeGeometry(sh), basic(color, 0.95)); fill.position.z = -0.01; g.add(fill); g.userData.fill = fill; return g;
}

// ---------- Spielfigur – mehrere Bauarten (Inhaber 17.12.2026: „die Figürchen auch mal ändern“) ----------
//  'bean'      = weiche, matt-weiße Bohne (m003–m005)
//  'mannequin' = Holz-Gliederpuppe: schmaler Körper aus Brust + Becken, ovaler Kopf, Kugelgelenke, warmes Holz
//  'block'     = kantige Spielfigur aus Quadern (Kopf = Würfel), hellgrau, wie ein Bauklotz-Männchen
//  'chibi'     = großer runder Kopf, kleiner Körper, glänzende Pastellfarbe (Farbe wählbar)
// Gleiches Gerüst (body, torso, head, aL/aR, lL/lR, shoes) → alle Posen funktionieren mit jeder Bauart.
let FIG = 'bean', FIGOPT = {};
export function setFigure(name, opt = {}) { FIG = name; FIGOPT = opt; }
const FIGCOL = { bean: WHITE, mannequin: 0xd8b48c, block: 0xdedee4, chibi: 0xf2c9d4 };
// 'person' = echte Typen, gesichtslos (Inhaber 17.12.2026): menschliche Proportionen, Kleidung + Frisur, glatter Kopf ohne Gesicht.
//  setFigure('person', { type: 'sport' | 'buero' | 'student' | 'handwerk' | 'laeufer', top, bottom, hair }) – Farben optional überschreibbar.
//  Graue Gegen-Figuren (color GREY/DIM) werden komplett einfarbig in diesem Grau gebaut.
const SKIN = 0xe4d8cc;
const TYPES = {
  sport:    { top: 0x3f6f8e, bottom: 0x26262c, shoe: 0xeeeeee, hair: 0x3a2a20, hairStyle: 'ponytail', sleeves: false },
  buero:    { top: 0xe9e9ee, bottom: 0x3a3f4a, shoe: 0x1e1e22, hair: 0x2b2522, hairStyle: 'short', sleeves: true, tie: 0x7a2a38 },
  student:  { top: 0x6f7d62, bottom: 0x44556e, shoe: 0xdedede, hair: 0x4a3524, hairStyle: 'beanie', beanie: 0xb5653a, sleeves: true, hood: true },
  handwerk: { top: 0x9a9aa0, bottom: 0x35506e, shoe: 0x3a2c22, hair: 0x2b2522, hairStyle: 'cap', cap: 0x35506e, sleeves: true, overall: true },
  laeufer:  { top: 0xc4553f, bottom: 0x2a2a30, shoe: 0xeeeeee, hair: 0x1f1b18, hairStyle: 'short', sleeves: false, shorts: true },
};
function person(color, simple) {
  const T = { ...TYPES[FIGOPT.type || 'sport'], ...FIGOPT };
  const mono = color !== WHITE; // Gegen-Figur: alles in einer Farbe
  const M = (c, r = 0.6) => new THREE.MeshStandardMaterial({ color: mono ? new THREE.Color(color).multiplyScalar(c === SKIN ? 1.08 : 0.92) : c, roughness: r, metalness: 0 });
  const skin = M(SKIN, 0.5), top = M(T.top, 0.7), bot = M(T.bottom, 0.75), shoe = M(T.shoe, 0.5), hair = M(T.hair, 0.8);
  const root = new THREE.Group(), tilt = new THREE.Group(), fig = new THREE.Group(), body = new THREE.Group();
  root.add(tilt); tilt.add(fig); fig.add(body); fig.scale.setScalar(FIGOPT.scale ?? 0.93); // etwa so hoch wie die Bohne
  const mesh = (g, m, parent, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); parent.add(o); return o; };
  // Rumpf: Oberteil + Hüfte in Hosenfarbe
  const torso = mesh(new THREE.CapsuleGeometry(0.2, 0.36, 8, 20), top, body, 0, 1.1); torso.scale.set(1.2, 1, 0.78);
  const hips = mesh(new THREE.CapsuleGeometry(0.17, 0.08, 6, 16), T.overall ? top : bot, body, 0, 0.82); hips.scale.set(1.15, 1, 0.75);
  if (T.overall) { hips.material = bot; const bib = mesh(new THREE.BoxGeometry(0.3, 0.3, 0.05), bot, body, 0, 1.08, 0.13);
    for (const x of [-0.12, 0.12]) { const st = mesh(new THREE.BoxGeometry(0.05, 0.36, 0.3), bot, body, x, 1.3, 0); st.scale.z = 0.95; } bib.castShadow = true; }
  if (T.tie) { const tie = mesh(new THREE.BoxGeometry(0.06, 0.3, 0.02), M(T.tie, 0.5), body, 0, 1.18, 0.15); tie.rotation.x = -0.12; }
  if (T.hood) { const hd = mesh(new THREE.TorusGeometry(0.13, 0.055, 8, 18), top, body, 0, 1.4, -0.05); hd.rotation.x = Math.PI / 2 + 0.35; }
  mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.14, 12), skin, body, 0, 1.44);
  const head = mesh(new THREE.SphereGeometry(0.15, 28, 20), skin, body, 0, 1.62); head.scale.set(0.9, 1.1, 0.98);
  // Frisur / Kopfbedeckung (Kind von head → dreht mit)
  const cap = (m, th = 0.55, sc = 1.07) => { const h = new THREE.Mesh(new THREE.SphereGeometry(0.15, 24, 14, 0, Math.PI * 2, 0, Math.PI * th), m); h.scale.setScalar(sc); h.rotation.x = -0.18; head.add(h); return h; };
  if (T.hairStyle === 'ponytail') { cap(hair, 0.5); const pt = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.16, 6, 10), hair); pt.position.set(0, 0.02, -0.17); pt.rotation.x = 0.5; head.add(pt);
    const tie = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), hair); tie.position.set(0, 0.09, -0.14); head.add(tie); }
  else if (T.hairStyle === 'beanie') { cap(M(T.beanie, 0.9), 0.5, 1.1); const rim = new THREE.Mesh(new THREE.TorusGeometry(0.152, 0.025, 8, 24), M(T.beanie, 0.9)); rim.rotation.x = Math.PI / 2 - 0.18; rim.position.y = 0.035; head.add(rim);
    const bob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 8), M(T.beanie, 0.9)); bob.position.y = 0.175; head.add(bob); }
  else if (T.hairStyle === 'cap') { cap(M(T.cap, 0.6), 0.48, 1.08); const br = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.015, 20, 1, false, -Math.PI / 2 - 0.9, 1.8), M(T.cap, 0.6)); br.position.set(0, 0.04, 0.07); br.scale.z = 1.3; head.add(br); }
  else cap(hair, 0.42);
  const u = { root, tilt, fig, body, torso, head, m: top, headY: head.position.y, style: 'person' };
  if (!simple) {
    const limb = (parent, x, y, r, len, mUp, mLow, hand, foot) => { const g = new THREE.Group(); g.position.set(x, y, 0);
      const up = new THREE.Mesh(new THREE.CapsuleGeometry(r, len * 0.5, 6, 12), mUp); up.position.y = -len * 0.28; g.add(up);
      const lo = new THREE.Mesh(new THREE.CapsuleGeometry(r * 0.9, len * 0.5, 6, 12), mLow); lo.position.y = -len * 0.75; g.add(lo);
      if (hand) { const h = new THREE.Mesh(new THREE.SphereGeometry(r * 1.05, 12, 8), skin); h.position.y = -len * 1.08; g.add(h); }
      if (foot) { const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.12, 6, 10), shoe); f.rotation.x = Math.PI / 2; f.position.set(0, -len * 1.05, 0.05); g.add(f); }
      parent.add(g); return g; };
    const armUp = T.sleeves ? top : skin, armLow = T.sleeves ? top : skin;
    u.aL = limb(body, -0.27, 1.32, 0.058, 0.56, armUp, armLow, true); u.aR = limb(body, 0.27, 1.32, 0.058, 0.56, armUp, armLow, true);
    const legLow = T.shorts ? skin : bot;
    u.lL = limb(fig, -0.1, 0.78, 0.075, 0.68, bot, legLow, false, true); u.lR = limb(fig, 0.1, 0.78, 0.075, 0.68, bot, legLow, false, true);
    u.shoes = [u.lL, u.lR].map((l) => { const s = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.14, 6, 12), new THREE.MeshStandardMaterial({ color: YEL, roughness: 0.4, emissive: YEL, emissiveIntensity: 0.25 }));
      s.rotation.x = Math.PI / 2; s.position.set(0, -0.72, 0.06); s.visible = false; l.add(s); return s; });
  }
  root.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  root.userData = u; return root;
}
function bean(color = WHITE, simple = false, style = FIG) {
  if (style === 'person') return person(color, simple);
  const base = FIGOPT.color ?? FIGCOL[style] ?? WHITE; const col = color === WHITE ? base : color;
  const m = style === 'chibi' ? new THREE.MeshStandardMaterial({ color: col, roughness: 0.22, metalness: 0.0 })
    : style === 'mannequin' ? new THREE.MeshStandardMaterial({ color: col, roughness: 0.62, metalness: 0 })
    : style === 'block' ? new THREE.MeshStandardMaterial({ color: col, roughness: 0.5, metalness: 0, flatShading: true })
    : new THREE.MeshStandardMaterial({ color: col, roughness: 0.42, metalness: 0 });
  const dark = new THREE.MeshStandardMaterial({ color: new THREE.Color(col).multiplyScalar(0.62), roughness: 0.6 });
  const root = new THREE.Group(), tilt = new THREE.Group(), fig = new THREE.Group(), body = new THREE.Group();
  root.add(tilt); tilt.add(fig); fig.add(body);
  let torso, head;
  if (style === 'mannequin') {
    torso = new THREE.Group(); const chest = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 16), m); chest.scale.set(1.0, 1.15, 0.7); chest.position.y = 0.95;
    const hip = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 14), m); hip.scale.set(1.1, 0.8, 0.75); hip.position.y = 0.45;
    const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.3, 14), dark); waist.position.y = 0.66; torso.add(chest, hip, waist); body.add(torso);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.18, 10), dark); neck.position.y = 1.33; body.add(neck);
    head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), m); head.scale.set(0.9, 1.2, 0.95); head.position.y = 1.55; body.add(head);
  } else if (style === 'block') {
    torso = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.82, 0.44), m); torso.position.y = 0.78; body.add(torso);
    head = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.46), m); head.position.y = 1.5; body.add(head);
    const vis = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.02), new THREE.MeshStandardMaterial({ color: 0x23232a, roughness: 0.3 })); vis.position.set(0, 0.03, 0.235); head.add(vis);
  } else if (style === 'chibi') {
    torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.27, 0.22, 8, 20), m); torso.position.y = 0.66; torso.scale.z = 0.9; body.add(torso);
    head = new THREE.Mesh(new THREE.SphereGeometry(0.4, 32, 22), m); head.position.y = 1.36; body.add(head);
  } else {
    torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.33, 0.4, 8, 20), m); torso.position.y = 0.75; torso.scale.z = 0.86; body.add(torso);
    head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 28, 18), m); head.position.y = 1.5; body.add(head);
  }
  const u = { root, tilt, fig, body, torso, head, m, headY: head.position.y, style };
  if (!simple) {
    const limb = (parent, x, y, r, len, cy) => { const g = new THREE.Group(); g.position.set(x, y, 0);
      const a = style === 'block' ? new THREE.Mesh(new THREE.BoxGeometry(r * 2, len + r * 2, r * 2), m) : new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 6, 12), m); a.position.y = cy; g.add(a);
      if (style === 'mannequin') { const j = new THREE.Mesh(new THREE.SphereGeometry(r * 1.15, 12, 8), dark); g.add(j); const k = new THREE.Mesh(new THREE.SphereGeometry(r * 1.05, 12, 8), dark); k.position.y = cy; g.add(k); }
      parent.add(g); return g; };
    const ar = style === 'mannequin' ? 0.065 : style === 'block' ? 0.09 : style === 'chibi' ? 0.08 : 0.085;
    const ax = style === 'block' ? 0.43 : style === 'chibi' ? 0.31 : style === 'mannequin' ? 0.34 : 0.38, ay = style === 'chibi' ? 0.88 : 1.08;
    const al = style === 'chibi' ? 0.22 : 0.32, acy = style === 'chibi' ? -0.17 : -0.24;
    u.aL = limb(body, -ax, ay, ar, al, acy); u.aR = limb(body, ax, ay, ar, al, acy);
    const lr = style === 'mannequin' ? 0.075 : 0.1;
    u.lL = limb(fig, -0.15, 0.32, lr, 0.14, -0.15); u.lR = limb(fig, 0.15, 0.32, lr, 0.14, -0.15);
    u.shoes = [u.lL, u.lR].map((l) => { const s = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.14, 6, 12), new THREE.MeshStandardMaterial({ color: YEL, roughness: 0.4, emissive: YEL, emissiveIntensity: 0.25 }));
      s.rotation.x = Math.PI / 2; s.position.set(0, -0.19, 0.06); s.scale.set(1.12, 1.0, 1.0); s.visible = false; l.add(s); return s; });
  }
  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; } });
  root.userData = u; return root;
}
function reset(p) { const u = p.userData; u.tilt.rotation.set(0, 0, 0); u.body.rotation.set(0, 0, 0); u.body.position.set(0, 0, 0);
  for (const k of ['aL', 'aR', 'lL', 'lR']) if (u[k]) { u[k].rotation.set(0, 0, 0); u[k].scale.set(1, 1, 1); } }
function idle(p, t) { reset(p); const u = p.userData; u.body.position.y = Math.sin(t * 2.2) * 0.012; if (u.aL) { u.aL.rotation.z = -0.1 - Math.sin(t * 2.2) * 0.02; u.aR.rotation.z = 0.1 + Math.sin(t * 2.2) * 0.02; } }
function walkPose(p, t, f = 1.7, amp = 1) { reset(p); const u = p.userData; const ph = t * f * Math.PI * 2;
  u.lL.rotation.x = Math.sin(ph) * 0.55 * amp; u.lR.rotation.x = -Math.sin(ph) * 0.55 * amp; u.aL.rotation.x = -Math.sin(ph) * 0.5 * amp; u.aR.rotation.x = Math.sin(ph) * 0.5 * amp;
  u.body.position.y = Math.abs(Math.cos(ph)) * 0.05 * amp; u.body.rotation.x = 0.07 * amp; }
function slump(p, k) { const u = p.userData; u.body.rotation.x = 0.42 * k; u.body.position.y = -0.06 * k; if (u.aL) { u.aL.rotation.x = 0.35 * k; u.aR.rotation.x = 0.35 * k; } }
function flex(p, k) { const u = p.userData; u.aL.rotation.z = -lerp(0.1, 2.5, k); u.aR.rotation.z = lerp(0.1, 2.5, k); }
function cheer(p, k, t) { const u = p.userData; u.aL.rotation.z = -lerp(0.1, 2.75, k); u.aR.rotation.z = lerp(0.1, 2.75, k); u.body.position.y += Math.max(0, Math.sin(t * 9)) * 0.12 * k; }
function pushPose(p, k) { // Liegestütz von der Seite: k 0 = oben, 1 = unten. Blick +x.
  reset(p); const u = p.userData; const a = lerp(0.85, 1.05, k); u.tilt.rotation.z = -a;
  const sh = 1.08 * Math.cos(a) + 0.03; for (const arm of [u.aL, u.aR]) { arm.rotation.x = -a; arm.scale.y = sh / 0.49; } }
function pushArms(p, k) { const u = p.userData; u.aL.rotation.x = -lerp(0, 1.45, k); u.aR.rotation.x = -lerp(0, 1.45, k); u.body.rotation.x = lerp(0, 0.38, k); }
const P = (m, t, T, sp = 5) => pop(m, (t - T) * sp);
const A = (c, keys, fb, n = 1) => { for (const k of keys) { const v = c.at(k, null, n); if (v !== null && v !== undefined) return v; } return fb; };

// ---------- Bühne: dunkler Raum, Spiegelboden, Scheinwerfer + Lichtkegel, Staub, Punkt-Raster ----------
function gradTex() { const cv = document.createElement('canvas'); cv.width = 2; cv.height = 256; const g = cv.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,255,255,0.05)'); gr.addColorStop(1, 'rgba(255,255,255,1)'); g.fillStyle = gr; g.fillRect(0, 0, 2, 256);
  const t = new THREE.CanvasTexture(cv); return t; }
// Bühnen-Looks (Inhaber 17.12.2026: „nicht jedes Mal Spotlight mit Lichtkegel … Variation“):
//  'spot'   = dunkler Raum, Spiegelboden, Scheinwerfer + Lichtkegel (m003–m005)
//  'dusk'   = Abenddämmerung: violett-orangener Verlauf, große tiefe Sonne, Spiegelboden, Gegenlicht
//  'window' = dunkles Zimmer, Licht fällt durch zwei hohe Fenster schräg auf den Boden (Lichtflecken, lange Schatten)
//  'color'  = einfarbiges Studio (Farbe wählbar), matter Boden, weiches Licht, große blasse Ringe an der Rückwand
// Je Video setLook('…') (oder je Einstellung stage(s, { look })). Nie zwei Videos hintereinander im selben Look.
let LOOK = 'spot', LOOKOPT = {};
export function setLook(name, opt = {}) { LOOK = name; LOOKOPT = opt; }
function bgGrad(s, stops) { const cv = document.createElement('canvas'); cv.width = 4; cv.height = 512; const g = cv.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 512);
  stops.forEach(([p, c]) => gr.addColorStop(p, c)); g.fillStyle = gr; g.fillRect(0, 0, 4, 512); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; s.background = t; }
function mirrorFloor(s, tint = 0x7a7a7a, matte = 0x1b1b20, op = 0.8) {
  const refl = new Reflector(new THREE.PlaneGeometry(60, 60), { clipBias: 0.003, textureWidth: 540, textureHeight: 960, color: tint });
  refl.rotation.x = -Math.PI / 2; refl.position.y = FY - 0.002; s.add(refl);
  const ob = refl.onBeforeRender; refl.onBeforeRender = function (...a) { // Texte, Diagramm-Linien und Lichtkegel nicht spiegeln (sonst Spiegelschrift)
    const hid = []; s.traverse((o) => { if (o.userData.noReflect && o.visible) { o.visible = false; hid.push(o); } }); ob.apply(this, a); hid.forEach((o) => (o.visible = true)); };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: matte, roughness: 0.6, metalness: 0, transparent: true, opacity: op }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = FY; floor.receiveShadow = true; s.add(floor);
}
function shadowLight(L, size = 1024) { L.castShadow = true; L.shadow.mapSize.set(size, size); L.shadow.bias = -0.0005; L.shadow.radius = 5;
  if (L.isDirectionalLight) { const c = L.shadow.camera; c.left = -6; c.right = 6; c.top = 6; c.bottom = -6; c.near = 0.5; c.far = 40; } }
function dustCloud(s, st, color = 0xffffff, n = 70) {
  const dust = []; let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const dg = new THREE.SphereGeometry(0.014, 6, 4); for (let i = 0; i < n; i++) { const m = new THREE.Mesh(dg, basic(color, 0.55)); m.userData = { x: rnd() * 3.4 - 1.7, y: rnd() * 5, z: rnd() * 2.4 - 1.4, v: 0.05 + rnd() * 0.12, ph: rnd() * 6.3 }; s.add(m); dust.push(m); }
  return (t) => { for (const m of dust) { const u = m.userData; m.position.set(st.x + u.x + Math.sin(t * 0.4 + u.ph) * 0.12, FY + ((u.y + t * u.v) % 5), st.z + u.z); } };
}
function stage(s, { x = 0, z = 0, ang = 0.42, int = 4.2, h = 5.2, cone = true, look = LOOK, ...o } = {}) {
  const opt = { ...LOOKOPT, ...o };
  if (look === 'dusk') return stageDusk(s, { x, z, int, ...opt });
  if (look === 'window') return stageWindow(s, { x, z, int, ...opt });
  if (look === 'color') return stageColor(s, { x, z, int, ...opt });
  s.children.forEach((o) => { if (o.isAmbientLight) o.intensity = 0.18; });
  const st = {}; mirrorFloor(s);
  const L = new THREE.SpotLight(0xffffff, int, 0, ang, 1.0, 0); shadowLight(L);
  s.add(L, L.target); const fill = new THREE.DirectionalLight(0x8f9ab8, 0.45); fill.position.set(-3, 2.5, 6); s.add(fill);
  let cn = null; if (cone) { cn = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 48, 1, true), new THREE.MeshBasicMaterial({ color: 0xffffff, map: gradTex(), transparent: true, opacity: 0.035, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false })); cn.userData.noReflect = true; s.add(cn); }
  // feines Punkt-Raster weit hinten
  const pp = []; for (let ix = -24; ix <= 24; ix++) for (let iy = -4; iy <= 26; iy++) pp.push(ix * 0.55, FY + iy * 0.55, -9);
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3));
  s.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x34343c, size: 2.2, sizeAttenuation: false, toneMapped: false, fog: false })));
  st.aim = (ax, az = z, I = int) => { L.position.set(ax, FY + h, az + 0.9); L.target.position.set(ax, FY, az); L.intensity = I;
    if (cn) { const top = L.position.clone(), bot = new THREE.Vector3(ax, FY, az); const d = top.distanceTo(bot); cn.scale.set(d * Math.tan(ang) * 0.9, d, d * Math.tan(ang) * 0.9);
      cn.position.copy(top).add(bot).multiplyScalar(0.5); cn.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), top.clone().sub(bot).normalize()); cn.material.opacity = 0.035 * I / int; }
    st.x = ax; st.z = az; };
  st.x = x; st.z = z; const dust = dustCloud(s, st); st.tick = (t) => dust(t);
  st.aim(x, z); return st;
}
// Abenddämmerung: Verlauf, tiefe Sonne am Horizont, Spiegelboden, warmes Gegenlicht + kühles Fülllicht, kein Lichtkegel
function stageDusk(s, { x = 0, z = 0, int = 4.2, sun = 0xff9466 } = {}) {
  const st = {}; bgGrad(s, [[0, '#07081a'], [0.45, '#1d1840'], [0.72, '#4a2a5c'], [0.9, '#a0506a'], [1, '#e0886a']]);
  s.fog = new THREE.Fog(0x2a1d3f, 9, 32); s.children.forEach((o) => { if (o.isAmbientLight) o.intensity = 0.3; });
  mirrorFloor(s, 0x6a5a70, 0x1a1426, 0.72);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(1.7, 64), new THREE.MeshBasicMaterial({ color: sun, toneMapped: false, fog: false })); disc.position.set(-4.6, FY + 0.35, -24); s.add(disc);
  const halo = new THREE.Mesh(new THREE.CircleGeometry(4.0, 64), new THREE.MeshBasicMaterial({ color: sun, transparent: true, opacity: 0.09, toneMapped: false, fog: false, depthWrite: false })); halo.position.set(-4.6, FY + 0.35, -24.1); s.add(halo);
  const hl = new THREE.Mesh(new THREE.PlaneGeometry(80, 0.05), new THREE.MeshBasicMaterial({ color: 0xffc9a0, transparent: true, opacity: 0.6, toneMapped: false, fog: false })); hl.position.set(0, FY + 0.02, -23.5); s.add(hl);
  const rim = new THREE.DirectionalLight(0xffb48a, 2.6); rim.position.set(2.5, 4, -6); shadowLight(rim); s.add(rim, rim.target);
  const fill = new THREE.DirectionalLight(0x7f8fd6, 1.1); fill.position.set(-3, 3, 7); s.add(fill);
  const hemi = new THREE.HemisphereLight(0x6a5aa8, 0x201830, 0.9); s.add(hemi);
  st.aim = (ax, az = z, I = int) => { rim.target.position.set(ax, FY, az); rim.position.set(ax + 2.5, FY + 6, az - 6); rim.intensity = 2.6 * I / int; fill.intensity = 1.1 * Math.min(1, I / int); st.x = ax; st.z = az; };
  st.x = x; st.z = z; const dust = dustCloud(s, st, 0xffd2b0, 50); st.tick = (t) => { dust(t); halo.scale.setScalar(1 + Math.sin(t * 0.8) * 0.03); };
  st.aim(x, z); return st;
}
// Dunkles Zimmer mit Fensterlicht: Rückwand mit zwei hohen Fenstern, schräge Lichtflecken auf dem Boden
function stageWindow(s, { x = 0, z = 0, int = 4.2, warm = 0xffe2b8 } = {}) {
  const st = {}; bgGrad(s, [[0, '#0c0b0a'], [1, '#14110e']]); s.children.forEach((o) => { if (o.isAmbientLight) o.intensity = 0.22; });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ color: 0x2a231d, roughness: 0.55, metalness: 0.05 })); fl.rotation.x = -Math.PI / 2; fl.position.y = FY; fl.receiveShadow = true; s.add(fl);
  const WZ = -3.2; const wall = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), new THREE.MeshStandardMaterial({ color: 0x24201c, roughness: 0.9 })); wall.position.set(0, FY + 7, WZ); wall.receiveShadow = true; s.add(wall);
  const glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(warm).multiplyScalar(0.42), toneMapped: false }); const frameM = new THREE.MeshStandardMaterial({ color: 0x15120f, roughness: 0.8 });
  for (const wx of [-2.9, 2.6]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 3.2), glow); w.position.set(wx, FY + 2.6, WZ + 0.01); s.add(w);
    for (const [bw, bh, bx, by] of [[0.08, 3.2, 0, 0], [1.5, 0.08, 0, 0.4], [1.5, 0.08, 0, -0.8]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.06), frameM); b.position.set(wx + bx, FY + 2.6 + by, WZ + 0.04); s.add(b); } }
  // Lichtflecken (schräg nach vorn gezogene Fensterform) + feine Lichtsäulen
  const patchM = new THREE.MeshBasicMaterial({ color: warm, transparent: true, opacity: 0.08, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  for (const wx of [-2.9, 2.6]) { const sh = new THREE.Shape(); const dx = 1.1; sh.moveTo(wx - 0.75, WZ + 0.1); sh.lineTo(wx + 0.75, WZ + 0.1); sh.lineTo(wx + 0.75 + dx, 2.2); sh.lineTo(wx - 0.75 + dx, 2.2); sh.lineTo(wx - 0.75, WZ + 0.1);
    const p = new THREE.Mesh(new THREE.ShapeGeometry(sh), patchM); p.rotation.x = Math.PI / 2; p.position.y = FY + 0.006; s.add(p); }
  const key = new THREE.DirectionalLight(warm, 3.0); key.position.set(-3.5, FY + 5.5, WZ - 2); shadowLight(key); s.add(key, key.target);
  const fill = new THREE.DirectionalLight(0xc8c0b4, 1.3); fill.position.set(2, 3, 7); s.add(fill);
  st.aim = (ax, az = z, I = int) => { key.target.position.set(ax, FY, az); key.intensity = 3.0 * I / int; st.x = ax; st.z = az; };
  st.x = x; st.z = z; const dust = dustCloud(s, st, warm, 80); st.tick = (t) => dust(t);
  st.aim(x, z); return st;
}
// Einfarbiges Studio: Hohlkehle in einer Farbe, matter Boden, weiches Licht, große blasse Ringe an der Rückwand
function stageColor(s, { x = 0, z = 0, int = 4.2, color = 0x0f3d44, ring: rc = 0x2c6a72 } = {}) {
  const st = {}; const c = new THREE.Color(color); const top = c.clone().multiplyScalar(0.55), bot = c.clone().multiplyScalar(1.15);
  bgGrad(s, [[0, '#' + top.getHexString()], [1, '#' + bot.getHexString()]]); s.children.forEach((o) => { if (o.isAmbientLight) o.intensity = 0.35; });
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.85 });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), m); fl.rotation.x = -Math.PI / 2; fl.position.y = FY; fl.receiveShadow = true; s.add(fl);
  const cyc = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 40, 32, 1, true, Math.PI, Math.PI / 2), m); cyc.rotation.z = Math.PI / 2; cyc.position.set(0, FY + 4, -6); cyc.material.side = THREE.DoubleSide; cyc.receiveShadow = true; s.add(cyc);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), m); wall.position.set(0, FY + 14, -10); s.add(wall);
  const rings = []; for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(2.2 + i * 1.3, 0.025, 8, 96), basic(rc)); r.position.set(0.4, FY + 3.2, -9.5); s.add(r); rings.push(r); }
  const hemi = new THREE.HemisphereLight(0xffffff, c.getHex(), 1.2); s.add(hemi);
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-3, 6, 5); shadowLight(key); s.add(key, key.target);
  st.aim = (ax, az = z, I = int) => { key.target.position.set(ax, FY, az); key.position.set(ax - 3, FY + 8, az + 5); key.intensity = 2.2 * I / int; hemi.intensity = 1.2 * Math.min(1, 0.4 + 0.6 * I / int); st.x = ax; st.z = az; };
  st.x = x; st.z = z; st.tick = (t) => rings.forEach((r, i) => { r.scale.setScalar(1 + Math.sin(t * 0.7 + i) * 0.02); r.rotation.z = t * 0.05 * (i % 2 ? 1 : -1); });
  st.aim(x, z); return st;
}
function cam(camera, px, py, pz, lx, ly, lz = 0) { camera.position.set(px, py + 0.35, pz); camera.lookAt(lx, ly + 0.75, lz); } // Inhalt tiefer: oberes Drittel = Untertitel
function bigNum(s, n) { const g = new THREE.Group(); const tl = title('REGEL', 0.17); tl.position.y = 0.9; g.add(tl); const v = txt(String(n), { h: 1.25, color: YEL }); g.add(v); g.position.set(0, -0.75, 0.6); s.add(g); return g; }
function bigGo(g, tag, t, tE, tW) { P(g, t, tE, 5); const k = ease(c01((t - tW) / 0.3)); if (t > tW) { g.scale.setScalar(Math.max(0.001, 1 - k)); g.visible = k < 1; } tag.visible = t > tW + 0.15; if (tag.visible) pop(tag, (t - tW - 0.15) * 5); }
function title2(s, text, pos) { const t = title(text, 0.13, GREY); t.position.set(...pos); s.add(t); return t; }

// ---------- Einstellungen ----------
export const shots = {
  // 1a „Die 21-Tage-Regel ist Bullshit.“ – Karte schwebt, X auf „Bullshit“, Karte kippt um
  regel: {
    setup(s, c) { c.st = stage(s); c.g = new THREE.Group(); const cd = card(2.5, 1.5); cd.position.y = 0.75; c.g.add(cd);
      const tl = title('REGEL', 0.13); tl.position.set(0, 1.22, 0.01); c.g.add(tl); const v = txt('21 TAGE', { h: 0.46 }); v.position.set(0, 0.66, 0.01); c.g.add(v);
      c.x = xMark(1.5, RED, 0.13); c.x.position.set(0, 0.75, 0.05); c.g.add(c.x); s.add(c.g); },
    update(t, d, camera, c) { c.st.tick(t); const T = A(c, ['bullshit'], d * 0.6); P(c.g, t, 0.05, 4);
      const kd = c01((t - T - 0.3) / 0.25), kf = c01((t - T - 0.55) / 0.42);
      c.g.position.y = lerp(FY + 0.45 + Math.sin(t * 1.6) * 0.06, FY, kd * kd); c.g.rotation.x = -Math.PI / 2 * kf * kf + (kf >= 1 ? Math.sin((t - T - 0.97) * 18) * 0.03 * Math.exp(-(t - T - 0.97) * 6) : 0);
      P(c.x, t, T, 8); cam(camera, 0, 0.9, lerp(7.6, 6.9, ease(t / d)), 0, -0.6); if (t > T) { const k = Math.exp(-(t - T) * 7) * 0.07; camera.position.x += Math.sin(t * 80) * k; } },
  },
  // 1b „Und genau deswegen gibst du an Tag 22 auf.“ – Figur läuft, TAG zählt bis 22, auf „auf“: Abbruch
  tag22: {
    setup(s, c) { c.st = stage(s); c.p = bean(); c.p.userData.fig.rotation.y = Math.PI / 2; s.add(c.p);
      c.tl = dashes(-4, 5, FY + 0.01, 0.9); s.add(c.tl); c.h = hud(s, 'TAG'); c.q = quitIcon(); s.add(c.q); },
    update(t, d, camera, c) { c.st.tick(t); const t22 = A(c, ['22', 'zweiundzwanzig'], d - 0.8), tA = A(c, ['auf'], d - 0.35);
      const k = c01(t / t22), x = lerp(-1.4, 0.9, k) + c01((t - t22) / (tA - t22 + 0.01)) * 0.2;
      c.p.position.set(x, FY, 0); if (t < tA) walkPose(c.p, t, 1.8); else { reset(c.p); slump(c.p, out3((t - tA) * 3)); }
      c.h.userData.set(Math.max(1, Math.round(1 + 21 * k))); c.h.position.set(x, FY + 2.35, 0); c.h.userData.color(t >= tA ? RED : WHITE);
      c.q.position.set(x + 0.85, FY + 2.35, 0); P(c.q, t, tA, 6); c.st.aim(x); cam(camera, x * 0.8, 0.8, 7.0, x * 0.8, -0.65); },
  },
  // 2 „Forscher aus London haben 96 Leute zwölf Wochen lang begleitet.“
  studie: {
    setup(s, c) { c.st = stage(s, { ang: 0.62, int: 4.2, h: 6.5, z: -1.4 }); c.crowd = [];
      for (let r = 0; r < 8; r++) for (let q = 0; q < 12; q++) { const b = bean(WHITE, true); b.scale.setScalar(0.3); b.position.set(-1.95 + q * 0.355, FY, -3.6 + r * 0.5); b.visible = false; s.add(b); c.crowd.push(b); }
      c.lon = new THREE.Group(); const pin = ring(0.09, WHITE, 0.02); pin.position.x = -0.62; c.lon.add(pin); const lt = title('LONDON', 0.13, WHITE); lt.position.x = 0.12; c.lon.add(lt); c.lon.position.set(0, 0.62, 0.6); s.add(c.lon);
      c.h1 = hud(s, 'TEILNEHMER'); c.h1.position.set(-0.95, -0.2, 0.6); c.h2 = hud(s, 'WOCHE', (v) => v + ' / 12'); c.h2.position.set(0.95, -0.2, 0.6);
      for (const h of [c.h1, c.h2]) { const b = card(1.6, 0.85, DIM, 0.015); b.position.set(0, 0.07, -0.05); h.add(b); } },
    update(t, d, camera, c) { c.st.tick(t); const tL = A(c, ['forscher'], 0.05), tN = A(c, ['96', 'sechsundneunzig'], 1.0), tP = A(c, ['leute'], tN + 0.5);
      const tZ = A(c, ['12', 'zwölf'], tP + 0.4), tB = A(c, ['begleitet'], d - 0.4);
      P(c.lon, t, tL); const k = c01((t - tN) / Math.max(0.5, tP - tN + 0.2));
      c.crowd.forEach((b, i) => { const ti = tN + (i / 96) * Math.max(0.5, tP - tN + 0.2); P(b, t, ti, 7); if (b.visible) b.scale.multiplyScalar(0.3); b.position.y = FY + Math.abs(Math.sin(t * 2 + i)) * 0.02; });
      P(c.h1, t, tN); c.h1.userData.set(Math.round(96 * out3(k)));
      P(c.h2, t, tZ); c.h2.userData.set(Math.max(1, Math.round(1 + 11 * c01((t - tZ) / Math.max(0.3, tB - tZ + 0.3)))));
      cam(camera, 0, 1.6, lerp(7.4, 6.8, ease(t / d)), 0, -0.85, -1.0); },
  },
  // 3 „Im Schnitt 66 Tage … bis eine neue Gewohnheit von allein lief. Bei manchen, laut Hochrechnung, über 200.“ – Kurve wie im Studien-Modell
  kurve: {
    setup(s, c) { c.st = stage(s, { cone: false, int: 3 }); const X = (d) => -1.75 + d * 0.034, Y = (a) => -1.75 + a * 1.75;
      c.X = X; c.Y = Y; s.add(polyline(pts2([[X(0), Y(0)], [X(262), Y(0)]]), GREY, 0.012)); s.add(polyline(pts2([[X(0), Y(0)], [X(0), Y(1.08)]]), GREY, 0.012));
      const mk = (tau, n, dmax) => { const p = []; for (let i = 0; i <= n; i++) { const dd = dmax * i / n; p.push([X(dd), Y(1 - Math.exp(-dd / tau))]); } return p; };
      c.fast = polyline(pts2(mk(22, 90, 105)), WHITE, 0.03); s.add(c.fast); c.slow = polyline(pts2(mk(85, 110, 256), 0.01), GREY, 0.025); s.add(c.slow);
      c.fast.children.forEach((m) => (m.visible = false)); c.slow.children.forEach((m) => (m.visible = false));
      c.rider = bean(); c.rider.scale.setScalar(0.28); c.rider.userData.fig.rotation.y = Math.PI / 2; s.add(c.rider);
      c.h = hud(s, 'TAG', (v) => String(v), { h: 0.34 }); c.h3 = hud(s, 'TAG', (v) => (v >= 200 ? '200+' : String(v)), { h: 0.34, color: GREY }); c.plat = dashes(X(0), X(262), Y(1), 0, DIM, 0.12, 0.1, 0.014); s.add(c.plat);
      c.auto = title('AUTOMATISCH', 0.12, WHITE); c.auto.position.set(X(30), Y(1) + 0.18, 0); s.add(c.auto);
      c.v66 = dashes(Y(0), Y(0.95), 0, 0, YEL, 0.1, 0.08, 0.014); c.v66.rotation.z = Math.PI / 2; c.v66.position.x = X(66); s.add(c.v66);
      c.l66 = txt('66', { h: 0.3, color: YEL }); c.l66.position.set(X(66), Y(0) - 0.3, 0); s.add(c.l66);
      c.l200 = txt('200+', { h: 0.42, color: WHITE }); c.l200.position.set(X(232), Y(0.95) + 0.45, 0); s.add(c.l200);
      s.children.forEach((o) => { if (o.isGroup && o !== c.rider) o.traverse((q) => (q.userData.noReflect = true)); }); },
    update(t, d, camera, c) { c.st.tick(t); const tS = A(c, ['schnitt'], 0.15), t66 = A(c, ['66', 'sechsundsechzig'], 1.2), tG = A(c, ['allein', 'alleine'], t66 + 1.6);
      const tM = A(c, ['manchen'], tG + 0.7), t2 = A(c, ['200', 'zweihundert'], d - 0.5);
      const day = t < t66 ? lerp(0, 66, ease(c01((t - tS) / (t66 - tS)))) : lerp(66, 105, out3(c01((t - t66) / (tG - t66 + 0.5))));
      const n = c.fast.children.length; c.fast.children.forEach((m, i) => (m.visible = t > tS && i < day / 105 * n));
      const a = 1 - Math.exp(-day / 22); c.rider.position.set(c.X(day), c.Y(a) + 0.07, 0); c.rider.visible = t > tS;
      if (t > tS) { walkPose(c.rider, t, 2.2, 0.8); c.rider.userData.tilt.rotation.z = Math.atan2(2.2 * Math.exp(-day / 22) / 22, 0.034) * 0.6; }
      P(c.h, t, tS); c.h.userData.set(Math.round(day)); c.h.position.set(c.X(day), c.Y(a) + 0.62, 0); c.h.userData.color(day >= 65.5 ? YEL : WHITE);
      c.v66.visible = t > t66; P(c.l66, t, t66);
      c.plat.visible = t > tG; P(c.auto, t, tG);
      const ns = c.slow.children.length, ks = ease(c01((t - tM) / (t2 - tM + 0.1))); c.slow.children.forEach((m, i) => (m.visible = t > tM && i < ks * ns)); c.l200.visible = false; const dS = 254 * ks; P(c.h3, t, tM); c.h3.userData.set(Math.round(dS)); c.h3.position.set(Math.min(c.X(dS), c.X(205)), c.Y(1 - Math.exp(-dS / 85)) + 0.62, 0); const zs = 1 + 1.3 * ease(c01((t - tM) / (t2 - tM + 0.6))); if (t > tG) c.auto.scale.setScalar(zs); if (t > t66) c.l66.scale.setScalar(zs); if (t > tM) c.h.scale.setScalar(zs);
      const kz = ease(c01((t - tM) / (t2 - tM + 0.6))); c.st.aim(c.X(day), 0, 3);
      cam(camera, lerp(0.2, 2.9, kz), lerp(0.75, 1.9, kz), lerp(7.4, 15.5, kz), lerp(0.2, 2.9, kz), lerp(-0.35, -0.2, kz)); },
  },
  // 4 „Heißt: Wenn's an Tag 22 noch schwer ist, bist du nicht schwach. Du bist nur noch nicht fertig.“
  fertig: {
    setup(s, c) { c.st = stage(s); c.b = bar(3.2, 0.34, 'GEWOHNHEIT'); c.b.position.set(0, 0.42, 0.4); s.add(c.b);
      c.lab = txt('TAG 22 / 66', { h: 0.2, color: WHITE, glow: 4 }); c.lab.position.set(0, -0.02, 0.4); s.add(c.lab);
      c.rest = txt('NOCH 44 TAGE', { h: 0.2, color: YEL, glow: 6 }); c.rest.position.set(0.55, -0.02, 0.4); s.add(c.rest);
      c.block = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.0, 1.0), new THREE.MeshStandardMaterial({ color: 0x6c6c74, roughness: 0.55 })); c.block.castShadow = true; s.add(c.block);
      c.p = bean(); c.p.userData.fig.rotation.y = Math.PI / 2; s.add(c.p); },
    update(t, d, camera, c) { c.st.tick(t); const tT = A(c, ['22', 'zweiundzwanzig'], 0.7), tS = A(c, ['schwer'], tT + 0.6), tF = A(c, ['fertig'], d - 0.6);
      P(c.b, t, A(c, ['heißt', 'heisst'], 0.05)); c.b.userData.set((22 / 66) * out3((t - tT) * 2.2)); P(c.lab, t, tT);
      c.lab.position.x = lerp(0, -0.95, out3((t - tF) * 4)); P(c.rest, t, tF); if (t > tF) c.rest.position.x = 0.55 + 0;
      const push = c01((t - tS) * 3), go = t > tF ? c01((t - tF) * 0.8) : 0; const slide = 0.1 * Math.sin(Math.max(0, t - tS) * 2.2) * (t > tS ? 1 : 0) + go * 0.5;
      P(c.block, t, tS); P(c.p, t, tS); c.block.position.set(0.55 + slide, FY + 0.5, 0); c.block.rotation.y = 0;
      c.p.position.set(-0.6 + slide, FY, 0); reset(c.p); if (t > tF) { walkPose(c.p, t, 1.6, 0.8); pushArms(c.p, 1); } else { pushArms(c.p, push); c.p.position.x += Math.sin(t * 40) * 0.006 * push; }
      c.st.aim(0.1); cam(camera, 0.1, 0.9, lerp(7.3, 6.8, ease(t / d)), 0.1, -0.5); },
  },
  // 5 „Also: drei Regeln, die es wirklich leichter machen.“
  regeln: {
    setup(s, c) { c.st = stage(s, { ang: 0.6, int: 4.5 }); c.cards = [];
      for (let i = 0; i < 3; i++) { const g = new THREE.Group(); g.add(card(1.0, 1.35)); const tl = title('REGEL', 0.09); tl.position.set(0, 0.45, 0.01); g.add(tl);
        const w = txt(String(i + 1), { h: 0.62 }), y = txt(String(i + 1), { h: 0.62, color: YEL }); w.position.set(0, -0.08, 0.01); y.position.copy(w.position); y.visible = false; g.add(w, y); g.userData = { w, y };
        g.position.set((i - 1) * 1.25, FY + 1.25, 0); s.add(g); c.cards.push(g); } },
    update(t, d, camera, c) { c.st.tick(t); const tD = A(c, ['drei', '3'], 0.4), tL = A(c, ['leichter'], d - 0.6);
      c.cards.forEach((g, i) => { P(g, t, tD + i * 0.14, 5); g.position.y = FY + 1.25 + Math.sin(t * 1.8 + i) * 0.04; const on = t > tL + i * 0.1; g.userData.w.visible = !on; g.userData.y.visible = on; });
      c.st.aim(0); cam(camera, 0, 0.9, lerp(7.2, 6.7, ease(t / d)), 0, -0.55); },
  },
  // 6a „Eins: Plan mit Wenn-Dann. Nicht: ich mach mehr Sport. Sondern: Wenn ich heimkomme, ziehe ich sofort die Laufschuhe an.“
  wenn: {
    setup(s, c) { c.st = stage(s, { ang: 0.55 }); c.tag = title2(s, 'REGEL 1', [0, 0.92, 0.4]); c.bn = bigNum(s, 1);
      const box = (name, x) => { const g = new THREE.Group(); g.add(card(1.5, 0.85)); const tl = title(name, 0.12, YEL); tl.position.set(0, 0.24, 0.01); g.add(tl); g.position.set(x, 0.3, 0.3); s.add(g); return g; };
      c.bw = box('WENN', -0.92); c.bd = box('DANN', 0.92);
      c.vw = txt('HEIMKOMMEN', { h: 0.16, glow: 4 }); c.vw.position.set(-0.92, 0.18, 0.32); s.add(c.vw); c.vd = txt('SCHUHE AN', { h: 0.16, glow: 4 }); c.vd.position.set(0.92, 0.18, 0.32); s.add(c.vd);
      c.arrow = polyline(pts2([[-0.12, 0], [0.12, 0], [0.04, 0.08], [0.12, 0], [0.04, -0.08]]), WHITE, 0.022); c.arrow.position.set(0, 0.3, 0.32); s.add(c.arrow);
      c.bub = new THREE.Group(); c.bub.add(bubble(1.9, 0.62, GREY)); const bt = txt('MEHR SPORT …', { h: 0.17, color: GREY, glow: 0 }); bt.position.z = 0.01; c.bub.add(bt); c.bx = xMark(0.5, RED, 0.06); c.bx.position.z = 0.03; c.bub.add(c.bx); c.bub.position.set(0.5, -0.6, 0.5); s.add(c.bub);
      c.door = new THREE.Group(); c.door.add(card(0.95, 1.95, WHITE)); const knob = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), basic(WHITE)); knob.position.set(0.3, -0.05, 0.03); c.door.add(knob); c.door.position.set(-1.5, FY + 0.98, -0.6); s.add(c.door);
      c.p = bean(); s.add(c.p); },
    update(t, d, camera, c) { c.st.tick(t); const tE = A(c, ['eins', '1'], 0.1), tW = A(c, ['wenn'], 0.6), tDn = A(c, ['dann'], tW + 0.25), tSp = A(c, ['sport'], 1.6), tSo = A(c, ['sondern'], tSp + 0.5);
      const tH = A(c, ['heimkomme', 'heim'], tSo + 0.6), tLS = A(c, ['laufschuhe', 'laufschuh', 'schuhe'], d - 0.6);
      bigGo(c.bn, c.tag, t, tE, tW); P(c.bw, t, tW); P(c.bd, t, tDn); P(c.arrow, t, tDn);
      const kb = t < tSo ? 0 : c01((t - tSo - 0.25) * 3); P(c.bub, t, tSp); if (c.bub.visible) c.bub.scale.multiplyScalar(1 - kb * 0.999); P(c.bx, t, tSo, 7);
      P(c.door, t, tH - 0.1); P(c.vw, t, tH); P(c.vd, t, tLS);
      const kw = c01((t - tH) / 0.9); c.p.visible = t > tH; c.p.position.set(lerp(-1.5, -0.15, out3(kw)), FY, lerp(-0.6, 0, kw)); c.p.userData.fig.rotation.y = lerp(Math.PI / 2, 0.2, c01((kw - 0.7) * 3.3));
      if (kw < 0.95) walkPose(c.p, t, 1.8); else idle(c.p, t);
      c.p.userData.shoes.forEach((m) => (m.visible = t > tLS)); if (t > tLS) { const k = Math.max(0, 1 - (t - tLS) * 3); c.p.userData.shoes.forEach((m) => m.scale.set(1.12 + k * 0.6, 1 + k * 0.6, 1 + k * 0.6)); }
      c.arrow.children.forEach((m) => m.material.color.setHex(t > tLS ? YEL : WHITE));
      c.st.aim(c.p.visible ? c.p.position.x : 0); cam(camera, 0, 0.95, lerp(7.3, 6.9, ease(t / d)), 0, -0.45); },
  },
  // 6b „Eine Auswertung von 94 Studien zeigt: Solche Pläne wirken deutlich.“ – Papierstapel wächst, Haken
  studien: {
    setup(s, c) { c.st = stage(s); c.sheets = []; let seed = 3; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const m = new THREE.MeshStandardMaterial({ color: 0xe8e8ec, roughness: 0.7 });
      for (let i = 0; i < 94; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.02, 0.85), m); b.castShadow = true; b.receiveShadow = true; b.position.set((rnd() - 0.5) * 0.08, FY + 0.011 + i * 0.021, (rnd() - 0.5) * 0.06); b.rotation.y = (rnd() - 0.5) * 0.12; b.visible = false; s.add(b); c.sheets.push(b); }
      c.h = hud(s, 'STUDIEN'); c.ok = check(1.4, YEL, 0.06); s.add(c.ok); },
    update(t, d, camera, c) { c.st.tick(t); const tA = A(c, ['auswertung'], 0.3), tS = A(c, ['94', 'vierundneunzig'], tA + 0.9), tSt = A(c, ['studien'], tS + 0.3), tW = A(c, ['wirken'], d - 0.7);
      const n = Math.round(94 * ease(c01((t - tA) / (tSt - tA + 0.2))));
      c.sheets.forEach((b, i) => { b.visible = i < n; }); const top = FY + 0.02 + n * 0.021;
      P(c.h, t, tA); c.h.userData.set(n); c.h.position.set(0, top + 0.62, 0.2); c.h.userData.color(t > tW ? YEL : WHITE);
      P(c.ok, t, tW, 6); c.ok.position.set(1.05, top + 0.75, 0.25);
      c.st.aim(0); cam(camera, 0, lerp(0.6, 1.2, ease(t / d)), lerp(6.8, 7.4, ease(t / d)), 0, lerp(-0.9, -0.3, ease(t / d))); },
  },
  // 7a „Zwei: Mach's lächerlich klein. Ein Liegestütz. Eine Seite.“
  klein: {
    setup(s, c) { c.st = stage(s, { ang: 0.55 }); c.tag = title2(s, 'REGEL 2', [0, 0.92, 0.4]); c.bn = bigNum(s, 2);
      c.big = txt('100', { h: 0.95 }); c.big.position.set(0, 0.0, 0.2); s.add(c.big); c.bigt = title('LIEGESTÜTZE', 0.13); c.bigt.position.set(0, 0.62, 0.2); s.add(c.bigt);
      c.one = txt('1', { h: 0.55, color: YEL }); c.one.position.set(-0.75, 0.0, 0.2); s.add(c.one);
      c.p = bean(); c.p.userData.fig.rotation.y = Math.PI / 2; s.add(c.p);
      c.book = new THREE.Group(); const pm = new THREE.MeshStandardMaterial({ color: 0xececf0, roughness: 0.6, side: THREE.DoubleSide });
      for (const sgn of [-1, 1]) { const pg = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.75), pm); pg.position.x = sgn * 0.28; pg.rotation.y = -sgn * 0.25; pg.castShadow = true; c.book.add(pg); }
      c.page = new THREE.Group(); const pp = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.75), pm); pp.position.x = 0.28; c.page.add(pp); c.book.add(c.page);
      c.book.rotation.x = -0.9; c.book.position.set(0.95, FY + 0.32, 0.2); s.add(c.book);
      c.one2 = txt('1', { h: 0.55, color: YEL }); c.one2.position.set(0.95, 0.0, 0.2); s.add(c.one2); },
    update(t, d, camera, c) { c.st.tick(t); const tZ = A(c, ['zwei', '2'], 0.1), tM = A(c, ['machs', 'mach'], 0.5), tK = A(c, ['klein'], tM + 0.6), tL = A(c, ['liegestütz', 'liegestutz'], tK + 0.5), tS = A(c, ['seite'], tL + 0.7);
      bigGo(c.bn, c.tag, t, tZ, tM); P(c.big, t, tM); P(c.bigt, t, tM); const ks = c01((t - tK) * 4); if (t > tK) { c.big.scale.setScalar(Math.max(0.001, 1 - ks)); c.bigt.scale.setScalar(Math.max(0.001, 1 - ks)); c.big.visible = c.bigt.visible = ks < 1; }
      P(c.p, t, tL); c.p.position.set(-1.25, FY, 0); const kp = c01((t - tL) / 0.9); pushPose(c.p, Math.sin(kp * Math.PI)); if (c.p.visible) c.p.scale.setScalar(Math.min(1, c.p.scale.x));
      P(c.one, t, tL + 0.45);
      P(c.book, t, tS); c.page.rotation.y = -Math.PI * ease(c01((t - tS - 0.15) / 0.6)) * 0.92; P(c.one2, t, tS + 0.45);
      c.st.aim(t > tS ? 0.95 : -0.75); cam(camera, 0, 0.9, lerp(7.2, 6.8, ease(t / d)), 0, -0.55); },
  },
  // 7b „Du trainierst nicht deinen Körper. Du trainierst, aufzutauchen.“ – Muskeln ✖, dann Tage füllen sich
  streak: {
    setup(s, c) { c.st = stage(s); c.p = bean(); s.add(c.p); c.x = xMark(0.7, RED, 0.08); c.x.position.set(0, FY + 1.3, 0.6); s.add(c.x);
      c.rings = []; c.checks = []; for (let i = 0; i < 14; i++) { const x = -1.35 + (i % 7) * 0.45, y = i < 7 ? 0.25 : -0.13; const r = ring(0.16, GREY, 0.02); r.position.set(x, y, 0.3); s.add(r); c.rings.push(r);
        const ck = check(0.47, YEL, 0.03); ck.position.set(x, y, 0.32); s.add(ck); c.checks.push(ck); }
      c.h = hud(s, 'AUFGETAUCHT', (v) => v + (v === 1 ? ' TAG' : ' TAGE'), { h: 0.3 }); c.h.position.set(0, 0.6, 0.3); },
    update(t, d, camera, c) { c.st.tick(t); const tK = A(c, ['körper', 'korper'], 0.9), t2 = A(c, ['trainierst'], tK + 0.6, 2), tA = A(c, ['aufzutauchen', 'aufzu', 'auftauchen'], t2 + 0.4);
      reset(c.p); c.p.position.set(0, FY, 0); const kf = t < t2 ? c01((t - tK) * 4) : 1 - c01((t - t2) * 4); if (t > tK - 0.05) flex(c.p, kf); else idle(c.p, t);
      if (t > tA) { idle(c.p, t); cheer(c.p, c01((t - tA - 0.9) * 3), t); }
      P(c.x, t, tK + 0.3, 8); if (t > t2) c.x.visible = false;
      c.rings.forEach((r, i) => P(r, t, t2 + i * 0.03, 6)); const n = Math.min(14, Math.floor(Math.max(0, t - tA) / 0.07));
      c.checks.forEach((ck, i) => { ck.visible = i < n; c.rings[i].material.color.setHex(i < n ? YEL : GREY); });
      P(c.h, t, tA); c.h.userData.set(Math.max(1, n));
      c.st.aim(0); cam(camera, 0, 0.95, lerp(7.2, 6.7, ease(t / d)), 0, -0.45); },
  },
  // 8 „Drei: Nie zweimal hintereinander auslassen. Einen Tag verpassen? … fast egal. Aber aus zweimal wird schnell nie.“
  nie: {
    setup(s, c) { c.st = stage(s, { ang: 0.6 }); c.tag = title2(s, 'REGEL 3', [0, 0.95, 0.4]); c.bn = bigNum(s, 3); c.b = bar(3.2, 0.3, 'GEWOHNHEIT'); c.b.position.set(0, 0.38, 0.4); s.add(c.b);
      c.rings = []; c.marks = []; for (let i = 0; i < 9; i++) { const x = -1.6 + i * 0.4; const r = ring(0.16, GREY, 0.02); r.position.set(x, -0.1, 0.4); s.add(r); c.rings.push(r);
        const m = (i === 4) ? xMark(0.22, GREY, 0.04) : (i >= 7) ? xMark(0.22, RED, 0.04) : check(0.46, WHITE, 0.028); m.position.set(x, -0.1, 0.42); m.visible = false; s.add(m); c.marks.push(m); }
      c.p = bean(); s.add(c.p); },
    update(t, d, camera, c) { c.st.tick(t); const tD = A(c, ['drei', '3'], 0.1), tZ = A(c, ['zweimal'], 0.6), tV = A(c, ['verpassen'], 2.0), tE = A(c, ['egal'], tV + 1.0), tZ2 = A(c, ['zweimal'], d - 1.0, 2), tN = A(c, ['nie'], d - 0.4, 2);
      bigGo(c.bn, c.tag, t, tD, tZ); P(c.b, t, tZ); c.rings.forEach((r, i) => P(r, t, tZ + i * 0.04, 6));
      const at = [tZ + 0.3, tZ + 0.45, tZ + 0.6, tZ + 0.75, tV, tE, tE + 0.15, tZ2, tZ2 + 0.25]; c.marks.forEach((m, i) => P(m, t, at[i], 7));
      let k = 0; [0, 1, 2, 3, 5, 6].forEach((i) => { if (t > at[i]) k += 0.12; }); if (t > tV && t < tE) k -= 0.02 * c01((t - tV) * 3);
      if (t > tZ2) k -= 0.12 * c01((t - tZ2) * 2); if (t > tN) k *= 1 - c01((t - tN) * 2.5);
      c.b.userData.set(Math.max(0, k) * out3((t - tZ) * 2), t > tN ? RED : WHITE);
      if (t > tN) { const kd = c01((t - tN) * 3); c.rings.forEach((r, i) => { if (i < 7) r.material.color.setHex(DIM); }); c.marks.forEach((m, i) => { if (i < 7) m.traverse((o) => o.material && o.material.color.setHex(kd > 0.5 ? DIM : o.material.color.getHex())); }); }
      reset(c.p); c.p.position.set(0, FY, -0.3); idle(c.p, t); P(c.p, t, tZ); if (t > tN) { reset(c.p); slump(c.p, out3((t - tN) * 3)); }
      c.st.aim(0, -0.3); cam(camera, 0, 0.95, lerp(7.2, 6.8, ease(t / d)), 0, -0.45); },
  },
  // 9 „Du brauchst keine Motivation. Du musst nur öfter auftauchen als aufgeben.“
  finale: {
    setup(s, c) { c.st = stage(s, { int: 5.5 }); c.m = bar(1.8, 0.26, 'MOTIVATION'); c.m.position.set(0, 0.6, 0.3); s.add(c.m); c.m0 = txt('0 %', { h: 0.16, color: GREY, glow: 0 }); c.m0.position.set(1.22, 0.6, 0.3); s.add(c.m0);
      c.p = bean(); c.p.userData.fig.rotation.y = Math.PI / 2; s.add(c.p); c.q = bean(0x8a8a92); s.add(c.q);
      c.h1 = hud(s, 'AUFGETAUCHT', (v) => String(v), { h: 0.4 }); c.h1.position.set(-0.85, FY + 2.1, 0); c.h2 = hud(s, 'AUFGEGEBEN', (v) => String(v), { h: 0.4, color: GREY }); c.h2.position.set(0.95, FY + 2.1, 0); },
    update(t, d, camera, c) { c.st.tick(t); const tM = A(c, ['motivation'], 0.6), tA = A(c, ['auftauchen'], 1.8), tG = A(c, ['aufgeben'], d - 0.5);
      P(c.m, t, tM); P(c.m0, t, tM); c.m.userData.set(0.02);
      P(c.p, t, 0.05); c.p.position.set(-0.85, FY, 0); walkPose(c.p, t, 1.6, t > tM ? 1 : 0.4);
      P(c.q, t, tG - 0.1); c.q.position.set(0.95, FY, -0.2); reset(c.q); slump(c.q, 1);
      P(c.h1, t, tA); c.h1.userData.set(Math.round(66 * ease(c01((t - tA) / Math.max(0.5, tG - tA)))) || 1); c.h1.userData.color(YEL);
      P(c.h2, t, tG); c.h2.userData.set(t > tG + 0.25 ? 1 : 0);
      c.st.aim(-0.85); cam(camera, 0.05, 0.95, lerp(7.3, 6.7, ease(t / d)), 0.05, -0.5); },
  },
  // 10a „Speicher dir das für Tag 22.“ – Lesezeichen füllt sich
  speichern: {
    setup(s, c) { c.st = stage(s); c.bm = bookmark(YEL); c.bm.position.set(0.12, -0.4, 0.3); s.add(c.bm);
      c.tag = new THREE.Group(); c.tag.add(card(1.15, 0.6)); const tt = txt('TAG 22', { h: 0.22, glow: 4 }); tt.position.z = 0.01; c.tag.add(tt); c.tag.position.set(1.15, 0.7, 0.35); s.add(c.tag);
      c.p = bean(); c.p.position.set(-1.05, FY, 0); c.p.userData.fig.rotation.y = 0.5; s.add(c.p); },
    update(t, d, camera, c) { c.st.tick(t); const tS = A(c, ['speicher', 'speichere'], 0.1), t22 = A(c, ['22', 'zweiundzwanzig'], d - 0.7);
      P(c.bm, t, tS); const kf = out3((t - tS - 0.25) * 2.5); c.bm.userData.fill.visible = kf > 0; c.bm.userData.fill.scale.set(1, Math.max(0.001, kf), 1); c.bm.userData.fill.position.y = 0.6 * (1 - kf);
      P(c.tag, t, t22); P(c.p, t, 0.0); reset(c.p); idle(c.p, t); c.p.userData.aR.rotation.z = lerp(0.1, 2.0, out3((t - tS) * 3)); c.p.userData.aR.rotation.x = -0.3 * out3((t - tS) * 3);
      c.st.aim(-0.3); cam(camera, 0, 0.95, lerp(7.0, 6.6, ease(t / d)), 0, -0.45); },
  },
  // 10b „Und schreib in die Kommentare, welche Gewohnheit du heute startest.“
  kommentar: {
    setup(s, c) { c.st = stage(s); c.bub = bubble(3.0, 1.05, WHITE); c.bub.position.set(0.15, 0.25, 0.3); s.add(c.bub);
      c.dots = []; for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), basic(GREY)); m.position.set(-0.15 + i * 0.25, 0.12, 0.34); s.add(m); c.dots.push(m); }
      c.t1 = title('MEINE GEWOHNHEIT', 0.12, GREY); c.t1.position.set(0.15, 0.5, 0.34); s.add(c.t1); c.t2 = txt('AB HEUTE: TAG 1', { h: 0.24, color: YEL, glow: 8 }); c.t2.position.set(0.15, 0.12, 0.34); s.add(c.t2);
      c.p = bean(); c.p.position.set(-1.05, FY, 0.2); c.p.userData.fig.rotation.y = 0.35; s.add(c.p); },
    update(t, d, camera, c) { c.st.tick(t); const tK = A(c, ['kommentare', 'kommentar'], 0.5), tG = A(c, ['gewohnheit'], tK + 0.6), tH = A(c, ['heute'], tG + 0.6), tSt = A(c, ['startest'], d - 0.4);
      P(c.bub, t, tK); c.dots.forEach((m, i) => { m.visible = t > tK + 0.15 && t < tH; m.position.y = 0.12 + Math.max(0, Math.sin(t * 9 - i * 0.9)) * 0.07; });
      P(c.t1, t, tG); P(c.t2, t, tH); reset(c.p); idle(c.p, t); if (t > tSt) cheer(c.p, c01((t - tSt) * 4), t);
      c.st.aim(-0.2); cam(camera, 0, 0.95, lerp(7.0, 6.6, ease(t / d)), 0, -0.45); },
  },
};

// Bausteine für weitere Videos im Spielstand-Look (m004, m005 …)
export { c01, lerp, out3, ease, WHITE, GREY, DIM, YEL, RED, FY, txt, title, counter, hud, basic, pts2, rrectPts, card, xMark, check, ring, quitIcon, dashes, bar, bubble, bookmark,
  bean, reset, idle, walkPose, slump, flex, cheer, pushPose, pushArms, P, A, stage, cam, bigNum, bigGo, title2, mirrorFloor };
