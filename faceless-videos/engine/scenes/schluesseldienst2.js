// 017 Schlüsseldienst (neu im 016-Stil) – Silvesternacht, Tür zugefallen. Plotwist: Schloss, das nur er aufkriegt → jeden Abend 180 €.
import * as THREE from 'three';
import * as W from '../world.js';
import { flyBills, updateBills } from './_common.js';
import * as D from '../detail.js';
const { pose, pose2, camMove, clamp01, ease, lerp } = W;

function tag(ctx, scene, key, text, color, h, pos) { const t = W.tag(text, color, h); t.position.set(...pos); scene.add(t); ctx[key] = t; return t; }
function typ() { return W.person({ shirt: 0x263238, pants: 0x1c1f24, hat: 'cap', cap: 0xffb300 }); }
function held() { return W.person({ shirt: 0x3b82f6, hat: 'hair' }); }
// Altbau-Eingang mit echter Fassade (Putz, Portal, Fenster mit Licht, Klingelschild, Laterne, Pflaster) – detail.js
function haustuer(scene, ctx, { farbe = 0x6b4a2b, wand = 0xe8dccb } = {}) { D.altbauEntrance(scene, ctx, { doorColor: farbe, wall: wand }); D.silvesterDebris(scene, { n: 120, area: [6, 2.5], center: [0, 0, 1.4] }); }
// Silvester-Feuerwerk mit Leuchtspur + Funkenregen über der Häuserzeile
function feuerwerk(scene, ctx, n = 4) { D.fireworks(scene, { n: n + 1, z: [-24, -14], y: [12, 17], area: [-12, 12] }); }
function updFw() {}
function wagen(scene, ctx, pos = [3, 0, 1], rot = -0.4) { const v = W.van(0xffffff); v.position.set(...pos); v.rotation.y = rot; scene.add(v); return v; }

export const shots = {
  // 1a Tür springt auf, Uhr 2 Minuten, Geld fliegt
  hook: {
    setup(scene, ctx) { haustuer(scene, ctx); ctx.v = typ(); ctx.v.position.set(0.9, 0.15, 0.6); ctx.v.rotation.y = -0.5; scene.add(ctx.v); flyBills(ctx, scene, 12);
      ctx.uhr = W.clock(); ctx.uhr.scale.setScalar(0.6); ctx.uhr.position.set(-1.2, 2.5, 0); scene.add(ctx.uhr); tag(ctx, scene, 'tg', '180 € FÜR 2 MIN', 'yellow', 0.7, [0, 3.0, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'smug'); ctx.v.userData.armR.rotation.set(-1.2, 0, 0.3); ctx.door.userData.leaf.rotation.y = -ease(clamp01(p * 2 - 0.4)) * 1.6;
      ctx.uhr.userData.mh.rotation.z = -t * 6; updateBills(ctx, t, [-0.5, 3.2, -1], [0.9, 1.0, 0.6], 1.0, 1.2); W.popIn(ctx.tg, p * 3 - 0.3); camMove(cam, [0.6, 1.7, 6.2], [0.4, 1.7, 5.4], [0.2, 1.4, 0], [0.2, 1.5, 0], p); },
  },
  // 1b Nachts unterwegs: Wagen fährt, Einsatz-Zähler
  einsatz: {
    setup(scene, ctx) { D.silvesterStreet(scene, { z: -9 }); ctx.van = W.van(0xffffff); scene.add(ctx.van); ctx.scene = scene; feuerwerk(scene, ctx, 3); },
    update(t, d, cam, ctx) { const p = t / d; ctx.van.position.set(lerp(-6, 5, p), 0, -2); ctx.van.rotation.y = Math.PI / 2; updFw(ctx, t);
      const n = Math.min(8, 1 + Math.floor(p * 8)); if (ctx.ln !== n) { if (ctx.c) ctx.scene.remove(ctx.c); ctx.c = W.tag(`EINSATZ ${n}`, 'white', 0.6); ctx.scene.add(ctx.c); ctx.ln = n; } ctx.c.position.set(ctx.van.position.x, 3.2, -2);
      camMove(cam, [-3, 3.2, 10], [3, 3.2, 10], [-3, 2.0, -2], [3, 2.0, -2], p); },
  },
  // 2 Totale: sein Wagen in der Nacht, er winkt
  name: {
    setup(scene, ctx) { D.silvesterStreet(scene, { z: -8 }); wagen(scene, ctx, [1.6, 0, -1.5], -0.5); ctx.v = typ(); ctx.v.position.set(-0.6, 0, -0.5); scene.add(ctx.v); feuerwerk(scene, ctx, 4);
      tag(ctx, scene, 'tg', '🔑 SCHLÜSSELDIENST 24/7', 'yellow', 0.6, [0, 3.4, -1]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'happy'); ctx.v.userData.armR.rotation.z = -2.6 + Math.sin(t * 6) * 0.3; updFw(ctx, t); W.popIn(ctx.tg, p * 3 - 0.4);
      camMove(cam, [-4, 4.5, 10], [-1.5, 3.4, 8.5], [0.4, 1.4, -1.5], [0.4, 1.6, -1.5], p); },
  },
  // 3a Silvester 3 Uhr: Held kommt von der Party, Feuerwerk, Taschen leer
  silvester: {
    setup(scene, ctx) { haustuer(scene, ctx); ctx.h = held(); ctx.h.position.set(-0.3, 0.15, 0.9); scene.add(ctx.h); const hut = W.partyHat(0x9b59b6); hut.position.y = 2.25; ctx.h.add(hut); feuerwerk(scene, ctx, 4);
      tag(ctx, scene, 'a', 'SILVESTER · 3:00 UHR', 'white', 0.55, [0, 3.0, 0.3]); tag(ctx, scene, 'b', 'SCHLÜSSEL?', 'red', 0.65, [0.6, 2.45, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); W.face(ctx.h, p > 0.55 ? 'shock' : 'happy'); if (p > 0.55) pose.shrug(ctx.h, 1); else pose.walk(ctx.h, t, 0.6); updFw(ctx, t);
      W.popIn(ctx.a, p * 4); W.popIn(ctx.b, p * 3 - 1.6); camMove(cam, [0.6, 1.7, 5], [0.3, 1.6, 4.2], [0, 1.6, 0], [0, 1.5, 0], p); },
  },
  // 3b Drinnen: Schlüssel liegt auf dem Tisch
  schluessel: {
    setup(scene, ctx) { D.detailRoom(scene, { w: 8, d: 7 }); const tb = W.table(1.6); tb.position.set(0, 0, 0); scene.add(tb);
      ctx.k = new THREE.Group(); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.02, 6, 16), new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8, roughness: 0.3 })); ctx.k.add(ring); const bart = W.box(0.28, 0.05, 0.02, 0xd4af37); bart.position.x = 0.22; ctx.k.add(bart); ctx.k.rotation.x = -Math.PI / 2; ctx.k.scale.setScalar(2); ctx.k.position.set(0, 0.92, 0); scene.add(ctx.k);
      W.spotlight(scene, ctx.k); tag(ctx, scene, 'tg', 'SCHLÜSSEL: DRINNEN', 'red', 0.6, [0, 1.7, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.k.rotation.z = Math.sin(t * 2) * 0.1; W.popIn(ctx.tg, p * 3 - 0.4); camMove(cam, [0.8, 2.0, 3.2], [0.3, 1.7, 2.4], [0, 1.0, 0], [0, 1.1, 0], p); },
  },
  // 4a Anruf beim Schlüsseldienst
  anruf: {
    setup(scene, ctx) { haustuer(scene, ctx); ctx.h = held(); ctx.h.position.set(0, 0.15, 0.9); scene.add(ctx.h); ctx.ph = W.phone(); ctx.ph.scale.setScalar(0.2); ctx.h.userData.armR.add(ctx.ph); ctx.ph.position.set(0, -0.6, 0.1);
      tag(ctx, scene, 'tg', '☎ NOTDIENST', 'yellow', 0.6, [0.3, 2.7, 0.9]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); pose2.phoneUp(ctx.h, 1); W.face(ctx.h, 'sad'); W.popIn(ctx.tg, p * 3 - 0.3); camMove(cam, [0.6, 1.8, 5.4], [0.3, 1.8, 4.6], [0, 1.6, 0.9], [0, 1.7, 0.9], p); },
  },
  // 4b Preise an der Tür
  preis: {
    setup(scene, ctx) { haustuer(scene, ctx); ctx.v = typ(); ctx.v.position.set(1.0, 0.15, 0.7); ctx.v.rotation.y = -0.6; scene.add(ctx.v);
      tag(ctx, scene, 'a', 'TAGSÜBER ~100 €', 'yellow', 0.6, [0, 3.0, 0.3]); tag(ctx, scene, 'b', 'NACHTS BIS 180 €', 'red', 0.65, [0, 2.45, 0.3]); tag(ctx, scene, 'c', 'TÜR NUR ZUGEFALLEN', 'white', 0.45, [0, 0.6, 0.5]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'smug'); W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.2); W.popIn(ctx.c, p * 4 - 2.3); camMove(cam, [0.2, 1.7, 5.2], [0.1, 1.8, 4.6], [0, 1.6, 0], [0, 1.7, 0], p); },
  },
  // 5a Silvesternacht: acht Türen nacheinander, Zähler
  nacht: {
    setup(scene, ctx) { D.silvesterStreet(scene, { z: -9 }); ctx.scene = scene; ctx.tueren = []; for (let i = 0; i < 8; i++) { const g = new THREE.Group(); const w = W.box(1.8, 3, 0.3, [0xe8dccb, 0xd9e6f2, 0xf2d7b6, 0xe8d0d0][i % 4]); w.position.y = 1.5; g.add(w); const dr = W.door([0x6b4a2b, 0x1e88e5, 0xc62828, 0x2e7d32][i % 4]); dr.scale.setScalar(0.8); dr.position.z = 0.2; g.add(dr); g.userData.leaf = dr.userData.leaf; g.position.set(-7 + i * 2, 0, -1); scene.add(g); ctx.tueren.push(g); }
      feuerwerk(scene, ctx, 3); tag(ctx, scene, 'b', '× 180 €', 'yellow', 0.6, [0, 3.6, -1]); },
    update(t, d, cam, ctx) { const p = t / d; updFw(ctx, t); camMove(cam, [-6.5, 1.9, 6], [6.5, 1.9, 6], [-6.5, 1.6, -1], [6.5, 1.6, -1], p); const x = cam.position.x; ctx.tueren.forEach((g, i) => { g.userData.leaf.rotation.y = x > g.position.x ? -1.4 : 0; });
      const n = Math.min(8, ctx.tueren.filter((g) => x > g.position.x).length); if (ctx.ln !== n) { if (ctx.a) ctx.scene.remove(ctx.a); ctx.a = W.tag(`${n} TÜREN`, 'white', 0.65); ctx.scene.add(ctx.a); ctx.ln = n; } ctx.a.position.set(cam.position.x, 3.1, -1); ctx.b.position.x = cam.position.x; W.popIn(ctx.b, p * 3 - 0.5); },
  },
  // 5b Geldstapel: 1.440 € in einer Nacht
  stunden: {
    setup(scene, ctx) { D.silvesterStreet(scene, { z: -9 }); ctx.st = []; for (let i = 0; i < 8; i++) { const c = W.box(0.32, 1, 0.32, 0xffd400, { emissive: 0x7a5a00, emissiveIntensity: 0.4 }); c.position.set(-1.05 + i * 0.3, 0, 0); scene.add(c); ctx.st.push(c); } const m = W.moon(1.2); m.position.set(3, 7, -12); scene.add(m);
      tag(ctx, scene, 'a', '8 × 180 €', 'yellow', 0.6, [0, 2.9, 0]); tag(ctx, scene, 'b', '= 1.440 € IN 1 NACHT', 'green', 0.65, [0, 2.35, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.st.forEach((c, i) => { const h = Math.max(0.01, ease(clamp01(p * 3 - i * 0.2))) * (0.3 + i * 0.16); c.scale.y = h; c.position.y = h / 2; }); W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 4 - 1.8);
      camMove(cam, [0, 1.4, 4.6], [0, 1.6, 4.0], [0, 1.2, 0], [0, 1.5, 0], p); },
  },
  // 6a Kosten: Wagen, Sprit, Werkzeug, Werbung
  kosten: {
    setup(scene, ctx) { D.silvesterStreet(scene, { z: -9 }); wagen(scene, ctx, [0.6, 0, -1.2], -0.3); const kof = W.box(0.6, 0.35, 0.35, 0xd32f2f); kof.position.set(-1.0, 0.18, 0.4); scene.add(kof); const sb = W.signBoard('NOTDIENST 24/7', 'yellow'); sb.position.set(-0.6, 0, 0.6); scene.add(sb);
      tag(ctx, scene, 'a', '− AUTO + SPRIT', 'red', 0.5, [0, 3.2, -0.5]); tag(ctx, scene, 'b', '− WERKZEUG', 'red', 0.5, [0, 2.75, -0.5]); tag(ctx, scene, 'c', '− WERBUNG', 'red', 0.5, [0, 2.3, -0.5]); },
    update(t, d, cam, ctx) { const p = t / d; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.0); W.popIn(ctx.c, p * 4 - 1.8); camMove(cam, [0.4, 2.2, 7.6], [0.2, 2.3, 6.8], [0, 1.7, -0.5], [0, 1.8, -0.5], p); },
  },
  // 6b Nachtzuschlag für die Jungs, Rest für den Chef
  chef: {
    setup(scene, ctx) { D.silvesterStreet(scene, { z: -9 }); ctx.w = W.worker(); ctx.w.position.set(-0.8, 0, 0); ctx.w.rotation.y = 0.5; scene.add(ctx.w); ctx.v = typ(); ctx.v.position.set(0.8, 0, 0); ctx.v.rotation.y = -0.5; scene.add(ctx.v); flyBills(ctx, scene, 8);
      tag(ctx, scene, 'a', '− NACHTZUSCHLAG', 'red', 0.5, [-0.6, 2.8, 0]); tag(ctx, scene, 'b', 'REST = CHEF', 'green', 0.65, [0.5, 3.3, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.w); W.face(ctx.w, 'sad'); pose2.give(ctx.w, 0.6); pose.reset(ctx.v); W.face(ctx.v, 'smug'); pose.armsUp(ctx.v, 0.6, t); updateBills(ctx, t, [-0.8, 2.6, -0.6], [0.8, 2.4, -0.6], 1.0, 1.2);
      W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.8); camMove(cam, [0, 1.6, 4.6], [0, 1.7, 4.0], [0, 1.4, 0], [0, 1.6, 0], p); },
  },
  // 7a Nur zugezogen: Karte in den Spalt, Tür auf
  karte: {
    setup(scene, ctx) { haustuer(scene, ctx); ctx.v = typ(); ctx.v.position.set(0.9, 0.15, 0.55); ctx.v.rotation.y = -1.2; scene.add(ctx.v);
      ctx.k = W.box(0.02, 0.3, 0.2, 0x29b6f6); scene.add(ctx.k); tag(ctx, scene, 'a', 'NUR ZUGEZOGEN', 'white', 0.5, [0, 2.75, 0.3]); tag(ctx, scene, 'b', 'OHNE BOHREN', 'green', 0.6, [0, 2.25, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'smug'); ctx.v.userData.armR.rotation.set(-1.4, 0, 0.4); ctx.k.position.set(0.55, 1.15 + Math.sin(t * 10) * 0.05 * (p < 0.6 ? 1 : 0), lerp(0.15, -0.05, clamp01(p * 2)));
      ctx.door.userData.leaf.rotation.y = -ease(clamp01(p * 2.5 - 1.4)) * 1.3; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 3 - 1.6); camMove(cam, [1.4, 1.7, 4.8], [1.0, 1.7, 4.2], [0.3, 1.4, 0], [0.2, 1.5, 0], p); },
  },
  // 7b Die Uhr: eine Minute
  minute: {
    setup(scene, ctx) { haustuer(scene, ctx); ctx.uhr = W.clock(); ctx.uhr.position.set(0, 1.8, 0.6); scene.add(ctx.uhr); tag(ctx, scene, 'tg', 'OFT IN 1 MINUTE', 'yellow', 0.65, [0, 3.0, 0.6]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.uhr.userData.mh.rotation.z = -ease(clamp01(p)) * Math.PI * 2; ctx.uhr.rotation.z = Math.sin(t * 18) * 0.03; W.popIn(ctx.tg, p * 3 - 0.3); camMove(cam, [0, 1.9, 5.2], [0, 2.0, 4.6], [0, 2.0, 0.6], [0, 2.2, 0.6], p); },
  },
  // 7a Callcenter statt Schlosser: Leute mit Headset vermitteln den Auftrag
  callcenter: {
    setup(scene, ctx) { D.detailRoom(scene, { w: 10, d: 7, wall: 0xd9dde3, floor: 0x8a8f96, rug: 0x37474f, view: 'city' }); ctx.ag = [];
      for (let i = 0; i < 3; i++) { const dk = W.desk(); dk.position.set(-2.2 + i * 2.2, 0, 0.2); dk.rotation.y = Math.PI; scene.add(dk); const a = W.person({ shirt: [0x455a64, 0x6a1b9a, 0x1565c0][i], hat: 'hair', hair: [0x3a2a1e, 0xd8b26a, 0x111111][i] }); W.headset(a); W.pose2.sit(a); a.position.set(-2.2 + i * 2.2, 0, -0.75); a.rotation.y = 0; scene.add(a); ctx.ag.push(a); }
      ctx.ph = []; for (let i = 0; i < 4; i++) { const r = D.halo(0xff5252, 0.5, 0); r.position.set(-2.6 + i * 1.7, 2.3, -0.6); scene.add(r); ctx.ph.push(r); }
      tag(ctx, scene, 'a', '☎ NOTDIENST-NUMMER', 'yellow', 0.5, [0, 2.95, 0]); tag(ctx, scene, 'b', 'KEIN SCHLOSSER', 'red', 0.65, [0, 2.4, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.ag.forEach((a, i) => { a.userData.head.rotation.y = Math.sin(t * 2 + i) * 0.3; a.userData.armR.rotation.x = -1.2 + Math.sin(t * 7 + i) * 0.15; }); ctx.ph.forEach((r, i) => { r.material.opacity = (Math.sin(t * 9 + i * 1.7) > 0.4) ? 0.9 : 0; });
      W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 3 - 1.2); camMove(cam, [1.2, 2.0, 4.6], [-0.6, 1.9, 4.0], [0, 1.3, -0.6], [0, 1.4, -0.6], p); },
  },
  // 7b Und dann steht irgendwer vor deiner Tür (Jogginghose, ratlos)
  irgendwer: {
    setup(scene, ctx) { haustuer(scene, ctx); ctx.x = W.person({ shirt: 0x9e9e9e, pants: 0x616161, hat: 'cap', cap: 0xc62828 }); ctx.x.position.set(0.7, 0.15, 0.8); ctx.x.rotation.y = -0.3; scene.add(ctx.x); ctx.ph = W.phone(); ctx.ph.scale.setScalar(0.2); ctx.x.userData.armR.add(ctx.ph); ctx.ph.position.set(0, -0.6, 0.1);
      ctx.h = held(); ctx.h.position.set(-0.8, 0.15, 1.2); ctx.h.rotation.y = 0.6; scene.add(ctx.h); tag(ctx, scene, 'a', 'IRGENDWER', 'white', 0.6, [0.6, 2.95, 0.8]); tag(ctx, scene, 'b', 'GESCHICKT VOM CALLCENTER', 'red', 0.45, [0.2, 2.45, 0.8]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.x); W.face(ctx.x, 'neutral'); pose2.phoneUp(ctx.x, 0.6); ctx.x.userData.head.rotation.y = Math.sin(t * 1.5) * 0.5; pose.reset(ctx.h); W.face(ctx.h, 'shock'); pose.shrug(ctx.h, clamp01(p * 2 - 0.6));
      W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 3 - 1.3); camMove(cam, [0.8, 1.8, 5.6], [0.3, 1.8, 4.9], [0, 1.6, 0.6], [0, 1.7, 0.6], p); },
  },
  // 8 Extras: Nacht, Wochenende, Feiertag
  extras: {
    setup(scene, ctx) { haustuer(scene, ctx); ctx.v = typ(); ctx.v.position.set(1.0, 0.15, 0.7); ctx.v.rotation.y = -0.4; scene.add(ctx.v); feuerwerk(scene, ctx, 2);
      tag(ctx, scene, 'a', 'NACHT + €', 'yellow', 0.5, [-0.8, 2.9, 0.3]); tag(ctx, scene, 'b', 'WOCHENENDE + €', 'yellow', 0.5, [0.4, 2.45, 0.3]); tag(ctx, scene, 'c', 'FEIERTAG + €', 'yellow', 0.5, [-0.4, 2.0, 0.3]); tag(ctx, scene, 'd', 'ZUSCHLAGS-HÖLLE', 'red', 0.7, [0, 3.5, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'smug'); pose2.give(ctx.v, 1); updFw(ctx, t); W.popIn(ctx.a, p * 5 - 0.3); W.popIn(ctx.b, p * 5 - 1.3); W.popIn(ctx.c, p * 5 - 2.3); W.popIn(ctx.d, p * 5 - 3.4);
      camMove(cam, [0.2, 1.9, 5.6], [0.1, 2.0, 5.0], [0, 1.9, 0], [0, 2.0, 0], p); },
  },
  // 9 Bohren → neuer Zylinder
  zylinder: {
    setup(scene, ctx) { haustuer(scene, ctx); ctx.v = typ(); ctx.v.position.set(0.95, 0.15, 0.55); ctx.v.rotation.y = -1.3; scene.add(ctx.v);
      ctx.bohr = new THREE.Group(); ctx.bohr.add(W.box(0.3, 0.18, 0.12, 0x1565c0)); const sp = W.cyl(0.015, 0.015, 0.3, 0xbdbdbd, 6); sp.rotation.z = Math.PI / 2; sp.position.x = -0.28; ctx.bohr.add(sp); scene.add(ctx.bohr);
      ctx.zyl = W.cyl(0.06, 0.06, 0.12, 0xd4af37, 10, { emissive: 0x8a6d00, emissiveIntensity: 0.6 }); ctx.zyl.rotation.x = Math.PI / 2; scene.add(ctx.zyl); W.sparkles(scene, [0.45, 1.15, 0.1], 8, 0.25);
      tag(ctx, scene, 'a', 'BOHREN', 'white', 0.5, [0.3, 2.9, 0.3]); tag(ctx, scene, 'b', 'NEUER ZYLINDER + €€', 'red', 0.6, [0.3, 2.4, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'smug'); ctx.v.userData.armR.rotation.set(-1.5, 0, 0.3); ctx.bohr.position.set(0.75, 1.15, 0.15); ctx.bohr.rotation.x = Math.sin(t * 40) * 0.03;
      ctx.zyl.position.set(0.48, 1.15, lerp(0.8, 0.0, ease(clamp01(p * 2 - 0.9)))); ctx.zyl.visible = p > 0.45; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 3 - 1.4); camMove(cam, [1.2, 1.7, 4.8], [0.9, 1.7, 4.2], [0.4, 1.5, 0], [0.4, 1.6, 0], p); },
  },
  // 10 Pro-Tipp: Festpreis am Telefon + Ersatzschlüssel beim Nachbarn
  tipp: {
    setup(scene, ctx) { haustuer(scene, ctx); ctx.h = held(); ctx.h.position.set(-0.7, 0.15, 0.9); ctx.h.rotation.y = 0.5; scene.add(ctx.h); ctx.n = W.oldOwner(); ctx.n.position.set(0.8, 0.15, 0.9); ctx.n.rotation.y = -0.5; scene.add(ctx.n);
      ctx.k = W.box(0.2, 0.05, 0.02, 0xd4af37); scene.add(ctx.k); tag(ctx, scene, 'a', 'ANTI-ABZOCKE', 'yellow', 0.55, [0, 3.5, 0.6]); tag(ctx, scene, 'b', 'FESTPREIS AM TELEFON', 'green', 0.5, [0, 3.05, 0.6]); tag(ctx, scene, 'c', 'ERSATZSCHLÜSSEL BEIM NACHBARN', 'white', 0.42, [0, 2.65, 0.6]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); W.face(ctx.h, 'happy'); pose2.give(ctx.h, 1); pose.reset(ctx.n); W.face(ctx.n, 'happy'); pose2.give(ctx.n, 1); ctx.k.position.set(lerp(-0.4, 0.5, ease(clamp01(p * 2 - 0.8))), 1.35, 1.25);
      W.popIn(ctx.a, p * 4); W.popIn(ctx.b, p * 4 - 0.9); W.popIn(ctx.c, p * 4 - 2.1); camMove(cam, [0.2, 2.0, 6], [0.1, 2.1, 5.4], [0, 2.0, 0.6], [0, 2.1, 0.6], p); },
  },
  // 11 Plotwist: Hochsicherheits-Schloss, nur er kriegt es auf
  tresor: {
    setup(scene, ctx) { haustuer(scene, ctx, { farbe: 0x78909c }); ctx.locks = []; for (let i = 0; i < 9; i++) { const l = W.box(0.22, 0.14, 0.08, 0xd4af37, { emissive: 0x8a6d00, emissiveIntensity: 0.5 }); l.position.set(0.45 - (i % 3) * 0.32, 0.6 + Math.floor(i / 3) * 0.6, 0.05); scene.add(l); ctx.locks.push(l); }
      const kette = W.box(1.3, 0.06, 0.06, 0x9e9e9e); kette.position.set(0, 1.5, 0.1); kette.rotation.z = 0.5; scene.add(kette); const k2 = kette.clone(); k2.rotation.z = -0.5; scene.add(k2);
      ctx.v = typ(); ctx.v.position.set(1.15, 0.15, 0.7); ctx.v.rotation.y = -0.6; scene.add(ctx.v); W.sparkles(scene, [0, 1.3, 0.2], 10, 0.7); tag(ctx, scene, 'tg', 'NUR ER KRIEGT\'S AUF', 'red', 0.6, [0, 3.0, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.locks.forEach((l, i) => { l.visible = p * 12 > i; }); pose.reset(ctx.v); W.face(ctx.v, 'smug'); pose.armsUp(ctx.v, 0.5, t); W.popIn(ctx.tg, p * 3 - 1.2);
      camMove(cam, [0.4, 1.6, 4.4], [0.2, 1.7, 3.6], [0, 1.4, 0], [0, 1.5, 0], p); },
  },
  // 12 Pointe: jeden Abend vor deiner Tür – 180 €, ist ja Nacht
  jedenabend: {
    setup(scene, ctx) { haustuer(scene, ctx, { farbe: 0x78909c }); ctx.v = typ(); ctx.v.position.set(0.85, 0.15, 0.8); ctx.v.rotation.y = -0.5; scene.add(ctx.v); ctx.h = held(); ctx.h.position.set(-0.6, 0.15, 0.8); ctx.h.rotation.y = 0.5; scene.add(ctx.h);
      const m = W.moon(1.0); m.position.set(-3, 6.5, -6); scene.add(m); tag(ctx, scene, 'a', 'SOLL ICH AUFMACHEN?', 'white', 0.55, [0, 3.0, 0.6]); tag(ctx, scene, 'b', '180 € · IST JA NACHT', 'red', 0.65, [0, 2.45, 0.6]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'smug'); pose2.give(ctx.v, 1); pose.reset(ctx.h); W.face(ctx.h, p > 0.5 ? 'shock' : 'sad'); pose.shrug(ctx.h, clamp01(p * 2 - 0.8));
      W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 4 - 1.7); camMove(cam, [0.2, 1.8, 6.2], [0.1, 1.7, 5.4], [0, 1.7, 0.4], [0, 1.8, 0.4], p); },
  },
};
export const sky = { hook: 'night', einsatz: 'night', name: 'night', silvester: 'night', schluessel: 'indoor', anruf: 'night', preis: 'night', nacht: 'night', stunden: 'night', kosten: 'night', chef: 'night', karte: 'night', minute: 'night', callcenter: 'indoor', irgendwer: 'night', extras: 'night', zylinder: 'night', tipp: 'night', tresor: 'night', jedenabend: 'night' };
