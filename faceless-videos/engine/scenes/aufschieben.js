// Motivation m006 „Aufschieben“ – Spielstand-Look, Bühne 'window' (Fensterlicht), Figur 'person' Büro-Typ (Regel Bühne/Figur abwechseln, 17.12.2026).
// Belege: Sirois & Pychyl 2013 (Aufschieben = kurzfristige Stimmungsreparatur) · Wohl, Pychyl & Bennett 2010 (119 Studierende, Selbstvergebung → weniger Aufschieben vor der 2. Prüfung).
import * as THREE from 'three';
import { c01, lerp, out3, ease, WHITE, GREY, DIM, YEL, RED, FY, txt, title, hud, basic, card, xMark, check, ring, bar, bubble, bean, reset, idle, walkPose, slump, cheer, P, A, stage, cam, bigNum, bigGo, title2, setLook, setFigure } from './spielstand.js';
import { miniPhone, table, stairs, arrow, labelCard, star, clockIcon, saveShot, commentShot, threeCards } from './spielicons.js';

export const fx = { exposure: 1.0, bloom: [0.28, 0.5, 0.85], noCut: true };
export const sky = new Proxy({}, { get: () => 'black' });

setLook('window');
const BUERO = { type: 'buero', scale: 1.12 }; // etwas größer als Standard, damit die Figur das Bild trägt
setFigure('person', BUERO);
const fig = (color = WHITE, type = 'buero') => { setFigure('person', { type, scale: 1.12 }); const p = bean(color); setFigure('person', BUERO); return p; };

const stdCam = (camera, t, d, ly = -0.45) => cam(camera, 0, 0.95, lerp(7.0, 6.6, ease(t / d)), 0, ly);
const std = (c, r = 0.55) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
function laptop() { // Deckel klappt über userData.open(k) auf
  const g = new THREE.Group(); const base = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.03, 0.36), std(0xcfcfd6)); base.castShadow = true; g.add(base);
  const lid = new THREE.Group(); lid.position.set(0, 0.015, -0.18); g.add(lid);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.34, 0.02), std(0xcfcfd6)); back.position.y = 0.17; back.castShadow = true; lid.add(back);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.28), basic(0xbfe3ff)); scr.position.set(0, 0.17, 0.011); lid.add(scr);
  g.userData.open = (k) => { lid.rotation.x = lerp(-Math.PI / 2 + 0.03, 0.25, k); scr.visible = k > 0.5; }; g.userData.open(0); return g;
}
function desk(s, x = 0.75) { const tb = table(1.2); tb.position.set(x, FY, -0.15); s.add(tb); const lp = laptop(); lp.position.set(x, FY + 0.78, -0.15); s.add(lp); return { tb, lp }; }
const shrink = (objs, t, t0) => { const k = ease(c01((t - t0) / 0.3)); if (t > t0) for (const o of objs) { o.scale.setScalar(Math.max(0.001, 1 - k)); o.visible = k < 1; } };

export const shots = {
  // 1 „Aufschieben ist kein Zeitproblem. Es ist ein Gefühlsproblem.“
  a_hook: {
    setup(s, c) { c.st = stage(s); c.d = desk(s); c.p = fig(); c.p.position.set(-0.55, FY, 0.1); c.p.userData.fig.rotation.y = 0.5; s.add(c.p);
      c.zc = labelCard('ZEIT', { th: 0.26, h: 0.62 }); c.zc.position.set(-0.45, 0.35, 0.5); s.add(c.zc); c.ck = clockIcon(WHITE); c.ck.scale.setScalar(1.1); c.ck.position.set(-0.45, 1.0, 0.5); s.add(c.ck);
      c.zx = xMark(0.7, RED, 0.07); c.zx.position.set(-0.45, 0.35, 0.56); s.add(c.zx);
      c.gc = labelCard('GEFÜHL', { th: 0.3, h: 0.7, color: YEL, frame: YEL }); c.gc.position.set(0.45, 0.35, 0.6); s.add(c.gc); },
    update(t, d, camera, c) { c.st.tick(t); const tZ = A(c, ['zeitproblem', 'zeit'], 0.9), tG = A(c, ['gefühlsproblem', 'gefuhlsproblem', 'gefühl'], d - 1.0);
      P(c.d.tb, t, 0.02); P(c.d.lp, t, 0.02); c.d.lp.userData.open(0); P(c.p, t, 0.0); reset(c.p); idle(c.p, t); c.p.userData.head.rotation.y = -0.4 + Math.sin(t * 1.3) * 0.1;
      P(c.ck, t, tZ - 0.15); P(c.zc, t, tZ); P(c.zx, t, tZ + 0.45, 7); if (t > tG) { c.ck.visible = c.zc.visible = c.zx.visible = t < tG + 0.3; c.zc.scale.setScalar(Math.max(0.001, 1 - (t - tG) * 3.3)); }
      P(c.gc, t, tG, 5); if (t > tG) { slump(c.p, out3((t - tG) * 3)); c.gc.position.x = lerp(0.45, 0.1, out3((t - tG) * 3)); }
      c.st.aim(0); cam(camera, lerp(-0.3, 0, ease(t / d)), 0.95, lerp(7.6, 6.6, ease(t / d)), 0, -0.45); },
  },
  // 2 „Forscher erklären es so: Du schiebst auf, um ein mieses Gefühl loszuwerden. Langeweile. Angst. Überforderung. Fünf Minuten am Handy, und es geht dir besser.“
  a_mood: {
    setup(s, c) { c.st = stage(s); c.p = fig(); c.p.position.set(-0.75, FY, 0.1); c.p.userData.fig.rotation.y = 0.3; s.add(c.p);
      c.b = bar(1.9, 0.26, 'STIMMUNG'); c.b.position.set(0.15, 0.85, 0.4); s.add(c.b);
      c.cards = ['LANGEWEILE', 'ANGST', 'ÜBERFORDERUNG'].map((w, i) => { const l = labelCard(w, { th: 0.15, h: 0.4, color: i === 1 ? RED : WHITE, frame: GREY }); l.position.set(0.55, 0.25 - i * 0.48, 0.45); s.add(l); return l; });
      c.ph = miniPhone(); c.ph.scale.setScalar(1.6); s.add(c.ph); c.h = hud(s, 'AM HANDY', (v) => v + ' MIN', { h: 0.34 }); c.h.position.set(0.6, -0.05, 0.45); },
    update(t, d, camera, c) { c.st.tick(t); const tM = A(c, ['mieses'], 1.4), tL = A(c, ['langeweile'], tM + 1.0), tAn = A(c, ['angst'], tL + 0.6), tU = A(c, ['überforderung', 'uberforderung'], tAn + 0.5), tF = A(c, ['fünf', 'funf'], tU + 0.9), tH = A(c, ['handy'], tF + 0.6), tB = A(c, ['besser'], d - 0.5);
      P(c.p, t, 0.0); reset(c.p); idle(c.p, t); P(c.b, t, 0.05);
      const mood = t < tM ? 0.45 : t < tF ? lerp(0.45, 0.18, out3((t - tM) * 1.5)) : lerp(0.18, 0.85, out3((t - tB + 0.3) * 2)); c.b.userData.set(mood, mood < 0.3 ? RED : mood > 0.6 ? YEL : WHITE);
      [tL, tAn, tU].forEach((tt, i) => P(c.cards[i], t, tt)); shrink(c.cards, t, tF - 0.1); if (t > tM && t < tF) slump(c.p, out3((t - tM) * 2) * 0.8);
      P(c.ph, t, tF); const u = c.p.userData; if (t > tF) { u.aR.rotation.x = -1.2 * out3((t - tF) * 3); u.head.rotation.x = 0.35; } c.ph.position.set(-0.55, FY + 1.15, 0.55); c.ph.rotation.set(-0.5, 0.3, 0);
      P(c.h, t, tF); c.h.userData.set(Math.min(5, Math.max(1, Math.round(1 + 4 * c01((t - tF) / Math.max(0.5, tH - tF + 0.4)))))); c.h.position.set(0.6, -0.05, 0.45);
      if (t > tB) { u.aL.rotation.z = -lerp(0.1, 1.0, out3((t - tB) * 3)); }
      c.st.aim(-0.2); stdCam(camera, t, d, -0.45); },
  },
  // 3 „Und danach? Schlechter als vorher. Die Aufgabe ist immer noch da. Nur größer. Und das Gefühl auch.“
  a_danach: {
    setup(s, c) { c.st = stage(s); c.p = fig(); c.p.position.set(-0.85, FY, 0.1); c.p.userData.fig.rotation.y = 0.35; s.add(c.p);
      c.b = bar(1.9, 0.26, 'STIMMUNG'); c.b.position.set(0.15, 0.85, 0.4); s.add(c.b);
      c.box = new THREE.Group(); const bx = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0xe6e6ea, roughness: 0.6 })); bx.castShadow = true; bx.position.y = 0.5; c.box.add(bx);
      const lt = title('AUFGABE', 0.13, DIM); lt.position.set(0, 0.55, 0.51); c.box.add(lt); c.box.position.set(0.55, FY, -0.1); s.add(c.box); c.down = arrow(0.5, RED); c.down.rotation.z = -Math.PI / 2; c.down.position.set(1.3, 0.85, 0.45); s.add(c.down); },
    update(t, d, camera, c) { c.st.tick(t); const tS = A(c, ['schlechter'], 0.6), tA = A(c, ['aufgabe'], tS + 0.9), tG = A(c, ['größer', 'grosser'], tA + 1.0), tGe = A(c, ['gefühl', 'gefuhl'], d - 0.5);
      P(c.p, t, 0.0); reset(c.p); idle(c.p, t); P(c.b, t, 0.0);
      const mood = t < tS ? 0.85 : t < tGe ? lerp(0.85, 0.12, out3((t - tS) * 2)) : lerp(0.12, 0.04, out3((t - tGe) * 3)); c.b.userData.set(mood, mood < 0.3 ? RED : mood > 0.6 ? YEL : WHITE);
      P(c.down, t, tS, 6); if (t > tS) slump(c.p, out3((t - tS) * 2.5));
      const sc = t < tA ? 0.001 : t < tG ? 0.75 * out3((t - tA) * 4) : lerp(0.75, 1.25, out3((t - tG) * 3)); c.box.scale.setScalar(Math.max(0.001, sc)); c.box.visible = t > tA;
      if (t > tGe) { c.p.userData.body.rotation.x = 0.55; c.p.userData.body.position.y = -0.1; }
      c.st.aim(0); stdCam(camera, t, d, -0.5); },
  },
  // 4a „Forscher haben 119 Studierende vor zwei Prüfungen begleitet.“
  a_119: {
    setup(s, c) { c.st = stage(s); c.dots = []; for (let i = 0; i < 119; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), basic(WHITE)); m.position.set(-1.05 + (i % 14) * 0.162, 0.55 - Math.floor(i / 14) * 0.16, 0.35); m.visible = false; s.add(m); c.dots.push(m); }
      c.h = hud(s, 'STUDIERENDE', (v) => String(v), { h: 0.38 }); c.h.position.set(0, -1.15, 0.45);
      c.e1 = labelCard('PRÜFUNG 1', { th: 0.14, h: 0.42 }); c.e1.position.set(-0.6, -1.8, 0.5); s.add(c.e1); c.e2 = labelCard('PRÜFUNG 2', { th: 0.14, h: 0.42 }); c.e2.position.set(0.6, -1.8, 0.5); s.add(c.e2); },
    update(t, d, camera, c) { c.st.tick(t); const tN = A(c, ['119'], 0.6), tSt = A(c, ['studierende'], tN + 0.6), tZ = A(c, ['zwei'], tSt + 0.5), tPr = A(c, ['prüfungen', 'prufungen'], tZ + 0.3);
      const n = Math.round(119 * ease(c01((t - tN + 0.1) / Math.max(0.5, tSt - tN + 0.5)))); c.dots.forEach((m, i) => (m.visible = i < n));
      P(c.h, t, 0.05); c.h.userData.set(n); c.dots.forEach((m, i) => { if (i < 14 && t > 0.05) m.visible = true; }); P(c.e1, t, tZ); P(c.e2, t, tPr);
      c.st.aim(0); stdCam(camera, t, d, -0.55); },
  },
  // 4b „Wer sich verziehen hat, dass er für die erste aufgeschoben hat, hat für die zweite weniger aufgeschoben.“
  a_verzeih: {
    setup(s, c) { c.st = stage(s); c.p = fig(WHITE, 'student'); c.p.position.set(-0.8, FY, 0.1); c.p.userData.fig.rotation.y = 0.4; s.add(c.p);
      c.halo = ring(0.32, YEL, 0.03); c.halo.rotation.x = -Math.PI / 2; s.add(c.halo); c.vt = title('VERZIEHEN', 0.11, YEL); c.vt.position.set(-0.8, -0.3, 0.4); s.add(c.vt);
      const col = (x, color) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1, 0.45), new THREE.MeshStandardMaterial({ color, roughness: 0.45, emissive: color, emissiveIntensity: color === YEL ? 0.25 : 0 })); m.castShadow = true; m.position.set(x, FY, 0); s.add(m); return m; };
      c.a = col(0.3, 0x8a8a92); c.b = col(1.05, YEL); c.ta = title('PRÜFUNG 1', 0.09, GREY); s.add(c.ta); c.tb = title('PRÜFUNG 2', 0.09, YEL); s.add(c.tb);
      c.aft = title('AUFGESCHOBEN', 0.12, WHITE); c.aft.position.set(0.6, 0.8, 0.4); s.add(c.aft); },
    update(t, d, camera, c) { c.st.tick(t); const tV = A(c, ['verziehen'], 0.5), tE = A(c, ['erste'], tV + 0.8), tAu = A(c, ['aufgeschoben'], tE + 0.4), tZw = A(c, ['zweite'], tAu + 0.6), tW = A(c, ['weniger'], d - 1.0);
      P(c.p, t, 0.0); reset(c.p); idle(c.p, t); P(c.halo, t, tV, 6); c.halo.position.set(-0.8, FY + 0.02, 0.1); P(c.vt, t, tV); if (t > tV) c.p.userData.aL.rotation.z = -0.1, c.p.userData.aR.rotation.z = lerp(0.1, 0.5, out3((t - tV) * 3));
      const ha = 1.6 * out3((t - tE) * 2.5), hb = t < tZw ? 0 : 1.6 * out3((t - tZw) * 3) - 0.85 * out3((t - tW) * 2.5);
      c.a.visible = t > tE; c.b.visible = t > tZw; c.a.scale.y = Math.max(0.001, ha); c.a.position.y = FY + ha / 2; c.b.scale.y = Math.max(0.001, hb); c.b.position.y = FY + hb / 2;
      P(c.ta, t, tE); c.ta.position.set(0.3, FY + ha + 0.2, 0.3); P(c.tb, t, tZw); c.tb.position.set(1.05, FY + Math.max(0, hb) + 0.2, 0.3); P(c.aft, t, tAu);
      if (t > tW) cheer(c.p, c01((t - tW) * 4) * 0.6, t);
      c.st.aim(0); stdCam(camera, t, d, -0.5); },
  },
  // 5 „Selbsthass macht es nicht besser. Er macht es schlimmer. Also: drei Regeln.“
  a_selbsthass: {
    setup(s, c) { c.st = stage(s); c.p = fig(); c.p.position.set(0, FY, 0.1); s.add(c.p);
      c.sc = labelCard('SELBSTHASS', { th: 0.22, h: 0.6, color: RED, frame: RED }); c.sc.position.set(0, 0.45, 0.5); s.add(c.sc);
      c.b = bar(1.7, 0.24, 'STIMMUNG'); c.b.position.set(0, -0.25, 0.5); s.add(c.b); c.cards = threeCards(s); },
    update(t, d, camera, c) { c.st.tick(t); const tS = A(c, ['selbsthass'], 0.05), tB = A(c, ['besser'], tS + 1.0), tSc = A(c, ['schlimmer'], tB + 0.8), tD = A(c, ['drei'], d - 0.8);
      P(c.p, t, 0.0); reset(c.p); idle(c.p, t); P(c.sc, t, tS); P(c.b, t, tB - 0.2);
      const mood = t < tSc ? 0.3 : lerp(0.3, 0.05, out3((t - tSc) * 3)); c.b.userData.set(mood, RED); if (t > tSc) { slump(c.p, out3((t - tSc) * 3)); c.sc.scale.setScalar(1 + 0.25 * out3((t - tSc) * 3)); }
      shrink([c.sc, c.b], t, tD - 0.25); if (t > tD - 0.25) { reset(c.p); idle(c.p, t); }
      c.cards.forEach((g, i) => { P(g, t, tD + i * 0.13); g.position.y = 0.55 + Math.sin(t * 1.8 + i) * 0.03; });
      c.st.aim(0); stdCam(camera, t, d, -0.45); },
  },
  // 6 Regel 1 „Eins: Verzeih dir das letzte Mal. Sag dir: Okay, war Mist. Heute fang ich neu an.“
  a_r1: {
    setup(s, c) { c.st = stage(s); c.tag = title2(s, 'REGEL 1', [0, 0.95, 0.4]); c.bn = bigNum(s, 1);
      c.p = fig(); c.p.position.set(-0.9, FY, 0.1); c.p.userData.fig.rotation.y = 0.4; s.add(c.p);
      c.bub = bubble(2.1, 0.85, WHITE); c.bub.position.set(0.35, -0.2, 0.4); s.add(c.bub); c.t1 = txt('OKAY, WAR MIST.', { h: 0.2, glow: 3 }); c.t1.position.set(0.35, -0.2, 0.42); s.add(c.t1);
      c.t2 = labelCard('HEUTE: NEU', { th: 0.24, h: 0.62, color: YEL, frame: YEL }); c.t2.position.set(0.35, -1.1, 0.5); s.add(c.t2);
      c.old = labelCard('LETZTES MAL', { th: 0.14, h: 0.42, color: GREY, frame: GREY }); c.old.position.set(0.35, 0.5, 0.4); s.add(c.old); c.ox = xMark(0.4, RED, 0.04); c.ox.position.set(0.35, 0.5, 0.45); s.add(c.ox); },
    update(t, d, camera, c) { c.st.tick(t); const tE = A(c, ['1', 'eins'], 0.1), tV = A(c, ['verzeih'], 0.5), tL = A(c, ['letzte'], tV + 0.4), tO = A(c, ['okay'], tL + 0.8), tM = A(c, ['mist'], tO + 0.4), tH = A(c, ['heute'], tM + 0.4), tN = A(c, ['neu'], d - 0.5);
      bigGo(c.bn, c.tag, t, tE, tV); P(c.p, t, tV); reset(c.p); idle(c.p, t);
      P(c.old, t, tL); P(c.ox, t, tL + 0.3, 7); const kf = c01((t - tO + 0.1) * 2); if (t > tO - 0.1) { c.old.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = 1 - 0.65 * kf; } }); }
      P(c.bub, t, tO); P(c.t1, t, tO + 0.05); P(c.t2, t, tH); if (t > tN) cheer(c.p, c01((t - tN) * 4), t);
      c.st.aim(0); stdCam(camera, t, d, -0.45); },
  },
  // 7 Regel 2 „Zwei: Nur der erste Schritt. Laptop aufklappen. Schuhe anziehen. Zwei Minuten. Anfangen ist der schwerste Teil.“
  a_r2: {
    setup(s, c) { c.st = stage(s); c.tag = title2(s, 'REGEL 2', [0, 0.95, 0.4]); c.bn = bigNum(s, 2); c.d = desk(s, 0.7);
      c.p = fig(); c.p.position.set(-0.55, FY, 0.15); c.p.userData.fig.rotation.y = 0.55; s.add(c.p);
      c.stp = stairs(5, 0.32, 0.14); c.stp.position.set(-1.3, FY, -0.9); s.add(c.stp);
      c.h = hud(s, 'NUR', (v) => { const m = Math.floor(v / 60), x = v % 60; return m + ':' + String(x).padStart(2, '0'); }, { h: 0.4 }); c.h.position.set(0.0, 0.45, 0.4);
      c.ft = title('ERSTER SCHRITT', 0.12, YEL); c.ft.position.set(0, 0.0, 0.4); s.add(c.ft); },
    update(t, d, camera, c) { c.st.tick(t); const tZ = A(c, ['2', 'zwei'], 0.1), tN = A(c, ['nur'], 0.5), tS = A(c, ['schritt'], tN + 0.5), tL = A(c, ['laptop'], tS + 0.5), tSc = A(c, ['schuhe'], tL + 1.0), tM = A(c, ['minuten'], tSc + 1.0), tAn = A(c, ['anfangen'], tM + 0.5), tSw = A(c, ['schwerste'], d - 0.6);
      bigGo(c.bn, c.tag, t, tZ, tN); P(c.d.tb, t, tN); P(c.d.lp, t, tN); P(c.p, t, tN); reset(c.p); idle(c.p, t); P(c.ft, t, tS); if (t > tL) c.ft.visible = false;
      c.d.lp.userData.open(out3((t - tL - 0.15) * 2.5)); if (t > tL && t < tSc) { c.p.userData.aR.rotation.x = -0.9; }
      c.p.userData.shoes.forEach((m) => (m.visible = t > tSc + 0.1)); if (t > tSc + 0.1) { const k = Math.max(0, 1 - (t - tSc - 0.1) * 3); c.p.userData.shoes.forEach((m) => m.scale.setScalar(1 + k * 0.6)); }
      P(c.h, t, tM - 0.3); c.h.userData.set(Math.max(0, 120 - Math.floor(Math.max(0, t - tM) * 7))); c.h.userData.color(YEL);
      P(c.stp, t, tAn); const st = c.stp.children; if (t > tSw) st.forEach((b, i) => { if (b.material) { b.material = b.material.clone(); b.material.color.setHex(i === 0 ? YEL : 0x6a6a72); b.material.emissive = new THREE.Color(i === 0 ? YEL : 0); b.material.emissiveIntensity = 0.3; } });
      c.st.aim(0.1); stdCam(camera, t, d, -0.45); },
  },
  // 8 Regel 3 „Drei: Die Belohnung kommt danach, nicht davor. Erst die Mail, dann die Serie.“
  a_r3: {
    setup(s, c) { c.st = stage(s); c.tag = title2(s, 'REGEL 3', [0, 0.95, 0.4]); c.bn = bigNum(s, 3);
      c.m = labelCard('MAIL', { th: 0.24, w: 1.15, h: 0.6 }); c.m.position.set(-0.7, 0.05, 0.45); s.add(c.m); c.s = labelCard('SERIE', { th: 0.24, w: 1.15, h: 0.6, color: YEL, frame: YEL }); c.s.position.set(0.7, 0.05, 0.45); s.add(c.s);
      c.ar = arrow(0.3, WHITE); c.ar.position.set(0, 0.05, 0.45); s.add(c.ar); c.ck = check(0.45, YEL, 0.035); c.ck.position.set(-0.7, 0.55, 0.5); s.add(c.ck); c.stR = star(0.18, YEL); c.stR.position.set(0.7, 0.6, 0.5); s.add(c.stR);
      c.bt = title('BELOHNUNG', 0.11, YEL); c.bt.position.set(0.7, -0.4, 0.45); s.add(c.bt); c.bx = xMark(0.6, RED, 0.06); s.add(c.bx);
      c.p = fig(); c.p.position.set(-0.7, FY, 0.1); c.p.userData.fig.rotation.y = 0.3; s.add(c.p); },
    update(t, d, camera, c) { c.st.tick(t); const tD = A(c, ['3', 'drei'], 0.1), tB = A(c, ['belohnung'], 0.5), tDa = A(c, ['danach'], tB + 0.6), tDv = A(c, ['davor'], tDa + 0.5), tM = A(c, ['mail'], tDv + 0.6), tS = A(c, ['serie'], d - 0.5);
      bigGo(c.bn, c.tag, t, tD, tB); P(c.bt, t, tB); P(c.s, t, tB); P(c.p, t, tB); idle(c.p, t);
      // „nicht davor“: Serie springt kurz nach vorn → rotes X → zurück
      P(c.bx, t, tDv, 7); c.bx.visible = t > tDv && t < tM; c.bx.position.set(-0.7, 0.05, 0.55);
      const kv = t > tDv && t < tM ? 1 : 0; c.s.position.x = lerp(0.7, -0.7, kv * out3((t - tDv) * 5)); c.bt.position.x = c.s.position.x; c.stR.position.x = c.s.position.x;
      P(c.m, t, tM); P(c.ar, t, tM + 0.2); P(c.ck, t, tM + 0.35, 7); P(c.stR, t, tS, 6); c.stR.rotation.z = t * 1.5;
      const kw = ease(c01((t - tS) / 0.6)); c.p.position.x = lerp(-0.7, 0.55, kw); if (kw > 0 && kw < 1) walkPose(c.p, t, 2.0); if (kw >= 1) cheer(c.p, c01((t - tS - 0.6) * 4), t);
      c.st.aim(0); stdCam(camera, t, d, -0.45); },
  },
  // 9 „Du musst keine Lust haben, um anzufangen. Die Lust kommt beim Machen.“ – Reihenfolge tauscht
  a_merksatz: {
    setup(s, c) { c.st = stage(s, { int: 5 }); c.l = labelCard('LUST', { th: 0.22, w: 1.9, h: 0.55 }); s.add(c.l); c.a = labelCard('ANFANGEN', { th: 0.22, w: 1.9, h: 0.55, color: YEL, frame: YEL }); s.add(c.a);
      c.ar = arrow(0.4, WHITE); c.ar.rotation.z = -Math.PI / 2; c.ar.position.set(0.15, 0.07, 0.45); s.add(c.ar); c.x = xMark(0.5, RED, 0.06); c.x.position.set(0.15, 0.07, 0.5); s.add(c.x);
      c.p = fig(); c.p.position.set(-1.45, FY, -0.9); c.p.userData.fig.rotation.y = 0.4; s.add(c.p); },
    update(t, d, camera, c) { c.st.tick(t); const tL = A(c, ['lust'], 0.4), tK = A(c, ['keine'], 0.3), tAn = A(c, ['anzufangen'], tL + 0.4), tM = A(c, ['machen'], d - 0.5);
      P(c.l, t, 0.0); P(c.ar, t, tL); P(c.a, t, tAn); P(c.x, t, tK + 0.1, 7); if (t > tAn + 0.3) c.x.visible = t < tM - 0.4;
      const k = ease(c01((t - tM + 0.6) / 0.45)); c.l.position.set(0.15 + Math.sin(k * Math.PI) * 0.6, lerp(0.55, -0.42, k), 0.4); c.a.position.set(0.15 + Math.sin(k * Math.PI) * -0.6, lerp(-0.42, 0.55, k), 0.4);
      P(c.p, t, tAn); if (t < tM - 0.6) idle(c.p, t); else { const kw = c01((t - tM + 0.6) / 0.8); c.p.position.x = lerp(-1.45, -0.95, kw); if (kw < 1) walkPose(c.p, t, 2.0); else cheer(c.p, c01((t - tM - 0.2) * 4), t); }
      c.st.aim(0); stdCam(camera, t, d, -0.45); },
  },
  // 10a „Speicher dir das für den nächsten Moment, in dem du's wieder wegschiebst.“
  a_save: saveShot('FÜRS NÄCHSTE MAL', ['nächsten', 'nachsten']),
  // 10b „Und schreib in die Kommentare: Was schiebst du gerade vor dir her?“
  a_comment: commentShot('ICH SCHIEBE GERADE:', 'MEINE BEWERBUNG', ['schiebst'], ['her']),
};
