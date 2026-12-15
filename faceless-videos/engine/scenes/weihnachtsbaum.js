// 016 Weihnachtsbaum-Verkäufer – 4 Wochen Saison auf dem Supermarkt-Parkplatz. Plotwist: klebt die Nadeln wieder dran und verkauft dir deinen alten Baum.
import * as THREE from 'three';
import * as W from '../world.js';
import { flyBills, updateBills } from './_common.js';
const { pose, pose2, camMove, clamp01, ease, lerp } = W;

const GRUEN = 0x2e7d32, BRAUN = 0x8d6e4a;
function tanne(s = 1, col = GRUEN, netz = false) { const g = new THREE.Group(); g.add(W.cyl(0.08 * s, 0.1 * s, 0.4 * s, 0x6d4c2e, 6)); g.children[0].position.y = 0.2 * s;
  for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry((netz ? 0.45 : 0.8 - i * 0.2) * s, (netz ? 1.0 : 0.9) * s, 8), new THREE.MeshStandardMaterial({ color: col, flatShading: true })); c.position.y = (0.6 + i * 0.5) * s; c.castShadow = true; g.add(c); }
  if (netz) { const n = new THREE.Mesh(new THREE.CylinderGeometry(0.2 * s, 0.5 * s, 1.9 * s, 8, 4, true), new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.5 })); n.position.y = 1.15 * s; g.add(n); }
  return g; }
function tag(ctx, scene, key, text, color, h, pos) { const t = W.tag(text, color, h); t.position.set(...pos); scene.add(t); ctx[key] = t; return t; }
function verkaeufer() { return W.person({ shirt: 0x1b5e20, pants: 0x2a2f38, hat: 'cap', cap: 0xd32f2f }); }
function mama() { return W.person({ shirt: 0xc2185b, pants: 0x37474f, hat: 'hair', hair: 0x8d6e63 }); }
function held() { return W.person(); }
// Verkaufsstand auf dem Parkplatz: Zaun, Baumreihen, Lichterkette, Schild
function stand(scene, ctx, { autos = true, schild = false } = {}) { scene.add(W.snowGround()); const p = W.parkingLot(60, 40); p.position.z = -8; scene.add(p);
  for (let i = -5; i <= 5; i++) { const pf = W.box(0.08, 1.1, 0.08, 0x8a5a33); pf.position.set(i * 0.9, 0.55, -3); scene.add(pf); }
  const latte = W.box(9.5, 0.08, 0.05, 0x8a5a33); latte.position.set(0, 0.95, -3); scene.add(latte);
  ctx.reihe = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) { const t = tanne(1 + ((i + r) % 3) * 0.12, GRUEN, r === 0 && i % 2 === 0); t.position.set(-3.8 + i * 1.1, 0, -4 - r * 1.3); t.rotation.z = 0.06 * Math.sin(i * 3 + r); scene.add(t); ctx.reihe.push(t); }
  const ls = W.lightString(10, [0xffe08a]); ls.position.set(0, 2.6, -3); scene.add(ls); const sc = W.signBoard('🎄 WEIHNACHTSBÄUME', 'green'); sc.scale.setScalar(1.3); sc.position.set(-1.8, 0, -2.6); scene.add(sc);
  W.snowfall(scene, 350, 24, [0, 0, -3]);
  if (autos) { const c1 = W.car(0x3b82f6); c1.position.set(6, 0, -10); scene.add(c1); const c2 = W.car(0xe53935); c2.position.set(-7, 0, -12); scene.add(c2); }
  const sm = W.box(18, 5, 6, 0xd7dbe0); sm.position.set(0, 2.5, -24); scene.add(sm); if (schild) { const st = W.tag('SUPERMARKT', 'white', 0.6); st.position.set(0, 4.4, -20.8); scene.add(st); } }

export const shots = {
  // 1a Verkäufer vor seinem Stand, Geld fliegt von den Bäumen in seine Tasche
  hook: {
    setup(scene, ctx) { stand(scene, ctx); ctx.v = verkaeufer(); ctx.v.position.set(0, 0, -1.2); scene.add(ctx.v); W.face(ctx.v, 'smug'); flyBills(ctx, scene, 14); tag(ctx, scene, 'tg', 'NUR 4 WOCHEN IM JAHR', 'yellow', 0.75, [0, 3.0, -1.2]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'smug'); ctx.v.userData.armR.rotation.x = -0.9; updateBills(ctx, t, [-2, 1.6, -4], [0.3, 1.1, -1.0], 0.8, 1.4); W.popIn(ctx.tg, p * 3 - 0.3);
      camMove(cam, [0.8, 1.5, 4.5], [0.2, 1.7, 3.2], [0, 1.5, -1.5], [0, 1.7, -1.5], p); },
  },
  // 1b Ein Kunde nach dem anderen: Baum raus, Schein rein, Kohle-Zähler
  stand: {
    setup(scene, ctx) { stand(scene, ctx); ctx.v = verkaeufer(); ctx.v.position.set(0.6, 0, -1.6); ctx.v.rotation.y = -0.7; scene.add(ctx.v); ctx.kunden = [];
      for (let i = 0; i < 4; i++) { const k = W.person({ shirt: [0x3b82f6, 0x8e24aa, 0xfb8c00, 0x455a64][i], hat: 'hair' }); scene.add(k); ctx.kunden.push(k); const tb = tanne(0.8, GRUEN, true); tb.rotation.z = Math.PI / 2.4; tb.position.set(0.3, 1.0, 0.2); k.add(tb); }
      ctx.scene = scene; },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); pose2.give(ctx.v, 1); W.face(ctx.v, 'happy');
      ctx.kunden.forEach((k, i) => { const k2 = (t * 0.45 + i / 4) % 1; k.position.set(lerp(-0.6, 4, k2), 0, lerp(-1.2, 1.5, k2)); k.rotation.y = 1.0; pose.reset(k); pose.walk(k, t + i, 0.9); W.face(k, 'happy'); });
      const n = Math.round(ease(clamp01(p)) * 1650); const s = n.toLocaleString('de-DE'); if (ctx.ls !== s) { if (ctx.c) ctx.scene.remove(ctx.c); ctx.c = W.tag(`+ ${s} €`, 'green', 0.75); ctx.c.position.set(0.6, 2.9, -1.6); ctx.scene.add(ctx.c); ctx.ls = s; }
      camMove(cam, [-2.5, 1.8, 4], [-1.6, 1.7, 3.2], [0.5, 1.3, -1], [0.6, 1.4, -1], p); },
  },
  // 2 Totale: Stand am Abend, Schnee, Lichter
  name: {
    setup(scene, ctx) { stand(scene, ctx); ctx.v = verkaeufer(); ctx.v.position.set(1.5, 0, -2.2); scene.add(ctx.v); W.walkers(scene, 4, [[-12, 0, -9], [12, 0, -9]]); tag(ctx, scene, 'tg', 'SAISONGESCHÄFT', 'yellow', 0.7, [0, 3.6, -3]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'happy'); ctx.v.userData.armR.rotation.z = -2.6 + Math.sin(t * 6) * 0.3; W.popIn(ctx.tg, p * 3 - 0.5);
      camMove(cam, [-6, 6, 9], [-2, 4.2, 7], [0, 1, -4], [0, 1.2, -4], p); },
  },
  // 3a Wohnzimmer: leere Ecke, Mama zeigt drauf
  mama: {
    setup(scene, ctx) { scene.add(W.ground(200, 0x9a9a9a)); scene.add(W.room(10, 8, 3.2, 0xf6e1c3, 0x8d6e63)); const s = W.sofa(0x8e2424); s.position.set(-2, 0, -2.6); scene.add(s);
      ctx.m = mama(); ctx.m.position.set(0.4, 0, -1); ctx.m.rotation.y = 0.7; scene.add(ctx.m); ctx.h = held(); ctx.h.position.set(-1.6, 0, -0.6); ctx.h.rotation.y = 0.4; scene.add(ctx.h);
      const leer = new THREE.Mesh(new THREE.RingGeometry(0.6, 0.7, 24), new THREE.MeshBasicMaterial({ color: 0xe53935 })); leer.rotation.x = -Math.PI / 2; leer.position.set(2.4, 0.03, -2.4); scene.add(leer);
      tag(ctx, scene, 'tg', 'BAUM. JETZT.', 'red', 0.7, [1.3, 2.4, -2.4]); tag(ctx, scene, 'dz', 'DEZEMBER', 'white', 0.5, [-1.6, 2.6, -0.6]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.m); W.face(ctx.m, 'angry'); ctx.m.userData.armR.rotation.set(-1.5, 0, 0.3); pose.reset(ctx.h); W.face(ctx.h, 'sad'); pose.shrug(ctx.h, clamp01(p * 2));
      W.popIn(ctx.dz, p * 4); W.popIn(ctx.tg, p * 3 - 0.6); camMove(cam, [0, 1.7, 5], [0.3, 1.6, 4.3], [0.4, 1.4, -1.5], [0.6, 1.3, -1.6], p); },
  },
  // 3b Auto fährt zum Supermarkt-Parkplatz
  fahrt: {
    setup(scene, ctx) { stand(scene, ctx, { autos: false, schild: true }); ctx.car = W.car(0xfdd835); scene.add(ctx.car); tag(ctx, scene, 'tg', 'SUPERMARKT-PARKPLATZ', 'white', 0.6, [0, 3.4, -3]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.car.position.set(3, 0, lerp(8, 0.5, ease(clamp01(p * 1.1)))); ctx.car.rotation.y = Math.PI; W.popIn(ctx.tg, p * 3 - 0.4);
      camMove(cam, [7, 2.2, 7], [5.5, 2.6, 5.5], [2, 1, 0], [0, 1.2, -3], p); },
  },
  // 4a Baum mit Maßband: Preis pro Meter
  meter: {
    setup(scene, ctx) { stand(scene, ctx); ctx.t = tanne(1.15); ctx.t.position.set(0, 0, 0); scene.add(ctx.t); ctx.lat = new THREE.Group(); for (let i = 0; i < 8; i++) { const s = W.box(0.08, 0.25, 0.08, i % 2 ? 0x111111 : 0xffd400); s.position.y = 0.125 + i * 0.25; ctx.lat.add(s); } ctx.lat.position.set(0.9, 0, 0.2); scene.add(ctx.lat);
      tag(ctx, scene, 'a', '25–33 € PRO METER', 'yellow', 0.65, [0, 3.0, 0]); tag(ctx, scene, 'b', '2 m = BIS 66 €', 'red', 0.65, [0, 2.45, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.lat.scale.y = ease(clamp01(p * 2.5)); W.popIn(ctx.a, p * 3 - 0.4); W.popIn(ctx.b, p * 3 - 1.4); camMove(cam, [0.4, 1.4, 4.4], [0.2, 1.5, 3.7], [0.2, 1.3, 0], [0.2, 1.5, 0], p); },
  },
  // 4b Januar: der teure Baum liegt neben der Mülltonne
  muell: {
    setup(scene, ctx) { scene.add(W.snowGround()); const h = W.house(); h.position.set(0, 0, -9); scene.add(h); ctx.t = tanne(0.9, BRAUN); ctx.t.rotation.z = Math.PI / 2; ctx.t.position.set(-0.6, 0.35, 0); scene.add(ctx.t);
      const b = W.bin(W.BIN.rest); b.position.set(0.7, 0, -0.5); scene.add(b); W.snowfall(scene, 200, 16); tag(ctx, scene, 'a', 'JANUAR', 'white', 0.6, [0, 2.6, 0]); tag(ctx, scene, 'b', '66 € IM MÜLL', 'red', 0.6, [0, 2.1, 0]); },
    update(t, d, cam, ctx) { const p = t / d; W.popIn(ctx.a, p * 4); W.popIn(ctx.b, p * 3 - 0.8); camMove(cam, [0.8, 2.3, 4.2], [0.4, 2.0, 3.5], [0.1, 0.6, 0], [0.1, 0.7, 0], p); },
  },
  // 5a Kasse: Zähler verkaufter Bäume
  kasse: {
    setup(scene, ctx) { stand(scene, ctx); ctx.scene = scene; ctx.v = verkaeufer(); ctx.v.position.set(0.8, 0, -0.8); ctx.v.rotation.y = -0.4; scene.add(ctx.v); const r = W.register(); r.position.set(-0.3, 0, -0.4); scene.add(r);
      flyBills(ctx, scene, 10); tag(ctx, scene, 'b', '× 55 €', 'yellow', 0.6, [0, 2.45, -0.6]); tag(ctx, scene, 'c', '= 1.650 € AN 1 TAG', 'green', 0.65, [0, 1.9, -0.6]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'smug'); updateBills(ctx, t, [-3, 2, -4], [-0.3, 1.1, -0.4], 1.1, 1.2);
      const n = Math.min(30, Math.round(ease(clamp01(p * 1.4)) * 30)); if (ctx.ln !== n) { if (ctx.a) ctx.scene.remove(ctx.a); ctx.a = W.tag(`${n} BÄUME`, 'white', 0.65); ctx.a.position.set(0, 3.0, -0.6); ctx.scene.add(ctx.a); ctx.ln = n; }
      W.popIn(ctx.b, p * 4 - 1.2); W.popIn(ctx.c, p * 4 - 2.2); camMove(cam, [0.4, 1.6, 4.6], [0.1, 1.7, 4.0], [0, 1.5, -0.6], [0, 1.6, -0.6], p); },
  },
  // 5b Vier Wochen: Kalenderblätter, Geldstapel wächst
  kalender: {
    setup(scene, ctx) { scene.add(W.snowGround()); ctx.w = []; for (let i = 0; i < 4; i++) { const t = W.tag(`WOCHE ${i + 1}`, 'white', 0.55); t.position.set(-0.9 + i * 0.6, 2.6 - (i % 2) * 0.35, 0); scene.add(t); ctx.w.push(t); }
      ctx.st = []; for (let i = 0; i < 4; i++) { const c = W.box(0.5, 1, 0.5, 0xffd400, { emissive: 0x7a5a00, emissiveIntensity: 0.4 }); c.position.set(-0.9 + i * 0.6, 0, 0); scene.add(c); ctx.st.push(c); }
      const tb = tanne(0.7); tb.position.set(1.8, 0, -1.2); scene.add(tb); W.snowfall(scene, 200, 12); tag(ctx, scene, 's', '× 4 WOCHEN', 'yellow', 0.7, [0, 3.35, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.w.forEach((w, i) => W.popIn(w, p * 6 - i)); ctx.st.forEach((c, i) => { const h = Math.max(0.01, ease(clamp01(p * 3 - i * 0.5))) * (0.5 + i * 0.35); c.scale.y = h; c.position.y = h / 2; }); W.popIn(ctx.s, (p - 0.65) * 5);
      camMove(cam, [0, 1.6, 5.2], [0, 1.8, 4.6], [0, 1.4, 0], [0, 1.7, 0], p); },
  },
  // 6a Einkauf beim Bauern: Feld, Bäume auf den Laster
  bauer: {
    setup(scene, ctx) { scene.add(W.snowGround()); for (let r = 0; r < 6; r++) for (let i = 0; i < 9; i++) { const t = tanne(0.6 + ((r * 7 + i) % 4) * 0.12); t.position.set(-6 + i * 1.5, 0, -3 - r * 1.6); scene.add(t); }
      ctx.b = W.oldOwner(); ctx.b.position.set(-0.8, 0, 0); ctx.b.rotation.y = 0.8; scene.add(ctx.b); const tr = W.truck(); tr.position.set(6, 0, -3.5); tr.rotation.y = Math.PI / 2; scene.add(tr);
      ctx.fl = tanne(0.7, GRUEN, true); scene.add(ctx.fl); tag(ctx, scene, 'tg', '− EINKAUF BEIM BAUERN', 'red', 0.6, [0, 3.0, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.b); pose2.give(ctx.b, 1); const k = (t * 0.7) % 1; ctx.fl.position.set(lerp(-0.4, 3.5, k), 1.0 + Math.sin(k * Math.PI) * 1.5, lerp(0.2, -2.5, k)); ctx.fl.rotation.z = Math.PI / 2;
      W.popIn(ctx.tg, p * 3 - 0.3); camMove(cam, [0.5, 2.0, 6.5], [0.2, 2.2, 5.6], [0.5, 1.2, -0.5], [0.5, 1.4, -0.5], p); },
  },
  // 6b Netzmaschine: Jungs am Netz, Standmiete
  netz: {
    setup(scene, ctx) { stand(scene, ctx, { autos: false }); ctx.w = W.worker(); ctx.w.position.set(-0.9, 0, 0); ctx.w.rotation.y = 1.2; scene.add(ctx.w);
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.55, 0.9, 12, 1, true), new THREE.MeshStandardMaterial({ color: 0xd32f2f, side: THREE.DoubleSide })); m.rotation.z = Math.PI / 2; m.position.set(0.2, 1.0, 0); scene.add(m); const fuss = W.box(0.3, 0.6, 0.3, 0x444444); fuss.position.set(0.2, 0.3, 0); scene.add(fuss);
      ctx.t = tanne(0.7, GRUEN); ctx.t.rotation.z = -Math.PI / 2; scene.add(ctx.t);
      tag(ctx, scene, 'a', '− STANDMIETE', 'red', 0.55, [0, 3.0, -0.4]); tag(ctx, scene, 'b', '− MIN. 13,90 €/STD', 'red', 0.55, [0, 2.5, -0.4]); tag(ctx, scene, 'c', 'REST = CHEF', 'green', 0.6, [0, 1.95, -0.4]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.w); W.face(ctx.w, 'sad'); pose2.carry(ctx.w, 0.8); const k = (t * 0.6) % 1; ctx.t.position.set(lerp(-0.6, 1.8, k), 1.0, 0); ctx.t.children.slice(1).forEach((c) => { c.material.wireframe = k > 0.5; });
      W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.1); W.popIn(ctx.c, p * 4 - 2.4); camMove(cam, [0.6, 1.6, 4.4], [0.3, 1.7, 3.8], [0.2, 1.4, 0], [0.2, 1.5, 0], p); },
  },
  // 7a Baum wächst im Zeitraffer, Jahreszähler
  wachsen: {
    setup(scene, ctx) { scene.add(W.ground(300)); ctx.scene = scene; ctx.t = tanne(1.3); scene.add(ctx.t); W.birds(scene, 3, [0, 7, -6]); tag(ctx, scene, 'tg', '8–12 JAHRE', 'yellow', 0.75, [0, 3.4, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.t.scale.setScalar(0.05 + ease(clamp01(p * 1.1)) * 0.95); const j = Math.min(12, Math.round(clamp01(p * 1.1) * 12)); if (ctx.lj !== j) { if (ctx.j) ctx.scene.remove(ctx.j); ctx.j = W.tag(`JAHR ${j}`, 'white', 0.55); ctx.j.position.set(0, 2.85, 0); ctx.scene.add(ctx.j); ctx.lj = j; }
      W.popIn(ctx.tg, p * 3 - 0.4); camMove(cam, [2.5, 1.2, 5], [1.6, 1.5, 4.4], [0, 1.2, 0], [0, 1.6, 0], p); },
  },
  // 7b Zack: Kunde reißt den Baum in 2 Minuten mit
  zack: {
    setup(scene, ctx) { stand(scene, ctx); ctx.k = W.person({ shirt: 0x8e24aa, hat: 'hair' }); scene.add(ctx.k); ctx.tb = tanne(0.8, GRUEN, true); ctx.tb.rotation.z = Math.PI / 2.3; ctx.tb.position.set(0.3, 1.0, 0.2); ctx.k.add(ctx.tb);
      ctx.uhr = W.clock(); ctx.uhr.position.set(-0.6, 2.2, -1.2); scene.add(ctx.uhr); tag(ctx, scene, 'tg', 'VERKAUFT IN 2 MIN', 'green', 0.6, [0.3, 3.0, -1]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.k.position.set(lerp(-1, 3.5, ease(p)), 0, lerp(-1.5, 1, p)); ctx.k.rotation.y = 1.1; pose.reset(ctx.k); pose.walk(ctx.k, t, 1.6); W.face(ctx.k, 'happy');
      ctx.uhr.userData.mh.rotation.z = -t * 8; ctx.uhr.userData.hh.rotation.z = -t * 0.7; ctx.uhr.rotation.z = Math.sin(t * 20) * 0.03; W.popIn(ctx.tg, p * 3 - 0.3); camMove(cam, [0, 1.6, 5], [0.6, 1.6, 4.4], [0.5, 1.4, -1], [1, 1.4, -0.6], p); },
  },
  // 8 Extras: Netz, Ständer, Lieferung – alles extra
  extras: {
    setup(scene, ctx) { stand(scene, ctx, { autos: false }); ctx.t = tanne(1, GRUEN, true); ctx.t.position.set(-0.7, 0.3, 0); scene.add(ctx.t); const fu = W.cyl(0.35, 0.4, 0.3, 0xb71c1c, 10); fu.position.set(-0.7, 0.15, 0); scene.add(fu);
      const v = W.van(0xffffff); v.position.set(2.2, 0, -1.5); v.rotation.y = -0.4; scene.add(v);
      tag(ctx, scene, 'a', 'NETZ + €', 'yellow', 0.5, [-1.0, 3.0, 0]); tag(ctx, scene, 'b', 'STÄNDER + €', 'yellow', 0.5, [-0.4, 0.9, 0.6]); tag(ctx, scene, 'c', 'LIEFERUNG + €', 'yellow', 0.5, [0.8, 2.5, -1.2]); tag(ctx, scene, 'd', 'ALLES EXTRA', 'red', 0.7, [0, 3.6, 0]); },
    update(t, d, cam, ctx) { const p = t / d; W.popIn(ctx.a, p * 5 - 0.3); W.popIn(ctx.b, p * 5 - 1.3); W.popIn(ctx.c, p * 5 - 2.3); W.popIn(ctx.d, p * 5 - 3.4); camMove(cam, [0.2, 1.8, 5.6], [0.1, 2.0, 5.0], [0, 1.6, -0.3], [0, 1.8, -0.3], p); },
  },
  // 9 Januar: braune Bäume am Straßenrand, er sammelt sie ein und kassiert
  januar: {
    setup(scene, ctx) { scene.add(W.snowGround()); for (let i = 0; i < 3; i++) { const h = W.house(); h.position.set(-9 + i * 9, 0, -10); scene.add(h); }
      ctx.tr = []; for (let i = 0; i < 6; i++) { const t = tanne(0.8, BRAUN); t.rotation.z = Math.PI / 2; t.position.set(-4 + i * 1.6, 0.3, -2.5); scene.add(t); ctx.tr.push(t); }
      ctx.v = verkaeufer(); scene.add(ctx.v); const van = W.van(0xffffff); van.position.set(5.5, 0, -0.5); van.rotation.y = Math.PI / 2; scene.add(van); flyBills(ctx, scene, 8);
      tag(ctx, scene, 'a', 'JANUAR: ABHOLUNG', 'white', 0.55, [0, 3.0, -1.5]); tag(ctx, scene, 'b', '= NOCHMAL KASSE', 'green', 0.65, [0, 2.45, -1.5]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.v.position.set(lerp(-4, 3.5, p), 0, -1.5); ctx.v.rotation.y = Math.PI / 2; pose.reset(ctx.v); pose.walk(ctx.v, t, 1); pose2.carry(ctx.v, 1); W.face(ctx.v, 'smug');
      ctx.tr.forEach((tr) => { tr.visible = tr.position.x > ctx.v.position.x; }); updateBills(ctx, t, [-3, 4, -8], [ctx.v.position.x, 1.3, -1.5], 0.9, 1);
      ctx.a.position.x = ctx.b.position.x = lerp(-1, 1.5, p); W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.3); camMove(cam, [-1, 1.9, 4.6], [1.5, 1.9, 4.4], [-1, 1.2, -1.8], [1.5, 1.2, -1.8], p); },
  },
  // 10 Pro-Tipp: Säge schneidet frische Scheibe, Baum trinkt im Eimer
  saege: {
    setup(scene, ctx) { scene.add(W.snowGround()); ctx.t = tanne(1.1); ctx.t.rotation.z = Math.PI / 2; ctx.t.position.set(0.4, 0.8, 0); scene.add(ctx.t);
      ctx.blatt = W.box(0.9, 0.18, 0.02, 0xbdbdbd); scene.add(ctx.blatt); ctx.sch = W.cyl(0.1, 0.1, 0.04, 0xe8c99a, 10); ctx.sch.rotation.z = Math.PI / 2; scene.add(ctx.sch);
      const ei = W.cyl(0.35, 0.3, 0.5, 0x1e88e5, 12); ei.position.set(-1.6, 0.25, 0.4); scene.add(ei); tag(ctx, scene, 'a', 'PRO-TIPP', 'yellow', 0.55, [0, 2.4, 0]); tag(ctx, scene, 'b', 'UNTEN FRISCH ABSÄGEN', 'green', 0.55, [0, 1.95, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.blatt.rotation.y = Math.PI / 2; ctx.blatt.position.set(0.36, 0.85 + Math.max(0, 0.2 - p * 0.5), Math.sin(t * 25) * 0.15); ctx.sch.position.set(0.42 + Math.max(0, p - 0.45) * 0.6, 0.8 - Math.max(0, p - 0.45) * 1.4, 0); ctx.sch.visible = p > 0.3;
      W.popIn(ctx.a, p * 4); W.popIn(ctx.b, p * 3 - 0.6); camMove(cam, [0.9, 1.5, 3.4], [0.6, 1.4, 2.8], [0.1, 0.9, 0], [0.2, 0.9, 0], p); },
  },
  // 11 Plotwist: Werkstatt, er klebt jede Nadel einzeln wieder dran
  kleben: {
    setup(scene, ctx) { scene.add(W.ground(200, 0x6d6d6d)); scene.add(W.room(9, 7, 3.0, 0xd7ccc8, 0x5d4a3a)); const lampe = new THREE.PointLight(0xfff1c4, 18, 8); lampe.position.set(0, 2.6, 0.5); scene.add(lampe);
      ctx.t = tanne(1.1, BRAUN); ctx.t.position.set(0, 0, -0.6); scene.add(ctx.t); ctx.v = verkaeufer(); ctx.v.position.set(0.9, 0, 0.2); ctx.v.rotation.y = -0.9; scene.add(ctx.v);
      ctx.pin = []; for (let i = 0; i < 26; i++) { const n = W.box(0.02, 0.02, 0.16, 0x2e7d32); scene.add(n); ctx.pin.push(n); }
      const tube = W.cyl(0.05, 0.05, 0.25, 0xffffff, 8); tube.position.set(1.3, 0.85, 0.2); scene.add(tube); tag(ctx, scene, 'a', 'JEDE NADEL EINZELN', 'yellow', 0.6, [0, 3.0, -0.6]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'smug'); ctx.v.userData.armR.rotation.set(-1.3 + Math.sin(t * 9) * 0.1, 0, 0.3);
      const k = ease(clamp01(p)); ctx.t.children.slice(1).forEach((c) => c.material.color.lerpColors(new THREE.Color(BRAUN), new THREE.Color(GRUEN), k));
      ctx.pin.forEach((n, i) => { const a = i * 2.4, h = 0.6 + (i / 26) * 1.4; const r = 0.85 - (i / 26) * 0.6; const g = clamp01(p * 1.3 - i / 30); n.position.set(Math.cos(a) * (r + (1 - g) * 0.8) * 1.1, h * 1.1 + (1 - g) * 0.5, -0.6 + Math.sin(a) * r); n.rotation.y = -a; n.visible = g > 0; });
      W.popIn(ctx.a, p * 3 - 0.3); camMove(cam, [1.4, 1.6, 3.6], [0.9, 1.5, 3.0], [0.2, 1.2, -0.5], [0.2, 1.3, -0.5], p); },
  },
  // 12 Pointe: Wohnzimmer, dein Baum vom letzten Jahr – 10 € teurer
  zurueck: {
    setup(scene, ctx) { scene.add(W.ground(200, 0x9a9a9a)); scene.add(W.room(10, 8, 3.2, 0xf6e1c3, 0x8d6e63)); const s = W.sofa(0x8e2424); s.position.set(-2, 0, -2.6); scene.add(s);
      const t = W.xmasTree(1.0); t.position.set(1.4, 0, -2.4); scene.add(t); ctx.m = mama(); ctx.m.position.set(-0.6, 0, -1); ctx.m.rotation.y = 0.6; scene.add(ctx.m); ctx.h = held(); ctx.h.position.set(0.3, 0, -0.3); ctx.h.rotation.y = 0.3; scene.add(ctx.h);
      tag(ctx, scene, 'a', 'DEIN BAUM VOM LETZTEN JAHR', 'white', 0.5, [0.8, 3.0, -2.2]); tag(ctx, scene, 'b', '+ 10 € INFLATION', 'red', 0.7, [0.8, 2.45, -2.2]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.m); W.face(ctx.m, 'happy'); pose.reset(ctx.h); W.face(ctx.h, p > 0.5 ? 'shock' : 'neutral'); if (p > 0.5) pose.shrug(ctx.h, 1);
      W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 4 - 1.6); camMove(cam, [0.2, 1.7, 5.2], [0.4, 1.6, 4.4], [0.6, 1.5, -1.8], [0.8, 1.6, -2], p); },
  },
};
export const sky = { hook: 'night', stand: 'night', name: 'night', mama: 'indoor', fahrt: 'night', meter: 'night', muell: 'day', kasse: 'night', kalender: 'night', bauer: 'day', netz: 'night', wachsen: 'day', zack: 'night', extras: 'night', januar: 'day', saege: 'day', kleben: 'indoor', zurueck: 'indoor' };
