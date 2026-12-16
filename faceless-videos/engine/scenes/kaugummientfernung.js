// 022 Kaugummi-Entferner – Stadt zahlt fürs Wegmachen, Plotwist: Riesenkugel als Nachfüllpack für den Automaten-Typen.
import * as THREE from 'three';
import * as W from '../world.js';
import * as D from '../detail.js';
import { flyBills, updateBills } from './_common.js';
import { tag } from './_auto.js';
const { pose, pose2, camMove, clamp01, ease, lerp } = W;

const GUM = 0xb9b4ac, PINK = 0xf48fb1;
function rnd0(seed) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }

// Fußgängerzone: Pflaster, Altbauten, Bänke, Mülleimer, Blumenkübel, Kaugummi-Flecken überall
function zone(scene, { seed = 3, crowdN = 8, spots = 160, z = -7, area = [[-6, 6], [-3, 4]] } = {}) {
  const r = rnd0(seed);
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), D.mat(0xa29c94, D.TX.cobble([40, 40]))); gr.rotation.x = -Math.PI / 2; gr.position.y = 0.012; gr.receiveShadow = true; scene.add(gr);
  D.altbauRow(scene, { z, lit: 0.35, seed: seed + 2, cars: false, colors: [0xe8dccb, 0xd9c2a6, 0xe3c7c0, 0xeadfb4, 0xc9d3dc] });
  // Ladenfronten (Markisen) an der Häuserreihe
  for (let x = -14; x <= 14; x += 4.5) { const aw = W.box(3.2, 0.12, 1.2, [0xc62828, 0x2e7d32, 0x1565c0, 0xef6c00][Math.floor(r() * 4)]); aw.position.set(x, 2.6, z + 0.7); aw.rotation.x = 0.25; scene.add(aw); }
  for (const x of [-4.5, 4.5]) { const b = W.box(1.6, 0.08, 0.45, 0x8d6e63); b.position.set(x, 0.45, -1.8); scene.add(b); const l = W.box(1.6, 0.4, 0.06, 0x8d6e63); l.position.set(x, 0.7, -2.0); scene.add(l); for (const dx of [-0.7, 0.7]) { const f = W.box(0.06, 0.45, 0.4, 0x37474f); f.position.set(x + dx, 0.22, -1.8); scene.add(f); } }
  for (const x of [-2.8, 6.4]) { const k = W.cyl(0.4, 0.32, 0.6, 0x8d8d8d, 10); k.position.set(x, 0.3, -2.4); scene.add(k); const pl = W.ball(0.45, 0x2e7d32, 1); pl.position.set(x, 0.85, -2.4); scene.add(pl); }
  const bin = W.cyl(0.22, 0.2, 0.8, 0x37474f, 10); bin.position.set(2.6, 0.4, -2.3); scene.add(bin);
  // Kaugummi-Flecken (instanced)
  const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 0.01, 10), W.M(GUM), spots); const o = new THREE.Object3D();
  for (let i = 0; i < spots; i++) { const s = 0.035 + r() * 0.035; o.position.set(area[0][0] + r() * (area[0][1] - area[0][0]), 0.02, area[1][0] + r() * (area[1][1] - area[1][0])); o.scale.set(s, 1, s * (0.8 + r() * 0.4)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
  scene.add(im);
  if (crowdN) D.crowd(scene, { n: crowdN, area: [[-12, 12], [z + 2.2, z + 3.6]], hats: false, seed });
  return im;
}
function entferner() { const p = W.person({ shirt: 0x1565c0, pants: 0x0d47a1, hat: 'cap', cap: 0xff8f00 }); const v = W.box(0.64, 0.3, 0.38, 0xd4ff3a, { emissive: 0x9acd32, emissiveIntensity: 0.5 }); v.position.set(0, 0.5, 0); p.userData.torso.add(v); return p; }
function passant(shirt = 0x7e57c2) { return W.person({ shirt, hat: 'hair', hair: 0x3e2723 }); }
// Dampfgerät auf Rädern mit Schlauch
function steamer() { const g = new THREE.Group(); const b = W.box(0.7, 0.75, 0.5, 0xffc107); b.position.y = 0.55; g.add(b); const tank = W.cyl(0.18, 0.18, 0.5, 0xb0bec5, 10); tank.position.set(0, 1.15, 0); g.add(tank); const d = W.box(0.25, 0.15, 0.02, 0x263238, { emissive: 0xff5252, emissiveIntensity: 0.8 }); d.position.set(0, 0.75, 0.26); g.add(d);
  for (const x of [-0.3, 0.3]) { const w = W.cyl(0.14, 0.14, 0.08, 0x212121, 10); w.rotation.z = Math.PI / 2; w.position.set(x, 0.14, 0); g.add(w); } return g; }
// Stab zwischen zwei Punkten
function rod(a, b, r = 0.025, color = 0x455a64) { const v = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)); const m = W.cyl(r, r, v.length(), color, 6); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize()); return m; }
// Entferner mit Lanze + Bürstenkopf vor sich
function crew(scene, x, z, ry = 0) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); const p = entferner(); g.add(p); const head = W.cyl(0.22, 0.22, 0.1, 0x37474f, 14); head.position.set(0.15, 0.06, 0.95); g.add(head);
  const br = W.cyl(0.21, 0.21, 0.04, 0xfdd835, 12); br.position.set(0.15, 0.015, 0.95); g.add(br); g.add(rod([0.25, 0.95, 0.35], [0.15, 0.1, 0.95]));
  const st = steamer(); st.position.set(-0.9, 0, -0.3); g.add(st); return { g, p, head, br }; }
function gumBall(r = 0.05) { return W.ball(r, PINK, 1); }

export const shots = {
  // 1a Typ dampft Kaugummi vom Pflaster – Stadt zahlt
  hook: {
    setup(scene, ctx) { zone(scene, { seed: 4 }); ctx.c = crew(scene, 0, 0, 0.3); D.puffs(scene, [0.45, 0.1, 0.9], { n: 10, color: 0xf2f2f2, size: 0.18, rise: 1.4, speed: 0.6 });
      tag(ctx, scene, 'a', 'STADT ZAHLT', 'green', 0.7, [0, 2.7, 0]); tag(ctx, scene, 'b', 'FÜR DEINEN KAUGUMMI', 'yellow', 0.45, [0, 2.25, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.c.p); W.face(ctx.c.p, 'smug'); ctx.c.p.userData.armR.rotation.x = -0.6; ctx.c.p.userData.armL.rotation.x = -0.6; ctx.c.br.rotation.y = t * 12;
      W.popIn(ctx.a, p * 3 - 0.3); W.popIn(ctx.b, p * 3 - 1.0); camMove(cam, [1.8, 1.4, 4.6], [1.2, 1.7, 4.2], [0.2, 0.8, 0.6], [0.1, 1.5, 0.4], p); },
  },
  // 1b Rathaus, Steuer-Scheine fliegen zum Entferner
  stadt: {
    setup(scene, ctx) { const gr = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), D.mat(0xa29c94, D.TX.cobble([40, 40]))); gr.rotation.x = -Math.PI / 2; scene.add(gr);
      const rh = D.tbox(12, 8, 5, 0xe6d3b3, D.TX.plaster([4, 3])); rh.position.set(0, 4, -10); scene.add(rh); const tw = D.tbox(3, 14, 3, 0xe6d3b3, D.TX.plaster([1, 4])); tw.position.set(0, 7, -9); scene.add(tw);
      const rf = new THREE.Mesh(new THREE.ConeGeometry(2.4, 4, 4), D.mat(0x2f5d50, null, { flat: true })); rf.rotation.y = Math.PI / 4; rf.position.set(0, 16, -9); scene.add(rf);
      for (let i = 0; i < 5; i++) { const w = W.box(1.0, 1.6, 0.05, 0xffe9a8, { emissive: 0xffd27a, emissiveIntensity: 0.4 }); w.position.set(-4.4 + i * 2.2, 3.5, -7.47); scene.add(w); }
      const dr = W.door(0x5d4037, { backing: true }); dr.position.set(0, 0, -7.5); scene.add(dr); const lab = W.tag('RATHAUS', 'white', 0.45); lab.position.set(0, 6.6, -7.3); scene.add(lab);
      ctx.c = crew(scene, 1.4, 0.5, -0.4); flyBills(ctx, scene, 12); tag(ctx, scene, 'a', 'DEINE STEUERN', 'red', 0.65, [0, 3.0, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.c.p); W.face(ctx.c.p, 'happy'); pose.armsUp(ctx.c.p, 0.7, t); updateBills(ctx, t, [0, 3.5, -7], [1.4, 1.6, 0.5], 0.8, 1.6);
      W.popIn(ctx.a, p * 3 - 0.4); camMove(cam, [-1.5, 1.8, 7.5], [-0.8, 2.2, 6.4], [0.5, 2.4, -3], [0.6, 2.0, -1], p); },
  },
  // 2 Name: zieht mit Dampfgerät durch die Fußgängerzone
  name: {
    setup(scene, ctx) { zone(scene, { seed: 7, crowdN: 10 }); ctx.p = entferner(); scene.add(ctx.p); ctx.st = steamer(); scene.add(ctx.st);
      tag(ctx, scene, 'a', 'KAUGUMMI-ENTFERNER', 'yellow', 0.6, [0, 3.2, 0]); tag(ctx, scene, 'b', 'DAUER-GESCHÄFT', 'green', 0.55, [0, 2.65, 0]); },
    update(t, d, cam, ctx) { const p = t / d; const x = lerp(-3, 2, p); ctx.p.position.set(x, 0, 0.5); ctx.p.rotation.y = Math.PI / 2; pose.reset(ctx.p); pose.walk(ctx.p, t, 0.7); W.face(ctx.p, 'smug'); ctx.p.userData.armL.rotation.x = 0.4;
      ctx.st.position.set(x - 1.0, 0, 0.5); ctx.st.rotation.y = Math.PI / 2; ctx.a.position.x = x; ctx.b.position.x = x; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 3 - 1.3); camMove(cam, [x - 0.5, 1.9, 6.2], [x + 0.3, 1.8, 5.6], [x, 1.4, 0.5], [x, 1.5, 0.5], p); },
  },
  // 3a Passant spuckt Kaugummi aufs Pflaster
  spucken: {
    setup(scene, ctx) { zone(scene, { seed: 11, crowdN: 6 }); ctx.h = passant(); ctx.h.position.set(0, 0, 0); ctx.h.rotation.y = 0.4; scene.add(ctx.h); ctx.g = gumBall(0.05); scene.add(ctx.g); tag(ctx, scene, 'a', 'PTUI', 'white', 0.6, [0.9, 2.5, 0.4]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); W.face(ctx.h, 'smug'); const k = clamp01(p * 2.2 - 0.6); ctx.h.userData.head.rotation.x = -0.25 * Math.sin(Math.min(1, k * 2) * Math.PI);
      ctx.g.position.set(lerp(0.12, 1.0, k), k < 1 ? 1.72 + 0.5 * k - 1.7 * k * k * 1.0 + (k > 0.9 ? 0 : 0) : 0.03, lerp(0.25, 1.3, k)); if (ctx.g.position.y < 0.03) ctx.g.position.y = 0.03; if (k >= 1) ctx.g.scale.set(1.6, 0.25, 1.6);
      W.popIn(ctx.a, p * 2.2 - 0.6); camMove(cam, [2.4, 1.8, 4.8], [2.0, 1.6, 4.3], [0.4, 1.4, 0.6], [0.6, 1.0, 0.9], p); },
  },
  // 3b Nahaufnahme Fleck wird platt + grau, 2 Tage später
  fleck: {
    setup(scene, ctx) { zone(scene, { seed: 13, crowdN: 0, spots: 60, area: [[-1.5, 1.5], [-1.2, 1.2]] }); ctx.g = W.ball(0.08, PINK, 1); ctx.g.position.set(0, 0.06, 0); scene.add(ctx.g);
      for (let i = 0; i < 3; i++) { const sh = W.person({ shirt: 0x546e7a }); sh.position.set(-3 + i * 3, 0, -2.2 + i * 0.3); sh.rotation.y = Math.PI / 2; scene.add(sh); (ctx.ws ||= []).push(sh); }
      tag(ctx, scene, 'a', '2 TAGE SPÄTER', 'white', 0.5, [0, 0.85, 0]); tag(ctx, scene, 'b', 'KLEBT FÜR IMMER', 'red', 0.6, [0, 0.6, 0]); },
    update(t, d, cam, ctx) { const p = t / d; const k = ease(clamp01(p * 1.6)); ctx.g.scale.set(1 + k * 1.2, lerp(0.75, 0.08, k), 1 + k * 1.0); ctx.g.position.y = lerp(0.06, 0.02, k); ctx.g.material.color.setHex(k > 0.6 ? GUM : PINK).lerp(new THREE.Color(GUM), k);
      ctx.ws.forEach((w, i) => { w.position.x = -3 + i * 3 + ((t * 1.4) % 6) - 3; pose.reset(w); pose.walk(w, t + i, 0.8); }); W.popIn(ctx.a, p * 3 - 0.5); W.popIn(ctx.b, p * 3 - 1.6); camMove(cam, [0.3, 0.75, 1.7], [0.2, 0.65, 1.4], [0, 0.1, 0], [0, 0.4, 0], p); },
  },
  // 4 Preis: 1 m² markiert, 3–20 € pro m² (Wien)
  preis: {
    setup(scene, ctx) { zone(scene, { seed: 17, crowdN: 4, spots: 120, area: [[-3, 3], [-1.5, 2]] }); const fr = []; for (const [w, h, x, z] of [[1, 0.04, 0, -0.5], [1, 0.04, 0, 0.5], [0.04, 1, -0.5, 0], [0.04, 1, 0.5, 0]]) { const b = W.box(w, 0.02, h, 0xffd400, { emissive: 0xffb300, emissiveIntensity: 0.6 }); b.position.set(x, 0.03, z + 0.5); scene.add(b); fr.push(b); } ctx.fr = fr;
      ctx.c = crew(scene, -1.4, 0.2, 0.9); tag(ctx, scene, 'a', 'WIEN', 'white', 0.5, [0, 1.7, 0.5]); tag(ctx, scene, 'b', '3–20 € PRO m²', 'yellow', 0.7, [0, 1.25, 0.5]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.fr.forEach((b, i) => { b.scale.setScalar(1); b.visible = p * 6 > i * 0.5; }); pose.reset(ctx.c.p); W.face(ctx.c.p, 'smug'); ctx.c.p.userData.armR.rotation.x = -0.6; ctx.c.br.rotation.y = t * 12;
      W.popIn(ctx.a, p * 4 - 0.4); W.popIn(ctx.b, p * 3 - 0.9); camMove(cam, [0.4, 2.8, 4.2], [0.2, 2.4, 3.6], [0, 0.3, 0.5], [0, 0.8, 0.5], p); },
  },
  // 5a Platz 500 m² – Raster leuchtet Feld für Feld
  platz: {
    setup(scene, ctx) { zone(scene, { seed: 19, crowdN: 6, spots: 300, area: [[-10, 10], [-6, 6]] }); ctx.cells = []; for (let i = 0; i < 25; i++) for (let j = 0; j < 20; j++) { const c = W.box(0.9, 0.01, 0.55, 0x66bb6a, { emissive: 0x2e7d32, emissiveIntensity: 0.6, transparent: true, opacity: 0.55 }); c.position.set(-11.5 + i * 0.96, 0.03, -5.5 + j * 0.6); c.visible = false; scene.add(c); ctx.cells.push(c); }
      ctx.scene = scene; },
    update(t, d, cam, ctx) { const p = t / d; const n = Math.floor(clamp01(p * 1.3) * 500); ctx.cells.forEach((c, i) => { c.visible = i < n; }); if (ctx.ln !== Math.floor(n / 25)) { if (ctx.a) ctx.scene.remove(ctx.a); ctx.a = W.tag(`${n} m²`, 'white', 0.8); ctx.a.position.set(0, 4.5, 0); ctx.scene.add(ctx.a); ctx.ln = Math.floor(n / 25); }
      camMove(cam, [0, 14, 11], [0, 12, 9], [0, 0, -0.5], [0, 0, -0.5], p); },
  },
  // 5b 500 × 10 € = 5.000 €
  summe: {
    setup(scene, ctx) { zone(scene, { seed: 23, crowdN: 4 }); ctx.st = []; for (let i = 0; i < 5; i++) { const c = W.coinTower(4 + i * 4); c.userData.n = 4 + i * 4; c.position.set(-1.2 + i * 0.6, 0, 0); c.scale.set(0.5, 1, 0.5); scene.add(c); ctx.st.push(c); }
      tag(ctx, scene, 'a', '500 m² × 10 €', 'yellow', 0.6, [0, 3.0, 0]); tag(ctx, scene, 'b', '= 5.000 € FÜR 1 PLATZ', 'green', 0.55, [0, 2.45, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.st.forEach((c, i) => { c.count = Math.round(c.userData.n * ease(clamp01(p * 3 - i * 0.25))); }); W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 4 - 1.8); camMove(cam, [0, 1.5, 5.0], [0, 1.7, 4.3], [0, 1.2, 0], [0, 1.6, 0], p); },
  },
  // 6a Kosten – nachts schrubben, Transporter
  kosten: {
    setup(scene, ctx) { zone(scene, { seed: 29, crowdN: 0 }); const v = W.van(0xf2f2f2); v.position.set(2.6, 0, -0.8); v.rotation.y = -0.4; scene.add(v); ctx.c = crew(scene, -0.8, 0.6, 0.5); D.puffs(scene, [-0.25, 0.1, 1.4], { n: 8, color: 0xeeeeee, size: 0.16, rise: 1.2, speed: 0.5 });
      for (const x of [-5, 5]) { const l = D.streetLamp({ h: 4.2 }); l.position.set(x, 0, -1.5); scene.add(l); }
      tag(ctx, scene, 'a', '− MASCHINE', 'red', 0.45, [0, 4.1, 0]); tag(ctx, scene, 'b', '− STROM + WASSER', 'red', 0.45, [0, 3.65, 0]); tag(ctx, scene, 't3', '− TRANSPORTER', 'red', 0.45, [0, 3.2, 0]); tag(ctx, scene, 'e', 'LOHN ≥ 13,90 €/STD', 'white', 0.45, [0, 2.75, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.c.p); W.face(ctx.c.p, 'sad'); ctx.c.p.userData.armR.rotation.x = -0.6; ctx.c.br.rotation.y = t * 12; W.popIn(ctx.a, p * 5 - 0.2); W.popIn(ctx.b, p * 5 - 1.0); W.popIn(ctx.t3, p * 5 - 1.8); W.popIn(ctx.e, p * 5 - 2.6);
      camMove(cam, [0.6, 2.4, 7.6], [0.3, 2.6, 6.8], [0, 2.0, 0], [0, 2.3, 0], p); },
  },
  // 6b Rest = Chef
  chef: {
    setup(scene, ctx) { zone(scene, { seed: 31, crowdN: 5 }); ctx.ch = W.suitGuy(); scene.add(ctx.ch); flyBills(ctx, scene, 10); tag(ctx, scene, 'tg', 'REST = CHEF', 'green', 0.7, [0, 3.0, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.ch); W.face(ctx.ch, 'smug'); pose.armsUp(ctx.ch, 0.8, t); updateBills(ctx, t, [-2, 4, -2], [0, 1.5, 0], 0.9, 1.4); W.popIn(ctx.tg, p * 3 - 0.4); camMove(cam, [0.2, 1.6, 4.8], [0.1, 1.7, 4.2], [0, 1.6, 0], [0, 1.7, 0], p); },
  },
  // 7 Hanau: ≈ 17.000 € im Jahr für einen Platz (Brunnen in der Mitte)
  hanau: {
    setup(scene, ctx) { zone(scene, { seed: 37, crowdN: 12, spots: 400, area: [[-9, 9], [-5, 5]] }); const br = W.cyl(2.2, 2.4, 0.6, 0x9e9e9e, 20); br.position.set(0, 0.3, -2); scene.add(br); const wa = W.cyl(2.0, 2.0, 0.05, 0x4fc3f7, 20, { emissive: 0x0288d1, emissiveIntensity: 0.3 }); wa.position.set(0, 0.58, -2); scene.add(wa); const sp = W.cyl(0.3, 0.4, 1.6, 0xbdbdbd, 10); sp.position.set(0, 1.2, -2); scene.add(sp);
      D.puffs(scene, [0, 2.0, -2], { n: 8, color: 0xbfe8ff, size: 0.12, rise: 0.6, speed: 0.8, drift: [0, 0, 0], opacity: 0.6 }); ctx.c = crew(scene, 2.6, 1.2, -0.6); ctx.c2 = crew(scene, -2.8, 0.8, 0.7);
      tag(ctx, scene, 'a', 'HANAU', 'white', 0.55, [0, 4.6, -2]); tag(ctx, scene, 'b', '≈ 17.000 € / JAHR', 'yellow', 0.75, [0, 4.0, -2]); tag(ctx, scene, 'c3', 'NUR KAUGUMMI', 'red', 0.5, [0, 3.45, -2]); },
    update(t, d, cam, ctx) { const p = t / d; for (const c of [ctx.c, ctx.c2]) { pose.reset(c.p); c.p.userData.armR.rotation.x = -0.6; c.br.rotation.y = t * 12; } W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 3 - 0.6); W.popIn(ctx.c3, p * 3 - 1.4);
      const a = lerp(-0.5, 0.5, p); camMove(cam, [Math.sin(a) * 11, 6, Math.cos(a) * 11 - 2], [Math.sin(a) * 10, 5.5, Math.cos(a) * 10 - 2], [0, 1.6, -2], [0, 1.8, -2], p); },
  },
  // 8 Dampf 150 °C – Nahaufnahme, Fleck verschwindet
  dampf: {
    setup(scene, ctx) { zone(scene, { seed: 41, crowdN: 0, spots: 40, area: [[-1.6, 1.6], [-1.4, 0.3]] }); ctx.sp = []; for (let i = 0; i < 5; i++) { const s = W.cyl(0.07, 0.07, 0.012, GUM, 10); s.position.set(-0.8 + i * 0.4, 0.022, 0.6); scene.add(s); ctx.sp.push(s); }
      ctx.h = W.cyl(0.22, 0.22, 0.1, 0x37474f, 14); scene.add(ctx.h); ctx.b = W.cyl(0.21, 0.21, 0.04, 0xfdd835, 12); scene.add(ctx.b); ctx.r = rod([0, 0.1, 0], [0, 1.2, -0.6]); scene.add(ctx.r); ctx.at = [0, 0.1, 0.6]; ctx.pf = D.puffs(scene, ctx.at, { n: 10, color: 0xffffff, size: 0.08, rise: 0.7, speed: 0.7, drift: [0, 0, 0.2], opacity: 0.4 });
      tag(ctx, scene, 'a', 'DAMPF ≈ 150 °C', 'red', 0.6, [0, 1.05, 0.4]); },
    update(t, d, cam, ctx) { const p = t / d; const x = lerp(-1.2, 1.2, p); ctx.h.position.set(x, 0.06, 0.6); ctx.b.position.set(x, 0.015, 0.6); ctx.at[0] = x; ctx.b.rotation.y = t * 14; ctx.r.position.set(x, 0.65, 0.3); 
      ctx.sp.forEach((s) => { if (s.position.x < x - 0.15) s.visible = false; }); W.popIn(ctx.a, p * 4 - 0.3); camMove(cam, [x * 0.5 + 0.3, 1.3, 2.9], [x * 0.5 + 0.3, 1.2, 2.6], [x * 0.6, 0.2, 0.5], [x * 0.6, 0.3, 0.5], p); },
  },
  // 9a Nächster Tag: alle spucken neu
  neu: {
    setup(scene, ctx) { zone(scene, { seed: 43, crowdN: 4, spots: 10 }); ctx.hs = []; ctx.gs = []; for (let i = 0; i < 4; i++) { const h = passant([0x7e57c2, 0x2e7d32, 0xc62828, 0x455a64][i]); h.position.set(-3 + i * 2, 0, -0.5 + (i % 2) * 0.8); h.rotation.y = 0.3 - i * 0.15; scene.add(h); ctx.hs.push(h); const g = gumBall(0.05); scene.add(g); ctx.gs.push(g); }
      tag(ctx, scene, 'a', 'NÄCHSTER TAG', 'white', 0.55, [0, 3.2, 0]); tag(ctx, scene, 'b', 'NEUE FLECKEN', 'red', 0.55, [0, 2.65, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.hs.forEach((h, i) => { pose.reset(h); W.face(h, 'smug'); const k = clamp01(p * 2.5 - 0.3 - i * 0.3); const g = ctx.gs[i]; const x0 = h.position.x, z0 = h.position.z; g.position.set(x0 + 0.1 + k * 0.6, Math.max(0.03, 1.72 + 0.6 * k - 2.3 * k * k), z0 + 0.25 + k * 0.9); if (k >= 1) g.scale.set(1.6, 0.25, 1.6); });
      W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 3 - 1.4); camMove(cam, [0, 2.2, 7.0], [0, 2.0, 6.2], [0, 1.0, 0.2], [0, 1.1, 0.2], p); },
  },
  // 9b Zeitraffer: Tag-Zähler, Platz wird nie fertig
  ewig: {
    setup(scene, ctx) { ctx.im = zone(scene, { seed: 47, crowdN: 10, spots: 300 }); ctx.scene = scene; ctx.c = crew(scene, 0, 0.6, 0.2); ctx.sun = W.ball(1.2, 0xfff3c4, 1, { emissive: 0xffe08a, emissiveIntensity: 1.5 }); scene.add(ctx.sun);
      tag(ctx, scene, 'b', 'KUNDE FÜR IMMER', 'green', 0.6, [0, 2.45, 0]); },
    update(t, d, cam, ctx) { const p = t / d; const day = 1 + Math.floor(p * 364); if (ctx.ld !== day) { if (ctx.a) ctx.scene.remove(ctx.a); ctx.a = W.tag(`TAG ${day}`, 'white', 0.65); ctx.a.position.set(0, 3.0, 0); ctx.scene.add(ctx.a); ctx.ld = day; } ctx.im.count = 150 + Math.floor(Math.abs(Math.sin(t * 5)) * 150);
      const a = t * 5; ctx.sun.position.set(Math.cos(a) * 18, Math.sin(a) * 12 + 4, -20); pose.reset(ctx.c.p); ctx.c.p.userData.armR.rotation.x = -0.6; ctx.c.br.rotation.y = t * 12; W.face(ctx.c.p, 'sad'); W.popIn(ctx.b, p * 3 - 1.0);
      camMove(cam, [1.2, 2.0, 5.2], [0.8, 2.0, 4.6], [0, 1.4, 0.4], [0, 1.5, 0.4], p); },
  },
  // 10 Bußgeld-Warnung: Ordnungsamt erwischt Spucker
  tipp: {
    setup(scene, ctx) { zone(scene, { seed: 53, crowdN: 5 }); ctx.h = passant(0xef6c00); ctx.h.position.set(-0.6, 0, 0.3); ctx.h.rotation.y = 0.5; scene.add(ctx.h); ctx.o = W.person({ shirt: 0x1a237e, pants: 0x1a237e, hat: 'cap', cap: 0x1a237e }); ctx.o.position.set(0.9, 0, 0.2); ctx.o.rotation.y = -0.7; scene.add(ctx.o);
      ctx.blk = W.box(0.22, 0.3, 0.03, 0xffffff); scene.add(ctx.blk); ctx.g = gumBall(0.045); ctx.g.position.set(-0.2, 0.03, 0.9); ctx.g.scale.set(1.6, 0.25, 1.6); scene.add(ctx.g);
      tag(ctx, scene, 'a', 'BUSSGELD', 'red', 0.6, [0, 3.3, 0]); tag(ctx, scene, 'b', 'BW: BIS 250 €', 'yellow', 0.65, [0, 2.75, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); W.face(ctx.h, p > 0.4 ? 'shock' : 'smug'); if (p > 0.4) pose.shrug(ctx.h, 1); pose.reset(ctx.o); W.face(ctx.o, 'angry'); pose.stop(ctx.o, 1); ctx.blk.position.set(0.75, 1.25, 0.55); ctx.blk.rotation.y = -0.7;
      W.popIn(ctx.a, p * 4 - 0.4); W.popIn(ctx.b, p * 3 - 1.0); camMove(cam, [0.2, 1.9, 4.8], [0.1, 1.9, 4.2], [0.1, 1.5, 0.3], [0.1, 1.6, 0.3], p); },
  },
  // 11 Riesen-Kaugummikugel, 3 Meter
  kugel: {
    setup(scene, ctx) { zone(scene, { seed: 59, crowdN: 10, spots: 30 }); ctx.k = new THREE.Group(); const b = W.ball(1, 0xd8a3b8, 2); ctx.k.add(b); const r = rnd0(5); for (let i = 0; i < 40; i++) { const s = W.ball(0.12 + r() * 0.1, [GUM, PINK, 0x81d4fa, 0xa5d6a7, 0xfff59d][i % 5], 0); const v = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(); s.position.copy(v.multiplyScalar(0.96)); ctx.k.add(s); } scene.add(ctx.k);
      ctx.p = entferner(); scene.add(ctx.p); ctx.lat = W.box(0.08, 3, 0.08, 0xffd400); ctx.lat.position.set(2.4, 1.5, 0); scene.add(ctx.lat); for (let i = 0; i <= 3; i++) { const m = W.box(0.3, 0.04, 0.1, 0x111111); m.position.set(2.4, i, 0.05); scene.add(m); }
      tag(ctx, scene, 'a', '3 METER', 'yellow', 0.75, [0, 4.0, 0]); },
    update(t, d, cam, ctx) { const p = t / d; const r = lerp(0.35, 1.5, ease(clamp01(p * 1.3))); const x = lerp(-2.5, 0.4, p); ctx.k.scale.setScalar(r); ctx.k.position.set(x, r, 0); ctx.k.rotation.z = -x / r; ctx.p.position.set(x - r - 0.45, 0, 0); ctx.p.rotation.y = Math.PI / 2; pose.reset(ctx.p); pose.push(ctx.p); pose.walk(ctx.p, t, 0.4); ctx.p.userData.armL.rotation.x = -1.3; ctx.p.userData.armR.rotation.x = -1.3; W.face(ctx.p, 'angry');
      W.popIn(ctx.a, p * 3 - 1.2); camMove(cam, [-0.5, 2.4, 9.5], [0, 2.6, 8.5], [-0.5, 1.6, 0], [0.4, 1.8, 0], p); },
  },
  // 12 Verkauft die Kugel als Nachfüllpack an den Automaten-Typen
  automat: {
    setup(scene, ctx) { zone(scene, { seed: 61, crowdN: 6, spots: 30 }); const gm = W.gumMachine(0xd62828); gm.scale.setScalar(2.6); gm.position.set(1.6, 0, -1.4); scene.add(gm); ctx.gm = gm;
      ctx.k = W.ball(1.5, 0xd8a3b8, 2); ctx.k.position.set(-2.4, 1.5, -0.8); scene.add(ctx.k); ctx.p = entferner(); ctx.p.position.set(-0.4, 0, 0.6); ctx.p.rotation.y = 0.3; scene.add(ctx.p);
      ctx.a2 = W.person({ shirt: 0x6d4c41, hat: 'hair', hair: 0x9e9e9e }); ctx.a2.position.set(0.6, 0, 0.8); ctx.a2.rotation.y = -0.7; scene.add(ctx.a2); ctx.bill = W.bill(); scene.add(ctx.bill);
      tag(ctx, scene, 'a', 'NACHFÜLLPACK', 'yellow', 0.65, [0, 4.6, 0]); tag(ctx, scene, 'b', 'GEBRAUCHT', 'red', 0.5, [0, 4.05, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.p); W.face(ctx.p, 'smug'); pose2.give(ctx.p, clamp01(p * 3 - 1)); pose.reset(ctx.a2); W.face(ctx.a2, p > 0.5 ? 'happy' : 'neutral'); pose2.give(ctx.a2, clamp01(p * 3 - 1.2));
      const k = clamp01(p * 2.5 - 1.2); ctx.bill.position.set(lerp(0.4, -0.2, k), 1.35, 1.1); ctx.gm.userData.lamp.material.emissiveIntensity = p > 0.6 ? 2 : 0; ctx.k.rotation.y = t * 0.3;
      W.popIn(ctx.a, p * 3 - 0.4); W.popIn(ctx.b, p * 3 - 1.4); camMove(cam, [0.2, 2.4, 8.2], [0.1, 2.6, 7.4], [0, 2.0, -0.4], [0, 2.4, -0.4], p); },
  },
};
export const sky = { hook: 'day', stadt: 'day', name: 'day', spucken: 'day', fleck: 'day', preis: 'day', platz: 'day', summe: 'sunset', kosten: 'night', chef: 'sunset', hanau: 'day', dampf: 'day', neu: 'day', ewig: 'day', tipp: 'day', kugel: 'sunset', automat: 'sunset' };
