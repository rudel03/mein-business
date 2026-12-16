// 024 Reifenwechsel-Werkstatt – hält deine Reifen als Geisel (Reifenhotel). Plotwist: Reifenturm bis über die Wolken, oben lässt der Weihnachtsmann seinen Schlitten umrüsten – Termin erst im Juli.
import * as THREE from 'three';
import * as W from '../world.js';
import * as D from '../detail.js';
import { flyBills, updateBills } from './_common.js';
import { tag, tire, tireStack, workshop, carLift, balancer, rack } from './_auto.js';
const { pose, pose2, camMove, clamp01, ease, lerp } = W;

function mechaniker() { const p = W.person({ shirt: 0x37474f, pants: 0x263238, hat: 'cap', cap: 0xd32f2f }); const st = W.box(0.64, 0.1, 0.38, 0xd32f2f); st.position.set(0, 0.05, 0); p.userData.torso.add(st); return p; }
function kunde(shirt = 0x7e57c2) { return W.person({ shirt, hat: 'hair', hair: 0x4e342e }); }
// Verschneite Straße vor der Werkstatt
function winterStreet(scene, { seed = 4 } = {}) { scene.add(W.snowGround()); D.altbauRow(scene, { z: -10, seed, snow: true, cars: false, lit: 0.6 }); W.snowfall(scene, 600, 30, [0, 0, 0]); }
// Werkstatt-Fassade mit offenem Tor + Schild
function werkstattFront(scene, x = 0, z = -4) { const h = D.tbox(14, 5, 8, 0xcfd8dc, D.TX.plaster([4, 2])); h.position.set(x, 2.5, z - 4); scene.add(h); const door = W.box(4.5, 3.6, 0.1, 0x263238); door.position.set(x - 2.5, 1.8, z + 0.02); scene.add(door);
  const lamp = D.halo(0xffd27a, 3, 0.5); lamp.position.set(x - 2.5, 2.2, z + 0.3); scene.add(lamp); const sg = W.box(6, 0.9, 0.12, 0xd32f2f, { emissive: 0xb71c1c, emissiveIntensity: 0.6 }); sg.position.set(x + 2.5, 4.2, z + 0.1); scene.add(sg); const t = W.tag('REIFENSERVICE', 'white', 0.4); t.position.set(x + 2.5, 4.2, z + 0.3); scene.add(t);
  const roof = W.box(14.2, 0.3, 8.2, 0xffffff); roof.position.set(x, 5.1, z - 4); scene.add(roof); for (let i = 0; i < 3; i++) { const st = tireStack(4); st.position.set(x + 1 + i * 0.9, 0, z + 0.7); scene.add(st); } }
function kette() { const g = new THREE.Group(); for (let i = 0; i < 14; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.02, 6, 10), W.M(0xb0b6bc)); r.position.set(-0.9 + i * 0.13, 0, 0); r.rotation.y = i % 2 ? Math.PI / 2 : 0; g.add(r); } const lock = W.box(0.22, 0.28, 0.1, 0xd4af37); lock.position.set(0, -0.2, 0.06); g.add(lock); return g; }
function schlitten() { const g = new THREE.Group(); const b = W.box(1.4, 0.6, 2.4, 0xc62828); b.position.y = 0.6; g.add(b); const back = W.box(1.4, 0.8, 0.2, 0xc62828); back.position.set(0, 1.1, -1.1); g.add(back);
  for (const x of [-0.6, 0.6]) { const k = W.box(0.08, 0.08, 2.8, 0xd4af37); k.position.set(x, 0.1, 0.1); g.add(k); const tip = W.box(0.08, 0.4, 0.08, 0xd4af37); tip.position.set(x, 0.3, 1.5); g.add(tip); }
  const pr = W.present(0x2e7d32, 0xffd400, 0.5); pr.position.set(0.2, 0.9, -0.6); g.add(pr); return g; }
function wiggle(c, t) { c.rotation.z = Math.sin(t * 3) * 0.02; }

export const shots = {
  // 1a Reifen hinter Kette + Schloss – Geisel
  hook: {
    setup(scene, ctx) { workshop(scene, { lift: false, tires: false }); const r = rack(3, 4, { fill: 1, seed: 3 }); r.position.set(0, 0, -2.2); scene.add(r); ctx.k = kette(); ctx.k.position.set(0, 1.6, -1.65); scene.add(ctx.k); ctx.k2 = kette(); ctx.k2.position.set(0, 0.7, -1.65); scene.add(ctx.k2);
      ctx.m = mechaniker(); ctx.m.position.set(1.6, 0, 0); ctx.m.rotation.y = -0.4; scene.add(ctx.m); tag(ctx, scene, 'a', 'GEISEL', 'red', 0.8, [0, 3.6, -1]); tag(ctx, scene, 'b', 'DEINE REIFEN', 'white', 0.5, [0, 3.0, -1]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.m); W.face(ctx.m, 'smug'); pose.idle(ctx.m, t); ctx.m.userData.armR.rotation.set(-0.3, 0, 0.6); ctx.k.rotation.z = Math.sin(t * 2) * 0.02;
      W.popIn(ctx.a, p * 3 - 0.3); W.popIn(ctx.b, p * 3 - 1.0); camMove(cam, [0.8, 1.8, 4.8], [0.5, 2.0, 4.0], [0.2, 1.4, -1.6], [0.2, 1.7, -1.6], p); },
  },
  // 1b Kunde zahlt Miete – jedes Jahr
  raeder: {
    setup(scene, ctx) { workshop(scene, { lift: false }); const tr = W.box(1.6, 1.0, 0.7, 0x5d4037); tr.position.set(0.5, 0.5, -0.8); scene.add(tr); ctx.k = kunde(); ctx.k.position.set(-0.8, 0, 0.4); ctx.k.rotation.y = 0.8; scene.add(ctx.k); ctx.m = mechaniker(); ctx.m.position.set(1.0, 0, -1.6); ctx.m.rotation.y = -0.3; scene.add(ctx.m);
      ctx.bill = W.bill(); scene.add(ctx.bill); ctx.scene = scene; tag(ctx, scene, 'b', 'MIETE', 'red', 0.7, [0, 3.0, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.k); W.face(ctx.k, 'sad'); pose2.give(ctx.k, 1); pose.reset(ctx.m); W.face(ctx.m, 'happy'); pose2.give(ctx.m, 0.8); const k = (t * 1.2) % 1; ctx.bill.position.set(lerp(-0.4, 0.8, k), 1.4 + Math.sin(k * Math.PI) * 0.3, lerp(0.7, -1.1, k));
      const y = 2026 + Math.min(4, Math.floor(p * 5)); if (ctx.ly !== y) { if (ctx.a) ctx.scene.remove(ctx.a); ctx.a = W.tag(`${y}`, 'white', 0.55); ctx.a.position.set(0, 2.45, 0); ctx.scene.add(ctx.a); ctx.ly = y; }
      W.popIn(ctx.b, p * 3 - 0.3); camMove(cam, [0.4, 1.9, 4.8], [0.3, 2.0, 4.2], [0.2, 1.4, -0.5], [0.2, 1.5, -0.5], p); },
  },
  // 2 Name: Hebebühne hebt Auto, „von O bis O“
  name: {
    setup(scene, ctx) { ctx.lf = workshop(scene, { lift: true }); ctx.c = D.carDetail(0x1d4f7a); ctx.c.position.set(0, 0, -1.6); scene.add(ctx.c); ctx.m = mechaniker(); ctx.m.position.set(2.0, 0, 0.6); ctx.m.rotation.y = -0.7; scene.add(ctx.m);
      tag(ctx, scene, 'a', 'REIFENWECHSEL', 'yellow', 0.6, [0, 3.7, 0]); tag(ctx, scene, 'b', 'VON O BIS O', 'white', 0.55, [0, 3.15, 0]); tag(ctx, scene, 'c3', 'OKTOBER → OSTERN', 'green', 0.45, [0, 2.7, 0]); },
    update(t, d, cam, ctx) { const p = t / d; const y = ease(clamp01(p * 1.5)) * 1.1; ctx.c.position.y = y; ctx.lf.userData.arms.forEach((a) => { a.position.y = 0.4 + y; }); pose.reset(ctx.m); W.face(ctx.m, 'smug'); pose.idle(ctx.m, t);
      W.popIn(ctx.a, p * 5 - 0.2); W.popIn(ctx.b, p * 5 - 1.3); W.popIn(ctx.c3, p * 5 - 2.2); camMove(cam, [3.0, 2.0, 6.6], [2.0, 2.2, 6.0], [0, 1.4, -1.4], [0, 1.6, -1.4], p); },
  },
  // 3a Erster Schnee – alle kriegen Panik
  schnee: {
    setup(scene, ctx) { winterStreet(scene, { seed: 6 }); ctx.ps = []; for (let i = 0; i < 4; i++) { const k = kunde([0x7e57c2, 0x2e7d32, 0xef6c00, 0x1565c0][i]); k.position.set(-2.4 + i * 1.6, 0, 0.6 + (i % 2) * 0.8); k.rotation.y = (i - 1.5) * 0.3; scene.add(k); ctx.ps.push(k); }
      for (const x of [-4, 3.6]) { const c = D.carDetail(0x8a1c1c, true); c.position.set(x, 0, -3.5); c.rotation.y = Math.PI / 2; scene.add(c); }
      tag(ctx, scene, 'a', 'ERSTER SCHNEE', 'white', 0.6, [0, 3.2, 0]); tag(ctx, scene, 'b', 'PANIK', 'red', 0.75, [0, 2.6, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.ps.forEach((k, i) => { pose.reset(k); W.face(k, 'shock'); pose.handsOnHead(k, clamp01(p * 3 - 0.4 - i * 0.15)); k.rotation.y += Math.sin(t * 5 + i) * 0.01; });
      W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 3 - 1.0); camMove(cam, [0, 2.0, 7.2], [0, 1.9, 6.4], [0, 1.4, 0.6], [0, 1.5, 0.6], p); },
  },
  // 3b Schlange vor der Werkstatt
  schlange: {
    setup(scene, ctx) { winterStreet(scene, { seed: 9 }); werkstattFront(scene, -3, -1); const cols = [0x2f3b4c, 0x8a1c1c, 0xd8d8d8, 0x1d4f7a, 0x3c3c3c, 0x6b7a4a, 0xf4f4f4, 0x5d4037, 0x8a1c1c, 0x2f3b4c];
      ctx.cs = cols.map((c, i) => { const a = D.carDetail(c, true); a.position.set(-5.5 + i * 4.6, 0, 2.5); a.rotation.y = -Math.PI / 2; scene.add(a); return a; });
      tag(ctx, scene, 'a', 'HALBE STADT', 'yellow', 0.65, [0, 3.6, 2.5]); tag(ctx, scene, 'b', 'IN DER SCHLANGE', 'white', 0.5, [0, 3.05, 2.5]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.cs.forEach((c, i) => { c.position.x = -5.5 + i * 4.6 + Math.max(0, Math.sin(t * 2 - i * 0.6)) * 0.15; }); const x = lerp(-2, 14, p); ctx.a.position.x = x; ctx.b.position.x = x;
      W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 3 - 1.0); camMove(cam, [x - 3, 3.0, 10.5], [x, 3.0, 10.5], [x - 1.5, 1.2, 2.5], [x + 1.5, 1.2, 2.5], p); },
  },
  // 4 Preis: Räder ab auf der Bühne – oft 100 €+ (ADAC)
  preis: {
    setup(scene, ctx) { ctx.lf = workshop(scene, { lift: true }); ctx.c = D.carDetail(0xd8d8d8); ctx.c.position.set(0, 1.1, -1.6); scene.add(ctx.c); ctx.lf.userData.arms.forEach((a) => { a.position.y = 1.5; });
      ctx.ws = []; for (const [x, z] of [[-0.85, -0.25], [0.85, -0.25], [-0.85, -2.95], [0.85, -2.95]]) { const w = tire(0.36); w.position.set(x * 1.7, 0.36, z + 0.3); scene.add(w); ctx.ws.push({ w, x, z }); }
      ctx.m = mechaniker(); ctx.m.position.set(1.8, 0, 0.6); ctx.m.rotation.y = -0.8; scene.add(ctx.m); tag(ctx, scene, 'a', 'NUR RÄDER TAUSCHEN', 'white', 0.5, [0, 3.7, 0]); tag(ctx, scene, 'b', 'OFT 100 €+', 'yellow', 0.8, [0, 3.1, 0]); tag(ctx, scene, 'c3', 'LAUT ADAC', 'white', 0.35, [0, 2.6, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.ws.forEach((o, i) => { const k = ease(clamp01(p * 4 - i * 0.6)); o.w.visible = k > 0; o.w.position.set(lerp(o.x, o.x * 1.9, k), lerp(1.46, 0.36, k), o.z + 0.3); }); pose.reset(ctx.m); W.face(ctx.m, 'smug'); pose2.carry(ctx.m, 0.8);
      W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 3 - 0.9); W.popIn(ctx.c3, p * 3 - 1.5); camMove(cam, [2.4, 2.0, 6.4], [1.8, 2.2, 5.6], [0, 1.4, -1.4], [0, 1.7, -1.4], p); },
  },
  // 5a 30 Autos am Tag – Zähler, Autos im Akkord
  tag: {
    setup(scene, ctx) { ctx.lf = workshop(scene, { lift: true }); ctx.scene = scene; ctx.c = D.carDetail(0x8a1c1c); scene.add(ctx.c); ctx.uhr = W.clock(); ctx.uhr.scale.setScalar(0.4); ctx.uhr.position.set(-1.5, 3.0, -4.3); scene.add(ctx.uhr); ctx.m = mechaniker(); ctx.m.position.set(1.8, 0, 0.4); ctx.m.rotation.y = -0.6; scene.add(ctx.m); ctx.cols = [0x8a1c1c, 0x2f3b4c, 0xd8d8d8, 0x1d4f7a, 0x6b7a4a]; },
    update(t, d, cam, ctx) { const p = t / d; ctx.uhr.userData.mh.rotation.z = -t * 14; const n = Math.max(1, Math.min(30, Math.round(p * 30))); const ph = (p * 30) % 1; ctx.c.position.set(0, Math.sin(ph * Math.PI) * 1.1, -1.6); ctx.c.traverse((o) => { if (o.isMesh && o.material.color && o.geometry.parameters && o.geometry.parameters.width === 1.8) o.material.color.setHex(ctx.cols[n % 5]); });
      ctx.lf.userData.arms.forEach((a) => { a.position.y = 0.4 + ctx.c.position.y; }); pose.reset(ctx.m); W.face(ctx.m, 'angry'); pose.walk(ctx.m, t * 2, 1); if (ctx.ln !== n) { if (ctx.a) ctx.scene.remove(ctx.a); ctx.a = W.tag(`${n} AUTOS AM TAG`, 'white', 0.6); ctx.a.position.set(0, 3.7, 0); ctx.scene.add(ctx.a); ctx.ln = n; }
      camMove(cam, [0.6, 2.2, 6.4], [0.4, 2.3, 6.0], [0, 1.6, -1.2], [0, 1.7, -1.2], p); },
  },
  // 5b 30 × 60 € = 1.800 €
  summe: {
    setup(scene, ctx) { workshop(scene, { lift: false }); ctx.st = []; for (let i = 0; i < 6; i++) { const c = W.coinTower(4 + i * 3); c.userData.n = 4 + i * 3; c.position.set(-1.5 + i * 0.6, 0, 0); c.scale.set(0.5, 1, 0.5); scene.add(c); ctx.st.push(c); }
      tag(ctx, scene, 'a', '30 × 60 €', 'yellow', 0.65, [0, 3.2, 0]); tag(ctx, scene, 'b', '= 1.800 € AN 1 TAG', 'green', 0.6, [0, 2.65, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.st.forEach((c, i) => { c.count = Math.round(c.userData.n * ease(clamp01(p * 3 - i * 0.25))); }); W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 4 - 1.8); camMove(cam, [0, 1.6, 5.4], [0, 1.8, 4.6], [0, 1.2, 0], [0, 1.7, 0], p); },
  },
  // 6a Kosten: Hebebühne, Wuchtmaschine, Halle, Strom, Jungs bis abends
  kosten: {
    setup(scene, ctx) { workshop(scene, { lift: true }); const b = balancer(); b.position.set(2.4, 0, -1.2); b.rotation.y = -0.6; scene.add(b); ctx.bt = b.userData.tire; ctx.m = mechaniker(); ctx.m.position.set(1.4, 0, -0.4); ctx.m.rotation.y = 0.3; scene.add(ctx.m); ctx.uhr = W.clock(); ctx.uhr.scale.setScalar(0.35); ctx.uhr.position.set(-1.8, 3.0, -4.3); scene.add(ctx.uhr);
      tag(ctx, scene, 'a', '− HEBEBÜHNE', 'red', 0.45, [0, 4.1, 0]); tag(ctx, scene, 'b', '− WUCHTMASCHINE', 'red', 0.45, [0, 3.65, 0]); tag(ctx, scene, 'c3', '− HALLE + STROM', 'red', 0.45, [0, 3.2, 0]); tag(ctx, scene, 'e', 'JUNGS ≥ 13,90 €/STD', 'white', 0.45, [0, 2.75, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.bt.rotation.x = t * 20; ctx.uhr.userData.mh.rotation.z = -t * 8; pose.reset(ctx.m); W.face(ctx.m, 'sad'); ctx.m.userData.armR.rotation.x = -1.0; W.popIn(ctx.a, p * 5 - 0.2); W.popIn(ctx.b, p * 5 - 1.0); W.popIn(ctx.c3, p * 5 - 1.8); W.popIn(ctx.e, p * 5 - 2.6);
      camMove(cam, [0.6, 2.4, 7.2], [0.3, 2.6, 6.4], [0.4, 2.0, -1], [0.4, 2.3, -1], p); },
  },
  // 6b Rest = Chef
  chef: {
    setup(scene, ctx) { workshop(scene, { lift: false }); const r = rack(3, 4, { seed: 8 }); r.position.set(0, 0, -3.4); scene.add(r); ctx.ch = W.suitGuy(); scene.add(ctx.ch); flyBills(ctx, scene, 10); tag(ctx, scene, 'tg', 'REST = CHEF', 'green', 0.7, [0, 3.0, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.ch); W.face(ctx.ch, 'smug'); pose.armsUp(ctx.ch, 0.8, t); updateBills(ctx, t, [-2, 4, -2], [0, 1.5, 0], 0.9, 1.4); W.popIn(ctx.tg, p * 3 - 0.4); camMove(cam, [0.2, 1.6, 4.8], [0.1, 1.7, 4.2], [0, 1.6, 0], [0, 1.7, 0], p); },
  },
  // 7a Reifenhotel: Halle voller Hochregale, Kamera fährt durch den Gang
  hotel: {
    setup(scene, ctx) { const f = new THREE.Mesh(new THREE.PlaneGeometry(60, 80), D.mat(0x8e9296, D.TX.plaster([10, 14]))); f.rotation.x = -Math.PI / 2; scene.add(f); for (let i = 0; i < 6; i++) for (const x of [-2.2, 2.2]) { const r = rack(5, 4, { fill: 0.92, seed: i * 3 + (x > 0 ? 1 : 0) }); r.position.set(x, 0, -i * 4.4); r.rotation.y = Math.PI / 2; scene.add(r); }
      for (let i = 0; i < 6; i++) { const l = W.box(0.3, 0.06, 3, 0xffffff, { emissive: 0xffffff, emissiveIntensity: 1.5 }); l.position.set(0, 5.4, -i * 4.4); scene.add(l); } const ceil = W.box(12, 0.1, 30, 0x9ea4a8); ceil.position.set(0, 5.6, -11); scene.add(ceil);
      for (const x of [-6, 6]) { const w = D.tbox(0.2, 5.6, 30, 0xd9dde0, D.TX.plaster([6, 2])); w.position.set(x, 2.8, -11); scene.add(w); }
      tag(ctx, scene, 'a', 'REIFENHOTEL', 'yellow', 0.7, [0, 3.6, -3]); },
    update(t, d, cam, ctx) { const p = t / d; W.popIn(ctx.a, p * 3 - 0.3); ctx.a.position.z = lerp(0, -6, p) - 3; camMove(cam, [0, 1.8, 4], [0, 2.0, -4], [0, 1.9, -6], [0, 2.2, -14], p); },
  },
  // 7b Deine Räder im Regal mit Namensschild: 40–80 €/Jahr fürs Rumliegen
  lager: {
    setup(scene, ctx) { workshop(scene, { lift: false, tires: false }); const r = rack(4, 4, { fill: 0.9, seed: 12 }); r.position.set(0, 0, -2.6); scene.add(r); const lb = W.box(0.5, 0.25, 0.02, 0xffffff); lb.position.set(0.3, 1.15, -2.05); scene.add(lb); const ln = W.tag('DEINE', 'white', 0.25); ln.position.set(0.3, 1.15, -2.0); scene.add(ln);
      ctx.sp = W.ball(0.12, 0xbdbdbd, 0); ctx.sp.scale.set(1, 0.3, 1); ctx.sp.position.set(0.2, 2.25, -2.0); scene.add(ctx.sp); ctx.z = W.tag('ZZZ', 'white', 0.35); ctx.z.position.set(0.6, 1.5, -1.9); scene.add(ctx.z);
      tag(ctx, scene, 'a', '40–80 € / JAHR', 'yellow', 0.7, [0, 2.55, -1.5]); tag(ctx, scene, 'b', 'FÜRS RUMLIEGEN', 'red', 0.55, [0, 2.15, -1.5]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.z.position.y = 1.5 + (t * 0.4) % 0.6; ctx.z.visible = true; W.popIn(ctx.a, p * 3 - 0.4); W.popIn(ctx.b, p * 3 - 1.2); camMove(cam, [0.8, 1.6, 2.6], [0.4, 1.7, 2.0], [0.2, 1.2, -2.3], [0.2, 1.5, -2.3], p); },
  },
  // 8 Alle 6 Monate zurück – Kalender blättert, Kunde kommt immer wieder
  zurueck: {
    setup(scene, ctx) { werkstattFront(scene, 0, -2); scene.add(W.ground(300, 0x6a6d72)); D.altbauRow(scene, { z: -16, seed: 22, cars: false }); ctx.scene = scene; ctx.c = D.carDetail(0x1d4f7a); ctx.c.rotation.y = Math.PI; scene.add(ctx.c); ctx.sn = W.snowGround(); ctx.sn.position.y = 0.01; scene.add(ctx.sn);
      tag(ctx, scene, 'b', 'ER HAT DEINE RÄDER', 'white', 0.45, [0, 3.0, 2]); tag(ctx, scene, 'e', '= ER HAT DICH', 'red', 0.6, [0, 2.5, 2]); },
    update(t, d, cam, ctx) { const p = t / d; const cyc = Math.floor(p * 4); const k = (p * 4) % 1; ctx.c.position.set(-1.6, 0, lerp(5.5, 0.8, Math.sin(k * Math.PI))); const m = cyc % 2 ? 'APRIL' : 'OKTOBER'; ctx.sn.visible = cyc % 2 === 0;
      if (ctx.lm !== cyc) { if (ctx.a) ctx.scene.remove(ctx.a); ctx.a = W.tag(m, cyc % 2 ? 'green' : 'white', 0.65); ctx.a.position.set(0, 3.6, 2); ctx.scene.add(ctx.a); ctx.lm = cyc; } W.popIn(ctx.b, p * 3 - 0.8); W.popIn(ctx.e, p * 3 - 1.6);
      camMove(cam, [3.5, 2.8, 13], [3.0, 2.8, 12], [-1, 1.6, 2], [-1, 1.8, 2], p); },
  },
  // 9 Aufpreisliste an der Wuchtmaschine
  extras: {
    setup(scene, ctx) { workshop(scene, { lift: false }); const b = balancer(); b.position.set(0, 0, -0.6); b.scale.setScalar(1.4); scene.add(b); ctx.bt = b.userData.tire; ctx.m = mechaniker(); ctx.m.position.set(-1.1, 0, 0); ctx.m.rotation.y = 0.5; scene.add(ctx.m);
      tag(ctx, scene, 'a', 'AUSWUCHTEN: +', 'red', 0.45, [0, 3.5, 0]); tag(ctx, scene, 'b', 'VENTILE: +', 'red', 0.45, [0, 3.05, 0]); tag(ctx, scene, 'c3', 'SENSOREN ANLERNEN 20–50 €', 'yellow', 0.42, [0, 2.6, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.bt.rotation.x = t * 25; pose.reset(ctx.m); W.face(ctx.m, 'smug'); pose2.give(ctx.m, 0.7); W.popIn(ctx.a, p * 5 - 0.2); W.popIn(ctx.b, p * 5 - 1.3); W.popIn(ctx.c3, p * 5 - 2.4); camMove(cam, [0.8, 2.0, 4.6], [0.5, 2.1, 4.0], [0, 1.5, -0.4], [0, 1.7, -0.4], p); },
  },
  // 10 Sommerreifen bei Glätte: Auto rutscht, 60 € + 1 Punkt
  tipp: {
    setup(scene, ctx) { winterStreet(scene, { seed: 31 }); ctx.c = D.carDetail(0xef6c00, true); scene.add(ctx.c); const sg = W.signBoard('SOMMERREIFEN?', 'red'); sg.position.set(1.0, 0, -2.4); scene.add(sg); ctx.ph = W.person({ shirt: 0x1a237e, pants: 0x1a237e, hat: 'cap', cap: 0x1a237e }); ctx.ph.position.set(-2.0, 0, 1.0); ctx.ph.rotation.y = 0.8; scene.add(ctx.ph);
      tag(ctx, scene, 'a', 'GLÄTTE + SOMMERREIFEN', 'white', 0.45, [0, 3.4, 0]); tag(ctx, scene, 'b', '60 € + 1 PUNKT', 'red', 0.7, [0, 2.85, 0]); },
    update(t, d, cam, ctx) { const p = t / d; const k = ease(clamp01(p * 1.3)); ctx.c.position.set(lerp(3, 0, k), 0, lerp(1, -0.5, k)); ctx.c.rotation.y = Math.PI / 2 + k * 2.4; pose.reset(ctx.ph); W.face(ctx.ph, 'angry'); pose.stop(ctx.ph, clamp01(p * 3 - 1));
      W.popIn(ctx.a, p * 4 - 0.4); W.popIn(ctx.b, p * 3 - 1.2); camMove(cam, [0.4, 2.6, 7.6], [0.2, 2.4, 6.6], [0, 1.0, 0], [0, 1.3, 0], p); },
  },
  // 11 Reifenturm bis über die Wolken – Kamera fährt hoch
  stapel: {
    setup(scene, ctx) { werkstattFront(scene, 3, -6); scene.add(W.ground(400, 0x6a6d72)); const g = new THREE.Group(); for (let i = 0; i < 160; i++) { const tr = tire(0.36, 0.26, { flat: true }); tr.position.set(Math.sin(i * 0.7) * 0.03, 0.17 + i * 0.27, 0); tr.rotation.y = i * 0.5; g.add(tr); } g.scale.setScalar(1.6); g.position.set(-1, 0, -1); scene.add(g);
      for (const [x, y, z] of [[-6, 26, -8], [7, 30, -10], [-2, 34, -6], [5, 22, -12]]) { const c = W.cloud(); c.position.set(x, y, z); c.scale.setScalar(0.8); scene.add(c); } ctx.m = mechaniker(); ctx.m.position.set(1.0, 0, 1.0); ctx.m.rotation.y = -0.3; scene.add(ctx.m);
      tag(ctx, scene, 'a', 'BIS ÜBER DIE WOLKEN', 'yellow', 0.6, [0, 3.2, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.m); W.face(ctx.m, 'shock'); ctx.m.userData.head.rotation.x = -0.6; const k = ease(clamp01(p)); const y = lerp(2, 40, k); ctx.a.position.set(-1, y + 1.2, 0); W.popIn(ctx.a, p * 3 - 0.5);
      camMove(cam, [2.5, 2, 9], [3.5, 40, 12], [-1, 2.5, -1], [-1, 42, -1], k); },
  },
  // 12 Ganz oben: Weihnachtsmann lässt Schlitten umrüsten – Termin erst im Juli
  santa: {
    setup(scene, ctx) { for (const [x, y, z, s] of [[0, -5.5, -2, 1.6], [-9, -4, -10, 1.2], [10, -4.5, -12, 1.3], [-8, -5, 2, 1.0], [8, -5, 1, 1.0]]) { const c = W.cloud(); c.position.set(x, y, z); c.scale.setScalar(s); scene.add(c); }
      const top = new THREE.Group(); for (let i = 0; i < 14; i++) { const tr = tire(0.36, 0.26, { flat: true }); tr.position.y = 0.17 + i * 0.27; tr.rotation.y = i * 0.5; top.add(tr); } top.scale.setScalar(1.6); top.position.set(0, -5.4, -0.4); scene.add(top);
      const pl = W.box(3.2, 0.12, 2.4, 0x6d4c41); pl.position.set(0, 1.0, 0); scene.add(pl); ctx.sl = schlitten(); ctx.sl.position.set(-0.4, 1.06, -0.2); ctx.sl.rotation.y = 0.5; scene.add(ctx.sl); ctx.w = tire(0.3); ctx.w.position.set(0.6, 1.4, 0.8); scene.add(ctx.w);
      ctx.s = W.santa(); ctx.s.position.set(1.0, 1.06, 0.6); ctx.s.rotation.y = -0.4; scene.add(ctx.s); ctx.m = mechaniker(); ctx.m.position.set(-1.3, 1.06, 0.8); ctx.m.rotation.y = 0.6; scene.add(ctx.m); ctx.p = W.paper(0.4, 0.55); scene.add(ctx.p);
      tag(ctx, scene, 'a', 'SCHLITTEN UMRÜSTEN', 'white', 0.45, [0, 4.0, 0]); tag(ctx, scene, 'b', 'TERMIN: JULI', 'red', 0.75, [0, 3.45, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.s); W.face(ctx.s, p > 0.5 ? 'shock' : 'happy'); if (p > 0.5) pose.handsOnHead(ctx.s, 1); pose.reset(ctx.m); W.face(ctx.m, 'smug'); pose2.give(ctx.m, 1); ctx.p.position.set(-0.75, 2.05, 1.25); ctx.p.rotation.y = 0.6; ctx.w.rotation.x = t * 2;
      W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 3 - 1.2); camMove(cam, [0.4, 3.0, 6.4], [0.2, 2.9, 5.6], [0, 1.9, 0], [0, 2.1, 0], p); },
  },
};
export const sky = { hook: 'indoor', raeder: 'indoor', name: 'indoor', schnee: 'day', schlange: 'day', preis: 'indoor', tag: 'indoor', summe: 'indoor', kosten: 'indoor', chef: 'indoor', hotel: 'indoor', lager: 'indoor', zurueck: 'day', extras: 'indoor', tipp: 'day', stapel: 'day', santa: 'sunset' };
