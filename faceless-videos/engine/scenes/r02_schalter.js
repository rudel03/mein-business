// R02 Rätsel „Drei Schalter, eine Lampe“ (klassisches Logikrätsel). Puppenhaus-Schnitt: Keller mit 3 Schaltern unten, Dachboden mit alter Glühbirne oben.
// Hochformat nutzt die Höhe: Keller unten, Dachboden oben. Denkpause: Mitte (Erdgeschoss) frei für Frage-Pill + Countdown-Ring.
import * as THREE from 'three';
import * as W from '../world.js';
import * as D from '../detail.js';
import { tag } from './_auto.js';
const { pose, pose2, camMove, clamp01, ease, lerp } = W;

export const sky = new Proxy({}, { get: () => 'night' });

const SW = [[-0.55, 1.4, -1.38], [0, 1.4, -1.38], [0.55, 1.4, -1.38]]; // Schalter 1–3 an der Kellerwand
const BULB = [0.4, 7.0, -0.2];
function schalter(n) { const g = new THREE.Group(); const pl = W.box(0.3, 0.45, 0.04, 0xffffff, { emissive: 0x9a9a9a, emissiveIntensity: 0.25 }); g.add(pl); g.scale.setScalar(1.5); const pv = new THREE.Group(); pv.position.z = 0.04; g.add(pv);
  const lv = W.box(0.08, 0.2, 0.08, 0x37474f); lv.position.y = 0.06; pv.add(lv); const kn = W.box(0.11, 0.06, 0.11, 0xd32f2f, { emissive: 0x8a0000, emissiveIntensity: 0.4 }); kn.position.y = 0.16; pv.add(kn);
  const led = W.ball(0.035, 0x333333, 1, { emissive: 0x000000 }); led.position.set(0, -0.17, 0.03); g.add(led); g.userData.lever = pv; g.userData.led = led; g.userData.n = n; return g; }
function setSwitch(s, on) { s.userData.lever.rotation.x = on ? -0.7 : 0.7; s.userData.led.material = on ? W.M(0x3bff7a, { emissive: 0x22cc55, emissiveIntensity: 2 }) : W.M(0x333333); }
function birne(scene) { const g = new THREE.Group(); const w = W.cyl(0.012, 0.012, 0.9, 0x222222, 4); w.position.y = 0.45; g.add(w); const so = W.cyl(0.05, 0.05, 0.12, 0x6d4c41, 8); so.position.y = 0; g.add(so);
  const glass = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), new THREE.MeshStandardMaterial({ color: 0xf3efe2, transparent: true, opacity: 0.75, roughness: 0.15, emissive: 0x000000 })); glass.position.y = -0.15; glass.scale.y = 1.15; g.add(glass);
  const fil = W.box(0.08, 0.04, 0.01, 0x8d6e63); fil.position.y = -0.14; g.add(fil);
  const halo = D.halo(0xffe7a0, 1.6, 0); halo.position.y = -0.15; g.add(halo); const pl = new THREE.PointLight(0xffd98a, 0, 7, 1.5); pl.position.y = -0.2; g.add(pl);
  g.position.set(...BULB); scene.add(g); g.userData = { glass, halo, pl, fil }; return g; }
// Zustand: 'aus' | 'an' | 'warm' | 'kalt' | 'led'
function birneZustand(b, z, k = 1) { const u = b.userData; const m = u.glass.material;
  m.emissive.setHex(0x000000); m.emissiveIntensity = 1; u.halo.material.opacity = 0; u.pl.intensity = 0; m.color.setHex(0xf3efe2);
  if (z === 'an') { m.emissive.setHex(0xfff0b0); m.emissiveIntensity = 2.2 * k; u.halo.material.color.setHex(0xffe7a0); u.halo.material.opacity = 0.9 * k; u.halo.scale.setScalar(1.8); u.pl.color.setHex(0xffd98a); u.pl.intensity = 10 * k; }
  if (z === 'warm') { m.emissive.setHex(0xff6d2a); m.emissiveIntensity = 0.35 * k; u.halo.material.color.setHex(0xff7a30); u.halo.material.opacity = 0.45 * k; u.halo.scale.setScalar(1.1); u.pl.color.setHex(0xff7a30); u.pl.intensity = 1.2 * k; }
  if (z === 'kalt') { m.color.setHex(0xdcecff); u.halo.material.color.setHex(0x7fb6ff); u.halo.material.opacity = 0.25 * k; u.halo.scale.setScalar(0.9); }
  if (z === 'led') { m.color.setHex(0xffffff); m.emissive.setHex(0xe8f4ff); m.emissiveIntensity = 1.6 * k; u.halo.material.color.setHex(0xe8f4ff); u.halo.material.opacity = 0.8 * k; u.halo.scale.setScalar(1.6); u.pl.color.setHex(0xeaf4ff); u.pl.intensity = 8 * k; } }
function ledBirne(b) { const u = b.userData; u.glass.scale.set(1.05, 0.85, 1.05); u.fil.visible = false; const ring = W.cyl(0.11, 0.07, 0.1, 0xeceff1, 14); ring.position.y = -0.06; b.add(ring); }
function hitze(scene, ctx, at3) { ctx.hz = []; for (let i = 0; i < 6; i++) { const s = D.halo(0xff8a3d, 0.25, 0.5); s.userData.o = i / 6; scene.add(s); ctx.hz.push(s); } ctx.hzAt = at3; }
function updHitze(ctx, t) { (ctx.hz || []).forEach((s, i) => { const k = (t * 0.5 + s.userData.o) % 1; s.position.set(ctx.hzAt[0] + Math.sin(t * 3 + i) * 0.08, ctx.hzAt[1] + 0.1 + k * 0.7, ctx.hzAt[2] + 0.1); s.material.opacity = 0.5 * Math.sin(k * Math.PI); s.scale.setScalar(0.15 + k * 0.25); }); }
function held() { return W.person({ shirt: 0xef6c00, pants: 0x37474f, hat: 'hair', hair: 0x4e342e }); }

// Puppenhaus im Schnitt: Keller (y 0–2.6), Erdgeschoss (2.8–5.3), Dachboden (5.5–8.2)
function haus(scene, ctx) {
  const earth = D.tbox(30, 2.6, 10.9, 0x6d4c41, null); earth.position.set(0, 1.3, -7.15); scene.add(earth);
  for (const x of [-9.0, 9.0]) { const e = D.tbox(13, 2.6, 6, 0x6d4c41); e.position.set(x, 1.3, 1.5); scene.add(e); }
  const stones = new D.Batch(); for (let i = 0; i < 70; i++) { const x = (i % 2 ? 1 : -1) * (2.9 + (i * 0.37) % 5.5), y = 0.2 + ((i * 0.53) % 2.2); stones.add('ball', i % 3 ? 0x8d6e63 : 0x9e9e9e, x, y, 4.52, 0.25, 0.18, 0.05); } stones.flush(scene);
  const lawn = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), D.mat(0x4c8c3a)); lawn.rotation.x = -Math.PI / 2; lawn.position.set(0, 2.61, -16.6); scene.add(lawn);
  for (const x of [-9, 9]) { const l2 = new THREE.Mesh(new THREE.PlaneGeometry(13, 6), D.mat(0x4c8c3a)); l2.rotation.x = -Math.PI / 2; l2.position.set(x, 2.61, 1.5); scene.add(l2); }
  // Wände
  const back = D.tbox(5.2, 8.2, 0.2, 0xffffff, D.TX.plaster([2, 3])); back.position.set(0, 4.1, -1.6); scene.add(back);
  for (const x of [-2.6, 2.6]) { const s = D.tbox(0.2, 5.3, 3.2, 0xe8e2d6, D.TX.plaster([1, 2])); s.position.set(x, 2.65, 0); scene.add(s); }
  // Keller grau
  const kw = W.box(5.0, 2.6, 0.02, 0xc3c7cc); kw.position.set(0, 1.3, -1.49); scene.add(kw); const kf = W.box(5.0, 0.05, 3.2, 0x6f7378); kf.position.set(0, 0.02, 0); scene.add(kf);
  // Decken
  // Decken mit Öffnung für Treppe (rechts hinten) und Leiter (links vorne), damit niemand durch die Decke läuft
  for (const [y, x0, x1, z0, z1] of [[2.7, -2.7, 1.5, -1.7, 1.7], [2.7, 1.5, 2.7, 1.2, 1.7], [5.4, -1.7, 2.7, -1.7, 1.7], [5.4, -2.7, -1.7, -1.7, 0.4], [5.4, -2.7, -1.7, 1.4, 1.7]]) { const c = D.tbox(x1 - x0, 0.2, z1 - z0, 0xd7ccc8, D.TX.wood([2, 1])); c.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); scene.add(c); }
  // Erdgeschoss: Tapete, Sofa, Fenster, Lampe
  const ew = W.box(5.0, 2.5, 0.02, 0xf2e3c6); ew.position.set(0, 4.05, -1.49); scene.add(ew);
  const sofa = W.sofa(0x8e2424); sofa.scale.setScalar(0.8); sofa.position.set(-0.9, 2.8, -1.0); scene.add(sofa);
  const win = W.box(1.0, 0.9, 0.03, 0x16213e, { emissive: 0x16213e, emissiveIntensity: 0.4 }); win.position.set(1.0, 4.2, -1.47); scene.add(win); const wf = W.box(1.1, 1.0, 0.02, 0xffffff); wf.position.set(1.0, 4.2, -1.48); scene.add(wf);
  const fl = new THREE.PointLight(0xffd9a0, 2.5, 5, 1.5); fl.position.set(-0.5, 4.6, 0.5); scene.add(fl);
  // Dachboden: Giebel + Balken + Kisten
  const rh = 2.8, hw = 2.8; for (const s of [-1, 1]) { const r = D.tbox(Math.hypot(hw, rh) + 0.3, 0.2, 3.6, 0xffffff, D.TX.tiles([3, 2])); r.position.set(s * hw / 2, 5.5 + rh / 2, 0); r.rotation.z = -s * Math.atan2(rh, hw); scene.add(r); }
  const gable = new THREE.Shape(); gable.moveTo(-hw, 0); gable.lineTo(hw, 0); gable.lineTo(0, rh); gable.lineTo(-hw, 0); const gm = new THREE.Mesh(new THREE.ShapeGeometry(gable), D.mat(0xffffff, D.TX.wood([2, 2]))); gm.position.set(0, 5.5, -1.5); scene.add(gm);
  for (const x of [-1.2, 1.2]) { const b = W.box(0.15, 2.0, 0.15, 0x6d4c41); b.position.set(x, 6.3, -1.3); scene.add(b); } const beam = W.box(4.0, 0.15, 0.15, 0x6d4c41); beam.position.set(0, 7.25, -1.0); scene.add(beam);
  for (const [x, z, s] of [[-1.5, -0.8, 0.6], [-1.0, -0.9, 0.45], [-1.3, -0.4, 0.4], [1.6, -0.9, 0.5]]) { const c = W.cardbox(s); c.position.set(x, 5.5 + s * 0.4, z); scene.add(c); }
  const chair = W.box(0.5, 0.9, 0.5, 0x8d6e63); chair.position.set(1.5, 5.95, -0.4); scene.add(chair);
  // Keller: Regal, Rohre, Waschmaschine
  const shelf = W.box(0.9, 1.6, 0.35, 0x795548); shelf.position.set(-1.9, 0.8, -1.25); scene.add(shelf); for (let i = 0; i < 6; i++) { const j = W.cyl(0.07, 0.07, 0.18, [0xff8f00, 0xc62828, 0x7cb342][i % 3], 8); j.position.set(-2.15 + (i % 3) * 0.25, 0.75 + Math.floor(i / 3) * 0.55, -1.15); scene.add(j); }
  for (const y of [2.35, 2.2]) { const pp = W.cyl(0.05, 0.05, 5, 0x90a4ae, 8); pp.rotation.z = Math.PI / 2; pp.position.set(0, y, -1.35); scene.add(pp); }
  // Kabel von den Schaltern hoch zur Lampe
  const cab = W.box(0.04, 5.6, 0.03, 0xffb300, { emissive: 0x6b4a00, emissiveIntensity: 0.3 }); cab.position.set(0, 4.5, -1.46); scene.add(cab); const cab2 = W.box(0.4, 0.04, 0.03, 0xffb300); cab2.position.set(0.2, 7.3, -1.46); scene.add(cab2);
  // Treppe Keller → EG (rechts) und Leiter EG → Dachboden
  for (let i = 0; i < 9; i++) { const st = W.box(0.9, 0.12, 0.32, 0x8d6e63); st.position.set(2.0, 0.3 * (i + 1), 1.2 - i * 0.3); scene.add(st); }
  for (let i = 0; i < 9; i++) { const st = W.box(0.7, 0.06, 0.08, 0x6d4c41); st.position.set(-2.2, 2.85 + i * 0.3, 0.9); scene.add(st); } for (const x of [-2.52, -1.88]) { const r = W.box(0.06, 2.8, 0.08, 0x6d4c41); r.position.set(x, 4.1, 0.9); scene.add(r); }
  const kl = new THREE.PointLight(0xdfe6ff, 6, 8, 1.3); kl.position.set(0.3, 2.35, 1.8); const kl2 = new THREE.PointLight(0xffe2b0, 2.5, 4, 1.5); kl2.position.set(0, 2.2, -0.6); scene.add(kl2); scene.add(kl);
  // Schalter + Birne
  ctx.sw = SW.map((p, i) => { const s = schalter(i + 1); s.position.set(...p); scene.add(s); setSwitch(s, false); return s; });
  ctx.b = birne(scene); birneZustand(ctx.b, 'aus');
  const al = new THREE.PointLight(0xc8d4ff, 1.4, 5, 1.5); al.position.set(0, 6.6, 1.2); scene.add(al);
}
function numTags(ctx, scene, h = 0.45) { ctx.nt = SW.map((p, i) => tag(ctx, scene, 'n' + i, String(i + 1), 'white', h, [p[0], p[1] + 0.6, p[2] + 0.2])); }
const WIDE = [[0, 4.3, 12.5], [0, 4.2, 11.4], [0, 4.1, 0], [0, 4.1, 0]];

export const shots = {
  // 1a Puppenhaus-Schnitt: 3 Schalter unten, 1 Lampe oben
  hook: {
    setup(scene, ctx) { tag(ctx, scene, 'lv', 'LEVEL 1/2', 'red', 0.45, [0, 8.9, 0.3]); haus(scene, ctx); ctx.h = held(); ctx.h.position.set(-0.6, 0.05, 0.4); scene.add(ctx.h);
      tag(ctx, scene, 'a', '3 SCHALTER UNTEN', 'yellow', 0.6, [0, 3.6, 0.5]); tag(ctx, scene, 'b', '1 LAMPE', 'yellow', 0.6, [BULB[0], 7.75, 0.3]); },
    update(t, d, cam, ctx) { W.popIn(ctx.lv, t * 4); const p = t / d; pose.reset(ctx.h); W.face(ctx.h, 'neutral'); pose.idle(ctx.h, t); ctx.h.userData.head.rotation.x = -0.35; W.popIn(ctx.a, p * 4 - 0.4); W.popIn(ctx.b, p * 4 - 1.2); camMove(cam, ...WIDE, p); },
  },
  // 1b Nahaufnahme Schalter + „nur einmal nachsehen“
  schalter: {
    setup(scene, ctx) { haus(scene, ctx); numTags(ctx, scene, 0.5); tag(ctx, scene, 'a', 'NUR 1× NACHSEHEN', 'red', 0.6, [0, 2.25, -1.2]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.nt.forEach((x, i) => W.popIn(x, p * 5 - i * 0.4)); W.popIn(ctx.a, p * 4 - 2.2); camMove(cam, [0.2, 1.6, 1.9], [0, 1.6, 1.4], [0, 1.6, -1.4], [0, 1.65, -1.4], p); },
  },
  // 2a Keller
  keller: {
    setup(scene, ctx) { haus(scene, ctx); ctx.h = held(); ctx.h.position.set(0.9, 0.05, 0.2); ctx.h.rotation.y = -0.5; scene.add(ctx.h); numTags(ctx, scene, 0.4); tag(ctx, scene, 'a', 'KELLER', 'white', 0.6, [0, 2.3, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); W.face(ctx.h, 'neutral'); pose.idle(ctx.h, t); ctx.nt.forEach((x) => W.popIn(x, 1)); W.popIn(ctx.a, p * 4 - 0.3); camMove(cam, [0.3, 1.7, 4.2], [0.2, 1.6, 3.7], [0.1, 1.4, -0.5], [0.1, 1.45, -0.5], p); },
  },
  // 2b Dachboden mit alter Glühbirne
  dachboden: {
    setup(scene, ctx) { haus(scene, ctx); tag(ctx, scene, 'a', 'DACHBODEN', 'white', 0.6, [0.2, 7.85, 0.3]); tag(ctx, scene, 'e', 'ALTE GLÜHBIRNE', 'yellow', 0.5, [0.2, 7.55, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.b.rotation.z = Math.sin(t * 1.5) * 0.04; W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.e, p * 4 - 1.1);
      camMove(cam, [0.4, 6.6, 3.6], [0.3, 6.7, 3.0], [0.3, 6.6, -0.5], [0.3, 6.7, -0.5], p); },
  },
  // 3 Grübeln im Keller: Welcher Schalter? 6 Sekunden
  zeit: {
    setup(scene, ctx) { haus(scene, ctx); ctx.h = held(); ctx.h.position.set(0.0, 0.05, 0.5); scene.add(ctx.h); tag(ctx, scene, 'a', 'WELCHER SCHALTER?', 'white', 0.55, [0, 2.4, 0.5]); tag(ctx, scene, 'c', '6 SEKUNDEN', 'red', 0.7, [0, 2.12, 0.5]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); W.face(ctx.h, 'neutral'); pose.handsOnHead(ctx.h, 1 + Math.sin(t * 2) * 0.03); ctx.h.userData.head.rotation.z = 0.15 + Math.sin(t * 2) * 0.05; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.c, p * 4 - 1.2);
      camMove(cam, [0.3, 1.8, 4.6], [0.2, 1.7, 4.0], [0, 1.55, 0], [0, 1.6, 0], p); },
  },
  // 4 Denkpause: ganzes Haus; Keller unten, Lampe oben, Mitte frei
  denk: {
    setup(scene, ctx) { haus(scene, ctx); numTags(ctx, scene, 0.4); tag(ctx, scene, 'a', 'NUR 1× HOCH', 'red', 0.5, [BULB[0], 8.35, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.nt.forEach((x) => W.popIn(x, 1)); W.popIn(ctx.a, 1); ctx.b.rotation.z = Math.sin(t * 1.5) * 0.04; camMove(cam, [0.2, 4.4, 12.0], [-0.2, 4.4, 11.4], [0, 4.4, 0], [0, 4.4, 0], p); },
  },
  // 5 Falsch: nur an/aus – zwei Möglichkeiten für drei Schalter
  falsch: {
    setup(scene, ctx) { haus(scene, ctx); ctx.h = held(); ctx.h.position.set(1.1, 0.05, -0.8); ctx.h.rotation.y = Math.PI - 0.5; scene.add(ctx.h); numTags(ctx, scene, 0.4);
      tag(ctx, scene, 'a', 'AN · AUS', 'white', 0.6, [0, 2.45, -1.0]); tag(ctx, scene, 'c', '2 MÖGLICHKEITEN', 'red', 0.55, [0, 2.15, -1.0]); tag(ctx, scene, 'f', 'FALSCH', 'red', 0.8, [0, 2.78, -1.0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); ctx.h.userData.armR.rotation.set(-2.0, 0, 0.1); const on = Math.floor(t * 2) % 2 === 0; setSwitch(ctx.sw[2], on); ctx.nt.forEach((x) => W.popIn(x, 1));
      W.popIn(ctx.f, p * 5 - 1.0); W.popIn(ctx.a, p * 4 - 1.6); W.popIn(ctx.c, p * 4 - 2.4); camMove(cam, [0.6, 1.8, 2.6], [0.4, 1.8, 2.2], [0.1, 1.7, -1.2], [0.1, 1.75, -1.2], p); },
  },
  // 6a Wärme-Trick: Schalter 1 an
  eins: {
    setup(scene, ctx) { haus(scene, ctx); numTags(ctx, scene, 0.4); tag(ctx, scene, 'a', 'WÄRME-TRICK', 'yellow', 0.7, [0, 2.6, -1.2]); tag(ctx, scene, 'c', 'SCHALTER 1: AN', 'green', 0.55, [0, 2.28, -1.2]); },
    update(t, d, cam, ctx) { const p = t / d; setSwitch(ctx.sw[0], p > 0.45); ctx.nt.forEach((x) => W.popIn(x, 1)); W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.c, p * 4 - 1.8);
      camMove(cam, [-0.1, 1.7, 2.1], [-0.25, 1.65, 1.7], [-0.2, 1.7, -1.4], [-0.3, 1.7, -1.4], p); },
  },
  // 6b 10 Minuten warten (Birne oben brennt, Uhr läuft), dann wieder aus
  warten: {
    setup(scene, ctx) { haus(scene, ctx); ctx.u = W.clock(); ctx.u.scale.setScalar(0.35); ctx.u.position.set(-1.2, 4.2, -1.4); scene.add(ctx.u); tag(ctx, scene, 'a', '10 MINUTEN', 'white', 0.65, [0, 4.75, 0.3]); tag(ctx, scene, 'c', 'SCHALTER 1 WIEDER AUS', 'red', 0.55, [0, 3.5, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; const on = p < 0.78; setSwitch(ctx.sw[0], on); birneZustand(ctx.b, on ? 'an' : 'warm'); ctx.u.userData.mh.rotation.z = -t * 9; ctx.u.userData.hh.rotation.z = -t * 0.8; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.c, (p - 0.78) * 8);
      camMove(cam, [0, 4.3, 11.8], [0, 4.2, 11.0], [0, 4.1, 0], [0, 4.1, 0], p); },
  },
  // 7 Schalter 2 an – und jetzt hoch (Figur läuft die Treppe hoch)
  zwei: {
    setup(scene, ctx) { haus(scene, ctx); setSwitch(ctx.sw[1], true); birneZustand(ctx.b, 'an'); ctx.h = held(); scene.add(ctx.h); tag(ctx, scene, 'a', 'SCHALTER 2: AN', 'green', 0.55, [0, 4.4, 0.5]); tag(ctx, scene, 'c', 'HOCH!', 'yellow', 0.7, [0, 5.4, 0.5]); },
    update(t, d, cam, ctx) { const p = t / d; const k = clamp01(p * 1.15); pose.reset(ctx.h); W.face(ctx.h, 'happy'); pose.walk(ctx.h, t * 1.6, 1);
      if (k < 0.15) { ctx.h.position.set(lerp(0.2, 2.0, k / 0.15), 0.05, 1.3); ctx.h.rotation.y = Math.PI / 2; } else if (k < 0.6) { const q = (k - 0.15) / 0.45; ctx.h.position.set(2.0, 0.05 + q * 2.7, lerp(1.3, -1.2, q)); ctx.h.rotation.y = Math.PI; }
      else { const q = (k - 0.6) / 0.4; ctx.h.position.set(lerp(2.0, -2.2, Math.min(1, q * 1.5)), 2.8 + Math.max(0, q * 1.5 - 1) * 2 * 2.7, 0.5); ctx.h.rotation.y = q < 0.66 ? -Math.PI / 2 : Math.PI; }
      W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.c, p * 4 - 1.5); camMove(cam, [0, 4.2, 11.6], [0, 4.4, 11.0], [0, 3.8, 0], [0, 4.4, 0], p); },
  },
  // 8a Lampe brennt → Nummer 2
  brennt: {
    setup(scene, ctx) { haus(scene, ctx); birneZustand(ctx.b, 'an'); ctx.h = held(); ctx.h.position.set(-0.5, 5.5, 0.6); ctx.h.rotation.y = 0.3; scene.add(ctx.h); tag(ctx, scene, 'a', 'BRENNT', 'yellow', 0.6, [0.3, 7.95, 0.3]); tag(ctx, scene, 'c', '= NUMMER 2', 'green', 0.75, [0.3, 7.62, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); W.face(ctx.h, 'happy'); pose.stop(ctx.h, 1); ctx.h.userData.armR.rotation.y = 0.6; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.c, p * 4 - 0.9); camMove(cam, [0.2, 6.9, 4.0], [0.1, 6.95, 3.5], [0.1, 6.7, -0.3], [0.1, 6.75, -0.3], p); },
  },
  // 8b Aus, aber warm → Nummer 1 (Hand fühlt die Wärme)
  warm: {
    setup(scene, ctx) { haus(scene, ctx); birneZustand(ctx.b, 'warm'); hitze(scene, ctx, [BULB[0], BULB[1] - 0.15, BULB[2]]); ctx.h = held(); ctx.h.position.set(-0.3, 5.5, 0.4); ctx.h.rotation.y = 0.5; scene.add(ctx.h);
      tag(ctx, scene, 'a', 'AUS, ABER WARM', 'orange', 0.55, [0.3, 7.95, 0.3]); tag(ctx, scene, 'c', '= NUMMER 1', 'green', 0.75, [0.3, 7.62, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); W.face(ctx.h, 'shock'); ctx.h.userData.armR.rotation.set(-2.4, 0, 0.3); updHitze(ctx, t); W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.c, p * 4 - 0.9);
      camMove(cam, [0.3, 6.9, 3.6], [0.2, 6.95, 3.2], [0.1, 6.7, -0.3], [0.1, 6.75, -0.3], p); },
  },
  // 8c Aus und kalt → Nummer 3
  kalt: {
    setup(scene, ctx) { haus(scene, ctx); birneZustand(ctx.b, 'kalt'); ctx.h = held(); ctx.h.position.set(-0.3, 5.5, 0.4); ctx.h.rotation.y = 0.5; scene.add(ctx.h);
      tag(ctx, scene, 'a', 'AUS UND KALT', 'blue', 0.55, [0.3, 7.95, 0.3]); tag(ctx, scene, 'c', '= NUMMER 3', 'green', 0.75, [0.3, 7.62, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); W.face(ctx.h, 'smug'); ctx.h.userData.armR.rotation.set(-2.4, 0, 0.3); W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.c, p * 4 - 0.9);
      camMove(cam, [0.0, 6.9, 3.6], [0.1, 6.95, 3.2], [0.1, 6.7, -0.3], [0.1, 6.75, -0.3], p); },
  },
  // 9a LED bleibt kalt → klappt nicht
  led: {
    setup(scene, ctx) { haus(scene, ctx); ledBirne(ctx.b); birneZustand(ctx.b, 'led'); tag(ctx, scene, 'a', 'LED', 'white', 0.65, [0.3, 7.75, 0.3]); tag(ctx, scene, 'c', 'WIRD KAUM WARM', 'red', 0.6, [0.3, 7.48, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; birneZustand(ctx.b, 'led'); W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.c, p * 4 - 1.6); camMove(cam, [0.4, 7.0, 2.8], [0.3, 7.0, 2.4], [0.4, 6.85, -0.2], [0.4, 6.85, -0.2], p); },
  },
  // B1 Bonus-Frage: ohne Wärme-Trick – wie oft hoch?
  bonus: {
    setup(scene, ctx) { haus(scene, ctx); numTags(ctx, scene, 0.4); tag(ctx, scene, 't', 'LEVEL 2/2', 'red', 0.55, [0, 5.3, 0.5]); tag(ctx, scene, 'a', 'OHNE WÄRME-TRICK', 'white', 0.5, [0, 4.8, 0.5]); tag(ctx, scene, 'c', 'WIE OFT HOCH?', 'yellow', 0.65, [0, 4.25, 0.5]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.nt.forEach((x) => W.popIn(x, 1)); ctx.b.rotation.z = Math.sin(t * 1.5) * 0.04; W.popIn(ctx.t, p * 5 - 0.1); W.popIn(ctx.a, p * 4 - 0.6); W.popIn(ctx.c, p * 3 - 1.3); camMove(cam, ...WIDE, p); },
  },
  // B2 Denkpause Bonus (wie denk: Regeln oben, Haus unten, Mitte frei)
  bonusDenk: {
    setup(scene, ctx) { haus(scene, ctx); numTags(ctx, scene, 0.4); tag(ctx, scene, 'a', 'OHNE WÄRME-TRICK', 'white', 0.5, [BULB[0], 8.85, 0.3]); tag(ctx, scene, 'c', 'WIE OFT HOCH?', 'yellow', 0.5, [BULB[0], 8.35, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.nt.forEach((x) => W.popIn(x, 1)); W.popIn(ctx.a, 1); W.popIn(ctx.c, 1); ctx.b.rotation.z = Math.sin(t * 1.5) * 0.04; camMove(cam, [0.2, 4.6, 12.4], [-0.2, 4.6, 11.8], [0, 4.6, 0], [0, 4.6, 0], p); },
  },
  // B3 Bonus-Lösung: 1. Gang Schalter 1 (brennt nicht) → 2. Gang Schalter 2 → 2× hoch
  bonusLsg: {
    setup(scene, ctx) { haus(scene, ctx); numTags(ctx, scene, 0.4); tag(ctx, scene, 'a', '1. GANG: SCHALTER 1', 'white', 0.5, [0, 5.3, 0.5]); tag(ctx, scene, 'c', '2. GANG: SCHALTER 2', 'white', 0.5, [0, 4.8, 0.5]); tag(ctx, scene, 'e', '2× HOCH', 'green', 0.75, [0, 4.2, 0.5]); },
    update(t, d, cam, ctx) { const p = t / d; const ph2 = p > 0.45; setSwitch(ctx.sw[0], p > 0.08 && !ph2); setSwitch(ctx.sw[1], ph2); birneZustand(ctx.b, ph2 ? 'an' : 'aus'); ctx.nt.forEach((x) => W.popIn(x, 1));
      W.popIn(ctx.a, p * 5 - 0.2); W.popIn(ctx.c, (p - 0.45) * 5); W.popIn(ctx.e, (p - 0.72) * 5); camMove(cam, [0, 4.3, 12.0], [0, 4.3, 11.2], [0, 4.2, 0], [0, 4.2, 0], p); },
  },
  // 9b Aufruf: Figur auf dem Dachboden winkt
  cta: {
    setup(scene, ctx) { haus(scene, ctx); birneZustand(ctx.b, 'an'); ctx.h = held(); ctx.h.position.set(-0.4, 5.5, 0.7); scene.add(ctx.h); tag(ctx, scene, 'a', 'WÄRST DU DRAUF GEKOMMEN?', 'white', 0.45, [0, 8.1, 0.5]); tag(ctx, scene, 'c', 'SCHREIB ES UNTEN REIN', 'yellow', 0.5, [0, 7.8, 0.5]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); W.face(ctx.h, 'happy'); ctx.h.userData.armR.rotation.z = 2.5 + Math.sin(t * 6) * 0.3; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.c, p * 4 - 0.8);
      camMove(cam, [0, 7.0, 4.4], [0, 7.0, 4.0], [-0.2, 6.85, 0], [-0.2, 6.9, 0], p); },
  },
  // 9c Loop: zurück auf das Anfangsbild
  loop: {
    setup(scene, ctx) { haus(scene, ctx); ctx.h = held(); ctx.h.position.set(-0.6, 0.05, 0.4); scene.add(ctx.h); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); pose.idle(ctx.h, t); ctx.h.userData.head.rotation.x = -0.35; camMove(cam, [0, 5.5, 8.5], WIDE[0], [0, 5.5, 0], WIDE[2], p); },
  },
};
