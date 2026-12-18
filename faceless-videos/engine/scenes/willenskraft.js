// Motivation m004 „Willenskraft“ – Spielstand-Look (wie m003, vom Inhaber freigegeben: „sensationell … perfekt“).
// Belege: Hofmann, Baumeister, Förster & Vohs 2012 (205 Erwachsene, Handy-Befragung, 1 Woche) · Hagger et al. 2016 (23 Labore, ≈ 2.141 Personen, Effekt ≈ 0).
import * as THREE from 'three';
import { c01, lerp, out3, ease, WHITE, GREY, DIM, YEL, RED, FY, txt, title, hud, basic, card, xMark, check, ring, quitIcon, bar, bean, reset, idle, walkPose, slump, cheer, pushArms, P, A, stage, cam, bigNum, bigGo, title2 } from './spielstand.js';
import { miniPhone, donut, chips, flask, moon, pin, clockIcon, table, sportBag, bed, bookBox, door, phone, labelCard, roomFrame, cabinet, saveShot, commentShot, threeCards } from './spielicons.js';

export const fx = { exposure: 1.0, bloom: [0.28, 0.5, 0.85], noCut: true };
export const sky = new Proxy({}, { get: () => 'black' });

const stdCam = (camera, t, d, ly = -0.45) => cam(camera, 0, 0.95, lerp(7.2, 6.75, ease(t / d)), 0, ly);
function temptations(s, n, cx, seed = 5) { // Versuchungen (Donut, Handy, Chips) im Kreis um eine Figur
  const arr = []; const mk = [donut, miniPhone, chips];
  for (let i = 0; i < n; i++) { const o = mk[(i + seed) % 3](); const row = Math.floor(i / 4), col = i % 4, nr = Math.min(4, n - row * 4);
    o.position.set(cx + (col - (nr - 1) / 2) * 0.34, FY + 0.22, 0.55 + row * 0.32); o.userData.base = o.position.y; s.add(o); arr.push(o); }
  return arr;
}

export const shots = {
  // 1a „Disziplinierte Menschen haben nicht mehr Willenskraft als du.“ – zwei Figuren, zwei gleich volle Balken, „=“
  w_hook1: {
    setup(s, c) { c.st = stage(s, { ang: 0.6 }); c.a = bean(); c.a.position.set(-0.85, FY, 0); s.add(c.a); c.b = bean(); c.b.position.set(0.85, FY, 0); s.add(c.b);
      c.na = title('DISZIPLINIERT', 0.11, WHITE); c.na.position.set(-0.85, -0.12, 0.2); s.add(c.na); c.nb = title('DU', 0.13, WHITE); c.nb.position.set(0.85, -0.12, 0.2); s.add(c.nb);
      c.ba = bar(1.35, 0.24, 'WILLENSKRAFT'); c.ba.position.set(-0.85, 0.32, 0.2); s.add(c.ba); c.bb = bar(1.35, 0.24, 'WILLENSKRAFT'); c.bb.position.set(0.85, 0.32, 0.2); s.add(c.bb);
      c.eq = txt('=', { h: 0.5, color: YEL }); c.eq.position.set(0, 0.32, 0.25); s.add(c.eq); },
    update(t, d, camera, c) { c.st.tick(t); const tD = A(c, ['disziplinierte'], 0.05), tN = A(c, ['nicht'], 1.2), tW = A(c, ['willenskraft'], tN + 0.4), tDu = A(c, ['du'], d - 0.4);
      P(c.a, t, tD); P(c.na, t, tD + 0.1); P(c.b, t, tDu - 0.05); P(c.nb, t, tDu);
      idle(c.a, t); idle(c.b, t + 1); c.a.userData.fig.rotation.y = 0.25; c.b.userData.fig.rotation.y = -0.25;
      P(c.ba, t, tW); P(c.bb, t, tDu); c.ba.userData.set(0.62 * out3((t - tW) * 2)); c.bb.userData.set(0.62 * out3((t - tDu) * 3)); P(c.eq, t, tDu + 0.2, 6);
      c.st.aim(t > tDu ? 0 : -0.85); stdCam(camera, t, d); },
  },
  // 1b „Sie brauchen sie nur viel seltener.“ – KÄMPFE pro Tag: 2 gegen 12, rechte Figur sackt zusammen
  w_hook2: {
    setup(s, c) { c.st = stage(s, { ang: 0.6 }); c.a = bean(); c.a.position.set(-0.85, FY, 0); s.add(c.a); c.b = bean(); c.b.position.set(0.85, FY, 0); s.add(c.b);
      c.ha = hud(s, 'KÄMPFE / TAG', (v) => String(v), { h: 0.42 }); c.ha.position.set(-0.85, 0.15, 0.2); c.hb = hud(s, 'KÄMPFE / TAG', (v) => String(v), { h: 0.42 }); c.hb.position.set(0.85, 0.15, 0.2);
      c.na = title('DISZIPLINIERT', 0.11, WHITE); c.na.position.set(-0.85, -0.2, 0.2); s.add(c.na); c.nb = title('DU', 0.13, WHITE); c.nb.position.set(0.85, -0.2, 0.2); s.add(c.nb); },
    update(t, d, camera, c) { c.st.tick(t); const tB = A(c, ['brauchen'], 0.2), tS = A(c, ['seltener'], d - 0.6);
      const k = ease(c01((t - tB) / (tS - tB + 0.3)));
      P(c.ha, t, tB); P(c.hb, t, tB); c.ha.userData.set(Math.round(2 * k)); c.hb.userData.set(Math.round(12 * k)); c.ha.userData.color(t > tS ? YEL : WHITE); c.hb.userData.color(k > 0.6 ? RED : WHITE);
      idle(c.a, t); if (t > tS) cheer(c.a, c01((t - tS) * 4), t); c.a.userData.fig.rotation.y = 0.25;
      reset(c.b); slump(c.b, k * 0.9); c.b.userData.fig.rotation.y = -0.25; c.b.position.x = 0.85 + Math.sin(t * 30) * 0.008 * k;
      c.st.aim(0); stdCam(camera, t, d); },
  },
  // 2 „Forscher haben 205 Leute eine Woche lang mehrmals am Tag per Handy gefragt: Was willst du gerade? Und widerstehst du?“
  w_studie: {
    setup(s, c) { c.st = stage(s, { ang: 0.6, int: 4 });
      c.h1 = hud(s, 'TEILNEHMER', (v) => String(v), { h: 0.4 }); c.h1.position.set(-1.0, 0.42, 0.4); c.h2 = hud(s, 'TAG', (v) => v + ' / 7', { h: 0.4 }); c.h2.position.set(-1.0, -0.42, 0.4);
      c.ph = phone(1.25, 2.0); c.ph.position.set(0.68, -0.25, 0.3); s.add(c.ph);
      const note = (text, y) => { const g = new THREE.Group(); g.add(card(1.05, 0.42, WHITE, 0.015)); const tt = txt(text, { h: 0.075, glow: 0 }); tt.position.z = 0.01; g.add(tt); g.position.set(0.68, y, 0.34); s.add(g); return g; };
      c.n1 = note('WAS WILLST DU GERADE?', 0.25); c.n2 = note('WIDERSTEHST DU?', -0.3);
      c.yes = labelCard('JA', { w: 0.42, h: 0.3, th: 0.11, color: YEL, frame: YEL }); c.yes.position.set(0.42, -0.72, 0.34); s.add(c.yes);
      c.no = labelCard('NEIN', { w: 0.42, h: 0.3, th: 0.11 }); c.no.position.set(0.94, -0.72, 0.34); s.add(c.no); },
    update(t, d, camera, c) { c.st.tick(t); const tF = A(c, ['forscher'], 0.05), tN = A(c, ['205'], 0.8), tL = A(c, ['leute'], tN + 0.6), tW = A(c, ['woche'], tL + 0.4), tH = A(c, ['handy'], tW + 1.2);
      const tG = A(c, ['gefragt'], tH + 0.4), tWa = A(c, ['was'], tG + 0.6), tWi = A(c, ['widerstehst'], tWa + 1.2);
      P(c.h1, t, tF); c.h1.userData.set(Math.round(205 * out3((t - tN) / Math.max(0.4, tL - tN + 0.3))));
      P(c.h2, t, tW); c.h2.userData.set(Math.max(1, Math.round(1 + 6 * c01((t - tW) / Math.max(0.5, tG - tW)))));
      P(c.ph, t, tH); if (t > tG && t < tG + 0.6) c.ph.rotation.z = Math.sin(t * 60) * 0.03; else c.ph.rotation.z = 0;
      P(c.n1, t, tWa); P(c.n2, t, tWi); P(c.yes, t, tWi + 0.3); P(c.no, t, tWi + 0.4);
      c.st.aim(t > tH ? 0.68 : -1.0); stdCam(camera, t, d, -0.5); },
  },
  // 3 „Das Ergebnis: Die mit der meisten Selbstkontrolle hatten weniger Versuchungen. Und mussten seltener kämpfen.“
  w_ergebnis: {
    setup(s, c) { c.st = stage(s, { ang: 0.62 }); c.a = bean(); c.a.position.set(-0.85, FY, -0.1); s.add(c.a); c.b = bean(); c.b.position.set(0.85, FY, -0.1); s.add(c.b);
      c.ba = bar(1.3, 0.22, 'SELBSTKONTROLLE'); c.ba.position.set(-0.85, 0.55, 0.3); s.add(c.ba); c.bb = bar(1.3, 0.22, 'SELBSTKONTROLLE'); c.bb.position.set(0.85, 0.55, 0.3); s.add(c.bb);
      c.ta = temptations(s, 2, -0.85); c.tb = temptations(s, 8, 0.85, 7);
      c.ha = hud(s, 'VERSUCHUNGEN', (v) => String(v), { h: 0.3 }); c.ha.position.set(-0.85, 0.0, 0.3); c.hb = hud(s, 'VERSUCHUNGEN', (v) => String(v), { h: 0.3 }); c.hb.position.set(0.85, -0.05, 0.3); },
    update(t, d, camera, c) { c.st.tick(t); const tE = A(c, ['ergebnis'], 0.2), tS = A(c, ['selbstkontrolle'], 1.2), tV = A(c, ['versuchungen'], tS + 1.2), tK = A(c, ['kämpfen', 'kampfen'], d - 0.6);
      P(c.a, t, tE); P(c.b, t, tE + 0.1); P(c.ba, t, tS); P(c.bb, t, tS); c.ba.userData.set(0.9 * out3((t - tS) * 2), YEL); c.bb.userData.set(0.3 * out3((t - tS) * 2));
      const tv0 = tV - 0.5; c.ta.forEach((o, i) => { P(o, t, tv0 + i * 0.12, 6); o.position.y = o.userData.base + Math.sin(t * 2 + i) * 0.03; o.rotation.y = Math.sin(t + i) * 0.4; });
      c.tb.forEach((o, i) => { P(o, t, tv0 + i * 0.08, 6); o.position.y = o.userData.base + Math.sin(t * 2 + i) * 0.03; o.rotation.y = Math.sin(t + i) * 0.4; });
      P(c.ha, t, tV); P(c.hb, t, tV); const kv = out3((t - tV) * 2); c.ha.userData.set(Math.round(2 * kv)); c.hb.userData.set(Math.round(8 * kv)); c.ha.userData.color(YEL);
      idle(c.a, t); if (t > tK) cheer(c.a, c01((t - tK) * 4) * 0.6, t); reset(c.b); if (t > tK) { idle(c.b, t + 1); slump(c.b, out3((t - tK) * 3) * 0.75); c.b.position.x = 0.85 + Math.sin(t * 30) * 0.008; } else idle(c.b, t + 1);
      c.hb.userData.color(t > tK ? RED : WHITE);
      c.st.aim(0, -0.1); stdCam(camera, t, d, -0.4); },
  },
  // 4a „Und der Willenskraft-Akku, der angeblich leer wird?“ – Akku entleert sich, „?“
  w_akku: {
    setup(s, c) { c.st = stage(s); c.bat = new THREE.Group(); c.bat.add(card(1.1, 1.8)); const cap = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.03), basic(WHITE)); cap.position.y = 0.96; c.bat.add(cap);
      c.cells = []; for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.32, 0.03), basic(WHITE)); m.position.set(0, -0.6 + i * 0.4, 0.01); c.bat.add(m); c.cells.push(m); }
      c.bat.position.set(-0.3, -0.35, 0.3); s.add(c.bat); c.tl = title('WILLENSKRAFT', 0.12, WHITE); c.tl.position.set(-0.3, 0.8, 0.3); s.add(c.tl);
      c.ang = title('ANGEBLICH', 0.12, GREY); c.ang.position.set(0.95, 0.35, 0.3); s.add(c.ang); c.q = txt('?', { h: 1.0, color: YEL }); c.q.position.set(0.95, -0.35, 0.3); s.add(c.q); },
    update(t, d, camera, c) { c.st.tick(t); const tW = A(c, ['willenskraftakku', 'willenskraft'], 0.3), tAn = A(c, ['angeblich'], tW + 0.8), tL = A(c, ['leer'], d - 0.6);
      P(c.bat, t, 0.05); P(c.tl, t, tW); P(c.ang, t, tAn); const k = c01((t - tAn) / Math.max(0.4, tL - tAn + 0.2)); const n = Math.ceil(4 * (1 - k));
      c.cells.forEach((m, i) => { m.visible = c.bat.visible && i < Math.max(1, n); m.material.color.setHex(n <= 1 ? RED : WHITE); });
      P(c.q, t, tL + 0.15, 6); c.st.aim(-0.3); stdCam(camera, t, d); },
  },
  // 4b „23 Labore haben es mit über 2000 Leuten getestet. Der Effekt in ihrem Test: praktisch null.“
  w_labore: {
    setup(s, c) { c.st = stage(s, { ang: 0.6 }); c.fl = []; for (let i = 0; i < 23; i++) { const f = flask(WHITE); f.position.set(-1.25 + (i % 6) * 0.5, 0.62 - Math.floor(i / 6) * 0.42, 0.3); s.add(f); c.fl.push(f); }
      c.h1 = hud(s, 'LABORE', (v) => String(v), { h: 0.4 }); c.h1.position.set(-0.85, -1.15, 0.3); c.h2 = hud(s, 'TEILNEHMER', (v) => (v >= 2000 ? '2000+' : String(v)), { h: 0.4 }); c.h2.position.set(0.85, -1.15, 0.3);
      c.m = bar(2.6, 0.34, 'EFFEKT'); c.m.position.set(0, 0.25, 0.4); s.add(c.m); c.z = txt('≈ 0', { h: 0.55, color: YEL }); c.z.position.set(0, -0.45, 0.4); s.add(c.z); },
    update(t, d, camera, c) { c.st.tick(t); const t23 = A(c, ['23'], 0.1), tL = A(c, ['labore'], t23 + 0.4), t2k = A(c, ['2000'], 1.4), tLe = A(c, ['leuten'], t2k + 0.5), tE = A(c, ['effekt'], d - 2.0), tN = A(c, ['null'], d - 0.5);
      const kf = c01((t - t23) / Math.max(0.4, tL - t23 + 0.4)); const ko = t > tE ? ease(c01((t - tE) / 0.35)) : 0;
      c.fl.forEach((f, i) => { P(f, t, t23 + (i / 23) * Math.max(0.4, tL - t23 + 0.4), 7); if (f.visible) f.scale.multiplyScalar(1 - ko * 0.999); f.visible = f.visible && ko < 1; });
      P(c.h1, t, t23); c.h1.userData.set(Math.round(23 * kf)); P(c.h2, t, t2k); c.h2.userData.set(Math.round(2000 * out3((t - t2k) / Math.max(0.4, tLe - t2k + 0.3))));
      for (const h of [c.h1, c.h2]) if (t > tE) { h.scale.setScalar(Math.max(0.001, 1 - ko)); h.visible = ko < 1; }
      P(c.m, t, tE + 0.2); c.m.userData.set(t > tN ? 0.03 : 0.5 * out3((t - tE - 0.3) * 2), t > tN ? YEL : WHITE); P(c.z, t, tN, 6);
      c.st.aim(0); stdCam(camera, t, d, -0.4); },
  },
  // 5 „Also hör auf zu kämpfen. Bau dir dein Umfeld. Drei Regeln.“ – Figur lässt den Block los, Zimmer entsteht, 3 Karten
  w_bauen: {
    setup(s, c) { c.st = stage(s, { ang: 0.62 }); c.block = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.0, 1.0), new THREE.MeshStandardMaterial({ color: 0x6c6c74, roughness: 0.55 })); c.block.castShadow = true; s.add(c.block);
      c.kt = title('KAMPF', 0.14, RED); c.kt.position.set(0.6, FY + 1.3, 0.6); s.add(c.kt);
      c.p = bean(); c.p.userData.fig.rotation.y = Math.PI / 2; s.add(c.p); c.room = roomFrame(3.0, 2.2, 1.6); s.add(c.room); c.room.userData.parts.forEach((o) => (o.visible = false));
      c.ut = title('UMFELD', 0.13, YEL); c.ut.position.set(0, FY + 2.38, -1.25); s.add(c.ut); c.cards = threeCards(s); },
    update(t, d, camera, c) { c.st.tick(t); const tH = A(c, ['hör', 'hor'], 0.3), tK = A(c, ['kämpfen', 'kampfen'], tH + 0.5), tB = A(c, ['bau'], tK + 0.6), tU = A(c, ['umfeld'], tB + 0.6), tD = A(c, ['drei'], d - 0.8);
      const gone = ease(c01((t - tK - 0.1) / 0.35));
      c.block.visible = gone < 1; c.block.scale.setScalar(Math.max(0.001, 1 - gone)); c.block.position.set(0.5, FY + 0.5 * (1 - gone), 0); c.kt.visible = t < tK + 0.1;
      reset(c.p); c.p.position.set(-0.4, FY, 0); if (t < tK) { pushArms(c.p, 1); c.p.position.x += Math.sin(t * 40) * 0.008; } else { idle(c.p, t); const kr = c01((t - tK) * 3); c.p.userData.fig.rotation.y = lerp(Math.PI / 2, 0.1, kr); c.p.position.x = lerp(-0.4, 0, kr); }
      const parts = c.room.userData.parts; parts.forEach((o, i) => { o.visible = t > tB + i * Math.max(0.05, (tU - tB + 0.3) / parts.length); }); P(c.ut, t, tU);
      c.cards.forEach((g, i) => { P(g, t, tD + i * 0.13); g.position.y = 0.55 + Math.sin(t * 1.8 + i) * 0.03; });
      c.st.aim(0); cam(camera, 0, 0.95, lerp(7.0, 7.6, ease(t / d)), 0, -0.45); },
  },
  // 6 Regel 1 „Was du nicht siehst, musst du nicht besiegen. Handy in ein anderes Zimmer. Chips in den obersten Schrank.“
  w_r1: {
    setup(s, c) { c.st = stage(s, { ang: 0.62 }); c.tag = title2(s, 'REGEL 1', [0, 0.95, 0.4]); c.bn = bigNum(s, 1);
      c.h = hud(s, 'IM BLICKFELD', (v) => String(v), { h: 0.36 }); c.h.position.set(-0.95, 0.35, 0.4);
      c.tb = table(1.0); c.tb.position.set(-0.55, FY, -0.2); s.add(c.tb); c.ph = miniPhone(); c.ph.rotation.x = -1.2; s.add(c.ph); c.ch = chips(); s.add(c.ch);
      c.dr = door(); c.dr.scale.setScalar(0.8); c.dr.position.set(1.15, FY + 0.8, -0.7); s.add(c.dr); c.drt = title('ANDERES ZIMMER', 0.08, GREY); c.drt.position.set(1.15, FY + 1.75, -0.7); s.add(c.drt);
      c.cab = cabinet(); c.cab.position.set(1.1, FY, -0.4); c.cab.scale.setScalar(0.95); s.add(c.cab); c.p = bean(); c.p.position.set(-1.35, FY, 0.3); c.p.userData.fig.rotation.y = 0.5; s.add(c.p); },
    update(t, d, camera, c) { c.st.tick(t); const tE = A(c, ['1', 'eins'], 0.1), tW = A(c, ['was'], 0.5), tS = A(c, ['siehst'], tW + 0.4), tBe = A(c, ['besiegen'], tS + 0.8);
      const tHa = A(c, ['handy'], tBe + 0.5), tZ = A(c, ['zimmer'], tHa + 0.8), tC = A(c, ['chips'], tZ + 0.5), tSc = A(c, ['schrank'], d - 0.5);
      bigGo(c.bn, c.tag, t, tE, tW); P(c.tb, t, tS); P(c.p, t, tS); idle(c.p, t);
      // Handy: liegt auf dem Tisch, wandert durch die Tür
      const kh = ease(c01((t - tHa) / Math.max(0.4, tZ - tHa + 0.2)));
      const phx = lerp(-0.75, 1.15, kh), phy = FY + 0.76 + Math.sin(kh * Math.PI) * 0.5 - (kh > 0.95 ? 0 : 0), phz = lerp(-0.2, -0.75, kh);
      P(c.ph, t, tS + 0.1); c.ph.position.set(phx, phy + 0.02, phz); c.ph.visible = c.ph.visible && kh < 0.98;
      P(c.dr, t, tHa); P(c.drt, t, tHa); const kd = c01((t - tC + 0.25) * 4); if (t > tC - 0.25) { c.dr.scale.setScalar(Math.max(0.001, 0.8 * (1 - kd))); c.dr.visible = c.drt.visible = kd < 1; }
      // Chips: in den obersten Schrank, Tür zu
      P(c.cab, t, tC); const kc = ease(c01((t - tC - 0.1) / Math.max(0.4, tSc - tC + 0.3)));
      P(c.ch, t, tS + 0.2); c.ch.position.set(lerp(-0.35, 1.1, kc), lerp(FY + 0.94, FY + 1.45, kc) + Math.sin(kc * Math.PI) * 0.4, lerp(-0.15, -0.35, kc)); c.ch.scale.setScalar(c.ch.visible ? Math.min(1, c.ch.scale.x) * 0.9 : 0.001);
      const door = c.cab.userData.door; door.visible = t > tSc + 0.3; if (door.visible) door.scale.y = out3((t - tSc - 0.3) * 4);
      const n = 2 - (kh > 0.97 ? 1 : 0) - (t > tSc + 0.35 ? 1 : 0); P(c.h, t, tS); c.h.userData.set(n); c.h.userData.color(n === 0 ? YEL : WHITE);
      c.st.aim(t > tHa ? 0.4 : -0.5); stdCam(camera, t, d, -0.45); },
  },
  // 7 Regel 2 „Mach das Gute griffbereit. Sporttasche abends an die Tür. Buch aufs Kopfkissen.“
  w_r2: {
    setup(s, c) { c.st = stage(s, { ang: 0.62 }); c.tag = title2(s, 'REGEL 2', [0, 0.95, 0.4]); c.bn = bigNum(s, 2);
      c.h = hud(s, 'SCHRITTE BIS ZUM START', (v) => String(v), { h: 0.36 }); c.h.position.set(0, 0.35, 0.4);
      c.mo = moon(WHITE); c.mo.position.set(1.25, 0.4, 0.2); s.add(c.mo); c.mt = title('ABENDS', 0.09, GREY); c.mt.position.set(1.25, 0.08, 0.2); s.add(c.mt);
      c.dr = door(); c.dr.scale.setScalar(0.85); c.dr.position.set(0.95, FY + 0.83, -0.6); s.add(c.dr); c.bag = sportBag(); s.add(c.bag);
      c.bed = bed(); c.bed.position.set(-0.75, FY, -0.3); c.bed.rotation.y = 0.15; s.add(c.bed); c.book = bookBox(); s.add(c.book); },
    update(t, d, camera, c) { c.st.tick(t); const tZ = A(c, ['2', 'zwei'], 0.1), tM = A(c, ['mach'], 0.5), tG = A(c, ['griffbereit'], tM + 0.6), tSp = A(c, ['sporttasche'], tG + 0.6), tA = A(c, ['abends'], tSp + 0.5), tT = A(c, ['tür', 'tur'], tA + 0.4), tB = A(c, ['buch'], tT + 0.5), tK = A(c, ['kopfkissen'], d - 0.5);
      bigGo(c.bn, c.tag, t, tZ, tM); P(c.h, t, tM + 0.15); let n = 5; if (t > tT) n = 3; if (t > tK + 0.3) n = 1; c.h.userData.set(n); c.h.userData.color(n === 1 ? YEL : WHITE);
      P(c.dr, t, tSp - 0.1); P(c.mo, t, tA); P(c.mt, t, tA); P(c.bag, t, tSp); const kb = ease(c01((t - tSp - 0.1) / Math.max(0.4, tT - tSp)));
      c.bag.position.set(lerp(0.2, 0.75, kb), FY, lerp(0.6, -0.35, kb)); c.bag.rotation.y = 0.3;
      P(c.bed, t, tB - 0.15); P(c.book, t, tB); const kk = ease(c01((t - tB - 0.1) / Math.max(0.4, tK - tB + 0.1)));
      c.book.position.set(lerp(-0.2, -1.2, kk), lerp(FY + 0.9, FY + 0.66, kk) + Math.sin(kk * Math.PI) * 0.35, lerp(0.4, -0.25, kk)); c.book.rotation.y = 0.2;
      c.st.aim(t > tB ? -0.75 : 0.85); stdCam(camera, t, d, -0.5); },
  },
  // 8 Regel 3 „Entscheide nicht jeden Tag neu. Gleiche Uhrzeit, gleicher Ort. Dann fragt dein Kopf irgendwann nicht mehr.“
  w_r3: {
    setup(s, c) { c.st = stage(s, { ang: 0.6 }); c.tag = title2(s, 'REGEL 3', [0, 0.95, 0.4]); c.bn = bigNum(s, 3); c.p = bean(); c.p.position.set(0, FY, -0.3); s.add(c.p);
      c.qs = []; for (let i = 0; i < 5; i++) { const q = txt('?', { h: 0.3, color: GREY, glow: 0 }); const a = 0.4 + i * 0.58; q.position.set(Math.cos(a) * 0.65, -0.45 + Math.sin(a) * 0.35 + 0.15, 0); s.add(q); c.qs.push(q); }
      c.cl = clockIcon(WHITE); c.cl.position.set(-1.0, 0.45, 0.3); s.add(c.cl); c.ct = txt('18:00', { h: 0.2, glow: 4 }); c.ct.position.set(-1.0, 0.08, 0.3); s.add(c.ct);
      c.pn = pin(WHITE); c.pn.position.set(1.0, 0.5, 0.3); s.add(c.pn); c.pt = title('GLEICHER ORT', 0.09, WHITE); c.pt.position.set(1.0, 0.08, 0.3); s.add(c.pt);
      c.days = []; const N = ['MO', 'DI', 'MI', 'DO', 'FR']; for (let i = 0; i < 5; i++) { const g = new THREE.Group(); g.add(ring(0.17, GREY, 0.02)); const ck = check(0.48, YEL, 0.03); ck.position.z = 0.01; g.add(ck); g.userData.ck = ck; const l = title(N[i], 0.07); l.position.y = 0.3; g.add(l); g.position.set(-1.0 + i * 0.5, -0.25, 0.5); s.add(g); c.days.push(g); } },
    update(t, d, camera, c) { c.st.tick(t); const tD = A(c, ['3', 'drei'], 0.1), tE = A(c, ['entscheide'], 0.5), tN = A(c, ['neu'], tE + 0.8), tU = A(c, ['uhrzeit'], tN + 0.5), tO = A(c, ['ort'], tU + 0.6), tK = A(c, ['kopf'], tO + 0.8), tI = A(c, ['irgendwann'], tK + 0.3), tM = A(c, ['mehr'], d - 0.3);
      bigGo(c.bn, c.tag, t, tD, tE); P(c.p, t, tE); idle(c.p, t); c.p.userData.head.rotation.z = t < tU ? Math.sin(t * 5) * 0.15 : 0;
      const kq = ease(c01((t - tI) / 0.5)); c.qs.forEach((q, i) => { P(q, t, tE + 0.15 + i * Math.max(0.08, (tN - tE) / 5), 6); if (t > tI) { q.scale.setScalar(Math.max(0.001, 1 - kq)); q.visible = kq < 1; } q.position.y += Math.sin(t * 3 + i) * 0.002; });
      P(c.cl, t, tU); P(c.ct, t, tU + 0.1); P(c.pn, t, tO); P(c.pt, t, tO + 0.1);
      c.days.forEach((g, i) => { P(g, t, tK + i * 0.06, 6); const on = t > tI + 0.2 + i * Math.max(0.12, (tM - tI) / 6); g.userData.ck.visible = on; g.children[0].material.color.setHex(on ? YEL : GREY); });
      if (t > tM) cheer(c.p, c01((t - tM) * 4) * 0.7, t);
      c.st.aim(0, -0.3); stdCam(camera, t, d, -0.45); },
  },
  // 9 „Disziplin ist kein Kampf. Disziplin ist ein gut gebautes Zimmer.“
  w_merksatz: {
    setup(s, c) { c.st = stage(s, { ang: 0.6, int: 5 }); c.dt = title('DISZIPLIN =', 0.14, WHITE); c.dt.position.set(0, 0.82, 0.4); s.add(c.dt);
      c.kc = labelCard('KAMPF', { th: 0.3, h: 0.7 }); c.kc.position.set(0, 0.2, 0.4); s.add(c.kc); c.kx = xMark(0.8, RED, 0.08); c.kx.position.set(0, 0.2, 0.45); s.add(c.kx);
      c.room = roomFrame(2.8, 2.1, 1.5); s.add(c.room); c.room.userData.parts.forEach((o) => (o.visible = false)); c.zt = txt('ZIMMER', { h: 0.36, color: YEL }); c.zt.position.set(0, 0.2, 0.4); s.add(c.zt);
      c.p = bean(); c.p.position.set(0, FY, -0.1); s.add(c.p); c.tb = table(0.9); c.tb.position.set(0.85, FY, -0.6); s.add(c.tb); c.bag = sportBag(); c.bag.position.set(-0.95, FY, -0.4); s.add(c.bag); },
    update(t, d, camera, c) { c.st.tick(t); const tD = A(c, ['disziplin'], 0.05), tK = A(c, ['kampf'], 0.9), tD2 = A(c, ['disziplin'], tK + 0.5, 2), tG = A(c, ['gebautes', 'gut'], tD2 + 0.6), tZ = A(c, ['zimmer'], d - 0.5);
      P(c.dt, t, tD); P(c.kc, t, tD + 0.2); P(c.kx, t, tK, 7); const ko = ease(c01((t - tD2) / 0.3)); if (t > tD2) { for (const o of [c.kc, c.kx]) { o.scale.setScalar(Math.max(0.001, 1 - ko)); o.visible = ko < 1; } }
      const parts = c.room.userData.parts; parts.forEach((o, i) => { o.visible = t > tD2 + 0.1 + i * Math.max(0.05, (tG - tD2 + 0.4) / parts.length); });
      P(c.p, t, tD2); P(c.tb, t, tG); P(c.bag, t, tG + 0.1); idle(c.p, t); if (t > tZ) cheer(c.p, c01((t - tZ) * 4), t); P(c.zt, t, tZ, 6);
      c.st.aim(0, -0.1); stdCam(camera, t, d, -0.45); },
  },
  // 10a „Speicher dir das für den nächsten schwachen Moment.“
  w_save: saveShot('FÜR SCHWACHE MOMENTE', ['schwachen', 'moment'], { th: 0.13, x: 0.1 }),
  // 10b „Und schreib in die Kommentare: Was räumst du heute aus dem Weg?“
  w_comment: commentShot('ICH RÄUME AUS DEM WEG:', 'DAS HANDY', ['räumst', 'raumst'], ['weg']),
};
