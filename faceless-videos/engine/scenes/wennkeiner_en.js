// ENGLISCHE Fassung (Inhaber 17.12.2026: „wir ändern die Sprache auf Englisch“) von m008 → me008 „Let them watch“.
// Motivation m008 „Wenn keiner zuschaut“ – zweites Video „Motivation 2.0“ (Rezept m007: Gefühls-Hook, eigene Welt je Einstellung, harte Schnitte).
// Thema: Angst davor, was andere denken. Leitbild: Augen im Dunkeln (Hook) → am Ende werden dieselben Augen zu goldenen Funken („Lass sie gucken“).
// Aus Referenz 09: etwa jede Sekunde ein Ereignis je Welt (Wort-genau über A(c, …)).
// Hauptfigur: echter Typ, gesichtslos (person/sport). Gegen-Figuren grau.
import * as THREE from 'three';
import { c01, lerp, out3, ease, WHITE, GREY, DIM, YEL, RED, txt, title, counter, hud, basic, card, xMark, check, ring, bar, bubble, bookmark, bean, idle, slump, cheer, P, A, setFigure, walkPose } from './spielstand.js';
import { labelCard } from './spielicons.js';
import { S, glowM, add, box, CAM, camLerp, shake, rnd, amb, grad, ground, dirLight, shadowed, flashPlane, flick, streaks, stars, clouds, sunDisc,
  cityTex, phone, barbell, R0, kneel, run, goldify } from './welten.js';

export const fx = { exposure: 1.0, bloom: [0.42, 0.5, 0.8], noCut: false };
export const sky = new Proxy({}, { get: () => 'black' });

setFigure('person', { type: 'sport', scale: 1.0 });
const hero = (col = WHITE) => bean(col);
const grey = (c = GREY) => bean(c);
const gold = () => goldify(bean(0xffc94a));
const md1 = (x) => ((x % 1) + 1) % 1;
const PINK = 0xff4fb0;

// --- Bausteine ---
// Augen im Dunkeln: weiße Mandel + Pupille, schauen auf target. userData.open(k, t) (k 0..1, gestaffelt), gold(k)
function eyeField(s, { n = 46, target = [0, 1, 0], R = [5, 9], y = [0.6, 6.5], arc = [-1.35, 1.35], seed = 3 } = {}) {
  const r = rnd(seed); const g = new THREE.Group(); s.add(g); const list = []; const T = new THREE.Vector3(...target);
  const wm = new THREE.MeshBasicMaterial({ color: 0xf4f0ea, toneMapped: false, transparent: true }); const pm = new THREE.MeshBasicMaterial({ color: 0x050505 });
  const geo = new THREE.SphereGeometry(1, 20, 12);
  for (let i = 0; i < n; i++) { const e = new THREE.Group(); const sc = 0.16 + r() * 0.2;
    const w = new THREE.Mesh(geo, wm); w.scale.set(sc * 1.9, sc * 0.85, sc * 0.4); e.add(w); const p = new THREE.Mesh(geo, pm); p.scale.set(sc * 0.42, sc * 0.42, sc * 0.2); p.position.z = sc * 0.32; e.add(p);
    const a = lerp(arc[0], arc[1], r()) + Math.PI; const d = lerp(R[0], R[1], r()); e.position.set(T.x + Math.sin(a) * d, lerp(y[0], y[1], r()), T.z + Math.cos(a) * d); e.lookAt(T);
    e.userData = { d: r(), sc }; e.scale.y = 0.001; g.add(e); list.push(e); }
  g.userData = { list, wm, open: (k, t = 0) => list.forEach((e) => { const kk = c01((k - e.userData.d * 0.6) / 0.4); const bl = Math.floor(t * 0.7 + e.userData.d * 9) % 7 === 0 && md1(t * 0.7 + e.userData.d * 9) < 0.12 ? 0.1 : 1; e.scale.y = Math.max(0.001, out3(kk) * bl); e.visible = kk > 0.01; }),
    gold: (k) => wm.color.setRGB(lerp(0.96, 1.0, k), lerp(0.94, 0.78, k), lerp(0.92, 0.25, k)) };
  return g;
}
function fadeable(p) { p.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.material.transparent = true; } }); p.userData.fade = (o) => p.traverse((m) => { if (m.isMesh) { m.material.opacity = o; m.material.depthWrite = o > 0.95; } }); return p; }
// Flur mit Tür, hinter der warmes Licht durch die Ritzen fällt. c.door (Pivot), c.back (Licht dahinter), c.spill (Lichtfleck am Boden)
function doorWorld(s, c) {
  s.background = new THREE.Color(0x07070a); amb(s, 0.08, 0x8088a0); ground(s, 0x15151a, 0.55, 40, { metalness: 0.15 });
  const wm = S(0x1d1d23, 0.95); add(s, box(10, 6, 0.2, wm), 0, 3, -2.1); add(s, box(0.2, 6, 12, wm), -1.6, 3, 2); add(s, box(0.2, 6, 12, wm), 1.6, 3, 2);
  c.back = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 2.35), glowM(0xffc77a)); c.back.position.set(0, 1.12, -2.0); s.add(c.back);
  const fr = S(0x0e0e12, 0.6); add(s, box(0.12, 2.3, 0.16, fr), -0.58, 1.15, -1.99); add(s, box(0.12, 2.3, 0.16, fr), 0.58, 1.15, -1.99); add(s, box(1.28, 0.12, 0.16, fr), 0, 2.32, -1.99);
  c.door = new THREE.Group(); c.door.position.set(-0.5, 0, -1.93); s.add(c.door); const dp = box(1.0, 2.2, 0.06, S(0x2c2a2e, 0.7)); dp.position.set(0.5, 1.12, 0); c.door.add(dp);
  c.handle = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 8), S(0xd8c8a0, 0.25, { metalness: 0.8 })); c.handle.position.set(0.88, 1.0, 0.06); c.door.add(c.handle);
  c.spill = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.4), new THREE.MeshBasicMaterial({ color: 0xffc77a, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  c.spill.rotation.x = -Math.PI / 2; c.spill.position.set(0, 0.006, -0.75); s.add(c.spill);
  c.dl = new THREE.PointLight(0xffb866, 1.6, 6, 1.3); c.dl.position.set(0, 0.5, -1.5); s.add(c.dl);
  c.p = hero(); c.p.position.set(0.05, 0, -0.85); c.p.rotation.y = Math.PI; s.add(c.p);
}
// Menge grauer Leute. faceCam: alle schauen weg (Rücken)
function crowd(s, c, { n = 36, seed = 9, zr = [-1.5, -10] } = {}) { const r = rnd(seed); c.crowd = [];
  for (let i = 0; i < n; i++) { const p = grey(i % 3 ? GREY : DIM); const x = (r() - 0.5) * 7.5, z = lerp(zr[0], zr[1], r()); if (Math.abs(x) < 0.7 && z > -4) continue;
    p.position.set(x, 0, z); p.userData.d = r(); p.rotation.y = Math.PI + (r() - 0.5) * 0.6; s.add(p); c.crowd.push(p); } }
function karaoke(s, c) {
  grad(s, [[0, '#0a0214'], [0.6, '#2a0a3a'], [1, '#4a1450']]); amb(s, 0.25, 0xd0a0ff); ground(s, 0x1a1020, 0.4, 40, { metalness: 0.3 });
  add(s, box(4.2, 0.35, 2.0, S(0x2a1c30, 0.6)), 0, 0.175, -3.2); const strip = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.03, 0.03), glowM(PINK)); strip.position.set(0, 0.36, -2.19); s.add(strip);
  c.sign = txt('KARAOKE', { h: 0.42, color: PINK, glow: 16 }); c.sign.position.set(0, 2.45, -4.15); s.add(c.sign);
  dirLight(s, 0xff9ad8, 1.6, [-3, 4, 2], [0, 1, -3], true, 4); dirLight(s, 0x7aa0ff, 1.2, [3, 3, 1], [0, 1, -3]);
  c.p = hero(); c.p.position.set(0, 0.35, -3.2); s.add(c.p);
  c.mic = new THREE.Group(); c.mic.add(add(new THREE.Group(), new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.35, 8), S(0x888890, 0.3, { metalness: 0.7 })), 0, 0.675, 0));
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), S(0x333338, 0.4)); hd.position.set(0, 1.4, 0.05); c.mic.add(hd); c.mic.position.set(0, 0.35, -2.75); s.add(c.mic);
  c.aud = []; const r = rnd(5); for (let i = 0; i < 9; i++) { const p = grey(DIM); p.position.set(-2.4 + (i % 5) * 1.2 + (r() - 0.5) * 0.3, 0, -0.3 + Math.floor(i / 5) * 1.1); p.rotation.y = Math.PI; p.userData.d = r(); s.add(p); c.aud.push(p); }
}
function stormWorld(s, c) {
  c.bg = new THREE.Color(0x0b0d14); s.background = c.bg; s.fog = new THREE.Fog(0x0b0d14, 6, 22); c._fog = s.fog; amb(s, 0.22, 0x8090b0); c.gr = ground(s, 0x2c3040, 0.8);
  c.key = dirLight(s, 0x9fb0d0, 1.6, [2, 6, 5], [0, 1, 0], true, 5); c.sunL = dirLight(s, 0xffc070, 0, [-6, 5, -3], [0, 1, 0], false);
  c.wind = streaks(s, { n: 520, box: [[-6, 6], [0, 5], [-4, 3]], len: 0.9, th: 0.01, vel: [-18, -1.2, 0], color: 0xb4c0d8, op: 0.4 });
  c.ang = txt('FEAR', { h: 1.1, color: RED, glow: 20 }); c.ang.position.set(0.9, 1.6, -6); s.add(c.ang);
  c.p = hero(); c.p.rotation.y = Math.PI / 2; s.add(c.p); c.fl = flashPlane(s, 0xdfe6ff); c.bolt = dirLight(s, 0xdfe6ff, 0, [-3, 10, 4], [0, 0, 0]);
}

export const shots = {
  // 1a „Ganz ehrlich: Wenn keiner zuschauen würde,“ – winzig im Dunkeln, ringsum öffnen sich Augen
  w_eyes: {
    setup(s, c) { s.background = new THREE.Color(0x020203); amb(s, 0.05); ground(s, 0x0a0a0d, 0.25, 60, { metalness: 0.5 });
      c.p = hero(); s.add(c.p); const L = new THREE.SpotLight(0xffffff, 3.2, 0, 0.3, 0.6, 0); L.position.set(0, 5, 1.2); L.target.position.set(0, 0.8, 0); shadowed(L); s.add(L, L.target);
      c.eyes = eyeField(s, { n: 54, target: [0, 1.0, 0], y: [0.3, 4.2] }); c.red = new THREE.PointLight(0xff3040, 0, 12, 1.0); c.red.position.set(0, 3, -4); s.add(c.red); },
    update(t, d, camera, c) { const tE = A(c, ['living'], 0.4), tZ = A(c, ['smaller'], d - 0.9);
      const k = t < tZ ? 0.35 * c01((t - tE) / Math.max(0.4, tZ - tE)) : 0.35 + 0.65 * c01((t - tZ) / 0.35); c.eyes.userData.open(k, t); c.red.intensity = t > tZ ? 2.5 : 0;
      R0(c.p); idle(c.p, t); c.p.userData.head.rotation.y = Math.sin(t * 1.4) * 0.5 * c01(t - tE); if (t > tZ) slump(c.p, 0.4 * out3((t - tZ) * 3));
      camLerp(camera, ease(t / d), [0.3, 3.4, 9.5], [0.1, 2.2, 5.6], [0, 2.9, -1], [0, 2.4, -1]); shake(camera, t, tZ, 0.06, 0.35); },
  },
  // 1b „hättest du's längst gemacht.“ – alle Augen zu, warmes Licht, die Figur tanzt frei
  w_alone: {
    setup(s, c) { grad(s, [[0, '#1a0c04'], [0.6, '#5a2a10'], [1, '#c8682a']]); amb(s, 0.5, 0xffd0a0); ground(s, 0x3a2414, 0.45, 60, { metalness: 0.25 });
      dirLight(s, 0xffd09a, 2.6, [-2, 5, 4], [0, 1, 0], true, 4); c.p = hero(); s.add(c.p); c.eyes = eyeField(s, { n: 54, target: [0, 1.0, 0] });
      c.conf = streaks(s, { n: 160, box: [[-3, 3], [-0.5, 5], [-3, 2]], len: 0.08, th: 0.05, vel: [0.4, -2.2, 0], color: YEL, op: 0.8 });
      c.rings = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.02, 8, 80), new THREE.MeshBasicMaterial({ color: YEL, transparent: true, toneMapped: false })); m.rotation.x = Math.PI / 2; m.position.y = 0.02; s.add(m); return m; }); },
    update(t, d, camera, c) { const tL = A(c, ['done'], d * 0.45), tG = A(c, ['already'], d - 0.5);
      c.eyes.userData.open(1 - c01(t / 0.3)); c.conf.tick(t, c01((t - tL) * 3));
      R0(c.p); cheer(c.p, out3((t - 0.15) * 2.5), t); c.p.rotation.y = t > tL ? (t - tL) * 7 : 0; c.p.position.y = t > tG ? Math.abs(Math.sin((t - tG) * 7)) * 0.25 : 0;
      [tL, tG].forEach((t0, i) => { const k = c01((t - t0) / 0.7); const m = c.rings[i]; m.visible = t > t0 && k < 1; m.scale.setScalar(0.3 + 3.5 * out3(k)); m.material.opacity = 1 - k; });
      camLerp(camera, ease(t / d), [0.6, 1.4, 5.0], [0.2, 1.3, 4.2], [0, 1.8, 0], [0, 1.75, 0]); },
  },
  // 1c „Oder?“ – Erstarren, ein riesiges Auge öffnet sich hinter ihr
  w_oder: {
    setup(s, c) { s.background = new THREE.Color(0x040203); amb(s, 0.12); ground(s, 0x0c0a0a, 0.3, 40, { metalness: 0.4 });
      dirLight(s, 0xffffff, 1.4, [1, 4, 5], [0, 1, 0], true, 4); c.p = hero(); s.add(c.p);
      c.eye = eyeField(s, { n: 1, target: [0, 1.4, 4], R: [4.0, 4.0], y: [1.5, 1.5], arc: [0, 0], seed: 1 }); c.eye.children[0].children.forEach((m) => { m.scale.multiplyScalar(4.5); m.position.z *= 4.5; });
      c.red = new THREE.PointLight(0xff3040, 2.5, 8, 1); c.red.position.set(0, 2, -2.5); s.add(c.red); },
    update(t, d, camera, c) { c.eye.userData.open(c01((t - 0.1) / 0.25)); R0(c.p); cheer(c.p, 1 - out3((t - 0.05) * 4), 0); c.p.userData.head.rotation.y = -0.4 * out3((t - 0.2) * 4);
      const k = out3(t / 0.3); CAM(camera, 0.2, 1.3, lerp(5.8, 4.2, k), 0, 2.1, -1); shake(camera, t, 0.1, 0.05, 0.3); },
  },
  // 2a „Ins Gym gehen.“ – vor der Glasfront, drinnen drehen sich die Köpfe zur Tür
  w_gym: {
    setup(s, c) { s.background = new THREE.Color(0x05060a); amb(s, 0.15, 0x8090c0); ground(s, 0x101218, 0.2, 40, { metalness: 0.5 });
      const win = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 2.4), glowM(0xdfe9ff)); win.position.set(0, 1.3, -3.6); s.add(win);
      const wm = S(0x15161c, 0.9); add(s, box(12, 1.6, 0.2, wm), 0, 3.3, -3.5); add(s, box(12, 0.12, 0.25, wm), 0, 0.06, -3.5); for (const x of [-2.8, -0.9, 0.9, 2.8]) add(s, box(0.1, 2.5, 0.22, wm), x, 1.3, -3.5);
      c.sign = txt('GYM', { h: 0.5, color: YEL, glow: 18 }); c.sign.position.set(0, 2.85, -3.35); s.add(c.sign);
      c.in = []; [[-2.0, 1], [-1.2, 0], [1.3, 1], [2.1, 0]].forEach(([x, lift]) => { const p = grey(0x1a1a20); p.position.set(x, 0.15, -3.9); s.add(p); p.userData.lift = lift;
        if (lift) { const b = barbell(); b.scale.setScalar(0.5); b.position.y = 2.0; p.add(b); p.userData.bb = b; } c.in.push(p); });
      const sp = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 3), new THREE.MeshBasicMaterial({ color: 0xbfd2ff, transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); sp.rotation.x = -Math.PI / 2; sp.position.set(0, 0.01, -2); s.add(sp);
      c.p = hero(); c.p.position.set(0.25, 0, -1.0); c.p.rotation.y = Math.PI; s.add(c.p); dirLight(s, 0xcfe0ff, 1.4, [0, 2, -3], [0, 1, 0]); },
    update(t, d, camera, c) { const tG = A(c, ['gym'], 0.2); c.sign.visible = t > tG ? (t - tG > 0.25 || Math.floor(t * 30) % 2 === 0) : false;
      c.in.forEach((p, i) => { R0(p); idle(p, t + i); const u = p.userData; if (u.lift) { const up = 0.5 + 0.5 * Math.sin(t * 4 + i); u.aL.rotation.z = -2.8 + up * 0.4; u.aR.rotation.z = 2.8 - up * 0.4; u.bb.position.y = 1.9 + up * 0.15; }
        const tk = out3((t - tG - 0.35 - i * 0.12) * 4); p.rotation.y = lerp(i % 2 ? 0.9 : -0.9, 0, tk); u.head.rotation.y = 0; });
      R0(c.p); idle(c.p, t); if (t > tG + 0.5) slump(c.p, 0.3 * out3((t - tG - 0.5) * 3));
      camLerp(camera, ease(t / d), [1.0, 1.5, 3.0], [0.6, 1.4, 2.4], [0, 2.45, -3], [0, 2.4, -3]); },
  },
  // 2b „Das Video posten.“ – Daumen kommt an POSTEN, zieht zurück, Entwürfe zählen hoch
  w_post: {
    setup(s, c) { grad(s, [[0, '#04040a'], [1, '#0e1226']]); amb(s, 0.4); c.ph = phone(1.0); c.ph.position.set(0, 0.25, 0); c.ph.rotation.set(-0.08, -0.12, 0); s.add(c.ph);
      c.btn = labelCard('POST', { th: 0.13, h: 0.3, w: 0.74, color: YEL, frame: YEL }); c.btn.position.set(0, -0.58, 0.07); c.ph.add(c.btn);
      c.th = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.45, 8, 14), S(0xe4d8cc, 0.5)); s.add(c.th); const L = new THREE.PointLight(0x9fc0ff, 2, 5, 1.4); L.position.set(0.3, 0, 1.3); s.add(L);
      c.h = hud(s, 'DRAFTS', (v) => String(v), { h: 0.3 }); c.h.position.set(0, -1.25, 0.3); },
    update(t, d, camera, c) { const tV = A(c, ['posting'], 0.15), tP = A(c, ['video'], d * 0.5); c.ph.userData.scroll(0.05 * t);
      const reach = t < tP ? c01((t - tV) / Math.max(0.3, tP - tV)) : 1 - out3((t - tP - 0.2) * 3); c.th.position.set(lerp(0.75, 0.12, ease(reach)), lerp(-1.5, -0.62, ease(reach)), 0.35); c.th.rotation.z = 0.6;
      c.btn.scale.setScalar(1 + 0.06 * Math.sin(t * 8)); P(c.h, t, tP); c.h.userData.set(t > tP ? 11 + Math.min(1, Math.floor((t - tP) * 2.5)) : 11); c.h.userData.color(t > tP + 0.4 ? RED : WHITE);
      camLerp(camera, ease(t / d), [0.2, 0, 4.0], [0.05, -0.1, 3.5], [0, 0.55, 0], [0, 0.5, 0]); },
  },
  // 2c „Vor anderen singen.“ – Karaoke-Bühne, Publikum, das Mikro bleibt stumm
  w_sing: {
    setup(s, c) { karaoke(s, c); c.waves = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.012, 6, 50), new THREE.MeshBasicMaterial({ color: WHITE, transparent: true, toneMapped: false })); m.position.set(0, 1.75, -2.7); s.add(m); return m; }); },
    update(t, d, camera, c) { const tA = A(c, ['front'], 0.3), tS = A(c, ['people'], d - 0.5); P(c.sign, t, tA - 0.15, 7); R0(c.p); idle(c.p, t); c.p.userData.head.rotation.x = 0.35;
      c.aud.forEach((p, i) => { R0(p); idle(p, t + i); p.userData.head.rotation.y = t > tA ? Math.sin(t * 2 + i) * 0.08 : 0; });
      c.waves.forEach((m, i) => { const k = md1((t - tS) * 1.4 - i * 0.33); m.visible = t > tS; m.scale.setScalar(0.4 + k * 0.5); m.material.opacity = (1 - k) * 0.6; });
      camLerp(camera, ease(t / d), [0.6, 2.5, 2.4], [0.3, 2.4, 1.8], [0, 2.0, -3.2], [0, 2.0, -3.2]); },
  },
  // 2d „Neu anfangen.“ – Morgendämmerung an der Straße, Koffer, Schild NEU, ein Schritt – dann stehen bleiben
  w_start: {
    setup(s, c) { grad(s, [[0, '#0d0f24'], [0.55, '#3a2c4a'], [0.8, '#c06a4a'], [1, '#f0b070']]); s.fog = new THREE.Fog(0xc08070, 10, 40); amb(s, 0.4, 0xffc0a0); ground(s, 0x3a3236, 0.9);
      const road = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 80), S(0x26252a, 0.7)); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.005, -30); s.add(road);
      for (let i = 0; i < 20; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 1.0), glowM(0xe8e0c0, 0.8)); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.01, -i * 3); s.add(m); }
      c.sun = sunDisc(s, [0, 2, -40], 3); dirLight(s, 0xffb070, 2.2, [0, 4, -10], [0, 1, 0], true, 4); dirLight(s, 0x8080c0, 0.8, [2, 3, 6]);
      const post = add(s, box(0.08, 2.3, 0.08, S(0x4a4a50, 0.5)), 0.75, 1.15, -1.2); c.sg = labelCard('NEW →', { th: 0.2, h: 0.48, color: YEL, frame: YEL }); c.sg.position.set(0.75, 1.95, -1.15); s.add(c.sg);
      c.p = hero(); c.p.rotation.y = Math.PI; s.add(c.p); c.case = box(0.42, 0.32, 0.14, S(0x8a4a2a, 0.6)); c.case.add(add(new THREE.Group(), box(0.14, 0.05, 0.03, S(0x2a1a12, 0.5)), 0, 0.18, 0)); s.add(c.case); },
    update(t, d, camera, c) { c.sun.userData.tick(t); const tN = A(c, ['starting'], 0.1), tA = A(c, ['over'], d * 0.5); P(c.sg, t, tN, 6);
      const walk = t > tN + 0.15 && t < tA + 0.25; if (walk) walkPose(c.p, t, 1.6, 0.8); else { R0(c.p); idle(c.p, t); if (t > tA) slump(c.p, 0.6 * out3((t - tA - 0.25) * 3)); }
      c.p.position.z = -0.6 * c01((Math.min(t, tA + 0.25) - tN - 0.15) / 0.8); c.case.position.set(c.p.position.x - 0.3, 0.6 + (walk ? Math.abs(Math.sin(t * 10)) * 0.02 : 0), c.p.position.z);
      camLerp(camera, ease(t / d), [-1.1, 1.0, 3.2], [-0.8, 1.1, 2.6], [0.3, 1.7, -2], [0.3, 1.75, -2]); },
  },
  // 3a „Du machst dich kleiner. Leiser. Unsichtbar.“ – schrumpfen, Lautstärke runter, durchsichtig werden
  w_shrink: {
    setup(s, c) { s.background = new THREE.Color(0x101014); amb(s, 0.35); ground(s, 0x2a2a30, 0.85); const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), S(0x24242b, 0.95)); wall.position.set(0, 4, -2.5); wall.receiveShadow = true; s.add(wall);
      dirLight(s, 0xffffff, 2.0, [-2, 6, 4], [0, 0.8, 0], true, 4); c.p = fadeable(hero()); s.add(c.p);
      c.b = bar(1.6, 0.22, 'VOLUME'); c.b.position.set(0.1, 0.3, 0.7); c.b.scale.setScalar(0.65); c.b.rotation.x = -0.25; s.add(c.b); },
    update(t, d, camera, c) { const tK = A(c, ['shrink'], 0.3), tL = A(c, ['quieter'], d * 0.4), tU = A(c, ['invisible'], d * 0.7);
      R0(c.p); idle(c.p, t); slump(c.p, 0.5 * c01((t - tK) * 2)); c.p.scale.setScalar(lerp(1, 0.55, out3((t - tK) * 2.5)));
      P(c.b, t, tL - 0.1); const v = lerp(0.9, 0.08, out3((t - tL) * 1.8)); c.b.userData.set(v, v < 0.3 ? RED : WHITE);
      c.p.userData.fade(lerp(1, 0.12, c01((t - tU) / 0.6)));
      camLerp(camera, ease(t / d), [0.3, 1.6, 4.4], [0.1, 1.2, 3.4], [0, 1.6, 0], [0, 1.25, 0]); },
  },
  // 3b „Nur damit drei Fremde nicht lachen.“ – drei graue Riesen über einer winzigen Figur
  w_three: {
    setup(s, c) { s.background = new THREE.Color(0x09080a); amb(s, 0.15); ground(s, 0x1a181c, 0.6); dirLight(s, 0xffe0d0, 2.6, [0, 6, 4], [0, 1, -1], true, 6); dirLight(s, 0xff8070, 1.2, [-3, 3, -6], [0, 2, -2]);
      c.g = [-2.2, 0, 2.2].map((x, i) => { const p = grey(i === 1 ? DIM : GREY); p.scale.setScalar(2.3); p.position.set(x, 0, -2.6 + Math.abs(x) * 0.25); p.rotation.y = -x * 0.12; s.add(p); return p; });
      c.n = [1, 2, 3].map((v, i) => { const m = txt(String(v), { h: 0.6, color: RED, glow: 14 }); m.position.set(-2.2 + i * 2.2, 1.0, -1.3); s.add(m); return m; });
      c.p = hero(); c.p.scale.setScalar(0.55); c.p.position.set(0, 0, 0.9); c.p.rotation.y = Math.PI; s.add(c.p); },
    update(t, d, camera, c) { const tD = A(c, ['three'], 0.4), tL = A(c, ['laugh'], d - 0.5);
      c.g.forEach((p, i) => { R0(p); idle(p, t + i); p.scale.setScalar(2.3 * Math.max(0.001, out3((t - tD - i * 0.15 + 0.6) * 3))); if (t > tL) { const u = p.userData; u.body.rotation.x = -0.25 + Math.sin(t * 18 + i) * 0.06; u.head.rotation.x = -0.4; } });
      c.n.forEach((m, i) => P(m, t, tD + i * 0.18, 6)); R0(c.p); idle(c.p, t); slump(c.p, 0.5);
      camLerp(camera, ease(t / d), [0.3, 0.35, 4.6], [0.1, 0.3, 4.0], [0, 2.3, -2], [0, 2.5, -2]); shake(camera, t, tL, 0.04, 0.3); },
  },
  // 4a „Du stehst vor der Tür, die Hand am Griff.“ – Flur, warmes Licht durch die Ritzen, Hand geht zum Griff
  w_door: {
    setup(s, c) { doorWorld(s, c); },
    update(t, d, camera, c) { const tH = A(c, ['hand'], d * 0.5), tG = A(c, ['handle'], d - 0.4); R0(c.p); idle(c.p, t); const u = c.p.userData;
      const k = out3(c01((t - tH + 0.1) / Math.max(0.3, tG - tH + 0.2))); u.aR.rotation.x = -1.15 * k; u.aR.rotation.z = 0.15 * k;
      c.back.material.color.setHex(0xffc77a); c.dl.intensity = 1.6 + Math.sin(t * 5) * 0.2; c.handle.material.emissive = new THREE.Color(0xffb050); c.handle.material.emissiveIntensity = t > tG ? 0.9 : 0;
      camLerp(camera, ease(t / d), [0.8, 1.6, 3.4], [0.5, 1.55, 2.4], [0, 1.5, -2], [0, 1.45, -2]); },
  },
  // 4b „Und drehst wieder um.“ – sie dreht sich weg, das Licht hinter der Tür erlischt
  w_turn: {
    setup(s, c) { doorWorld(s, c); },
    update(t, d, camera, c) { const tU = A(c, ['around'], d - 0.4); const k = out3(c01((t - 0.15) / 0.45)); c.p.rotation.y = Math.PI * (1 - k);
      if (t > 0.6) { walkPose(c.p, t, 1.4, 0.7); c.p.userData.head.rotation.x = 0.4; c.p.position.z = -0.85 + (t - 0.6) * 0.7; } else { R0(c.p); idle(c.p, t); }
      const off = c01((t - tU) / 0.5); c.back.material.color.setRGB(lerp(1, 0.12, off), lerp(0.78, 0.08, off), lerp(0.48, 0.05, off)); c.dl.intensity = 1.6 * (1 - off); c.spill.material.opacity = 0.22 * (1 - off);
      camLerp(camera, ease(t / d), [0.3, 1.5, 2.4], [0.25, 1.55, 3.6], [0, 1.45, -2], [0, 1.4, -1]); },
  },
  // 5a „Und jedes Mal, wenn du umdrehst,“ – Reihe Kerzen, eine nach der anderen geht aus
  w_candles: {
    setup(s, c) { s.background = new THREE.Color(0x030304); amb(s, 0.1); ground(s, 0x0c0b0b, 0.3, 40, { metalness: 0.4 }); c.cs = [];
      const r = rnd(4); for (let i = 0; i < 18; i++) { const g = new THREE.Group(); const h = 0.35 + r() * 0.4; g.add(add(new THREE.Group(), new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, h, 16), S(0xece6da, 0.7)), 0, h / 2, 0));
        const fl = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 10), glowM(0xffc060)); fl.position.y = h + 0.07; g.add(fl); const ha = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff9a30, transparent: true, opacity: 0.25, toneMapped: false, depthWrite: false })); ha.position.y = h + 0.07; g.add(ha);
        const sm = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), new THREE.MeshBasicMaterial({ color: 0x9a9aa0, transparent: true, opacity: 0, depthWrite: false })); sm.position.y = h + 0.1; g.add(sm);
        g.position.set((i % 2 ? 0.55 : -0.55) + (r() - 0.5) * 0.2, 0, 0.5 - i * 0.8); s.add(g); c.cs.push({ g, fl, ha, sm, h }); }
      c.L = [0, 1, 2].map((i) => { const L = new THREE.PointLight(0xffa040, 3, 7, 1.2); L.position.set(0, 1.0, -i * 5); s.add(L); return L; }); },
    update(t, d, camera, c) { c.cs.forEach((o, i) => { const tO = 0.15 + i * (d - 0.25) / 18; const on = t < tO; o.fl.visible = o.ha.visible = on; o.fl.scale.y = 1 + Math.sin(t * 17 + i) * 0.15;
        const ks = c01((t - tO) / 1.2); o.sm.material.opacity = on ? 0 : 0.5 * (1 - ks); o.sm.position.y = o.h + 0.1 + ks * 0.8; o.sm.scale.setScalar(1 + ks * 3); });
      c.L.forEach((L, i) => { L.intensity = 3 * (1 - c01((t - 0.15) / (d - 0.2) - i * 0.3)); });
      camLerp(camera, ease(t / d), [0.9, 1.0, 2.4], [0.6, 0.9, 1.2], [0, 1.0, -5], [0, 0.95, -6]); },
  },
  // 5b „stirbt ein kleines Stück von dem, was du hättest sein können.“ – die goldene Version zerfällt zu Splittern
  w_dissolve: {
    setup(s, c) { grad(s, [[0, '#020203'], [1, '#0a0806']]); amb(s, 0.12); ground(s, 0x0d0b09, 0.3, 40, { metalness: 0.4 });
      c.g = fadeable(gold()); c.g.scale.setScalar(1.15); s.add(c.g); c.gl = new THREE.PointLight(0xffc060, 3, 6, 1.2); c.gl.position.set(0, 1.5, 1.2); s.add(c.gl);
      const n = 260; c.n = n; c.fr = new THREE.InstancedMesh(new THREE.BoxGeometry(0.045, 0.045, 0.045), glowM(0xffc94a), n); c.fr.frustumCulled = false; s.add(c.fr); const r = rnd(6);
      c.fd = []; for (let i = 0; i < n; i++) { const y = r() * 2.0; c.fd.push({ p: [(r() - 0.5) * 0.5, y, (r() - 0.5) * 0.3], v: [0.6 + r() * 1.4, 0.3 + r() * 1.2, (r() - 0.5) * 1.2], t0: (2.0 - y) / 2.0 * 0.8 + r() * 0.2, s: r() }); }
      c.M = new THREE.Matrix4(); c.lb = labelCard('YOU', { th: 0.2, h: 0.5, color: YEL, frame: YEL }); c.lb.position.set(0, 0.35, 0.8); s.add(c.lb); },
    update(t, d, camera, c) { const tS = A(c, ['dies'], 0.05), tK = A(c, ['been'], d - 0.6); const span = Math.max(0.8, tK + 0.4 - tS); R0(c.g); idle(c.g, t);
      const k = c01((t - tS) / span); c.g.userData.fade(1 - k * 0.97); c.gl.intensity = 3 * (1 - k); P(c.lb, t, tS + 0.4); c.lb.visible = t < tK + 0.2;
      const Pp = new THREE.Vector3(), Q = new THREE.Quaternion(), Sc = new THREE.Vector3(1, 1, 1), E = new THREE.Euler();
      c.fd.forEach((f, i) => { const tl = (t - tS) - f.t0 * span; const vis = tl > 0 && tl < 2.2; Sc.setScalar(vis ? 1 - tl / 2.2 : 0.0001);
        Pp.set(f.p[0] + f.v[0] * Math.max(0, tl), f.p[1] + f.v[1] * Math.max(0, tl) * 0.6 + 0.3 * Math.max(0, tl) ** 2, f.p[2] + f.v[2] * Math.max(0, tl)); E.set(tl * 5 + f.s * 9, tl * 3, 0); Q.setFromEuler(E); c.M.compose(Pp, Q, Sc); c.fr.setMatrixAt(i, c.M); });
      c.fr.instanceMatrix.needsUpdate = true;
      camLerp(camera, ease(t / d), [0.2, 1.2, 4.4], [0.6, 1.3, 3.6], [0, 1.4, 0], [0.4, 1.5, 0]); },
  },
  // 6a „Aber hör mir jetzt zu.“ – eine dunkle Glasscheibe zerspringt, dahinter steht sie aufrecht im warmen Licht
  w_wake: {
    setup(s, c) { grad(s, [[0, '#120a04'], [0.7, '#3a210d'], [1, '#6a3a14']]); amb(s, 0.4, 0xffd2a0); ground(s, 0x2a2016, 0.55);
      dirLight(s, 0xffe2b8, 2.4, [0.5, 6, 3], [0, 1, 0], true, 4); dirLight(s, 0xffb060, 2.0, [0, 3, -5], [0, 1, 0]); c.p = hero(); s.add(c.p);
      c.sh = []; const r = rnd(13); const sm = new THREE.MeshBasicMaterial({ color: 0x16181e, side: THREE.DoubleSide }); const em = new THREE.MeshBasicMaterial({ color: 0xffe0b0, toneMapped: false, side: THREE.DoubleSide });
      for (let ix = 0; ix < 7; ix++) for (let iy = 0; iy < 10; iy++) for (const fl of [0, 1]) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.21, 3), r() < 0.12 ? em : sm); const p0 = [-1.5 + ix * 0.5 + (fl ? 0.12 : -0.12), 0.0 + iy * 0.45, 2.4];
        m.rotation.z = fl ? Math.PI : 0; m.userData = { p0, v: [(p0[0]) * (1.5 + r() * 2), (p0[1] - 1.8) * (0.8 + r()), 3 + r() * 5], rs: [r() * 12 - 6, r() * 12 - 6] }; m.position.set(...p0); s.add(m); c.sh.push(m); }
      c.rings = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.02, 8, 80), new THREE.MeshBasicMaterial({ color: 0xffd28a, transparent: true, toneMapped: false })); m.rotation.x = Math.PI / 2; m.position.y = 0.02; s.add(m); return m; });
      c.fl = flashPlane(s); },
    update(t, d, camera, c) { const tZ = A(c, ['me'], d - 0.4); const tb = 0.08; R0(c.p); idle(c.p, t); c.p.userData.head.rotation.x = -0.1;
      c.sh.forEach((m) => { const u = m.userData; const k = Math.max(0, t - tb); m.position.set(u.p0[0] + u.v[0] * k, u.p0[1] + u.v[1] * k - 2 * k * k, u.p0[2] + u.v[2] * k); m.rotation.x = u.rs[0] * k; m.rotation.y = u.rs[1] * k; m.visible = k < 1.2; });
      [tb, tZ].forEach((t0, i) => { const k = c01((t - t0) / 0.7); const m = c.rings[i]; m.visible = t > t0 && k < 1; m.scale.setScalar(0.3 + 4.5 * out3(k)); m.material.opacity = 1 - k; });
      CAM(camera, 0.1, 1.5, 4.8 - 1.0 * ease(t / d), 0, 1.75, 0); c.fl.userData.set(camera, 0.85 * c01(1 - (t - tb) / 0.3) * (t > tb ? 1 : 0)); shake(camera, t, tb, 0.06, 0.3); },
  },
  // 6b „Die Leute, vor denen du Angst hast?“ – eine Menge dreht sich um und starrt dich an
  w_crowd: {
    setup(s, c) { s.background = new THREE.Color(0x07070a); s.fog = new THREE.Fog(0x07070a, 5, 16); amb(s, 0.2); ground(s, 0x141418, 0.6); dirLight(s, 0xdfe0ff, 1.6, [2, 6, 6], [0, 0, -4], true, 8);
      crowd(s, c, { n: 40, zr: [-1.2, -11] }); c.red = new THREE.PointLight(0xff2a3a, 0, 14, 1); c.red.position.set(0, 3, -3); s.add(c.red); },
    update(t, d, camera, c) { const tL = A(c, ['people'], 0.2), tA = A(c, ['scared'], d - 0.7);
      c.crowd.forEach((p) => { R0(p); idle(p, t + p.userData.d * 5); const k = out3((t - tL - p.userData.d * 0.7) * 3); const face = Math.atan2(camera.position.x - p.position.x, camera.position.z - p.position.z); p.rotation.y = lerp(Math.PI + (p.userData.d - 0.5) * 0.6, face, k); });
      c.red.intensity = t > tA ? 3.5 * out3((t - tA) * 3) : 0;
      camLerp(camera, ease(t / d), [0, 1.6, 3.4], [0, 1.5, 2.3], [0, 1.4, -4], [0, 1.4, -4]); shake(camera, t, tA, 0.05, 0.4); if (t > tA) camera.translateZ(-0.6 * out3((t - tA) * 2)); },
  },
  // 6c „Die denken gerade an sich. Nicht an dich.“ – jeder schaut aufs eigene Handy, Gedankenblasen über sich selbst; du stehst mittendrin, keiner schaut
  w_self: {
    setup(s, c) { s.background = new THREE.Color(0x0a0b10); s.fog = new THREE.Fog(0x0a0b10, 7, 20); amb(s, 0.35); ground(s, 0x16171c, 0.6); dirLight(s, 0xe8eaff, 1.8, [2, 7, 5], [0, 0, -4], true, 8);
      crowd(s, c, { n: 40, zr: [-0.5, -9], seed: 9 }); c.scr = c.crowd.map((p) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.18), glowM(0xa9c4ff)); m.position.set(0, 1.2, 0.3); m.rotation.x = -0.8; p.add(m); p.userData.ph = m; return m; });
      c.p = hero(); c.p.position.set(0, 0, -3.0); s.add(c.p); c.me = ring(0.45, YEL, 0.02); c.me.rotation.x = Math.PI / 2; c.me.position.set(0, 0.03, -3.0); s.add(c.me);
      const txts = ['MY HAIR', 'MY VOICE', 'AM I WEIRD?', 'MY STOMACH']; const r = rnd(2);
      c.bb = txts.map((tx, i) => { const p = c.crowd[(i * 7 + 3) % c.crowd.length]; const b = labelCard(tx, { th: 0.15, h: 0.38 }); b.position.set(lerp(-0.75, 0.75, i / 3), 1.8 + (i % 2) * 0.38, -4.2 - (i % 2) * 0.6); s.add(b); return b; }); },
    update(t, d, camera, c) { const tD = A(c, ['thinking'], 0.25), tN = A(c, ['not'], d * 0.55);
      c.crowd.forEach((p, i) => { R0(p); idle(p, t + i); p.rotation.y = Math.atan2(-p.position.x, -3 - p.position.z) * 0 + p.userData.d * 6; p.userData.head.rotation.x = 0.55; const u = p.userData; u.aL.rotation.x = u.aR.rotation.x = -1.0; u.aL.rotation.z = 0.35; u.aR.rotation.z = -0.35; });
      c.bb.forEach((b, i) => { P(b, t, tD + 0.15 + i * 0.22, 6); b.lookAt(camera.position); }); R0(c.p); idle(c.p, t); P(c.me, t, tN, 5); c.me.scale.multiplyScalar(1 + 0.08 * Math.sin(t * 6));
      if (t < tN) camLerp(camera, ease(t / tN), [0.4, 3.0, 3.6], [0.2, 3.1, 3.0], [0, 1.9, -3.5], [0, 1.9, -3.5]); else camLerp(camera, out3((t - tN) / (d - tN)), [0.2, 3.1, 3.0], [0.1, 2.4, 0.3], [0, 1.9, -3.5], [0, 1.5, -3]); },
  },
  // 7a „Und die drei, die lachen?“ – die drei Riesen lachen, HA HA
  w_laugh: {
    setup(s, c) { s.background = new THREE.Color(0x0c0607); amb(s, 0.15); ground(s, 0x1c1214, 0.6); dirLight(s, 0xffd0c0, 2.4, [0, 6, 4], [0, 1, -1], true, 6); c.red = new THREE.PointLight(0xff3040, 2.2, 12, 1); c.red.position.set(0, 1.5, 1); s.add(c.red);
      c.g = [-2.0, 0, 2.0].map((x, i) => { const p = grey(i === 1 ? DIM : GREY); p.scale.setScalar(2.1); p.position.set(x, 0, -2.4 + Math.abs(x) * 0.25); p.rotation.y = -x * 0.15; s.add(p); return p; });
      c.ha = []; const r = rnd(3); for (let i = 0; i < 9; i++) { const m = txt('HA', { h: 0.32 + r() * 0.2, color: RED, glow: 10 }); m.position.set((r() - 0.5) * 3.6, 0.5 + r() * 1.2, -0.6 + r() * 0.6); m.rotation.z = (r() - 0.5) * 0.6; s.add(m); c.ha.push(m); } },
    update(t, d, camera, c) { const tD = A(c, ['three'], 0.3), tL = A(c, ['laugh'], d - 0.5);
      c.g.forEach((p, i) => { R0(p); idle(p, t + i); const u = p.userData; const k = t > tL - 0.3 ? 1 : 0.4; u.body.rotation.x = -0.25 * k + Math.sin(t * 18 + i) * 0.06 * k; u.head.rotation.x = -0.4 * k; u.aL.rotation.x = u.aR.rotation.x = -0.5 * k; });
      c.ha.forEach((m, i) => P(m, t, tD + 0.1 + i * 0.12, 7));
      camLerp(camera, ease(t / d), [-0.6, 0.4, 4.0], [0.4, 0.4, 3.6], [0, 2.4, -2], [0, 2.4, -2]); },
  },
  // 7b „Die sitzen selbst nur am Rand.“ – Kran zurück: die drei sitzen klein auf der Bank am Spielfeldrand, du läufst übers Feld
  w_bench: {
    setup(s, c) { s.background = new THREE.Color(0x05070c); amb(s, 0.35, 0xa0b0d0); const f = new THREE.Mesh(new THREE.PlaneGeometry(30, 22), S(0x2f6a3a, 0.85)); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; s.add(f);
      const out = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), S(0x15171c, 0.9)); out.rotation.x = -Math.PI / 2; out.position.y = -0.01; s.add(out);
      const lm = glowM(0xe8f0e8, 0.85); for (const [w, h, x, z] of [[0.08, 22, 0, -6], [30, 0.08, 0, 5], [30, 0.08, 0, -17]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), lm); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.01, z); s.add(m); }
      const cc = new THREE.Mesh(new THREE.RingGeometry(2.4, 2.5, 64), lm); cc.rotation.x = -Math.PI / 2; cc.position.set(0, 0.012, -6); s.add(cc);
      for (const [x, z] of [[-14, 7], [14, 7], [-14, -19], [14, -19]]) { add(s, box(0.3, 12, 0.3, S(0x30323a, 0.6)), x, 6, z); const hd = new THREE.Mesh(new THREE.BoxGeometry(2, 1, 0.3), glowM(0xffffff)); hd.position.set(x, 12, z); hd.lookAt(0, 0, -6); s.add(hd); }
      dirLight(s, 0xeef4ff, 2.2, [-8, 14, 8], [0, 0, -4], true, 14); dirLight(s, 0xeef4ff, 1.0, [8, 12, -10], [0, 0, -4]);
      add(s, box(2.4, 0.08, 0.5, S(0x6a5040, 0.7)), -4.5, 0.45, 5.6); add(s, box(2.4, 0.5, 0.08, S(0x6a5040, 0.7)), -4.5, 0.75, 5.85);
      c.g = [-5.2, -4.5, -3.8].map((x) => { const p = grey(GREY); p.position.set(x, 0.0, 5.55); s.add(p); return p; });
      c.lb = labelCard('SIDELINES', { th: 0.22, h: 0.55 }); c.lb.position.set(-4.5, 1.9, 6.0); s.add(c.lb);
      c.p = hero(); s.add(c.p); c.tr = streaks(s, { n: 40, box: [[-3, 3], [0.3, 1.6], [-0.3, 0.3]], len: 0.6, th: 0.012, vel: [-8, 0, 0], color: YEL, op: 0.5 }); },
    update(t, d, camera, c) { const tS = A(c, ['sitting'], 0.2), tR = A(c, ['sidelines'], d - 0.5);
      c.g.forEach((p, i) => { const k = out3((t - tS + 0.2 - i * 0.1) * 3); R0(p); p.position.y = lerp(0, 0.05, k); if (k > 0) { const u = p.userData; u.lL.rotation.x = u.lR.rotation.x = -1.2 * k; u.body.rotation.x = -0.1; u.head.rotation.x = 0.3; u.tilt.position.y = -0.45 * k; } });
      P(c.lb, t, tR, 6); c.lb.lookAt(camera.position); run(c.p, t, 2.6, 1.3); c.p.rotation.y = Math.PI / 2; c.p.position.set(-1.5 + t * 2.2, 0, -4); c.tr.im.position.set(c.p.position.x - 2.6, 0, -4); c.tr.tick(t);
      const k = out3(t / (d * 0.9)); CAM(camera, lerp(-4.2, -2.5, k), lerp(1.2, 9.5, k), lerp(8.8, 14.5, k), lerp(-4.5, -2.0, k), lerp(0.9, -0.5, k), lerp(5.6, -2, k)); },
  },
  // 8a „In einem Jahr weiß keiner mehr, dass du gestolpert bist.“ – Strand: Wellen wischen die Spuren und den Sturz weg, Tage zählen
  w_year: {
    setup(s, c) { grad(s, [[0, '#1a1438'], [0.5, '#6a4a7a'], [0.75, '#e08a6a'], [1, '#f6c48a']]); amb(s, 0.55, 0xffd0c0); c.sun = sunDisc(s, [1.5, 1.6, -40], 2.6);
      const sand = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), S(0xc9a27a, 0.95)); sand.rotation.x = -Math.PI / 2; sand.receiveShadow = true; s.add(sand);
      c.sea = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), S(0x3a5a8a, 0.15, { metalness: 0.4, transparent: true, opacity: 0.88 })); c.sea.rotation.x = -Math.PI / 2; s.add(c.sea);
      c.foam = new THREE.Mesh(new THREE.PlaneGeometry(60, 0.25), glowM(0xf4f0e8, 0.85)); c.foam.rotation.x = -Math.PI / 2; s.add(c.foam);
      dirLight(s, 0xffc8a0, 2.0, [3, 4, -8], [0, 0, 0], true, 6); dirLight(s, 0xa0a0e0, 0.6, [-2, 4, 6]);
      c.fp = []; const fm = new THREE.MeshBasicMaterial({ color: 0x7a5a3a, transparent: true }); for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.09, 16), fm.clone()); m.scale.set(0.7, 1.4, 1); m.rotation.x = -Math.PI / 2; m.position.set(-1.6 + i * 0.25, 0.01, 0.4 + (i % 2) * 0.18 - i * 0.12); s.add(m); c.fp.push(m); }
      c.blot = new THREE.Mesh(new THREE.CircleGeometry(0.5, 24), fm.clone()); c.blot.scale.set(1.8, 0.8, 1); c.blot.rotation.x = -Math.PI / 2; c.blot.position.set(1.95, 0.012, -1.3); s.add(c.blot); c.fp.push(c.blot);
      c.lb = labelCard('TRIPPED', { th: 0.14, h: 0.42 }); c.lb.position.set(0.95, 0.75, -0.9); s.add(c.lb);
      c.tg = new THREE.Group(); s.add(c.tg); c.ct = counter(c.tg, (v) => `DAY ${v}`, { h: 0.26, color: YEL, glow: 12 }); c.tg.position.set(0, 0.35, 1.6); },
    update(t, d, camera, c) { c.sun.userData.tick(t); const tJ = A(c, ['year'], 0.3), tG = A(c, ['tripped'], d - 0.8); P(c.lb, t, Math.min(0.5, tJ), 6);
      const wave = 0.5 + 0.5 * Math.sin((t - tJ) * 3.0 - Math.PI / 2); const reach = t > tJ ? lerp(-3.5, 1.2 + 0.4 * c01((t - tG)), wave) : -3.5; c.sea.position.set(0, 0.02, reach - 15); c.foam.position.set(0, 0.025, reach);
      c.fp.forEach((m) => { if (reach > m.position.z - 0.1) m.userData.gone = (m.userData.gone || 0) + 0.06; m.material.opacity = c01(0.85 - (m.userData.gone || 0)); });
      c.lb.visible = c.blot.material.opacity > 0.15; c.lb.position.y = 0.75 + Math.sin(t * 2) * 0.02;
      P(c.tg, t, tJ, 6); c.ct.set(Math.round(365 * c01((t - tJ) / Math.max(0.6, d - tJ - 0.2)))); c.tg.lookAt(camera.position);
      camLerp(camera, ease(t / d), [0.3, 2.6, 4.6], [0.1, 2.3, 4.0], [0.2, 0.2, -1.6], [0.2, 0.2, -1.6]); },
  },
  // 8b „Aber du weißt, ob du's versucht hast.“ – allein in der Nacht, ein goldener Haken brennt sich ein: VERSUCHT
  w_tried: {
    setup(s, c) { grad(s, [[0, '#020208'], [1, '#0c0a1c']]); stars(s, 700); amb(s, 0.2); ground(s, 0x0e0e16, 0.5, 60, { metalness: 0.3 });
      c.p = hero(); c.p.position.set(-0.55, 0, 0.3); c.p.rotation.y = 0.5; s.add(c.p); dirLight(s, 0x8a90ff, 0.9, [2, 4, 5], [0, 1, 0], true, 4);
      c.lb = labelCard('TRIED', { th: 0.2, h: 0.55, color: YEL, frame: YEL }); c.lb.position.set(0.45, 1.05, -0.4); s.add(c.lb); c.ck = check(0.7, YEL, 0.045); c.ck.position.set(1.05, 1.05, -0.35); s.add(c.ck);
      c.gl = new THREE.PointLight(0xffc060, 0, 5, 1.2); c.gl.position.set(0.5, 1.1, 0.4); s.add(c.gl);
      c.up = streaks(s, { n: 90, box: [[-1, 2], [0, 3], [-1, 0.5]], len: 0.18, th: 0.012, vel: [0, 1.0, 0], color: 0xffd27a, op: 0.6 }); },
    update(t, d, camera, c) { const tW = A(c, ['know'], 0.3), tV = A(c, ['tried'], d - 0.7); R0(c.p); idle(c.p, t); c.p.userData.head.rotation.x = -0.1;
      P(c.lb, t, tV - 0.05, 6); P(c.ck, t, tV + 0.25, 7); c.gl.intensity = t > tV ? 3 * out3((t - tV) * 3) : 0; c.up.tick(t, c01((t - tV) * 2));
      if (t > tW) c.p.rotation.y = lerp(0.5, -0.2, out3((t - tW) * 2));
      camLerp(camera, ease(t / d), [0.1, 1.4, 4.6], [0.2, 1.4, 3.9], [0.15, 1.85, 0], [0.2, 1.8, 0]); },
  },
  // 9a „Also: Geh rein.“ – die Tür fliegt auf, Licht flutet den Flur, sie geht hinein
  w_enter: {
    setup(s, c) { doorWorld(s, c); c.fl = flashPlane(s, 0xffe6b0); },
    update(t, d, camera, c) { const tR = A(c, ['in'], d * 0.5); const k = out3(c01((t - tR + 0.15) / 0.35)); c.door.rotation.y = -1.7 * k; c.dl.intensity = 1.6 + 3 * k; c.spill.material.opacity = 0.22 + 0.5 * k; c.spill.scale.y = 1 + k;
      if (t > tR + 0.1) { walkPose(c.p, t, 1.8, 1.1); c.p.position.z = -0.85 - (t - tR - 0.1) * 1.2; } else { R0(c.p); idle(c.p, t); const u = c.p.userData; u.aR.rotation.x = -1.15; }
      camLerp(camera, ease(t / d), [0.5, 1.55, 3.2], [0.3, 1.5, 2.4], [0, 1.45, -2], [0, 1.4, -3]); c.fl.userData.set(camera, 0.35 * c01((t - tR) / 0.2) * c01(1 - (t - tR - 0.2) / 0.5)); },
  },
  // 9b „Drück auf Posten.“ – riesiger Knopf, die Hand haut drauf, Herzen schießen hoch
  w_press: {
    setup(s, c) { grad(s, [[0, '#06070e'], [1, '#141a34']]); amb(s, 0.45); ground(s, 0x10121a, 0.4, 40, { metalness: 0.3 }); dirLight(s, 0xffffff, 2.0, [-2, 6, 4], [0, 0, 0], true, 4);
      add(s, new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.2, 0.3, 48), S(0x1c1d24, 0.5)), 0, 0.15, 0); c.cap = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.25, 48), S(YEL, 0.35, { emissive: 0xffb020, emissiveIntensity: 0.35 })); c.cap.position.y = 0.42; s.add(c.cap);
      c.lbl = txt('POST', { h: 0.3, color: 0x101010, glow: 0 }); c.lbl.rotation.x = -Math.PI / 2; c.lbl.position.set(0, 0.551, 0.05); s.add(c.lbl);
      c.hand = new THREE.Group(); c.hand.add(box(0.5, 0.35, 0.42, S(0xe4d8cc, 0.55))); c.hand.add(add(new THREE.Group(), box(0.32, 1.2, 0.3, S(0x3f6f8e, 0.7)), 0, 0.75, 0)); s.add(c.hand);
      c.hearts = []; for (let i = 0; i < 16; i++) { const m = txt('♥', { h: 0.3, color: i % 3 ? 0xff5d73 : YEL, glow: 8 }); s.add(m); c.hearts.push(m); }
      c.rings = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.02, 8, 80), new THREE.MeshBasicMaterial({ color: YEL, transparent: true, toneMapped: false })); m.rotation.x = Math.PI / 2; m.position.y = 0.32; s.add(m); return m; }); },
    update(t, d, camera, c) { const tP = A(c, ['post'], d * 0.6); const tHit = Math.max(0.25, tP); const down = t < tHit ? out3(c01(t / tHit)) : 1 - 0.6 * out3((t - tHit - 0.15) * 2);
      c.hand.position.set(0.15, lerp(3.2, 0.72, down), 0.1); c.cap.position.y = t > tHit && t < tHit + 0.2 ? 0.36 : 0.42; c.lbl.position.y = c.cap.position.y + 0.131;
      c.rings.forEach((m, i) => { const k = c01((t - tHit - i * 0.12) / 0.7); m.visible = t > tHit && k < 1; m.scale.setScalar(0.9 + 2.8 * out3(k)); m.material.opacity = 1 - k; });
      c.hearts.forEach((m, i) => { const k = t - tHit - i * 0.03; m.visible = k > 0; const a = i / 16 * Math.PI * 2; m.position.set(Math.cos(a) * (0.6 + k * 1.2), 0.6 + k * 2.2 - k * k * 0.6, Math.sin(a) * (0.6 + k * 0.8)); m.lookAt(camera.position); });
      camLerp(camera, ease(t / d), [0.2, 2.3, 3.4], [0.1, 2.0, 2.8], [0, 0.9, 0], [0, 0.95, 0]); shake(camera, t, tHit, 0.06, 0.3); },
  },
  // 9c „Sing die erste Zeile.“ – Karaoke: jetzt singt sie, Schallwellen, Noten, das Publikum wippt
  w_mic: {
    setup(s, c) { karaoke(s, c); c.waves = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.02, 6, 60), new THREE.MeshBasicMaterial({ color: PINK, transparent: true, toneMapped: false })); m.position.set(0, 1.75, -2.7); s.add(m); return m; });
      c.notes = []; for (let i = 0; i < 10; i++) { const m = txt(i % 2 ? '♪' : '♫', { h: 0.28, color: i % 3 ? YEL : PINK, glow: 10 }); s.add(m); c.notes.push(m); } },
    update(t, d, camera, c) { const tS = A(c, ['sing'], 0.05), tZ = A(c, ['line'], d - 0.5); P(c.sign, t, 0, 9); R0(c.p); idle(c.p, t); const u = c.p.userData; u.head.rotation.x = -0.25; u.aR.rotation.x = -1.4; u.aL.rotation.z = -0.9 - 0.2 * Math.sin(t * 5);
      c.waves.forEach((m, i) => { const k = md1((t - tS) * 1.5 - i * 0.25); m.visible = t > tS; m.scale.setScalar(0.4 + k * 2.4); m.material.opacity = (1 - k) * 0.8; });
      c.notes.forEach((m, i) => { const k = md1((t - tS) * 0.6 + i * 0.1); m.visible = t > tS + i * 0.08; m.position.set(Math.sin(i * 2.3) * (0.4 + k * 2), 1.7 + k * 1.6, -2.6 + k * 1.2); m.lookAt(camera.position); });
      c.aud.forEach((p, i) => { R0(p); idle(p, t); if (t > tZ - 0.4) { p.userData.body.position.y = Math.abs(Math.sin(t * 7 + i)) * 0.08; p.userData.aR.rotation.z = 2.6; } });
      camLerp(camera, ease(t / d), [-0.7, 2.4, 2.0], [-0.3, 2.3, 1.4], [0, 2.05, -3.2], [0, 2.05, -3.2]); },
  },
  // 9d „Peinlich ist nur der Anfang.“ – sie läuft einen Zeitstrahl entlang, der PEINLICH-Balken fällt auf fast null
  w_cringe: {
    setup(s, c) { grad(s, [[0, '#050608'], [1, '#13151c']]); amb(s, 0.35); ground(s, 0x15161c, 0.7); dirLight(s, 0xffffff, 1.8, [-2, 6, 5], [0, 0, 0], true, 10);
      const ln = new THREE.Mesh(new THREE.BoxGeometry(40, 0.02, 0.06), glowM(YEL, 0.85)); ln.position.set(14, 0.01, 0.5); s.add(ln);
      c.mk = [['DAY 1', 0.6], ['DAY 7', 3.4], ['DAY 30', 6.4]].map(([tx, x]) => { const m = labelCard(tx, { th: 0.13, h: 0.4 }); m.position.set(x, 0.8, 0.9); s.add(m); m.userData.x = x; return m; });
      c.p = hero(); c.p.rotation.y = Math.PI / 2; s.add(c.p); c.b = bar(1.6, 0.24, 'AWKWARD'); s.add(c.b); },
    update(t, d, camera, c) { const tA = A(c, ['start'], d - 0.6); const x = -0.5 + t * 2.6; walkPose(c.p, t, 1.9, 1.1); c.p.position.set(x, 0, 0);
      c.mk.forEach((m) => P(m, t, (m.userData.x - 0.4 + 0.5) / 2.6, 6)); const v = lerp(1, 0.06, c01((x - 0.6) / 5.0)); c.b.userData.set(v, v > 0.5 ? RED : WHITE);
      CAM(camera, x + 0.3, 1.6, 4.8, x + 0.3, 1.9, 0); c.b.position.set(x + 0.3, 0.5, 1.2); c.b.scale.setScalar(0.75); c.b.lookAt(camera.position); },
  },
  // 10a „Mutig sein heißt nicht, keine Angst zu haben.“ – gegen den Sturm laufen, rote ANGST im Hintergrund
  w_storm: {
    setup(s, c) { stormWorld(s, c); },
    update(t, d, camera, c) { const tA = A(c, ['scared'], d - 0.8); c.wind.tick(t); walkPose(c.p, t, 1.1, 0.7); const u = c.p.userData; u.body.rotation.x = 0.22; u.head.rotation.x = 0.2; c.p.position.set(-0.5 + t * 0.35, 0, 0);
      P(c.ang, t, 0.1, 4); c.ang.position.x = 0.9 + Math.sin(t * 31) * 0.04 * (t > tA ? 2 : 1); const f = flick(t - tA); c.bolt.intensity = 6 * f;
      camLerp(camera, ease(t / d), [2.6, 1.2, 4.4], [2.3, 1.25, 4.0], [0.6, 1.75, -2], [0.8, 1.75, -2]); c.fl.userData.set(camera, t - tA < 0.32 ? 0.3 * f : 0); shake(camera, t, tA, 0.05, 0.4); },
  },
  // 10b „Es heißt, trotzdem zu gehen.“ – der Sturm bricht auf, warmes Licht, TROTZDEM
  w_through: {
    setup(s, c) { stormWorld(s, c); c.ang.visible = true; c.tz = labelCard('ANYWAY', { th: 0.22, h: 0.58, color: YEL, frame: YEL }); c.tz.position.set(0.3, 0.35, -0.6); s.add(c.tz); },
    update(t, d, camera, c) { const tT = A(c, ['go'], d * 0.4), tG = A(c, ['anyway'], d - 0.5); const k = c01((t - tT + 0.1) / 0.8); c.wind.tick(t, 1 - k);
      c.bg.setRGB(lerp(0.043, 0.55, k), lerp(0.05, 0.32, k), lerp(0.08, 0.16, k)); c._fog.color.copy(c.bg); c.sunL.intensity = 3 * k; c.key.intensity = 1.6 * (1 - k * 0.5);
      if (t < tG) { walkPose(c.p, t, lerp(1.1, 1.8, k), lerp(0.7, 1.2, k)); c.p.userData.body.rotation.x = lerp(0.22, 0.05, k); } else run(c.p, t, 2.6, 1.4); c.p.position.set(-0.3 + t * lerp(0.35, 1.2, k), 0, 0);
      c.ang.scale.setScalar(lerp(1, 0.35, k)); c.ang.position.set(lerp(0.9, -3.5, k), lerp(1.6, 0.8, k), -6); c.ang.visible = t < tT; P(c.tz, t, tT, 6); c.tz.position.set(1.7, 2.05, -0.8);
      camLerp(camera, ease(t / d), [2.4, 1.3, 4.2], [2.8, 1.4, 4.6], [0.8, 1.75, -2], [1.6, 1.7, -2]); },
  },
  // 11 „Lass sie gucken.“ – Dach über der Stadt, alle Augen sind wieder da; sie reißt die Arme hoch, die Augen werden zu goldenen Funken
  w_finale: {
    setup(s, c) { grad(s, [[0, '#010104'], [1, '#0a0c1e']]); stars(s, 600); amb(s, 0.25); const city = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshBasicMaterial({ map: cityTex(5), toneMapped: false, color: 0x8088a8 })); city.position.set(0, 2, -24); s.add(city);
      add(s, box(6, 0.5, 5, S(0x1c1d24, 0.8)), 0, -0.25, 0); c.p = hero(); s.add(c.p); dirLight(s, 0xc0c8ff, 1.4, [2, 5, 5], [0, 1, 0], true, 4);
      c.eyes = eyeField(s, { n: 60, target: [0, 1.2, 0], R: [5, 9], y: [1.0, 7] }); c.gl = new THREE.PointLight(0xffc060, 0, 10, 1); c.gl.position.set(0, 2, 1); s.add(c.gl);
      c.burst = streaks(s, { n: 260, box: [[-7, 7], [-1, 9], [-8, 2]], len: 0.5, th: 0.02, vel: [0, 5, 0], color: 0xffd27a, op: 0.75 }); c.fl = flashPlane(s, 0xffe0a0);
      c.rings = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.025, 8, 80), new THREE.MeshBasicMaterial({ color: 0xffd28a, transparent: true, toneMapped: false })); m.rotation.x = Math.PI / 2; m.position.y = 0.02; s.add(m); return m; }); },
    update(t, d, camera, c) { const tL = A(c, ['let'], 0.05), tG = A(c, ['watch'], d * 0.5); c.eyes.userData.open(c01((t - tL) / 0.35), t);
      const gk = c01((t - tG) / 0.25); c.eyes.userData.gold(gk); c.eyes.userData.list.forEach((e, i) => { if (t > tG) { const k = t - tG; e.position.multiplyScalar(1 + 0.012); e.scale.setScalar(Math.max(0.001, 1 - k * 0.8)); } });
      R0(c.p); idle(c.p, t); cheer(c.p, out3((t - tG + 0.1) * 4), t); c.gl.intensity = 6 * gk; c.burst.tick(t, gk);
      c.rings.forEach((m, i) => { const k = c01((t - tG - i * 0.18) / 0.8); m.visible = t > tG && k < 1; m.scale.setScalar(0.3 + 6 * out3(k)); m.material.opacity = 1 - k; });
      const a = lerp(-0.25, 0.35, ease(t / d)); CAM(camera, Math.sin(a) * 4.2, lerp(0.7, 1.4, ease(t / d)), Math.cos(a) * 4.2, 0, 2.1, 0); c.fl.userData.set(camera, 0.7 * c01(1 - Math.abs(t - tG - 0.05) / 0.25)); shake(camera, t, tG, 0.07, 0.4); },
  },
  // 12a „Speicher dir das für den Moment vor der Tür.“ – Lesezeichen füllt sich, dahinter die Tür mit Licht
  w_save: {
    setup(s, c) { grad(s, [[0, '#06070e'], [1, '#141830']]); amb(s, 0.5); c.back = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.6), glowM(0xffc77a, 0.9)); c.back.position.set(0, 0.6, -3); s.add(c.back);
      const fr = S(0x0b0b10, 0.6); add(s, box(0.14, 2.8, 0.1, fr), -0.78, 0.6, -2.95); add(s, box(0.14, 2.8, 0.1, fr), 0.78, 0.6, -2.95); add(s, box(1.7, 0.14, 0.1, fr), 0, 1.95, -2.95);
      c.door = box(1.4, 2.5, 0.05, S(0x22222a, 0.7)); c.door.position.set(0, 0.6, -2.9); s.add(c.door);
      c.bm = bookmark(YEL); c.bm.scale.setScalar(1.4); c.bm.position.set(0, 0.15, 0); s.add(c.bm); c.lb = labelCard('AT THE DOOR', { th: 0.14, h: 0.45 }); c.lb.position.set(0, -1.0, 0.2); s.add(c.lb); },
    update(t, d, camera, c) { const tS = A(c, ['save'], 0.05), tT = A(c, ['door'], d - 0.6); P(c.bm, t, tS); const kf = out3((t - tS - 0.3) * 2.2); const f = c.bm.userData.fill; f.visible = kf > 0; f.scale.set(1, Math.max(0.001, kf), 1); f.position.y = 0.6 * (1 - kf);
      P(c.lb, t, tT - 0.2); c.bm.rotation.y = Math.sin(t * 1.2) * 0.25; c.door.scale.x = t > tT ? lerp(1, 0.4, out3((t - tT) * 2)) : 1; c.door.position.x = (c.door.scale.x - 1) * 0.7;
      camLerp(camera, ease(t / d), [0, 0.3, 4.4], [0.15, 0.25, 3.9], [0, 0.75, 0], [0, 0.7, 0]); },
  },
  // 12b „Und schreib mir: Was traust du dich ab heute?“ – Kommentar-Blase, Antworten wechseln
  w_comment: {
    setup(s, c) { grad(s, [[0, '#06070e'], [1, '#141830']]); amb(s, 0.5); c.up = streaks(s, { n: 120, box: [[-2.5, 2.5], [-2, 4], [-3, 0]], len: 0.25, th: 0.012, vel: [0, 1.2, 0], color: 0xffd27a, op: 0.45, seed: 11 });
      c.bub = bubble(2.4, 1.0, WHITE); c.bub.position.set(0, 0.05, 0); s.add(c.bub); c.t1 = title('TODAY I DARE TO …', 0.11, GREY); c.t1.position.set(0, 0.3, 0.03); s.add(c.t1);
      c.ans = ['HIT THE GYM', 'SING', 'POST IT', 'START OVER'].map((a) => { const m = txt(a, { h: 0.2, color: YEL, glow: 8 }); m.position.set(0, -0.05, 0.03); m.visible = false; s.add(m); return m; });
      c.dots = []; for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), basic(GREY)); m.position.set(-0.25 + i * 0.25, -0.05, 0.04); s.add(m); c.dots.push(m); } },
    update(t, d, camera, c) { c.up.tick(t); const tS = A(c, ['tell'], 0.15), tW = A(c, ['dare'], d * 0.5); P(c.bub, t, tS); P(c.t1, t, tS + 0.1);
      c.dots.forEach((m, i) => { m.visible = t > tS + 0.2 && t < tW; m.position.y = -0.05 + Math.max(0, Math.sin(t * 9 - i * 0.9)) * 0.07; });
      const idx = t < tW ? -1 : Math.min(3, Math.floor((t - tW) / 0.55)); c.ans.forEach((m, i) => { m.visible = i === idx; if (i === idx) P(m, t, tW + i * 0.55, 8); });
      camLerp(camera, ease(t / d), [-0.15, 0.2, 4.2], [0.1, 0.2, 3.7], [0, 0.65, 0], [0, 0.6, 0]); },
  },
};
