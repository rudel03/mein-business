// 018 Glühweinstand – heißer Wein in der Holzhütte. Plotwist: friert den Rest ein, verkauft ihn im Sommer als Slush.
import * as THREE from 'three';
import * as W from '../world.js';
import { flyBills, updateBills } from './_common.js';
import * as D from '../detail.js';
// Holzteile mit Maserung statt glatter Klötze
const WB = (w, h, d, c) => D.tbox(w, h, d, c, D.TX.wood([Math.max(1, w / 1.2), Math.max(1, h / 1.2)]));
const { pose, pose2, camMove, clamp01, ease, lerp } = W;

const HOLZ = 0x8a5a33, WEIN = 0x7b1020;
function tag(ctx, scene, key, text, color, h, pos) { const t = W.tag(text, color, h); t.position.set(...pos); scene.add(t); ctx[key] = t; return t; }
function typ() { return W.person({ shirt: 0xb71c1c, pants: 0x2a2f38, hat: 'cap', cap: 0xffffff }); }
function freund(i) { return W.person({ shirt: [0x3b82f6, 0x8e24aa, 0xfb8c00, 0x455a64][i % 4], hat: 'hair', hair: [0x3a2a1e, 0x8d6e63, 0x111111, 0xd7a65b][i % 4] }); }
function topf(s = 1) { const g = new THREE.Group(); g.add(W.cyl(0.32 * s, 0.28 * s, 0.5 * s, 0x37474f, 14)); g.children[0].position.y = 0.25 * s; const w = W.cyl(0.29 * s, 0.29 * s, 0.02, WEIN, 14, { emissive: 0x3a0008, emissiveIntensity: 0.6 }); w.position.y = 0.505 * s; g.add(w); g.userData.wein = w; return g; }
function dampf(scene, ctx, at3, n = 8) { ctx.dm = []; for (let i = 0; i < n; i++) { const b = W.ball(0.06, 0xffffff, 0, { transparent: true, opacity: 0.5, emissive: 0x9a9a9a, emissiveIntensity: 0.8 }); b.userData.o = i / n; b.userData.at = at3; scene.add(b); ctx.dm.push(b); } }
function updDampf(ctx, t) { (ctx.dm || []).forEach((b, i) => { const k = (t * 0.5 + b.userData.o) % 1; const [x, y, z] = b.userData.at; b.position.set(x + Math.sin(t * 2 + i) * 0.12, y + k * 1.0, z); b.scale.setScalar(0.6 + k * 1.6); b.material.opacity = 0.5 * (1 - k); }); }
// Holzhütte mit Dach, Theke, Lichterkette und Topf
function huette(scene, ctx, { x = 0, z = -1.2, schild = true } = {}) { const g = new THREE.Group();
  const rueck = WB(3.2, 2.4, 0.6, HOLZ); rueck.position.set(0, 1.2, -1.4); g.add(rueck); const off = WB(2.6, 1.0, 0.05, 0x4a2c18); off.position.set(0, 1.65, -1.08); g.add(off);
  for (const sx of [-1.55, 1.55]) { const w = WB(0.12, 2.4, 1.9, HOLZ); w.position.set(sx, 1.2, -0.45); g.add(w); }
  const unten = WB(3.2, 1.0, 0.15, HOLZ); unten.position.set(0, 0.5, 0.5); g.add(unten);
  const theke = WB(3.3, 0.12, 0.6, 0xc8995c); theke.position.set(0, 1.08, 0.55); g.add(theke);
  const dach = new THREE.Mesh(new THREE.ConeGeometry(2.6, 1.2, 4), new THREE.MeshStandardMaterial({ color: 0x5d3a1a, flatShading: true })); dach.rotation.y = Math.PI / 4; dach.scale.set(1.0, 1, 0.75); dach.position.y = 3.0; g.add(dach);
  const sch = WB(3.3, 0.25, 0.3, 0xf2f6fb); sch.position.set(0, 2.45, 0.35); g.add(sch);
  const ls = W.lightString(6, [0xffe08a]); ls.position.set(0, 2.3, 0.55); g.add(ls);
  const li = new THREE.PointLight(0xffc27a, 4, 7, 1.4); li.position.set(0, 2.0, 0.9); g.add(li); const li2 = new THREE.PointLight(0xffd9a0, 3, 5, 1.5); li2.position.set(0, 1.6, -0.6); g.add(li2); const hl = D.halo(0xffc27a, 1.6, 0.35); hl.position.set(0, 2.75, 0.4); g.add(hl);
  g.position.set(x, 0, z); scene.add(g); if (schild) { const t = W.tag('🍷 GLÜHWEIN', 'red', 0.45); t.position.set(x, 3.1, z + 0.6); scene.add(t); } return g; }
// Weihnachtsmarkt mit Hüttenreihen, Riesenbaum, Karussell, Kirche, Menschenmenge, Lichterketten (detail.js)
function markt(scene, ctx, o = {}) { D.marketSquare(scene, { z: -9, ...o }); }
// Holztheke im Vordergrund, Markt dahinter (für Nahaufnahmen)
function theke(scene, ctx) { markt(scene, ctx, { crowdN: 8 }); const t = WB(7, 0.12, 3.2, 0xb07a45); t.position.set(0, -0.06, 0); scene.add(t); const v = WB(7, 1.1, 0.1, 0x8a5a33); v.position.set(0, -0.6, 1.6); scene.add(v); const ls = W.lightString(8, [0xffe08a]); ls.position.set(0, 1.9, -1.4); scene.add(ls); }
// Sommer: gleiche Hütte, Sonne, Liegestühle, Sonnenschirme
function sommerSet(scene, ctx) { scene.add(W.ground(300)); const pl = new THREE.Mesh(new THREE.PlaneGeometry(40, 10), D.mat(0x9a9890, D.TX.cobble([14, 4]))); pl.rotation.x = -Math.PI / 2; pl.position.set(0, 0.01, 1); pl.receiveShadow = true; scene.add(pl); huette(scene, ctx, { schild: false });
  for (const [x, z, c] of [[-3.2, 1.2, 0xffd400], [3.4, 1.6, 0xff5a5a], [-6, -1, 0x3b82f6], [6.5, -0.5, 0x2ecc71]]) { const u = W.umbrella(c); u.position.set(x, 0, z); scene.add(u); }
  for (const x of [-9, 9, -13]) { const p = W.palm(); p.position.set(x, 0, -4); scene.add(p); } D.crowd(scene, { n: 6, area: [[-9, 9], [2.5, 5]], hats: false, seed: 9 });
  const t = W.tag('☀️ GLÜHWEIN-SLUSH', 'yellow', 0.5); t.position.set(0, 3.1, -0.6); scene.add(t); }
function becher(col = 0xc62828) { const m = W.mug(col); m.scale.setScalar(2.2); return m; }

export const shots = {
  // 1a Er an der Theke, Dampf, Geld fliegt
  hook: {
    setup(scene, ctx) { markt(scene, ctx); huette(scene, ctx); ctx.v = typ(); ctx.v.position.set(0.3, 0, -1.0); scene.add(ctx.v); const tp = topf(1); tp.position.set(-0.8, 1.14, 0.3); scene.add(tp); dampf(scene, ctx, [-0.8, 1.7, 0.3]); flyBills(ctx, scene, 10);
      tag(ctx, scene, 'tg', 'FAST 5 € FÜR FUSEL', 'yellow', 0.7, [0, 3.7, -0.5]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'smug'); ctx.v.userData.armR.rotation.x = -0.9; updDampf(ctx, t); updateBills(ctx, t, [-2, 3.2, 1], [0.3, 1.6, -0.6], 0.8, 1.3); W.popIn(ctx.tg, p * 3 - 0.3);
      camMove(cam, [0.6, 1.9, 5.6], [0.3, 2.0, 4.8], [0, 1.6, -0.5], [0, 1.8, -0.5], p); },
  },
  // 1b Ansturm: Schlange, Kohle-Zähler
  ansturm: {
    setup(scene, ctx) { markt(scene, ctx); huette(scene, ctx); ctx.v = typ(); ctx.v.position.set(0, 0, -1.0); scene.add(ctx.v); ctx.scene = scene; ctx.k = []; for (let i = 0; i < 5; i++) { const k = freund(i); scene.add(k); const b = becher(); b.position.set(0.32, 1.05, 0.15); k.add(b); ctx.k.push(k); } },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); pose2.give(ctx.v, 1); W.face(ctx.v, 'happy'); ctx.k.forEach((k, i) => { const k2 = (t * 0.35 + i / 5) % 1; k.position.set(lerp(-0.4, 4.5, k2), 0, lerp(0.9, 2.5, k2)); k.rotation.y = 1.2; pose.reset(k); pose.walk(k, t + i, 0.8); W.face(k, 'happy'); });
      const n = Math.round(ease(clamp01(p)) * 920); const s = n.toLocaleString('de-DE'); if (ctx.ls !== s) { if (ctx.c) ctx.scene.remove(ctx.c); ctx.c = W.tag(`+ ${s} €`, 'green', 0.75); ctx.c.position.set(0, 3.7, -0.5); ctx.scene.add(ctx.c); ctx.ls = s; }
      camMove(cam, [-2.5, 2.0, 6], [-1.6, 2.0, 5.2], [0.4, 1.6, 0], [0.5, 1.7, 0], p); },
  },
  // 2 Totale Weihnachtsmarkt
  name: {
    setup(scene, ctx) { markt(scene, ctx); huette(scene, ctx, { z: -2 }); ctx.v = typ(); ctx.v.position.set(0, 0, -1.8); scene.add(ctx.v); W.walkers(scene, 5, [[-10, 0, -1], [10, 0, 1]]); tag(ctx, scene, 'tg', 'GLÜHWEINSTAND', 'yellow', 0.7, [0, 4.3, -1.5]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'happy'); ctx.v.userData.armR.rotation.z = -2.6 + Math.sin(t * 6) * 0.3; W.popIn(ctx.tg, p * 3 - 0.4);
      camMove(cam, [-6, 6, 11], [-2, 4.5, 9], [0, 1.6, -3], [0, 1.8, -3], p); },
  },
  // 3a Kalt: drei Freunde zittern im Schnee
  kalt: {
    setup(scene, ctx) { markt(scene, ctx); ctx.f = []; for (let i = 0; i < 3; i++) { const f = freund(i); f.position.set(-0.9 + i * 0.9, 0, 0); scene.add(f); ctx.f.push(f); } tag(ctx, scene, 'a', 'DEZEMBER', 'white', 0.55, [0, 2.95, 0]); tag(ctx, scene, 'b', '−3 °C', 'red', 0.7, [0, 2.45, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.f.forEach((f, i) => { pose.reset(f); W.face(f, 'sad'); f.userData.armL.rotation.set(-0.6, 0, -0.9); f.userData.armR.rotation.set(-0.6, 0, 0.9); f.position.x = -0.9 + i * 0.9 + Math.sin(t * 40 + i) * 0.015; });
      W.popIn(ctx.a, p * 4); W.popIn(ctx.b, p * 3 - 0.8); camMove(cam, [0, 1.6, 5.2], [0, 1.7, 4.4], [0, 1.4, 0], [0, 1.5, 0], p); },
  },
  // 3b Alle an der Theke: 4 Glühwein
  alle: {
    setup(scene, ctx) { markt(scene, ctx); huette(scene, ctx); ctx.v = typ(); ctx.v.position.set(0, 0, -1.0); scene.add(ctx.v); ctx.f = []; for (let i = 0; i < 3; i++) { const f = freund(i); f.position.set(-1.0 + i * 1.0, 0, 1.5); f.rotation.y = Math.PI; scene.add(f); ctx.f.push(f); }
      ctx.bs = []; for (let i = 0; i < 4; i++) { const b = becher(); b.position.set(-0.6 + i * 0.4, 1.14, 0.45); scene.add(b); ctx.bs.push(b); } tag(ctx, scene, 'tg', '4 × GLÜHWEIN', 'yellow', 0.65, [0, 3.6, -0.5]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'smug'); pose2.give(ctx.v, 1); ctx.f.forEach((f, i) => { pose.reset(f); f.userData.armR.rotation.x = -1.2 * clamp01(p * 3 - i * 0.3); }); ctx.bs.forEach((b, i) => { b.visible = p * 5 > i + 0.5; });
      W.popIn(ctx.tg, p * 3 - 0.3); camMove(cam, [1.5, 2.2, 5.6], [1.0, 2.1, 5.0], [0, 1.4, 0], [0, 1.5, 0], p); },
  },
  // 4a Becher mit Preisetiketten
  tasse: {
    setup(scene, ctx) { markt(scene, ctx); huette(scene, ctx, { schild: false }); ctx.b = becher(); ctx.b.scale.setScalar(5); ctx.b.position.set(0, 1.15, 0.5); scene.add(ctx.b); dampf(scene, ctx, [0, 2.1, 0.5], 6);
      tag(ctx, scene, 'a', 'Ø 4,60 €', 'yellow', 0.75, [0, 3.0, 0.5]); tag(ctx, scene, 'b', '+ 3 € PFAND', 'red', 0.65, [0, 2.45, 0.5]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.b.rotation.y = t * 0.5; updDampf(ctx, t); W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.4); camMove(cam, [0.4, 1.9, 3.8], [0.2, 2.0, 3.2], [0, 1.8, 0.5], [0, 1.9, 0.5], p); },
  },
  // 4b Topf: warmer Wein mit Zimt
  zimt: {
    setup(scene, ctx) { theke(scene, ctx); ctx.tp = topf(2); scene.add(ctx.tp); ctx.z = []; for (let i = 0; i < 4; i++) { const s = W.cyl(0.03, 0.03, 0.5, 0x8d5524, 6); s.rotation.z = Math.PI / 2; scene.add(s); ctx.z.push(s); } dampf(scene, ctx, [0, 1.0, 0], 10);
      tag(ctx, scene, 'tg', 'WARMER WEIN + ZIMT', 'white', 0.55, [0, 2.2, 0]); },
    update(t, d, cam, ctx) { const p = t / d; updDampf(ctx, t); ctx.z.forEach((s, i) => { const a = t * 0.8 + i * 1.6; s.position.set(Math.cos(a) * 0.3, 1.04, Math.sin(a) * 0.3); s.rotation.y = -a; });
      W.popIn(ctx.tg, p * 3 - 0.3); camMove(cam, [0.3, 2.6, 2.6], [0.2, 2.3, 2.1], [0, 0.9, 0], [0, 1.0, 0], p); },
  },
  // 5a Abend: Tassen-Zähler bis 200
  abend: {
    setup(scene, ctx) { markt(scene, ctx); huette(scene, ctx, { schild: false }); ctx.scene = scene; ctx.v = typ(); ctx.v.position.set(0.6, 0, -1.0); scene.add(ctx.v); const r = W.register(); r.position.set(-0.6, 1.14, 0.45); r.scale.setScalar(0.6); scene.add(r); flyBills(ctx, scene, 8);
      tag(ctx, scene, 'b', '× 4,60 €', 'yellow', 0.6, [0, 3.05, -0.2]); tag(ctx, scene, 'c', '= 920 € AN 1 ABEND', 'green', 0.65, [0, 2.5, -0.2]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'smug'); pose2.give(ctx.v, 1); updateBills(ctx, t, [-3, 2.5, 2], [-0.6, 1.5, 0.4], 1.1, 1.2);
      const n = Math.min(200, Math.round(ease(clamp01(p * 1.4)) * 200)); if (ctx.ln !== n) { if (ctx.a) ctx.scene.remove(ctx.a); ctx.a = W.tag(`${n} TASSEN`, 'white', 0.65); ctx.a.position.set(0, 3.6, -0.2); ctx.scene.add(ctx.a); ctx.ln = n; }
      W.popIn(ctx.b, p * 4 - 1.2); W.popIn(ctx.c, p * 4 - 2.2); camMove(cam, [0.4, 2.0, 6.0], [0.1, 2.1, 5.3], [0, 1.9, -0.2], [0, 2.0, -0.2], p); },
  },
  // 5b Wochenlang: Stapel wachsen
  wochen: {
    setup(scene, ctx) { markt(scene, ctx, { crowdN: 10 }); ctx.w = []; ctx.st = []; for (let i = 0; i < 5; i++) { const t = W.tag(`WOCHE ${i + 1}`, 'white', 0.45); t.position.set(-1.0 + i * 0.5, 2.6 - (i % 2) * 0.3, 0); scene.add(t); ctx.w.push(t); const c = W.box(0.4, 1, 0.4, 0xffd400, { emissive: 0x7a5a00, emissiveIntensity: 0.4 }); c.position.set(-1.0 + i * 0.5, 0, 0); scene.add(c); ctx.st.push(c); }
      const h = W.lightString(6, [0xffe08a]); h.position.set(0, 3.0, -1); scene.add(h); W.snowfall(scene, 200, 12); tag(ctx, scene, 's', 'WOCHENLANG', 'yellow', 0.7, [0, 3.4, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.w.forEach((w, i) => W.popIn(w, p * 7 - i)); ctx.st.forEach((c, i) => { const h = Math.max(0.01, ease(clamp01(p * 3 - i * 0.4))) * (0.4 + i * 0.3); c.scale.y = h; c.position.y = h / 2; }); W.popIn(ctx.s, (p - 0.6) * 5);
      camMove(cam, [0, 1.6, 5.4], [0, 1.8, 4.8], [0, 1.4, 0], [0, 1.7, 0], p); },
  },
  // 6a Kosten: Weinkisten, Standmiete, Strom
  einkauf: {
    setup(scene, ctx) { markt(scene, ctx); huette(scene, ctx, { schild: false }); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const k = W.box(0.6, 0.35, 0.4, 0xc8995c); k.position.set(-1.2 + i * 0.65, 0.18 + j * 0.36, 0.9); scene.add(k); for (let f = 0; f < 3; f++) { const fl = W.cyl(0.05, 0.05, 0.3, 0x1b5e20, 6); fl.position.set(-1.38 + i * 0.65 + f * 0.17, 0.5 + j * 0.36, 0.9); scene.add(fl); } }
      const kabel = W.cableCoil(); kabel.position.set(1.2, 0, 0.9); scene.add(kabel);
      tag(ctx, scene, 'a', '− WEIN', 'red', 0.55, [0, 3.7, 0]); tag(ctx, scene, 'b', '− STANDMIETE', 'red', 0.55, [0, 3.2, 0]); tag(ctx, scene, 'c', '− STROM', 'red', 0.55, [0, 2.7, 0]); },
    update(t, d, cam, ctx) { const p = t / d; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.1); W.popIn(ctx.c, p * 4 - 2.0); camMove(cam, [0.3, 2.2, 6.4], [0.2, 2.3, 5.7], [0, 2.0, 0], [0, 2.1, 0], p); },
  },
  // 6b Jungs am Topf, Rest für den Chef
  chef: {
    setup(scene, ctx) { markt(scene, ctx); huette(scene, ctx, { schild: false }); ctx.w = W.worker(); ctx.w.position.set(-0.6, 0, -1.0); scene.add(ctx.w); ctx.v = typ(); ctx.v.position.set(0.8, 0, -1.0); scene.add(ctx.v); const tp = topf(1); tp.position.set(-0.6, 1.14, 0.35); scene.add(tp); dampf(scene, ctx, [-0.6, 1.7, 0.35]); flyBills(ctx, scene, 8);
      tag(ctx, scene, 'a', '− MIN. 13,90 €/STD', 'red', 0.55, [0, 3.7, -0.3]); tag(ctx, scene, 'b', 'REST = CHEF', 'green', 0.65, [0, 3.15, -0.3]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.w); W.face(ctx.w, 'sad'); ctx.w.userData.armR.rotation.set(-1.0 + Math.sin(t * 5) * 0.2, 0, 0); pose.reset(ctx.v); W.face(ctx.v, 'smug'); pose.armsUp(ctx.v, 0.6, t); updDampf(ctx, t); updateBills(ctx, t, [-2, 3.5, 1], [0.8, 2.0, -1.0], 1.0, 1.2);
      W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.8); camMove(cam, [0.2, 2.0, 6.0], [0.1, 2.1, 5.3], [0, 1.9, -0.3], [0, 2.0, -0.3], p); },
  },
  // 7a Kelle füllt Becher: 5 Sekunden
  fuellen: {
    setup(scene, ctx) { theke(scene, ctx); const tp = topf(1.6); tp.position.set(-0.5, 0, 0); scene.add(tp); ctx.b = becher(); ctx.b.scale.setScalar(4); ctx.b.position.set(0.55, 0, 0.2); scene.add(ctx.b);
      ctx.kelle = new THREE.Group(); const st = W.cyl(0.02, 0.02, 0.9, 0x9e9e9e, 6); st.position.y = 0.45; ctx.kelle.add(st); const sch = W.ball(0.1, 0x9e9e9e, 1); ctx.kelle.add(sch); scene.add(ctx.kelle); ctx.strahl = W.cyl(0.025, 0.025, 0.4, WEIN, 6, { emissive: 0x3a0008, emissiveIntensity: 0.6 }); scene.add(ctx.strahl);
      ctx.uhr = W.clock(); ctx.uhr.scale.setScalar(0.35); ctx.uhr.position.set(-0.2, 1.75, -0.8); scene.add(ctx.uhr); tag(ctx, scene, 'tg', 'GEFÜLLT IN 5 SEK', 'green', 0.6, [0, 2.4, 0]); },
    update(t, d, cam, ctx) { const p = t / d; const k = ease(clamp01(p * 2)); ctx.kelle.position.set(lerp(-0.5, 0.45, k), lerp(0.7, 1.0, k), 0.2); ctx.kelle.rotation.z = k > 0.95 ? -0.9 : 0; ctx.strahl.visible = k > 0.95; ctx.strahl.position.set(0.55, 0.75, 0.2);
      ctx.uhr.userData.mh.rotation.z = -t * 3; W.popIn(ctx.tg, p * 3 - 0.8); camMove(cam, [0.3, 1.5, 3.0], [0.2, 1.5, 2.6], [0.1, 0.8, 0], [0.1, 0.9, 0], p); },
  },
  // 7b Topf: was ist da eigentlich drin?
  topf: {
    setup(scene, ctx) { theke(scene, ctx); ctx.tp = topf(2); scene.add(ctx.tp); dampf(scene, ctx, [0, 1.0, 0], 10); ctx.q = []; for (let i = 0; i < 3; i++) { const q = W.tag('?', 'yellow', 0.7); scene.add(q); ctx.q.push(q); }
      tag(ctx, scene, 'tg', 'WAS IST DA DRIN?', 'white', 0.6, [0, 2.4, 0]); },
    update(t, d, cam, ctx) { const p = t / d; updDampf(ctx, t); ctx.q.forEach((q, i) => { q.position.set(-0.7 + i * 0.7, 1.5 + Math.sin(t * 3 + i) * 0.15, 0.3); W.popIn(q, p * 5 - i * 0.6); }); ctx.tp.userData.wein.material.emissiveIntensity = 0.6 + Math.sin(t * 4) * 0.3;
      W.popIn(ctx.tg, p * 3 - 0.3); camMove(cam, [0.3, 2.4, 3.2], [0.2, 2.2, 2.6], [0, 1.1, 0], [0, 1.2, 0], p); },
  },
  // 8 Extras: Rum, Sahne, Kinderpunsch
  extras: {
    setup(scene, ctx) { markt(scene, ctx); huette(scene, ctx, { schild: false }); const b1 = becher(); b1.scale.setScalar(3.5); b1.position.set(-0.8, 1.14, 0.5); scene.add(b1); const rum = W.cyl(0.08, 0.08, 0.45, 0x5d4037, 8); rum.position.set(-0.3, 1.36, 0.5); scene.add(rum);
      const b2 = becher(0xffffff); b2.scale.setScalar(3.5); b2.position.set(0.3, 1.14, 0.5); scene.add(b2); const sahne = W.ball(0.18, 0xfffdf5, 1); sahne.position.set(0.3, 1.82, 0.5); scene.add(sahne); const b3 = becher(0x1e88e5); b3.scale.setScalar(2.6); b3.position.set(1.0, 1.14, 0.5); scene.add(b3);
      tag(ctx, scene, 'a', 'RUM + €', 'yellow', 0.5, [-0.7, 2.5, 0.5]); tag(ctx, scene, 'b', 'SAHNE + €', 'yellow', 0.5, [0.3, 2.95, 0.5]); tag(ctx, scene, 'c', 'KINDERPUNSCH + €', 'yellow', 0.45, [0.4, 2.15, 0.5]); tag(ctx, scene, 'd', 'UPGRADES', 'red', 0.7, [0, 3.6, 0.5]); },
    update(t, d, cam, ctx) { const p = t / d; W.popIn(ctx.a, p * 5 - 0.3); W.popIn(ctx.b, p * 5 - 1.3); W.popIn(ctx.c, p * 5 - 2.3); W.popIn(ctx.d, p * 5 - 3.4); camMove(cam, [0.2, 2.2, 5.4], [0.1, 2.3, 4.8], [0, 2.1, 0.3], [0, 2.2, 0.3], p); },
  },
  // 9 Tasse mit nach Hause = Pfand kassiert
  pfand: {
    setup(scene, ctx) { markt(scene, ctx); huette(scene, ctx); ctx.k = freund(1); scene.add(ctx.k); const b = becher(); b.position.set(0.32, 1.05, 0.15); ctx.k.add(b); const h = W.house(); h.position.set(9, 0, -2); h.rotation.y = -Math.PI / 2; scene.add(h);
      tag(ctx, scene, 'a', 'TASSE MIT NACH HAUSE', 'white', 0.5, [0, 3.0, 1]); tag(ctx, scene, 'b', '= 3 € SCHON KASSIERT', 'green', 0.6, [0, 2.5, 1]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.k.position.set(lerp(-0.5, 3.5, p), 0, 1); ctx.k.rotation.y = Math.PI / 2; pose.reset(ctx.k); pose.walk(ctx.k, t, 1); W.face(ctx.k, 'happy');
      camMove(cam, [-0.5, 2.0, 6.2], [3.2, 2.0, 6.2], [-0.4, 1.6, 0.5], [3.3, 1.6, 0.5], p); ctx.a.position.x = ctx.b.position.x = cam.position.x; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.4); },
  },
  // 10 Pro-Tipp: Schrank voller Tassen
  schrank: {
    setup(scene, ctx) { D.detailRoom(scene, { w: 8, d: 7, wall: 0xe9e0cf, rug: 0x2e5d4b }); const s = WB(2.2, 2.2, 0.5, 0xf3ece0); s.position.set(0, 1.1, -1.5); scene.add(s); ctx.ts = [];
      for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) { const b = W.mug([0xc62828, 0x1e88e5, 0x2e7d32, 0xfdd835, 0x8e24aa][(i + r) % 5]); b.scale.setScalar(1.6); b.position.set(-0.8 + i * 0.4, 0.25 + r * 0.5, -1.15); scene.add(b); ctx.ts.push(b); }
      tag(ctx, scene, 'a', 'JEDES JAHR NEUES MOTIV', 'yellow', 0.5, [0, 2.9, -1]); tag(ctx, scene, 'b', 'ALLE SCHON BEZAHLT', 'red', 0.55, [0, 2.45, -1]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.ts.forEach((b, i) => { b.visible = p * 24 > i; }); W.popIn(ctx.a, p * 4); W.popIn(ctx.b, p * 3 - 0.8); camMove(cam, [0.3, 1.7, 3.6], [0.1, 1.7, 3.0], [0, 1.5, -1.3], [0, 1.6, -1.3], p); },
  },
  // 9 Spar-Hack: Tasse zurück an die Theke, 3 € Münzen zurück
  rueckgabe: {
    setup(scene, ctx) { markt(scene, ctx); huette(scene, ctx, { schild: false }); ctx.v = typ(); ctx.v.position.set(0, 0, -1.0); scene.add(ctx.v); ctx.k = freund(2); ctx.k.position.set(-0.9, 0, 1.3); ctx.k.rotation.y = Math.PI * 0.82; scene.add(ctx.k);
      ctx.b = becher(); ctx.b.scale.setScalar(3); scene.add(ctx.b); ctx.c = []; for (let i = 0; i < 3; i++) { const c = W.coin(); c.scale.setScalar(0.45); scene.add(c); ctx.c.push(c); }
      tag(ctx, scene, 'a', 'SPAR-HACK', 'yellow', 0.6, [0, 3.6, 0]); tag(ctx, scene, 'b', 'TASSE ZURÜCK = 3 € ZURÜCK', 'green', 0.5, [0, 3.1, 0]); },
    update(t, d, cam, ctx) { const p = t / d; const k = ease(clamp01(p * 2.2)); ctx.b.position.set(0.1, 1.14 + Math.sin(k * Math.PI) * 0.3, lerp(1.1, 0.5, k)); pose.reset(ctx.k); W.face(ctx.k, p > 0.55 ? 'happy' : 'neutral'); ctx.k.userData.armR.rotation.x = -1.3 * (1 - clamp01(p * 2 - 1));
      pose.reset(ctx.v); W.face(ctx.v, p > 0.5 ? 'sad' : 'neutral'); ctx.c.forEach((c, i) => { const q = ease(clamp01(p * 3 - 1.4 - i * 0.25)); c.visible = q > 0; c.position.set(lerp(-0.3, 0.3 + i * 0.12, q), 1.2 + Math.sin(q * Math.PI) * 0.5, lerp(0.2, 1.1, q)); c.rotation.x = q * 6; });
      W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 3 - 1.3); camMove(cam, [1.4, 1.9, 5.0], [0.9, 1.9, 4.4], [0, 1.6, 0.3], [0, 1.7, 0.3], p); },
  },
  // 11 Sommer-Totale: gleiche Hütte, gleicher Wein
  sommer1: {
    setup(scene, ctx) { sommerSet(scene, ctx); ctx.v = typ(); ctx.v.position.set(0.3, 0, -1.0); scene.add(ctx.v); const tp = topf(1); tp.position.set(-0.8, 1.14, 0.3); scene.add(tp); tp.userData.wein.material.color.set(0xd04a6a);
      tag(ctx, scene, 'a', 'SOMMER', 'yellow', 0.65, [0, 4.2, -0.5]); tag(ctx, scene, 'b', 'GLEICHE HÜTTE · GLEICHER WEIN', 'white', 0.45, [0, 3.65, -0.5]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'smug'); ctx.v.userData.armR.rotation.z = -2.6 + Math.sin(t * 5) * 0.3; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 3 - 1.1);
      camMove(cam, [-4, 3.5, 10], [-1, 2.6, 7.5], [0, 1.8, -1], [0, 1.9, -1], p); },
  },
  // 11 Plotwist: Januar, Topf in die Tiefkühltruhe
  einfrieren: {
    setup(scene, ctx) { D.detailRoom(scene, { w: 9, d: 7, wall: 0xd7d2c8, floor: 0x9a8f80, rug: 0x37474f, view: 'city' }); const tr = W.box(2.2, 1.0, 1.1, 0xf5f5f5); tr.position.set(0, 0.5, -0.8); scene.add(tr); const innen = W.box(2.0, 0.05, 0.9, 0x9fd3ff, { emissive: 0x6fa8d8, emissiveIntensity: 0.6 }); innen.position.set(0, 1.0, -0.8); scene.add(innen);
      ctx.tp = topf(1.2); scene.add(ctx.tp); ctx.v = typ(); ctx.v.position.set(1.4, 0, 0.2); ctx.v.rotation.y = -0.8; scene.add(ctx.v); W.sparkles(scene, [0, 1.4, -0.8], 10, 0.8);
      tag(ctx, scene, 'a', 'JANUAR', 'white', 0.55, [0, 2.9, -0.6]); tag(ctx, scene, 'b', 'EINFRIEREN', 'yellow', 0.65, [0, 2.4, -0.6]); },
    update(t, d, cam, ctx) { const p = t / d; const k = ease(clamp01(p * 1.6)); ctx.tp.position.set(lerp(1.0, 0, k), lerp(1.4, 0.45, k), lerp(0, -0.8, k)); ctx.tp.userData.wein.material.color.lerpColors(new THREE.Color(WEIN), new THREE.Color(0xbfe8ff), clamp01(p * 2 - 1));
      pose.reset(ctx.v); W.face(ctx.v, 'smug'); pose2.carry(ctx.v, 1 - k); W.popIn(ctx.a, p * 4); W.popIn(ctx.b, p * 3 - 0.8); camMove(cam, [0.6, 2.4, 4.2], [0.3, 2.2, 3.5], [0, 1.0, -0.6], [0, 1.1, -0.6], p); },
  },
  // 12 Pointe: Sommer, gleicher Glühwein als Slush – 6 € + 3 € Pfand
  sommer: {
    setup(scene, ctx) { sommerSet(scene, ctx); ctx.v = typ(); ctx.v.position.set(0.4, 0, -1.0); scene.add(ctx.v); const sch = W.umbrella(0xffd400); sch.position.set(-2.6, 0, 0.5); scene.add(sch);
      ctx.sl = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.11, 0.4, 10), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 })); ctx.sl.add(c); const eis = W.ball(0.17, WEIN, 1, { emissive: 0x3a0008, emissiveIntensity: 0.5 }); eis.position.y = 0.22; ctx.sl.add(eis); scene.add(ctx.sl);
      ctx.h = W.person({ shirt: 0xfdd835, hat: 'hair' }); ctx.h.position.set(-0.6, 0, 1.4); ctx.h.rotation.y = Math.PI * 0.85; scene.add(ctx.h);
      tag(ctx, scene, 'a', '6 €', 'yellow', 0.75, [0, 3.7, 0.3]); tag(ctx, scene, 'b', '+ 3 € PFAND', 'red', 0.65, [0, 2.6, 0.6]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'smug'); pose2.give(ctx.v, 1); ctx.sl.position.set(lerp(0.4, -0.3, ease(clamp01(p * 2))), 1.3, lerp(0.3, 1.0, ease(clamp01(p * 2)))); pose.reset(ctx.h); W.face(ctx.h, p > 0.5 ? 'shock' : 'neutral'); if (p > 0.5) pose.shrug(ctx.h, 1);
      W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 4 - 1.6); camMove(cam, [1.4, 2.0, 6.2], [1.0, 2.0, 5.4], [0, 1.8, 0], [0, 1.9, 0], p); },
  },
};
export const sky = { hook: 'night', ansturm: 'night', name: 'night', kalt: 'night', alle: 'night', tasse: 'night', zimt: 'indoor', abend: 'night', wochen: 'night', einkauf: 'night', chef: 'night', fuellen: 'indoor', topf: 'indoor', extras: 'night', pfand: 'night', schrank: 'indoor', einfrieren: 'indoor', rueckgabe: 'night', sommer1: 'day', sommer: 'day' };
