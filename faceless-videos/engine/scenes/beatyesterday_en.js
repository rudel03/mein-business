// me009 „Beat yesterday“ (Kanal motivation, ENGLISCH, Rezept me007/me008: Gefühls-Hook, eigene Welt je Einstellung, harte Schnitte).
// Thema: Vergleich mit anderen → das einzige Rennen ist gegen dich vom letzten Jahr.
// Leitbild: das graue, halb durchsichtige „alte Ich“ (Hook: es schaut dir zu) → am Ende überholt und zerspringt in goldene Funken.
// Hauptfigur: echter Typ, gesichtslos (person/laeufer). Gegen-Figuren grau.
import * as THREE from 'three';
import { c01, lerp, out3, ease, WHITE, GREY, DIM, YEL, RED, txt, title, hud, basic, card, xMark, check, bar, bubble, bookmark, bean, idle, slump, cheer, P, A, setFigure, walkPose } from './spielstand.js';
import { labelCard, polyline } from './spielicons.js';
import { S, glowM, add, box, CAM, camLerp, shake, rnd, amb, grad, ground, dirLight, shadowed, flashPlane, streaks, stars, sunDisc,
  cityTex, phone, barbell, R0, sitPose, kneel, run, goldify, couch } from './welten.js';

export const fx = { exposure: 1.0, bloom: [0.42, 0.5, 0.8], noCut: false };
export const sky = new Proxy({}, { get: () => 'black' });

setFigure('person', { type: 'laeufer', scale: 1.0 });
const hero = (col = WHITE) => bean(col);
const grey = (c = GREY) => bean(c);
const md1 = (x) => ((x % 1) + 1) % 1;
const OLD = 0x9aa0ac;
function fadeable(p) { p.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.material.transparent = true; } }); p.userData.fade = (o) => p.traverse((m) => { if (m.isMesh) { m.material.opacity = o; m.material.depthWrite = o > 0.95; } }); return p; }
const ghost = (o = 0.55) => { const g = fadeable(grey(OLD)); g.userData.fade(o); return g; };
const V = (v, k) => new THREE.Vector3(v[0], v[1], v[2]).multiplyScalar(k);

// --- Bausteine ---
// Laufbahn entlang x. Bahnen in z: zc(i). c.lanes = Bahn-Flächen (für Einfärben)
const LW = 1.1;
const zc = (i, n = 5) => -n * LW / 2 + LW / 2 + i * LW;
function track(s, c, { n = 5, len = 120, col = 0x9a3b2c, x0 = 20, lines = 0.85 } = {}) {
  c.lanes = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(len, LW), S(col, 0.85)); m.rotation.x = -Math.PI / 2; m.position.set(x0, 0.004, zc(i, n)); m.receiveShadow = true; s.add(m); c.lanes.push(m); }
  c.lines = []; for (let i = 0; i <= n; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(len, 0.006, 0.05), glowM(0xffffff, lines)); l.position.set(x0, 0.01, -n * LW / 2 + i * LW); s.add(l); c.lines.push(l); }
}
function stands(s, { z = -4.2, len = 80, rows = 7, x0 = 20, col = 0x252a38, seat = 0x2d4a8a } = {}) {
  for (let r = 0; r < rows; r++) { add(s, box(len, 0.45, 0.9, S(col, 0.9)), x0, 0.225 + r * 0.45, z - r * 0.9); const st = new THREE.Mesh(new THREE.BoxGeometry(len, 0.08, 0.35), S(seat, 0.6)); st.position.set(x0, 0.49 + r * 0.45, z - r * 0.9 + 0.2); s.add(st); }
}
function nightStadium(s, c, o = {}) { grad(s, [[0, '#02030a'], [0.7, '#0a1026'], [1, '#141a38']]); stars(s, 400); amb(s, 0.22, 0x8090c0); ground(s, 0x0e1a12, 0.9, 120);
  track(s, c, o); stands(s, {}); c.key = dirLight(s, 0xdfe6ff, 1.8, [4, 9, 6], [0, 0, 0], true, 8); }
function notif(text, col = WHITE) { const m = labelCard(text, { th: 0.12, h: 0.34, color: col, frame: col }); return m; }

export const shots = {
  // 1a „The person you were last year“ – dunkles Zimmer, Handy-Licht im Gesicht, hinten taucht grau das alte Ich auf
  y_phone: {
    setup(s, c) { s.background = new THREE.Color(0x030306); amb(s, 0.06, 0x8090c0); ground(s, 0x0b0b10, 0.5, 40, { metalness: 0.3 });
      c.p = hero(); c.p.rotation.y = 0.25; s.add(c.p); c.ph = phone(0.18); c.ph.position.set(0.05, 1.2, 0.42); c.ph.rotation.set(-0.5, 0.25, 0); s.add(c.ph);
      c.L = new THREE.PointLight(0x9fc0ff, 2.2, 3, 1.3); c.L.position.set(0.05, 1.35, 0.7); s.add(c.L);
      c.g = ghost(0); c.g.position.set(-1.5, 0, -2.3); c.g.rotation.y = 0.3; s.add(c.g); c.gl = new THREE.PointLight(0xc8d4f0, 0, 6, 1.0); c.gl.position.set(-0.6, 2.6, -1.0); s.add(c.gl);
      c.tag = labelCard('LAST YEAR', { th: 0.11, h: 0.32, color: GREY, frame: GREY }); c.tag.position.set(-1.5, 2.15, -2.3); s.add(c.tag); },
    update(t, d, camera, c) { const tP = A(c, ['person'], 0.3), tY = A(c, ['year'], d - 0.5); R0(c.p); idle(c.p, t); const u = c.p.userData; u.aL.rotation.x = u.aR.rotation.x = -1.1; u.head.rotation.x = 0.45; c.ph.userData.scroll(t * 0.15);
      const k = c01((t - tP) / 0.9); c.g.userData.fade(0.6 * k); c.gl.intensity = 3.0 * k; R0(c.g); idle(c.g, t); P(c.tag, t, tY);
      camLerp(camera, ease(t / d), [1.6, 1.5, 4.2], [1.3, 1.5, 3.6], [-0.5, 1.2, -0.9], [-0.55, 1.2, -1.0]); },
  },
  // 1b „is watching you right now.“ – Gegenschuss über die Schulter des alten Ichs; es neigt den Kopf
  y_ghost: {
    setup(s, c) { s.background = new THREE.Color(0x030306); amb(s, 0.06, 0x8090c0); ground(s, 0x0b0b10, 0.5, 40, { metalness: 0.3 });
      c.p = hero(); c.p.rotation.y = 0.25; s.add(c.p); c.ph = phone(0.18); c.ph.position.set(0.05, 1.2, 0.42); c.ph.rotation.set(-0.5, 0.25, 0); s.add(c.ph);
      c.L = new THREE.PointLight(0x9fc0ff, 2.4, 3, 1.3); c.L.position.set(0.05, 1.35, 0.7); s.add(c.L);
      c.g = ghost(0.5); c.g.position.set(-1.1, 0, -2.6); c.g.rotation.y = 0.35; s.add(c.g); const gl = new THREE.PointLight(0xb8c4e0, 1.2, 5, 1.2); gl.position.set(-1.1, 2.6, -3.6); gl.intensity = 2.5; s.add(gl);
      c.red = new THREE.PointLight(0xff3040, 0, 6, 1); c.red.position.set(-1.0, 1.6, -1.8); s.add(c.red); },
    update(t, d, camera, c) { const tN = A(c, ['now'], d - 0.5); R0(c.p); idle(c.p, t); const u = c.p.userData; u.aL.rotation.x = u.aR.rotation.x = -1.1; u.head.rotation.x = 0.45;
      R0(c.g); idle(c.g, t); c.g.userData.head.rotation.z = 0.25 * out3((t - 0.3) * 2); c.red.intensity = t > tN ? 1.4 : 0; if (t > tN) c.p.userData.head.rotation.y = 0.5 * out3((t - tN) * 4);
      camLerp(camera, ease(t / d), [-2.6, 2.0, -4.8], [-2.3, 1.9, -4.3], [0, 1.1, 0], [0, 1.15, 0]); shake(camera, t, tN, 0.04, 0.3); },
  },
  // 2a „You open the app,“ – Handy groß, der Feed rast los
  y_app: {
    setup(s, c) { grad(s, [[0, '#04040a'], [1, '#0e1226']]); amb(s, 0.4); c.ph = phone(1.0); c.ph.position.set(0, 0.2, 0); c.ph.rotation.set(-0.06, -0.12, 0); s.add(c.ph);
      c.th = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.45, 8, 14), S(0xe4d8cc, 0.5)); s.add(c.th); const L = new THREE.PointLight(0x9fc0ff, 2, 5, 1.4); L.position.set(0.3, 0, 1.3); s.add(L);
      c.ring = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.015, 8, 40), new THREE.MeshBasicMaterial({ color: WHITE, transparent: true, toneMapped: false })); c.ring.position.set(0, 0.2, 0.12); s.add(c.ring); },
    update(t, d, camera, c) { const tO = A(c, ['open'], 0.2), tA = A(c, ['app'], d * 0.6); const tap = c01((t - tO) / 0.35);
      c.th.position.set(lerp(0.8, 0.05, ease(Math.min(1, tap * 1.5))), lerp(-1.4, 0.05, ease(Math.min(1, tap * 1.5))), 0.3); c.th.rotation.z = 0.5;
      const k = c01((t - tA) / 0.4); c.ring.visible = t > tA && k < 1; c.ring.scale.setScalar(1 + 5 * k); c.ring.material.opacity = 1 - k; c.ph.userData.scroll(t > tA ? (t - tA) * 0.9 : 0);
      camLerp(camera, ease(t / d), [0.2, 0, 4.2], [0.05, 0.05, 3.4], [0, 0.3, 0], [0, 0.25, 0]); },
  },
  // 2b „and everyone's suddenly richer,“ – graue Leute auf Sockeln, Goldmünz-Türme wachsen
  y_rich: {
    setup(s, c) { grad(s, [[0, '#0a0804'], [1, '#2a1c08']]); amb(s, 0.35, 0xffe0a0); ground(s, 0x1a140a, 0.4, 40, { metalness: 0.5 }); dirLight(s, 0xffe2a8, 2.2, [-2, 6, 5], [0, 1, 0], true, 6);
      c.ppl = []; c.stk = []; const gm = S(0xffc94a, 0.3, { metalness: 0.8, emissive: 0x5a3a00 }); const geo = new THREE.CylinderGeometry(0.22, 0.22, 0.07, 24);
      [-1.6, 0, 1.6].forEach((x, i) => { add(s, box(1.1, 0.5, 1.1, S(0x3a3020, 0.5)), x, 0.25, -1.4 - (i % 2) * 0.6); const p = grey(); p.position.set(x - 0.2, 0.5, -1.4 - (i % 2) * 0.6); s.add(p); c.ppl.push(p);
        const st = new THREE.InstancedMesh(geo, gm, 30); st.position.set(x + 0.3, 0.5, -1.2 - (i % 2) * 0.6); s.add(st); c.stk.push(st); });
      c.rain = streaks(s, { n: 120, box: [[-3, 3], [0, 6], [-3, 0]], len: 0.12, th: 0.06, vel: [0, -3, 0], color: 0xffc94a, op: 0.9 }); },
    update(t, d, camera, c) { const tR = A(c, ['richer'], d * 0.5); const m4 = new THREE.Matrix4();
      c.stk.forEach((st, j) => { const n = Math.floor(30 * c01((t - tR + 0.3 - j * 0.1) / 0.8)); st.count = n; for (let i = 0; i < n; i++) { m4.makeTranslation(Math.sin(i * 1.7) * 0.02, 0.035 + i * 0.072, Math.cos(i * 1.3) * 0.02); st.setMatrixAt(i, m4); } st.instanceMatrix.needsUpdate = true; });
      c.ppl.forEach((p, i) => { R0(p); idle(p, t + i); if (t > tR) cheer(p, 0.5 * out3((t - tR) * 3), t + i); }); c.rain.tick(t, c01((t - tR) * 2));
      camLerp(camera, ease(t / d), [0, 1.8, 5.4], [0, 1.7, 4.6], [0, 1.4, -1.4], [0, 1.4, -1.4]); },
  },
  // 2c „fitter,“ – Gym-Licht, graue Leute stemmen synchron
  y_fit: {
    setup(s, c) { s.background = new THREE.Color(0x070910); amb(s, 0.3, 0xb0c4ff); ground(s, 0x121620, 0.3, 40, { metalness: 0.5 }); dirLight(s, 0xdfe9ff, 2.2, [0, 6, 4], [0, 1, 0], true, 6);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(8, 0.05, 0.05), glowM(0xdfe9ff)); strip.position.set(0, 3.4, -2.5); s.add(strip);
      c.ppl = [-1.5, -0.5, 0.5, 1.5].map((x, i) => { const p = grey(); p.position.set(x, 0, -1.2 - (i % 2) * 0.8); s.add(p); const b = barbell(); b.scale.setScalar(0.45); p.add(b); p.userData.bb = b; return p; }); },
    update(t, d, camera, c) { c.ppl.forEach((p, i) => { R0(p); const u = p.userData; const up = 0.5 + 0.5 * Math.sin(t * 6 + i * 0.4); u.aL.rotation.z = -2.8 + up * 0.5; u.aR.rotation.z = 2.8 - up * 0.5; u.bb.position.y = 1.85 + up * 0.25; u.lL.rotation.x = u.lR.rotation.x = 0; });
      camLerp(camera, ease(t / d), [-0.6, 1.1, 4.2], [0.3, 1.2, 3.8], [0, 1.6, -1.4], [0, 1.6, -1.4]); },
  },
  // 2d „winning.“ – Siegertreppchen, Pokal, Konfetti; sie klein von hinten davor
  y_win: {
    setup(s, c) { grad(s, [[0, '#06040e'], [1, '#2a1640']]); amb(s, 0.3); ground(s, 0x140e1c, 0.4, 40, { metalness: 0.4 }); dirLight(s, 0xffe6c0, 2.4, [1, 7, 5], [0, 1, -2], true, 6);
      [[0, 1.0], [-1.05, 0.7], [1.05, 0.45]].forEach(([x, h]) => { add(s, box(1.0, h, 0.9, S(0xe8e8ee, 0.5)), x, h / 2, -2.4); const p = grey(); p.position.set(x, h, -2.4); s.add(p); });
      c.cup = new THREE.Group(); const gm = S(0xffc94a, 0.25, { metalness: 0.9, emissive: 0x5a3a00 }); c.cup.add(add(new THREE.Group(), new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.08, 0.32, 20), gm), 0, 0.3, 0)); c.cup.add(add(new THREE.Group(), new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 16), gm), 0, 0.03, 0)); c.cup.position.set(0, 2.85, -2.4); s.add(c.cup);
      c.conf = streaks(s, { n: 200, box: [[-3, 3], [0, 6], [-4, 0]], len: 0.08, th: 0.06, vel: [0.3, -2, 0], color: YEL, op: 0.9 }); c.p = hero(); c.p.position.set(0.35, 0, 0.2); c.p.rotation.y = Math.PI; s.add(c.p); },
    update(t, d, camera, c) { const tW = A(c, ['winning'], 0.15); P(c.cup, t, tW); c.cup.rotation.y = t * 2; c.conf.tick(t, c01((t - tW) * 3)); R0(c.p); idle(c.p, t); c.p.userData.head.rotation.x = -0.3; slump(c.p, 0.25 * c01((t - tW - 0.4) * 3));
      camLerp(camera, ease(t / d), [0.9, 1.1, 5.6], [0.7, 1.2, 5.0], [0, 1.6, -1.5], [0, 1.7, -1.6]); },
  },
  // 3a „You scroll.“ – Daumen wischt, Feed springt
  y_scroll: {
    setup(s, c) { grad(s, [[0, '#04040a'], [1, '#0e1226']]); amb(s, 0.4); c.ph = phone(1.0); c.ph.position.set(0, 0.2, 0); c.ph.rotation.set(-0.06, 0.12, 0); s.add(c.ph);
      c.th = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.45, 8, 14), S(0xe4d8cc, 0.5)); c.th.rotation.z = -0.4; s.add(c.th); const L = new THREE.PointLight(0x9fc0ff, 2, 5, 1.4); L.position.set(-0.3, 0, 1.3); s.add(L); },
    update(t, d, camera, c) { const sw = md1(t * 2.2); const k = ease(c01(sw / 0.5)); c.th.position.set(-0.1, lerp(-0.55, 0.55, k), 0.3); c.th.visible = sw < 0.6; c.ph.userData.scroll(Math.floor(t * 2.2) * 0.23 + k * 0.23);
      camLerp(camera, ease(t / d), [-0.1, 0.1, 3.6], [0, 0.1, 3.2], [0, 0.2, 0], [0, 0.2, 0]); },
  },
  // 3b „You compare.“ – sie neben einem grauen Riesen, zwei Balken: THEM voll, YOU kurz
  y_compare: {
    setup(s, c) { grad(s, [[0, '#06060c'], [1, '#161a2a']]); amb(s, 0.35); ground(s, 0x14161e, 0.5, 40, { metalness: 0.3 }); dirLight(s, 0xffffff, 2, [-2, 6, 5], [0, 1, 0], true, 6);
      c.p = hero(); c.p.position.set(0.45, 0, 0); s.add(c.p); c.g = grey(); c.g.scale.setScalar(1.45); c.g.position.set(-0.55, 0, -0.4); s.add(c.g);
      c.b1 = bar(1.2, 0.2, 'THEM'); c.b1.position.set(-0.55, 2.75, -0.4); s.add(c.b1); c.b2 = bar(1.2, 0.2, 'YOU'); c.b2.position.set(0.6, 2.15, 0.1); s.add(c.b2); },
    update(t, d, camera, c) { const tC = A(c, ['compare'], 0.1); R0(c.p); idle(c.p, t); c.p.userData.head.rotation.x = -0.25; c.p.userData.head.rotation.y = 0.5; R0(c.g); idle(c.g, t);
      P(c.b1, t, tC); P(c.b2, t, tC + 0.15); c.b1.userData.set(out3((t - tC) * 2)); c.b2.userData.set(0.25 * out3((t - tC - 0.2) * 2), RED);
      camLerp(camera, ease(t / d), [0.2, 1.6, 6.6], [0.1, 1.7, 6.1], [0, 1.95, 0], [0, 2.0, 0]); },
  },
  // 3c „You feel smaller with every swipe,“ – riesige leuchtende Bildschirme ringsum, bei jedem Wisch schrumpft sie
  y_shrink: {
    setup(s, c) { s.background = new THREE.Color(0x05060c); amb(s, 0.2, 0x9fb0ff); ground(s, 0x0d0f16, 0.25, 40, { metalness: 0.6 });
      c.scr = []; [[-2.4, 0.5], [2.4, -0.5], [-1.2, -0.3], [1.2, 0.3], [0, 0]].forEach(([x, r], i) => { const p = phone(1.6); p.position.set(x, 1.7, -2.5 - Math.abs(x) * 0.3); p.rotation.y = r; s.add(p); c.scr.push(p); });
      dirLight(s, 0x9fc0ff, 1.6, [0, 3, 3], [0, 0.8, 0], true, 4); c.p = hero(); s.add(c.p); c.p.userData.head.rotation.x = -0.3; },
    update(t, d, camera, c) { const tS = A(c, ['smaller'], 0.4); const n = t < tS ? 0 : Math.floor((t - tS) * 2.6) + 1; const sc = Math.max(0.42, 1 - n * 0.13); const cur = c.p.scale.x; c.p.scale.setScalar(lerp(cur, sc, 0.35));
      c.scr.forEach((p, i) => p.userData.scroll(t * 0.4 + i * 0.2 + n * 0.17)); R0(c.p); idle(c.p, t); slump(c.p, 0.4 * c01(n / 4)); c.p.userData.head.rotation.x = -0.35;
      camLerp(camera, ease(t / d), [0, 1.6, 5.5], [0, 2.2, 4.6], [0, 1.4, 0], [0, 1.1, 0]); },
  },
  // 4a „like you're losing a race“ – Laufbahn, graue Läufer zischen an ihr vorbei
  y_race: {
    setup(s, c) { nightStadium(s, c); c.p = hero(); c.p.position.set(0, 0, zc(3)); c.p.rotation.y = Math.PI / 2; s.add(c.p);
      c.run = [0, 1, 2, 4].map((ln, i) => { const p = grey(); p.position.set(-4 - i * 1.5, 0, zc(ln)); p.rotation.y = Math.PI / 2; p.userData.v = 7 + i * 0.6; s.add(p); return p; }); },
    update(t, d, camera, c) { const x = t * 1.6; walkPose(c.p, t, 1.3, 0.8); c.p.position.x = x; c.p.userData.head.rotation.y = 0.3;
      c.run.forEach((p) => { p.position.x = -4 - c.run.indexOf(p) * 1.5 + t * p.userData.v; run(p, t, 2.8, 1.4); });
      CAM(camera, x + 0.2, 0.9, zc(3) + 4.6, x + 0.8, 1.1, zc(2)); },
  },
  // 4b „you never even signed up for.“ – Startnummer-Karte: Unterschrift leer, rotes X
  y_nosign: {
    setup(s, c) { grad(s, [[0, '#06060c'], [1, '#161a2a']]); amb(s, 0.45); c.cd = card(1.9, 2.3); c.cd.position.set(0, 0.2, 0); s.add(c.cd);
      const t1 = title('RACE ENTRY', 0.13, GREY); t1.position.set(0, 1.05, 0.02); c.cd.add(t1); const num = txt('#001', { h: 0.42, color: WHITE, glow: 6 }); num.position.set(0, 0.45, 0.02); c.cd.add(num);
      const t2 = title('SIGNATURE', 0.09, GREY); t2.position.set(0, -0.35, 0.02); c.cd.add(t2); const ln = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.02, 0.02), basic(GREY)); ln.position.set(0, -0.62, 0.02); c.cd.add(ln);
      c.x = xMark(0.5); c.x.position.set(0, -0.55, 0.06); c.cd.add(c.x); },
    update(t, d, camera, c) { const tN = A(c, ['never'], 0.3), tS = A(c, ['signed'], d - 0.6); P(c.cd, t, 0, 6); c.x.visible = t > tS; P(c.x, t, tS, 8); c.cd.rotation.y = Math.sin(t * 1.2) * 0.12; c.cd.rotation.z = t > tS ? 0 : 0;
      camLerp(camera, ease(t / d), [0.15, 0.6, 4.6], [0.05, 0.6, 4.1], [0, 0.85, 0], [0, 0.8, 0]); shake(camera, t, tS, 0.04, 0.3); },
  },
  // 5a „But you're watching the wrong lane.“ – von oben: sie schaut zur Seite, die anderen Bahnen werden rot
  y_lane: {
    setup(s, c) { nightStadium(s, c); c.red = c.lanes.map((l) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(120, LW), new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0, toneMapped: false, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(20, 0.012, l.position.z); s.add(m); return m; });
      c.p = hero(); c.p.position.set(0, 0, zc(2)); c.p.rotation.y = Math.PI / 2; s.add(c.p);
      c.run = [0, 1, 3, 4].map((ln) => { const p = grey(); p.position.set(3 + ln * 0.4, 0, zc(ln)); p.rotation.y = Math.PI / 2; s.add(p); return p; }); },
    update(t, d, camera, c) { const tW = A(c, ['wrong'], d * 0.6); const x = t * 2.5; run(c.p, t, 2.2, 1.0); c.p.position.x = x; c.p.userData.head.rotation.y = 0.9;
      c.run.forEach((p, i) => { run(p, t + i, 2.6, 1.3); p.position.x = 3 + i * 0.4 + t * 3.0; }); c.red.forEach((m, i) => { m.material.opacity = i === 2 ? 0 : 0.35 * c01((t - tW) * 4); });
      CAM(camera, x - 1.5, 7.5, zc(2) + 2.2, x + 1.2, 0, zc(2)); },
  },
  // 5b „That's not your race.“ – die anderen Bahnen gehen aus, ihre Bahn leuchtet gelb nach vorn
  y_notyours: {
    setup(s, c) { nightStadium(s, c, { lines: 0.5 }); c.glow = new THREE.Mesh(new THREE.PlaneGeometry(120, LW * 0.95), new THREE.MeshBasicMaterial({ color: YEL, transparent: true, opacity: 0, toneMapped: false, depthWrite: false })); c.glow.rotation.x = -Math.PI / 2; c.glow.position.set(60, 0.013, zc(2)); s.add(c.glow);
      c.p = hero(); c.p.position.set(0, 0, zc(2)); c.p.rotation.y = Math.PI / 2; s.add(c.p);
      c.run = [0, 1, 3, 4].map((ln) => { const p = fadeable(grey()); p.position.set(4, 0, zc(ln)); p.rotation.y = Math.PI / 2; s.add(p); return p; }); },
    update(t, d, camera, c) { const tN = A(c, ['not'], 0.2), tR = A(c, ['race'], d - 0.5); const k = c01((t - tN) / 0.6); const x = t * 2.5; run(c.p, t, 2.2, 1.0); c.p.position.x = x; c.p.userData.head.rotation.y = lerp(0.9, 0, k);
      c.run.forEach((p, i) => { run(p, t + i, 2.6, 1.3); p.position.x = 4 + t * 3.0; p.userData.fade(1 - k); p.visible = k < 0.98; }); c.lanes.forEach((l, i) => { if (i !== 2) l.material.color.setRGB(lerp(0.6, 0.06, k), lerp(0.23, 0.05, k), lerp(0.17, 0.05, k)); });
      c.glow.material.opacity = 0.55 * c01((t - tR + 0.2) * 3); c.glow.scale.x = c01((t - tR + 0.2) * 1.5) + 0.001; c.glow.position.x = x + 60 * c.glow.scale.x;
      CAM(camera, x - 3.0, 1.6, zc(2) + 0.2, x + 4, 1.0, zc(2)); },
  },
  // 6a „There's only one person you have to beat.“ – riesige 1, ein einzelner Lichtkegel weit hinten
  y_one: {
    setup(s, c) { s.background = new THREE.Color(0x020204); amb(s, 0.05); ground(s, 0x0a0a0e, 0.3, 60, { metalness: 0.6 });
      c.one = txt('1', { h: 2.6, color: YEL, glow: 24 }); c.one.position.set(0, 1.9, -4); s.add(c.one);
      c.g = ghost(0.6); c.g.position.set(0, 0, -7.5); s.add(c.g); c.sp = new THREE.SpotLight(0xffffff, 0, 0, 0.25, 0.5, 0); c.sp.position.set(0, 7, -6.5); c.sp.target.position.set(0, 0, -7.5); shadowed(c.sp); s.add(c.sp, c.sp.target);
      c.p = hero(); c.p.position.set(0.75, 0, 0.6); c.p.rotation.y = Math.PI; s.add(c.p); dirLight(s, 0x8090c0, 0.6, [2, 3, 4], [0, 1, 0]); },
    update(t, d, camera, c) { const tO = A(c, ['one'], 0.3), tP = A(c, ['person'], d * 0.5), tB = A(c, ['beat'], d - 0.5); P(c.one, t, tO, 6); c.one.visible = t < tP + 0.15 || t > 99; c.sp.intensity = t > tP ? 40 : 0; R0(c.g); idle(c.g, t); R0(c.p); idle(c.p, t);
      if (t > tP) c.one.visible = false; camLerp(camera, ease(t / d), [0.6, 1.5, 4.0], [0.4, 1.4, 2.8], [0, 1.6, -4], [0, 1.2, -6.5]); shake(camera, t, tB, 0.04, 0.3); },
  },
  // 6b „The person you were last year.“ – Spiegel-Linie: sie gegenüber ihrer grauen Kopie, LAST YEAR
  y_mirror: {
    setup(s, c) { s.background = new THREE.Color(0x040408); amb(s, 0.15); ground(s, 0x0c0c12, 0.15, 40, { metalness: 0.8 }); dirLight(s, 0xffffff, 1.6, [0, 6, 3], [0, 1, 0], true, 5);
      const ln = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.01, 8), glowM(YEL)); ln.position.set(0, 0.01, 0); s.add(ln);
      c.p = hero(); c.p.position.set(0.85, 0, 0); c.p.rotation.y = -Math.PI / 2; s.add(c.p); c.g = ghost(0.6); c.g.position.set(-0.85, 0, 0); c.g.rotation.y = Math.PI / 2; s.add(c.g);
      c.t1 = labelCard('LAST YEAR', { th: 0.11, h: 0.32, color: GREY, frame: GREY }); c.t1.position.set(-0.85, 2.05, 0); s.add(c.t1); c.t2 = labelCard('YOU', { th: 0.11, h: 0.32, color: YEL, frame: YEL }); c.t2.position.set(0.85, 2.05, 0); s.add(c.t2); },
    update(t, d, camera, c) { const tL = A(c, ['last'], d * 0.6); R0(c.p); idle(c.p, t); R0(c.g); idle(c.g, t + 0.3); P(c.t2, t, 0.2); P(c.t1, t, tL);
      const a = lerp(-0.25, 0.25, ease(t / d)); CAM(camera, Math.sin(a) * 5.4, 1.5, Math.cos(a) * 5.4, 0, 1.8, 0); },
  },
  // 7a „Remember them?“ – ein schwebendes Erinnerungsbild: das alte Ich grau auf der Couch
  y_remember: {
    setup(s, c) { grad(s, [[0, '#0a0a10'], [1, '#1a1a24']]); amb(s, 0.5, 0xc0c4d0); c.fr = card(2.0, 2.4, GREY, 0.03); c.fr.position.set(0, 1.2, -0.3); s.add(c.fr);
      c.room = new THREE.Group(); c.room.position.set(0, 0.35, -0.5); c.room.scale.setScalar(1.7); s.add(c.room); const cc = couch(0x4a4c55); cc.scale.setScalar(0.5); c.room.add(cc);
      c.g = ghost(0.85); sitPose(c.g); c.g.scale.setScalar(0.5); c.g.position.set(0, 0.06, 0.05); c.room.add(c.g); const ph = phone(0.09); ph.position.set(0.05, 0.55, 0.3); c.room.add(ph);
      c.tag = title('LAST YEAR', 0.12, GREY); c.tag.position.set(0, -0.05, -0.25); s.add(c.tag); dirLight(s, 0xd0d4e0, 2.4, [0, 3, 4], [0, 1, 0]); },
    update(t, d, camera, c) { P(c.fr, t, 0.05, 6); P(c.tag, t, 0.3); sitPose(c.g); c.g.userData.head.rotation.x = 0.4; c.g.userData.aL.rotation.x = c.g.userData.aR.rotation.x = -1.0;
      camLerp(camera, ease(t / d), [0, 1.2, 4.9], [0, 1.1, 4.0], [0, 1.4, -0.5], [0, 1.3, -0.6]); },
  },
  // 7b „Scared to speak up.“ – Meeting, das alte Ich hebt halb die Hand, lässt sie sinken, leere Sprechblase
  y_scared: {
    setup(s, c) { s.background = new THREE.Color(0x0c0d12); amb(s, 0.45, 0xc8ccd8); ground(s, 0x1a1b22, 0.7); dirLight(s, 0xe8ecf4, 1.6, [2, 6, 4], [0, 1, 0], true, 6);
      add(s, box(3.2, 0.08, 1.2, S(0x3a3c46, 0.5)), 0, 0.78, -1); c.ppl = []; [[-1.2, -1.8], [0, -1.9], [1.2, -1.8]].forEach(([x, z]) => { add(s, box(0.5, 0.45, 0.5, S(0x2a2b32, 0.7)), x, 0.225, z - 0.1); const p = grey(DIM); p.position.set(x, 0, z); s.add(p); c.ppl.push(p); });
      c.g = ghost(0.85); c.g.position.set(0.3, 0, 0.1); c.g.rotation.y = Math.PI; s.add(c.g); c.b = bubble(0.9, 0.45, GREY); c.b.position.set(1.2, 2.3, 0.2); s.add(c.b);
      c.dots = [0, 1, 2].map((i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), basic(GREY)); m.position.set(1.05 + i * 0.15, 2.3, 0.24); s.add(m); return m; }); },
    update(t, d, camera, c) { const tS = A(c, ['speak'], d * 0.5); c.ppl.forEach((p, i) => { sitPose(p); p.position.y = 0; p.userData.head.rotation.y = Math.sin(t + i) * 0.2; }); R0(c.g); idle(c.g, t);
      const up = c01((t - 0.2) / 0.4) * (1 - c01((t - tS) / 0.4)); c.g.userData.aR.rotation.z = 1.6 * up; c.g.userData.head.rotation.x = 0.35 * (1 - up);
      P(c.b, t, 0.3); const sh = t > tS ? 1 - out3((t - tS) * 2) : 1; c.b.scale.multiplyScalar(Math.max(0.001, sh)); c.dots.forEach((m, i) => { m.visible = sh > 0.5; m.position.y = 2.3 + Math.max(0, Math.sin(t * 9 - i)) * 0.05; });
      camLerp(camera, ease(t / d), [2.0, 2.0, 4.8], [1.7, 1.95, 4.2], [0.4, 1.3, -0.8], [0.4, 1.3, -0.8]); },
  },
  // 7c „Promising Monday, every Monday.“ – MONDAY-Karten kommen, werden rot durchgestrichen, Zähler steigt
  y_monday: {
    setup(s, c) { grad(s, [[0, '#08080e'], [1, '#18182a']]); amb(s, 0.45); c.cards = []; for (let i = 0; i < 8; i++) { const m = labelCard('MONDAY', { th: 0.17, h: 0.5 }); const x = xMark(0.55); x.position.z = 0.04; m.add(x); m.userData.x = x; m.position.set((i % 2 ? 0.25 : -0.25), -0.1 - i * 0.04, -i * 0.06); m.rotation.z = (i % 2 ? -1 : 1) * 0.06 * i; s.add(m); c.cards.push(m); }
      c.h = hud(s, 'START DATE', (v) => 'NEXT WEEK', { h: 0.2 }); c.h.position.set(0, -1.1, 0.3); c.h.userData.set(1); c.h.userData.color(RED); },
    update(t, d, camera, c) { const tE = A(c, ['every'], d * 0.5); const n = t < tE ? Math.min(1, Math.floor(t * 3) + 1) : 1 + Math.floor((t - tE) * 5);
      c.cards.forEach((m, i) => { m.visible = i < n; const k = i < n ? out3(c01((t - (i === 0 ? 0 : tE + (i - 1) * 0.2)) * 6)) : 0; m.scale.setScalar(Math.max(0.001, k)); m.userData.x.visible = t > (i === 0 ? tE - 0.4 : tE + i * 0.2) ; });
      P(c.h, t, tE); camLerp(camera, ease(t / d), [0, 0.1, 4.2], [0, 0.1, 3.7], [0, 0.1, 0], [0, 0.1, 0]); },
  },
  // 8a „Look at you now.“ – warmes Morgenlicht, sie in Farbe, Kamera fährt hoch
  y_now: {
    setup(s, c) { grad(s, [[0, '#1a0c04'], [0.6, '#6a3410'], [1, '#e08a3a']]); amb(s, 0.5, 0xffd0a0); ground(s, 0x3a2414, 0.5, 60, { metalness: 0.2 }); sunDisc(s, [0, 2.2, -20], 3.5);
      dirLight(s, 0xffd09a, 2.8, [-2, 4, -6], [0, 1, 0], true, 5); dirLight(s, 0xffffff, 0.8, [2, 3, 5], [0, 1, 0]); c.p = hero(); s.add(c.p);
      c.dust = streaks(s, { n: 90, box: [[-3, 3], [0, 4], [-3, 2]], len: 0.03, th: 0.03, vel: [0.1, 0.25, 0], color: 0xffe2b0, op: 0.6 }); },
    update(t, d, camera, c) { c.dust.tick(t); R0(c.p); idle(c.p, t); const u = c.p.userData; u.aL.rotation.z = -0.5; u.aR.rotation.z = 0.5; u.aL.rotation.x = u.aR.rotation.x = 0.4; u.head.rotation.x = -0.1;
      camLerp(camera, ease(t / d), [0.8, 0.5, 3.2], [0.4, 1.4, 3.8], [0, 1.4, 0], [0, 1.5, 0]); },
  },
  // 8b „Maybe slower than you wanted.“ – Diagramm: gestrichelt PLAN steil, ihre gelbe Linie flacher, aber sie steigt
  y_slow: {
    setup(s, c) { grad(s, [[0, '#06070e'], [1, '#141830']]); amb(s, 0.5); const ax = polyline([new THREE.Vector3(-1.3, 1.8, 0), new THREE.Vector3(-1.3, -0.6, 0), new THREE.Vector3(1.4, -0.6, 0)], GREY, 0.018); s.add(ax);
      c.plan = []; for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.022, 0.02), basic(GREY)); const k = (i + 0.5) / 12; m.position.set(-1.3 + k * 2.4, -0.6 + k * 2.3, 0); m.rotation.z = Math.atan2(2.3, 2.4); s.add(m); c.plan.push(m); }
      c.tp = title('PLAN', 0.1, GREY); c.tp.position.set(1.05, 1.85, 0); s.add(c.tp); c.ty = title('YOU', 0.12, YEL); s.add(c.ty);
      c.pts = []; for (let i = 0; i <= 40; i++) { const k = i / 40; c.pts.push(new THREE.Vector3(-1.3 + k * 2.4, -0.6 + 1.25 * Math.pow(k, 1.3) + 0.06 * Math.sin(k * 14), 0)); } c.line = null; },
    update(t, d, camera, c) { const tS = A(c, ['slower'], 0.3); c.plan.forEach((m, i) => { m.visible = t > i * 0.03; });
      const k = c01((t - 0.15) / (d - 0.4)); const n = Math.max(2, Math.floor(k * 40) + 1); if (c.n !== n) { if (c.line) { c.line.parent.remove(c.line); } c.line = polyline(c.pts.slice(0, n), YEL, 0.035); c.n = n; c.root = c.root || c.tp.parent; c.root.add(c.line); }
      const e = c.pts[n - 1]; c.ty.position.set(e.x + 0.05, e.y + 0.22, 0); c.ty.visible = t > tS;
      camLerp(camera, ease(t / d), [0.1, 0.6, 4.6], [0.05, 0.6, 4.1], [0.05, 0.6, 0], [0.05, 0.6, 0]); },
  },
  // 8c „But you're not them anymore.“ – sie geht auf uns zu, hinter ihr löst sich das graue alte Ich auf
  y_notthem: {
    setup(s, c) { grad(s, [[0, '#120a06'], [1, '#4a2a14']]); amb(s, 0.45, 0xffd8b0); ground(s, 0x2a1c12, 0.6, 60, { metalness: 0.2 }); dirLight(s, 0xffd8a8, 2.4, [-2, 5, 5], [0, 1, 0], true, 6);
      c.p = hero(); s.add(c.p); c.g = ghost(0.6); c.g.position.set(-0.5, 0, -2.6); s.add(c.g);
      c.dust = streaks(s, { n: 160, box: [[-1.2, 0.2], [0, 2], [-3.2, -2.0]], len: 0.03, th: 0.03, vel: [-0.4, 1.0, -0.3], color: 0xc0c6d4, op: 0.8, seed: 4 }); },
    update(t, d, camera, c) { const tA = A(c, ['anymore'], d - 0.6); walkPose(c.p, t, 1.5, 1.0); c.p.position.set(0.2, 0, -1.4 + t * 0.6); R0(c.g); idle(c.g, t); slump(c.g, 0.4);
      const k = c01((t - tA + 0.3) / 0.6); c.g.userData.fade(0.6 * (1 - k)); c.g.visible = k < 0.99; c.dust.tick(t, k > 0 && k < 1 ? 1 : 0);
      camLerp(camera, ease(t / d), [0.4, 1.4, 3.4], [0.3, 1.5, 3.8], [0, 1.3, -1.2], [0, 1.4, -1.0]); },
  },
  // 9a „Every page you read.“ – Buch, Seiten blättern, Zähler PAGES
  y_page: {
    setup(s, c) { grad(s, [[0, '#0a0806'], [1, '#2a1c10']]); amb(s, 0.35, 0xffe0c0); const L = new THREE.PointLight(0xffd8a0, 3, 6, 1.2); L.position.set(0.5, 1.5, 1.5); s.add(L);
      const pm = S(0xf3efe6, 0.8); c.lp = box(0.9, 0.06, 1.2, pm); c.lp.position.set(-0.47, 0, 0); c.lp.rotation.z = 0.08; s.add(c.lp); c.rp = box(0.9, 0.06, 1.2, pm); c.rp.position.set(0.47, 0, 0); c.rp.rotation.z = -0.08; s.add(c.rp);
      c.flip = new THREE.Group(); s.add(c.flip); const pg = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 1.18), new THREE.MeshStandardMaterial({ color: 0xfbf8f0, side: THREE.DoubleSide, roughness: 0.8 })); pg.rotation.x = -Math.PI / 2; pg.position.x = 0.44; c.flip.add(pg); c.flip.position.y = 0.05;
      c.h = hud(s, 'PAGES', (v) => String(v), { h: 0.34 }); c.h.position.set(0, 0.12, 0.85); c.h.rotation.x = -0.6; },
    update(t, d, camera, c) { const f = md1(t * 2.5); c.flip.rotation.z = Math.PI * ease(f); P(c.h, t, 0.1); c.h.userData.set(120 + Math.floor(t * 2.5));
      camLerp(camera, ease(t / d), [0.3, 2.0, 2.4], [0.1, 1.9, 2.1], [0, 0.45, 0], [0, 0.45, 0]); },
  },
  // 9b „Every rep.“ – sie stemmt, REPS zählt
  y_rep: {
    setup(s, c) { s.background = new THREE.Color(0x070910); amb(s, 0.3, 0xb0c4ff); ground(s, 0x121620, 0.3, 40, { metalness: 0.5 }); dirLight(s, 0xdfe9ff, 2.4, [1, 6, 4], [0, 1, 0], true, 5);
      c.p = hero(); s.add(c.p); c.bb = barbell(); c.bb.scale.setScalar(0.45); c.p.add(c.bb); c.h = hud(s, 'REPS', (v) => String(v), { h: 0.36 }); c.h.position.set(0.78, 0.75, 0.5); },
    update(t, d, camera, c) { const ph = t * 3.0; const up = 0.5 - 0.5 * Math.cos(ph * Math.PI); R0(c.p); const u = c.p.userData; u.aL.rotation.z = -2.8 + up * 0.5; u.aR.rotation.z = 2.8 - up * 0.5; c.bb.position.y = 1.85 + up * 0.25; u.head.rotation.x = -0.1;
      P(c.h, t, 0.05); c.h.userData.set(1 + Math.floor(ph / 2)); camLerp(camera, ease(t / d), [0.9, 1.3, 4.4], [0.6, 1.4, 3.9], [0, 1.5, 0], [0, 1.55, 0]); },
  },
  // 9c „Every distraction you skipped.“ – Benachrichtigungen ploppen um sie herum auf, beim Wort fliegen sie weg
  y_skip: {
    setup(s, c) { grad(s, [[0, '#06070e'], [1, '#141830']]); amb(s, 0.5); ground(s, 0x12141c, 0.6, 40, { metalness: 0.3 }); dirLight(s, 0xffffff, 1.8, [-1, 5, 4], [0, 1, 0], true, 4);
      c.p = hero(); s.add(c.p); c.n = [['NEW POST', -0.75, 2.4], ['5 LIKES', 0.8, 2.05], ['PARTY?', -0.8, 1.55], ['SALE', 0.85, 1.2], ['1 MORE EPISODE', 0, 2.85]].map(([tx, x, y], i) => { const m = notif(tx, i % 2 ? RED : WHITE); m.position.set(x, y, 0.3); m.userData.base = [x, y]; s.add(m); return m; }); },
    update(t, d, camera, c) { const tS = A(c, ['skipped'], d - 0.6); R0(c.p); idle(c.p, t); c.p.userData.head.rotation.x = 0.1;
      c.n.forEach((m, i) => { P(m, t, 0.1 + i * 0.17, 7); if (t > tS) { const k = out3((t - tS - i * 0.04) * 3); m.position.x = m.userData.base[0] + Math.sign(m.userData.base[0] || 1) * 3.5 * k; m.rotation.z = -Math.sign(m.userData.base[0] || 1) * 0.8 * k; } });
      if (t > tS) c.p.userData.aR.rotation.z = lerp(0.1, 1.4, out3((t - tS) * 4)); camLerp(camera, ease(t / d), [0, 1.8, 4.8], [0, 1.8, 4.3], [0, 1.8, 0], [0, 1.8, 0]); },
  },
  // 9d „That's you pulling ahead.“ – auf der Bahn: sie überholt das graue alte Ich
  y_ahead: {
    setup(s, c) { nightStadium(s, c); c.p = hero(); c.p.position.set(0, 0, zc(2)); c.p.rotation.y = Math.PI / 2; s.add(c.p); c.g = ghost(0.55); c.g.position.set(0, 0, zc(1)); c.g.rotation.y = Math.PI / 2; s.add(c.g); },
    update(t, d, camera, c) { const tA = A(c, ['ahead'], d * 0.6); const xg = t * 4.0; const xp = xg - 1.2 + 2.6 * out3(c01(t / d * 1.2)); run(c.p, t, 2.8, 1.45); run(c.g, t + 0.3, 2.4, 1.1); c.p.position.x = xp; c.g.position.x = xg;
      CAM(camera, xg + 0.4, 1.0, zc(2) + 4.2, xg + 1.0, 1.1, zc(1.5)); },
  },
  // 10a „Nobody's clapping for this race.“ – leeres Stadion bei Nacht, ein Flutlicht, sie läuft allein
  y_empty: {
    setup(s, c) { nightStadium(s, c); c.key.intensity = 0.6; const fl = new THREE.SpotLight(0xeef2ff, 10, 0, 0.35, 0.6, 0); fl.position.set(4, 12, 6); fl.target.position.set(4, 0, zc(2)); shadowed(fl); s.add(fl, fl.target);
      c.p = hero(); c.p.position.set(0, 0, zc(2)); c.p.rotation.y = Math.PI / 2; s.add(c.p); },
    update(t, d, camera, c) { run(c.p, t, 2.2, 1.1); c.p.position.x = 2 + t * 2.6; camLerp(camera, ease(t / d), [3.0, 5.5, 11], [4.5, 5.0, 10], [4, 1.2, -1.5], [5.5, 1.2, -1.5]); },
  },
  // 10b „No crowd.“ – leere Sitzreihen nah, Wind
  y_crowd: {
    setup(s, c) { s.background = new THREE.Color(0x05070e); amb(s, 0.6, 0x8090c0); stands(s, { z: 0, len: 30, x0: 0, rows: 9 }); dirLight(s, 0xc0ccff, 2.6, [3, 8, 6], [0, 1, 0], true, 8);
      c.w = streaks(s, { n: 160, box: [[-4, 4], [0, 4], [-4, 1]], len: 0.6, th: 0.008, vel: [-6, 0, 0], color: 0xb4c0d8, op: 0.35 }); },
    update(t, d, camera, c) { c.w.tick(t); camLerp(camera, ease(t / d), [-1.5, 1.6, 3.0], [1.2, 2.0, 2.6], [0, 1.8, -2], [1.0, 2.2, -2.5]); },
  },
  // 10c „No finish line.“ – die Bahn läuft ins Dunkle, kein Zielband
  y_nofinish: {
    setup(s, c) { s.background = new THREE.Color(0x020306); s.fog = new THREE.Fog(0x020306, 4, 18); amb(s, 0.2, 0x8090c0); ground(s, 0x080a0c, 0.9, 120); track(s, c, { x0: 40, lines: 0.6 }); dirLight(s, 0xdfe6ff, 1.2, [-3, 6, 4], [0, 0, 0], true, 6);
      c.p = hero(); c.p.position.set(0, 0, zc(2)); c.p.rotation.y = Math.PI / 2; s.add(c.p); c.tape = labelCard('FINISH?', { th: 0.14, h: 0.4, color: GREY, frame: GREY }); c.tape.position.set(9, 1.6, zc(2)); c.tape.rotation.y = -Math.PI / 2; s.add(c.tape); },
    update(t, d, camera, c) { const tF = A(c, ['finish'], d * 0.4); run(c.p, t, 2.2, 1.1); c.p.position.x = t * 2.4; c.tape.visible = t > tF && t < tF + 0.7 && Math.floor(t * 12) % 3 !== 0;
      CAM(camera, c.p.position.x - 3.2, 1.4, zc(2) + 0.8, c.p.position.x + 6, 1.0, zc(2)); },
  },
  // 11a „But one day you'll look back,“ – oben auf einer langen Treppe im Morgenlicht, sie dreht sich um
  y_lookback: {
    setup(s, c) { grad(s, [[0, '#2a1608'], [0.55, '#a0521c'], [1, '#ffc07a']]); amb(s, 0.5, 0xffd8b0); sunDisc(s, [3, 6, -30], 4); dirLight(s, 0xffd8a8, 2.4, [-3, 6, 5], [0, 4, 0], true, 10);
      const m = S(0x5a4a3c, 0.8); for (let i = 0; i < 16; i++) add(s, box(1.6, 0.35 * (i + 1), 0.7, m), 0, 0.175 * (i + 1), 5 - i * 0.7); c.top = 16 * 0.35; c.p = hero(); c.p.position.set(0, c.top, 5 - 15 * 0.7); s.add(c.p); },
    update(t, d, camera, c) { const tB = A(c, ['back'], d * 0.6); R0(c.p); idle(c.p, t); c.p.rotation.y = lerp(Math.PI, Math.PI * 0.35, out3((t - tB + 0.3) * 2.5));
      const z = 5 - 15 * 0.7; camLerp(camera, ease(t / d), [1.5, c.top + 1.0, z - 3.0], [1.0, c.top + 1.3, z - 2.4], [0, c.top + 1.2, z], [0, c.top + 1.1, z + 1]); },
  },
  // 11b „and the old you will look so small.“ – Blick nach unten: winzig das graue alte Ich am Fuß der Treppe
  y_small: {
    setup(s, c) { grad(s, [[0, '#2a1608'], [0.55, '#a0521c'], [1, '#ffc07a']]); amb(s, 0.55, 0xffd8b0); ground(s, 0x3a2a1c, 0.8, 80); dirLight(s, 0xffd8a8, 2.4, [-3, 9, 5], [0, 0, 0], true, 12);
      const m = S(0x5a4a3c, 0.8); for (let i = 0; i < 16; i++) add(s, box(1.6, 0.35 * (i + 1), 0.7, m), 0, 0.175 * (i + 1), 5 - i * 0.7); c.top = 16 * 0.35;
      c.p = hero(); c.p.position.set(0.3, c.top, 5 - 15 * 0.7); c.p.rotation.y = 0.2; s.add(c.p); c.g = ghost(0.7); c.g.position.set(0, 0, 6.4); c.g.rotation.y = Math.PI; s.add(c.g);
      c.tag = labelCard('LAST YEAR', { th: 0.11, h: 0.32, color: GREY, frame: GREY }); c.tag.position.set(0, 2.3, 6.4); s.add(c.tag); },
    update(t, d, camera, c) { const tS = A(c, ['small'], d - 0.5); R0(c.p); idle(c.p, t); c.p.userData.head.rotation.x = 0.5; R0(c.g); idle(c.g, t); P(c.tag, t, tS - 0.3);
      const z = 5 - 15 * 0.7; c.tag.lookAt(camera.position); camLerp(camera, ease(t / d), [0.8, c.top + 1.9, z - 1.2], [1.0, c.top + 3.4, z - 2.4], [0, c.top * 0.5, 3], [0, 0.8, 6.2]); },
  },
  // 12 „Beat yesterday.“ – Nacht, Gold: sie sprintet am alten Ich vorbei, es zerspringt in goldene Funken
  y_finale: {
    setup(s, c) { nightStadium(s, c, { col: 0x7a2e22 }); c.p = goldify(hero()); c.p.position.set(0, 0, zc(2)); c.p.rotation.y = Math.PI / 2; s.add(c.p); c.g = ghost(0.6); c.g.position.set(0, 0, zc(2.5)); c.g.rotation.y = Math.PI / 2; s.add(c.g);
      c.gl = new THREE.PointLight(0xffc060, 0, 10, 1); s.add(c.gl); c.burst = streaks(s, { n: 160, box: [[-3, 3], [0, 4], [-1.5, 1.5]], len: 0.3, th: 0.02, vel: [2, 4, 0], color: 0xffd27a, op: 0.7 }); c.fl = flashPlane(s, 0xffe0a0);
      c.rings = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.025, 8, 80), new THREE.MeshBasicMaterial({ color: 0xffd28a, transparent: true, toneMapped: false })); s.add(m); return m; }); },
    update(t, d, camera, c) { const tY = A(c, ['yesterday'], d * 0.4); const xg = 1.0 + t * 3.2; const xp = t < tY ? xg - 1.0 + 1.0 * c01(t / tY) : xg + (t - tY) * 3.5; run(c.p, t, 3.0, 1.5); c.p.position.x = xp;
      c.g.position.x = xg; run(c.g, t, 2.4, 1.1); const gk = c01((t - tY) / 0.3); c.g.userData.fade(0.6 * (1 - gk)); c.g.visible = gk < 0.99; c.gl.position.set(xg, 1.2, zc(2.5)); c.gl.intensity = 3 * gk * (1 - c01((t - tY - 1) / 1));
      c.burst.im.position.x = xg; c.burst.tick(t, gk > 0 && t < tY + 1.2 ? 1 : 0);
      c.rings.forEach((m, i) => { const k = c01((t - tY - i * 0.15) / 0.8); m.visible = t > tY && k < 1; m.position.set(xg, 1.1, zc(2.5)); m.scale.setScalar(0.3 + 2.2 * out3(k)); m.material.opacity = 1 - k; });
      CAM(camera, xg + 0.3, 1.1, zc(2) + 4.4, xg + 0.6, 1.2, zc(2)); c.fl.userData.set(camera, 0.45 * c01(1 - Math.abs(t - tY - 0.05) / 0.2)); shake(camera, t, tY, 0.07, 0.4); },
  },
  // 13a „Save this for the next time you compare.“ – Lesezeichen füllt sich, dahinter Handy-Feed
  y_save: {
    setup(s, c) { grad(s, [[0, '#06070e'], [1, '#141830']]); amb(s, 0.5); c.ph = phone(1.3); c.ph.position.set(0, 0.6, -2.5); s.add(c.ph);
      c.bm = bookmark(YEL); c.bm.scale.setScalar(1.4); c.bm.position.set(0, 0.15, 0); s.add(c.bm); c.lb = labelCard('NEXT TIME YOU COMPARE', { th: 0.12, h: 0.42 }); c.lb.position.set(0, -1.0, 0.2); s.add(c.lb); },
    update(t, d, camera, c) { const tS = A(c, ['save'], 0.05), tC = A(c, ['compare'], d - 0.6); P(c.bm, t, tS); const kf = out3((t - tS - 0.3) * 2.2); const f = c.bm.userData.fill; f.visible = kf > 0; f.scale.set(1, Math.max(0.001, kf), 1); f.position.y = 0.6 * (1 - kf);
      P(c.lb, t, tC - 0.3); c.bm.rotation.y = Math.sin(t * 1.2) * 0.25; c.ph.userData.scroll(t * 0.2);
      camLerp(camera, ease(t / d), [0, 0.3, 4.4], [0.15, 0.25, 3.9], [0, 0.6, 0], [0, 0.55, 0]); },
  },
  // 13b „And tell me: what can you do now that you couldn't last year?“ – Kommentar-Blase, Antworten wechseln
  y_comment: {
    setup(s, c) { grad(s, [[0, '#06070e'], [1, '#141830']]); amb(s, 0.5); c.up = streaks(s, { n: 120, box: [[-2.5, 2.5], [-2, 4], [-3, 0]], len: 0.25, th: 0.012, vel: [0, 1.2, 0], color: 0xffd27a, op: 0.45, seed: 11 });
      c.bub = bubble(2.4, 1.0, WHITE); c.bub.position.set(0, 0.05, 0); s.add(c.bub); c.t1 = title('NOW I CAN …', 0.11, GREY); c.t1.position.set(0, 0.3, 0.03); s.add(c.t1);
      c.ans = ['RUN 5K', 'SPEAK UP', 'SAY NO', 'CODE'].map((a) => { const m = txt(a, { h: 0.2, color: YEL, glow: 8 }); m.position.set(0, -0.05, 0.03); m.visible = false; s.add(m); return m; });
      c.dots = []; for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), basic(GREY)); m.position.set(-0.25 + i * 0.25, -0.05, 0.04); s.add(m); c.dots.push(m); } },
    update(t, d, camera, c) { c.up.tick(t); const tS = A(c, ['tell'], 0.15), tW = A(c, ['now'], d * 0.5); P(c.bub, t, tS); P(c.t1, t, tS + 0.1);
      c.dots.forEach((m, i) => { m.visible = t > tS + 0.2 && t < tW; m.position.y = -0.05 + Math.max(0, Math.sin(t * 9 - i * 0.9)) * 0.07; });
      const idx = t < tW ? -1 : Math.min(3, Math.floor((t - tW) / 0.6)); c.ans.forEach((m, i) => { m.visible = i === idx; if (i === idx) P(m, t, tW + i * 0.6, 8); });
      camLerp(camera, ease(t / d), [-0.15, 0.2, 4.2], [0.1, 0.2, 3.7], [0, 0.65, 0], [0, 0.6, 0]); },
  },
};
