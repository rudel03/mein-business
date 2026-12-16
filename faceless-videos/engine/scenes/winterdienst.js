// 019 Winterdienst – bezahlt, wenn's schneit (und auch wenn nicht). Plotwist: Schneekanone schneit nur deinen Gehweg zu.
import * as THREE from 'three';
import * as W from '../world.js';
import { flyBills, updateBills } from './_common.js';
import * as D from '../detail.js';
const { pose, pose2, camMove, clamp01, ease, lerp } = W;

function tag(ctx, scene, key, text, color, h, pos) { const t = W.tag(text, color, h); t.position.set(...pos); scene.add(t); ctx[key] = t; return t; }
function typ() { return W.person({ shirt: 0xff6f00, pants: 0x263238, hat: 'cap', cap: 0x263238 }); }
function held() { return W.person({ shirt: 0x3b82f6, hat: 'hair' }); }
function schaufel() { const g = new THREE.Group(); const st = W.cyl(0.025, 0.025, 1.3, 0x8a5a33, 6); st.position.y = 0.65; g.add(st); const bl = W.box(0.5, 0.04, 0.4, 0xff6f00); bl.position.set(0, 0.02, 0.15); bl.rotation.x = 0.4; g.add(bl); return g; }
// kleiner Räumtraktor mit Schild und Rundumleuchte
function traktor() { const g = new THREE.Group(); g.add(Object.assign(W.box(1.4, 0.8, 2.2, 0xff8f00))); g.children[0].position.y = 0.75; const kab = W.box(1.2, 0.9, 1.0, 0x9fd3ff, { emissive: 0x6fa8d8, emissiveIntensity: 0.3 }); kab.position.set(0, 1.55, -0.3); g.add(kab);
  for (const [x, z, r] of [[-0.75, 0.7, 0.35], [0.75, 0.7, 0.35], [-0.75, -0.6, 0.45], [0.75, -0.6, 0.45]]) { const w = W.cyl(r, r, 0.25, 0x1b1b1b, 10); w.rotation.z = Math.PI / 2; w.position.set(x, r, z); g.add(w); }
  const sch = W.box(2.2, 0.6, 0.12, 0xfdd835); sch.position.set(0, 0.35, 1.45); sch.rotation.y = 0.25; g.add(sch);
  const lamp = W.ball(0.12, 0xffa000, 0, { emissive: 0xff8f00, emissiveIntensity: 2.5 }); lamp.position.set(0, 2.1, -0.3); g.add(lamp); const pl = new THREE.PointLight(0xffa000, 5, 6); pl.position.set(0, 2.3, -0.3); g.add(pl); g.userData.pl = pl; return g; }
// Vorstadtstraße mit Einfamilienhäusern, Zäunen, Hecken, Briefkästen, Tannen, Autos, Laternen, Schornsteinrauch (detail.js)
function strasse(scene, { schnee = true, z = -9.5, xmas = true } = {}) { D.suburbStreet(scene, { z, snow: schnee, xmas: schnee && xmas }); }
function schneehaufen(scene, x, z, s = 1) { const g = new THREE.Group(); for (let i = 0; i < 4; i++) { const b = W.ball(0.4 * s, 0xffffff, 1); b.position.set((i - 1.5) * 0.35 * s, 0.15 * s, (i % 2) * 0.2 * s); g.add(b); } g.position.set(x, 0, z); scene.add(g); return g; }
function flocken(scene, ctx, from, n = 60) { ctx.fl = []; for (let i = 0; i < n; i++) { const b = W.ball(0.09, 0xffffff, 0, { emissive: 0xffffff, emissiveIntensity: 0.6 }); b.userData.o = i / n; scene.add(b); ctx.fl.push(b); } ctx.flFrom = from; }
function updFlocken(ctx, t, dir = [1, 0.8, 0]) { (ctx.fl || []).forEach((b, i) => { const k = (t * 0.7 + b.userData.o) % 1; const [x, y, z] = ctx.flFrom; b.position.set(x + dir[0] * k * 4 + Math.sin(i) * k * 0.6, y + dir[1] * k * 3 - k * k * 4.2, z + dir[2] * k * 4 + Math.cos(i * 1.7) * k * 0.8); }); }

export const shots = {
  // 1a Er schaut in den Schnee, Geldscheine fallen wie Flocken
  hook: {
    setup(scene, ctx) { strasse(scene); ctx.v = typ(); ctx.v.position.set(0, 0, 0); scene.add(ctx.v); const s = schaufel(); s.position.set(0.45, 0, 0.2); scene.add(s); W.snowfall(scene, 400, 16); flyBills(ctx, scene, 14);
      tag(ctx, scene, 'tg', 'KASSIERT FÜRS RÄUMEN', 'yellow', 0.6, [0, 3.0, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'happy'); pose.armsUp(ctx.v, 0.8, t); ctx.v.userData.head.rotation.x = -0.4; updateBills(ctx, t, [0, 5, 0], [0, 0.2, 0.3], 0.6, 1.6); W.popIn(ctx.tg, p * 3 - 0.3);
      camMove(cam, [0.4, 1.2, 5.2], [0.2, 1.5, 4.4], [0, 1.6, 0], [0, 1.8, 0], p); },
  },
  // 1b Traktor räumt die Straße, Zähler
  geld: {
    setup(scene, ctx) { strasse(scene); ctx.tr = traktor(); scene.add(ctx.tr); ctx.scene = scene; for (let i = 0; i < 8; i++) schneehaufen(scene, -6 + i * 1.6, -3.4, 0.7); W.snowfall(scene, 300, 20); },
    update(t, d, cam, ctx) { const p = t / d; ctx.tr.position.set(lerp(-6, 5, p), 0, -1.2); ctx.tr.rotation.y = Math.PI / 2; ctx.tr.userData.pl.intensity = 3 + Math.sin(t * 12) * 3;
      const n = Math.round(ease(clamp01(p)) * 24000); const s = n.toLocaleString('de-DE'); if (ctx.ls !== s) { if (ctx.c) ctx.scene.remove(ctx.c); ctx.c = W.tag(`+ ${s} €`, 'green', 0.75); ctx.scene.add(ctx.c); ctx.ls = s; } ctx.c.position.set(ctx.tr.position.x, 3.4, -1.2);
      camMove(cam, [-4, 3.0, 7], [4, 3.0, 7], [-4, 1.4, -1.2], [4, 1.4, -1.2], p); },
  },
  // 2 Totale: verschneite Straße, Traktor mit Rundumleuchte
  name: {
    setup(scene, ctx) { strasse(scene, { n: 5 }); ctx.tr = traktor(); ctx.tr.position.set(1.2, 0, -1.0); ctx.tr.rotation.y = -0.6; scene.add(ctx.tr); ctx.v = typ(); ctx.v.position.set(-0.8, 0, -0.4); scene.add(ctx.v); W.snowfall(scene, 350, 24); tag(ctx, scene, 'tg', 'WINTERDIENST', 'yellow', 0.75, [0, 3.6, -1]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.tr.userData.pl.intensity = 3 + Math.sin(t * 12) * 3; pose.reset(ctx.v); W.face(ctx.v, 'happy'); ctx.v.userData.armR.rotation.z = -2.6 + Math.sin(t * 6) * 0.3; W.popIn(ctx.tg, p * 3 - 0.4);
      camMove(cam, [-5, 5.5, 10], [-2, 4, 8], [0, 1.2, -1.5], [0, 1.4, -1.5], p); },
  },
  // 3a Fünf Uhr früh, Glatteis: Oma Erna rutscht vor deiner Tür aus – zahlen musst oft du
  glatteis: {
    setup(scene, ctx) { strasse(scene, { z: -8 }); const eis = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.4), new THREE.MeshStandardMaterial({ color: 0xcfeaff, roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.75 })); eis.rotation.x = -Math.PI / 2; eis.position.set(0, 0.035, -1.6); scene.add(eis);
      ctx.o = W.oldOwner(); ctx.o.position.set(-0.2, 0.03, -1.5); ctx.o.rotation.y = Math.PI / 2; scene.add(ctx.o); ctx.h = held(); ctx.h.position.set(1.2, 0, -0.6); ctx.h.rotation.y = -0.7; scene.add(ctx.h);
      ctx.uhr = W.clock(); ctx.uhr.scale.setScalar(0.4); ctx.uhr.position.set(-1.1, 2.6, -1.2); scene.add(ctx.uhr); W.snowfall(scene, 250, 14);
      tag(ctx, scene, 'a', '5 UHR · GLATTEIS', 'white', 0.55, [0.2, 3.3, -1]); tag(ctx, scene, 'b', 'ZAHLEN MUSST DU', 'red', 0.65, [0.2, 2.75, -1]); },
    update(t, d, cam, ctx) { const p = t / d; const k = ease(clamp01(p * 2.4 - 0.5)); pose.reset(ctx.o); if (k <= 0) pose.walk(ctx.o, t, 0.6); ctx.o.position.x = lerp(-0.9, -0.2, clamp01(p * 2.4)); ctx.o.rotation.z = k * 1.35; ctx.o.position.y = 0.03 + Math.sin(k * Math.PI) * 0.25; ctx.o.userData.armL.rotation.x = -2.2 * k; ctx.o.userData.armR.rotation.x = -2.2 * k; ctx.o.userData.legL.rotation.x = -0.8 * k; W.face(ctx.o, k > 0.2 ? 'shock' : 'neutral');
      pose.reset(ctx.h); W.face(ctx.h, p > 0.5 ? 'shock' : 'neutral'); pose.handsOnHead(ctx.h, clamp01(p * 3 - 1.6)); ctx.uhr.userData.mh.rotation.z = -t * 2; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 3 - 1.5);
      camMove(cam, [0.4, 1.7, 5.2], [0.2, 1.6, 4.5], [0, 1.1, -1.2], [0, 1.0, -1.2], p); },
  },
  // 3a Morgens früh: Schnee vorm Haus, Uhr
  frueh: {
    setup(scene, ctx) { strasse(scene, { z: -8 }); for (let i = 0; i < 5; i++) schneehaufen(scene, -2 + i, -1.6, 0.9); ctx.h = held(); ctx.h.position.set(0.3, 0, 0); scene.add(ctx.h);
      ctx.uhr = W.clock(); ctx.uhr.scale.setScalar(0.5); ctx.uhr.position.set(-1.0, 2.5, -0.5); scene.add(ctx.uhr); W.snowfall(scene, 300, 14); tag(ctx, scene, 'a', 'MORGENS FRÜH', 'white', 0.55, [0.3, 3.2, -0.5]); tag(ctx, scene, 'b', 'RÄUMPFLICHT', 'red', 0.6, [0.3, 2.7, -0.5]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); W.face(ctx.h, 'sad'); pose.shrug(ctx.h, 0.5); ctx.uhr.userData.mh.rotation.z = -t * 2; W.popIn(ctx.a, p * 4); W.popIn(ctx.b, p * 3 - 0.9);
      camMove(cam, [0.4, 1.7, 5.4], [0.2, 1.8, 4.6], [0, 1.6, -0.5], [0, 1.7, -0.5], p); },
  },
  // 3b Schaufel: null Bock
  schaufel: {
    setup(scene, ctx) { strasse(scene); ctx.h = held(); scene.add(ctx.h); ctx.s = schaufel(); ctx.s.position.set(0.6, 0, 0.3); ctx.s.rotation.z = -0.3; scene.add(ctx.s); schneehaufen(scene, 0, -1.2, 1.4); W.snowfall(scene, 300, 12); tag(ctx, scene, 'tg', 'NULL BOCK', 'red', 0.7, [0, 2.9, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); W.face(ctx.h, 'angry'); pose.handsOnHead(ctx.h, clamp01(p * 2)); ctx.s.rotation.z = -0.3 - ease(clamp01(p * 2 - 1)) * 1.2; W.popIn(ctx.tg, p * 3 - 0.5);
      camMove(cam, [0.3, 1.5, 4.4], [0.2, 1.6, 3.8], [0, 1.3, 0], [0, 1.4, 0], p); },
  },
  // 4a Pro Einsatz
  einsatz: {
    setup(scene, ctx) { strasse(scene); ctx.tr = traktor(); ctx.tr.position.set(0, 0, -0.6); ctx.tr.rotation.y = 0.5; scene.add(ctx.tr); W.snowfall(scene, 300, 16); tag(ctx, scene, 'tg', 'PRO EINSATZ 25–80 €', 'yellow', 0.65, [0, 3.2, -0.6]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.tr.userData.pl.intensity = 3 + Math.sin(t * 12) * 3; ctx.tr.position.z = -0.6 + Math.sin(t * 2) * 0.1; W.popIn(ctx.tg, p * 3 - 0.3); camMove(cam, [0.5, 2.0, 6], [0.3, 2.1, 5.2], [0, 1.4, -0.6], [0, 1.5, -0.6], p); },
  },
  // 4b Pauschale: Kalenderblätter Winter
  pauschale: {
    setup(scene, ctx) { strasse(scene); ctx.m = []; ['NOV', 'DEZ', 'JAN', 'FEB', 'MÄR'].forEach((m, i) => { const t = W.tag(m, 'white', 0.5); t.position.set(-0.8 + i * 0.4, 1.6 + (i % 2) * 0.35, 0); scene.add(t); ctx.m.push(t); }); W.snowfall(scene, 300, 12);
      tag(ctx, scene, 'a', 'GANZER WINTER', 'white', 0.55, [0, 3.0, 0]); tag(ctx, scene, 'b', 'PAUSCHALE 250–850 €', 'yellow', 0.65, [0, 2.5, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.m.forEach((m, i) => W.popIn(m, p * 7 - i)); W.popIn(ctx.a, p * 4 - 1.5); W.popIn(ctx.b, p * 4 - 2.3); camMove(cam, [0, 1.8, 4.8], [0, 1.9, 4.2], [0, 2.0, 0], [0, 2.1, 0], p); },
  },
  // 5a Vierzig Häuser poppen auf
  haeuser: {
    setup(scene, ctx) { scene.add(W.snowGround()); ctx.scene = scene; ctx.hs = []; for (let i = 0; i < 40; i++) { const h = W.xmasHouse(); h.scale.setScalar(0.055); h.position.set(-1.35 + (i % 8) * 0.38, 0, -1.2 - Math.floor(i / 8) * 0.55); scene.add(h); ctx.hs.push(h); } W.snowfall(scene, 200, 10); },
    update(t, d, cam, ctx) { const p = t / d; const n = Math.min(40, Math.round(ease(clamp01(p * 1.3)) * 40)); ctx.hs.forEach((h, i) => { h.visible = i < n; }); if (ctx.ln !== n) { if (ctx.a) ctx.scene.remove(ctx.a); ctx.a = W.tag(`${n} ${n === 1 ? "HAUS" : "HÄUSER"}`, 'white', 0.65); ctx.a.position.set(0, 2.3, -1.8); ctx.scene.add(ctx.a); ctx.ln = n; }
      camMove(cam, [0, 6.5, 4.2], [0, 6.0, 3.4], [0, 0, -2.3], [0, 0, -2.3], p); ctx.a.position.set(0, 2.4, -1.6); },
  },
  // 5b 24.000 € pro Winter
  winter: {
    setup(scene, ctx) { strasse(scene); ctx.st = []; for (let i = 0; i < 6; i++) { const c = W.box(0.36, 1, 0.36, 0xffd400, { emissive: 0x7a5a00, emissiveIntensity: 0.4 }); c.position.set(-1.0 + i * 0.4, 0, 0); scene.add(c); ctx.st.push(c); } W.snowfall(scene, 250, 12);
      tag(ctx, scene, 'a', '40 × 600 €', 'yellow', 0.6, [0, 3.0, 0]); tag(ctx, scene, 'b', '= 24.000 € PRO WINTER', 'green', 0.6, [0, 2.45, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.st.forEach((c, i) => { const h = Math.max(0.01, ease(clamp01(p * 3 - i * 0.25))) * (0.4 + i * 0.25); c.scale.y = h; c.position.y = h / 2; }); W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 4 - 1.8);
      camMove(cam, [0, 1.5, 4.8], [0, 1.7, 4.2], [0, 1.3, 0], [0, 1.6, 0], p); },
  },
  // 6a Kosten: Traktor, Streusalz, Versicherung
  kosten: {
    setup(scene, ctx) { strasse(scene); const tr = traktor(); tr.position.set(0.8, 0, -1.0); tr.rotation.y = -0.4; scene.add(tr); for (let i = 0; i < 4; i++) { const s = W.box(0.5, 0.25, 0.35, 0x1e88e5); s.position.set(-1.2, 0.13 + i * 0.26, 0.4); s.rotation.y = i * 0.2; scene.add(s); }
      const lbl = W.tag('SALZ', 'white', 0.3); lbl.position.set(-1.2, 1.25, 0.5); scene.add(lbl); tag(ctx, scene, 'a', '− RÄUMTRAKTOR', 'red', 0.5, [0, 3.4, -0.5]); tag(ctx, scene, 'b', '− STREUSALZ', 'red', 0.5, [0, 2.95, -0.5]); tag(ctx, scene, 'c', '− VERSICHERUNG', 'red', 0.5, [0, 2.5, -0.5]); },
    update(t, d, cam, ctx) { const p = t / d; W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.0); W.popIn(ctx.c, p * 4 - 1.8); camMove(cam, [0.3, 2.2, 6.6], [0.2, 2.3, 5.9], [0, 1.8, -0.5], [0, 1.9, -0.5], p); },
  },
  // 6b Jungs schippen, Rest für den Chef
  chef: {
    setup(scene, ctx) { strasse(scene); ctx.w = W.worker(); ctx.w.position.set(-0.8, 0, 0); ctx.w.rotation.y = 0.5; scene.add(ctx.w); ctx.s = schaufel(); ctx.w.userData.armR.add(ctx.s); ctx.s.position.set(0, -1.2, 0.2);
      ctx.v = typ(); ctx.v.position.set(0.8, 0, 0); ctx.v.rotation.y = -0.5; scene.add(ctx.v); flyBills(ctx, scene, 8); W.snowfall(scene, 250, 12);
      tag(ctx, scene, 'a', '− MIN. 13,90 €/STD', 'red', 0.5, [-0.4, 2.9, 0]); tag(ctx, scene, 'b', 'REST = CHEF', 'green', 0.65, [0.4, 3.4, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.w); W.face(ctx.w, 'sad'); ctx.w.userData.armR.rotation.x = -0.6 + Math.sin(t * 5) * 0.5; pose.reset(ctx.v); W.face(ctx.v, 'smug'); pose.armsUp(ctx.v, 0.6, t); updateBills(ctx, t, [-0.8, 3.0, -0.8], [0.8, 2.6, -0.8], 1.0, 1.2);
      W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.8); camMove(cam, [0, 1.7, 5], [0, 1.8, 4.4], [0, 1.6, 0], [0, 1.7, 0], p); },
  },
  // 7a Kein Schnee: grüner Rasen, keine Flocke
  keinschnee: {
    setup(scene, ctx) { strasse(scene, { schnee: false }); ctx.v = typ(); ctx.v.position.set(0, 0, 0); scene.add(ctx.v); const s = schaufel(); s.position.set(0.5, 0, 0.2); scene.add(s); W.birds(scene, 3, [0, 6, -5]); tag(ctx, scene, 'tg', '0 FLOCKEN', 'white', 0.7, [0, 2.9, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'smug'); pose.idle(ctx.v, t); W.popIn(ctx.tg, p * 3 - 0.4); camMove(cam, [0.3, 1.6, 5.2], [0.2, 1.7, 4.4], [0, 1.4, 0], [0, 1.5, 0], p); },
  },
  // 7b Du zahlst trotzdem
  zahlt: {
    setup(scene, ctx) { strasse(scene, { schnee: false }); ctx.h = held(); ctx.h.position.set(-0.7, 0, 0); ctx.h.rotation.y = 0.6; scene.add(ctx.h); ctx.v = typ(); ctx.v.position.set(0.7, 0, 0); ctx.v.rotation.y = -0.6; scene.add(ctx.v); flyBills(ctx, scene, 8);
      tag(ctx, scene, 'tg', 'PAUSCHALE TROTZDEM', 'red', 0.6, [0, 2.9, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.h); W.face(ctx.h, 'sad'); pose2.give(ctx.h, 1); pose.reset(ctx.v); W.face(ctx.v, 'happy'); updateBills(ctx, t, [-0.5, 1.4, 0.3], [0.7, 1.5, 0.2], 0.9, 1.1); W.popIn(ctx.tg, p * 3 - 0.4);
      camMove(cam, [0, 1.6, 4.8], [0, 1.7, 4.2], [0, 1.4, 0], [0, 1.5, 0], p); },
  },
  // 8 Extras: Streuen, Einfahrt, Splitt
  extras: {
    setup(scene, ctx) { strasse(scene); const tr = traktor(); tr.position.set(1.2, 0, -1.2); tr.rotation.y = -0.5; scene.add(tr); ctx.v = typ(); ctx.v.position.set(-0.8, 0, 0); scene.add(ctx.v); W.snowfall(scene, 250, 14);
      tag(ctx, scene, 'a', 'STREUEN + €', 'yellow', 0.5, [-0.6, 2.9, 0]); tag(ctx, scene, 'b', 'EINFAHRT + €', 'yellow', 0.5, [0.6, 2.45, 0]); tag(ctx, scene, 'c', 'SPLITT WEGFEGEN + €', 'yellow', 0.45, [0, 2.0, 0.3]); tag(ctx, scene, 'd', 'EXTRA-LISTE', 'red', 0.7, [0, 3.5, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.v); W.face(ctx.v, 'smug'); pose2.give(ctx.v, 1); W.popIn(ctx.a, p * 5 - 0.3); W.popIn(ctx.b, p * 5 - 1.3); W.popIn(ctx.c, p * 5 - 2.3); W.popIn(ctx.d, p * 5 - 3.4); camMove(cam, [0.2, 2.0, 6], [0.1, 2.1, 5.4], [0, 1.9, -0.3], [0, 2.0, -0.3], p); },
  },
  // 9 Sommer: gleiche Straße, er mäht Rasen
  sommer: {
    setup(scene, ctx) { strasse(scene, { schnee: false }); scene.add(W.grassTufts(200, 10, 0.25)); ctx.v = typ(); scene.add(ctx.v); ctx.m = W.mower(); ctx.m.scale.setScalar(0.5); scene.add(ctx.m); flyBills(ctx, scene, 6);
      tag(ctx, scene, 'a', 'SOMMER: RASEN MÄHEN', 'white', 0.5, [0, 3.0, -0.5]); tag(ctx, scene, 'b', 'GLEICHE KUNDEN = DOPPELT', 'green', 0.55, [0, 2.5, -0.5]); },
    update(t, d, cam, ctx) { const p = t / d; const x = lerp(-2, 2, p); ctx.v.position.set(x - 0.8, 0, -0.4); ctx.v.rotation.y = Math.PI / 2; pose.reset(ctx.v); pose.walk(ctx.v, t, 0.8); pose.push(ctx.v); W.face(ctx.v, 'happy'); ctx.m.position.set(x, 0, -0.4); ctx.m.rotation.y = Math.PI / 2;
      updateBills(ctx, t, [-3, 4, -6], [x, 1.4, -0.4], 1.2, 1.2); ctx.a.position.x = ctx.b.position.x = lerp(-1, 1, ease(p)); W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.4); camMove(cam, [-1, 1.9, 5.6], [1, 1.9, 5.6], [-1, 1.6, -0.4], [1, 1.6, -0.4], p); },
  },
  // 10 Pro-Tipp: Steuer, Rechnung + Überweisung
  steuer: {
    setup(scene, ctx) { D.detailRoom(scene, { w: 8, d: 7, wall: 0xe6ebe4, rug: 0x3b5b8c, view: 'city' }); const tb = W.table(1.8); scene.add(tb); ctx.r = W.paper(0.6, 0.8); ctx.r.rotation.x = -Math.PI / 2; ctx.r.position.set(-0.3, 0.9, 0); scene.add(ctx.r); ctx.ph = W.phone(); ctx.ph.scale.setScalar(0.25); ctx.ph.rotation.x = -Math.PI / 2; ctx.ph.position.set(0.45, 0.9, 0); scene.add(ctx.ph);
      tag(ctx, scene, 'a', 'STEUER-HACK', 'yellow', 0.55, [0, 2.5, 0]); tag(ctx, scene, 'b', '20 % ARBEITSKOSTEN ABSETZEN', 'green', 0.45, [0, 2.1, 0]); tag(ctx, scene, 'c', 'NUR MIT RECHNUNG + ÜBERWEISUNG', 'white', 0.4, [0, 1.75, 0]); },
    update(t, d, cam, ctx) { const p = t / d; W.popIn(ctx.a, p * 4); W.popIn(ctx.b, p * 4 - 0.9); W.popIn(ctx.c, p * 4 - 2.0); camMove(cam, [0.3, 2.4, 3.0], [0.1, 2.2, 2.5], [0, 1.3, 0], [0, 1.4, 0], p); },
  },
  // 11 Plotwist: Schneekanone
  kanone: {
    setup(scene, ctx) { strasse(scene, { schnee: false }); ctx.k = new THREE.Group(); const fuss = W.box(0.8, 0.5, 0.8, 0x455a64); fuss.position.y = 0.25; ctx.k.add(fuss); const rohr = W.cyl(0.35, 0.45, 1.4, 0xeceff1, 14); rohr.rotation.z = -1.0; rohr.position.set(0.4, 1.0, 0); ctx.k.add(rohr); ctx.k.position.set(-0.8, 0, 0); scene.add(ctx.k);
      ctx.v = typ(); ctx.v.position.set(-1.6, 0, 0.6); ctx.v.rotation.y = 0.6; scene.add(ctx.v); flocken(scene, ctx, [0.1, 1.5, 0], 140); const pl = new THREE.PointLight(0xffffff, 8, 8); pl.position.set(0, 3, 2); scene.add(pl); tag(ctx, scene, 'tg', 'SCHNEEKANONE', 'yellow', 0.7, [0, 3.2, 0]); },
    update(t, d, cam, ctx) { const p = t / d; updFlocken(ctx, t); pose.reset(ctx.v); W.face(ctx.v, 'smug'); pose.armsUp(ctx.v, 0.5, t); W.popIn(ctx.tg, p * 3 - 0.3); camMove(cam, [0.4, 1.8, 6], [0.2, 1.9, 5.2], [0, 1.6, 0], [0, 1.7, 0], p); },
  },
  // 12 Pointe: nur dein Gehweg wird zugeschneit – Räumen kostet pro Einsatz
  gehweg: {
    setup(scene, ctx) { strasse(scene, { schnee: false }); ctx.hf = []; for (let i = 0; i < 6; i++) ctx.hf.push(schneehaufen(scene, -1.2 + (i % 3) * 1.2, -2.6 + Math.floor(i / 3) * 0.6, 1.1));
      const m = W.moon(1.0); m.position.set(4, 7, -10); scene.add(m); ctx.h = held(); ctx.h.position.set(-0.4, 0, 0.6); scene.add(ctx.h); ctx.v = typ(); ctx.v.position.set(1.0, 0, 0.4); ctx.v.rotation.y = -0.6; scene.add(ctx.v);
      tag(ctx, scene, 'a', 'NUR DEIN GEHWEG', 'white', 0.55, [0, 3.0, 0]); tag(ctx, scene, 'b', 'RÄUMEN = PRO EINSATZ', 'red', 0.6, [0, 2.5, 0]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.hf.forEach((h, i) => h.scale.setScalar(Math.max(0.01, ease(clamp01(p * 2.5 - i * 0.15))))); pose.reset(ctx.h); W.face(ctx.h, p > 0.45 ? 'shock' : 'sad'); pose.shrug(ctx.h, clamp01(p * 2 - 0.8)); pose.reset(ctx.v); W.face(ctx.v, 'smug'); pose2.give(ctx.v, 1);
      W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 4 - 1.7); camMove(cam, [0.3, 2.0, 5.6], [0.2, 1.9, 4.8], [0, 1.3, -0.6], [0, 1.4, -0.6], p); },
  },
};
export const sky = { hook: 'day', geld: 'day', name: 'sunset', frueh: 'night', glatteis: 'night', schaufel: 'day', einsatz: 'day', pauschale: 'day', haeuser: 'day', winter: 'day', kosten: 'day', chef: 'day', keinschnee: 'day', zahlt: 'day', extras: 'day', sommer: 'day', steuer: 'indoor', kanone: 'night', gehweg: 'night' };
