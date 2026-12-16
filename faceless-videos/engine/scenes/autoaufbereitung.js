// 023 Autoaufbereiter – dein Dreck ist sein Geld. Plotwist: unterm Rücksitz wohnt seit 2019 ein Typ, der jetzt Miete in Form von Innenreinigung zahlt.
import * as THREE from 'three';
import * as W from '../world.js';
import * as D from '../detail.js';
import { flyBills, updateBills } from './_common.js';
import { tag, workshop } from './_auto.js';
const { pose, pose2, camMove, clamp01, ease, lerp } = W;

function rnd0(seed) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
function aufbereiter() { const p = W.person({ shirt: 0x212121, pants: 0x212121, hat: 'cap', cap: 0x00bcd4 }); const st = W.box(0.64, 0.08, 0.38, 0x00bcd4); st.position.set(0, 0.2, 0); p.userData.torso.add(st); return p; }
function kunde(shirt = 0xc62828) { return W.person({ shirt, hat: 'hair', hair: 0x4e342e }); }
// Industriesauger mit Schlauch-Düse
function sauger() { const g = new THREE.Group(); const b = W.cyl(0.28, 0.25, 0.6, 0x1e88e5, 12); b.position.y = 0.38; g.add(b); const l = W.cyl(0.3, 0.3, 0.08, 0x263238, 12); l.position.y = 0.72; g.add(l); for (const a of [0, 2.1, 4.2]) { const w = W.ball(0.05, 0x111111, 0); w.position.set(Math.cos(a) * 0.22, 0.05, Math.sin(a) * 0.22); g.add(w); } return g; }
function rod(a, b, r = 0.03, color = 0x37474f) { const v = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)); const m = W.cyl(r, r, v.length(), color, 6); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize()); return m; }
// Dreck auf/neben einem Auto (Pommes, Flecken)
function pommes(parent, center, n = 12, spread = 0.4, seed = 3) { const r = rnd0(seed); for (let i = 0; i < n; i++) { const f = W.box(0.025, 0.025, 0.13, 0xf9c74f); f.position.set(center[0] + (r() - 0.5) * spread, center[1], center[2] + (r() - 0.5) * spread); f.rotation.y = r() * 3; parent.add(f); } }
function dreckAuto(color = 0x6b7a4a, { mud = true } = {}) { const c = D.carDetail(color); if (mud) { const r = rnd0(7); for (let i = 0; i < 26; i++) { const m = W.ball(0.08 + r() * 0.1, 0x5d4a2e, 0); m.scale.y = 0.3; const side = r() < 0.5 ? -0.92 : 0.92; m.position.set(side, 0.4 + r() * 0.4, -1.9 + r() * 3.8); m.rotation.z = Math.PI / 2; c.add(m); } } return c; }
// Innenraum (Maßstab 1:1): Boden, Sitze, Rückbank, Armaturenbrett, Lenkrad, Dachhimmel; Seite +x offen für die Kamera
function innenraum(scene, { seed = 3, dirt = 1 } = {}) {
  const g = new THREE.Group(); scene.add(g); const r = rnd0(seed);
  workshop(scene, { lift: false });
  const lt = new THREE.PointLight(0xfff1dc, 6, 6, 1.2); lt.position.set(0.9, 1.5, 0); g.add(lt); const fl = W.box(1.5, 0.1, 2.6, 0x5a5a62); fl.position.set(0, 0.35, 0); g.add(fl);
  for (const x of [-0.38, 0.38]) { const s = W.box(0.5, 0.15, 0.5, 0x7b7f92); s.position.set(x, 0.62, 0.45); g.add(s); const b = W.box(0.5, 0.65, 0.14, 0x7b7f92); b.position.set(x, 0.98, 0.17); b.rotation.x = -0.15; g.add(b); const h = W.box(0.28, 0.18, 0.12, 0x7b7f92); h.position.set(x, 1.4, 0.12); g.add(h); }
  const rb = W.box(1.3, 0.15, 0.5, 0x7b7f92); rb.position.set(0, 0.6, -0.65); g.add(rb); const rl = W.box(1.3, 0.6, 0.14, 0x7b7f92); rl.position.set(0, 0.95, -0.92); rl.rotation.x = -0.15; g.add(rl);
  const dash = W.box(1.5, 0.35, 0.5, 0x4a4a52); dash.position.set(0, 0.95, 1.2); g.add(dash); const lw = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.025, 6, 16), W.M(0x111111)); lw.position.set(-0.38, 1.05, 0.92); lw.rotation.x = -0.4; g.add(lw);
  const ws = W.box(1.4, 0.6, 0.03, 0x9fd3ff, { transparent: true, opacity: 0.2 }); ws.position.set(0, 1.4, 1.35); ws.rotation.x = -0.5; g.add(ws);
  const roof = W.box(1.5, 0.05, 2.0, 0xcfc8b8); roof.position.set(0, 1.68, -0.1); g.add(roof); const wl = W.box(0.05, 1.3, 2.6, 0x37373b); wl.position.set(-0.77, 1.0, 0); g.add(wl);
  for (const z of [1.2, -1.2]) { const p = W.box(0.08, 1.3, 0.08, 0x37373b); p.position.set(0.75, 1.0, z); g.add(p); }
  const items = [];
  if (dirt > 0) { pommes(g, [0, 0.42, -0.2], 18 * dirt, 1.0, seed); pommes(g, [0, 0.69, -0.6], 8 * dirt, 0.9, seed + 1);
    const hair = new THREE.InstancedMesh(new THREE.BoxGeometry(0.004, 0.004, 0.06), W.M(0xd7b98a), 300 * dirt); const o = new THREE.Object3D(); for (let i = 0; i < 300 * dirt; i++) { o.position.set((r() - 0.5) * 1.2, 0.7 + r() * 0.02, -0.65 + (r() - 0.5) * 0.4); o.rotation.y = r() * 3; o.updateMatrix(); hair.setMatrixAt(i, o.matrix); } g.add(hair);
    for (let i = 0; i < 4 * dirt; i++) { const c = W.box(0.12, 0.18, 0.12, [0xc62828, 0xffffff, 0x2e7d32][i % 3]); c.position.set((r() - 0.5) * 1.1, 0.48, -0.1 + (r() - 0.5) * 0.9); c.rotation.set(r(), r(), r() * 1.5); g.add(c); items.push(c); } }
  return { g, items };
}

export const shots = {
  // 1a Ekliges Auto rollt in die Halle, Aufbereiter reibt sich die Hände
  hook: {
    setup(scene, ctx) { workshop(scene, { lift: false }); ctx.c = dreckAuto(); ctx.c.rotation.y = Math.PI; scene.add(ctx.c); W.flies(scene, [0, 1.4, 0], 14, 1.1); W.stink(scene, [0.3, 1.5, 0], 3);
      ctx.p = aufbereiter(); ctx.p.position.set(1.7, 0, 2.2); ctx.p.rotation.y = -0.6; scene.add(ctx.p); tag(ctx, scene, 'a', 'DEIN DRECK', 'red', 0.6, [0, 3.4, 0]); tag(ctx, scene, 'b', '= SEIN GELD', 'green', 0.65, [0, 2.85, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.c.position.set(0, 0, lerp(6, 0, ease(clamp01(p * 1.6)))); pose.reset(ctx.p); W.face(ctx.p, 'smug'); const u = ctx.p.userData; u.armL.rotation.set(-1.2, 0, 0.5 + Math.sin(t * 14) * 0.15); u.armR.rotation.set(-1.2, 0, -0.5 - Math.sin(t * 14) * 0.15);
      W.popIn(ctx.a, p * 3 - 0.3); W.popIn(ctx.b, p * 3 - 1.1); camMove(cam, [3.2, 1.8, 6.6], [2.6, 2.0, 5.8], [0.4, 1.0, 1], [0.6, 1.5, 1.2], p); },
  },
  // 1b Innenraum voller Krümel: 100+ € pro Karre
  krumen: {
    setup(scene, ctx) { innenraum(scene, { seed: 5 }); W.flies(scene, [0, 0.9, -0.5], 10, 0.5); tag(ctx, scene, 'a', 'ÜBER 100 €', 'yellow', 0.75, [0, 1.35, -0.4]); tag(ctx, scene, 'b', 'PRO KARRE', 'white', 0.5, [0, 1.1, -0.4]); },
    update(t, d, cam, ctx) { const p = t / d; W.popIn(ctx.a, p * 3 - 0.3); W.popIn(ctx.b, p * 3 - 1.0); camMove(cam, [2.4, 1.45, 0.5], [2.1, 1.4, 0.2], [0, 0.85, -0.4], [0, 0.95, -0.5], p); },
  },
  // 2 Name: Aufbereiter mit Sauger neben glänzendem Auto
  name: {
    setup(scene, ctx) { workshop(scene, { lift: false }); ctx.c = D.carDetail(0x1d4f7a); ctx.c.rotation.y = 0.5; ctx.c.position.set(-0.6, 0, -0.8); scene.add(ctx.c); W.sparkles(scene, [-0.6, 1.2, -0.4], 12, 1.0); ctx.p = aufbereiter(); ctx.p.position.set(1.3, 0, 1.0); ctx.p.rotation.y = -0.4; scene.add(ctx.p); const s = sauger(); s.position.set(2.0, 0, 0.6); scene.add(s);
      tag(ctx, scene, 'a', 'AUTOAUFBEREITER', 'yellow', 0.6, [0, 3.2, 0]); tag(ctx, scene, 'b', 'GESCHÄFT MIT DEINEM DRECK', 'green', 0.45, [0, 2.7, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.p); W.face(ctx.p, 'smug'); pose.idle(ctx.p, t); W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 3 - 1.1); const a = lerp(0.5, -0.2, p); camMove(cam, [Math.sin(a) * 6.5, 2.0, Math.cos(a) * 6.5], [Math.sin(a) * 6, 2.0, Math.cos(a) * 6], [0.2, 1.4, 0], [0.2, 1.5, 0], p); },
  },
  // 3a Pommes, Hundehaare, Gestank
  dreck: {
    setup(scene, ctx) { const r = innenraum(scene, { seed: 9, dirt: 2 }); ctx.items = r.items; W.stink(scene, [0, 0.8, -0.5], 4); W.flies(scene, [0, 1.0, -0.3], 16, 0.6); 
      tag(ctx, scene, 'a', 'POMMES', 'yellow', 0.45, [0, 1.45, -0.4]); tag(ctx, scene, 'b', 'HUNDEHAARE', 'white', 0.45, [0, 1.25, -0.4]); tag(ctx, scene, 'c3', 'RIECHT NACH TOD', 'red', 0.5, [0, 1.05, -0.4]); },
    update(t, d, cam, ctx) { const p = t / d; W.popIn(ctx.a, p * 5 - 0.2); W.popIn(ctx.b, p * 5 - 1.4); W.popIn(ctx.c3, p * 5 - 2.6); camMove(cam, [2.4, 1.4, 0.2], [2.1, 1.35, -0.1], [0, 0.85, -0.4], [0, 0.9, -0.6], p); },
  },
  // 3b Du willst verkaufen → fährst zu ihm
  verkauf: {
    setup(scene, ctx) { D.altbauRow(scene, { z: -12, seed: 14, cars: false }); scene.add(W.ground(300, 0x6a6d72)); const hall = D.tbox(12, 5, 8, 0xd9dde0, D.TX.plaster([4, 2])); hall.position.set(6, 2.5, -2); scene.add(hall); const door = W.box(4, 3.4, 0.1, 0x222222); door.position.set(3, 1.7, 2.05); scene.add(door);
      const sg = W.box(5, 0.8, 0.12, 0x00bcd4, { emissive: 0x0097a7, emissiveIntensity: 0.5 }); sg.position.set(6, 4.3, 2.1); scene.add(sg); const st = W.tag('AUFBEREITUNG', 'white', 0.4); st.position.set(6, 4.3, 2.3); scene.add(st);
      ctx.c = dreckAuto(0x8a1c1c); scene.add(ctx.c); const vs = W.box(0.8, 0.4, 0.02, 0xffeb3b); vs.position.set(0.82, 1.1, 0.3); vs.rotation.y = Math.PI / 2; ctx.c.add(vs); W.flies(scene, [0, 1.4, 0], 10, 1.0);
      tag(ctx, scene, 'a', 'ZU VERKAUFEN', 'yellow', 0.55, [0, 2.9, 0]); },
    update(t, d, cam, ctx) { const p = t / d; const z = lerp(-4, 3, p); ctx.c.position.set(lerp(-3, 2.2, p), 0, 4); ctx.c.rotation.y = Math.PI / 2 - 0.3 * p; ctx.a.position.set(ctx.c.position.x, 2.9, 4); W.popIn(ctx.a, p * 4 - 0.4);
      camMove(cam, [-2, 2.2, 11], [0, 2.4, 10.5], [ctx.c.position.x, 1.2, 4], [ctx.c.position.x, 1.3, 4], 0); },
  },
  // 4 Innenreinigung 100–180 € – Sauger im Innenraum, Krümel verschwinden
  preis: {
    setup(scene, ctx) { const r = innenraum(scene, { seed: 17, dirt: 1 }); ctx.g = r.g; ctx.at = [0, 0.75, -0.6]; ctx.noz = rod([0, 0.7, -0.6], [0.9, 1.2, -0.3]); scene.add(ctx.noz); ctx.p = aufbereiter(); ctx.p.position.set(1.4, 0, -0.9); ctx.p.rotation.y = -Math.PI / 2; scene.add(ctx.p);
      tag(ctx, scene, 'a', 'INNENREINIGUNG', 'white', 0.5, [0, 1.9, -0.4]); tag(ctx, scene, 'b', '100–180 €', 'yellow', 0.8, [0, 1.45, -0.4]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.noz.position.x = Math.sin(t * 4) * 0.3 + 0.45; pose.reset(ctx.p); ctx.p.userData.armR.rotation.x = -1.1; ctx.p.userData.armL.rotation.x = -1.1; W.face(ctx.p, 'neutral');
      ctx.g.children.forEach((o) => { if (o.geometry && o.geometry.parameters && o.geometry.parameters.depth === 0.13 && o.position.x < lerp(-0.6, 0.7, p)) o.visible = false; });
      W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 3 - 0.9); camMove(cam, [2.9, 1.7, 2.2], [2.6, 1.7, 1.8], [0.3, 1.0, -0.4], [0.3, 1.1, -0.4], p); },
  },
  // 5a 4 Autos am Tag – Autos fahren rein und raus
  tag: {
    setup(scene, ctx) { workshop(scene, { lift: false }); ctx.scene = scene; ctx.cs = [0x8a1c1c, 0x2f3b4c, 0xd8d8d8, 0x6b7a4a].map((c, i) => { const a = D.carDetail(c); a.rotation.y = Math.PI / 2; scene.add(a); return a; }); ctx.uhr = W.clock(); ctx.uhr.scale.setScalar(0.4); ctx.uhr.position.set(0, 3.0, -4.3); scene.add(ctx.uhr); },
    update(t, d, cam, ctx) { const p = t / d; ctx.uhr.userData.mh.rotation.z = -t * 10; let n = 0; ctx.cs.forEach((c, i) => { const k = clamp01(p * 4 - i + 0.25); const x = k < 0.35 ? lerp(-9, 0, ease(k / 0.35)) : k < 0.7 ? 0 : lerp(0, 9, ease((k - 0.7) / 0.3)); c.position.set(x, 0, -0.8); c.visible = k > 0 && k < 1; if (k >= 0.35) n = i + 1; });
      if (ctx.ln !== n) { if (ctx.a) ctx.scene.remove(ctx.a); ctx.a = W.tag(`${n} AUTOS AM TAG`, 'white', 0.6); ctx.a.position.set(0, 3.7, 0); ctx.scene.add(ctx.a); ctx.ln = n; } camMove(cam, [0, 2.4, 8], [0, 2.4, 7.5], [0, 1.4, -0.8], [0, 1.5, -0.8], p); },
  },
  // 5b 4 × 150 € = 600 €
  summe: {
    setup(scene, ctx) { workshop(scene, { lift: false }); ctx.st = []; for (let i = 0; i < 4; i++) { const c = W.coinTower(5 + i * 4); c.userData.n = 5 + i * 4; c.position.set(-0.9 + i * 0.6, 0, 0); c.scale.set(0.5, 1, 0.5); scene.add(c); ctx.st.push(c); }
      tag(ctx, scene, 'a', '4 × 150 €', 'yellow', 0.65, [0, 3.0, 0]); tag(ctx, scene, 'b', '= 600 € AN 1 TAG', 'green', 0.6, [0, 2.45, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.st.forEach((c, i) => { c.count = Math.round(c.userData.n * ease(clamp01(p * 3 - i * 0.3))); }); W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 4 - 1.8); camMove(cam, [0, 1.5, 5.0], [0, 1.7, 4.3], [0, 1.2, 0], [0, 1.6, 0], p); },
  },
  // 6a Kosten: Halle, Strom, Sauger, Poliermaschine, Chemie, Helfer
  kosten: {
    setup(scene, ctx) { workshop(scene, { lift: false }); const s = sauger(); s.position.set(-1.6, 0, -1.4); scene.add(s); const sh = W.box(1.6, 1.6, 0.5, 0x546e7a); sh.position.set(1.8, 0.8, -3.6); scene.add(sh); for (let i = 0; i < 8; i++) { const b = W.cyl(0.08, 0.08, 0.3, [0xe53935, 0x43a047, 0x1e88e5, 0xfdd835][i % 4], 8); b.position.set(1.2 + (i % 4) * 0.4, 1.2 + Math.floor(i / 4) * 0.5, -3.3); scene.add(b); }
      ctx.h = aufbereiter(); ctx.h.position.set(0, 0, -0.6); scene.add(ctx.h);
      tag(ctx, scene, 'a', '− HALLE + STROM', 'red', 0.45, [0, 4.0, 0]); tag(ctx, scene, 'b', '− SAUGER + POLIERER', 'red', 0.45, [0, 3.55, 0]); tag(ctx, scene, 'c3', '− CHEMIE', 'red', 0.45, [0, 3.1, 0]); tag(ctx, scene, 'e', 'HELFER ≥ 13,90 €/STD', 'white', 0.45, [0, 2.65, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); W.face(ctx.h, 'sad'); pose.idle(ctx.h, t); W.popIn(ctx.a, p * 5 - 0.2); W.popIn(ctx.b, p * 5 - 1.0); W.popIn(ctx.c3, p * 5 - 1.8); W.popIn(ctx.e, p * 5 - 2.6); camMove(cam, [0.4, 2.4, 7.0], [0.2, 2.6, 6.2], [0, 2.0, -1], [0, 2.3, -1], p); },
  },
  // 6b Rest = Chef
  chef: {
    setup(scene, ctx) { workshop(scene, { lift: false }); const c = D.carDetail(0x111111); c.position.set(0, 0, -2.2); c.rotation.y = 0.3; scene.add(c); ctx.ch = W.suitGuy(); scene.add(ctx.ch); flyBills(ctx, scene, 10); tag(ctx, scene, 'tg', 'REST = CHEF', 'green', 0.7, [0, 3.0, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.ch); W.face(ctx.ch, 'smug'); pose.armsUp(ctx.ch, 0.8, t); updateBills(ctx, t, [-2, 4, -2], [0, 1.5, 0], 0.9, 1.4); W.popIn(ctx.tg, p * 3 - 0.4); camMove(cam, [0.2, 1.6, 4.8], [0.1, 1.7, 4.2], [0, 1.6, 0], [0, 1.7, 0], p); },
  },
  // 7 Sauberes Auto → besserer Verkaufspreis (Preisschild wächst)
  wert: {
    setup(scene, ctx) { D.altbauRow(scene, { z: -9, seed: 21, cars: false }); scene.add(W.ground(300, 0x6a6d72)); ctx.c = D.carDetail(0x8a1c1c); ctx.c.rotation.y = 0.6; scene.add(ctx.c); W.sparkles(scene, [0, 1.2, 0.3], 14, 1.2); ctx.k = kunde(0x2e7d32); ctx.k.position.set(1.9, 0, 1.4); ctx.k.rotation.y = -0.7; scene.add(ctx.k);
      ctx.sg = W.box(0.9, 0.5, 0.03, 0xffeb3b); ctx.sg.position.set(0, 1.3, 1.6); scene.add(ctx.sg); tag(ctx, scene, 'a', 'SAUBER', 'white', 0.55, [0, 3.2, 0]); tag(ctx, scene, 'b', '= BESSERER PREIS', 'green', 0.6, [0, 2.65, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.k); W.face(ctx.k, p > 0.4 ? 'happy' : 'neutral'); if (p > 0.4) pose2.give(ctx.k, 1); const s = 1 + ease(clamp01(p * 2 - 0.4)) * 0.6; ctx.sg.scale.setScalar(s);
      W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 3 - 1.0); camMove(cam, [2.6, 1.9, 6.2], [2.0, 2.0, 5.4], [0.4, 1.2, 0.4], [0.4, 1.4, 0.4], p); },
  },
  // 8a Aufpreise: Hundehaare + Raucherauto
  extras: {
    setup(scene, ctx) { const r = innenraum(scene, { seed: 23, dirt: 1 }); const asc = W.box(0.18, 0.06, 0.12, 0x9e9e9e); asc.position.set(0, 0.98, 1.0); scene.add(asc); for (let i = 0; i < 6; i++) { const k = W.cyl(0.012, 0.012, 0.08, 0xffffff, 5); k.rotation.z = Math.PI / 2; k.position.set(-0.05 + i * 0.02, 1.03, 1.0); scene.add(k); }
      D.puffs(scene, [0, 1.05, 0.9], { n: 8, color: 0xbdbdbd, size: 0.12, rise: 0.6, speed: 0.3, drift: [0, 0, -0.4], opacity: 0.4 });
      tag(ctx, scene, 'a', 'HUNDEHAARE: + €', 'red', 0.5, [0, 1.5, -0.3]); tag(ctx, scene, 'b', 'RAUCHERAUTO: + €', 'red', 0.5, [0, 1.2, -0.3]); },
    update(t, d, cam, ctx) { const p = t / d; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.6); camMove(cam, [2.5, 1.5, 1.0], [2.2, 1.45, 0.6], [0, 0.95, 0], [0, 1.0, -0.2], p); },
  },
  // 8b Ozongerät im Auto, blaues Leuchten: ≈ 120 €
  ozon: {
    setup(scene, ctx) { workshop(scene, { lift: false }); ctx.c = D.carDetail(0x3c3c3c); ctx.c.rotation.y = 0.5; scene.add(ctx.c); const og = W.box(0.4, 0.3, 0.3, 0xeeeeee); og.position.set(0.9, 0.3, 1.3); scene.add(og); const sl = rod([0.9, 0.45, 1.3], [0.45, 1.0, 0.6], 0.04, 0x90a4ae); scene.add(sl);
      ctx.gl = []; for (let i = 0; i < 3; i++) { const h = D.halo(0x4fc3f7, 1.6, 0.6); h.position.set(-0.2 + i * 0.3, 1.15, -0.4 + i * 0.2); scene.add(h); ctx.gl.push(h); } const wn = W.box(0.5, 0.5, 0.02, 0xffeb3b); wn.position.set(1.4, 1.0, 1.0); wn.rotation.y = 0.5; scene.add(wn);
      tag(ctx, scene, 'a', 'OZON', 'white', 0.6, [0, 3.0, 0]); tag(ctx, scene, 'b', '≈ 120 € EXTRA', 'yellow', 0.7, [0, 2.45, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.gl.forEach((h, i) => { h.material.opacity = 0.4 + Math.sin(t * 3 + i) * 0.25; }); W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 3 - 0.9); camMove(cam, [3.4, 2.0, 5.6], [2.8, 2.1, 4.8], [0.2, 1.0, 0.3], [0.2, 1.3, 0.3], p); },
  },
  // 9 Lack: Poliermaschine auf der Motorhaube, Glanz wandert
  lack: {
    setup(scene, ctx) { workshop(scene, { lift: false }); ctx.c = D.carDetail(0xb71c1c); ctx.c.rotation.y = Math.PI / 2; scene.add(ctx.c); ctx.pm = new THREE.Group(); const pad = W.cyl(0.18, 0.18, 0.08, 0xff7043, 14); ctx.pm.add(pad); const bd = W.box(0.15, 0.12, 0.45, 0x263238); bd.position.set(0, 0.12, -0.15); ctx.pm.add(bd); scene.add(ctx.pm);
      ctx.p = aufbereiter(); ctx.p.position.set(1.8, 0, 1.4); ctx.p.rotation.y = -1.0; scene.add(ctx.p); ctx.sh = W.box(0.6, 0.01, 1.0, 0xffffff, { emissive: 0xffffff, emissiveIntensity: 1.5, transparent: true, opacity: 0.35 }); scene.add(ctx.sh); W.sparkles(scene, [1.4, 1.0, 0], 10, 0.6);
      tag(ctx, scene, 'a', 'POLIEREN', 'white', 0.45, [0.7, 3.2, 0]); tag(ctx, scene, 'b', 'VERSIEGELN', 'white', 0.45, [0.7, 2.8, 0]); tag(ctx, scene, 'c3', 'KERAMIK', 'yellow', 0.6, [0.7, 2.35, 0]); },
    update(t, d, cam, ctx) { const p = t / d; const x = 1.4 + Math.sin(t * 2) * 0.35; ctx.pm.position.set(x, 0.92, Math.cos(t * 3) * 0.3); ctx.sh.position.set(lerp(2.0, -2.0, p), 0.9, 0); pose.reset(ctx.p); W.face(ctx.p, 'smug'); ctx.p.userData.armR.rotation.x = -1.2; ctx.p.userData.armL.rotation.x = -1.2;
      W.popIn(ctx.a, p * 5 - 0.2); W.popIn(ctx.b, p * 5 - 1.2); W.popIn(ctx.c3, p * 5 - 2.2); camMove(cam, [-0.6, 2.4, 4.8], [-0.2, 2.3, 4.2], [0.9, 1.0, 0], [0.9, 1.3, 0], p); },
  },
  // 10 Spar-Hack: Stundenlohn-Uhr, er sucht Pommes, Müll vorher raus
  tipp: {
    setup(scene, ctx) { workshop(scene, { lift: false }); ctx.c = D.carDetail(0x2f3b4c); ctx.c.rotation.y = Math.PI / 2; ctx.c.position.set(-0.4, 0, -1.2); scene.add(ctx.c); ctx.uhr = W.clock(); ctx.uhr.scale.setScalar(0.35); ctx.uhr.position.set(1.6, 2.6, -0.2); scene.add(ctx.uhr);
      ctx.p = aufbereiter(); ctx.p.position.set(0.5, 0, 0.2); scene.add(ctx.p); ctx.f = W.box(0.03, 0.03, 0.14, 0xf9c74f); scene.add(ctx.f);
      tag(ctx, scene, 'a', '≈ 50 € / STUNDE', 'yellow', 0.6, [0, 3.5, 0]); tag(ctx, scene, 'b', 'MÜLL VORHER RAUS', 'green', 0.6, [0, 2.95, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.uhr.userData.mh.rotation.z = -t * 6; pose.reset(ctx.p); W.face(ctx.p, 'smug'); pose.holdUp(ctx.p, clamp01(p * 3 - 0.5), t); ctx.p.rotation.y = 0.2; ctx.f.position.set(0.7, lerp(1.0, 2.35, clamp01(p * 3 - 0.5)), 0.25); ctx.f.rotation.x = Math.PI / 2;
      W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 3 - 1.4); camMove(cam, [0.8, 1.9, 5.2], [0.6, 2.0, 4.6], [0.4, 1.6, -0.2], [0.4, 1.8, -0.2], p); },
  },
  // 11a Das dreckigste Auto der Welt: Müllberg, Fliegen
  dreckig: {
    setup(scene, ctx) { workshop(scene, { lift: false }); ctx.c = dreckAuto(0x5d4037); ctx.c.rotation.y = 0.5; scene.add(ctx.c); const r = rnd0(3); for (let i = 0; i < 40; i++) { const b = W.box(0.15 + r() * 0.2, 0.12 + r() * 0.2, 0.15 + r() * 0.2, [0xc62828, 0xffffff, 0x2e7d32, 0x8d6e63, 0xf9c74f][i % 5]); b.position.set((r() - 0.5) * 1.4, 1.45 + r() * 0.5, -0.3 + (r() - 0.5) * 1.6); b.rotation.set(r(), r(), r()); scene.add(b); }
      W.flies(scene, [0, 2.0, 0], 24, 1.4); W.stink(scene, [0, 1.8, 0], 5); ctx.p = aufbereiter(); ctx.p.position.set(2.2, 0, 1.8); ctx.p.rotation.y = -0.8; scene.add(ctx.p); tag(ctx, scene, 'a', 'LEVEL: VERFICKT DRECKIG', 'red', 0.5, [0, 3.6, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.p); W.face(ctx.p, 'shock'); pose.handsOnHead(ctx.p, clamp01(p * 3 - 0.3)); W.popIn(ctx.a, p * 3 - 0.6); camMove(cam, [3.4, 2.6, 6.6], [2.8, 2.4, 5.6], [0.4, 1.3, 0], [0.5, 1.4, 0.3], p); },
  },
  // 11b Unterm Rücksitz wohnt ein Typ – seit 2019
  bewohner: {
    setup(scene, ctx) { innenraum(scene, { seed: 29, dirt: 1 }); ctx.b = W.person({ shirt: 0x6d4c41, hat: 'hair', hair: 0x9e9e9e }); ctx.b.scale.setScalar(0.55); scene.add(ctx.b); const bart = W.box(0.36, 0.3, 0.1, 0xbdbdbd); bart.position.set(0, -0.02, 0.24); ctx.b.userData.head.add(bart);
      const kl = W.box(0.08, 0.1, 0.06, 0xffeb3b, { emissive: 0xffc107, emissiveIntensity: 1.2 }); kl.position.set(-0.35, 0.5, -0.75); scene.add(kl); const tv = W.box(0.15, 0.1, 0.02, 0x4fc3f7, { emissive: 0x29b6f6, emissiveIntensity: 1.0 }); tv.position.set(0.3, 0.5, -0.8); scene.add(tv);
      tag(ctx, scene, 'a', 'WOHNT HIER', 'yellow', 0.55, [0, 1.5, -0.6]); tag(ctx, scene, 'tb', 'SEIT 2019', 'red', 0.6, [0, 1.2, -0.6]); },
    update(t, d, cam, ctx) { const p = t / d; const k = ease(clamp01(p * 2 - 0.2)); ctx.b.position.set(0, lerp(-0.2, 0.2, k), -0.7); ctx.b.rotation.y = 0.9; pose.reset(ctx.b); W.face(ctx.b, 'neutral'); ctx.b.userData.armR.rotation.set(-2.4 * k, 0, 0.3 + Math.sin(t * 6) * 0.2);
      W.popIn(ctx.a, p * 3 - 0.8); W.popIn(ctx.tb, p * 3 - 1.6); camMove(cam, [2.5, 1.4, 0.6], [2.2, 1.35, 0.3], [0, 0.85, -0.6], [0, 0.95, -0.7], p); },
  },
  // 12 Er zahlt Miete in Form von Innenreinigung – Mietvertrag, monatlicher Termin
  miete: {
    setup(scene, ctx) { workshop(scene, { lift: false }); ctx.c = D.carDetail(0x5d4037); ctx.c.rotation.y = 0.4; ctx.c.position.set(-0.6, 0, -0.8); scene.add(ctx.c); const mb = W.box(0.3, 0.4, 0.2, 0xfdd835); mb.position.set(0.4, 0.2, 1.4); scene.add(mb); const nm = W.tag('BRIEFKASTEN', 'white', 0.25); nm.position.set(0.4, 0.55, 1.55); scene.add(nm);
      ctx.b = W.person({ shirt: 0x6d4c41, hat: 'hair', hair: 0x9e9e9e }); const bart = W.box(0.36, 0.3, 0.1, 0xbdbdbd); bart.position.set(0, -0.02, 0.24); ctx.b.userData.head.add(bart); ctx.b.position.set(0.9, 0, 1.1); ctx.b.rotation.y = 0.4; scene.add(ctx.b);
      ctx.p = aufbereiter(); ctx.p.position.set(2.3, 0, 1.3); ctx.p.rotation.y = -1.2; scene.add(ctx.p); ctx.v = W.paper(0.4, 0.55); scene.add(ctx.v);
      tag(ctx, scene, 'a', 'MIETVERTRAG', 'white', 0.5, [1.2, 3.3, 0]); tag(ctx, scene, 'tb', 'INNENREINIGUNG 1× IM MONAT', 'yellow', 0.36, [1.2, 2.85, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.b); W.face(ctx.b, 'happy'); pose2.give(ctx.b, clamp01(p * 3 - 0.5)); pose.reset(ctx.p); W.face(ctx.p, p > 0.6 ? 'sad' : 'shock'); const k = clamp01(p * 2.5 - 0.8); ctx.v.position.set(lerp(1.3, 1.9, k), 1.35, 1.5); ctx.v.rotation.y = -0.5;
      W.popIn(ctx.a, p * 4 - 0.4); W.popIn(ctx.tb, p * 3 - 1.2); camMove(cam, [1.4, 1.9, 6.0], [1.2, 2.0, 5.2], [1.2, 1.4, 0.8], [1.3, 1.6, 0.8], p); },
  },
};
export const sky = { hook: 'indoor', krumen: 'indoor', name: 'indoor', dreck: 'indoor', verkauf: 'day', preis: 'indoor', tag: 'indoor', summe: 'indoor', kosten: 'indoor', chef: 'indoor', wert: 'day', extras: 'indoor', ozon: 'indoor', lack: 'indoor', tipp: 'indoor', dreckig: 'indoor', bewohner: 'indoor', miete: 'indoor' };
