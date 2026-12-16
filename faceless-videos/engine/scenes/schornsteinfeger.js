// 020 Schornsteinfeger – per Gesetz reinlassen und bezahlen. Plotwist: kehrt bis nach China, Anfahrt zahlst du.
import * as THREE from 'three';
import * as W from '../world.js';
import { flyBills, updateBills } from './_common.js';
import * as D from '../detail.js';
const { pose, pose2, camMove, clamp01, ease, lerp } = W;

function tag(ctx, scene, key, text, color, h, pos) { const t = W.tag(text, color, h); t.position.set(...pos); scene.add(t); ctx[key] = t; return t; }
// Schornsteinfeger: schwarz, Zylinder, goldene Knöpfe, Kugel + Bürste
function feger() { const p = W.person({ shirt: 0x15171a, pants: 0x15171a, hat: 'hair', hair: 0x15171a }); const hut = W.cyl(0.22, 0.22, 0.42, 0x0d0d0d, 14); hut.position.y = 0.48; const krempe = W.cyl(0.36, 0.36, 0.03, 0x0d0d0d, 14); krempe.position.y = 0.28; p.userData.head.add(hut); p.userData.head.add(krempe);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { const k = W.ball(0.035, 0xd4af37, 0, { emissive: 0x8a6d00, emissiveIntensity: 0.6 }); k.position.set(-0.1 + i * 0.2, 0.15 + j * 0.2, 0.19); p.userData.hip.add(k); }
  const seil = W.cyl(0.012, 0.012, 1.4, 0x333333, 4); seil.position.set(-0.45, 1.0, 0.1); p.add(seil); const kugel = W.ball(0.12, 0x222222, 1); kugel.position.set(-0.45, 0.3, 0.1); p.add(kugel); const bu = W.ball(0.16, 0x111111, 0); bu.scale.set(1, 0.5, 1); bu.position.set(-0.45, 1.75, 0.1); p.add(bu); W.face(p, 'happy'); return p; }
function held() { return W.person({ shirt: 0x3b82f6, hat: 'hair' }); }
function schornstein(h = 1.2) { const g = new THREE.Group(); const s = W.box(0.7, h, 0.7, 0xa1462e); s.position.y = h / 2; g.add(s); const k = W.box(0.8, 0.12, 0.8, 0x6d2a1a); k.position.y = h; g.add(k); const loch = W.box(0.5, 0.02, 0.5, 0x0a0a0a); loch.position.y = h + 0.07; g.add(loch); return g; }
// Dächerlandschaft: eigenes Ziegeldach mit Laufbrettern, Antenne, Tauben; dahinter Dachreihen mit Schornsteinen, Rauch, Gauben, Kirchturm (detail.js)
function dach(scene, ctx, { seed = 8, church = true, slate = false } = {}) { D.roofscape(scene, { z: -3, seed, church, slate }); ctx.sch = schornstein(1.1); ctx.sch.position.set(0.9, -0.2, 0); scene.add(ctx.sch); }
// Altbau-Eingang mit grüner Haustür, Briefkasten, Laterne (Darsteller stehen auf dem Gehweg, y = 0.15)
function haustuer(scene, ctx) { D.altbauEntrance(scene, ctx, { doorColor: 0x2e7d32, wall: 0xd9c2a6, number: '7' }); }
// Altbaustraße am Tag
function strasse(scene, o = {}) { D.altbauRow(scene, { z: -7, lit: 0.2, ...o }); }
export const shots = {
  // 1a Er steht vor deiner Tür – Tür geht auf
  hook: {
    setup(scene, ctx) { haustuer(scene, ctx); ctx.f = feger(); ctx.f.position.set(0.9, 0.15, 0.7); ctx.f.rotation.y = -0.4; scene.add(ctx.f); ctx.h = held(); ctx.h.position.set(-0.2, 0.15, -0.1); scene.add(ctx.h); tag(ctx, scene, 'tg', 'OB DU WILLST ODER NICHT', 'yellow', 0.6, [0, 3.0, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.door.userData.leaf.rotation.y = -ease(clamp01(p * 2)) * 1.5; pose.reset(ctx.f); W.face(ctx.f, 'smug'); ctx.f.userData.armR.rotation.z = -2.5 + Math.sin(t * 6) * 0.3; pose.reset(ctx.h); W.face(ctx.h, 'sad');
      W.popIn(ctx.tg, p * 3 - 0.3); camMove(cam, [0.4, 1.7, 5.4], [0.2, 1.7, 4.6], [0.2, 1.5, 0], [0.2, 1.6, 0], p); },
  },
  // 1b Paragraf + Geld
  gesetz: {
    setup(scene, ctx) { strasse(scene); ctx.f = feger(); scene.add(ctx.f); ctx.par = W.tag('§', 'white', 1.6); ctx.par.position.set(0, 2.9, -0.5); scene.add(ctx.par); flyBills(ctx, scene, 12); tag(ctx, scene, 'tg', 'PER GESETZ BEZAHLEN', 'green', 0.65, [0, 1.9, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.f); W.face(ctx.f, 'smug'); pose.armsUp(ctx.f, 0.7, t); updateBills(ctx, t, [-2, 4, -2], [0, 1.4, 0], 0.9, 1.4); W.popIn(ctx.par, p * 4); W.popIn(ctx.tg, p * 3 - 1.0);
      camMove(cam, [0.3, 1.6, 5.2], [0.2, 1.8, 4.4], [0, 1.6, 0], [0, 1.8, 0], p); },
  },
  // 2 Totale: auf dem Dach bei Sonnenuntergang
  name: {
    setup(scene, ctx) { dach(scene, ctx); ctx.f = feger(); ctx.f.position.set(-0.2, 0.1, 0); scene.add(ctx.f); W.birds(scene, 4, [0, 6, -8]); tag(ctx, scene, 'tg', 'SCHORNSTEINFEGER', 'yellow', 0.7, [0.3, 2.9, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.f); W.face(ctx.f, 'happy'); ctx.f.userData.armR.rotation.z = -2.6 + Math.sin(t * 6) * 0.3; W.popIn(ctx.tg, p * 3 - 0.4);
      camMove(cam, [-4, 3.5, 7], [-1.8, 2.4, 5.4], [0.3, 1.0, 0], [0.3, 1.2, 0], p); },
  },
  // 3a Zettel im Briefkasten
  zettel: {
    setup(scene, ctx) { haustuer(scene, ctx); const bk = W.box(0.6, 0.45, 0.3, 0xfdd835); bk.position.set(-1.4, 1.3, -0.02); scene.add(bk); ctx.z = W.paper(0.4, 0.5); ctx.z.position.set(-1.4, 1.5, 0.12); scene.add(ctx.z);
      tag(ctx, scene, 'a', 'DIENSTAG · 8:00', 'white', 0.55, [-0.8, 2.6, 0.2]); tag(ctx, scene, 'b', 'SCHORNSTEINFEGER', 'red', 0.5, [-0.8, 2.15, 0.2]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.z.position.y = 1.5 + ease(clamp01(p * 2)) * 0.2; W.popIn(ctx.a, p * 4 - 0.4); W.popIn(ctx.b, p * 4 - 1.4); camMove(cam, [-1.0, 1.7, 3.6], [-1.1, 1.8, 3.0], [-1.1, 1.7, 0], [-1.1, 1.8, 0], p); },
  },
  // 3b Nein sagen? Geht nicht.
  termin: {
    setup(scene, ctx) { haustuer(scene, ctx); ctx.h = held(); ctx.h.position.set(0, 0.15, 0.6); scene.add(ctx.h); tag(ctx, scene, 'a', 'NEIN SAGEN?', 'white', 0.55, [0, 3.0, 0.4]); tag(ctx, scene, 'b', 'GEHT NICHT', 'red', 0.7, [0, 2.45, 0.4]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); W.face(ctx.h, p > 0.5 ? 'angry' : 'neutral'); pose.shrug(ctx.h, clamp01(p * 2)); W.popIn(ctx.a, p * 4); W.popIn(ctx.b, p * 3 - 1.2); camMove(cam, [0.3, 1.7, 5.0], [0.2, 1.7, 4.3], [0, 1.6, 0.4], [0, 1.7, 0.4], p); },
  },
  // 4a Auf dem Dach: kehren, messen, prüfen
  kehren: {
    setup(scene, ctx) { dach(scene, ctx); ctx.f = feger(); ctx.f.position.set(0.0, 0.1, 0); ctx.f.rotation.y = -0.6; scene.add(ctx.f); ctx.kug = W.ball(0.12, 0x222222, 1); scene.add(ctx.kug); ctx.rauch = []; for (let i = 0; i < 6; i++) { const b = W.ball(0.12, 0x555555, 0, { transparent: true, opacity: 0.5 }); scene.add(b); ctx.rauch.push(b); }
      tag(ctx, scene, 'a', 'KEHREN', 'white', 0.5, [-0.5, 3.75, 0]); tag(ctx, scene, 'b', 'MESSEN', 'white', 0.5, [0.2, 3.35, 0]); tag(ctx, scene, 'c', 'PRÜFEN', 'white', 0.5, [0.9, 2.95, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.f); W.face(ctx.f, 'happy'); ctx.f.userData.armR.rotation.x = -1.2 + Math.sin(t * 6) * 0.3; ctx.kug.position.set(0.9, 0.9 + Math.sin(t * 6) * 0.4, 0); ctx.rauch.forEach((b, i) => { const k = (t * 0.4 + i / 6) % 1; b.position.set(0.9 + Math.sin(i + t) * 0.2, 1.0 + k * 1.6, 0); b.scale.setScalar(0.5 + k * 2); b.material.opacity = 0.5 * (1 - k); });
      W.popIn(ctx.a, p * 5 - 0.3); W.popIn(ctx.b, p * 5 - 1.2); W.popIn(ctx.c, p * 5 - 2.1); camMove(cam, [0.8, 2.0, 5.2], [0.5, 2.1, 4.6], [0.3, 1.9, 0], [0.3, 2.0, 0], p); },
  },
  // 4b Preis: Gas 30–70 € im Jahr
  preis: {
    setup(scene, ctx) { dach(scene, ctx); ctx.f = feger(); ctx.f.position.set(-0.2, 0.1, 0); scene.add(ctx.f); ctx.uhr = W.clock(); ctx.uhr.scale.setScalar(0.4); ctx.uhr.position.set(0.9, 1.9, 0.2); scene.add(ctx.uhr);
      tag(ctx, scene, 'a', 'GAS: 30–70 € IM JAHR', 'yellow', 0.6, [0.3, 3.2, 0]); tag(ctx, scene, 'b', 'KURZER BESUCH', 'white', 0.5, [0.3, 2.7, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.f); W.face(ctx.f, 'smug'); ctx.uhr.userData.mh.rotation.z = -t * 5; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.4); camMove(cam, [0.4, 1.8, 4.8], [0.3, 1.9, 4.2], [0.3, 1.6, 0], [0.3, 1.7, 0], p); },
  },
  // 5a Zwölf Häuser an einem Tag
  tag: {
    setup(scene, ctx) { scene.add(W.ground(400)); ctx.scene = scene; ctx.hs = []; for (let i = 0; i < 12; i++) { const h = W.house(); h.scale.setScalar(0.32); const s = schornstein(1.2); s.position.set(1.4, 7, 0); h.add(s); h.position.set(-8.8 + i * 3.2 * 0.5, 0, -3 - (i % 2) * 1.5); scene.add(h); ctx.hs.push(h); }
      ctx.f = feger(); scene.add(ctx.f); },
    update(t, d, cam, ctx) { const p = t / d; camMove(cam, [-6, 2.6, 5], [6, 2.6, 5], [-6, 1.6, -3], [6, 1.6, -3], p); const x = cam.position.x; ctx.f.position.set(x, 0, 0); ctx.f.rotation.y = Math.PI / 2; pose.reset(ctx.f); pose.walk(ctx.f, t, 1.2);
      const n = Math.max(1, Math.min(12, ctx.hs.filter((h) => h.position.x < x + 0.5).length)); if (ctx.ln !== n) { if (ctx.a) ctx.scene.remove(ctx.a); ctx.a = W.tag(`${n} HÄUSER`, 'white', 0.65); ctx.scene.add(ctx.a); ctx.ln = n; } ctx.a.position.set(x, 3.4, 0); },
  },
  // 5b 840 € an einem Tag
  summe: {
    setup(scene, ctx) { strasse(scene, { seed: 12 }); ctx.st = []; for (let i = 0; i < 6; i++) { const c = W.box(0.36, 1, 0.36, 0xffd400, { emissive: 0x7a5a00, emissiveIntensity: 0.4 }); c.position.set(-1.0 + i * 0.4, 0, 0); scene.add(c); ctx.st.push(c); }
      tag(ctx, scene, 'a', '12 × 70 €', 'yellow', 0.6, [0, 3.0, 0]); tag(ctx, scene, 'b', '= 840 € AN 1 TAG', 'green', 0.65, [0, 2.45, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.st.forEach((c, i) => { const h = Math.max(0.01, ease(clamp01(p * 3 - i * 0.25))) * (0.4 + i * 0.25); c.scale.y = h; c.position.y = h / 2; }); W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 4 - 1.8);
      camMove(cam, [0, 1.5, 4.8], [0, 1.7, 4.2], [0, 1.3, 0], [0, 1.6, 0], p); },
  },
  // 6a Kosten: Auto, Messgerät, Gesellen
  kosten: {
    setup(scene, ctx) { strasse(scene, { seed: 5, cars: false }); const c = W.car(0x212121); c.position.set(0.8, 0, -1.6); c.rotation.y = -0.4; scene.add(c); const mg = W.box(0.5, 0.35, 0.25, 0xfdd835); mg.position.set(-0.9, 0.18, 0.4); scene.add(mg); const disp = W.box(0.3, 0.15, 0.02, 0x9fd3ff, { emissive: 0x6fa8d8, emissiveIntensity: 0.8 }); disp.position.set(-0.9, 0.25, 0.53); scene.add(disp);
      ctx.g = W.person({ shirt: 0x15171a, pants: 0x15171a, hat: 'cap', cap: 0x15171a }); ctx.g.position.set(-1.4, 0, -0.6); scene.add(ctx.g);
      tag(ctx, scene, 'a', '− AUTO', 'red', 0.5, [0, 3.3, -0.4]); tag(ctx, scene, 'b', '− MESSGERÄTE', 'red', 0.5, [0, 2.85, -0.4]); tag(ctx, scene, 'c', '− LOHN GESELLEN', 'red', 0.5, [0, 2.4, -0.4]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.g); W.face(ctx.g, 'neutral'); W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.0); W.popIn(ctx.c, p * 4 - 1.8); camMove(cam, [0.3, 2.1, 6.2], [0.2, 2.2, 5.5], [0, 1.6, -0.4], [0, 1.7, -0.4], p); },
  },
  // 6b Rest für den Chef
  chef: {
    setup(scene, ctx) { strasse(scene, { seed: 7 }); ctx.f = feger(); scene.add(ctx.f); flyBills(ctx, scene, 10); tag(ctx, scene, 'tg', 'REST = CHEF', 'green', 0.7, [0, 3.0, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.f); W.face(ctx.f, 'smug'); pose.armsUp(ctx.f, 0.8, t); updateBills(ctx, t, [-2, 4, -2], [0, 1.5, 0], 0.9, 1.4); W.popIn(ctx.tg, p * 3 - 0.4); camMove(cam, [0.2, 1.6, 4.8], [0.1, 1.7, 4.2], [0, 1.6, 0], [0, 1.7, 0], p); },
  },
  // 7a Sieben Jahre: Jahreszähler
  sieben: {
    setup(scene, ctx) { strasse(scene, { seed: 3 }); ctx.scene = scene; ctx.f = feger(); ctx.f.position.set(0, 0, 0); scene.add(ctx.f); ctx.ring = []; for (let i = 0; i < 7; i++) { const b = W.box(0.25, 0.25, 0.05, 0xffd400, { emissive: 0x7a5a00, emissiveIntensity: 0.5 }); b.position.set(-0.9 + i * 0.3, 2.45, 0); scene.add(b); ctx.ring.push(b); } tag(ctx, scene, 'tg', '7 JAHRE BESTELLT', 'yellow', 0.65, [0, 3.4, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.f); W.face(ctx.f, 'smug'); const j = Math.min(7, Math.max(1, Math.ceil(p * 7.5))); ctx.ring.forEach((b, i) => { b.visible = i < j; }); if (ctx.lj !== j) { if (ctx.j) ctx.scene.remove(ctx.j); ctx.j = W.tag(`JAHR ${j}`, 'white', 0.55); ctx.j.position.set(0, 2.9, 0); ctx.scene.add(ctx.j); ctx.lj = j; }
      W.popIn(ctx.tg, p * 3 - 1.0); camMove(cam, [0.3, 1.8, 5.0], [0.2, 1.9, 4.4], [0, 1.9, 0], [0, 2.0, 0], p); },
  },
  // 7b Gleiche Kunden
  kunden: {
    setup(scene, ctx) { strasse(scene, { seed: 14 }); ctx.ks = []; for (let i = 0; i < 4; i++) { const k = W.person({ shirt: [0x3b82f6, 0x8e24aa, 0xfb8c00, 0x455a64][i], hat: 'hair' }); k.position.set(-1.5 + i * 1.0, 0, -1.5); scene.add(k); ctx.ks.push(k); } ctx.f = feger(); ctx.f.position.set(0, 0, 0.3); scene.add(ctx.f);
      tag(ctx, scene, 'tg', 'GLEICHE KUNDEN', 'green', 0.65, [0, 3.2, -0.5]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.ks.forEach((k, i) => { pose.reset(k); W.face(k, 'sad'); k.userData.armR.rotation.z = -2.4 + Math.sin(t * 5 + i) * 0.3; }); pose.reset(ctx.f); W.face(ctx.f, 'happy'); W.popIn(ctx.tg, p * 3 - 0.4); camMove(cam, [0.3, 2.0, 5.6], [0.2, 2.1, 5.0], [0, 1.5, -0.6], [0, 1.6, -0.6], p); },
  },
  // 8 Extras: Kaminofen, Feuerstättenschau, zweiter Schornstein
  extras: {
    setup(scene, ctx) { D.detailRoom(scene, { w: 9, d: 7, night: false, view: 'sky' }); const of = W.box(0.8, 1.1, 0.6, 0x263238); of.position.set(-0.8, 0.55, -1.2); scene.add(of); const feuer = W.box(0.5, 0.35, 0.02, 0xff6d00, { emissive: 0xff6d00, emissiveIntensity: 2 }); feuer.position.set(-0.8, 0.55, -0.89); scene.add(feuer); const rohr = W.cyl(0.1, 0.1, 1.9, 0x263238, 8); rohr.position.set(-0.8, 2.05, -1.2); scene.add(rohr);
      ctx.f = feger(); ctx.f.position.set(0.8, 0, -0.6); ctx.f.rotation.y = -0.4; scene.add(ctx.f); const pl = new THREE.PointLight(0xff8a3d, 6, 5); pl.position.set(-0.8, 0.8, -0.3); scene.add(pl);
      tag(ctx, scene, 'a', 'KAMINOFEN + €', 'yellow', 0.5, [-0.4, 2.0, -0.6]); tag(ctx, scene, 'b', 'FEUERSTÄTTENSCHAU + €', 'yellow', 0.45, [0, 2.45, -0.6]); tag(ctx, scene, 'c', '2. SCHORNSTEIN + €', 'yellow', 0.45, [0.2, 2.9, -0.6]); tag(ctx, scene, 'd', 'ALLES EXTRA', 'red', 0.7, [0, 3.45, -0.6]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.f); W.face(ctx.f, 'smug'); pose2.give(ctx.f, 1); W.popIn(ctx.a, p * 5 - 0.3); W.popIn(ctx.b, p * 5 - 1.3); W.popIn(ctx.c, p * 5 - 2.3); W.popIn(ctx.d, p * 5 - 3.4); camMove(cam, [0.2, 1.9, 5.0], [0.1, 2.0, 4.4], [0, 1.9, -0.6], [0, 2.0, -0.6], p); },
  },
  // 9 Freie Arbeiten: Wartung, Preis frei
  frei: {
    setup(scene, ctx) { D.detailRoom(scene, { w: 9, d: 7, wall: 0xdfe3e6, floor: 0x9da3a8, rug: 0x455a64, night: false, view: 'sky' }); const hz = W.box(0.9, 1.4, 0.6, 0xf5f5f5); hz.position.set(-0.5, 0.7, -1.4); scene.add(hz); const disp = W.box(0.3, 0.15, 0.02, 0x9fd3ff, { emissive: 0x6fa8d8, emissiveIntensity: 0.8 }); disp.position.set(-0.5, 1.1, -1.09); scene.add(disp);
      ctx.f = feger(); ctx.f.position.set(0.5, 0, -0.8); ctx.f.rotation.y = -0.8; scene.add(ctx.f); flyBills(ctx, scene, 6);
      tag(ctx, scene, 'a', 'WARTUNG + REINIGUNG', 'white', 0.5, [0, 2.75, -0.8]); tag(ctx, scene, 'b', 'PREIS SELBST BESTIMMT', 'green', 0.55, [0, 2.3, -0.8]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.f); W.face(ctx.f, 'smug'); ctx.f.userData.armR.rotation.x = -1.2 + Math.sin(t * 7) * 0.2; updateBills(ctx, t, [-0.5, 1.4, -1.2], [0.5, 1.5, -0.8], 1.0, 1.0); W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.4);
      camMove(cam, [0.3, 1.7, 3.8], [0.2, 1.8, 3.2], [0, 1.5, -0.8], [0, 1.6, -0.8], p); },
  },
  // 10 Pro-Tipp: anderer Betrieb, Preise vergleichen
  tipp: {
    setup(scene, ctx) { strasse(scene, { seed: 21 }); ctx.a1 = feger(); ctx.a1.position.set(-0.8, 0, 0); scene.add(ctx.a1); ctx.a2 = feger(); ctx.a2.position.set(0.8, 0, 0); scene.add(ctx.a2);
      tag(ctx, scene, 'p1', '€€€', 'red', 0.55, [-0.8, 2.6, 0]); tag(ctx, scene, 'p2', '€', 'green', 0.6, [0.8, 2.6, 0]); tag(ctx, scene, 'a', 'KLEINER HACK', 'yellow', 0.55, [0, 3.6, 0]); tag(ctx, scene, 'b', 'SEIT 2013: BETRIEB FREI WÄHLBAR', 'white', 0.38, [0, 3.15, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.a1); W.face(ctx.a1, 'smug'); pose.reset(ctx.a2); W.face(ctx.a2, 'happy'); W.popIn(ctx.a, p * 4); W.popIn(ctx.b, p * 4 - 0.8); W.popIn(ctx.p1, p * 4 - 1.8); W.popIn(ctx.p2, p * 4 - 2.4);
      camMove(cam, [0.2, 1.8, 5.4], [0.1, 1.9, 4.8], [0, 1.9, 0], [0, 2.0, 0], p); },
  },
  // 11 Plotwist: er rutscht den Schornstein runter … bis China
  china: {
    setup(scene, ctx) { scene.add(W.ground(300, 0x3e2723)); ctx.sch = []; for (let i = 0; i < 2; i++) { const s = W.box(1.2, 14, 1.2, 0x6d2a1a, { transparent: true, opacity: 0.35 }); s.position.set(0, 7 - i * 14, 0); scene.add(s); ctx.sch.push(s); }
      ctx.f = feger(); scene.add(ctx.f); ctx.erde = W.ball(3, 0x1e88e5, 2, { emissive: 0x0d47a1, emissiveIntensity: 0.3 }); ctx.erde.position.set(2.8, -1, -6); scene.add(ctx.erde); for (let i = 0; i < 5; i++) { const k = W.ball(0.9, 0x43a047, 1); const a = i * 1.3; k.position.set(2.8 + Math.cos(a) * 2.4, -1 + Math.sin(a) * 2.2, -4.6); k.scale.z = 0.3; scene.add(k); }
      ctx.li = new THREE.PointLight(0xffe0b2, 6, 12); scene.add(ctx.li); tag(ctx, scene, 'a', 'ZU GRÜNDLICH', 'yellow', 0.6, [0, 2.7, 1]); tag(ctx, scene, 'b', '↓ RICHTUNG CHINA', 'red', 0.6, [0, 2.2, 1]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.f.position.set(0, 4 - p * 10, 0); ctx.li.position.set(0, ctx.f.position.y + 1.5, 2.5); ctx.f.rotation.y = t * 3; pose.reset(ctx.f); pose.armsUp(ctx.f, 1, t); W.face(ctx.f, 'shock'); ctx.erde.rotation.y = t * 0.5;
      const y = ctx.f.position.y; ctx.a.position.y = y + 2.9; ctx.b.position.y = y + 2.4; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.2); camMove(cam, [0.2, y + 1.6, 5], [0.2, y + 1.6, 5], [0, y + 1.6, 0], [0, y + 1.6, 0], 0); },
  },
  // 11b In China: Leute gucken komisch, er zückt seinen Zettel „Dienstag, 8 Uhr“
  zettelchina: {
    setup(scene, ctx) { D.altbauRow(scene, { z: -7, lit: 0.9, seed: 27, colors: [0xd8b48a, 0xc98f6a, 0xe2c79a, 0xb87a5a] }); for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const l = W.ball(0.22, 0xe53935, 1, { emissive: 0xb71c1c, emissiveIntensity: 1.3 }); l.scale.y = 1.3; l.position.set(-4 + i, 3.4 + Math.sin(i) * 0.15 - r * 0.2, -2.5 - r * 2); scene.add(l); }
      ctx.f = feger(); ctx.f.position.set(0.2, 0, 0.4); scene.add(ctx.f); ctx.z = W.paper(0.45, 0.6); scene.add(ctx.z); ctx.ls = [];
      for (let i = 0; i < 3; i++) { const p = W.person({ shirt: [0x1e88e5, 0x43a047, 0x8e24aa][i], hat: 'hair', hair: 0x1a1a1a }); p.position.set([-1.3, 1.5, -0.4][i], 0, [0.2, -0.2, -1.6][i]); p.rotation.y = [0.7, -0.8, 0.2][i]; scene.add(p); ctx.ls.push(p); }
      tag(ctx, scene, 'a', 'DIENSTAG · 8:00', 'white', 0.6, [0.2, 3.2, 0.4]); tag(ctx, scene, 'b', 'ICH BIN DER SCHORNSTEINFEGER', 'yellow', 0.42, [0.2, 2.7, 0.4]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.f); W.face(ctx.f, 'smug'); const k = ease(clamp01(p * 2.5 - 0.3)); ctx.f.userData.armR.rotation.x = -1.5 * k; ctx.z.position.set(0.5, lerp(1.0, 1.75, k), 0.75); ctx.z.visible = k > 0.05;
      ctx.ls.forEach((l, i) => { pose.reset(l); W.face(l, p > 0.5 ? 'shock' : 'neutral'); l.userData.head.rotation.z = Math.sin(t * 2 + i) * 0.2; if (i === 1) pose.shrug(l, clamp01(p * 2 - 0.8)); });
      W.popIn(ctx.a, p * 4 - 1.0); W.popIn(ctx.b, p * 3 - 1.4); camMove(cam, [0.6, 1.8, 5.4], [0.3, 1.8, 4.7], [0.2, 1.6, 0], [0.2, 1.7, 0], p); },
  },
  // 12 Pointe: Er kommt in China raus, du kriegst die Rechnung
  rechnung: {
    setup(scene, ctx) { dach(scene, ctx, { seed: 31, church: false, slate: true }); ctx.lat = []; for (let i = 0; i < 5; i++) { const l = W.ball(0.22, 0xe53935, 1, { emissive: 0xb71c1c, emissiveIntensity: 1.2 }); l.scale.y = 1.3; l.position.set(-2 + i, 1.8 + (i % 2) * 0.3, -1.4); scene.add(l); ctx.lat.push(l); }
      ctx.f = feger(); scene.add(ctx.f); ctx.r = W.paper(0.5, 0.7); scene.add(ctx.r); tag(ctx, scene, 'c', 'CHINA', 'white', 0.45, [0.7, 3.45, -0.5]);
      tag(ctx, scene, 'a', 'ANFAHRT AUS CHINA: ZAHLST DU', 'red', 0.45, [0.7, 3.0, 0]); tag(ctx, scene, 'b', '+ GLÜCKSBRINGER-ZUSCHLAG', 'yellow', 0.45, [0.7, 2.55, 0]); },
    update(t, d, cam, ctx) { const p = t / d; const k = ease(clamp01(p * 2.5)); ctx.f.position.set(0.9, lerp(-0.4, 0.95, k), 0); pose.reset(ctx.f); W.face(ctx.f, 'smug'); ctx.f.userData.armR.rotation.z = -2.6 + Math.sin(t * 6) * 0.3; ctx.r.position.set(-0.2, 1.4, 0.4); ctx.r.visible = p > 0.4;
      ctx.lat.forEach((l, i) => { l.position.y = 1.8 + (i % 2) * 0.3 + Math.sin(t * 2 + i) * 0.05; }); W.popIn(ctx.c, p * 4); W.popIn(ctx.a, p * 4 - 1.2); W.popIn(ctx.b, p * 4 - 2.2); camMove(cam, [0.8, 2.1, 6.0], [0.6, 2.1, 5.4], [0.6, 1.9, 0], [0.6, 2.0, 0], p); },
  },
};
export const sky = { hook: 'day', gesetz: 'day', name: 'sunset', zettel: 'day', termin: 'day', kehren: 'sunset', preis: 'sunset', tag: 'day', summe: 'day', kosten: 'day', chef: 'day', sieben: 'day', kunden: 'day', extras: 'indoor', frei: 'indoor', tipp: 'day', china: 'night', zettelchina: 'day', rechnung: 'sunset' };
