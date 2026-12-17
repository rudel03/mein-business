// ENGLISCHE Fassung (Inhaber 17.12.2026: „wir ändern die Sprache auf Englisch“) von m007 „Sie wartet“ → me007 „Go catch up“.
// Motivation m007 „Sie wartet“ – erstes Video „Motivation 2.0“ (Inhaber 17.12.2026: „dynamisch, Szenenwechsel, spektakulär … Hook richtig krass … mit Gefühlen spielen“).
// Jede Einstellung = eigene Welt, harte Schnitte mit Zoom-Kick + Wisch (fx.noCut = false), alle 1,2–4 s ein neues Bild.
// Hauptfigur: echter Typ, gesichtslos (person/student). Die „Version von dir, die angefangen hat“ = dieselbe Figur in Gold.
import * as THREE from 'three';
import { c01, lerp, out3, ease, WHITE, GREY, DIM, YEL, RED, txt, title, counter, hud, basic, card, xMark, check, ring, bar, bubble, bookmark, bean, idle, slump, cheer, P, A, setFigure } from './spielstand.js';
import { labelCard } from './spielicons.js';
import { S, glowM, add, box, CAM, camLerp, shake, rnd, amb, grad, ground, dirLight, shadowed, flashPlane, flick, lightCone, streaks, stars, clouds, sunDisc,
  cardTex, calTex, cityTex, phone, couch, battery, laptop, barbell, typer, R0, lie, sitPose, kneel, climb, run, goldify } from './welten.js';

export const fx = { exposure: 1.0, bloom: [0.42, 0.5, 0.8], noCut: false };
export const sky = new Proxy({}, { get: () => 'black' });

setFigure('person', { type: 'student', scale: 1.0 });
const hero = (col = WHITE) => bean(col);
const gold = () => goldify(bean(0xffc94a));
const md1 = (x) => ((x % 1) + 1) % 1;

// --- gemeinsame Welten ---
function couchCell(s, x, z, { light = true } = {}) { // Couch + Figur mit Handy + Uhr 23:00
  const g = new THREE.Group(); g.position.set(x, 0, z); s.add(g); g.add(couch());
  const p = hero(); p.position.set(0, -0.2, 0.05); g.add(p); sitPose(p, -0.25, -1.15); const u = p.userData;
  u.aL.rotation.x = -1.05; u.aR.rotation.x = -1.05; u.aL.rotation.z = 0.42; u.aR.rotation.z = -0.42; u.head.rotation.x = 0.42;
  const ph = new THREE.Group(); ph.add(box(0.13, 0.24, 0.02, S(0x17171c, 0.3))); const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.21), glowM(0xa9c4ff)); sc.position.z = 0.011; sc.rotation.y = Math.PI; ph.add(sc);
  ph.position.set(0, 1.0, 0.52); ph.rotation.x = -0.9; g.add(ph);
  const glow = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), new THREE.MeshBasicMaterial({ color: 0x8fb2ff, transparent: true, opacity: 0.55, toneMapped: false })); glow.position.set(0, 1.0, 0.45); g.add(glow);
  const tb = box(0.5, 0.55, 0.45, S(0x2a2c36, 0.8)); tb.position.set(1.55, 0.275, 0); g.add(tb); const clk = box(0.5, 0.22, 0.14, S(0x0d0d10, 0.4)); clk.position.set(1.55, 0.66, 0); g.add(clk);
  const tx = txt('11 PM', { h: 0.15, color: RED, glow: 12 }); tx.position.set(1.55, 0.66, 0.08); g.add(tx);
  let L = null; if (light) { L = new THREE.PointLight(0x7fa8ff, 2.4, 3.5, 1.2); L.position.set(0, 1.15, 0.75); g.add(L); }
  return { g, p, ph, glow, tx, clk, L, sc };
}
function cliffWorld(s, c) {
  grad(s, [[0, '#04060b'], [1, '#141c2c']]); s.fog = new THREE.FogExp2(0x0d1320, 0.055); amb(s, 0.18, 0x8090b0);
  const wm = S(0x3c3f48, 0.95, { flatShading: true }); const wall = box(8, 26, 1, wm); wall.position.set(0, 9, -0.95); wall.rotation.x = 0.06; s.add(wall);
  const r = rnd(21); const geo = new THREE.DodecahedronGeometry(1, 0); for (let i = 0; i < 150; i++) { const o = new THREE.Mesh(geo, wm); const sc = 0.1 + r() * 0.3; o.scale.set(sc, sc * (0.6 + r() * 0.6), sc * 0.8);
    const y = -2 + r() * 20; o.position.set(-3.6 + r() * 7.2, y, -0.45 + y * 0.06 + r() * 0.1); o.rotation.set(r() * 3, r() * 3, r() * 3); o.castShadow = o.receiveShadow = true; s.add(o); }
  c.key = dirLight(s, 0x8f9fc8, 1.5, [3, 6, 6], [0, 1.5, -0.5], true, 5); c.bolt = dirLight(s, 0xdfe6ff, 0, [-2, 10, 8], [0, 2, -0.5]);
  c.rain = streaks(s, { n: 520, box: [[-4, 4], [-2, 9], [-0.3, 5]], len: 0.55, vel: [-5, -11, 1.5], color: 0x9fb0cc, op: 0.32 });
  c.p = hero(); c.p.rotation.y = Math.PI; s.add(c.p); c.fl = flashPlane(s, 0xdfe6ff);
}
function skyWorld(s, c, { peak = true } = {}) {
  grad(s, [[0, '#1a0f2e'], [0.45, '#6a3456'], [0.72, '#e0784a'], [1, '#ffcf8a']]); s.fog = new THREE.Fog(0xf0a070, 14, 48); amb(s, 0.45, 0xffd0b0);
  c.sun = sunDisc(s, [-1.5, 3.2, -38], 3.2); c.cl = clouds(s, { n: 140, R: 18, y: 0 });
  dirLight(s, 0xffbf80, 2.6, [-2, 5, -10], [0, 2, 0], true, 5); dirLight(s, 0xa8a0ff, 0.9, [3, 3, 8]); s.add(new THREE.HemisphereLight(0xffd8b0, 0x5a3a50, 0.7));
  if (peak) { const pk = new THREE.Mesh(new THREE.ConeGeometry(2.0, 3.0, 7), S(0x4a3c48, 0.9, { flatShading: true })); pk.position.y = 0.5; pk.receiveShadow = true; s.add(pk);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.75, 0.25, 7), S(0x5a4a55, 0.9, { flatShading: true })); top.position.y = 1.9; top.receiveShadow = true; s.add(top); }
}
function rainWorld(s, c) {
  c.bg = new THREE.Color(0x070a12); s.background = c.bg; s.fog = new THREE.Fog(0x070a12, 6, 18); c._fog = s.fog; amb(s, 0.16, 0x8090c0);
  ground(s, 0x0e1118, 0.18, 60, { metalness: 0.45 }); c.key = dirLight(s, 0x9fb0e0, 1.9, [2, 6, 4], [0, 0.5, 0], true, 4);
  c.rain = streaks(s, { n: 700, box: [[-4, 4], [-0.5, 7], [-4, 3]], len: 0.5, vel: [-1, -14, 0], color: 0x9fb2d6, op: 0.42 });
  c.p = hero(); s.add(c.p);
  c.gs = labelCard('YESTERDAY', { th: 0.17, h: 0.5 }); c.gs.position.set(0, 1.55, -0.7); s.add(c.gs); c.gx = xMark(1.25, RED, 0.09); c.gx.position.set(0, 1.55, -0.62); s.add(c.gx);
}
function bridgeWorld(s, c) {
  grad(s, [[0, '#000003'], [0.6, '#06061a'], [1, '#120c22']]); amb(s, 0.12); stars(s); s.fog = new THREE.Fog(0x08061a, 10, 40);
  c.tiles = []; const tm = S(0x3a2e14, 0.4, { emissive: 0xffb84a, emissiveIntensity: 0.3 }); const em = glowM(0xffd27a, 0.9);
  for (let i = 0; i < 34; i++) { const t = new THREE.Group(); t.add(box(1.0, 0.06, 0.9, tm)); for (const x of [-0.5, 0.5]) { const e = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.07, 0.92), em); e.position.x = x; t.add(e); }
    t.position.z = -i * 1.0 + 0.5; s.add(t); c.tiles.push(t); }
  c.g = gold(); c.g.scale.setScalar(1.25); s.add(c.g); c.halo = ring(0.42, 0xffd56a, 0.025); s.add(c.halo);
  c.gl = new THREE.PointLight(0xffc060, 3, 9, 1.2); s.add(c.gl);
  c.p = hero(); c.p.rotation.y = Math.PI; s.add(c.p); dirLight(s, 0x9a8cff, 0.8, [2, 4, 6], [0, 1, -2]);
}
function warmBg(s) { grad(s, [[0, '#1c0d06'], [0.6, '#7a3a18'], [1, '#ffae5a']]); amb(s, 0.9); }

export const shots = {
  // 1a „Du scrollst gerade vor etwas weg.“ – Handy ganz nah, Daumen wischt, Feed rast
  w_phone: {
    setup(s, c) { grad(s, [[0, '#000000'], [1, '#04050a']]); amb(s, 0.05); c.ph = phone(); c.ph.rotation.set(-0.12, 0.14, 0.04); s.add(c.ph);
      const L = new THREE.PointLight(0x9fc0ff, 2.2, 6, 1.5); L.position.set(0.2, -0.2, 1.3); s.add(L);
      c.th = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.42, 8, 14), S(0xe4d8cc, 0.5)); c.ph.add(c.th); },
    update(t, d, camera, c) { const tW = A(c, ['now'], d - 0.6);
      c.ph.userData.scroll(0.25 * t + (t > tW ? 1.4 * (t - tW) * (t - tW) + 0.4 * (t - tW) : 0));
      const ph = md1(t * 2.1); const sw = ease(c01(ph / 0.55)); c.th.position.set(0.34, lerp(-0.95, 0.05, sw), ph < 0.55 ? 0.17 : 0.3); c.th.rotation.set(0, 0, 0.55);
      camLerp(camera, ease(t / d), [0.3, -0.3, 3.4], [0.08, -0.25, 2.8], [0, 0.35, 0], [0, 0.35, 0]); camera.rotateZ(Math.sin(t * 1.7) * 0.02); },
  },
  // 1b „Und du weißt genau, wovor.“ – Kran hoch: winzig im Bett im Nichts, Blitz zeigt riesige Monolithen
  w_void: {
    setup(s, c) { grad(s, [[0, '#000000'], [1, '#030306']]); amb(s, 0.03); ground(s, 0x0c0c10, 0.9, 120);
      add(s, box(1.1, 0.4, 2.1, S(0x5c5f68, 0.8)), 0, 0.2, 0); add(s, box(1.04, 0.12, 2.0, S(0xb4b7c0, 0.9)), 0, 0.46, 0); add(s, box(0.7, 0.1, 0.32, S(0xd0d2d8, 0.9)), 0, 0.57, -0.8);
      c.p = hero(); c.p.position.set(0, 0.53, 0.95); s.add(c.p); lie(c.p); const u = c.p.userData; u.aL.rotation.x = u.aR.rotation.x = -1.3; u.aL.rotation.z = 0.3; u.aR.rotation.z = -0.3;
      const ph = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.3), glowM(0xbfd4ff)); ph.rotation.x = Math.PI / 2; ph.position.set(0, 1.12, -0.42); s.add(ph);
      const gl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), new THREE.MeshBasicMaterial({ color: 0x8fb2ff, transparent: true, opacity: 0.5, toneMapped: false })); gl.position.copy(ph.position); s.add(gl);
      const L = new THREE.PointLight(0x8fb2ff, 3, 4, 1.4); L.position.set(0, 1.0, -0.4); s.add(L);
      const mm = S(0x34343e, 0.8, { flatShading: true }); c.mono = [[-4.6, -6, 1.6, 10], [-1.9, -9.5, 2.0, 14], [1.7, -8.5, 1.8, 12], [4.4, -5.6, 1.5, 9], [0.1, -13, 2.4, 17]].map(([x, z, w, h]) => add(s, box(w, h, w * 0.7, mm), x, h / 2, z));
      c.bolt = dirLight(s, 0xd8e2ff, 0, [3, 14, 12], [0, 4, -8]); c.fl = flashPlane(s, 0xe8eeff); },
    update(t, d, camera, c) { const tW = A(c, ['one'], d - 0.75); const f = flick(t - tW);
      c.bolt.intensity = 7 * Math.max(f, t > tW ? 0.35 : 0); const k = out3(t / (d * 0.75));
      camLerp(camera, k, [0.7, 1.7, 1.7], [0, 7.6, 10.5], [0, 0.6, -0.3], [0, 3.6, -4.5]); shake(camera, t, tW, 0.08, 0.4); c.fl.userData.set(camera, t - tW < 0.32 ? 0.5 * f : 0); },
  },
  // 2a „Die Hausarbeit.“ – Papierturm bis in den Himmel
  w_paper: {
    setup(s, c) { grad(s, [[0, '#0a0a0e'], [1, '#17171d']]); s.fog = new THREE.Fog(0x0e0e13, 5, 15); amb(s, 0.3); ground(s, 0x17171c, 0.85);
      dirLight(s, 0xfff1dd, 2.4, [-3, 7, 5], [0, 2, 0], true, 5); const pm = [S(0xefede6, 0.85), S(0xe2dfd6, 0.85)];
      for (let i = 0; i < 95; i++) { const b = box(1.2, 0.13, 0.85, pm[i % 2]); b.position.set(0.35 + Math.sin(i * 1.7) * 0.05 + i * 0.002, 0.065 + i * 0.135, Math.cos(i * 1.3) * 0.03); b.rotation.y = Math.sin(i * 0.9) * 0.14; s.add(b); }
      c.p = hero(); c.p.position.set(-0.75, 0, 0.35); c.p.rotation.y = 0.5; s.add(c.p); R0(c.p); c.p.userData.head.rotation.x = -0.55;
      c.sh = []; const r = rnd(4); for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.58), new THREE.MeshStandardMaterial({ color: 0xf2f0ea, roughness: 0.9, side: THREE.DoubleSide })); m.userData = [r() * 3 - 1.2, r() * 12, r() * 2 - 0.6, r() * 6]; s.add(m); c.sh.push(m); }
      c.lb = labelCard('ESSAY', { th: 0.17, h: 0.5 }); c.lb.position.set(-0.25, 1.25, 0.95); s.add(c.lb); },
    update(t, d, camera, c) { idle(c.p, t); c.p.userData.head.rotation.x = -0.55; P(c.lb, t, 0.12);
      c.sh.forEach((m) => { const [x, y, z, ph] = m.userData; m.position.set(x + Math.sin(t * 1.3 + ph) * 0.3, 12 - md1((y + t * 1.6) / 12) * 12, z); m.rotation.set(t * 1.5 + ph, t * 0.8, ph); });
      camLerp(camera, ease(t / d), [2.0, 0.7, 3.4], [1.5, 1.1, 2.7], [0, 1.6, 0], [0.2, 7.0, 0]); },
  },
  // 2b „Das Training.“ – verstaubte Hantel im einzigen Lichtkegel
  w_gym: {
    setup(s, c) { grad(s, [[0, '#050507'], [1, '#0c0c10']]); amb(s, 0.06); ground(s, 0x1c1c21, 0.75);
      const L = new THREE.SpotLight(0xfff0dd, 4.0, 0, 0.42, 0.55, 0); L.position.set(0, 6, 0.6); L.target.position.set(0, 0, 0); shadowed(L); s.add(L, L.target);
      lightCone(s, [0, 6, 0.6], [0, 0, 0], 2.2, 0xffffff, 0.05); c.bb = barbell(); c.bb.position.y = 0.38; c.bb.rotation.y = 0.25; s.add(c.bb);
      c.dust = []; const r = rnd(8); for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 4), basic(0xffffff, 0.6)); m.userData = [r() * 2 - 1, r() * 4, r() * 2 - 1, r()]; s.add(m); c.dust.push(m); }
      c.lb = labelCard('WORKOUT', { th: 0.17, h: 0.5 }); c.lb.position.set(0.45, 0.12, 0.9); s.add(c.lb); },
    update(t, d, camera, c) { P(c.lb, t, 0.1); c.dust.forEach((m) => { const [x, y, z, v] = m.userData; m.position.set(x + Math.sin(t + v * 9) * 0.1, 4 - md1((y + t * (0.15 + v * 0.2)) / 4) * 4, z); });
      camLerp(camera, ease(t / d), [2.6, 0.55, 3.1], [1.5, 0.45, 2.1], [0, 0.75, 0], [0, 0.7, 0]); },
  },
  // 2c „Die Nachricht, die du seit Tagen nicht abschickst.“ – Eingabefeld, tippen, löschen, Senden bleibt grau
  w_msg: {
    setup(s, c) { grad(s, [[0, '#04060c'], [1, '#0d1326']]); amb(s, 0.8);
      c.ghost = [[-0.7, 0.9, -2.2], [0.8, 0.2, -3.2], [-0.4, -1.6, -2.6]].map(([x, y, z]) => { const b = bubble(1.4, 0.55, DIM); b.position.set(x, y, z); s.add(b); return b; });
      c.bub = card(2.3, 0.78, WHITE); c.bub.position.set(-0.15, -0.55, 0); s.add(c.bub);
      c.ty = typer(s, 'Hey, about last time …', { h: 0.15, x: -1.15, y: -0.55, z: 0.02 });
      c.send = new THREE.Group(); c.send.add(ring(0.2, GREY, 0.02)); const ar = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.16, 3), basic(GREY)); ar.rotation.z = -Math.PI / 2; c.send.add(ar); c.send.position.set(1.32, -0.55, 0); s.add(c.send);
      c.h = hud(s, 'UNSENT', (v) => v + (v === 1 ? ' DAY' : ' DAYS'), { h: 0.3 }); c.h.position.set(0, -1.4, 0.1); },
    update(t, d, camera, c) { const tN = A(c, ['text'], 0.05), tS = A(c, ['in'], 1.0), tT = A(c, ['days'], tS + 0.3), tNi = A(c, ['sent'], d - 1.0);
      P(c.bub, t, tN); P(c.send, t, tN + 0.1); const L = 22; const n = t < tNi ? L * c01((t - tN - 0.1) / 0.9) : L * (1 - c01((t - tNi) / 0.7));
      c.ty.userData.set(n, t); c.ty.visible = t > tN + 0.05;
      P(c.h, t, tS); c.h.userData.set(Math.max(1, Math.min(4, 1 + Math.floor((t - tS) / Math.max(0.12, (tT + 0.35 - tS) / 3))))); c.h.userData.color(t > tT ? RED : WHITE);
      c.ghost.forEach((b, i) => { b.position.y += Math.sin(t * 0.8 + i) * 0.002; });
      c.send.rotation.z = t > tNi ? Math.sin((t - tNi) * 30) * 0.15 * c01(1 - (t - tNi) * 2) : 0;
      camLerp(camera, ease(t / d), [0.5, -0.1, 5.6], [-0.2, -0.25, 5.0], [0, 0.25, 0], [0, 0.2, 0]); },
  },
  // 3a „Jedes Wischen ist ein kleines „nicht jetzt“.“ – Flug durch einen Tunnel aus Handy-Bildschirmen
  w_tunnel: {
    setup(s, c) { s.background = new THREE.Color(0x000000); amb(s, 0.2); s.fog = new THREE.Fog(0x000000, 6, 26);
      const geo = new THREE.PlaneGeometry(0.58, 1.04); const mk = (tex, n) => { const im = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, side: THREE.DoubleSide, color: 0xc8cfe8 }), n); im.frustumCulled = false; s.add(im); return im; };
      const RINGS = 34, PER = 11; const a = mk(cardTex(false, 9), RINGS * PER), b = mk(cardTex(true, 3, ['NOT', 'NOW']), RINGS * PER); const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), Sc = new THREE.Vector3(1, 1, 1), Pp = new THREE.Vector3();
      let ia = 0, ib = 0; for (let r = 0; r < RINGS; r++) for (let k = 0; k < PER; k++) { const ang = k / PER * Math.PI * 2 + r * 0.35; Pp.set(Math.cos(ang) * 1.55, Math.sin(ang) * 1.55, 2 - r * 1.15);
        e.set(0, 0, ang - Math.PI / 2); q.setFromEuler(e); const q2 = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2); q.multiply(q2); M.compose(Pp, q, Sc);
        if ((r * PER + k) % 4 === 1) b.setMatrixAt(ib++, M); else a.setMatrixAt(ia++, M); }
      a.count = ia; b.count = ib; c.big = txt('NOT NOW', { h: 0.27, color: RED, glow: 18 }); s.add(c.big); },
    update(t, d, camera, c) { const tN = A(c, ['not'], d - 0.9); const z = 2.5 - (7 * t + 1.2 * t * t);
      camera.position.set(Math.sin(t * 1.1) * 0.12, Math.cos(t * 0.9) * 0.1 - 0.1, z); camera.lookAt(0, 0.35, z - 10); camera.rotateZ(t * 0.35);
      P(c.big, t, tN, 6); const dir = new THREE.Vector3(0, -0.42, -2.6).applyQuaternion(camera.quaternion); c.big.position.copy(camera.position).add(dir); c.big.quaternion.copy(camera.quaternion); },
  },
  // 3b „Und aus „nicht jetzt“ wird irgendwann „nie“.“ – Kalenderblätter fliegen weg, rotes NIE schlägt ein
  w_nie: {
    setup(s, c) { grad(s, [[0, '#060406'], [1, '#140a0c']]); amb(s, 0.7); ground(s, 0x120c0e, 0.9);
      c.cal = new THREE.Group(); c.cal.add(box(1.1, 1.3, 0.22, S(0xe8e6e0, 0.85))); const top = box(1.12, 0.26, 0.24, S(0xd63a48, 0.6)); top.position.y = 0.6; c.cal.add(top);
      const fp = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), new THREE.MeshBasicMaterial({ map: calTex(17, 'DEC'), toneMapped: false, color: 0xdddddd })); fp.position.set(0, -0.08, 0.115); c.cal.add(fp);
      c.cal.position.set(0, 0.85, 0); s.add(c.cal); dirLight(s, 0xffffff, 1.2, [2, 4, 5]);
      const texs = [18, 19, 20, 21, 22, 23, 24, 25].map((n) => calTex(n, 'DEC')); const r = rnd(12); c.pages = [];
      for (let i = 0; i < 42; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.58), new THREE.MeshBasicMaterial({ map: texs[i % 8], toneMapped: false, side: THREE.DoubleSide, color: 0xd8d8d8 }));
        m.userData = { t0: 0.1 + i * 0.065, to: [(r() - 0.5) * 7, 0.6 + r() * 3.2, 2.5 + r() * 3], sp: [r() * 6 - 3, r() * 6 - 3, r() * 4] }; m.visible = false; s.add(m); c.pages.push(m); }
      c.nie = txt('NEVER', { h: 0.62, color: RED, glow: 24 }); c.nie.position.set(0, 0.3, 1.0); s.add(c.nie); c.red = new THREE.PointLight(0xff3040, 0, 8, 1.2); c.red.position.set(0, 1, 2); s.add(c.red); },
    update(t, d, camera, c) { const tI = A(c, ['slowly'], d - 1.2), tN = A(c, ['never'], d - 0.6); const tt = Math.min(t, tN);
      c.pages.forEach((m) => { const u = m.userData; const tl = (tt - u.t0) * (tt > tI ? 1.6 : 1); m.visible = tl > 0; if (tl <= 0) return; const k = Math.min(1.4, tl / 1.1);
        m.position.set(lerp(0, u.to[0], k), lerp(0.8, u.to[1], k) - (t > tN ? 3 * (t - tN) * (t - tN) : 0), lerp(0.13, u.to[2], k)); m.rotation.set(u.sp[0] * tl, u.sp[1] * tl, u.sp[2] * tl); });
      c.nie.visible = t > tN; if (t > tN) { c.nie.scale.setScalar(1 + 2.4 * (1 - out3((t - tN) * 6))); } c.red.intensity = t > tN ? 3 * c01(1 - (t - tN) * 1.5) + 0.8 : 0;
      c.cal.rotation.z = t > tI && t < tN ? Math.sin(t * 40) * 0.03 : 0;
      camLerp(camera, ease(t / d), [0.2, 0.9, 4.6], [0, 0.85, 3.9], [0, 1.45, 0], [0, 1.4, 0]); shake(camera, t, tN, 0.09, 0.4); },
  },
  // 4a „Es ist 23 Uhr, dein Daumen glüht, und du fühlst dich leer.“ – Couch, Stadt bei Nacht, Akku leer
  w_night: {
    setup(s, c) { s.background = new THREE.Color(0x05060b); amb(s, 0.12, 0x7080c0); ground(s, 0x14151b, 0.7);
      const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), S(0x191b24, 0.95)); wall.position.set(0, 4, -1.6); wall.receiveShadow = true; s.add(wall);
      const win = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.1), new THREE.MeshBasicMaterial({ map: cityTex(), toneMapped: false, color: 0x9aa0b8 })); win.position.set(0, 2.25, -1.58); s.add(win);
      for (const [w, h, x, y] of [[3.5, 0.08, 0, 3.3], [3.5, 0.08, 0, 1.2], [0.08, 2.1, -1.72, 2.25], [0.08, 2.1, 1.72, 2.25], [0.06, 2.1, 0, 2.25]]) add(s, box(w, h, 0.08, S(0x0e0f14, 0.8)), x, y, -1.55);
      dirLight(s, 0x5060a0, 0.7, [0, 4, -6], [0, 0, 0]); c.cell = couchCell(s, 0, 0);
      c.ck = txt('11 PM', { h: 0.42, color: RED, glow: 22 }); c.ck.position.set(0.62, 1.68, -1.4); s.add(c.ck);
      c.bat = battery(); c.bat.position.set(-0.45, 1.25, 0.8); s.add(c.bat); c.bl = title('BATTERY', 0.09); c.bl.position.set(-0.45, 1.5, 0.8); s.add(c.bl);
      c.hot = new THREE.PointLight(0xff7a30, 0, 2, 1.5); c.hot.position.set(0, 1.05, 0.65); s.add(c.hot); },
    update(t, d, camera, c) { const t23 = A(c, ['11'], 0.25), tD = A(c, ['thumb'], 1.0), tG = A(c, ['burning'], tD + 0.3), tF = A(c, ['feel'], d - 1.2), tL = A(c, ['empty'], d - 0.6);
      P(c.ck, t, t23); P(c.bat, t, tF - 0.3); P(c.bl, t, tF - 0.3); const k = c01((t - tF + 0.2) / Math.max(0.3, tL - tF + 0.4)); c.bat.userData.set(lerp(0.55, 0.02, k), k > 0.6 ? RED : WHITE);
      c.hot.intensity = t > tG ? 2.2 + Math.sin(t * 23) * 0.6 : 0; c.cell.sc.material.color.setHex(t > tG ? 0xffc6a0 : 0xa9c4ff);
      c.cell.p.userData.head.rotation.x = 0.42 + (t > tL ? 0.15 * out3((t - tL) * 3) : 0);
      camLerp(camera, ease(t / d), [0.1, 1.3, 4.9], [0.2, 1.2, 3.7], [0, 1.75, 0], [0, 1.65, 0]); },
  },
  // 4b „Und morgen? Machst du genau das Gleiche.“ – Kamera fährt zurück: endlose Reihe gleicher Abende
  w_loop: {
    setup(s, c) { s.background = new THREE.Color(0x05060b); s.fog = new THREE.Fog(0x05060b, 8, 28); amb(s, 0.3, 0x6070b0); ground(s, 0x121319, 0.75);
      dirLight(s, 0x6a78c0, 1.0, [3, 5, 8], [0, 0, -6]); const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']; c.cells = [];
      for (let i = 0; i < 7; i++) { const cl = couchCell(s, i * 2.3, -i * 3.2, { light: i === 0 }); const dl = title(days[i], 0.2, GREY); dl.position.set(0, 2.25, 0); cl.g.add(dl); cl.dl = dl; c.cells.push(cl); } },
    update(t, d, camera, c) { const tM = A(c, ['tomorrow'], 0.15), tG = A(c, ['again'], d - 0.6);
      c.cells.forEach((cl, i) => { P(cl.dl, t, i === 0 ? 0.05 : tM + 0.12 * i); const pulse = t > tG ? 1 + 0.35 * Math.max(0, Math.sin((t - tG) * 12)) * c01(1 - (t - tG)) : 1; cl.tx.scale.setScalar(pulse);
        cl.glow.material.opacity = t > tG ? 0.85 : 0.5; });
      camLerp(camera, out3(t / (d * 0.85)), [0.1, 1.3, 3.8], [-2.2, 3.0, 6.0], [0, 1.6, 0], [3.5, 1.0, -7]); },
  },
  // 5a „Aber hör mir jetzt zu.“ – Weiß-Blitz, Crash-Zoom, Figur richtet sich auf, Druckwellen
  w_wake: {
    setup(s, c) { grad(s, [[0, '#120a04'], [0.7, '#3a210d'], [1, '#6a3a14']]); amb(s, 0.35, 0xffd2a0); ground(s, 0x2a2016, 0.55);
      const L = new THREE.SpotLight(0xffe2b8, 5, 0, 0.5, 0.5, 0); L.position.set(0.5, 6, 2.5); L.target.position.set(0, 1, 0); shadowed(L); s.add(L, L.target);
      dirLight(s, 0xffb060, 2.2, [0, 3, -5], [0, 1, 0]); c.p = hero(); s.add(c.p);
      c.rays = new THREE.Group(); for (let i = 0; i < 14; i++) { const r = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 7), new THREE.MeshBasicMaterial({ color: 0xffc070, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
        const pv = new THREE.Group(); pv.rotation.z = i / 14 * Math.PI * 2; r.position.y = 3.5; pv.add(r); c.rays.add(pv); } c.rays.position.set(0, 1.5, -1.5); s.add(c.rays);
      c.rings = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.02, 8, 80), new THREE.MeshBasicMaterial({ color: 0xffd28a, transparent: true, toneMapped: false })); m.rotation.x = Math.PI / 2; m.position.y = 0.02; s.add(m); return m; });
      c.fl = flashPlane(s); },
    update(t, d, camera, c) { const tZ = A(c, ['me'], d - 0.4); R0(c.p); idle(c.p, t); slump(c.p, 1 - out3((t - 0.05) * 3.5)); c.p.userData.head.rotation.x = 0.4 * (1 - out3((t - 0.05) * 3.5));
      [0.03, tZ].forEach((t0, i) => { const k = c01((t - t0) / 0.7); const m = c.rings[i]; m.visible = t > t0 && k < 1; m.scale.setScalar(0.3 + 4.5 * out3(k)); m.material.opacity = 1 - k; });
      c.rays.rotation.z = t * 0.12;
      const k = out3(t / 0.35); CAM(camera, lerp(0, 0.15, ease(t / d)), lerp(1.6, 1.25, k), lerp(9, 3.5, k) - 0.25 * ease(t / d), 0, 1.75, 0); c.fl.userData.set(camera, 0.9 * c01(1 - t / 0.28)); },
  },
  // 5b „Du bist nicht faul.“ – FAUL wird durchgestrichen und fällt
  w_faul: {
    setup(s, c) { grad(s, [[0, '#060608'], [1, '#121217']]); amb(s, 0.3); ground(s, 0x16161b, 0.6); dirLight(s, 0xffffff, 2.0, [-2, 5, 5], [0, 1, 0], true, 4);
      c.w = txt('LAZY', { h: 0.85, color: WHITE, glow: 8 }); c.w.position.set(0.15, 1.05, -1.0); s.add(c.w); c.x = xMark(2.1, RED, 0.15); c.x.position.set(0.15, 1.05, -0.92); s.add(c.x);
      c.p = hero(); c.p.position.set(-0.6, 0, 0.6); c.p.rotation.y = 0.25; s.add(c.p); },
    update(t, d, camera, c) { const tF = A(c, ['lazy'], d - 0.55), tN = A(c, ['not'], tF - 0.3); R0(c.p); idle(c.p, t); c.p.userData.head.rotation.x = -0.12;
      P(c.w, t, 0.05); c.x.visible = t > tF; if (t > tF) c.x.scale.setScalar(1 + 2 * (1 - out3((t - tF) * 7)));
      if (t > tF + 0.2) { const k = (t - tF - 0.2); c.w.rotation.z = -0.5 * out3(k * 2); c.x.rotation.z = c.w.rotation.z; c.w.position.y = 1.05 - 2.2 * k * k; c.x.position.y = c.w.position.y; }
      if (t > tN) { const u = c.p.userData; u.aL.rotation.z = -0.25; u.aR.rotation.z = 0.25; u.body.rotation.x = -0.05; }
      camLerp(camera, ease(t / d), [0.6, 0.6, 4.4], [0.2, 0.75, 3.8], [0, 1.6, 0], [0, 1.6, 0]); shake(camera, t, tF, 0.07, 0.3); },
  },
  // 5c „Du hast nur Angst, dass es schwer wird.“ – der eigene Schatten an der Wand wird riesig
  w_shadow: {
    setup(s, c) { s.background = new THREE.Color(0x0a0908); amb(s, 0.06); ground(s, 0x8d857a, 0.9);
      const wall = new THREE.Mesh(new THREE.PlaneGeometry(20, 12), S(0xb3aca2, 0.95)); wall.position.set(0, 6, -2.0); wall.receiveShadow = true; s.add(wall);
      c.L = new THREE.SpotLight(0xfff0dc, 6, 0, 0.95, 0.35, 0); shadowed(c.L, 2048); c.L.shadow.camera.near = 0.2; s.add(c.L, c.L.target); c.L.target.position.set(0, 1.0, -1);
      c.p = hero(); s.add(c.p); },
    update(t, d, camera, c) { const tA = A(c, ['scared'], 0.6), tS = A(c, ['hard'], d - 0.6); const k = ease(c01((t - tA + 0.3) / (d - tA + 0.1)));
      c.L.position.set(0.15, 0.45, lerp(4.2, 0.9, k)); R0(c.p); idle(c.p, t); if (t > tS) slump(c.p, out3((t - tS) * 3) * 0.6);
      camLerp(camera, ease(t / d), [1.0, 1.1, 5.4], [0.8, 1.3, 5.0], [0, 2.2, -2], [0, 2.6, -2]); },
  },
  // 6a „Und weißt du was? Es wird schwer.“ – Felswand im Sturm, Figur klettert, Blitz
  w_cliff: {
    setup(s, c) { cliffWorld(s, c); c.p.position.set(0.1, 1.1, -0.12); },
    update(t, d, camera, c) { const tS = A(c, ['hard'], d - 0.6); const f = flick(t - tS); c.rain.tick(t); climb(c.p, t); c.p.position.y = 1.1 + t * 0.12; c.bolt.intensity = 5 * f;
      camLerp(camera, ease(t / d), [1.4, -1.3, 3.7], [1.1, -0.9, 3.3], [0, 3.6, -0.5], [0, 3.9, -0.5]); shake(camera, t, tS, 0.07, 0.4); c.fl.userData.set(camera, t - tS < 0.32 ? 0.35 * f : 0); },
  },
  // 6b „Genau zwei Minuten lang.“ – riesiger Timer zählt runter, Kamera kreist um die Kletternde
  w_timer: {
    setup(s, c) { cliffWorld(s, c); c.tg = new THREE.Group(); s.add(c.tg); c.ct = counter(c.tg, (v) => `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`, { h: 0.32, color: YEL, glow: 16 }); },
    update(t, d, camera, c) { const tZ = A(c, ['two'], 0.2); c.rain.tick(t); climb(c.p, t, 6); const py = 1.6 + t * 0.25; c.p.position.set(0.1, py, -0.12);
      const v = Math.max(0, Math.round(120 * (1 - c01((t - tZ) / Math.max(0.5, d - tZ - 0.15))))); c.ct.set(t > tZ ? v : 120); c.tg.visible = t > tZ - 0.05; c.tg.scale.setScalar(t > tZ ? out3((t - tZ) * 6) : 0.001);
      const a = lerp(0.75, 0.25, ease(t / d)); CAM(camera, Math.sin(a) * 3.4, py + 0.4, Math.cos(a) * 3.4 - 0.1, 0, py + 1.2, -0.3);
      c.tg.position.set(0.1, py + 0.6, 0).lerp(camera.position, 0.32); c.tg.position.y -= 0.15; c.tg.lookAt(camera.position); },
  },
  // 7a „Dann bist du drin.“ – durch die Wolken in den Sonnenaufgang, Figur auf dem Gipfel
  w_summit: {
    setup(s, c) { skyWorld(s, c); c.p = hero(); c.p.position.set(0, 2.02, 0); s.add(c.p); c.fl = flashPlane(s, 0xffe0a0); },
    update(t, d, camera, c) { c.sun.userData.tick(t); R0(c.p); idle(c.p, t); const u = c.p.userData; const k = out3((t - 0.3) * 2); u.aL.rotation.z = -lerp(0.1, 0.9, k); u.aR.rotation.z = lerp(0.1, 0.9, k); u.head.rotation.x = -0.15 * k;
      const kc = out3(t / (d * 0.8)); CAM(camera, lerp(0.2, 0.7, kc), lerp(-0.5, 2.9, kc), lerp(6.8, 5.4, kc), 0, lerp(1.8, 3.55, kc), 0); c.fl.userData.set(camera, 0.55 * c01(1 - Math.abs(t - 0.35) / 0.25)); },
  },
  // 7b „Die Lust kommt nicht vorher. Sie kommt beim Machen.“ – Grat über den Wolken, LUST-Balken füllt sich erst beim Laufen
  w_lust: {
    setup(s, c) { skyWorld(s, c, { peak: false }); c.tiles = []; const tm = S(0x5a4a55, 0.9, { flatShading: true });
      for (let i = 0; i < 26; i++) { const b = box(0.95, 0.5, 1.3, tm); b.position.set(i - 8, 1.75, 0); s.add(b); c.tiles.push(b); }
      c.p = hero(); c.p.rotation.y = Math.PI / 2; c.p.position.set(0, 2.0, 0); s.add(c.p);
      c.b = bar(1.7, 0.24, 'DRIVE'); c.b.position.set(0.3, 1.95, 1.2); s.add(c.b);
      c.vh = labelCard('BEFORE', { th: 0.13, h: 0.4 }); c.vh.position.set(-0.25, 3.0, 0.7); s.add(c.vh); c.vx = xMark(0.75, RED, 0.06); c.vx.position.set(-0.25, 3.0, 0.76); s.add(c.vx);
      c.trail = streaks(s, { n: 60, box: [[-6, 0], [2.1, 3.6], [-0.4, 0.4]], len: 0.9, th: 0.015, vel: [-9, 0, 0], color: YEL, op: 0.6 }); },
    update(t, d, camera, c) { c.sun.userData.tick(t); const tV = A(c, ['first'], 1.0), tSi = A(c, ['it'], d * 0.55), tM = A(c, ['doing'], d - 0.5);
      P(c.vh, t, tV - 0.1); P(c.vx, t, tV + 0.15, 7); if (t > tSi) { c.vh.visible = c.vx.visible = false; }
      const sp = t < tSi ? 0 : Math.min(1, (t - tSi) * 2); const off = t < tSi ? 0 : 4.5 * ((t - tSi) - (1 - Math.min(1, (t - tSi) * 2)) * 0.25);
      c.tiles.forEach((b, i) => { b.position.x = ((i - 8 - off) % 26 + 26) % 26 - 8; });
      if (t < tSi) { R0(c.p); idle(c.p, t); c.p.userData.head.rotation.y = 0.5; } else run(c.p, t, lerp(1.4, 2.8, sp), lerp(0.7, 1.4, sp));
      c.p.position.y = 2.0; P(c.b, t, 0.1); const bk = t < tSi ? 0.04 : c01((t - tSi) / Math.max(0.4, tM - tSi + 0.25)); c.b.userData.set(bk, bk > 0.9 ? YEL : WHITE);
      c.trail.tick(t, t > tM ? 1 : 0);
      CAM(camera, lerp(0.7, 0.4, ease(t / d)), 2.65, lerp(4.9, 4.4, ease(t / d)), 0.3, 3.2, 0); },
  },
  // 8a „Also: Schuhe an.“ – Nahaufnahme Füße, gelbe Schuhe ploppen an, Aufstampfen
  w_shoes: {
    setup(s, c) { grad(s, [[0, '#1d140c'], [1, '#3a2816']]); amb(s, 0.4, 0xffd8b0); ground(s, 0x4a3a2c, 0.65);
      dirLight(s, 0xffd8a8, 2.6, [-3, 5, 3], [0, 0, 0], true, 3);
      const patch = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.0), new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0.12, toneMapped: false, depthWrite: false })); patch.rotation.x = -Math.PI / 2; patch.position.set(0.1, 0.005, 0.1); s.add(patch);
      c.p = hero(); s.add(c.p); c.ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.015, 6, 60), new THREE.MeshBasicMaterial({ color: YEL, transparent: true, toneMapped: false })); c.ring.rotation.x = Math.PI / 2; c.ring.position.y = 0.02; s.add(c.ring);
      c.sp = []; for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, 0.025), basic(YEL)); s.add(m); c.sp.push(m); } },
    update(t, d, camera, c) { const tS = A(c, ['shoes'], 0.3); R0(c.p); idle(c.p, t); const u = c.p.userData;
      u.shoes.forEach((sh, i) => P(sh, t, tS + i * 0.08, 6)); const tSt = tS + 0.35; const lift = t > tS && t < tSt ? Math.sin((t - tS) / 0.35 * Math.PI) : 0; u.lR.rotation.x = -0.45 * lift;
      const k = c01((t - tSt) / 0.5); c.ring.visible = t > tSt && k < 1; c.ring.scale.setScalar(0.1 + 1.4 * out3(k)); c.ring.material.opacity = 1 - k;
      c.sp.forEach((m, i) => { const a = i / 16 * Math.PI * 2; const kk = c01((t - tSt) / 0.6); m.visible = t > tSt && kk < 1; m.position.set(0.1 + Math.cos(a) * 0.9 * out3(kk), 0.05 + Math.sin(kk * Math.PI) * 0.35 * (0.5 + (i % 3) * 0.3), Math.sin(a) * 0.9 * out3(kk)); });
      camLerp(camera, ease(t / d), [0.6, 0.32, 1.7], [0.4, 0.26, 1.3], [0, 0.55, 0], [0, 0.5, 0]); shake(camera, t, tSt, 0.03, 0.25); },
  },
  // 8b „Laptop auf.“ – Deckel klappt auf, Bildschirmlicht flutet das Zimmer
  w_laptop: {
    setup(s, c) { grad(s, [[0, '#060608'], [1, '#121216']]); amb(s, 0.2); add(s, box(1.8, 0.06, 1.0, S(0x6b5440, 0.6)), 0, 0.75, 0);
      dirLight(s, 0xffd0a0, 1.2, [-2, 4, 3], [0, 0.8, 0]); c.lp = laptop(1.5); c.lp.position.set(0, 0.78, 0); s.add(c.lp); c.L = new THREE.PointLight(0xcfe6ff, 0, 4, 1.2); c.L.position.set(0, 1.1, 0.4); s.add(c.L); },
    update(t, d, camera, c) { const tA = A(c, ['open'], d * 0.5); const k = out3(c01((t - 0.05) / Math.max(0.25, tA + 0.2))); c.lp.userData.open(k); c.L.intensity = 3.2 * c01((k - 0.4) / 0.6);
      camLerp(camera, ease(t / d), [0.5, 1.5, 2.3], [0.2, 1.3, 1.7], [0, 1.25, 0], [0, 1.15, -0.1]); },
  },
  // 8c „Erste Zeile. Mehr verlangt keiner.“ – erste Zeile tippt sich, gelber Haken
  w_line: {
    setup(s, c) { grad(s, [[0, '#0b0b0e'], [1, '#18181d']]); amb(s, 0.38); c.pg = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 2.3), S(0xe6e1d6, 0.9)); c.pg.rotation.x = -0.2; s.add(c.pg); dirLight(s, 0xffffff, 0.55, [1, 3, 4]);
      const g = new THREE.Group(); g.rotation.x = -0.2; s.add(g); for (let i = 0; i < 7; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.008, 0.002), basic(0xd6d1c6)); l.position.set(0, -0.08 - i * 0.18, 0.003); g.add(l); }
      c.ty = typer(g, 'Today I start.', { h: 0.11, color: 0x000000, x: -0.55, y: 0.02, z: 0.004 }); c.ck = check(0.55, YEL, 0.035); c.ck.position.set(0.38, 0.3, 0.02); g.add(c.ck); c.warm = new THREE.PointLight(0xffc46a, 0, 3, 1.3); c.warm.position.set(0, 0.3, 1); s.add(c.warm); },
    update(t, d, camera, c) { const tK = A(c, ['more'], d - 0.5); c.ty.userData.set(14 * c01((t - 0.08) / 1.1), t); P(c.ck, t, tK, 6); c.warm.intensity = t > tK ? 0.8 * out3((t - tK) * 3) : 0;
      camLerp(camera, ease(t / d), [0.15, -0.55, 2.8], [0.02, -0.4, 2.35], [0, 0.55, 0], [0, 0.45, 0]); },
  },
  // 9a „Und wenn du's gestern verkackt hast?“ – Regen, Figur auf den Knien, GESTERN durchgestrichen
  w_rain: {
    setup(s, c) { rainWorld(s, c); },
    update(t, d, camera, c) { const tV = A(c, ['blew'], d - 0.7); c.rain.tick(t); kneel(c.p, 1); P(c.gs, t, 0.1); c.gx.visible = t > tV; if (t > tV) c.gx.scale.setScalar(1 + 1.6 * (1 - out3((t - tV) * 7)));
      const a = lerp(0.35, -0.15, ease(t / d)); CAM(camera, Math.sin(a) * 3.8, 0.85, Math.cos(a) * 3.8, 0, 1.35, 0); shake(camera, t, tV, 0.04, 0.3); },
  },
  // 9b „Egal. Heute zählt.“ – Regen hört auf, Sonne bricht durch, Figur steht auf, HEUTE
  w_sun: {
    setup(s, c) { rainWorld(s, c); c.sunL = new THREE.SpotLight(0xffd29a, 0, 0, 0.42, 0.5, 0); c.sunL.position.set(2.2, 8, 1.6); c.sunL.target.position.set(0, 0.5, 0); shadowed(c.sunL); s.add(c.sunL, c.sunL.target);
      c.cone = lightCone(s, [2.2, 8, 1.6], [0, 0, 0], 1.6, 0xffd29a, 0); c.hx = labelCard('TODAY', { th: 0.2, h: 0.55, color: YEL, frame: YEL }); c.hx.position.set(0, 2.05, -0.7); s.add(c.hx); },
    update(t, d, camera, c) { const tE = A(c, ['doesn'], 0.05), tH = A(c, ['today'], d * 0.5); const rk = 1 - c01((t - tE) / 0.5); c.rain.tick(t, rk);
      const sk = c01((t - tE - 0.1) / 0.7); c.sunL.intensity = 5 * sk; c.cone.material.opacity = 0.06 * sk; c.bg.setRGB(lerp(0.027, 0.16, sk), lerp(0.04, 0.1, sk), lerp(0.07, 0.06, sk)); s_fog(c, sk);
      const up = c01((t - tE - 0.15) / 0.6); kneel(c.p, 1 - out3(up)); if (up >= 1) { R0(c.p); idle(c.p, t); c.p.userData.head.rotation.x = -0.2; }
      c.gs.visible = c.gx.visible = t < tE + 0.6; if (t > tE) { const k = t - tE; c.gs.position.y = 1.55 - 3 * k * k; c.gx.position.y = c.gs.position.y; c.gs.rotation.z = c.gx.rotation.z = -0.6 * k; }
      if (t < tE) { c.gs.position.y = 1.55; c.gx.visible = true; } P(c.hx, t, tH, 6); if (t > tH) { const u = c.p.userData; u.aL.rotation.z = -0.7 * out3((t - tH) * 3); u.aR.rotation.z = 0.7 * out3((t - tH) * 3); }
      camLerp(camera, ease(t / d), [-0.4, 0.85, 3.8], [0.3, 1.25, 3.6], [0, 1.35, 0], [0, 1.6, 0]); },
  },
  // 10a „Irgendwo wartet die Version von dir, die einfach angefangen hat.“ – Lichtbrücke im All, am Ende die goldene Version
  w_bridge: {
    setup(s, c) { bridgeWorld(s, c); },
    update(t, d, camera, c) { const tW = A(c, ['version'], 0.5), tV = A(c, ['started'], 1.2), tA = A(c, ['waiting'], d - 0.9);
      c.tiles.forEach((b, i) => { const k = c01((t - 0.05 - i * 0.045) * 6); b.visible = k > 0; b.scale.set(1, 1, Math.max(0.001, k)); });
      const gz = -11; c.g.position.set(0, 0, gz); c.g.visible = t > tW - 0.1; R0(c.g); idle(c.g, t); if (t > tA) { const u = c.g.userData; u.aR.rotation.z = 2.4 * out3((t - tA) * 3); u.aR.rotation.x = -0.3 * Math.sin((t - tA) * 8); }
      const gb = t > tV ? 1 : 0.45; c.g.traverse((o) => { if (o.isMesh) o.material.emissiveIntensity = lerp(0.3, 0.9, gb * c01((t - tV) * 2) + (1 - gb) * 0.3); });
      c.halo.position.set(0, 2.55, gz - 0.2); c.halo.visible = t > tV; c.halo.scale.setScalar(1 + Math.sin(t * 3) * 0.05); c.gl.position.set(0, 2, gz + 1.2); c.gl.intensity = t > tV ? 4 : 1.2;
      R0(c.p); idle(c.p, t); c.p.position.set(0, 0, 0.5);
      camLerp(camera, ease(t / d), [0.75, 2.0, 3.1], [0.4, 1.85, 1.9], [0, 2.3, -10], [0, 2.2, -10]); },
  },
  // 10b „Geh sie holen.“ – Sprint über die Brücke, Gold kommt näher, Licht-Explosion
  w_go: {
    setup(s, c) { bridgeWorld(s, c); c.speed = streaks(s, { n: 220, box: [[-3, 3], [0, 4], [-14, 4]], len: 1.0, th: 0.012, vel: [0, 0, 22], color: 0xffd27a, op: 0.5 }); c.fl = flashPlane(s, 0xffe6b0); },
    update(t, d, camera, c) { c.speed.tick(t); const off = 7 * t; c.tiles.forEach((b, i) => { b.position.z = ((-i + off) % 34 + 34) % 34 - 33 + 0.5; });
      run(c.p, t, 3.0, 1.5); c.p.position.set(0, 0, 0); const gz = lerp(-10, -1.6, ease(t / d)); c.g.position.set(0, 0, gz); R0(c.g); idle(c.g, t); const u = c.g.userData; u.aR.rotation.z = 2.0; u.aL.rotation.z = -0.4;
      c.halo.position.set(0, 2.55, gz - 0.2); c.gl.position.set(0, 2, gz + 1.2); c.gl.intensity = 4 + 6 * ease(t / d);
      CAM(camera, lerp(2.3, 1.7, ease(t / d)), 1.25, lerp(1.4, 0.4, ease(t / d)), -0.2, 1.6, -2.2); camera.position.y += Math.abs(Math.sin(t * 9.4)) * 0.03;
      c.fl.userData.set(camera, c01((t - (d - 0.45)) / 0.4)); },
  },
  // 11a „Speicher dir das für den nächsten Abend auf der Couch.“ – Lesezeichen füllt sich, warmes Licht
  w_save: {
    setup(s, c) { warmBg(s); c.up = streaks(s, { n: 120, box: [[-2.5, 2.5], [-2, 4], [-3, 0]], len: 0.25, th: 0.012, vel: [0, 1.2, 0], color: 0xffd27a, op: 0.45 });
      c.bm = bookmark(YEL); c.bm.scale.setScalar(1.5); c.bm.position.set(0, 0.2, 0); s.add(c.bm); c.lb = labelCard('NEXT NIGHT', { th: 0.14, h: 0.45 }); c.lb.position.set(0, -0.95, 0.2); s.add(c.lb); },
    update(t, d, camera, c) { c.up.tick(t); const tS = A(c, ['save'], 0.05), tA = A(c, ['night'], d * 0.6); P(c.bm, t, tS); const kf = out3((t - tS - 0.3) * 2.2); const f = c.bm.userData.fill; f.visible = kf > 0; f.scale.set(1, Math.max(0.001, kf), 1); f.position.y = 0.6 * (1 - kf);
      P(c.lb, t, tA); c.bm.rotation.y = Math.sin(t * 1.2) * 0.25; camLerp(camera, ease(t / d), [0, 0.3, 4.4], [0.15, 0.25, 3.9], [0, 0.8, 0], [0, 0.75, 0]); },
  },
  // 11b „Schreib mir, was du jetzt anfängst.“ – Kommentar-Blase tippt, Beispiel-Antwort
  w_comment: {
    setup(s, c) { warmBg(s); c.up = streaks(s, { n: 120, box: [[-2.5, 2.5], [-2, 4], [-3, 0]], len: 0.25, th: 0.012, vel: [0, 1.2, 0], color: 0xffd27a, op: 0.45, seed: 11 });
      c.bub = bubble(2.3, 1.0, WHITE); c.bub.position.set(0, 0.05, 0); s.add(c.bub); c.t1 = title('YOUR COMMENT', 0.11, GREY); c.t1.position.set(0, 0.3, 0.03); s.add(c.t1);
      c.ans = txt('STARTING TODAY', { h: 0.19, color: YEL, glow: 8 }); c.ans.position.set(0, -0.05, 0.03); s.add(c.ans);
      c.dots = []; for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), basic(GREY)); m.position.set(-0.25 + i * 0.25, -0.05, 0.04); s.add(m); c.dots.push(m); } },
    update(t, d, camera, c) { c.up.tick(t); const tS = A(c, ['tell'], 0.05), tA = A(c, ['starting'], d - 0.6); P(c.bub, t, tS); P(c.t1, t, tS + 0.1);
      c.dots.forEach((m, i) => { m.visible = t > tS + 0.2 && t < tA; m.position.y = -0.05 + Math.max(0, Math.sin(t * 9 - i * 0.9)) * 0.07; }); P(c.ans, t, tA);
      camLerp(camera, ease(t / d), [-0.15, 0.2, 4.2], [0.1, 0.2, 3.7], [0, 0.65, 0], [0, 0.6, 0]); },
  },
  // 11c „Und dann: Handy weg.“ – Handy kippt weg, Bildschirm geht aus (Kreis zum Anfang)
  w_off: {
    setup(s, c) { grad(s, [[0, '#000000'], [1, '#040408']]); amb(s, 0.12); ground(s, 0x1e1e25, 0.45, 40, { metalness: 0.2 });
      c.ph = phone(0.85); s.add(c.ph); c.ph.children[0].material.color.setHex(0x4a4a56); dirLight(s, 0x8090c0, 0.9, [1, 4, 2], [0, 0, 0]); c.L = new THREE.PointLight(0x9fc0ff, 2, 5, 1.2); c.L.position.set(0, 1.2, 1.2); s.add(c.L); },
    update(t, d, camera, c) { const tH = A(c, ['phone'], d * 0.45), tW = A(c, ['down'], d - 0.6); c.ph.userData.scroll(0.2 * t);
      const k = out3(c01((t - tH) / 0.5)); c.ph.position.set(0, lerp(1.0, 0.04, k), lerp(0, -0.3, k)); c.ph.rotation.set(lerp(-0.1, -Math.PI / 2, k), lerp(0.1, 0.5, k), 0);
      const off = c01((t - tW) / 0.25); const scr = c.ph.userData.screen; scr.scale.set(Math.max(0.02, 1 - off * off), Math.max(0.01, 1 - off * 1.6), 1); scr.visible = off < 0.98; c.L.intensity = 1.6 + 0.6 * (1 - off);
      camLerp(camera, ease(t / d), [0, 1.5, 3.0], [0.1, 1.8, 2.1], [0, 1.4, 0], [0, 0.75, -0.2]); },
  },
};
function s_fog(c, sk) { /* Nebel im Sonnen-Bild aufhellen */ if (c._fog) c._fog.color.setRGB(lerp(0.027, 0.16, sk), lerp(0.04, 0.1, sk), lerp(0.07, 0.06, sk)); }
