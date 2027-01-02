// Sticker-Look für den Rätsel-Kanal (Referenz raetsel/01, 18.12.2026):
// flache schwarze Strichmännchen mit dicker weißer Kontur (wie aufgeklebt), Gelenkpuppen-Posen,
// Blätter/Tafeln mit Canvas-Textur, auf denen Text und Striche LIVE im Takt der Stimme gezeichnet werden,
// dazu ein Stift (Marker/Kreide/Rotstift), der der Zeichenspitze folgt. Räume bekommen Tusche-Kanten.
import * as THREE from 'three';

// ---------- Schriften (OFL, engine/fonts) ----------
const FONTS = [['Kalam', 'fonts/Kalam-Bold.ttf', '700'], ['Kalam', 'fonts/Kalam-Regular.ttf', '400'],
  ['Caveat', 'fonts/Caveat-Variable.ttf', '400 700'], ['Anton', 'fonts/Anton-Regular.ttf', '400']];
await Promise.all(FONTS.map(async ([n, u, w]) => { try { const f = new FontFace(n, `url(${u})`, { weight: w }); await f.load(); document.fonts.add(f); } catch (e) { console.error('Font', n, e.message); } }));

export const INK = 0x111111, PAPER = 0xf7f3ea, CHALK = 0x2f5a46;
const basic = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, toneMapped: false, fog: false, ...o });
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;

// ---------- Strichmännchen ----------
const LW = 0.042, OW = 0.075; // halbe Strichbreite schwarz / weiße Kontur
function seg(len, z) { // Gelenk-Gruppe, Glied zeigt nach unten (-y)
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.CapsuleGeometry(LW, len, 4, 10), basic(INK)); b.scale.z = 0.05; b.position.set(0, -len / 2, z + 0.004);
  const w = new THREE.Mesh(new THREE.CapsuleGeometry(OW, len, 4, 10), basic(0xffffff)); w.scale.z = 0.05; w.position.set(0, -len / 2, z);
  g.add(w, b); g.userData.len = len; return g;
}
function limb(z, l1, l2) { const a = seg(l1, z); const b = seg(l2, z); b.position.y = -l1; a.add(b); a.userData.lower = b; return a; }

// opts: hair 'cap'|'pony'|'bald'|'spiky', acc { type:'beanie'|'cap'|'scarf'|'glasses'|'hat', color }, s Größe
export function stickman({ hair = 'cap', acc = null, s = 1, face = 'neutral' } = {}) {
  const root = new THREE.Group(); root.userData.sticker = true;
  const body = new THREE.Group(); body.position.y = 0.86; root.add(body); // Hüfte
  const torso = seg(0.48, 0); torso.rotation.z = Math.PI; body.add(torso); // zeigt nach oben
  const neck = new THREE.Group(); neck.position.y = 0.5; body.add(neck);
  // Kopf: weißes Gesicht, schwarzer Ring, weiße Außenkontur
  const head = new THREE.Group(); head.position.y = 0.2; neck.add(head);
  const R = 0.19;
  const out = new THREE.Mesh(new THREE.CircleGeometry(R + 0.075, 40), basic(0xffffff)); out.position.z = 0.01; head.add(out);
  const ring = new THREE.Mesh(new THREE.CircleGeometry(R + 0.035, 40), basic(INK)); ring.position.z = 0.014; head.add(ring);
  const faceM = new THREE.Mesh(new THREE.CircleGeometry(R, 40), basic(0xffffff)); faceM.position.z = 0.018; head.add(faceM);
  if (hair === 'cap' || hair === 'pony') { const h = new THREE.Mesh(new THREE.CircleGeometry(R + 0.035, 40, 0.05, Math.PI - 0.1), basic(INK)); h.position.set(0, 0.035, 0.02); h.scale.y = 0.78; head.add(h);
    if (hair === 'pony') { const p = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.16, 4, 8), basic(INK)); p.scale.z = 0.05; p.position.set(-0.24, 0.02, 0.012); p.rotation.z = -0.5; head.add(p);
      const po = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.16, 4, 8), basic(0xffffff)); po.scale.z = 0.05; po.position.set(-0.24, 0.02, 0.008); po.rotation.z = -0.5; head.add(po); } }
  if (hair === 'spiky') for (let i = -2; i <= 2; i++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 3), basic(INK)); sp.scale.z = 0.05; sp.position.set(i * 0.07, R + 0.04, 0.012); sp.rotation.z = -i * 0.25; head.add(sp); }
  // Gesicht: Augen + Mund (austauschbar)
  const eyes = []; for (const x of [-0.065, 0.065]) { const e = new THREE.Mesh(new THREE.CircleGeometry(0.022, 14), basic(INK)); e.position.set(x, -0.015, 0.024); head.add(e); eyes.push(e); }
  const mouth = new THREE.Group(); mouth.position.set(0, -0.09, 0.024); head.add(mouth);
  // Zubehör in Farbe (einziger Farbakzent pro Figur)
  if (acc) { const c = acc.color ?? 0xf2b705;
    if (acc.type === 'beanie') { const b = new THREE.Mesh(new THREE.CircleGeometry(R + 0.05, 32, 0, Math.PI), basic(c)); b.position.set(0, 0.03, 0.03); b.scale.y = 0.85; head.add(b); const rim = new THREE.Mesh(new THREE.PlaneGeometry(2 * R + 0.12, 0.07), basic(c)); rim.position.set(0, 0.04, 0.031); head.add(rim); const bo = new THREE.Mesh(new THREE.CircleGeometry(0.05, 14), basic(c)); bo.position.set(0, R + 0.08, 0.03); head.add(bo); }
    if (acc.type === 'cap') { const b = new THREE.Mesh(new THREE.CircleGeometry(R + 0.04, 32, 0, Math.PI), basic(c)); b.position.set(0, 0.04, 0.03); b.scale.y = 0.7; head.add(b); const v = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.05), basic(c)); v.position.set(0.25, 0.05, 0.031); head.add(v); }
    if (acc.type === 'hat') { const b = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.05), basic(c)); b.position.set(0, 0.17, 0.03); head.add(b); const t = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.2), basic(c)); t.position.set(0, 0.28, 0.03); head.add(t); }
    if (acc.type === 'scarf') { const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.07), basic(c)); sc.position.set(0, -0.02, 0.03); neck.add(sc); const tl = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.2), basic(c)); tl.position.set(0.07, -0.12, 0.03); tl.rotation.z = 0.15; neck.add(tl); }
    if (acc.type === 'glasses') for (const x of [-0.07, 0.07]) { const r = new THREE.Mesh(new THREE.RingGeometry(0.045, 0.062, 20), basic(c)); r.position.set(x, -0.015, 0.026); head.add(r); }
  }
  const armL = limb(0.03, 0.3, 0.3), armR = limb(0.03, 0.3, 0.3); armL.position.y = armR.position.y = 0.43; body.add(armL, armR);
  const legL = limb(-0.02, 0.42, 0.42), legR = limb(-0.02, 0.42, 0.42); body.add(legL, legR);
  root.userData.j = { body, torso, neck, head, armL, armR, legL, legR, eyes, mouth };
  root.scale.setScalar(s); setFace(root, face); setPose(root, POSES.stand); return root;
}

export function setFace(fig, f) { const { mouth, eyes } = fig.userData.j; if (fig.userData.face === f) return; fig.userData.face = f;
  mouth.clear();
  if (f === 'smile' || f === 'happy') { const m = new THREE.Mesh(new THREE.RingGeometry(0.045, 0.068, 20, 1, Math.PI * 1.1, Math.PI * 0.8), basic(INK)); m.position.y = 0.04; mouth.add(m); }
  else if (f === 'o' || f === 'shock') { const m = new THREE.Mesh(new THREE.CircleGeometry(f === 'shock' ? 0.04 : 0.028, 16), basic(INK)); m.scale.y = 1.3; mouth.add(m); }
  else if (f === 'sad') { const m = new THREE.Mesh(new THREE.RingGeometry(0.04, 0.062, 20, 1, Math.PI * 0.15, Math.PI * 0.7), basic(INK)); m.position.y = -0.05; mouth.add(m); }
  else if (f === 'smirk') { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.022), basic(INK)); m.rotation.z = 0.25; m.position.x = 0.02; mouth.add(m); }
  else { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.022), basic(INK)); mouth.add(m); }
  for (const e of eyes) e.scale.set(1, f === 'shock' ? 1.5 : 1, 1);
}

// Posen in Radiant (z-Drehung, 0 = Glied hängt nach unten). a = Arm [Schulter, Ellbogen], l = Bein [Hüfte, Knie]
// L = Figurlinks (Bildrechts bei Blick zur Kamera ist egal, Figuren sind flach), positive Winkel drehen gegen den Uhrzeigersinn.
export const POSES = {
  stand: { aL: [-0.18, 0.05], aR: [0.18, -0.05], lL: [-0.1, 0], lR: [0.1, 0], lean: 0, head: 0 },
  wave: { aL: [-0.2, 0.05], aR: [2.4, 0.6], lL: [-0.1, 0], lR: [0.1, 0], lean: -0.03, head: 0.08 },
  point: { aL: [-0.15, 0.05], aR: [1.55, 0.05], lL: [-0.1, 0], lR: [0.12, 0], lean: 0.03, head: 0.05 },
  pointL: { aL: [-1.55, -0.05], aR: [0.15, -0.05], lL: [-0.12, 0], lR: [0.1, 0], lean: -0.03, head: -0.05 },
  pointUp: { aL: [-0.15, 0.05], aR: [2.7, 0.15], lL: [-0.1, 0], lR: [0.1, 0], lean: 0, head: 0.1 },
  think: { aL: [-0.3, 2.2], aR: [0.5, 2.5], lL: [-0.1, 0], lR: [0.1, 0], lean: 0.02, head: 0.12 },
  chin: { aL: [-0.2, 0.05], aR: [0.55, 2.55], lL: [-0.1, 0], lR: [0.1, 0], lean: 0.02, head: 0.14 },
  shrug: { aL: [-1.1, -1.4], aR: [1.1, 1.4], lL: [-0.12, 0], lR: [0.12, 0], lean: 0, head: -0.12 },
  cheer: { aL: [-2.6, -0.2], aR: [2.6, 0.2], lL: [-0.18, 0], lR: [0.18, 0], lean: 0, head: 0 },
  facepalm: { aL: [-0.2, 0.05], aR: [0.4, 2.75], lL: [-0.1, 0], lR: [0.1, 0], lean: 0.06, head: -0.2 },
  hips: { aL: [-0.75, 1.6], aR: [0.75, -1.6], lL: [-0.16, 0], lR: [0.16, 0], lean: 0, head: 0 },
  write: { aL: [-0.2, 0.1], aR: [1.2, 0.9], lL: [-0.1, 0], lR: [0.1, 0], lean: 0.06, head: 0.15 },
  sit: { aL: [-0.4, 0.9], aR: [0.4, -0.9], lL: [-1.45, 1.45], lR: [-1.35, 1.4], lean: 0, head: 0 },
  sitWrite: { aL: [0.6, 1.0], aR: [1.0, 1.1], lL: [-1.45, 1.45], lR: [-1.35, 1.4], lean: 0.12, head: 0.25 },
  headScratch: { aL: [-0.2, 0.05], aR: [2.2, 2.3], lL: [-0.1, 0], lR: [0.1, 0], lean: 0, head: -0.1 },
  scared: { aL: [-1.9, -1.8], aR: [1.9, 1.8], lL: [-0.25, 0.1], lR: [0.25, -0.1], lean: -0.05, head: 0 },
};
export function setPose(fig, p) { const j = fig.userData.j;
  const ap = (L, v) => { L.rotation.z = v[0]; L.userData.lower.rotation.z = v[1]; };
  ap(j.armL, p.aL); ap(j.armR, p.aR); ap(j.legL, p.lL); ap(j.legR, p.lR);
  j.body.rotation.z = p.lean || 0; j.neck.rotation.z = p.head || 0;
  if (p.lL[0] < -1) j.body.position.y = 0.86; // Sitzen: Hüfte bleibt
}
export function mix(a, b, k) { k = ease(k); const m = (x, y) => [lerp(x[0], y[0], k), lerp(x[1], y[1], k)];
  return { aL: m(a.aL, b.aL), aR: m(a.aR, b.aR), lL: m(a.lL, b.lL), lR: m(a.lR, b.lR), lean: lerp(a.lean || 0, b.lean || 0, k), head: lerp(a.head || 0, b.head || 0, k) }; }
// Posen-Folge: [[t, 'pose'], …] -> weiche Übergänge (0,3 s), dazu Atmen + Wippen (Puppenspiel)
export function animate(fig, t, keys, { bob = 1 } = {}) {
  let p = POSES[keys[0][1]] || keys[0][1];
  for (let i = 1; i < keys.length; i++) { const [tk, name] = keys[i]; const q = POSES[name] || name; if (t >= tk) p = mix(p, q, (t - tk) / 0.3); }
  const br = Math.sin(t * 2.2 + (fig.id % 7)) * 0.03 * bob;
  setPose(fig, { ...p, aL: [p.aL[0] - br, p.aL[1]], aR: [p.aR[0] + br, p.aR[1]], head: (p.head || 0) + Math.sin(t * 1.3 + fig.id) * 0.03 * bob });
  if (!(p.lL[0] < -1)) fig.userData.j.body.position.y = 0.86 + Math.abs(Math.sin(t * 2.2)) * 0.008 * bob;
  // Blinzeln
  const bl = ((t + (fig.id % 5) * 0.7) % 3.3) < 0.12; for (const e of fig.userData.j.eyes) e.scale.y = bl ? 0.15 : (fig.userData.face === 'shock' ? 1.5 : 1);
}
// Gehen: Beine/Arme pendeln (phase in Schritten)
export function walkPose(ph, { lean = 0.04 } = {}) { const s = Math.sin(ph * Math.PI), c = Math.max(0, -Math.cos(ph * Math.PI));
  return { aL: [-0.15 - s * 0.45, 0.25], aR: [0.15 + s * 0.45, -0.25], lL: [s * 0.45, c * 0.5], lR: [-s * 0.45, Math.max(0, Math.cos(ph * Math.PI)) * 0.5], lean, head: 0 }; }
// Figuren schauen immer zur Kamera (flache Sticker), nur Drehung um y
export function face(scene, cam) { scene.traverse((o) => { if (o.userData.sticker) { const p = new THREE.Vector3(); o.getWorldPosition(p); o.rotation.y = Math.atan2(cam.position.x - p.x, cam.position.z - p.z) - (o.parent && o.parent.rotation ? o.parent.rotation.y : 0); } }); }

// ---------- Tusche-Kanten für Räume (Illustrations-Look) ----------
export function ink(obj, { color = 0x222222, angle = 20 } = {}) {
  obj.traverse((o) => { if (o.isMesh && !o.userData.noInk && o.geometry && !o.userData.sticker) { const e = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, angle), new THREE.LineBasicMaterial({ color })); e.userData.noInk = true; o.add(e); } });
  return obj;
}
// Flache, helle Illustrations-Materialien (wenig Glanz, entsättigt)
export function flat(c) { return new THREE.MeshLambertMaterial({ color: c }); }
export function block(w, h, d, c) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), flat(c)); m.castShadow = true; m.receiveShadow = true; return m; }

// ---------- Blatt / Tafel mit Live-Zeichnung ----------
// items: { t0, dur, kind:'text'|'line'|'circle'|'check'|'cross'|'underline'|'hl'|'arrow'|'box', ... } in Pixel-Koordinaten (Canvas px)
// kind text: { text, x, y, size, color, font:'hand'|'chalk'|'print'|'title', align }
export function sheet({ w = 1.0, h = 1.4, px = 1024, kind = 'paper', title = null } = {}) {
  const cv = document.createElement('canvas'); cv.width = px; cv.height = Math.round(px * h / w);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: false }));
  m.userData.board = { cv, tex, w, h, kind, items: [], last: -1, title, tip: null };
  m.userData.noInk = true;
  return m;
}
export function add(board, ...items) { board.userData.board.items.push(...items); return board; }
const FONT = { hand: '700 {s}px Kalam', pen: '400 {s}px Kalam', chalk: '700 {s}px Caveat', print: '700 {s}px Inter, Arial', title: '400 {s}px Anton' };
function bg(B, g) { const { cv, kind } = B; const W = cv.width, H = cv.height;
  if (kind === 'chalk') { g.fillStyle = '#2f5a46'; g.fillRect(0, 0, W, H); // Kreidetafel mit Wischspuren
    let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${0.015 + r() * 0.03})`; g.beginPath(); g.ellipse(r() * W, r() * H, 60 + r() * 200, 20 + r() * 60, r() * 3, 0, 7); g.fill(); }
    g.strokeStyle = '#8a6a3f'; g.lineWidth = W * 0.03; g.strokeRect(0, 0, W, H); }
  else if (kind === 'white') { g.fillStyle = '#fbfbfb'; g.fillRect(0, 0, W, H); g.strokeStyle = '#9aa3ab'; g.lineWidth = W * 0.02; g.strokeRect(0, 0, W, H); }
  else { g.fillStyle = '#f7f3ea'; g.fillRect(0, 0, W, H); // Papier mit Linien + feinem Korn
    let s = 3; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(120,100,60,${r() * 0.05})`; g.fillRect(r() * W, r() * H, 2, 2); }
    g.strokeStyle = 'rgba(80,120,190,0.18)'; g.lineWidth = 2; for (let y = H * 0.16; y < H * 0.97; y += H * 0.055) { g.beginPath(); g.moveTo(W * 0.05, y); g.lineTo(W * 0.95, y); g.stroke(); }
    if (B.title) { g.fillStyle = '#222'; g.font = `700 ${Math.round(W * 0.07)}px Inter, Arial`; g.fillText(B.title, W * 0.07, H * 0.1); g.strokeStyle = '#222'; g.lineWidth = 3; g.beginPath(); g.moveTo(W * 0.07, H * 0.12); g.lineTo(W * 0.93, H * 0.12); g.stroke(); } }
}
function pathLen(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
function partial(g, pts, k) { const L = pathLen(pts) * k; let acc = 0; g.beginPath(); g.moveTo(...pts[0]); let tip = pts[0];
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (acc + d >= L) { const f = d ? (L - acc) / d : 0; tip = [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; g.lineTo(...tip); break; }
    g.lineTo(...pts[i]); acc += d; tip = pts[i]; } g.stroke(); return tip; }
function shape(it) { const { x = 0, y = 0, w = 100, h = 60 } = it;
  if (it.kind === 'check') return [[x, y], [x + w * 0.35, y + h * 0.5], [x + w, y - h * 0.6]];
  if (it.kind === 'underline' || it.kind === 'line') return it.pts || [[x, y], [x + w, y + (it.wob || 4)]];
  if (it.kind === 'arrow') { const [a, b] = it.pts; const an = Math.atan2(b[1] - a[1], b[0] - a[0]), hl = it.head || 30;
    return [a, b, [b[0] - hl * Math.cos(an - 0.5), b[1] - hl * Math.sin(an - 0.5)], b, [b[0] - hl * Math.cos(an + 0.5), b[1] - hl * Math.sin(an + 0.5)]]; }
  if (it.kind === 'circle') { const p = []; for (let i = 0; i <= 40; i++) { const a = -0.4 + i / 40 * Math.PI * 2.15; p.push([x + Math.cos(a) * w / 2 * (1 + 0.04 * Math.sin(i)), y + Math.sin(a) * h / 2]); } return p; }
  if (it.kind === 'box') return [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
  return [[x, y]];
}
// Zeichnet den Stand zur Zeit t (s). Gibt Spitze (Canvas px) des gerade zeichnenden Elements zurück oder null.
export function draw(board, t) { const B = board.userData.board; const g = B.cv.getContext('2d');
  const key = B.items.map((it) => Math.round(clamp01((t - it.t0) / (it.dur || 0.6)) * 60)).join(',');
  if (key === B.last) return B.tip; B.last = key;
  g.clearRect(0, 0, B.cv.width, B.cv.height); bg(B, g); let tip = null;
  for (const it of B.items) { const k = clamp01((t - it.t0) / (it.dur || 0.6)); if (k <= 0) continue;
    const col = it.color || (B.kind === 'chalk' ? '#f4f1e8' : '#1d3f8f');
    if (it.kind === 'text') { const s = it.size || 60; g.font = (FONT[it.font || (B.kind === 'chalk' ? 'chalk' : 'pen')]).replace('{s}', s);
      g.textAlign = it.align || 'left'; g.textBaseline = 'alphabetic'; const tw = g.measureText(it.text).width; const x0 = it.align === 'center' ? it.x - tw / 2 : it.align === 'right' ? it.x - tw : it.x;
      if (B.kind === 'chalk') { g.shadowColor = 'rgba(255,255,255,0.35)'; g.shadowBlur = 6; }
      g.save(); g.beginPath(); g.rect(x0 - 10, it.y - s * 1.3, tw * k + 12, s * 1.8); g.clip(); g.fillStyle = col; g.fillText(it.text, it.x, it.y); g.restore(); g.shadowBlur = 0;
      if (k < 1) tip = [x0 + tw * k, it.y - s * 0.2]; continue; }
    if (it.kind === 'hl') { const { x, y, w, h = 50 } = it; g.fillStyle = it.color || 'rgba(255,205,40,0.55)'; g.fillRect(x, y - h * 0.75, w * k, h); if (k < 1) tip = [x + w * k, y]; continue; }
    if (it.kind === 'cross') { g.strokeStyle = it.color || '#d32f2f'; g.lineWidth = it.lw || 10; g.lineCap = 'round'; const { x, y, w = 70, h = 70 } = it;
      const a = partial(g, [[x, y], [x + w, y + h]], clamp01(k * 2)); if (k > 0.5) { const b = partial(g, [[x + w, y], [x, y + h]], clamp01(k * 2 - 1)); if (k < 1) tip = b; } else if (k < 1) tip = a; continue; }
    g.strokeStyle = it.color || (B.kind === 'chalk' ? '#f4f1e8' : '#d32f2f'); g.lineWidth = it.lw || 8; g.lineCap = 'round'; g.lineJoin = 'round';
    const tp = partial(g, shape(it), k); if (k < 1) tip = tp; }
  B.tex.needsUpdate = true; B.tip = tip; return tip;
}
// Canvas-px -> Weltpunkt auf dem Blatt
export function tipWorld(board, tip) { const B = board.userData.board; const v = new THREE.Vector3((tip[0] / B.cv.width - 0.5) * B.w, (0.5 - tip[1] / B.cv.height) * B.h, 0.02); return board.localToWorld(v); }

// Stift als Sticker (Marker gelb, Rotstift, Kreide weiß), Spitze im Ursprung
export function pen(kind = 'marker', s = 1) { const g = new THREE.Group(); g.userData.noInk = true;
  const col = { marker: 0xf2b705, red: 0xc62828, chalk: 0xf4f1e8, blue: 0x1d3f8f }[kind] || 0xf2b705;
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.32, 4, 10), basic(kind === 'chalk' ? col : 0x222222)); body.scale.z = 0.1; body.position.y = 0.2;
  const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.031, 0.18, 4, 10), basic(col)); sleeve.scale.z = 0.1; sleeve.position.y = 0.24;
  const tipM = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.07, 10), basic(kind === 'chalk' ? col : 0x222222)); tipM.rotation.z = Math.PI; tipM.scale.z = 0.1; tipM.position.y = 0.035;
  const o = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.36, 4, 10), basic(0xffffff)); o.scale.z = 0.1; o.position.set(0, 0.2, -0.01);
  const arm = new THREE.Group(); arm.add(o, body, kind === 'chalk' ? new THREE.Group() : sleeve, tipM); arm.rotation.z = -0.55; g.add(arm); g.scale.setScalar(s); return g; }
// Stift folgt der Zeichenspitze, sonst ruht er neben dem Blatt
export function penFollow(p, board, tip, rest, t) { if (tip) { const w = tipWorld(board, tip); p.position.copy(w); p.position.x += Math.sin(t * 40) * 0.004; p.position.y += Math.cos(t * 33) * 0.004; p.visible = true; }
  else if (rest) { p.position.lerp(new THREE.Vector3(...rest), 0.25); } else p.visible = false; }

// Handschrift-Notiz als freies Schild im Raum (kinetische Typo neben Figuren)
export function note(text, { size = 0.32, color = '#111', font = 'hand', hl = null, pad = 0.04, bgc = null } = {}) {
  const cv = document.createElement('canvas'); const g = cv.getContext('2d'); const fs = 140; const f = FONT[font].replace('{s}', fs);
  g.font = f; const lines = text.split('\n'); const tw = Math.max(...lines.map((l) => g.measureText(l).width)) + 60; cv.width = Math.ceil(tw); cv.height = Math.ceil(fs * 1.25 * lines.length + 40);
  if (bgc) { g.fillStyle = bgc; g.fillRect(0, 0, cv.width, cv.height); }
  g.font = f; g.textBaseline = 'alphabetic'; lines.forEach((l, i) => { const y = fs * 1.05 + i * fs * 1.25;
    if (hl && l.includes(hl)) { const x0 = 30 + g.measureText(l.slice(0, l.indexOf(hl))).width; g.fillStyle = 'rgba(255,205,40,0.8)'; g.fillRect(x0 - 8, y - fs * 0.45, g.measureText(hl).width + 16, fs * 0.5); }
    g.lineWidth = 18; g.strokeStyle = bgc ? 'rgba(0,0,0,0)' : '#ffffff'; g.lineJoin = 'round'; if (!bgc) g.strokeText(l, 30, y); g.fillStyle = color; g.fillText(l, 30, y); });
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size * cv.width / fs, size * cv.height / fs), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, toneMapped: false, depthWrite: false }));
  m.userData.noInk = true; m.renderOrder = 5; return m;
}
// Auftauchen mit Überschwingen (für Notizen, Objekte)
export function pop(o, k) { k = clamp01(k); const e = k < 1 ? 1 - Math.pow(1 - k, 3) * Math.cos(k * 6) : 1; o.visible = k > 0; const b = o.userData.base || (o.userData.base = o.scale.clone()); o.scale.set(b.x * e, b.y * e, b.z); }
export { clamp01, ease };
