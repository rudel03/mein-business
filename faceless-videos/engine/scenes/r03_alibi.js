// R03 Detektiv-Rätsel „Schnee-Alibi“ (eigenes Rätsel). Nacht, Schnee bis 22 Uhr, drei Nachbarn, drei Häuser, drei Autos.
// Beweis im Bild: Carls Auto ohne Schnee + frische Reifenspuren; Annas und Bens Autos verschneit; Bens Joggingspuren zugeschneit.
import * as THREE from 'three';
import * as W from '../world.js';
import * as D from '../detail.js';
import { tag } from './_auto.js';
const { pose, pose2, camMove, clamp01, ease, lerp } = W;

export const sky = new Proxy({}, { get: () => 'night' });

const HX = { anna: -7, ben: 0, carl: 7 };
const CAR = (n) => [HX[n] + 1.7, 0, 1.4];
function anna() { return W.person({ shirt: 0x8e24aa, pants: 0x37474f, hat: 'hair', hair: 0xd4a04c }); }
function ben() { const p = W.person({ shirt: 0x2e7d32, pants: 0x212121, hat: 'cap', cap: 0x2e7d32 }); return p; }
function carl() { return W.person({ shirt: 0x8a1c1c, pants: 0x263238, hat: 'hair', hair: 0x212121 }); }

function strasse(scene, ctx, { people = false } = {}) {
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), D.mat(0xeef3fa, D.TX.snow([40, 40]))); sg.rotation.x = -Math.PI / 2; sg.receiveShadow = true; scene.add(sg);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(200, 5), D.mat(0xd5dbe3, D.TX.snow([40, 1]))); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.01, 8.5); scene.add(road);
  const b = new D.Batch();
  for (const [n, hx] of Object.entries(HX)) { D.suburbHouse(b, scene, { x: hx, z: -3, w: 5.4, color: { anna: 0xf4efe6, ben: 0xd9e2ea, carl: 0xe9d7c1 }[n], lit: n === 'anna' ? 0.9 : 0.35, garage: false, scene, smoke: n !== 'ben' });
    D.hedge(b, hx - 3.4, hx - 1.2, 3.6, { snow: true }); D.mailbox(b, hx - 0.8, 3.9); }
  for (let i = 0; i < 10; i++) { const p = D.pine(1.4 + (i % 3) * 0.4, true); p.position.set(-24 + i * 5.3, 0, -13 - (i % 2) * 3); scene.add(p); }
  b.flush(scene);
  for (const x of [-10.5, -3.5]) { const l = D.streetLamp({ style: 'modern' }); l.position.set(x, 0, 5.8); l.rotation.y = Math.PI / 2; scene.add(l); }
  // Annas Fernseher-Schein im Fenster
  const tv = new THREE.PointLight(0x7fb6ff, 3, 4); tv.position.set(HX.anna - 1.8, 1.6, -2.2); scene.add(tv); ctx.tv = tv;
  // Autos: Anna + Ben verschneit, Carl schneefrei
  ctx.car = {}; for (const n of ['anna', 'ben', 'carl']) { const c = D.carDetail({ anna: 0x2f6fde, ben: 0x7cb342, carl: 0xd32f2f }[n], n !== 'carl'); c.position.set(...CAR(n)); c.rotation.y = Math.PI; scene.add(c); ctx.car[n] = c; }
  // Carls frische Reifenspuren von der Straße bis zum Auto
  for (const dx of [-0.85, 0.85]) { const tr = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 8.6), D.mat(0x6f767e)); tr.rotation.x = -Math.PI / 2; tr.position.set(CAR('carl')[0] + dx, 0.02, 5.8); scene.add(tr);
    for (let i = 0; i < 26; i++) { const r = W.box(0.26, 0.012, 0.06, 0x4f555c); r.position.set(CAR('carl')[0] + dx, 0.03, 1.8 + i * 0.32); scene.add(r); } }
  // Bens Joggingspuren: kaum noch zu sehen (zugeschneit)
  for (let i = 0; i < 14; i++) { const f = W.box(0.13, 0.01, 0.26, 0xe3e9f1); f.position.set(HX.ben - 0.6 + (i % 2) * 0.3, 0.015, 3.5 + i * 0.4); scene.add(f); }
  const mn = W.moon(4); mn.position.set(-30, 45, -90); scene.add(mn); const ml = new THREE.DirectionalLight(0xc8d6ff, 1.6); ml.position.set(-10, 20, 15); scene.add(ml); scene.add(new THREE.HemisphereLight(0x9fb4ff, 0x404060, 0.8));
  for (const n of ['anna', 'ben', 'carl']) { const l = new THREE.PointLight(0xfff0d0, 3, 7, 1.4); l.position.set(CAR(n)[0], 3.2, CAR(n)[2] + 1.5); scene.add(l); }
  if (people) { ctx.a = anna(); ctx.b = ben(); ctx.c = carl(); for (const [p, n] of [[ctx.a, 'anna'], [ctx.b, 'ben'], [ctx.c, 'carl']]) { p.position.set(HX[n] - 1.0, 0, 2.0); scene.add(p); } }
}
function trio(scene, ctx) { ctx.a = anna(); ctx.b = ben(); ctx.c = carl(); [ctx.a, ctx.b, ctx.c].forEach((p, i) => { p.position.set(-1.05 + i * 1.05, 0, 4.6); p.rotation.y = (1 - i) * 0.15; scene.add(p); }); }
function blaulicht(scene, ctx, at3) { ctx.bl = [new THREE.PointLight(0x2962ff, 0, 14), new THREE.PointLight(0xff1744, 0, 14)]; ctx.bl.forEach((l, i) => { l.position.set(at3[0] + (i ? 1.5 : -1.5), at3[1], at3[2]); scene.add(l); }); }
function updBlau(ctx, t) { if (!ctx.bl) return; const k = Math.floor(t * 4) % 2; ctx.bl[0].intensity = k ? 12 : 1; ctx.bl[1].intensity = k ? 1 : 12; }
const DIAG = [[13.5, 6.8, 15.5], [12.8, 6.5, 14.6], [3.5, 2.0, 0], [3.5, 2.0, 0]];
const HOOK_CAM = [[0, 2.3, 10.4], [0, 2.2, 9.6], [0, 1.8, 3.6], [0, 1.85, 3.6]];

export const shots = {
  // 1a Einbruch um Mitternacht – drei Nachbarn vor ihren Häusern, Blaulicht
  hook: {
    setup(scene, ctx) { tag(ctx, scene, 'lv', 'LEVEL 1/2', 'red', 0.45, [0, 4.45, 3.6]); strasse(scene, ctx); trio(scene, ctx); blaulicht(scene, ctx, [0, 2.5, 10]); tag(ctx, scene, 't', 'EINBRUCH · 0:00 UHR', 'white', 0.55, [0, 4.05, 3.6]); tag(ctx, scene, 'e', 'EINER LÜGT', 'red', 0.8, [0, 3.65, 3.6]); },
    update(t, d, cam, ctx) { W.popIn(ctx.lv, t * 4); const p = t / d; [ctx.a, ctx.b, ctx.c].forEach((x, i) => { pose.reset(x); W.face(x, ['neutral', 'neutral', 'smug'][i]); pose.idle(x, t + i); }); updBlau(ctx, t); W.popIn(ctx.t, p * 4 - 0.4); W.popIn(ctx.e, p * 4 - 1.3); camMove(cam, ...HOOK_CAM, p); },
  },
  // 1b Namen + „Beweis im Bild“
  drei: {
    setup(scene, ctx) { strasse(scene, ctx); trio(scene, ctx); blaulicht(scene, ctx, [0, 2.5, 10]); ['ANNA', 'BEN', 'CARL'].forEach((n, i) => tag(ctx, scene, 'n' + i, n, 'white', 0.5, [-1.05 + i * 1.05, 2.75, 4.6])); tag(ctx, scene, 'e', 'BEWEIS IM BILD', 'yellow', 0.65, [0, 4.0, 4.0]); },
    update(t, d, cam, ctx) { const p = t / d; [ctx.a, ctx.b, ctx.c].forEach((x, i) => { pose.reset(x); W.face(x, 'neutral'); pose.idle(x, t + i); W.popIn(ctx['n' + i], p * 5 - i * 0.5); }); updBlau(ctx, t); W.popIn(ctx.e, p * 4 - 2.2);
      camMove(cam, [0, 2.0, 8.6], [0, 2.4, 9.6], [0, 1.9, 3.6], [0, 2.1, 3.6], p); },
  },
  // 2 Hinweis: Schnee bis 22 Uhr – Totale der drei Häuser
  schnee: {
    setup(scene, ctx) { strasse(scene, ctx); ctx.sf = W.snowfall(scene, 500, 26, [0, 0, 2]); tag(ctx, scene, 't', 'HINWEIS', 'yellow', 0.6, [5, 6.7, 4]); tag(ctx, scene, 'e', 'SCHNEE BIS 22 UHR', 'white', 0.6, [5, 6.0, 4]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.sf.material.opacity = 0.9 * (1 - clamp01(p * 1.4 - 0.2)); W.popIn(ctx.t, p * 4 - 0.2); W.popIn(ctx.e, p * 4 - 0.9); camMove(cam, ...DIAG, p); },
  },
  // 3 Anna: Serien geschaut (TV-Licht im Fenster)
  anna: {
    setup(scene, ctx) { strasse(scene, ctx); ctx.p = anna(); ctx.p.position.set(HX.anna - 0.6, 0, 2.2); ctx.p.rotation.y = 0.2; scene.add(ctx.p); tag(ctx, scene, 't', 'ANNA', 'white', 0.65, [HX.anna, 3.6, 2.2]); tag(ctx, scene, 'e', 'SERIEN GESCHAUT', 'blue', 0.55, [HX.anna, 3.25, 2.2]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.p); W.face(ctx.p, 'happy'); pose.idle(ctx.p, t); ctx.p.userData.armR.rotation.set(-0.5, 0, 0.5); ctx.tv.intensity = 2.5 + Math.sin(t * 9) * 1.2 + Math.sin(t * 23) * 0.6; W.popIn(ctx.t, p * 4 - 0.2); W.popIn(ctx.e, p * 4 - 0.9);
      camMove(cam, [HX.anna + 0.6, 2.2, 7.6], [HX.anna + 0.5, 2.1, 6.8], [HX.anna + 0.4, 1.9, 0], [HX.anna + 0.4, 1.9, 0], p); },
  },
  // 4 Ben: 21 Uhr joggen, dann ins Bett
  ben: {
    setup(scene, ctx) { strasse(scene, ctx); ctx.p = ben(); ctx.p.position.set(HX.ben - 0.6, 0, 2.6); scene.add(ctx.p); tag(ctx, scene, 't', 'BEN', 'white', 0.65, [HX.ben, 3.6, 2.4]); tag(ctx, scene, 'e', '21 UHR JOGGEN', 'green', 0.55, [HX.ben, 3.25, 2.4]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.p); W.face(ctx.p, 'smug'); pose.walk(ctx.p, t * 1.4, 0.5); ctx.p.position.y = Math.abs(Math.sin(t * 7)) * 0.05; W.popIn(ctx.t, p * 4 - 0.2); W.popIn(ctx.e, p * 4 - 0.9);
      camMove(cam, [HX.ben + 0.4, 2.2, 7.8], [HX.ben + 0.3, 2.1, 7.0], [HX.ben + 0.3, 1.9, 0], [HX.ben + 0.3, 1.9, 0], p); },
  },
  // 5 Carl: seit 20 Uhr zu Hause – sein Auto steht direkt daneben (Hinweis fair im Bild)
  carl: {
    setup(scene, ctx) { strasse(scene, ctx); ctx.p = carl(); ctx.p.position.set(HX.carl - 0.5, 0, 2.6); ctx.p.rotation.y = 0.15; scene.add(ctx.p); tag(ctx, scene, 't', 'CARL', 'white', 0.65, [HX.carl, 3.7, 2.4]); tag(ctx, scene, 'e', 'SEIT 20 UHR ZU HAUSE', 'red', 0.5, [HX.carl, 3.35, 2.4]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.p); W.face(ctx.p, 'smug'); pose.idle(ctx.p, t); ctx.p.userData.armL.rotation.set(-0.2, 0, -0.5); ctx.p.userData.armR.rotation.set(-0.2, 0, 0.5); W.popIn(ctx.t, p * 4 - 0.2); W.popIn(ctx.e, p * 4 - 0.9);
      camMove(cam, [HX.carl + 0.7, 3.6, 9.4], [HX.carl + 0.6, 3.4, 8.6], [HX.carl + 0.6, 1.5, 1.2], [HX.carl + 0.6, 1.5, 1.2], p); },
  },
  // 6 Frage: Wer lügt? 5 Sekunden
  frage: {
    setup(scene, ctx) { strasse(scene, ctx, { people: true }); tag(ctx, scene, 't', 'WER LÜGT?', 'white', 0.75, [5, 6.8, 4]); tag(ctx, scene, 'e', '5 SEKUNDEN', 'red', 0.65, [5, 6.05, 4]); },
    update(t, d, cam, ctx) { const p = t / d; [ctx.a, ctx.b, ctx.c].forEach((x, i) => { pose.reset(x); pose.idle(x, t + i); }); W.popIn(ctx.t, p * 4 - 0.2); W.popIn(ctx.e, p * 4 - 1.0); camMove(cam, ...DIAG, p); },
  },
  // 7 Denkpause: Häuser + Autos unten, Namen oben, Mitte frei
  denk: {
    setup(scene, ctx) { strasse(scene, ctx, { people: true }); ['ANNA', 'BEN', 'CARL'].forEach((n, i) => tag(ctx, scene, 'n' + i, n, 'white', 0.5, [[HX.anna, HX.ben, HX.carl][i] + 1.7, 2.3, 1.4])); },
    update(t, d, cam, ctx) { const p = t / d; [ctx.a, ctx.b, ctx.c].forEach((x, i) => { pose.reset(x); pose.idle(x, t + i); W.popIn(ctx['n' + i], 1); }); camMove(cam, [13.6, 8.2, 15.4], [13.2, 8.0, 14.8], [5.0, 4.0, 0], [5.0, 4.0, 0], p); },
  },
  // 8 Ben? Falsch – um 21 Uhr schneite es noch, Spuren zugeschneit
  benspur: {
    setup(scene, ctx) { strasse(scene, ctx); ctx.p = ben(); ctx.p.position.set(HX.ben - 1.6, 0, 2.2); ctx.p.rotation.y = 0.4; scene.add(ctx.p); tag(ctx, scene, 'f', 'FALSCH', 'red', 0.8, [HX.ben - 0.3, 3.4, 3.0]); tag(ctx, scene, 'e', 'SPUREN ZUGESCHNEIT', 'white', 0.5, [HX.ben - 0.3, 3.0, 3.0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.p); W.face(ctx.p, 'happy'); pose.shrug(ctx.p, 0.8); W.popIn(ctx.f, p * 5 - 0.6); W.popIn(ctx.e, p * 4 - 1.8); camMove(cam, [HX.ben - 0.2, 3.6, 9.4], [HX.ben - 0.3, 3.3, 8.6], [HX.ben - 0.5, 1.0, 3.0], [HX.ben - 0.5, 1.1, 3.0], p); },
  },
  // 9a Carls Auto: kein Schnee auf dem Dach
  auto: {
    setup(scene, ctx) { strasse(scene, ctx); const [x, , z] = CAR('carl'); tag(ctx, scene, 't', 'CARLS AUTO', 'white', 0.55, [x, 3.0, z]); tag(ctx, scene, 'e', 'KEIN SCHNEE', 'red', 0.75, [x, 2.6, z]); },
    update(t, d, cam, ctx) { const p = t / d; const [x, , z] = CAR('carl'); W.popIn(ctx.t, p * 4 - 0.2); W.popIn(ctx.e, p * 4 - 1.0); camMove(cam, [x + 2.2, 4.4, z + 5.2], [x + 1.5, 4.0, z + 4.4], [x, 1.0, z], [x, 1.05, z], p); },
  },
  // 9b Frische Reifenspuren im Schnee (Tiefflug)
  reifen: {
    setup(scene, ctx) { strasse(scene, ctx); const [x, , z] = CAR('carl'); tag(ctx, scene, 't', 'FRISCHE', 'white', 0.55, [x, 2.4, z + 2]); tag(ctx, scene, 'e', 'REIFENSPUREN', 'yellow', 0.75, [x, 2.05, z + 2]); },
    update(t, d, cam, ctx) { const p = t / d; const [x, , z] = CAR('carl'); W.popIn(ctx.t, p * 4 - 0.4); W.popIn(ctx.e, p * 4 - 1.1); camMove(cam, [x + 0.3, 0.9, 10.5], [x + 0.2, 1.0, 7.6], [x, 0.3, z + 1], [x, 0.5, z], p); },
  },
  // 10a Vergleich: Bens Auto verschneit (hinten) – Carls schneefrei (vorne)
  vergleich: {
    setup(scene, ctx) { strasse(scene, ctx); const c = CAR('carl'), b = CAR('ben'); tag(ctx, scene, 't', 'SCHNEEFREI', 'red', 0.6, [c[0] - 0.9, 2.3, c[2]]); tag(ctx, scene, 'e', 'VERSCHNEIT', 'blue', 0.6, [b[0] + 1.6, 2.6, b[2]]); },
    update(t, d, cam, ctx) { const p = t / d; const c = CAR('carl'); W.popIn(ctx.e, p * 4 - 0.3); W.popIn(ctx.t, p * 4 - 1.2); camMove(cam, [c[0] + 4.5, 2.6, c[2] + 4.2], [c[0] + 4.0, 2.5, c[2] + 3.8], [c[0] - 2.6, 1.0, c[2]], [c[0] - 2.6, 1.05, c[2]], p); },
  },
  // 10b Richtig: Carl lügt – Blaulicht
  carl2: {
    setup(scene, ctx) { strasse(scene, ctx); ctx.p = carl(); ctx.p.position.set(HX.carl - 0.9, 0, 2.4); ctx.p.rotation.y = 0.15; scene.add(ctx.p); blaulicht(scene, ctx, [HX.carl, 2.5, 9]); tag(ctx, scene, 't', 'RICHTIG', 'green', 0.65, [HX.carl, 3.75, 2.4]); tag(ctx, scene, 'e', 'CARL LÜGT', 'red', 0.8, [HX.carl, 3.35, 2.4]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.p); W.face(ctx.p, 'shock'); pose.handsOnHead(ctx.p, ease(clamp01(p * 3 - 0.3))); updBlau(ctx, t); W.popIn(ctx.t, p * 4 - 0.2); W.popIn(ctx.e, p * 4 - 0.8);
      camMove(cam, [HX.carl + 0.3, 2.3, 7.4], [HX.carl + 0.2, 2.2, 6.4], [HX.carl, 1.8, 1.0], [HX.carl, 1.85, 1.0], p); },
  },
  // B1 Bonus-Frage: Wann kam Carl zurück?
  bonus: {
    setup(scene, ctx) { strasse(scene, ctx); const [x, , z] = CAR('carl'); tag(ctx, scene, 'f', 'LEVEL 2/2', 'red', 0.55, [x, 3.55, z]); tag(ctx, scene, 't', 'CARL KAM ZURÜCK …', 'white', 0.5, [x, 3.2, z]); tag(ctx, scene, 'e', 'VOR ODER NACH 22 UHR?', 'yellow', 0.6, [x, 2.85, z]); },
    update(t, d, cam, ctx) { const p = t / d; const [x, , z] = CAR('carl'); W.popIn(ctx.f, p * 5 - 0.1); W.popIn(ctx.t, p * 4 - 0.6); W.popIn(ctx.e, p * 3 - 1.3); camMove(cam, [x + 1.2, 4.2, z + 7.0], [x + 0.8, 3.9, z + 6.2], [x, 1.6, z], [x, 1.65, z], p); },
  },
  // B2 Denkpause Bonus: Regeln oben, Autos + Spuren unten, Mitte frei
  bonusDenk: {
    setup(scene, ctx) { strasse(scene, ctx); ['ANNA', 'BEN', 'CARL'].forEach((n, i) => tag(ctx, scene, 'n' + i, n, 'white', 0.45, [[HX.anna, HX.ben, HX.carl][i] + 1.7, 2.3, 1.4]));
      tag(ctx, scene, 't', 'CARL ZURÜCK?', 'white', 0.55, [7.0, 9.2, 2.0]); tag(ctx, scene, 'e', 'VOR ODER NACH 22 UHR?', 'yellow', 0.55, [7.0, 8.5, 2.0]); },
    update(t, d, cam, ctx) { const p = t / d; [0, 1, 2].forEach((i) => W.popIn(ctx['n' + i], 1)); W.popIn(ctx.t, 1); W.popIn(ctx.e, 1); camMove(cam, [13.6, 8.2, 15.4], [13.2, 8.0, 14.8], [5.0, 4.0, 0], [5.0, 4.0, 0], p); },
  },
  // B3 Bonus-Lösung: nach 22 Uhr – sonst wären die Reifenspuren zugeschneit
  bonusLsg: {
    setup(scene, ctx) { strasse(scene, ctx); const [x, , z] = CAR('carl'); tag(ctx, scene, 'f', 'NACH 22 UHR', 'green', 0.75, [x, 2.75, z + 2]); tag(ctx, scene, 'e', 'SPUREN NICHT ZUGESCHNEIT', 'white', 0.5, [x, 2.35, z + 2]); },
    update(t, d, cam, ctx) { const p = t / d; const [x, , z] = CAR('carl'); W.popIn(ctx.f, p * 4 - 0.2); W.popIn(ctx.e, p * 4 - 1.0); camMove(cam, [x - 0.3, 1.1, 10.8], [x - 0.2, 1.2, 8.2], [x, 0.4, z + 1], [x, 0.6, z], p); },
  },
  // 11a Aufruf: alle drei schauen in die Kamera
  cta: {
    setup(scene, ctx) { strasse(scene, ctx); trio(scene, ctx); blaulicht(scene, ctx, [0, 2.5, 10]); tag(ctx, scene, 't', 'BEIDE GELÖST?', 'white', 0.5, [0, 4.5, 3.6]); tag(ctx, scene, 'e', 'IN DIE KOMMENTARE', 'yellow', 0.6, [0, 4.15, 3.6]); },
    update(t, d, cam, ctx) { const p = t / d; [ctx.a, ctx.b, ctx.c].forEach((x, i) => { pose.reset(x); W.face(x, i === 2 ? 'sad' : 'happy'); pose.idle(x, t + i); }); ctx.a.userData.armR.rotation.z = 2.5 + Math.sin(t * 6) * 0.3; ctx.b.userData.armL.rotation.z = -2.5 - Math.sin(t * 6) * 0.3; updBlau(ctx, t);
      W.popIn(ctx.t, p * 4 - 0.2); W.popIn(ctx.e, p * 4 - 0.8); camMove(cam, [0, 2.1, 9.2], [0, 2.2, 9.8], [0, 1.85, 3.6], [0, 1.85, 3.6], p); },
  },
  // 11b Loop: zurück auf das Anfangsbild
  loop: {
    setup(scene, ctx) { strasse(scene, ctx); trio(scene, ctx); blaulicht(scene, ctx, [0, 2.5, 10]); },
    update(t, d, cam, ctx) { const p = t / d; [ctx.a, ctx.b, ctx.c].forEach((x, i) => { pose.reset(x); W.face(x, ['neutral', 'neutral', 'smug'][i]); pose.idle(x, t + i); }); updBlau(ctx, t); camMove(cam, [0, 4.0, 13], HOOK_CAM[0], [0, 2.4, 2], HOOK_CAM[2], p); },
  },
};
