// 015 Fotobox-Vermietung – Running Gag Onkel Jürgen. Plotwist: Jürgen wird viral, verlangt die Hälfte, der Typ arbeitet für ihn.
import * as THREE from 'three';
import * as W from '../world.js';
const { pose, pose2, camMove, clamp01, ease, lerp } = W;

function tagAt(ctx, scene, key, text, color, h, pos) { const t = W.tag(text, color, h); t.position.set(...pos); scene.add(t); ctx[key] = t; return t; }
function juergen(scene, ctx, pos = [0, 0, 0], ry = 0) { const j = W.person({ shirt: 0x7b4fa0, pants: 0x2a2f38, hat: 'hair', hair: 0x6d6d6d }); const h = W.cowboyHat(); h.position.y = 0.38; j.userData.head.add(h);
  const b = W.beer(); b.position.set(0, -0.72, 0.1); j.userData.armL.add(b); j.position.set(...pos); j.rotation.y = ry; scene.add(j); W.face(j, 'smug'); ctx.j = j; return j; }
function typ(scene, ctx, pos = [0, 0, 0], ry = 0) { const t = W.person({ shirt: 0xff8a1f, hat: 'cap', cap: 0x1d1f24 }); t.position.set(...pos); t.rotation.y = ry; scene.add(t); ctx.t = t; return t; }
function saal(scene, ctx, gaeste = 6) { ctx.hall = W.weddingHall(scene); ctx.gaeste = [];
  const cols = [0x2b4c7e, 0x7a1f2b, 0x2e7d32, 0x444444, 0x9c27b0, 0x795548];
  for (let i = 0; i < gaeste; i++) { const g = W.person({ shirt: cols[i % 6], hat: 'hair', hair: [0x3a2a1e, 0xd8b26a, 0x111111][i % 3] }); g.position.set(-5 + (i % 3) * 5 + (i > 2 ? 1 : 0), 0, -1 - Math.floor(i / 3) * 2.5); g.rotation.y = (i % 2 ? 0.6 : -0.6); scene.add(g); ctx.gaeste.push(g); }
  scene.userData.tickers.push((t) => ctx.gaeste.forEach((g, i) => { pose.reset(g); g.userData.hip.position.y = 0.95 + Math.abs(Math.sin(t * 5 + i)) * 0.06; g.userData.armL.rotation.x = -0.6 + Math.sin(t * 5 + i) * 0.5; g.userData.armR.rotation.x = -0.6 - Math.sin(t * 5 + i) * 0.5; })); }
function blitz(ctx, t, rate = 2.2) { const on = (t * rate) % 1 < 0.12; ctx.fb.userData.flash.material.color.setHex(on ? 0xffffff : 0x666666); if (ctx.flashLight) ctx.flashLight.intensity = on ? 25 : 0; }
function boxMitLicht(scene, ctx, pos) { ctx.fb = W.fotobox(); ctx.fb.position.set(...pos); scene.add(ctx.fb); ctx.flashLight = new THREE.PointLight(0xffffff, 0, 8); ctx.flashLight.position.set(pos[0], 1.9, pos[2] + 0.8); scene.add(ctx.flashLight); }

export const shots = {
  // 1a Hook: Jürgen mit Cowboyhut vor der Box, Blitz, Fotos fliegen raus, Zähler läuft
  hook: {
    setup(scene, ctx) { saal(scene, ctx, 4); boxMitLicht(scene, ctx, [0, 0, 0]); juergen(scene, ctx, [0, 0, 1.6], Math.PI); ctx.scene = scene;
      ctx.prints = []; for (let i = 0; i < 14; i++) { const p = W.photoPrint('☎ DER FOTOBOX-TYP', i); scene.add(p); ctx.prints.push(p); } },
    update(t, d, cam, ctx) { const p = t / d; blitz(ctx, t, 3); pose.reset(ctx.j); ctx.j.userData.armR.rotation.x = -1.4 + Math.abs(Math.sin(t * 9)) * 0.3;
      ctx.prints.forEach((pr, i) => { const k = (t * 0.9 + i / 14) % 1; pr.position.set(Math.sin(i * 2.1) * 1.6 * k, 1.3 + Math.sin(k * Math.PI) * 1.4, 0.3 + k * 1.5); pr.rotation.set(t * 2 + i, i, t); });
      const n = Math.min(80, Math.round(ease(clamp01(p)) * 80)); if (ctx.ln !== n) { if (ctx.cnt) { ctx.scene.remove(ctx.cnt); ctx.cnt.material.map.dispose(); } ctx.cnt = W.tag(`${n} FOTOS`, 'yellow', 0.8); ctx.cnt.position.set(0, 2.9, 1.2); ctx.scene.add(ctx.cnt); ctx.ln = n; }
      camMove(cam, [1.6, 1.6, 5.2], [0.6, 1.8, 4.2], [0, 1.6, 1], [0, 1.8, 1], p); },
  },
  // 1b Nahaufnahme Abzug: unten steht seine Nummer = Werbung
  werbung: {
    setup(scene, ctx) { saal(scene, ctx, 2); ctx.pr = W.photoPrint('☎ DER FOTOBOX-TYP', 1); ctx.pr.scale.setScalar(2.4); ctx.pr.position.set(0, 1.6, 2); scene.add(ctx.pr);
      ctx.ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 32), new THREE.MeshBasicMaterial({ color: 0xe53935, side: THREE.DoubleSide })); ctx.ring.scale.set(1.4, 0.35, 1); ctx.ring.position.set(0, 1.12, 2.02); scene.add(ctx.ring);
      tagAt(ctx, scene, 'tg', '= WERBUNG', 'red', 0.8, [0, 2.45, 2]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.pr.rotation.z = Math.sin(t * 1.5) * 0.05; ctx.ring.visible = p > 0.3; W.popIn(ctx.tg, p * 3 - 0.9); camMove(cam, [0.3, 1.6, 4.2], [0, 1.45, 3.4], [0, 1.6, 2], [0, 1.4, 2], p); },
  },
  // 2 Der Typ stellt die Box in die Ecke, Preisschild
  ecke: {
    setup(scene, ctx) { saal(scene, ctx, 6); boxMitLicht(scene, ctx, [-5.5, 0, -5]); typ(scene, ctx, [-4.5, 0, -4.2], -0.6); tagAt(ctx, scene, 'tg', 'BIS 390 € / ABEND', 'green', 0.75, [-5.2, 2.8, -4.6]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.t); W.face(ctx.t, 'smug'); pose2.give(ctx.t, ease(clamp01(p * 2))); blitz(ctx, t, 0.6); W.popIn(ctx.tg, p * 3 - 0.6);
      camMove(cam, [2, 3.2, 5], [-1, 2.6, 2.5], [-5, 1.5, -5], [-5.2, 1.6, -4.8], p); },
  },
  // 3 Tür auf, Jürgen kommt rein (Spot), „das echte Geld“
  auftritt: {
    setup(scene, ctx) { saal(scene, ctx, 4); juergen(scene, ctx, [0, 0, 5], Math.PI); ctx.spot = new THREE.SpotLight(0xfff1c4, 80, 14, 0.35, 0.6); ctx.spot.position.set(0, 6, 6); ctx.spot.target = ctx.j; scene.add(ctx.spot);
      tagAt(ctx, scene, 'tg', 'DAS ECHTE GELD', 'yellow', 0.8, [0, 2.7, 3]); },
    update(t, d, cam, ctx) { const p = t / d; ctx.j.position.z = lerp(5, 2.5, ease(clamp01(p * 1.2))); pose.reset(ctx.j); pose.walk(ctx.j, t, 0.8); W.face(ctx.j, 'smug'); ctx.j.rotation.y = 0;
      W.popIn(ctx.tg, p * 3 - 0.8); camMove(cam, [0, 1.3, 0.2], [0, 1.6, 0.6], [0, 1.6, 4], [0, 1.8, 2.5], p); ctx.tg.position.z = ctx.j.position.z; },
  },
  // 4 Nah: zwei Bier, Cowboyhut, Finger klebt am Knopf
  knopf: {
    setup(scene, ctx) { saal(scene, ctx, 0); boxMitLicht(scene, ctx, [0, 0, 0]); juergen(scene, ctx, [0.6, 0, 0.9], -2.6); const b2 = W.beer(); b2.position.set(0.25, 0, 0.6); scene.add(b2);
      tagAt(ctx, scene, 'a', '2 BIER', 'white', 0.5, [0.6, 2.95, 0.9]); tagAt(ctx, scene, 'b', 'FINGER KLEBT AM KNOPF', 'red', 0.5, [0.5, 2.6, 0.9]); ctx.flashLight = null; },
    update(t, d, cam, ctx) { const p = t / d; blitz(ctx, t, 4); pose.reset(ctx.j); ctx.j.userData.armR.rotation.set(-1.2 + Math.abs(Math.sin(t * 12)) * 0.15, 0, -0.4); W.face(ctx.j, (t * 2) % 2 < 1 ? 'smug' : 'happy');
      ctx.fb.userData.btn.position.y = 1.15 - Math.abs(Math.sin(t * 12)) * 0.02; W.popIn(ctx.a, p * 3 - 0.3); W.popIn(ctx.b, p * 3 - 1.1);
      camMove(cam, [3.2, 2.0, 4.0], [2.8, 1.9, 3.5], [0.4, 1.6, 0.6], [0.4, 1.5, 0.6], p); },
  },
  // 5 Braut stellt Jürgen zur Rede (Mini-Dialog)
  braut: {
    setup(scene, ctx) { saal(scene, ctx, 2); ctx.br = W.bride(); ctx.br.position.set(-0.8, 0, 2); ctx.br.rotation.y = 1.2; scene.add(ctx.br); juergen(scene, ctx, [0.8, 0, 2], -1.2);
      ctx.stapel = new THREE.Group(); for (let i = 0; i < 12; i++) { const pr = W.photoPrint('', i); pr.position.set(0, i * 0.012, 0); pr.rotation.x = -Math.PI / 2; ctx.stapel.add(pr); } ctx.stapel.position.set(-0.35, 1.1, 2.3); scene.add(ctx.stapel);
      tagAt(ctx, scene, 'q', 'WER WAR DAS?!', 'red', 0.55, [-0.3, 2.85, 2]); tagAt(ctx, scene, 'a', '„DIE BOX HAT NICHT NEIN GESAGT.“', 'white', 0.38, [0, 2.4, 2]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.br); W.face(ctx.br, 'angry'); pose2.give(ctx.br, 1); pose.reset(ctx.j); W.face(ctx.j, p > 0.5 ? 'smug' : 'shock'); if (p > 0.5) pose.shrug(ctx.j, 1);
      W.popIn(ctx.q, p * 3 - 0.2); W.popIn(ctx.a, (p - 0.5) * 6); camMove(cam, [0.2, 1.7, 6.4], [0, 1.7, 5.6], [0, 1.7, 2], [0, 1.7, 2], p); },
  },
  // 6 Drucker spuckt Foto aus – unten die Nummer
  druck: {
    setup(scene, ctx) { saal(scene, ctx, 0); boxMitLicht(scene, ctx, [0, 0, 0]); ctx.pr = W.photoPrint('☎ DER FOTOBOX-TYP', 2); scene.add(ctx.pr); tagAt(ctx, scene, 'tg', 'SEINE NUMMER', 'yellow', 0.6, [0, 1.75, 0.5]); ctx.flashLight = null; },
    update(t, d, cam, ctx) { const p = t / d; blitz(ctx, t, 1); const k = ease(clamp01(p * 1.6)); ctx.pr.position.set(0, 1.22 - k * 0.25, 0.25 + k * 0.05); ctx.pr.rotation.x = -0.3 + k * 0.3;
      W.popIn(ctx.tg, (p - 0.55) * 5); camMove(cam, [0.4, 1.4, 1.7], [0.1, 1.25, 1.3], [0, 1.25, 0.2], [0, 1.05, 0.3], p); },
  },
  // 7 Jürgen verteilt Fotos an alle Gäste
  verteilen: {
    setup(scene, ctx) { saal(scene, ctx, 6); juergen(scene, ctx, [0, 0, 1.5], 0); ctx.flieg = []; for (let i = 0; i < 10; i++) { const pr = W.photoPrint('☎ DER FOTOBOX-TYP', i); scene.add(pr); ctx.flieg.push(pr); }
      tagAt(ctx, scene, 'a', '80 VISITENKARTEN', 'yellow', 0.7, [0, 3.2, 0]); tagAt(ctx, scene, 'b', 'KOSTENLOS', 'green', 0.6, [0, 2.65, 0]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.j); W.face(ctx.j, 'happy'); ctx.j.rotation.y = Math.sin(t * 2) * 1.2; ctx.j.userData.armR.rotation.x = -1.3;
      ctx.flieg.forEach((pr, i) => { const g = ctx.gaeste[i % ctx.gaeste.length]; const k = (t * 0.6 + i / 10) % 1; pr.position.set(lerp(0, g.position.x, k), 1.5 + Math.sin(k * Math.PI) * 1.2, lerp(1.5, g.position.z, k)); pr.rotation.set(t * 3 + i, i, 0); });
      W.popIn(ctx.a, p * 3 - 0.2); W.popIn(ctx.b, p * 3 - 1.1); camMove(cam, [3, 4.5, 9], [0, 5, 8], [0, 1, -1], [0, 1.2, -1], p); },
  },
  // 8 Foto am Kühlschrank, nächste Braut ruft an
  anruf: {
    setup(scene, ctx) { scene.add(W.room(8, 7, 3.0, 0xe8f0e8, 0x9c7b5a)); ctx.fr = W.fridge(); ctx.fr.position.set(-1.2, 0, -2.6); scene.add(ctx.fr); const pr = W.photoPrint('☎ DER FOTOBOX-TYP', 3); pr.position.set(-1.2, 1.45, -2.24); scene.add(pr);
      ctx.br = W.bride(); ctx.br.position.set(0.6, 0, -1.4); ctx.br.rotation.y = -0.4; scene.add(ctx.br); ctx.ph = W.phone(); ctx.ph.scale.setScalar(0.18); ctx.br.userData.armR.add(ctx.ph); ctx.ph.position.set(0, -0.72, 0.08);
      tagAt(ctx, scene, 'tg', 'KAUM WERBUNG NÖTIG', 'green', 0.6, [0, 2.6, -1.6]); tagAt(ctx, scene, 'r', '📞 RING RING', 'white', 0.45, [0.3, 2.15, -1.2]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.br); W.face(ctx.br, 'happy'); pose2.phoneUp(ctx.br, 1); W.popIn(ctx.r, Math.sin(t * 8) > 0 ? 1 : 0.9); W.popIn(ctx.tg, p * 3 - 0.8);
      camMove(cam, [1.2, 1.7, 3.6], [0.6, 1.7, 2.9], [-0.3, 1.5, -2], [-0.2, 1.5, -1.8], p); },
  },
  // 9 Rechnung: Box ab 3.000 €, 5 Wochenenden, abgehakt
  rechnung: {
    setup(scene, ctx) { saal(scene, ctx, 0); boxMitLicht(scene, ctx, [0, 0, 0]); tagAt(ctx, scene, 'pr', 'AB 3.000 €', 'red', 0.8, [0, 2.65, 0.4]);
      ctx.we = []; for (let i = 0; i < 5; i++) { const t = W.tag(`WE ${i + 1} ✓`, 'green', 0.45); t.position.set(-1.0 + i * 0.5, 0.75 + (i % 2) * 0.3, 0.8); scene.add(t); ctx.we.push(t); } tagAt(ctx, scene, 'ok', 'BEZAHLT', 'green', 0.7, [0, 2.15, 0.4]); ctx.flashLight = null; },
    update(t, d, cam, ctx) { const p = t / d; blitz(ctx, t, 0.5); W.popIn(ctx.pr, p * 4); ctx.we.forEach((w, i) => W.popIn(w, p * 8 - 2 - i)); W.popIn(ctx.ok, (p - 0.8) * 6);
      camMove(cam, [0, 1.6, 6.0], [0, 1.7, 5.4], [0, 1.5, 0.3], [0, 1.6, 0.3], p); },
  },
  // 10 Kosten: Papierrollen, Kanister, durchgestrichene Samstage
  kosten: {
    setup(scene, ctx) { scene.add(W.room(8, 7, 3.0, 0xece5da, 0x8a6a4a)); typ(scene, ctx, [0, 0, -0.5], 0); for (let i = 0; i < 3; i++) { const r = W.cyl(0.18, 0.18, 0.5, 0xffffff, 14); r.rotation.z = Math.PI / 2; r.position.set(-1.3, 0.2 + i * 0.36, 0.2); scene.add(r); }
      const k = W.box(0.35, 0.5, 0.2, 0xd32f2f); k.position.set(1.2, 0.25, 0.2); scene.add(k);
      tagAt(ctx, scene, 'a', '− PAPIER', 'red', 0.5, [-0.8, 1.6, 0.2]); tagAt(ctx, scene, 'b', '− SPRIT', 'red', 0.5, [0.8, 1.1, 0.2]); tagAt(ctx, scene, 'c', '− JEDER SAMSTAG', 'red', 0.6, [0, 2.75, -0.5]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.t); W.face(ctx.t, 'sad'); pose2.carry(ctx.t, 0.7); W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 4 - 1.2); W.popIn(ctx.c, p * 4 - 2.1);
      camMove(cam, [0.3, 1.6, 5.6], [0.1, 1.7, 5.0], [0, 1.4, -0.2], [0, 1.5, -0.2], p); },
  },
  // 11 Viral: riesiges Handy mit Zähler, Schlange von Bräuten „nur mit Jürgen“
  viral: {
    setup(scene, ctx) { scene.add(W.ground(200, 0x9aa3ad)); ctx.scene = scene; ctx.ph = W.phone(); ctx.ph.scale.setScalar(2.2); ctx.ph.position.set(0, 2.2, -2); scene.add(ctx.ph);
      const pr = W.photoPrint('', 0); pr.scale.setScalar(3.4); pr.position.set(0, 2.25, -1.8); scene.add(pr);
      ctx.br = []; for (let i = 0; i < 6; i++) { const b = W.bride(); b.position.set(-2.5 + i, 0, 1.2 + (i % 2) * 0.4); b.rotation.y = Math.PI + (i % 2 ? 0.3 : -0.3); scene.add(b); ctx.br.push(b); }
      tagAt(ctx, scene, 's', 'NUR MIT JÜRGEN!', 'yellow', 0.65, [0, 0.6, 2.2]); W.birds(scene, 4, [0, 9, -10]); },
    update(t, d, cam, ctx) { const p = t / d; const n = (ease(clamp01(p)) * 2.4).toFixed(1).replace('.', ','); if (ctx.lv !== n) { if (ctx.v) { ctx.scene.remove(ctx.v); ctx.v.material.map.dispose(); } ctx.v = W.tag(`👁 ${n} MIO`, 'red', 0.75); ctx.v.position.set(0, 4.1, -1.7); ctx.scene.add(ctx.v); ctx.lv = n; }
      ctx.br.forEach((b, i) => { pose.reset(b); pose.holdUp(b, 1, t + i); W.face(b, 'happy'); b.position.y = Math.abs(Math.sin(t * 4 + i)) * 0.15; }); W.popIn(ctx.s, p * 3 - 1.0);
      camMove(cam, [0, 1.6, 8.5], [0, 2.2, 7], [0, 2, 0], [0, 2.4, -0.5], p); },
  },
  // 12 Chefsessel: Jürgen am Schreibtisch, der Typ schleppt die Box
  chef: {
    setup(scene, ctx) { scene.add(W.room(9, 7, 3.2, 0xe7e2f0, 0x5d4a3a)); const ds = W.desk(); ds.position.set(0, 0, -1.6); scene.add(ds); juergen(scene, ctx, [0, 0, -2.3], 0); ctx.j.userData.hip.position.y = 0.55;
      typ(scene, ctx, [-1.8, 0, 0.6], 0.6); ctx.fb = W.fotobox(); ctx.fb.scale.setScalar(0.6); ctx.fb.position.set(0, 0.95, 0.35); ctx.t.add(ctx.fb);
      tagAt(ctx, scene, 'h', '50 %', 'red', 0.8, [0, 2.6, -2.2]); tagAt(ctx, scene, 'c', 'CHEF: ONKEL JÜRGEN', 'yellow', 0.55, [0, 2.1, -2.2]); },
    update(t, d, cam, ctx) { const p = t / d; pose.reset(ctx.j); pose2.sit(ctx.j); ctx.j.userData.hip.position.y = 0.55; W.face(ctx.j, 'smug'); ctx.j.userData.armR.rotation.set(-1.0, 0, -0.3);
      pose.reset(ctx.t); W.face(ctx.t, 'sad'); pose2.carry(ctx.t, 1); ctx.t.position.x = lerp(-1.8, 1.6, clamp01(p * 1.2)); ctx.t.rotation.y = Math.PI / 2; pose.walk(ctx.t, t, 0.6);
      W.popIn(ctx.h, p * 3 - 0.3); W.popIn(ctx.c, p * 3 - 1.2); camMove(cam, [0.4, 1.7, 3.8], [0.2, 1.6, 3.2], [0, 1.3, -1.6], [0, 1.4, -1.6], p); },
  },
};
export const sky = { hook: 'indoor', werbung: 'indoor', ecke: 'indoor', auftritt: 'indoor', knopf: 'indoor', braut: 'indoor', druck: 'indoor', verteilen: 'indoor', anruf: 'indoor', rechnung: 'indoor', kosten: 'indoor', viral: 'day', chef: 'indoor' };
