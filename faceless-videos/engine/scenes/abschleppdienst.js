// 021 Abschleppdienst (Privatparkplatz) – Auto „legal entführt“, Lösegeld fast 600 €. Plotwist: schleppt sich selbst ab.
import * as THREE from 'three';
import * as W from '../world.js';
import * as D from '../detail.js';
import { flyBills, updateBills } from './_common.js';
import { tag, towTruck, blink, supermarketLot, towYard, towLoad, bedPose, TOW_START } from './_auto.js';
const { pose, pose2, camMove, clamp01, ease, lerp } = W;

function fahrer() { const p = W.person({ shirt: 0xff8f00, pants: 0x263238, hat: 'cap', cap: 0x263238 }); const v = W.box(0.62, 0.08, 0.34, 0xd4ff3a, { emissive: 0x9acd32, emissiveIntensity: 0.5 }); v.position.set(0, 0.35, 0); p.userData.hip.add(v); return p; }
function opfer() { return W.person({ shirt: 0x7e57c2, hat: 'hair', hair: 0x3e2723 }); }
function doener() { const g = new THREE.Group(); const c = W.cyl(0.1, 0.05, 0.32, 0xe0c08a, 8); g.add(c); const f = W.ball(0.09, 0x8bc34a, 0); f.position.y = 0.15; g.add(f); const fl = W.ball(0.07, 0x8d5524, 0); fl.position.set(0.03, 0.17, 0.02); g.add(fl); return g; }
function parkschein() { const g = new THREE.Group(); const p = W.box(0.9, 1.25, 0.02, 0xfffde7); g.add(p); const st = W.box(0.7, 0.12, 0.03, 0x1565c0); st.position.set(0, 0.45, 0); g.add(st); for (let i = 0; i < 4; i++) { const l = W.box(0.6, 0.03, 0.03, 0x9e9e9e); l.position.set(0, 0.2 - i * 0.14, 0); g.add(l); } return g; }
function kette() { const g = new THREE.Group(); for (let i = 0; i < 12; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.018, 6, 10), W.M(0xb0b6bc)); r.position.set(-0.7 + i * 0.12, 0, 0); r.rotation.y = i % 2 ? Math.PI / 2 : 0; g.add(r); } const lock = W.box(0.2, 0.25, 0.1, 0xd4af37); lock.position.set(0, -0.18, 0.05); g.add(lock); return g; }
function hauptAuto() { const c = D.carDetail(0x1d4f7a); return c; }

export const shots = {
  // 1a Auto wird auf den Abschleppwagen gezogen – „legal entführt“
  hook: {
    setup(scene, ctx) { supermarketLot(scene, { seed: 4 }); ctx.tt = towTruck(); ctx.tt.position.set(0.6, 0, 2.4 + TOW_START); ctx.tt.rotation.y = Math.PI; scene.add(ctx.tt); ctx.c = hauptAuto(); scene.add(ctx.c); towLoad(ctx.tt, ctx.c, 0); ctx.f = fahrer(); ctx.f.position.set(-1.9, 0, -0.5); ctx.f.rotation.y = 0.9; scene.add(ctx.f);
      tag(ctx, scene, 'a', 'LEGAL ENTFÜHRT', 'red', 0.65, [0.6, 3.9, -2.5]); },
    update(t, d, cam, ctx) { const p = t / d; towLoad(ctx.tt, ctx.c, clamp01(p * 1.12)); blink(ctx.tt, t); pose.reset(ctx.f); W.face(ctx.f, 'smug'); ctx.f.userData.armR.rotation.z = -1.2;
      W.popIn(ctx.a, p * 3 - 0.4); camMove(cam, [4.2, 2.6, 7.8], [3.0, 2.9, 6.2], [0.6, 1.0, -2.0], [0.6, 1.4, -3.4], p); },
  },
  // 1b Parkschein abgelaufen → fast 600 €
  schein: {
    setup(scene, ctx) { supermarketLot(scene, { seed: 9 }); ctx.ps = parkschein(); ctx.ps.position.set(0, 1.7, 0); scene.add(ctx.ps); ctx.uhr = W.clock(); ctx.uhr.scale.setScalar(0.3); ctx.uhr.position.set(0.75, 2.35, 0.05); scene.add(ctx.uhr);
      tag(ctx, scene, 'a', 'ABGELAUFEN', 'white', 0.5, [0, 2.75, 0.1]); tag(ctx, scene, 'b', 'FAST 600 €', 'red', 0.8, [0, 1.0, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.ps.rotation.z = Math.sin(t * 3) * 0.05; ctx.uhr.userData.mh.rotation.z = -t * 8; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 3 - 1.0); camMove(cam, [0.2, 1.8, 3.6], [0.1, 1.8, 3.0], [0, 1.7, 0], [0, 1.7, 0], p); },
  },
  // 2 Abschleppwagen fährt mit Blaulicht… äh Gelblicht über den Parkplatz
  name: {
    setup(scene, ctx) { supermarketLot(scene, { seed: 12, cars: 12 }); ctx.tt = towTruck(); ctx.tt.rotation.y = Math.PI / 2; scene.add(ctx.tt); ctx.c = hauptAuto(); ctx.c.rotation.y = Math.PI / 2; scene.add(ctx.c); ctx.f = fahrer(); ctx.f.scale.setScalar(0.9); scene.add(ctx.f);
      tag(ctx, scene, 'a', 'ABSCHLEPPDIENST', 'yellow', 0.65, [0, 4.4, 0]); tag(ctx, scene, 'b', 'TAXI ZUM HOF: ZAHLST DU', 'red', 0.45, [0, 3.85, 0]); },
    update(t, d, cam, ctx) { const p = t / d; const x = lerp(-5, 3, p); ctx.tt.position.set(x, 0, 0); ctx.c.position.set(x - 0.6, 1.15, 0); ctx.f.position.set(x + 2.6, 1.0, -0.3); ctx.f.rotation.y = Math.PI / 2; pose.reset(ctx.f); W.face(ctx.f, 'happy'); blink(ctx.tt, t);
      ctx.a.position.x = x; ctx.b.position.x = x; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 3 - 1.2); camMove(cam, [x - 1, 2.6, 9], [x + 1, 2.4, 8], [x, 1.8, 0], [x, 1.8, 0], p); },
  },
  // 3a Du holst nur schnell nen Döner
  doener: {
    setup(scene, ctx) { D.altbauRow(scene, { z: -6, lit: 0.4, seed: 18, cars: false }); const imb = W.box(3, 2.4, 0.2, 0xd84315); imb.position.set(0, 1.2, -1.4); scene.add(imb); const fe = W.box(2.2, 1.0, 0.05, 0xffe0b2, { emissive: 0xffcc80, emissiveIntensity: 0.9 }); fe.position.set(0, 1.5, -1.28); scene.add(fe);
      const spiess = W.cyl(0.18, 0.14, 0.7, 0x8d5524, 10); spiess.position.set(0.6, 1.5, -1.2); scene.add(spiess); ctx.sp = spiess; ctx.h = opfer(); scene.add(ctx.h); ctx.d = doener(); scene.add(ctx.d);
      tag(ctx, scene, 'a', 'NUR SCHNELL NEN DÖNER', 'yellow', 0.5, [0, 3.2, 0]); tag(ctx, scene, 'b', '3 MINUTEN', 'white', 0.45, [0, 2.7, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.sp.rotation.y = t * 2; const z = lerp(-0.6, 1.4, p); ctx.h.position.set(0, 0, z); pose.reset(ctx.h); pose.walk(ctx.h, t, 0.8); W.face(ctx.h, 'happy'); ctx.h.userData.armR.rotation.x = -1.2; ctx.d.position.set(0.3, 1.3, z + 0.35);
      W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.4); camMove(cam, [0.6, 1.7, 5.2], [0.3, 1.7, 4.6], [0, 1.5, 0.4], [0, 1.6, 0.8], p); },
  },
  // 3b Leere Parklücke, Döner fällt runter
  weg: {
    setup(scene, ctx) { supermarketLot(scene, { seed: 21, cars: 8 }); for (const x of [-2.6, 2.6]) { const c = D.carDetail(x < 0 ? 0xd8d8d8 : 0x8a1c1c); c.position.set(x, 0, -1); scene.add(c); } ctx.h = opfer(); ctx.h.position.set(0, 0, 0.8); scene.add(ctx.h); ctx.d = doener(); scene.add(ctx.d);
      const sg = W.signBoard('NUR KUNDEN · 90 MIN', 'red'); sg.position.set(-1.4, 0, -3.2); scene.add(sg); tag(ctx, scene, 'a', 'AUTO WEG', 'red', 0.8, [0, 3.0, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); W.face(ctx.h, 'shock'); pose.handsOnHead(ctx.h, clamp01(p * 3 - 0.6)); const k = clamp01(p * 3 - 0.6); ctx.d.position.set(0.35, Math.max(0.08, 1.3 - k * k * 3), 1.15); ctx.d.rotation.z = k * 2;
      W.popIn(ctx.a, p * 3 - 0.8); camMove(cam, [0, 2.6, 6.4], [0, 2.0, 5.2], [0, 1.0, -0.5], [0, 1.3, 0], p); },
  },
  // 4a Am Haken: 100–150 €
  haken: {
    setup(scene, ctx) { towYard(scene, { seed: 3 }); ctx.tt = towTruck(); ctx.tt.position.set(4.6 + TOW_START, 0, -1); ctx.tt.rotation.y = -Math.PI / 2; scene.add(ctx.tt); ctx.c = hauptAuto(); scene.add(ctx.c); towLoad(ctx.tt, ctx.c, 0);
      tag(ctx, scene, 'a', 'ABSCHLEPPEN', 'white', 0.5, [0.2, 3.9, -1]); tag(ctx, scene, 'b', '100–150 €', 'yellow', 0.75, [0.2, 3.35, -1]); },
    update(t, d, cam, ctx) { const p = t / d; blink(ctx.tt, t); towLoad(ctx.tt, ctx.c, clamp01(p * 1.08)); W.popIn(ctx.a, p * 4); W.popIn(ctx.b, p * 3 - 0.8);
      camMove(cam, [7.5, 2.8, 7.5], [6.2, 3.0, 6.6], [1.4, 1.2, -1], [0.0, 1.6, -1], p); },
  },
  // 4b Zuschläge + Standgeld-Zähler
  preis: {
    setup(scene, ctx) { towYard(scene, { seed: 8 }); ctx.scene = scene; ctx.c = hauptAuto(); ctx.c.position.set(0, 0, -1.2); ctx.c.rotation.y = 0.4; scene.add(ctx.c); ctx.m = W.moon ? W.moon(1.2) : null; if (ctx.m) { ctx.m.position.set(-4, 7, -14); scene.add(ctx.m); }
      tag(ctx, scene, 'a', '+ NACHT', 'red', 0.5, [-0.8, 3.4, 0]); tag(ctx, scene, 'b', '+ SONNTAG', 'red', 0.5, [0.8, 3.0, 0]); },
    update(t, d, cam, ctx) { const p = t / d; W.popIn(ctx.a, p * 5 - 0.2); W.popIn(ctx.b, p * 5 - 1.2); const n = Math.max(1, Math.min(5, Math.ceil((p - 0.45) * 10))); if (p > 0.45 && ctx.ln !== n) { if (ctx.s) ctx.scene.remove(ctx.s); ctx.s = W.tag(`STANDGELD: TAG ${n}`, 'yellow', 0.5); ctx.s.position.set(0, 2.5, 0.2); ctx.scene.add(ctx.s); ctx.ln = n; }
      camMove(cam, [0.4, 2.1, 6.4], [0.2, 2.2, 5.6], [0, 1.9, -0.6], [0, 2.0, -0.6], p); },
  },
  // 5a Sechs Autos an einem Samstag – Zähler über leeren Parkbuchten
  samstag: {
    setup(scene, ctx) { supermarketLot(scene, { seed: 30, cars: 0 }); ctx.scene = scene; ctx.cs = []; for (let i = 0; i < 6; i++) { const c = D.carDetail([0x2f3b4c, 0x8a1c1c, 0xd8d8d8, 0x1d4f7a, 0x3c3c3c, 0x6b7a4a][i]); c.userData.x0 = -6.5 + i * 2.6; c.position.set(c.userData.x0, 0, -1); scene.add(c); ctx.cs.push(c); } ctx.tt = towTruck(); scene.add(ctx.tt); ctx.uhr = W.clock(); ctx.uhr.scale.setScalar(0.45); ctx.uhr.position.set(0, 5.6, -1); scene.add(ctx.uhr); tag(ctx, scene, 'z', 'ZEITRAFFER', 'yellow', 0.4, [0, 4.4, -1]); },
    update(t, d, cam, ctx) { const p = t / d; const q = p * 6; const i = Math.min(5, Math.floor(q)); const f = q - i; const zT = -1 - TOW_START; blink(ctx.tt, t); ctx.uhr.userData.mh.rotation.z = -t * 20;
      // zustandslos (Standbilder springen direkt zu t): vorherige Autos weg, spätere stehen in ihrer Bucht, das aktuelle wird geladen
      ctx.cs.forEach((c, j) => { if (j === i) return; if (c.parent !== ctx.scene) { c.parent && c.parent.remove(c); ctx.scene.add(c); } c.position.set(c.userData.x0, 0, -1); c.rotation.set(0, 0, 0); c.visible = j > i; });
      const c = ctx.cs[i]; c.visible = true; const xi = c.userData.x0;
      if (f < 0.2) { ctx.tt.position.set(xi, 0, zT + (1 - W.ease(f / 0.2)) * 12); if (c.parent !== ctx.scene) { c.parent && c.parent.remove(c); ctx.scene.add(c); } c.position.set(xi, 0, -1); c.rotation.set(0, 0, 0); bedPose(ctx.tt, 0); ctx.tt.userData.cable.visible = false; }
      else if (f < 0.8) { ctx.tt.position.set(xi, 0, zT); towLoad(ctx.tt, c, (f - 0.2) / 0.6); }
      else { towLoad(ctx.tt, c, 1); ctx.tt.position.set(xi, 0, zT + W.ease((f - 0.8) / 0.2) * 16); }
      const n = i + (f >= 0.8 ? 1 : 0);
      if (ctx.ln !== n) { if (ctx.a) ctx.scene.remove(ctx.a); ctx.a = W.tag(`SAMSTAG: ${n} ${n === 1 ? 'AUTO' : 'AUTOS'}`, 'white', 0.6); ctx.scene.add(ctx.a); ctx.ln = n; } ctx.a.position.set(0, 3.4, -1); camMove(cam, [0, 12, 21], [0, 12.5, 21.5], [0, 0.5, 0], [0, 0.5, 0], p); },
  },
  // 5b 6 × 250 € = 1.500 €
  summe: {
    setup(scene, ctx) { towYard(scene, { seed: 11 }); ctx.st = []; for (let i = 0; i < 6; i++) { const c = W.box(0.36, 1, 0.36, 0xffd400, { emissive: 0x7a5a00, emissiveIntensity: 0.4 }); c.position.set(-1.0 + i * 0.4, 0, 0); scene.add(c); ctx.st.push(c); }
      tag(ctx, scene, 'a', '6 × 250 €', 'yellow', 0.6, [0, 3.0, 0]); tag(ctx, scene, 'b', '= 1.500 € AN 1 SAMSTAG', 'green', 0.55, [0, 2.45, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.st.forEach((c, i) => { const h = Math.max(0.01, ease(clamp01(p * 3 - i * 0.25))) * (0.4 + i * 0.25); c.scale.y = h; c.position.y = h / 2; }); W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 4 - 1.8);
      camMove(cam, [0, 1.5, 4.8], [0, 1.7, 4.2], [0, 1.3, 0], [0, 1.6, 0], p); },
  },
  // 6a Kosten
  kosten: {
    setup(scene, ctx) { towYard(scene, { seed: 14 }); ctx.tt = towTruck(0xe0a800); ctx.tt.position.set(1.2, 0, -2); ctx.tt.rotation.y = -0.5; scene.add(ctx.tt); const pz = W.cyl(0.4, 0.4, 1.0, 0xc62828, 10); pz.position.set(-1.6, 0.5, 0); scene.add(pz);
      tag(ctx, scene, 'a', '− ABSCHLEPPWAGEN', 'red', 0.45, [0, 4.1, -0.5]); tag(ctx, scene, 'b', '− SPRIT', 'red', 0.45, [0, 3.65, -0.5]); tag(ctx, scene, 'c', '− VERSICHERUNG', 'red', 0.45, [0, 3.2, -0.5]); tag(ctx, scene, 'e', '− HOF', 'red', 0.45, [0, 2.75, -0.5]); },
    update(t, d, cam, ctx) { const p = t / d; blink(ctx.tt, t); W.popIn(ctx.a, p * 5 - 0.2); W.popIn(ctx.b, p * 5 - 1.0); W.popIn(ctx.c, p * 5 - 1.8); W.popIn(ctx.e, p * 5 - 2.6); camMove(cam, [0.6, 2.6, 8], [0.3, 2.8, 7], [0, 2.2, -1], [0, 2.4, -1], p); },
  },
  // 6b Rest = Chef (im Container-Büro)
  chef: {
    setup(scene, ctx) { towYard(scene, { seed: 2 }); ctx.ch = W.suitGuy ? W.suitGuy() : fahrer(); ctx.ch.position.set(0, 0, 0); scene.add(ctx.ch); flyBills(ctx, scene, 10); tag(ctx, scene, 'tg', 'REST = CHEF', 'green', 0.7, [0, 3.0, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.ch); W.face(ctx.ch, 'smug'); pose.armsUp(ctx.ch, 0.8, t); updateBills(ctx, t, [-2, 4, -2], [0, 1.5, 0], 0.9, 1.4); W.popIn(ctx.tg, p * 3 - 0.4); camMove(cam, [0.2, 1.6, 4.8], [0.1, 1.7, 4.2], [0, 1.6, 0], [0, 1.7, 0], p); },
  },
  // 7a Auto hinter Zaun, Kette + Schloss
  hof: {
    setup(scene, ctx) { towYard(scene, { seed: 19 }); ctx.c = hauptAuto(); ctx.c.position.set(0, 0, -14); ctx.c.rotation.y = Math.PI / 2; scene.add(ctx.c); const gate = W.box(4, 2.3, 0.06, 0x9aa3ad, { transparent: true, opacity: 0.55 }); gate.position.set(0, 1.15, -11.9); scene.add(gate); ctx.k = kette(); ctx.k.position.set(0, 1.3, -11.8); scene.add(ctx.k);
      ctx.h = opfer(); ctx.h.position.set(-1.1, 0, -10.9); ctx.h.rotation.y = Math.PI + 0.3; scene.add(ctx.h); tag(ctx, scene, 'a', 'ERST ZAHLEN', 'red', 0.7, [0, 3.3, -11.5]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); ctx.h.userData.armR.rotation.x = -2.4 + Math.sin(t * 8) * 0.2; ctx.h.userData.armL.rotation.x = -2.4 + Math.cos(t * 8) * 0.2; ctx.k.rotation.z = Math.sin(t * 8) * 0.05; W.popIn(ctx.a, p * 3 - 0.6);
      camMove(cam, [1.8, 2.0, -6.6], [1.4, 1.9, -7.4], [0, 1.3, -12.5], [0, 1.4, -12.5], p); },
  },
  // 7b BGH: dein Auto = sein Pfand
  pfand: {
    setup(scene, ctx) { towYard(scene, { seed: 23 }); ctx.ch = fahrer(); scene.add(ctx.ch); ctx.key = W.box(0.08, 0.3, 0.02, 0xd4af37); scene.add(ctx.key); ctx.par = W.tag('§', 'white', 1.4); ctx.par.position.set(-1.2, 2.8, -0.4); scene.add(ctx.par);
      tag(ctx, scene, 'a', 'BUNDESGERICHTSHOF: OK', 'white', 0.45, [0.4, 3.5, 0]); tag(ctx, scene, 'b', 'DEIN AUTO = SEIN PFAND', 'yellow', 0.55, [0.2, 2.25, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.ch); W.face(ctx.ch, 'smug'); ctx.ch.userData.armR.rotation.z = -2.6; ctx.key.position.set(0.55, 2.2 + Math.sin(t * 4) * 0.05, 0.1); ctx.key.rotation.z = Math.sin(t * 6) * 0.4; W.popIn(ctx.par, p * 4); W.popIn(ctx.a, p * 4 - 0.6); W.popIn(ctx.b, p * 3 - 1.4);
      camMove(cam, [0.3, 1.8, 5.0], [0.2, 1.9, 4.3], [0, 1.8, 0], [0, 1.9, 0], p); },
  },
  // 8 Gnadenfrist? 0 Minuten – Uhr läuft ab, Wagen steht schon da
  sofort: {
    setup(scene, ctx) { supermarketLot(scene, { seed: 33 }); ctx.scene = scene; ctx.c = hauptAuto(); ctx.c.position.set(0, 0, -1); scene.add(ctx.c); ctx.uhr = W.clock(); ctx.uhr.scale.setScalar(0.5); ctx.uhr.position.set(0, 2.6, 0); scene.add(ctx.uhr); ctx.tt = towTruck(); ctx.tt.rotation.y = -Math.PI / 2; scene.add(ctx.tt);
      tag(ctx, scene, 'a', 'GNADENFRIST: 0 MIN', 'red', 0.6, [0, 3.7, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.uhr.userData.mh.rotation.z = -t * 12; ctx.tt.position.set(lerp(14, 4.6, ease(clamp01(p * 2.5 - 0.4))), 0, -1); blink(ctx.tt, t); W.popIn(ctx.a, p * 4 - 0.8); camMove(cam, [0.8, 2.4, 7], [1.2, 2.4, 6.4], [1, 1.6, -1], [1.6, 1.6, -1], p); },
  },
  // 9 Aufschläge
  extras: {
    setup(scene, ctx) { towYard(scene, { seed: 27 }); const of = W.box(6, 2.8, 2.4, 0x607d8b); of.position.set(0, 1.4, -2.5); scene.add(of); ctx.ch = fahrer(); ctx.ch.position.set(0, 0, 0); scene.add(ctx.ch); ctx.p = W.paper(0.6, 0.85); scene.add(ctx.p);
      tag(ctx, scene, 'a', 'NACHTS +', 'red', 0.5, [-0.9, 3.9, 0]); tag(ctx, scene, 'b', 'SONNTAGS +', 'red', 0.5, [0.9, 3.45, 0]); tag(ctx, scene, 'c', 'HALTER SUCHEN +', 'red', 0.5, [0, 3.0, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.ch); W.face(ctx.ch, 'smug'); pose2.give(ctx.ch, 1); ctx.p.position.set(0.2, 1.3, 0.6); ctx.p.rotation.x = -0.3; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.0); W.popIn(ctx.c, p * 4 - 2.0);
      camMove(cam, [0.3, 2.0, 5.6], [0.2, 2.1, 4.9], [0, 2.1, 0], [0, 2.2, 0], p); },
  },
  // 10 Tipp: Schild + Rechnung fotografieren, nur ortsüblich
  tipp: {
    setup(scene, ctx) { supermarketLot(scene, { seed: 40 }); const sg = W.signBoard('PRIVAT', 'red'); sg.position.set(1.1, 0, -1.4); sg.scale.setScalar(1.3); scene.add(sg); ctx.h = opfer(); ctx.h.position.set(-0.6, 0, 0.4); ctx.h.rotation.y = 0.5; scene.add(ctx.h); ctx.ph = W.phone(); ctx.ph.scale.setScalar(0.25); scene.add(ctx.ph); ctx.fl = W.box(0.5, 0.5, 0.01, 0xffffff, { emissive: 0xffffff, emissiveIntensity: 3, transparent: true, opacity: 0 }); scene.add(ctx.fl);
      tag(ctx, scene, 'a', 'SCHILD + RECHNUNG FOTOGRAFIEREN', 'white', 0.4, [0, 3.7, 0]); tag(ctx, scene, 'b', 'NUR ORTSÜBLICH ZAHLEN', 'green', 0.55, [0, 3.2, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); W.face(ctx.h, 'neutral'); pose2.phoneUp(ctx.h, 1); ctx.ph.position.set(-0.45, 1.75, 0.8); ctx.ph.rotation.y = 0.5; ctx.fl.position.set(-0.4, 1.75, 0.9); ctx.fl.material.opacity = (t % 1.2) < 0.08 ? 0.9 : 0;
      W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 3 - 1.0); camMove(cam, [-1.6, 2.0, 4.8], [-1.2, 2.0, 4.2], [0.3, 1.8, -0.4], [0.4, 1.9, -0.4], p); },
  },
  // 11a Hof komplett voll – Autos stapeln sich
  voll: {
    setup(scene, ctx) { towYard(scene, { seed: 31, n: 14, x0: -12 }); ctx.cs = []; for (let i = 0; i < 8; i++) { const c = D.carDetail([0x8a1c1c, 0xd8d8d8, 0x1d4f7a, 0xe0a800][i % 4]); c.position.set(-4.8 + (i % 4) * 3.6, 1.38 + Math.floor(i / 4) * 1.38, -9); c.rotation.y = Math.PI / 2 + (i % 3 - 1) * 0.06; scene.add(c); ctx.cs.push(c); }
      ctx.tt = towTruck(); ctx.tt.rotation.y = -Math.PI / 2; scene.add(ctx.tt); const ca = D.carDetail(0x6b7a4a); ca.position.set(0, 1.125, -0.6); ctx.tt.add(ca); ctx.f = fahrer(); ctx.f.position.set(-1.6, 0, 2.6); ctx.f.rotation.y = 0.4; scene.add(ctx.f);
      tag(ctx, scene, 'a', 'HOF: VERFICKT VOLL', 'red', 0.65, [0, 5.4, -6]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.tt.position.set(lerp(13, 3.2, W.ease(clamp01(p * 1.3))), 0, 0.6); blink(ctx.tt, t); pose.reset(ctx.f); W.face(ctx.f, 'shock'); pose.handsOnHead(ctx.f, clamp01(p * 2 - 0.6)); W.popIn(ctx.a, p * 3 - 0.3); camMove(cam, [0.5, 5, 11.5], [0.5, 4.6, 10.5], [0.5, 2, -3], [0.5, 2.2, -3], p); },
  },
  // 11b Sein eigener Wagen steht im Halteverbot
  selbst: {
    setup(scene, ctx) { supermarketLot(scene, { seed: 44 }); ctx.tt = towTruck(); ctx.tt.position.set(0, 0, -1); ctx.tt.rotation.y = 0.3; scene.add(ctx.tt); const np = W.noParkingSign(); np.position.set(-2.2, 0, 0.2); scene.add(np); const zz = W.box(4.5, 0.02, 7, 0xffd400); zz.position.set(0, 0.03, -1); scene.add(zz);
      ctx.f = fahrer(); ctx.f.position.set(2.2, 0, 1.2); ctx.f.rotation.y = -0.6; scene.add(ctx.f); tag(ctx, scene, 'a', 'FALSCH GEPARKT', 'red', 0.65, [0, 4.0, 0]); },
    update(t, d, cam, ctx) { const p = t / d; blink(ctx.tt, t); pose.reset(ctx.f); W.face(ctx.f, p > 0.4 ? 'shock' : 'neutral'); if (p > 0.4) pose.handsOnHead(ctx.f, 1); W.popIn(ctx.a, p * 3 - 1.0); camMove(cam, [4, 3, 8], [2.6, 2.6, 7], [0, 1.4, -1], [0.4, 1.6, -0.6], p); },
  },
  // 12 Er schleppt sich selbst ab und schickt sich ne Rechnung
  rechnung: {
    setup(scene, ctx) { towYard(scene, { seed: 50 }); ctx.t2 = towTruck(0xe65100); ctx.t2.position.set(0, 0, -2); ctx.t2.rotation.y = Math.PI / 2; scene.add(ctx.t2); ctx.t1 = towTruck(); ctx.t1.scale.setScalar(0.62); ctx.t1.position.set(0, 1.125, -0.6); ctx.t2.add(ctx.t1); ctx.f = fahrer(); ctx.f.position.set(1.6, 0, 1.2); ctx.f.rotation.y = -0.3; scene.add(ctx.f); ctx.r = W.paper(0.55, 0.78); scene.add(ctx.r);
      tag(ctx, scene, 'a', 'AN: SICH SELBST', 'white', 0.5, [0.4, 3.9, 0]); tag(ctx, scene, 'b', 'FAST 600 €', 'red', 0.75, [0.4, 3.35, 0]); },
    update(t, d, cam, ctx) { const p = t / d; blink(ctx.t1, t); blink(ctx.t2, t); pose.reset(ctx.f); W.face(ctx.f, p > 0.5 ? 'sad' : 'neutral'); ctx.f.userData.armR.rotation.x = -1.3; ctx.f.userData.armL.rotation.x = -1.3; ctx.r.position.set(1.6, 1.4, 1.65); ctx.r.rotation.x = -0.25;
      W.popIn(ctx.a, p * 4 - 0.6); W.popIn(ctx.b, p * 3 - 1.4); camMove(cam, [3.2, 5.4, 10.5], [2.8, 5.0, 9.4], [0.2, 1.8, -2.0], [0.4, 1.9, -1.6], p); },
  },
};
export const sky = { hook: 'day', schein: 'day', name: 'day', doener: 'day', weg: 'day', haken: 'sunset', preis: 'night', samstag: 'day', summe: 'sunset', kosten: 'sunset', chef: 'sunset', hof: 'sunset', pfand: 'sunset', sofort: 'day', extras: 'sunset', tipp: 'day', voll: 'sunset', selbst: 'day', rechnung: 'sunset' };
