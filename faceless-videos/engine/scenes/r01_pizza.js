// R01 Rätsel „Pizza und Cola“ (Denkfalle, Variante des Schläger-und-Ball-Problems). Pizzeria-Theke, Bon, Preisschilder.
// Layout für Rätsel-Kanal: Etiketten oben (10–30 % Bildhöhe), in der Denkpause Rätselbild unten (Mitte frei für Frage-Pill + Countdown-Ring).
import * as THREE from 'three';
import * as W from '../world.js';
import * as D from '../detail.js';
import { tag } from './_auto.js';
const { pose, pose2, camMove, clamp01, ease, lerp } = W;

export const sky = new Proxy({}, { get: () => 'indoor' });

const PZ = [-0.38, 1.18, 0.15], CO = [0.42, 1.18, 0.15];
export function pizza() { const g = new THREE.Group(); const brd = W.cyl(0.36, 0.36, 0.03, 0x8d6e4a, 20); brd.position.y = 0.015; g.add(brd);
  const dough = W.cyl(0.32, 0.33, 0.05, 0xe0a84f, 22); dough.position.y = 0.055; g.add(dough); const sauce = W.cyl(0.28, 0.28, 0.02, 0xc0392b, 22); sauce.position.y = 0.085; g.add(sauce);
  const ch = W.cyl(0.26, 0.26, 0.02, 0xf6d365, 22); ch.position.y = 0.095; g.add(ch);
  for (let i = 0; i < 8; i++) { const a = i * 2.4, r = 0.08 + (i % 3) * 0.06; const s = W.cyl(0.045, 0.045, 0.015, 0xa93226, 10); s.position.set(Math.cos(a) * r, 0.11, Math.sin(a) * r); g.add(s); }
  for (let i = 0; i < 5; i++) { const b = W.ball(0.025, 0x2e7d32, 0); b.scale.y = 0.4; b.position.set(Math.cos(i * 1.3 + 0.5) * 0.17, 0.115, Math.sin(i * 1.3 + 0.5) * 0.17); g.add(b); }
  return g; }
export function cola() { const g = new THREE.Group(); const glass = { transparent: true, opacity: 0.92 };
  const b = W.cyl(0.085, 0.09, 0.32, 0x2a120a, 14, glass); b.position.y = 0.16; g.add(b); const sh = W.cyl(0.085, 0.085, 0.06, 0x2a120a, 14, glass); sh.position.y = 0.33; sh.scale.set(0.75, 1, 0.75); g.add(sh);
  const nk = W.cyl(0.035, 0.06, 0.14, 0x2a120a, 12, glass); nk.position.y = 0.42; g.add(nk); const cap = W.cyl(0.04, 0.04, 0.03, 0xd32f2f, 10); cap.position.y = 0.505; g.add(cap);
  const lb = W.cyl(0.092, 0.092, 0.11, 0xd32f2f, 14); lb.position.y = 0.17; g.add(lb); const st = W.cyl(0.093, 0.093, 0.025, 0xffffff, 14); st.position.y = 0.17; g.add(st);
  g.scale.setScalar(1.25); return g; }
function pizzaiolo() { const p = W.person({ shirt: 0xf5f5f5, pants: 0x37474f, hat: 'hair', hair: 0x3e2723 }); const ap = W.box(0.5, 0.55, 0.02, 0xc62828); ap.position.set(0, -0.1, 0.19); p.userData.torso.add(ap);
  const hat = W.cyl(0.24, 0.26, 0.28, 0xffffff, 12); hat.position.y = 0.42; p.userData.head.add(hat); return p; }
function gast() { return W.person({ shirt: 0x1e88e5, pants: 0x37474f, hat: 'hair', hair: 0x6d4c41 }); }
function bon() { const g = new THREE.Group(); const paper = W.box(0.24, 1, 0.01, 0xdedbd2); paper.position.y = 0.5; g.add(paper);
  for (let i = 0; i < 7; i++) { const l = W.box(i === 5 ? 0.3 : 0.24, 0.012, 0.005, i === 5 ? 0x222222 : 0x9e9e9e); l.position.set(i === 5 ? 0 : -0.03, 0.9 - i * 0.11, 0.008); g.add(l); } return g; }
export function kasse() { const g = new THREE.Group(); g.add(Object.assign(W.box(0.6, 0.25, 0.5, 0x37474f))); g.children[0].position.y = 0.125;
  const sc = W.box(0.36, 0.22, 0.04, 0x80deea, { emissive: 0x4dd0e1, emissiveIntensity: 0.6 }); sc.position.set(0, 0.42, -0.1); sc.rotation.x = -0.3; g.add(sc);
  for (let i = 0; i < 9; i++) { const k = W.box(0.08, 0.03, 0.08, 0xeceff1); k.position.set(-0.12 + (i % 3) * 0.12, 0.27, 0.05 + Math.floor(i / 3) * 0.1 - 0.1); g.add(k); } return g; }

// Pizzeria: Ziegelwand, Holzofen mit Glut, Tafel, Hängelampen, Theke
export function pizzeria(scene, ctx, { food = true, chef = true } = {}) {
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), D.mat(0x8d6e63, D.TX.wood([8, 8]))); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; scene.add(fl);
  const wall = D.tbox(14, 4.2, 0.3, 0xffffff, D.TX.brick([5, 2])); wall.position.set(0, 2.1, -2.8); scene.add(wall);
  for (const x of [-7, 7]) { const s = D.tbox(0.3, 4.2, 10, 0xf3e5d0, D.TX.plaster([3, 2])); s.position.set(x, 2.1, 1.5); scene.add(s); }
  // Ofen
  const oven = new THREE.Mesh(new THREE.SphereGeometry(1.1, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), D.mat(0xffffff, D.TX.brick([2, 1]))); oven.position.set(-2.3, 1.0, -2.0); oven.castShadow = true; scene.add(oven);
  const base = D.tbox(2.4, 1.0, 1.6, 0x9e9e9e, D.TX.plaster()); base.position.set(-2.3, 0.5, -2.0); scene.add(base);
  const mouth = W.box(0.8, 0.45, 0.05, 0xff6d00, { emissive: 0xff6d00, emissiveIntensity: 1.6 }); mouth.position.set(-2.3, 1.25, -0.95); scene.add(mouth);
  const gl = D.halo(0xff8a3d, 2.2, 0.7); gl.position.set(-2.3, 1.3, -0.8); scene.add(gl); const ol = new THREE.PointLight(0xff8a3d, 4, 5); ol.position.set(-2.3, 1.4, -0.6); scene.add(ol);
  // Tafel mit „Menü“-Zeilen
  const bd = W.box(2.2, 1.3, 0.06, 0x263238); bd.position.set(1.3, 2.9, -2.6); scene.add(bd); const fr = W.box(2.35, 1.45, 0.04, 0x6d4c41); fr.position.set(1.3, 2.9, -2.64); scene.add(fr);
  for (let i = 0; i < 5; i++) { const l = W.box(1.2 - (i % 2) * 0.3, 0.05, 0.01, 0xf5f5f5); l.position.set(1.05, 3.3 - i * 0.2, -2.56); scene.add(l); const pr = W.box(0.25, 0.05, 0.01, 0xffd54f); pr.position.set(2.05, 3.3 - i * 0.2, -2.56); scene.add(pr); }
  // Regal mit Flaschen/Dosen
  const sh = W.box(1.8, 0.05, 0.35, 0x6d4c41); sh.position.set(1.3, 1.75, -2.5); scene.add(sh);
  for (let i = 0; i < 8; i++) { const c = W.cyl(0.06, 0.06, 0.25, [0xd32f2f, 0x2e7d32, 0xffb300, 0x1565c0][i % 4], 8); c.position.set(0.55 + i * 0.21, 1.9, -2.5); scene.add(c); }
  // Theke
  const ct = D.tbox(3.6, 1.1, 0.9, 0xffffff, D.TX.wood([3, 1])); ct.position.set(0, 0.55, 0); scene.add(ct);
  const top = D.tbox(3.8, 0.08, 1.05, 0xe8e2d6, null, { rough: 0.3 }); top.position.set(0, 1.14, 0); scene.add(top);
  // Hängelampen
  for (const x of [-1.0, 1.0]) { const c = W.cyl(0.01, 0.01, 1.0, 0x222222, 4); c.position.set(x, 3.7, 0); scene.add(c); const sd = W.cyl(0.12, 0.3, 0.25, 0x2e7d32, 12); sd.position.set(x, 3.1, 0); scene.add(sd);
    const h = D.halo(0xffd27a, 0.8, 0.8); h.position.set(x, 2.95, 0); scene.add(h); }
  const pl = new THREE.PointLight(0xffe0b0, 9, 9, 1.4); pl.position.set(0, 2.7, 1.4); scene.add(pl);
  const pl2 = new THREE.PointLight(0xffe0b0, 1.2, 7, 1.4); pl2.position.set(0, 2.2, 3.2); scene.add(pl2);
  if (food) { ctx.pz = pizza(); ctx.pz.position.set(...PZ); scene.add(ctx.pz); ctx.co = cola(); ctx.co.position.set(...CO); scene.add(ctx.co); }
  ctx.k = kasse(); ctx.k.position.set(1.3, 1.18, 0.05); scene.add(ctx.k); ctx.u = W.clock(); ctx.u.scale.setScalar(0.35); ctx.u.position.set(-0.9, 3.0, -2.6); scene.add(ctx.u);
  if (chef) { ctx.ch = pizzaiolo(); ctx.ch.position.set(-0.95, 0, -1.2); ctx.ch.rotation.y = 0.3; scene.add(ctx.ch); }
}
function chefIdle(ctx, t, expr = 'smug') { if (!ctx.ch) return; pose.reset(ctx.ch); W.face(ctx.ch, expr); pose.idle(ctx.ch, t); }

// Bonus-Level: 5 Bäcker hinter der Theke, 5 Pizzen davor
const BX = [-1.1, -0.55, 0, 0.55, 1.1];
function baeckerei(scene, ctx) { pizzeria(scene, ctx, { food: false, chef: false });
  ctx.bk = BX.map((x, i) => { const b = pizzaiolo(); b.position.set(x * 1.15, 0, -1.7); scene.add(b); return b; });
  ctx.ps = BX.map((x) => { const z = pizza(); z.scale.setScalar(0.62); z.position.set(x, 1.18, 0.2); scene.add(z); return z; }); }
function baeckerIdle(ctx, t, expr = 'neutral') { ctx.bk.forEach((b, i) => { pose.reset(b); W.face(b, expr); pose.idle(b, t + i * 0.7); }); }
const BONUS_CAM = [[0, 2.2, 4.9], [0, 2.15, 4.5], [0, 1.7, 0], [0, 1.72, 0]];
const HOOK_CAM = [[0, 1.95, 3.9], [0, 1.85, 3.1], [0, 1.45, 0], [0, 1.5, 0]];

export const shots = {
  // 1a Totale Pizzeria – Pizza + Cola auf der Theke, „11 €“
  hook: {
    setup(scene, ctx) { tag(ctx, scene, 'lv', 'LEVEL 1/2', 'red', 0.45, [0, 2.78, 0]); pizzeria(scene, ctx); tag(ctx, scene, 'a', 'PIZZA + COLA', 'white', 0.55, [0, 2.5, 0]); tag(ctx, scene, 'b', '= 11 €', 'yellow', 0.8, [0, 2.17, 0]); },
    update(t, d, cam, ctx) { W.popIn(ctx.lv, t * 4); const p = t / d; chefIdle(ctx, t); W.popIn(ctx.a, p * 3 - 0.4); W.popIn(ctx.b, p * 3 - 0.9); camMove(cam, HOOK_CAM[0], [0, 1.9, 3.45], HOOK_CAM[2], [0, 1.55, 0], p); },
  },
  // 1b Bon kommt aus der Kasse: ZUSAMMEN 11,00 €
  bon: {
    setup(scene, ctx) { pizzeria(scene, ctx); ctx.bn = bon(); ctx.bn.position.set(1.3, 1.47, 0.08); scene.add(ctx.bn);
      tag(ctx, scene, 'a', 'ZUSAMMEN', 'white', 0.5, [1.25, 2.45, 0]); tag(ctx, scene, 'b', '11,00 €', 'yellow', 0.85, [1.25, 2.2, 0]); },
    update(t, d, cam, ctx) { const p = t / d; chefIdle(ctx, t, 'happy'); const k = ease(clamp01(p * 1.6)); ctx.bn.scale.y = 0.05 + k * 0.33; W.popIn(ctx.a, p * 3 - 0.8); W.popIn(ctx.b, p * 3 - 1.2);
      camMove(cam, [1.75, 1.85, 2.1], [1.6, 1.8, 1.75], [1.25, 1.65, 0], [1.25, 1.7, 0], p); },
  },
  // 2 Pizza = Cola + 10 € · Cola = ?
  mehr: {
    setup(scene, ctx) { pizzeria(scene, ctx); tag(ctx, scene, 'a', 'COLA + 10 €', 'yellow', 0.7, [PZ[0], 1.85, PZ[2]]); tag(ctx, scene, 'b', '? €', 'white', 0.8, [CO[0], 2.05, CO[2]]); tag(ctx, scene, 't', 'PIZZA KOSTET 10 € MEHR', 'white', 0.5, [0, 2.55, 0]); },
    update(t, d, cam, ctx) { const p = t / d; chefIdle(ctx, t); ctx.pz.position.y = PZ[1] + ease(clamp01(p * 2)) * 0.12; ctx.pz.rotation.y = t * 0.4; W.popIn(ctx.t, p * 4 - 0.2); W.popIn(ctx.a, p * 4 - 0.8); W.popIn(ctx.b, p * 3 - 1.6);
      ctx.b.position.y = 2.05 + Math.sin(t * 5) * 0.02; camMove(cam, [0, 1.85, 3.1], [0, 1.8, 2.6], [0, 1.65, 0], [0, 1.7, 0], p); },
  },
  // 3 Gast grübelt, Uhr läuft: 5 Sekunden – Antwort in die Kommentare
  zeit: {
    setup(scene, ctx) { pizzeria(scene, ctx); ctx.g = gast(); ctx.g.position.set(0, 0, 1.2); scene.add(ctx.g);
      tag(ctx, scene, 'a', '5 SEKUNDEN', 'red', 0.8, [0, 3.25, 1.2]); tag(ctx, scene, 'b', 'ANTWORT IN DIE KOMMENTARE', 'white', 0.45, [0, 2.9, 1.2]); },
    update(t, d, cam, ctx) { const p = t / d; chefIdle(ctx, t); pose.reset(ctx.g); W.face(ctx.g, 'neutral'); const u = ctx.g.userData; pose.handsOnHead(ctx.g, 1 + Math.sin(t * 2) * 0.03); u.head.rotation.z = 0.15 + Math.sin(t * 2) * 0.05; u.head.rotation.x = -0.12;
      ctx.u.userData.mh.rotation.z = -t * 3; W.popIn(ctx.a, p * 4 - 0.3); W.popIn(ctx.b, p * 4 - 1.0); camMove(cam, [0.5, 2.1, 5.0], [0.3, 2.1, 4.4], [0, 2.0, 0.8], [0, 2.05, 0.8], p); },
  },
  // 4 Denkpause: Rätselbild unten, Regeln oben, Mitte frei für Frage + Countdown
  denk: {
    setup(scene, ctx) { pizzeria(scene, ctx, { chef: false }); tag(ctx, scene, 'a', 'ZUSAMMEN 11 €', 'white', 0.55, [0, 3.3, 0.15]); tag(ctx, scene, 'b', 'PIZZA = COLA + 10 €', 'yellow', 0.55, [0, 3.02, 0.15]);
      tag(ctx, scene, 'c', '?', 'white', 0.6, [CO[0], 1.95, CO[2]]); },
    update(t, d, cam, ctx) { const p = t / d; W.popIn(ctx.a, 1); W.popIn(ctx.b, 1); W.popIn(ctx.c, 1); ctx.pz.rotation.y = t * 0.15; ctx.c.position.y = 1.95 + Math.sin(t * 4) * 0.02;
      camMove(cam, [0.15, 2.5, 3.2], [-0.1, 2.45, 3.0], [0, 2.2, 0], [0, 2.2, 0], p); },
  },
  // 5 „Zeit um. Dein Kopf sagt: 1 Euro.“
  einEuro: {
    setup(scene, ctx) { pizzeria(scene, ctx); ctx.g = gast(); ctx.g.position.set(0.95, 0, 0.8); ctx.g.rotation.y = -0.5; scene.add(ctx.g); tag(ctx, scene, 'a', '1 €', 'yellow', 0.85, [CO[0], 1.95, CO[2]]); tag(ctx, scene, 't', 'BAUCHGEFÜHL', 'white', 0.5, [0.3, 2.65, 0.3]); },
    update(t, d, cam, ctx) { const p = t / d; chefIdle(ctx, t); pose.reset(ctx.g); W.face(ctx.g, 'smug'); pose.stop(ctx.g, ease(clamp01(p * 3))); ctx.g.userData.armR.rotation.y = 0.5; W.popIn(ctx.t, p * 4 - 0.2); W.popIn(ctx.a, p * 3 - 0.9);
      camMove(cam, [0.35, 2.0, 4.2], [0.3, 1.95, 3.7], [0.3, 1.65, 0.3], [0.3, 1.65, 0.3], p); },
  },
  // 6 Gegenprobe: Pizza 11 → zusammen 12 → FALSCH
  zwoelf: {
    setup(scene, ctx) { pizzeria(scene, ctx); ctx.g = gast(); ctx.g.position.set(0.95, 0, 0.8); ctx.g.rotation.y = -0.5; scene.add(ctx.g);
      ctx.g.visible = false; tag(ctx, scene, 'a', '1 €', 'white', 0.6, [CO[0], 1.95, CO[2]]); tag(ctx, scene, 'b', '11 €', 'white', 0.6, [PZ[0], 1.75, PZ[2]]); tag(ctx, scene, 'c', '= 12 €', 'red', 0.75, [0, 2.6, 0.2]); tag(ctx, scene, 'f', 'FALSCH', 'red', 0.85, [0, 2.95, 0.2]); },
    update(t, d, cam, ctx) { const p = t / d; chefIdle(ctx, t, p > 0.7 ? 'happy' : 'smug'); pose.reset(ctx.g); const sh = p > 0.72; W.face(ctx.g, sh ? 'shock' : 'neutral'); if (sh) pose.handsOnHead(ctx.g, ease(clamp01((p - 0.72) * 5)));
      W.popIn(ctx.a, 1); W.popIn(ctx.b, p * 4 - 0.4); W.popIn(ctx.c, p * 4 - 1.6); W.popIn(ctx.f, p * 5 - 3.6); camMove(cam, [0.2, 2.0, 4.0], [0.25, 1.95, 3.6], [0.2, 1.7, 0.2], [0.2, 1.75, 0.2], p); },
  },
  // 7a Richtig: Cola 0,50 €, Pizza 10,50 €
  richtig: {
    setup(scene, ctx) { pizzeria(scene, ctx); tag(ctx, scene, 'a', '0,50 €', 'green', 0.75, [CO[0], 1.95, CO[2]]); tag(ctx, scene, 'b', '10,50 €', 'green', 0.75, [PZ[0], 1.75, PZ[2]]); tag(ctx, scene, 't', 'RICHTIG', 'green', 0.8, [0, 2.6, 0.15]); },
    update(t, d, cam, ctx) { const p = t / d; chefIdle(ctx, t, 'happy'); pose.armsUp(ctx.ch, ease(clamp01(p * 2 - 0.4)) * 0.7, t); ctx.pz.rotation.y = t * 0.5; W.popIn(ctx.t, p * 4 - 0.1); W.popIn(ctx.a, p * 4 - 0.6); W.popIn(ctx.b, p * 4 - 1.3);
      camMove(cam, [-0.2, 1.9, 3.0], [0, 1.85, 2.6], [0, 1.6, 0.1], [0, 1.65, 0.1], p); },
  },
  // 7b Probe auf dem Bon
  probe: {
    setup(scene, ctx) { pizzeria(scene, ctx); ctx.bn = bon(); ctx.bn.position.set(1.3, 1.47, 0.08); ctx.bn.scale.y = 0.38; scene.add(ctx.bn);
      tag(ctx, scene, 'a', '10,50 € + 0,50 €', 'white', 0.5, [1.25, 2.45, 0]); tag(ctx, scene, 'b', '= 11,00 €', 'green', 0.85, [1.25, 2.2, 0]); },
    update(t, d, cam, ctx) { const p = t / d; chefIdle(ctx, t, 'happy'); W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 1.0); camMove(cam, [1.55, 1.8, 1.7], [1.7, 1.85, 2.0], [1.25, 1.7, 0], [1.25, 1.7, 0], p); },
  },
  // B1 Bonus-Frage: 5 Bäcker, 5 Pizzen, 5 Minuten → 100 Bäcker, 100 Pizzen = ?
  bonus: {
    setup(scene, ctx) { baeckerei(scene, ctx); tag(ctx, scene, 't', 'LEVEL 2/2', 'red', 0.6, [0, 3.45, 0]);
      tag(ctx, scene, 'a', '5 BÄCKER · 5 PIZZEN · 5 MIN', 'white', 0.5, [0, 3.12, 0]); tag(ctx, scene, 'b', '100 BÄCKER · 100 PIZZEN = ?', 'yellow', 0.5, [0, 2.84, 0]); },
    update(t, d, cam, ctx) { const p = t / d; baeckerIdle(ctx, t); ctx.ps.forEach((z, i) => { z.rotation.y = t * 0.3 + i; const k = clamp01(p * 6 - 0.3 - i * 0.25); z.visible = k > 0; z.scale.setScalar(0.62 * ease(k)); });
      W.popIn(ctx.t, p * 5 - 0.1); W.popIn(ctx.a, p * 4 - 0.6); W.popIn(ctx.b, p * 2.2 - 1.2); camMove(cam, ...BONUS_CAM, p); },
  },
  // B2 Denkpause Bonus: Regeln oben, Bäcker unten, Mitte frei
  bonusDenk: {
    setup(scene, ctx) { baeckerei(scene, ctx); tag(ctx, scene, 'a', '5 · 5 · 5 MIN', 'white', 0.55, [0, 3.55, 0]); tag(ctx, scene, 'b', '100 · 100 · ?', 'yellow', 0.55, [0, 3.27, 0]); },
    update(t, d, cam, ctx) { const p = t / d; baeckerIdle(ctx, t); ctx.ps.forEach((z, i) => { z.rotation.y = t * 0.2 + i; }); W.popIn(ctx.a, 1); W.popIn(ctx.b, 1);
      camMove(cam, [0.1, 2.75, 4.6], [-0.1, 2.7, 4.4], [0, 2.35, 0], [0, 2.35, 0], p); },
  },
  // B3 Bonus-Lösung: nicht 100 Minuten – jeder Bäcker 1 Pizza in 5 Minuten
  bonusLsg: {
    setup(scene, ctx) { baeckerei(scene, ctx); tag(ctx, scene, 'f', 'NICHT 100 MIN', 'red', 0.6, [0, 3.45, 0]);
      tag(ctx, scene, 'a', '1 BÄCKER = 1 PIZZA = 5 MIN', 'white', 0.5, [0, 3.12, 0]); tag(ctx, scene, 'b', '5 MINUTEN', 'green', 0.8, [0, 2.8, 0]); },
    update(t, d, cam, ctx) { const p = t / d; baeckerIdle(ctx, t, p > 0.75 ? 'happy' : 'neutral'); if (p > 0.75) ctx.bk.forEach((b, i) => pose.armsUp(b, ease(clamp01((p - 0.75) * 5)), t + i));
      ctx.ps.forEach((z, i) => { z.rotation.y = t * 0.4 + i; }); W.popIn(ctx.f, p * 5 - 0.2); W.popIn(ctx.a, p * 3 - 0.9); W.popIn(ctx.b, p * 3 - 2.1);
      camMove(cam, [0, 2.1, 4.3], [0, 2.15, 4.7], [0, 1.72, 0], [0, 1.72, 0], p); },
  },
  // 8a Aufruf: Gast + Pizzabäcker schauen in die Kamera
  cta: {
    setup(scene, ctx) { pizzeria(scene, ctx); ctx.g = gast(); ctx.g.position.set(0.7, 0, 1.1); ctx.g.rotation.y = -0.15; scene.add(ctx.g);
      tag(ctx, scene, 'a', 'WIE VIELE RICHTIG?', 'white', 0.5, [0.2, 3.15, 1.0]); tag(ctx, scene, 'b', '0, 1 ODER 2?', 'yellow', 0.75, [0.2, 2.8, 1.0]); },
    update(t, d, cam, ctx) { const p = t / d; chefIdle(ctx, t, 'happy'); pose.reset(ctx.g); W.face(ctx.g, 'happy'); pose.holdUp(ctx.g, 0.6, t); ctx.ch.userData.armR.rotation.z = -2.4 + Math.sin(t * 6) * 0.3;
      W.popIn(ctx.a, p * 4 - 0.2); W.popIn(ctx.b, p * 4 - 0.8); camMove(cam, [0.3, 2.0, 4.6], [0.25, 2.0, 4.1], [0.2, 1.8, 0.5], [0.2, 1.85, 0.5], p); },
  },
  // 8b Loop: Kamera fährt zurück auf das Anfangsbild (ohne Etiketten)
  loop: {
    setup(scene, ctx) { pizzeria(scene, ctx); },
    update(t, d, cam, ctx) { const p = t / d; chefIdle(ctx, t); camMove(cam, [0.3, 2.3, 4.8], HOOK_CAM[0], [0, 1.6, 0], HOOK_CAM[2], p); },
  },
};
