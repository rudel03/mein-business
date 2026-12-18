// me010 „Show up anyway“ (Kanal motivation, ENGLISCH, Rezept me007–me009: Gefühls-Hook, eigene Welt je Einstellung, harte Schnitte).
// Thema: Disziplin schlägt Motivation – nicht die Laune um Erlaubnis fragen.
// Leitbild: die MOOD-Anzeige (Zeiger steht auf NOT TODAY) → am Ende geht sie trotzdem raus, die Anzeige zerspringt in goldene Funken.
// Hauptfigur: echter Typ, gesichtslos (person/buero). Gegen-Figuren grau.
import * as THREE from 'three';
import { c01, lerp, out3, ease, WHITE, GREY, DIM, YEL, RED, txt, title, hud, basic, card, xMark, check, bar, bubble, bookmark, bean, idle, slump, cheer, P, A, setFigure, walkPose } from './spielstand.js';
import { labelCard, polyline, bed, bookBox } from './spielicons.js';
import { S, glowM, add, box, CAM, camLerp, shake, rnd, amb, grad, ground, dirLight, shadowed, flashPlane, streaks, stars, sunDisc,
  calTex, phone, couch, battery, laptop, barbell, R0, lie, sitPose, kneel, run, goldify } from './welten.js';

export const fx = { exposure: 1.0, bloom: [0.42, 0.5, 0.8], noCut: false };
export const sky = new Proxy({}, { get: () => 'black' });

setFigure('person', { type: 'buero', scale: 1.0 });
const hero = (col = WHITE) => bean(col);
const grey = (c = GREY) => bean(c);
const md1 = (x) => ((x % 1) + 1) % 1;
const GREEN = 0x4fd68a;

// --- Bausteine ---
// MOOD-Anzeige: Halbkreis rot → gelb → grün, Zeiger. userData.set(k) (0 = links/rot … 1 = rechts/grün)
function gauge(label = 'MOOD') {
  const g = new THREE.Group(); const segs = [[RED, 0, 1 / 3], [YEL, 1 / 3, 2 / 3], [GREEN, 2 / 3, 1]];
  segs.forEach(([col, a0, a1]) => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.08, 8, 40, Math.PI / 3 * 0.96), glowM(col, 0.95)); m.rotation.z = Math.PI - a1 * Math.PI + 0.02; g.add(m); });
  const nd = new THREE.Group(); const n = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.9, 0.03), basic(WHITE)); n.position.y = 0.45; nd.add(n); g.add(nd);
  const hub = new THREE.Mesh(new THREE.CircleGeometry(0.09, 20), basic(WHITE)); hub.position.z = 0.02; g.add(hub);
  const t = title(label, 0.13, GREY); t.position.set(0, -0.3, 0); g.add(t);
  const nt = txt('NOT TODAY', { h: 0.2, color: RED, glow: 10 }); nt.position.set(0, -0.62, 0); g.add(nt);
  g.userData = { needle: nd, nt, set: (k) => { nd.rotation.z = lerp(1.35, -1.35, k); } }; g.userData.set(0.05); return g;
}
function room(s, wall = 0x1c1d26, floor = 0x2a2420) { s.background = new THREE.Color(0x07070a); amb(s, 0.4, 0xc0c4d8); ground(s, floor, 0.8, 40);
  add(s, box(12, 6, 0.2, S(wall, 0.95)), 0, 3, -2.5); }
function windowLight(s, col = 0xbcd4ff, x = -1.4) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.6), glowM(col, 0.85)); w.position.set(x, 1.8, -2.38); s.add(w);
  const fr = S(0x0e0e12, 0.6); add(s, box(1.3, 0.06, 0.06, fr), x, 1.8, -2.36); add(s, box(0.06, 1.7, 0.06, fr), x, 1.8, -2.36); return w; }
function clockFace(r = 0.45) { const g = new THREE.Group(); const f = new THREE.Mesh(new THREE.CircleGeometry(r, 40), S(0xf1efe8, 0.6)); g.add(f);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 8, 40), S(0x22242c, 0.4)); g.add(rim);
  const hh = new THREE.Mesh(new THREE.BoxGeometry(0.035, r * 0.55, 0.02), basic(0x1a1a20)); hh.geometry.translate(0, r * 0.27, 0); hh.position.z = 0.02; g.add(hh);
  const mh = new THREE.Mesh(new THREE.BoxGeometry(0.025, r * 0.8, 0.02), basic(0x1a1a20)); mh.geometry.translate(0, r * 0.4, 0); mh.position.z = 0.03; g.add(mh);
  g.userData = { set: (hours) => { hh.rotation.z = -hours / 12 * Math.PI * 2; mh.rotation.z = -hours * Math.PI * 2; } }; return g; }
function couchHero(s, c, x = 0, z = 0) { const g = new THREE.Group(); g.position.set(x, 0, z); s.add(g); g.add(couch(0x3b3f52)); c.p = hero(); c.p.position.set(0, -0.2, 0.05); g.add(c.p); sitPose(c.p, -0.25, -1.15); c.couch = g; return g; }
function rainWorld(s, c, heavy = 1) { c.bg = new THREE.Color(0x0b0e16); s.background = c.bg; s.fog = new THREE.Fog(0x0b0e16, 5, 20); amb(s, 0.3, 0x8a98b8); ground(s, 0x1a1e28, 0.15, 60, { metalness: 0.6 });
  c.rain = streaks(s, { n: Math.floor(700 * heavy), box: [[-5, 5], [0, 7], [-6, 3]], len: 0.35, th: 0.008, vel: [-1.5, -14, 0], color: 0xb8c6e0, op: 0.45 });
  c.key = dirLight(s, 0xb8c6e0, 1.6, [2, 6, 5], [0, 1, 0], true, 6); for (let i = 0; i < 6; i++) { const b = box(1.6, 4 + (i % 3) * 1.5, 1.6, S(0x161a24, 0.9)); b.position.set((i % 2 ? 1 : -1) * (3 + (i % 3)), (4 + (i % 3) * 1.5) / 2, -4 - i * 2.5); s.add(b); } }
function sunrise(s) { grad(s, [[0, '#2a1608'], [0.55, '#a0521c'], [1, '#ffc07a']]); amb(s, 0.5, 0xffd8b0); sunDisc(s, [0, 2.5, -30], 4); }

export const shots = {
  // 1a „You don't need motivation.“ – Akku MOTIVATION leer, blinkt rot
  z_battery: {
    setup(s, c) { grad(s, [[0, '#06060c'], [1, '#161a2a']]); amb(s, 0.4); c.b = battery(1.4, 0.68); c.b.position.set(0, 0.2, 0); s.add(c.b);
      c.t = title('MOTIVATION', 0.14, GREY); c.t.position.set(0, -0.45, 0); s.add(c.t); c.x = xMark(0.7); c.x.position.set(0, 0.2, 0.1); s.add(c.x); },
    update(t, d, camera, c) { const tM = A(c, ['motivation.', 'motivation'], d * 0.6); P(c.b, t, 0, 6); P(c.t, t, 0.15); c.b.userData.set(Math.floor(t * 4) % 2 === 0 ? 0.1 : 0.0001, RED);
      c.x.visible = t > tM; P(c.x, t, tM, 8); camLerp(camera, ease(t / d), [0.1, 0.3, 3.8], [0, 0.25, 3.3], [0, 0.35, 0], [0, 0.3, 0]); shake(camera, t, tM, 0.04, 0.3); },
  },
  // 1b „You need to stop asking your mood for permission.“ – sie hebt die Hand vor der riesigen MOOD-Anzeige, Zeiger zuckt nach rot
  z_permission: {
    setup(s, c) { s.background = new THREE.Color(0x05060a); amb(s, 0.3); ground(s, 0x0e1016, 0.3, 40, { metalness: 0.5 }); dirLight(s, 0xffffff, 1.6, [2, 5, 5], [0, 1, 0], true, 5);
      c.g = gauge(); c.g.scale.setScalar(1.1); c.g.position.set(0.05, 1.75, -2.5); s.add(c.g); c.p = hero(); c.p.position.set(0.75, 0, 0.3); c.p.rotation.y = Math.PI; s.add(c.p); },
    update(t, d, camera, c) { const tA = A(c, ['asking'], 0.4), tP = A(c, ['permission.', 'permission'], d - 0.5); R0(c.p); idle(c.p, t); const u = c.p.userData; u.aR.rotation.z = lerp(0.1, 2.4, out3((t - tA) * 3)); u.head.rotation.x = -0.3;
      c.g.userData.set(t < tP ? 0.45 + 0.1 * Math.sin(t * 3) : lerp(0.5, 0.04, out3((t - tP) * 4))); c.g.userData.nt.visible = t > tP; P(c.g.userData.nt, t, tP, 7);
      camLerp(camera, ease(t / d), [0.8, 1.0, 4.8], [0.6, 1.1, 4.3], [0, 1.25, -1.2], [0, 1.3, -1.2]); shake(camera, t, tP, 0.04, 0.3); },
  },
  // 2a „You're waiting to feel like it.“ – sie sitzt auf der Couch am Fenster, die Uhr rast
  z_wait: {
    setup(s, c) { room(s); windowLight(s); couchHero(s, c, 0.2, -0.6); c.clk = clockFace(0.35); c.clk.position.set(1.2, 2.3, -2.38); s.add(c.clk); dirLight(s, 0xbcd4ff, 1.4, [-2, 3, 2], [0, 0.5, 0], true, 4); },
    update(t, d, camera, c) { c.clk.userData.set(9 + t * 2.5); sitPose(c.p, -0.25, -1.15); c.p.userData.head.rotation.y = Math.sin(t * 0.8) * 0.3; c.p.userData.head.rotation.x = 0.1;
      camLerp(camera, ease(t / d), [0.4, 1.5, 3.6], [0.3, 1.5, 3.2], [0.4, 1.2, -1.2], [0.4, 1.25, -1.2]); },
  },
  // 2b „The perfect mood.“ – Kerzen, Lichterkette, sie wartet trotzdem
  z_mood: {
    setup(s, c) { s.background = new THREE.Color(0x0a0608); amb(s, 0.15, 0xffb080); ground(s, 0x1a120e, 0.6, 30);
      c.c = []; const r = rnd(4); for (let i = 0; i < 9; i++) { const h = 0.2 + r() * 0.3; const x = -1.2 + i * 0.3, z = -0.6 - (i % 3) * 0.3; add(s, box(0.1, h, 0.1, S(0xf3ead8, 0.6)), x, h / 2, z);
        const f = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), glowM(0xffc060)); f.scale.y = 1.6; f.position.set(x, h + 0.05, z); s.add(f); c.c.push(f); }
      const L = new THREE.PointLight(0xffa860, 3, 5, 1.2); L.position.set(0, 0.8, -0.5); s.add(L); c.lb = labelCard('PERFECT MOOD', { th: 0.12, h: 0.38, color: YEL, frame: YEL }); c.lb.position.set(0, 0.85, -0.3); s.add(c.lb); },
    update(t, d, camera, c) { c.c.forEach((f, i) => { f.scale.x = 1 + 0.2 * Math.sin(t * 13 + i * 3); }); P(c.lb, t, 0.15, 6);
      camLerp(camera, ease(t / d), [0.4, 0.8, 2.6], [0.2, 0.85, 2.2], [0, 0.55, -0.5], [0, 0.6, -0.5]); },
  },
  // 2c „The right playlist.“ – Handy mit Playlist, Daumen sucht und sucht
  z_playlist: {
    setup(s, c) { grad(s, [[0, '#04040a'], [1, '#0e1226']]); amb(s, 0.4); c.ph = phone(1.0); c.ph.position.set(0, 0.2, 0); c.ph.rotation.set(-0.06, -0.12, 0); s.add(c.ph);
      c.notes = []; for (let i = 0; i < 6; i++) { const m = txt(i % 2 ? '♪' : '♫', { h: 0.22, color: i % 3 ? YEL : WHITE, glow: 10 }); s.add(m); c.notes.push(m); } const L = new THREE.PointLight(0x9fc0ff, 2, 5, 1.4); L.position.set(0.3, 0, 1.3); s.add(L);
      c.th = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.45, 8, 14), S(0xe4d8cc, 0.5)); c.th.rotation.z = 0.5; s.add(c.th); },
    update(t, d, camera, c) { const sw = md1(t * 2.4); c.th.position.set(0.15, lerp(-0.5, 0.4, ease(c01(sw / 0.5))), 0.3); c.th.visible = sw < 0.6; c.ph.userData.scroll(Math.floor(t * 2.4) * 0.2 + ease(c01(sw / 0.5)) * 0.2);
      c.notes.forEach((m, i) => { const k = md1(t * 0.5 + i / 6); m.position.set(Math.sin(i * 2.1) * 0.9, -0.6 + k * 2.2, 0.4); m.material.opacity = 1; m.visible = k < 0.9; });
      camLerp(camera, ease(t / d), [0.2, 0.1, 3.8], [0.05, 0.1, 3.3], [0, 0.3, 0], [0, 0.3, 0]); },
  },
  // 2d „A sign.“ – sie schaut in den Sternenhimmel, wartet auf eine Sternschnuppe – nichts
  z_sign: {
    setup(s, c) { grad(s, [[0, '#010208'], [1, '#0a0e24']]); stars(s, 900); amb(s, 0.15); ground(s, 0x0a0c12, 0.8, 60); dirLight(s, 0x8090c0, 0.8, [2, 4, 4], [0, 1, 0], true, 4);
      c.p = hero(); c.p.position.set(0, 0, 0); c.p.rotation.y = Math.PI; s.add(c.p); c.q = txt('?', { h: 0.5, color: GREY, glow: 6 }); c.q.position.set(0.5, 2.2, 0); s.add(c.q); },
    update(t, d, camera, c) { R0(c.p); idle(c.p, t); c.p.userData.head.rotation.x = -0.5; c.p.userData.head.rotation.y = Math.sin(t * 1.5) * 0.25; P(c.q, t, d * 0.5, 6);
      camLerp(camera, ease(t / d), [0.9, 0.6, 4.6], [0.8, 0.5, 4.2], [0, 1.8, -2], [0, 2.0, -2]); },
  },
  // 3a „And just like that,“ – Zeitraffer: Sonne rast über das Fenster, sie sitzt unverändert
  z_timelapse: {
    setup(s, c) { room(s, 0x24242e); c.w = windowLight(s, 0xffe0a0); couchHero(s, c, 0.2, -0.6); c.sun = new THREE.Mesh(new THREE.CircleGeometry(0.16, 24), glowM(0xffe8b0)); c.sun.position.set(-1.4, 1.8, -2.37); s.add(c.sun);
      c.L = dirLight(s, 0xffe0a0, 2, [-3, 3, 1], [0, 0.5, 0], true, 4); c.clk = clockFace(0.35); c.clk.position.set(1.2, 2.3, -2.38); s.add(c.clk); },
    update(t, d, camera, c) { const k = c01(t / d); c.sun.position.set(-1.4 - 0.5 + k * 1.0, 1.3 + Math.sin(k * Math.PI) * 0.7, -2.37); c.w.material.color.setRGB(lerp(1, 0.9, k), lerp(0.88, 0.45, k), lerp(0.62, 0.25, k)); c.L.intensity = lerp(2, 1.0, k);
      c.clk.userData.set(11 + k * 7); sitPose(c.p, -0.25, -1.15); c.p.userData.head.rotation.x = 0.4; CAM(camera, 0.3, 1.5, 3.3, 0.2, 1.25, -1.2); },
  },
  // 3b „the whole day's gone.“ – Nacht, Fenster dunkel, nur noch das Handy leuchtet
  z_night: {
    setup(s, c) { room(s, 0x12131a); c.w = windowLight(s, 0x1a2244); couchHero(s, c, 0.2, -0.6); amb(s, 0.05); c.clk = clockFace(0.35); c.clk.position.set(1.2, 2.3, -2.38); s.add(c.clk);
      c.L = new THREE.PointLight(0x7fa8ff, 2.4, 3, 1.2); c.L.position.set(0.2, 1.1, 0.2); s.add(c.L); c.tx = txt('11 PM', { h: 0.2, color: RED, glow: 12 }); c.tx.position.set(1.2, 1.75, -2.3); s.add(c.tx); },
    update(t, d, camera, c) { c.clk.userData.set(23); sitPose(c.p, -0.25, -1.15); const u = c.p.userData; u.aL.rotation.x = u.aR.rotation.x = -1.05; u.aL.rotation.z = 0.42; u.aR.rotation.z = -0.42; u.head.rotation.x = 0.42; P(c.tx, t, d * 0.4, 6);
      camLerp(camera, ease(t / d), [0.5, 1.5, 3.4], [0.4, 1.4, 2.9], [0.3, 1.3, -1.2], [0.3, 1.25, -1.2]); },
  },
  // 4a „Here's what nobody posts:“ – Feed mit Glanz-Posts, ein Vorhang
  z_feed: {
    setup(s, c) { grad(s, [[0, '#04040a'], [1, '#0e1226']]); amb(s, 0.4); c.ph = phone(1.0); c.ph.position.set(0, 0.2, 0); s.add(c.ph); const L = new THREE.PointLight(0x9fc0ff, 2, 5, 1.4); L.position.set(0.3, 0, 1.3); s.add(L);
      c.cur = [-1, 1].map((sg) => { const m = box(0.55, 2.2, 0.04, S(0x8a1a2a, 0.9)); m.position.set(sg * 0.27, 0.2, 0.2); s.add(m); return m; }); c.lb = labelCard('HIGHLIGHTS ONLY', { th: 0.11, h: 0.36 }); c.lb.position.set(0, -1.15, 0.3); s.add(c.lb); },
    update(t, d, camera, c) { c.ph.userData.scroll(t * 0.3); const k = out3(c01((t - 0.2) / 0.6)); c.cur.forEach((m, i) => { m.position.x = (i ? 1 : -1) * lerp(0.27, 0.85, k); }); P(c.lb, t, d * 0.4, 6);
      camLerp(camera, ease(t / d), [0.1, 0.1, 3.8], [0.05, 0.05, 3.4], [0, 0.15, 0], [0, 0.1, 0]); },
  },
  // 4b „the people you admire don't feel like it either.“ – hinter dem Kamera-Rahmen: die bewunderte Figur, gähnend, müde
  z_backstage: {
    setup(s, c) { s.background = new THREE.Color(0x0a0a10); amb(s, 0.35); ground(s, 0x16161e, 0.6, 40); dirLight(s, 0xffe8d0, 2, [2, 5, 5], [0, 1, 0], true, 5);
      c.fr = card(1.5, 2.3, WHITE, 0.03); c.fr.position.set(-0.75, 1.2, -1.4); s.add(c.fr); const rec = new THREE.Mesh(new THREE.CircleGeometry(0.06, 16), glowM(RED)); rec.position.set(-1.3, 2.15, -1.37); s.add(rec); c.rec = rec;
      c.g = grey(0xb8bcc8); c.g.position.set(-0.75, 0, -1.6); s.add(c.g); c.st = goldify(new THREE.Mesh(new THREE.OctahedronGeometry(0.12), S(0xffc94a, 0.4))); c.st.position.set(-0.75, 2.05, -1.35); s.add(c.st);
      c.z = txt('z z z', { h: 0.2, color: GREY, glow: 4 }); c.z.position.set(0.25, 1.95, -1.4); s.add(c.z); },
    update(t, d, camera, c) { const tD = A(c, ["don't", 'dont'], d * 0.6); R0(c.g); idle(c.g, t); c.rec.visible = Math.floor(t * 2) % 2 === 0; c.st.rotation.y = t * 2;
      if (t > tD) { slump(c.g, 0.5 * out3((t - tD) * 3)); c.g.userData.aR.rotation.x = -2.6 * out3((t - tD) * 3); c.g.userData.head.rotation.x = -0.3; } P(c.z, t, tD + 0.2, 5);
      camLerp(camera, ease(t / d), [-0.2, 1.4, 3.2], [0.3, 1.4, 2.7], [-0.5, 1.2, -1.4], [-0.4, 1.2, -1.4]); },
  },
  // 5a „They're tired.“ – grauer Typ, Wecker 5:40, er schlägt auf den Wecker
  z_tired: {
    setup(s, c) { s.background = new THREE.Color(0x06070c); amb(s, 0.3, 0x8090c0); ground(s, 0x12141c, 0.8, 30); c.bed = bed(); c.bed.scale.setScalar(1.3); c.bed.position.set(0, 0, -0.4); s.add(c.bed);
      c.g = grey(); c.g.position.set(0.15, 0.68, -0.4); c.g.rotation.y = Math.PI / 2; s.add(c.g); lie(c.g);
      add(s, box(0.45, 0.5, 0.4, S(0x2a2c36, 0.8)), 1.15, 0.25, -0.4); c.al = txt('5:40', { h: 0.2, color: RED, glow: 14 }); c.al.position.set(1.15, 0.68, -0.18); s.add(c.al);
      c.L = new THREE.PointLight(0xff4050, 1.4, 2.5, 1.2); c.L.position.set(1.15, 0.9, 0.1); s.add(c.L); dirLight(s, 0x8090c0, 0.8, [-2, 4, 3], [0, 0.5, 0], true, 4); },
    update(t, d, camera, c) { const bl = Math.floor(t * 4) % 2 === 0; c.al.visible = bl; c.L.intensity = bl ? 1.6 : 0.4; lie(c.g); c.g.userData.aR.rotation.z = lerp(0.1, 1.8, out3((t - d * 0.5) * 4)) * (1 - out3((t - d * 0.8) * 4));
      camLerp(camera, ease(t / d), [0.2, 2.6, 3.2], [0.15, 2.4, 2.8], [0.2, 0.6, -0.4], [0.25, 0.6, -0.4]); },
  },
  // 5b „They're bored.“ – grauer Typ auf dem Laufband, Kopf hängt
  z_bored: {
    setup(s, c) { s.background = new THREE.Color(0x070910); amb(s, 0.3, 0xb0c4ff); ground(s, 0x121620, 0.3, 40, { metalness: 0.5 }); dirLight(s, 0xdfe9ff, 2, [1, 6, 4], [0, 1, 0], true, 5);
      c.belt = box(0.9, 0.18, 2.0, S(0x1a1a20, 0.6)); c.belt.position.set(0, 0.09, 0); s.add(c.belt); add(s, box(0.06, 1.2, 0.06, S(0x3a3c46, 0.4)), -0.4, 0.7, -0.9); add(s, box(0.06, 1.2, 0.06, S(0x3a3c46, 0.4)), 0.4, 0.7, -0.9);
      add(s, box(0.9, 0.3, 0.1, S(0x2a2c36, 0.4)), 0, 1.35, -0.9); c.scr = txt('0.3 MI', { h: 0.12, color: GREY, glow: 6 }); c.scr.position.set(0, 1.35, -0.84); s.add(c.scr);
      c.g = grey(); c.g.position.set(0, 0.18, 0); c.g.rotation.y = Math.PI; s.add(c.g); },
    update(t, d, camera, c) { walkPose(c.g, t, 1.0, 0.6); slump(c.g, 0.4); c.g.userData.head.rotation.x = 0.5;
      camLerp(camera, ease(t / d), [3.4, 1.7, 1.6], [3.1, 1.7, 1.4], [0, 1.0, -0.3], [0, 1.0, -0.3]); },
  },
  // 5c „They'd rather stay in bed, scrolling, like you.“ – zwei Betten nebeneinander: der Graue und sie, beide mit Handy-Licht
  z_bed: {
    setup(s, c) { s.background = new THREE.Color(0x040508); amb(s, 0.45, 0x8090c0); ground(s, 0x0e1016, 0.8, 30);
      c.ppl = [[-0.85, true], [0.85, false]].map(([x, isG]) => { const b = bed(); b.scale.setScalar(1.1); b.rotation.y = -Math.PI / 2; b.position.set(x, 0, -0.6); s.add(b);
        const p = isG ? grey() : hero(); p.position.set(x, 0.6, -0.15); s.add(p); lie(p); p.rotation.y = 0; const u = p.userData; u.aL.rotation.x = u.aR.rotation.x = -1.3;
        const L = new THREE.PointLight(0x7fa8ff, 1.8, 2.2, 1.2); L.position.set(x, 1.3, 0.3); s.add(L); const ph = phone(0.12); ph.position.set(x, 1.05, 0.15); ph.rotation.x = Math.PI / 2 - 0.3; s.add(ph); p.userData.ph = ph; return p; });
      c.lb = labelCard('LIKE YOU', { th: 0.12, h: 0.36, color: YEL, frame: YEL }); c.lb.position.set(0.4, 1.3, -0.4); s.add(c.lb); },
    update(t, d, camera, c) { const tL = A(c, ['like'], d - 0.6); c.ppl.forEach((p) => p.userData.ph.userData.scroll(t * 0.4)); P(c.lb, t, tL, 6);
      camLerp(camera, ease(t / d), [0, 2.6, 3.2], [0, 2.4, 2.8], [0, 0.6, -0.5], [0, 0.6, -0.5]); },
  },
  // 6a „They just start“ – der Graue steht auf und zieht die Schuhe an, die MOOD-Anzeige bleibt rot
  z_start: {
    setup(s, c) { room(s, 0x1a1c26); windowLight(s, 0x506080); c.g = grey(); c.g.position.set(-0.3, 0, -0.6); s.add(c.g);
      c.ga = gauge(); c.ga.scale.setScalar(0.5); c.ga.position.set(0.9, 2.15, -2.3); s.add(c.ga); dirLight(s, 0xc0ccff, 1.6, [2, 4, 4], [0, 1, 0], true, 4);
      c.sh = [-0.12, 0.12].map((x) => { const m = box(0.13, 0.1, 0.3, S(0xe8e8ee, 0.5)); m.position.set(-0.3 + x, 0.05, 0.1); s.add(m); return m; }); },
    update(t, d, camera, c) { c.ga.userData.set(0.05 + 0.03 * Math.sin(t * 5)); c.ga.userData.nt.visible = true; const k = c01(t / (d * 0.7)); R0(c.g); kneel(c.g, 1 - k); c.g.position.y = 0; c.g.userData.body.rotation.x = 0.8 * (1 - k);
      camLerp(camera, ease(t / d), [0.8, 1.2, 3.0], [0.6, 1.3, 2.6], [0, 1.0, -0.8], [0.1, 1.2, -0.8]); },
  },
  // 6b „before they feel ready.“ – er geht los, Label READY? wird durchgestrichen
  z_ready: {
    setup(s, c) { grad(s, [[0, '#0a0c14'], [1, '#1c2030']]); amb(s, 0.4); ground(s, 0x14161e, 0.6, 40); dirLight(s, 0xffffff, 1.8, [-2, 5, 5], [0, 1, 0], true, 6);
      c.g = grey(); c.g.rotation.y = Math.PI / 2; s.add(c.g); c.lb = labelCard('READY?', { th: 0.18, h: 0.5 }); c.lb.position.set(0, 1.9, -0.5); s.add(c.lb); c.x = xMark(0.6); c.x.position.set(0, 1.9, -0.45); s.add(c.x); },
    update(t, d, camera, c) { const tR = A(c, ['ready.', 'ready'], d * 0.6); walkPose(c.g, t, 1.7, 1.1); c.g.position.x = -1.0 + t * 1.2; P(c.lb, t, 0.1, 6); c.x.visible = t > tR; P(c.x, t, tR, 8);
      camLerp(camera, ease(t / d), [0, 1.3, 5.0], [0.4, 1.3, 4.6], [0, 1.6, 0], [0.4, 1.6, 0]); },
  },
  // 7a „Motivation shows up late.“ – Tür geht auf: eine funkelnde Wolke MOTIVATION – das Zimmer ist längst leer, Uhr 11 PM
  z_late: {
    setup(s, c) { room(s, 0x16171e); amb(s, 0.12); c.back = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.1), glowM(0x8a6a40)); c.back.position.set(0, 1.05, -2.38); s.add(c.back);
      c.door = new THREE.Group(); c.door.position.set(-0.55, 0, -2.3); s.add(c.door); const dp = box(1.1, 2.15, 0.06, S(0x2c2a2e, 0.7)); dp.position.set(0.55, 1.07, 0); c.door.add(dp);
      c.cl = new THREE.Group(); c.cl.position.set(0, 1.1, -2.6); s.add(c.cl); const gm = goldify(new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), S(0xffc94a, 0.4))); for (let i = 0; i < 6; i++) { const m = gm.clone(); m.position.set(Math.sin(i) * 0.25, Math.cos(i * 1.7) * 0.12, Math.cos(i) * 0.1); c.cl.add(m); }
      c.lb = labelCard('MOTIVATION', { th: 0.11, h: 0.32, color: YEL, frame: YEL }); c.lb.position.set(0, 1.55, -1.3); s.add(c.lb);
      c.tx = txt('11 PM', { h: 0.22, color: RED, glow: 12 }); c.tx.position.set(0.95, 2.1, -2.35); s.add(c.tx); const L = new THREE.PointLight(0xffc070, 2, 5, 1.2); L.position.set(0, 1.4, -1.6); s.add(L); },
    update(t, d, camera, c) { const k = out3(c01((t - 0.1) / 0.5)); c.door.rotation.y = -1.4 * k; c.cl.position.z = lerp(-2.6, -1.4, out3(c01((t - 0.4) / 0.6))); c.cl.rotation.y = t * 2; P(c.lb, t, 0.6, 6); P(c.tx, t, d * 0.5, 6);
      camLerp(camera, ease(t / d), [0.4, 1.3, 3.4], [0.3, 1.3, 3.0], [0, 1.4, -1.6], [0, 1.4, -1.6]); },
  },
  // 7b „And leaves early.“ – die Wolke schrumpft und verpufft, Funken
  z_leave: {
    setup(s, c) { room(s, 0x16171e); amb(s, 0.12); c.cl = new THREE.Group(); c.cl.position.set(0, 1.2, -1.2); s.add(c.cl); const gm = goldify(new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), S(0xffc94a, 0.4)));
      for (let i = 0; i < 6; i++) { const m = gm.clone(); m.position.set(Math.sin(i) * 0.25, Math.cos(i * 1.7) * 0.12, Math.cos(i) * 0.1); c.cl.add(m); }
      c.sp = streaks(s, { n: 80, box: [[-1, 1], [0.6, 2.4], [-2, -0.4]], len: 0.06, th: 0.03, vel: [0, 1.5, 0], color: 0xffd27a, op: 0.8 }); c.clk = clockFace(0.3); c.clk.position.set(1.2, 2.2, -2.38); s.add(c.clk);
      const L = new THREE.PointLight(0xffc070, 2, 5, 1.2); L.position.set(0, 1.4, -0.6); s.add(L); c.L = L; },
    update(t, d, camera, c) { const tL = A(c, ['leaves'], 0.2); const k = out3(c01((t - tL) / 1.3)); c.cl.scale.setScalar(Math.max(0.001, 1 - k)); c.cl.rotation.y = t * 3; c.sp.tick(t, k > 0.05 && k < 1 ? 1 : 0.3 * (1 - k)); c.L.intensity = 2 * (1 - k); c.clk.userData.set(23 + t * 0.3);
      camLerp(camera, ease(t / d), [0.2, 1.4, 2.4], [0.1, 1.4, 2.1], [0, 1.25, -1.2], [0, 1.25, -1.2]); },
  },
  // 8a „Discipline is already at the door.“ – Morgen, Tür offen, Schuhe stehen bereit, gelbes Schild DISCIPLINE
  z_door: {
    setup(s, c) { room(s, 0x2a2420, 0x3a2a1c); amb(s, 0.45, 0xffd8b0); c.back = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.1), glowM(0xffd7a0)); c.back.position.set(0, 1.05, -2.38); s.add(c.back);
      c.door = new THREE.Group(); c.door.position.set(-0.55, 0, -2.3); c.door.rotation.y = -1.3; s.add(c.door); const dp = box(1.1, 2.15, 0.06, S(0x4a3a2e, 0.7)); dp.position.set(0.55, 1.07, 0); c.door.add(dp);
      [-0.12, 0.12].forEach((x) => add(s, box(0.13, 0.1, 0.3, S(0xe8e8ee, 0.5)), x, 0.05, -1.7)); c.lb = labelCard('DISCIPLINE', { th: 0.13, h: 0.38, color: YEL, frame: YEL }); c.lb.position.set(0, 2.45, -2.2); s.add(c.lb);
      c.spill = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.4), new THREE.MeshBasicMaterial({ color: 0xffc77a, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); c.spill.rotation.x = -Math.PI / 2; c.spill.position.set(0, 0.006, -1.1); s.add(c.spill);
      dirLight(s, 0xffd8a8, 2, [0, 3, -4], [0, 0, 0], true, 4); c.clk = clockFace(0.3); c.clk.position.set(1.3, 2.2, -2.38); s.add(c.clk); c.clk.userData.set(6); },
    update(t, d, camera, c) { const tD = A(c, ['door.', 'door'], d * 0.6); P(c.lb, t, 0.15, 6); c.back.material.color.setRGB(1, lerp(0.75, 0.9, c01(t / d)), lerp(0.5, 0.7, c01(t / d)));
      camLerp(camera, ease(t / d), [0.4, 1.3, 2.8], [0.2, 1.2, 2.2], [0, 1.15, -2.0], [0, 1.05, -2.0]); },
  },
  // 8b „Every single morning.“ – Reihe von Sonnenaufgängen: Kalender-Blätter, jedes mit Haken
  z_mornings: {
    setup(s, c) { sunrise(s); c.pages = []; for (let i = 0; i < 6; i++) { const g = new THREE.Group(); const fp = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.72), new THREE.MeshBasicMaterial({ map: calTex(12 + i, 'JAN'), toneMapped: false, color: 0xdddddd })); g.add(fp);
        const ck = check(1.0, GREEN, 0.05); ck.position.z = 0.02; g.add(ck); g.userData.ck = ck; g.position.set(-0.75 + (i % 3) * 0.75, 0.3 - Math.floor(i / 3) * 0.85, 0); s.add(g); c.pages.push(g); } },
    update(t, d, camera, c) { c.pages.forEach((g, i) => { P(g, t, 0.1 + i * 0.2, 7); g.userData.ck.visible = t > 0.25 + i * 0.2; });
      camLerp(camera, ease(t / d), [0, 0.1, 3.6], [0, 0.1, 3.2], [0, 0.2, 0], [0, 0.2, 0]); },
  },
  // 9a „So stop waiting for the spark.“ – ihr Feuerzeug sprüht nur Funken, kein Feuer
  z_spark: {
    setup(s, c) { s.background = new THREE.Color(0x050506); amb(s, 0.5); dirLight(s, 0xffffff, 1.5, [1, 2, 3], [0, 0, 0]); c.lt = new THREE.Group(); s.add(c.lt); c.lt.add(add(new THREE.Group(), box(0.22, 0.5, 0.1, S(0x2a2c36, 0.4)), 0, 0, 0)); c.lt.add(add(new THREE.Group(), box(0.16, 0.1, 0.1, S(0xb8b8c0, 0.3, { metalness: 0.7 })), 0, 0.3, 0));
      c.sp = streaks(s, { n: 40, box: [[-0.3, 0.3], [0.35, 0.9], [-0.2, 0.2]], len: 0.05, th: 0.02, vel: [0.3, 2, 0], color: 0xffd27a, op: 1 }); c.L = new THREE.PointLight(0xffb060, 0, 3, 1.2); c.L.position.set(0, 0.6, 0.3); s.add(c.L);
      c.lb = labelCard('SPARK', { th: 0.12, h: 0.34, color: GREY, frame: GREY }); c.lb.position.set(0, -0.6, 0); s.add(c.lb); },
    update(t, d, camera, c) { const f = md1(t * 2.2) < 0.15 ? 1 : 0; c.sp.tick(t, f); c.L.intensity = 2.5 * f; P(c.lb, t, d * 0.5, 6);
      camLerp(camera, ease(t / d), [0.2, 0.4, 2.4], [0.1, 0.35, 2.0], [0, 0.2, 0], [0, 0.2, 0]); },
  },
  // 9b „Just start.“ – sie klappt den Laptop auf, Licht geht an, Typing
  z_juststart: {
    setup(s, c) { room(s, 0x22232c); amb(s, 0.35); add(s, box(1.6, 0.06, 0.8, S(0x4a3a2e, 0.6)), 0, 0.78, -0.5); for (const x of [-0.7, 0.7]) add(s, box(0.06, 0.78, 0.06, S(0x3a2e24, 0.6)), x, 0.39, -0.5);
      c.lp = laptop(1.5); c.lp.position.set(0, 0.81, -0.5); s.add(c.lp); c.p = hero(); c.p.position.set(0, 0, 0.35); c.p.rotation.y = Math.PI; s.add(c.p);
      c.L = new THREE.PointLight(0xcfe6ff, 0, 4, 1.2); c.L.position.set(0, 1.2, -0.2); s.add(c.L); dirLight(s, 0xffe0c0, 1.2, [-2, 4, 3], [0, 0.8, 0], true, 4); },
    update(t, d, camera, c) { const tS = A(c, ['start.', 'start'], 0.2); const k = out3(c01((t - tS) / 0.4)); if (c.lp.userData.open) c.lp.userData.open(k); c.L.intensity = 2.5 * k;
      R0(c.p); idle(c.p, t); const u = c.p.userData; u.aL.rotation.x = u.aR.rotation.x = -1.1 * k; u.head.rotation.x = 0.25;
      camLerp(camera, ease(t / d), [1.5, 1.7, 2.6], [1.3, 1.6, 2.2], [0, 1.1, -0.3], [0, 1.1, -0.3]); },
  },
  // 10a „Five minutes.“ – Timer 5:00 zählt runter
  z_timer: {
    setup(s, c) { grad(s, [[0, '#06060c'], [1, '#161a2a']]); amb(s, 0.4); c.r = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.05, 8, 80), glowM(YEL)); c.r.position.y = 0.3; s.add(c.r);
      c.h = hud(s, 'TIMER', (v) => { const m = Math.floor(v / 60), x = v % 60; return `${m}:${String(x).padStart(2, '0')}`; }, { h: 0.42 }); c.h.position.set(0, 0.15, 0.05); },
    update(t, d, camera, c) { c.h.userData.set(Math.max(0, 300 - Math.floor(t * 4))); c.r.scale.setScalar(1); c.r.geometry.dispose(); c.r.geometry = new THREE.TorusGeometry(0.9, 0.05, 8, 80, Math.PI * 2 * (1 - t * 4 / 300)); c.r.rotation.z = Math.PI / 2;
      camLerp(camera, ease(t / d), [0, 0.3, 3.6], [0, 0.3, 3.2], [0, 0.35, 0], [0, 0.35, 0]); },
  },
  // 10b „One set.“ – sie drückt die Hantel, SET 1 × n
  z_set: {
    setup(s, c) { s.background = new THREE.Color(0x070910); amb(s, 0.3, 0xb0c4ff); ground(s, 0x121620, 0.3, 40, { metalness: 0.5 }); dirLight(s, 0xdfe9ff, 2.4, [1, 6, 4], [0, 1, 0], true, 5);
      c.p = hero(); s.add(c.p); c.bb = barbell(); c.bb.scale.set(1, 0.5, 0.5); s.add(c.bb); const u0 = c.p.userData; c.hL = new THREE.Object3D(); c.hL.position.y = -0.56 * 1.08; u0.aL.add(c.hL); c.hR = new THREE.Object3D(); c.hR.position.y = -0.56 * 1.08; u0.aR.add(c.hR); c.h = hud(s, 'SET', (v) => `1 × ${v}`, { h: 0.3 }); c.h.position.set(0.6, 0.75, 0.5); },
    update(t, d, camera, c) { const ph = t * 3.0; const up = 0.5 - 0.5 * Math.cos(ph * Math.PI); R0(c.p); const u = c.p.userData; u.aL.rotation.z = -2.3 - up * 0.65; u.aR.rotation.z = 2.3 + up * 0.65; c.p.updateMatrixWorld(true); const a = new THREE.Vector3(), b = new THREE.Vector3(); c.hL.getWorldPosition(a); c.hR.getWorldPosition(b); c.bb.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
      P(c.h, t, 0.05); c.h.userData.set(1 + Math.floor(ph / 2)); camLerp(camera, ease(t / d), [0.9, 1.3, 4.4], [0.6, 1.4, 3.9], [0, 1.5, 0], [0, 1.55, 0]); },
  },
  // 10c „One page.“ – ein aufgeschlagenes Buch, eine Seite blättert, Haken
  z_onepage: {
    setup(s, c) { grad(s, [[0, '#0a0806'], [1, '#2a1c10']]); amb(s, 0.35, 0xffe0c0); const L = new THREE.PointLight(0xffd8a0, 3, 6, 1.2); L.position.set(0.5, 1.5, 1.5); s.add(L);
      const pm = S(0xf3efe6, 0.8); add(s, box(0.9, 0.06, 1.2, pm), -0.47, 0, 0).rotation.z = 0.08; add(s, box(0.9, 0.06, 1.2, pm), 0.47, 0, 0).rotation.z = -0.08;
      c.flip = new THREE.Group(); s.add(c.flip); const pg = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 1.18), new THREE.MeshStandardMaterial({ color: 0xfbf8f0, side: THREE.DoubleSide, roughness: 0.8 })); pg.rotation.x = -Math.PI / 2; pg.position.x = 0.44; c.flip.add(pg); c.flip.position.y = 0.05;
      c.ck = check(1.2, GREEN, 0.05); c.ck.position.set(0, 0.6, 0.3); s.add(c.ck); },
    update(t, d, camera, c) { const k = ease(c01((t - 0.1) / 0.6)); c.flip.rotation.z = Math.PI * k; c.ck.visible = t > 0.75; P(c.ck, t, 0.75, 7);
      camLerp(camera, ease(t / d), [0.3, 2.0, 2.4], [0.1, 1.9, 2.1], [0, 0.4, 0], [0, 0.4, 0]); },
  },
  // 10d „Even on the bad days.“ – sie geht durch Regen, Kapuze, Kopf gesenkt, aber sie geht
  z_rain: {
    setup(s, c) { rainWorld(s, c, 1); c.p = hero(); c.p.rotation.y = Math.PI / 2; s.add(c.p); },
    update(t, d, camera, c) { c.rain.tick(t); walkPose(c.p, t, 1.4, 0.8); c.p.userData.body.rotation.x = 0.2; c.p.userData.head.rotation.x = 0.3; c.p.position.x = -0.4 + t * 0.6;
      camLerp(camera, ease(t / d), [1.6, 1.2, 4.2], [1.4, 1.2, 3.8], [0.2, 1.2, 0], [0.5, 1.2, 0]); },
  },
  // 10e „Especially on the bad days.“ – Sturm, Blitz, sie läuft jetzt sogar
  z_storm: {
    setup(s, c) { rainWorld(s, c, 1.6); c.p = hero(); c.p.rotation.y = Math.PI / 2; s.add(c.p); c.fl = flashPlane(s, 0xdfe6ff); c.bolt = dirLight(s, 0xdfe6ff, 0, [-3, 10, 4], [0, 0, 0]); },
    update(t, d, camera, c) { const tB = A(c, ['bad'], d * 0.5); c.rain.tick(t); run(c.p, t, 2.4, 1.2); c.p.position.x = -0.6 + t * 1.6; const f = c01(1 - Math.abs(t - tB) / 0.2); c.bolt.intensity = 6 * f;
      CAM(camera, c.p.position.x - 0.6, 0.9, 3.6, c.p.position.x + 0.3, 1.2, 0); c.fl.userData.set(camera, 0.3 * f); shake(camera, t, tB, 0.05, 0.3); },
  },
  // 11a „Because a bad day you showed up for still counts.“ – Kalender-Raster, der graue Regentag kriegt auch einen Haken
  z_counts: {
    setup(s, c) { grad(s, [[0, '#06070e'], [1, '#141830']]); amb(s, 0.5); c.cells = []; for (let i = 0; i < 12; i++) { const g = new THREE.Group(); const bad = i === 6; g.add(card(0.5, 0.5, bad ? GREY : WHITE, 0.018));
        if (bad) { const rn = txt('☂', { h: 0.22, color: GREY, glow: 0 }); rn.position.z = 0.02; g.add(rn); } const ck = check(0.7, bad ? YEL : GREEN, 0.035); ck.position.z = 0.03; g.add(ck); g.userData = { ck, bad }; g.position.set(-0.84 + (i % 4) * 0.56, 0.2 - Math.floor(i / 4) * 0.56, 0); s.add(g); c.cells.push(g); }
      c.lb = labelCard('STILL COUNTS', { th: 0.12, h: 0.36, color: YEL, frame: YEL }); c.lb.position.set(0, -1.2, 0.1); s.add(c.lb); },
    update(t, d, camera, c) { const tC = A(c, ['counts.', 'counts'], d - 0.5); c.cells.forEach((g, i) => { P(g, t, i * 0.04, 8); g.userData.ck.visible = g.userData.bad ? t > tC - 0.1 : t > 0.2 + i * 0.05; }); P(c.lb, t, tC, 6);
      const bad = c.cells[6]; bad.scale.setScalar(t > tC - 0.1 ? 1 + 0.25 * c01(1 - (t - tC) * 2) : 1);
      camLerp(camera, ease(t / d), [0, 0.0, 3.6], [0, 0.0, 3.2], [0, 0.0, 0], [0, 0.0, 0]); },
  },
  // 11b „And those days add up.“ – Raster wächst zu Hunderten Haken, Kamera fährt zurück
  z_addup: {
    setup(s, c) { grad(s, [[0, '#06070e'], [1, '#141830']]); amb(s, 0.5); const geo = new THREE.PlaneGeometry(0.4, 0.4); c.im = new THREE.InstancedMesh(geo, glowM(GREEN, 0.9), 900); s.add(c.im); c.im.count = 0;
      c.ids = []; for (let i = 0; i < 900; i++) { const x = (i % 30) - 14.5, y = Math.floor(i / 30) - 14.5; c.ids.push([x * 0.5, y * 0.5, Math.hypot(x, y)]); } c.ids.sort((a, b) => a[2] - b[2]); },
    update(t, d, camera, c) { const n = Math.min(900, Math.floor(20 + Math.pow(c01(t / d), 1.5) * 900)); const M = new THREE.Matrix4(); for (let i = 0; i < n; i++) { const [x, y] = c.ids[i]; M.makeTranslation(x, y + 0.3, 0); c.im.setMatrixAt(i, M); } c.im.count = n; c.im.instanceMatrix.needsUpdate = true;
      CAM(camera, 0, 0.3, lerp(3.0, 22, ease(t / d)), 0, 0.3, 0); },
  },
  // 12 „Show up anyway.“ – Regen-Morgen, sie reißt die Tür auf, Sonnenaufgang, die MOOD-Anzeige zerspringt in Gold
  z_finale: {
    setup(s, c) { sunrise(s); ground(s, 0x3a2a1c, 0.6, 80); dirLight(s, 0xffd8a8, 2.6, [0, 4, -6], [0, 1, 0], true, 6); dirLight(s, 0xffffff, 0.7, [2, 3, 5], [0, 1, 0]);
      c.p = goldify(hero()); c.p.rotation.y = Math.PI; s.add(c.p); c.ga = gauge(); c.ga.scale.setScalar(0.8); c.ga.position.set(0, 2.6, -1.5); s.add(c.ga);
      c.burst = streaks(s, { n: 220, box: [[-3, 3], [0.5, 5.5], [-3, 0]], len: 0.35, th: 0.025, vel: [0, 4, 0], color: 0xffd27a, op: 0.85 }); c.fl = flashPlane(s, 0xffe0a0);
      c.rings = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.025, 8, 80), new THREE.MeshBasicMaterial({ color: 0xffd28a, transparent: true, toneMapped: false })); m.position.set(0, 2.4, -1.5); s.add(m); return m; }); },
    update(t, d, camera, c) { const tS = A(c, ['show'], 0.1), tA = A(c, ['anyway.', 'anyway'], d * 0.45); const gk = c01((t - tA) / 0.25);
      c.ga.userData.set(0.05); c.ga.visible = gk < 0.6; c.ga.scale.setScalar(0.8 * (1 + gk * 0.6)); c.burst.tick(t, gk > 0 ? 1 : 0);
      if (t < tA) { R0(c.p); idle(c.p, t); } else { walkPose(c.p, t, 1.6, 1.1); c.p.position.z = -(t - tA) * 0.9; cheer(c.p, out3((t - tA) * 3) * 0.6, t); }
      c.rings.forEach((m, i) => { const k = c01((t - tA - i * 0.15) / 0.8); m.visible = t > tA && k < 1; m.scale.setScalar(0.3 + 2.5 * out3(k)); m.material.opacity = 1 - k; });
      camLerp(camera, ease(t / d), [0.4, 1.2, 4.2], [0.2, 1.4, 3.6], [0, 1.7, -1], [0, 1.8, -1.5]); c.fl.userData.set(camera, 0.45 * c01(1 - Math.abs(t - tA - 0.05) / 0.2)); shake(camera, t, tA, 0.06, 0.35); },
  },
  // 13a „Save this for tomorrow morning.“ – Lesezeichen, dahinter Wecker 6:00
  z_save: {
    setup(s, c) { grad(s, [[0, '#06070e'], [1, '#141830']]); amb(s, 0.5); c.clk = clockFace(0.6); c.clk.position.set(0, 0.7, -2.2); c.clk.userData.set(6); s.add(c.clk);
      c.bm = bookmark(YEL); c.bm.scale.setScalar(1.4); c.bm.position.set(0, 0.1, 0); s.add(c.bm); c.lb = labelCard('TOMORROW MORNING', { th: 0.12, h: 0.42 }); c.lb.position.set(0, -1.0, 0.2); s.add(c.lb); },
    update(t, d, camera, c) { const tS = A(c, ['save'], 0.05), tM = A(c, ['morning.', 'morning'], d - 0.6); P(c.bm, t, tS); const kf = out3((t - tS - 0.3) * 2.2); const f = c.bm.userData.fill; f.visible = kf > 0; f.scale.set(1, Math.max(0.001, kf), 1); f.position.y = 0.6 * (1 - kf);
      P(c.lb, t, tM - 0.3); c.bm.rotation.y = Math.sin(t * 1.2) * 0.25; camLerp(camera, ease(t / d), [0, 0.3, 4.4], [0.15, 0.25, 3.9], [0, 0.5, 0], [0, 0.45, 0]); },
  },
  // 13b „And tell me: what are you showing up for, even when you don't feel like it?“ – Kommentar-Blase, Antworten wechseln
  z_comment: {
    setup(s, c) { grad(s, [[0, '#06070e'], [1, '#141830']]); amb(s, 0.5); c.up = streaks(s, { n: 120, box: [[-2.5, 2.5], [-2, 4], [-3, 0]], len: 0.25, th: 0.012, vel: [0, 1.2, 0], color: 0xffd27a, op: 0.45, seed: 11 });
      c.bub = bubble(2.4, 1.0, WHITE); c.bub.position.set(0, 0.05, 0); s.add(c.bub); c.t1 = title('I SHOW UP FOR …', 0.11, GREY); c.t1.position.set(0, 0.3, 0.03); s.add(c.t1);
      c.ans = ['THE GYM', 'MY EXAM', 'MY NOVEL', 'MY BUSINESS'].map((a) => { const m = txt(a, { h: 0.2, color: YEL, glow: 8 }); m.position.set(0, -0.05, 0.03); m.visible = false; s.add(m); return m; });
      c.dots = []; for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), basic(GREY)); m.position.set(-0.25 + i * 0.25, -0.05, 0.04); s.add(m); c.dots.push(m); } },
    update(t, d, camera, c) { c.up.tick(t); const tS = A(c, ['tell'], 0.15), tW = A(c, ['showing'], d * 0.4); P(c.bub, t, tS); P(c.t1, t, tS + 0.1);
      c.dots.forEach((m, i) => { m.visible = t > tS + 0.2 && t < tW; m.position.y = -0.05 + Math.max(0, Math.sin(t * 9 - i * 0.9)) * 0.07; });
      const idx = t < tW ? -1 : Math.min(3, Math.floor((t - tW) / 0.7)); c.ans.forEach((m, i) => { m.visible = i === idx; if (i === idx) P(m, t, tW + i * 0.7, 8); });
      camLerp(camera, ease(t / d), [-0.15, 0.2, 4.2], [0.1, 0.2, 3.7], [0, 0.65, 0], [0, 0.6, 0]); },
  },
};
