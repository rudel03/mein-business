// Motivation m005 „Fortschritt“ – Spielstand-Look (wie m003/m004).
// Belege: Amabile & Kramer 2011 „The Progress Principle“ (238 Berufstätige, ≈ 12.000 Tagebucheinträge) · Harkin et al. 2016 Psychological Bulletin (138 Studien: Fortschritt festhalten fördert Zielerreichung, stärker wenn aufgeschrieben).
import * as THREE from 'three';
import { c01, lerp, out3, ease, WHITE, GREY, DIM, YEL, RED, FY, txt, title, hud, basic, card, xMark, check, ring, quitIcon, dashes, bar, bean, reset, idle, walkPose, slump, cheer, P, A, stage, cam, bigNum, bigGo, title2 } from './spielstand.js';
import { moon, notebook, stairs, arrow, labelCard, phone, star, saveShot, commentShot, threeCards, polyline } from './spielicons.js';

export const fx = { exposure: 1.0, bloom: [0.28, 0.5, 0.85], noCut: true };
export const sky = new Proxy({}, { get: () => 'black' });

const stdCam = (camera, t, d, ly = -0.45) => cam(camera, 0, 0.95, lerp(7.2, 6.75, ease(t / d)), 0, ly);
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);

export const shots = {
  // 1 „Du bist nicht faul. Du siehst nur nicht, wie weit du schon bist. Und genau deshalb hörst du auf.“
  f_hook: {
    setup(s, c) { c.st = stage(s, { ang: 0.5 }); c.p = bean(); c.p.userData.fig.rotation.y = Math.PI / 2; s.add(c.p);
      c.fc = labelCard('FAUL?', { th: 0.3, h: 0.7 }); c.fc.position.set(0, 0.3, 0.6); s.add(c.fc); c.fx = xMark(0.75, RED, 0.08); c.fx.position.set(0, 0.3, 0.65); s.add(c.fx);
      c.trail = []; for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.05), basic(YEL)); m.position.set(-6.2 + i * 0.24, FY + 0.012, 0.25); m.visible = false; s.add(m); c.trail.push(m); }
      c.h = hud(s, 'SCHON GESCHAFFT', (v) => v + ' TAGE', { h: 0.4 }); c.q = quitIcon(); s.add(c.q); },
    update(t, d, camera, c) { c.st.tick(t); const tF = A(c, ['faul'], 0.6), tS = A(c, ['siehst'], tF + 0.5), tW = A(c, ['weit'], tS + 0.6), tB = A(c, ['bist'], tW + 0.6, 2), tH = A(c, ['hörst', 'horst'], d - 0.7), tA = A(c, ['auf'], d - 0.3);
      P(c.fc, t, 0.05); P(c.fx, t, tF, 7); const ko = ease(c01((t - tS) / 0.3)); if (t > tS) { for (const o of [c.fc, c.fx]) { o.scale.setScalar(Math.max(0.001, 1 - ko)); o.visible = ko < 1; } }
      const x = 0; c.p.position.set(x, FY, 0); if (t < tH) walkPose(c.p, t, 1.7); else { reset(c.p); slump(c.p, out3((t - tH) * 3)); }
      const kt = c01((t - tW) / Math.max(0.4, tB - tW + 0.3)); c.trail.forEach((m, i) => { m.visible = t > tW && (c.trail.length - 1 - i) / c.trail.length < kt; m.position.x = -6.2 + i * 0.24 + ((t * 1.1) % 0.24); });
      P(c.h, t, tW); c.h.userData.set(Math.round(37 * out3(kt))); c.h.position.set(0, 0.35, 0.3); c.h.userData.color(t > tH ? RED : YEL);
      c.q.position.set(0.6, FY + 1.55, 0.3); P(c.q, t, tA, 6);
      const kz = ease(c01((t - tW) / 1.0)); c.st.aim(0); cam(camera, lerp(0, -1.0, kz), lerp(0.95, 2.2, kz), lerp(6.8, 9.5, kz), lerp(0, -0.85, kz), lerp(-0.45, -0.75, kz)); },
  },
  // 2 „Eine Harvard-Professorin hat fast 12.000 Tagebucheinträge von 238 Berufstätigen ausgewertet.“
  f_amabile: {
    setup(s, c) { c.st = stage(s, { ang: 0.6 }); c.pr = bean(); c.pr.position.set(-1.3, FY, 0.1); c.pr.userData.fig.rotation.y = 0.5; s.add(c.pr);
      const gl = new THREE.Group(); for (const x of [-0.1, 0.1]) { const r = ring(0.07, YEL, 0.012); r.position.x = x; gl.add(r); } gl.position.set(0, 1.52, 0.25); c.pr.userData.body.add(gl);
      c.pt = title('PROFESSORIN', 0.09, WHITE); c.pt.position.set(-1.3, -0.25, 0.3); s.add(c.pt);
      c.grid = []; for (let i = 0; i < 120; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.16), basic(WHITE, 0.85)); m.position.set(-0.62 + (i % 15) * 0.15, 0.6 - Math.floor(i / 15) * 0.2, 0.2); m.visible = false; s.add(m); c.grid.push(m); }
      c.h1 = hud(s, 'EINTRÄGE', (v) => v.toLocaleString('de-DE'), { h: 0.36 }); c.h1.position.set(1.0, -1.25, 0.4); c.h2 = hud(s, 'BERUFSTÄTIGE', (v) => String(v), { h: 0.36 }); c.h2.position.set(-0.4, -1.25, 0.4);
      c.lens = ring(0.32, YEL, 0.03); s.add(c.lens); },
    update(t, d, camera, c) { c.st.tick(t); const tP = A(c, ['harvardprofessorin', 'harvard'], 0.2), tN = A(c, ['12000', '12'], 1.4), tT = A(c, ['tagebucheinträge', 'tagebuch'], tN + 0.5), t2 = A(c, ['238'], tT + 1.0), tA = A(c, ['ausgewertet'], d - 0.9);
      P(c.pr, t, 0.05); P(c.pt, t, tP); idle(c.pr, t);
      const k = c01((t - tN) / Math.max(0.5, tT - tN + 0.6)); const n = Math.round(120 * ease(k)); c.grid.forEach((m, i) => { m.visible = i < n; if (t > t2) m.material.color.setHex(i % 7 === 3 ? YEL : WHITE); });
      P(c.h1, t, tN); c.h1.userData.set(Math.round(12000 * ease(k) / 100) * 100); P(c.h2, t, t2); c.h2.userData.set(Math.round(238 * out3((t - t2) * 1.5)));
      P(c.lens, t, tA, 6); const kl = c01((t - tA) / 1.0); c.lens.position.set(lerp(-0.45, 1.2, kl), lerp(0.5, -0.4, kl) + Math.sin(kl * 9) * 0.12, 0.35);
      c.st.aim(0.2); stdCam(camera, t, d, -0.5); },
  },
  // 3 „Was hatten ihre besten Tage gemeinsam? Nicht Lob. Nicht Geld. Sondern Fortschritt. Oft ein winziger.“
  f_beste: {
    setup(s, c) { c.st = stage(s, { ang: 0.6 }); c.bt = title('BESTE TAGE', 0.13, WHITE); c.bt.position.set(0, 0.88, 0.4); s.add(c.bt);
      c.stars = []; for (let i = 0; i < 5; i++) { const st = star(0.13, YEL); st.position.set(-0.8 + i * 0.4, 0.6, 0.4); s.add(st); c.stars.push(st); }
      c.lob = labelCard('LOB', { th: 0.2, w: 1.15, h: 0.55 }); c.lob.position.set(-0.68, 0.0, 0.4); s.add(c.lob); c.geld = labelCard('GELD', { th: 0.2, w: 1.15, h: 0.55 }); c.geld.position.set(0.68, 0.0, 0.4); s.add(c.geld);
      c.lx = xMark(0.45, RED, 0.05); c.lx.position.set(-0.68, 0.0, 0.45); s.add(c.lx); c.gx = xMark(0.45, RED, 0.05); c.gx.position.set(0.68, 0.0, 0.45); s.add(c.gx);
      c.fo = labelCard('FORTSCHRITT', { th: 0.24, h: 0.7, color: YEL, frame: YEL }); c.fo.position.set(0, -0.15, 0.55); s.add(c.fo);
      c.stp = stairs(3, 0.4, 0.1); c.stp.position.set(-0.4, FY, -0.2); s.add(c.stp); c.p = bean(); c.p.userData.fig.rotation.y = Math.PI / 2; c.p.scale.setScalar(0.7); s.add(c.p); },
    update(t, d, camera, c) { c.st.tick(t); const tB = A(c, ['besten'], 0.4), tL = A(c, ['lob'], 2.0), tG = A(c, ['geld'], tL + 0.6), tF = A(c, ['fortschritt'], tG + 0.8), tWi = A(c, ['winziger'], d - 0.6);
      P(c.bt, t, 0.05); c.stars.forEach((m, i) => P(m, t, tB + 0.1 + i * 0.08, 6));
      P(c.lob, t, tL); P(c.lx, t, tL + 0.25, 7); P(c.geld, t, tG); P(c.gx, t, tG + 0.25, 7);
      const kd = ease(c01((t - tF) / 0.3)); for (const o of [c.lob, c.lx, c.geld, c.gx]) { if (t > tF) { o.scale.setScalar(Math.max(0.001, 1 - kd)); o.visible = kd < 1; } }
      P(c.fo, t, tF, 5); const kw = c01((t - tWi + 0.35) * 2.5); if (t > tWi - 0.35) { c.fo.scale.setScalar(Math.max(0.42, 1 - 0.58 * ease(kw))); c.fo.position.y = lerp(-0.15, 0.25, ease(kw)); }
      P(c.stp, t, tWi - 0.3); P(c.p, t, tWi - 0.3); if (c.p.visible) c.p.scale.multiplyScalar(0.7);
      const ks = ease(c01((t - tWi) / 0.5)); c.p.position.set(lerp(-0.95, -0.4, ks), FY + 0.1 * ks + Math.sin(ks * Math.PI) * 0.12, -0.2); if (ks > 0 && ks < 1) walkPose(c.p, t, 2.2, 0.8); else idle(c.p, t); if (ks >= 1) cheer(c.p, c01((t - tWi - 0.5) * 4), t);
      c.st.aim(0); stdCam(camera, t, d, -0.45); },
  },
  // 4a „Und eine Auswertung von 138 Studien zeigt: Wer seinen Fortschritt regelmäßig festhält, erreicht seine Ziele eher.“
  f_harkin: {
    setup(s, c) { c.st = stage(s); c.sheets = []; let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; const m = new THREE.MeshStandardMaterial({ color: 0xe8e8ec, roughness: 0.7 });
      for (let i = 0; i < 138; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.012, 0.7), m); b.castShadow = true; b.receiveShadow = true; b.position.set(-0.9 + (rnd() - 0.5) * 0.06, FY + 0.007 + i * 0.0125, (rnd() - 0.5) * 0.05); b.rotation.y = (rnd() - 0.5) * 0.12; b.visible = false; s.add(b); c.sheets.push(b); }
      c.h = hud(s, 'STUDIEN', (v) => String(v), { h: 0.38 });
      c.p = bean(); c.p.position.set(0.2, FY, 0); c.p.userData.fig.rotation.y = Math.PI / 2; s.add(c.p);
      c.flag = new THREE.Group(); const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.4, 8), basic(WHITE)); pole.position.y = 0.7; c.flag.add(pole);
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.32), new THREE.MeshBasicMaterial({ color: YEL, side: THREE.DoubleSide, toneMapped: false })); fl.position.set(0.26, 1.22, 0); c.flag.add(fl); c.flag.position.set(1.15, FY, -0.2); s.add(c.flag);
      c.zt = title('ZIEL', 0.1, YEL); c.zt.position.set(1.3, FY + 1.95, -0.2); s.add(c.zt);
      c.nb = notebook(0.7, 0.55); c.nb.position.set(0.55, 0.2, 0.4); s.add(c.nb); c.ticks = []; for (let i = 0; i < 3; i++) { const ck = check(0.3, YEL, 0.02); ck.position.set(0.35 + i * 0.2, 0.15, 0.42); s.add(ck); c.ticks.push(ck); } },
    update(t, d, camera, c) { c.st.tick(t); const tA = A(c, ['auswertung'], 0.3), tS = A(c, ['138'], tA + 0.7), tSt = A(c, ['studien'], tS + 0.4), tFe = A(c, ['festhält', 'festhalt'], 3.5), tR = A(c, ['regelmäßig', 'regelmassig'], tFe - 0.6), tE = A(c, ['erreicht'], tFe + 0.5), tZ = A(c, ['ziele'], d - 0.6);
      const n = Math.round(138 * ease(c01((t - tA) / (tSt - tA + 0.3)))); c.sheets.forEach((b, i) => (b.visible = i < n)); const top = FY + 0.02 + n * 0.0125;
      P(c.h, t, tA); c.h.userData.set(n); c.h.position.set(-0.9, Math.max(top + 0.55, -0.9), 0.2);
      P(c.p, t, tR - 0.2); P(c.nb, t, tR); c.ticks.forEach((ck, i) => P(ck, t, tR + 0.2 + i * Math.max(0.12, (tFe - tR) / 3), 7));
      P(c.flag, t, tE); P(c.zt, t, tZ); const kw = ease(c01((t - tE) / Math.max(0.5, tZ - tE + 0.2))); c.p.position.x = lerp(0.2, 0.78, kw); if (kw > 0 && kw < 1) walkPose(c.p, t, 1.8); else idle(c.p, t); if (t > tZ) cheer(c.p, c01((t - tZ) * 4), t);
      c.nb.position.x = c.p.position.x - 0.0; c.ticks.forEach((ck, i) => (ck.position.x = c.p.position.x - 0.2 + i * 0.2));
      c.st.aim(t > tR ? 0.8 : -0.9); stdCam(camera, t, d, -0.45); },
  },
  // 4b „Am stärksten, wenn er es aufschreibt.“ – Säulen IM KOPF vs AUFGESCHRIEBEN
  f_schreiben: {
    setup(s, c) { c.st = stage(s, { cone: false, int: 3.5 }); const col = (x, color) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1, 0.5), new THREE.MeshStandardMaterial({ color, roughness: 0.45, emissive: color, emissiveIntensity: color === YEL ? 0.25 : 0 })); m.castShadow = true; m.position.set(x, FY, 0); s.add(m); return m; };
      c.a = col(-0.65, 0x8a8a92); c.b = col(0.65, YEL); c.ta = title('IM KOPF', 0.1, GREY); c.ta.position.set(-0.65, -0.05, 0.4); s.add(c.ta); c.tb = title('AUFGESCHRIEBEN', 0.1, YEL); c.tb.position.set(0.65, 0.75, 0.4); s.add(c.tb); },
    update(t, d, camera, c) { c.st.tick(t); const tS = A(c, ['stärksten', 'starksten'], 0.15), tA = A(c, ['aufschreibt'], d - 0.6);
      const ha = 0.35 + 1.0 * out3((t - tS) * 2.5), hb = 0.35 + 1.0 * out3((t - tS) * 2.5) + 0.85 * out3((t - tA) * 3);
      c.a.scale.y = Math.max(0.001, ha); c.a.position.y = FY + ha / 2; c.b.scale.y = Math.max(0.001, hb); c.b.position.y = FY + hb / 2; c.a.visible = c.b.visible = true;
      P(c.ta, t, 0.05); c.ta.position.y = FY + ha + 0.25; P(c.tb, t, tA); c.tb.position.y = FY + hb + 0.25;
      c.st.aim(0.2); stdCam(camera, t, d, -0.45); },
  },
  // 5 „Also mach deinen Fortschritt sichtbar. Drei Regeln.“ – Licht geht an, leuchtende Spur, 3 Karten
  f_sichtbar: {
    setup(s, c) { c.st = stage(s, { ang: 0.55 }); c.p = bean(); s.add(c.p); c.trail = []; for (let i = 0; i < 10; i++) { const r = ring(0.11, YEL, 0.018); r.rotation.x = -Math.PI / 2; r.position.set(-0.2 - i * 0.05, FY + 0.012, 0.3 + i * 0.32); s.add(r); c.trail.push(r); } c.cards = threeCards(s); },
    update(t, d, camera, c) { c.st.tick(t); const tF = A(c, ['fortschritt'], 0.5), tS = A(c, ['sichtbar'], tF + 0.5), tD = A(c, ['drei'], d - 0.8);
      const kl = out3((t - tS) * 3); c.st.aim(0, 0, lerp(0.7, 5.5, kl)); idle(c.p, t); if (t > tS) cheer(c.p, c01((t - tS) * 4) * 0.5, t); c.p.position.set(0, FY, 0);
      c.trail.forEach((r, i) => P(r, t, tS + i * 0.05, 7)); c.cards.forEach((g, i) => { P(g, t, tD + i * 0.13); g.position.y = 0.55 + Math.sin(t * 1.8 + i) * 0.03; });
      cam(camera, 0, 1.0, lerp(7.0, 7.5, ease(t / d)), 0, -0.45); void tF; },
  },
  // 6 Regel 1 „Jeden Abend einen kleinen Sieg aufschreiben. Ein Satz reicht. Zehn Liegestütze. Eine Mail, die du ewig vor dir hergeschoben hast.“
  f_r1: {
    setup(s, c) { c.st = stage(s, { ang: 0.6 }); c.tag = title2(s, 'REGEL 1', [0, 0.95, 0.4]); c.bn = bigNum(s, 1);
      c.mo = moon(WHITE); c.mo.position.set(1.3, 0.62, 0.3); s.add(c.mo); c.nb = notebook(2.3, 1.5, 'SIEGE HEUTE'); c.nb.position.set(0, -0.05, 0.4); s.add(c.nb);
      const line = (text, y) => { const g = new THREE.Group(); const tt = txt(text, { h: 0.17, glow: 3 }); g.add(tt); const ck = check(0.38, YEL, 0.03); ck.position.set(0.9, 0, 0.01); g.add(ck); g.userData.ck = ck; g.position.set(-0.05, y, 0.42); s.add(g); return g; };
      c.l1 = line('10 LIEGESTÜTZE', 0.12); c.l2 = line('DIE MAIL', -0.28); c.l1.children[0].position.x = -0.25; c.l2.children[0].position.x = -0.42;
      c.pen = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.012, 0.5, 8), basic(YEL)); c.pen.rotation.z = -0.6; s.add(c.pen);
      c.dl = dashes(-0.85, 0.85, -0.6, 0.42, GREY); s.add(c.dl); },
    update(t, d, camera, c) { c.st.tick(t); const tE = A(c, ['1', 'eins'], 0.1), tJ = A(c, ['jeden'], 0.5), tAb = A(c, ['abend'], tJ + 0.2), tSi = A(c, ['sieg'], tAb + 0.6), tSa = A(c, ['satz'], tSi + 0.9), tZ = A(c, ['zehn'], tSa + 0.5), tM = A(c, ['mail'], tZ + 0.9), tH = A(c, ['hergeschoben'], d - 0.6);
      bigGo(c.bn, c.tag, t, tE, tJ); P(c.mo, t, tAb); P(c.nb, t, tSi); P(c.dl, t, tSa);
      P(c.l1, t, tZ); P(c.l2, t, tM); c.l1.userData.ck.visible = t > tZ + 0.5; c.l2.userData.ck.visible = t > tH;
      const px = t < tZ ? lerp(-0.8, 0.8, c01((t - tSa) / 0.8)) : t < tM ? 0.95 : lerp(0.0, 0.95, c01((t - tM) / 0.6)); const py = t < tZ ? -0.6 : t < tM ? 0.12 : -0.28;
      c.pen.visible = t > tSa; c.pen.position.set(px + 0.15, py + 0.22 + Math.abs(Math.sin(t * 14)) * 0.03, 0.5);
      c.st.aim(0); stdCam(camera, t, d, -0.45); },
  },
  // 7 Regel 2 „Ein Kalender an die Wand. Jeder Tag, den du's machst, bekommt ein Kreuz. Und dann willst du die Kette nicht mehr reißen lassen.“
  f_r2: {
    setup(s, c) { c.st = stage(s, { ang: 0.6 }); c.tag = title2(s, 'REGEL 2', [0, 0.95, 0.4]); c.bn = bigNum(s, 2);
      c.cal = card(2.9, 1.85); c.cal.position.set(0, -0.2, 0.3); s.add(c.cal); c.ct = title('KALENDER', 0.09, WHITE); c.ct.position.set(0, 0.58, 0.32); s.add(c.ct);
      c.cells = []; c.xs = []; for (let i = 0; i < 28; i++) { const x = -1.17 + (i % 7) * 0.39, y = 0.32 - Math.floor(i / 7) * 0.4; const sq = new THREE.Group(); sq.add(card(0.32, 0.32, DIM, 0.012)); sq.position.set(x, y, 0.33); s.add(sq); c.cells.push(sq);
        const xm = xMark(0.24, YEL, 0.035); xm.position.set(x, y, 0.36); s.add(xm); c.xs.push(xm); }
      c.chain = []; for (let i = 0; i < 17; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.035, 0.02), basic(YEL)); s.add(r); c.chain.push(r); }
      c.h = hud(s, 'KETTE', (v) => v + (v === 1 ? ' TAG' : ' TAGE'), { h: 0.3 }); c.h.position.set(0, -1.45, 0.4); },
    update(t, d, camera, c) { c.st.tick(t); const tZ = A(c, ['2', 'zwei'], 0.1), tK = A(c, ['kalender'], 0.5), tKr = A(c, ['kreuz'], tK + 1.5), tKe = A(c, ['kette'], tKr + 1.0), tR = A(c, ['reißen', 'reissen'], d - 0.6);
      bigGo(c.bn, c.tag, t, tZ, tK); P(c.cal, t, tK); P(c.ct, t, tK + 0.1); c.cells.forEach((g, i) => P(g, t, tK + 0.15 + i * 0.012, 7));
      const n = Math.min(17, Math.floor(Math.max(0, t - tKr + 0.6) / Math.max(0.06, (tKe - tKr + 0.6) / 17))); c.xs.forEach((x, i) => { x.visible = i < n; if (x.visible) x.scale.setScalar(Math.min(1, (t - tKr) * 6 + 0.3)); });
      c.chain.forEach((r, i) => { const a = c.xs[i].position; r.position.set(a.x + 0.195, a.y, 0.37); r.visible = t > tKe + i * 0.03 && i < n && i % 7 !== 6; });
      P(c.h, t, tKr); c.h.userData.set(Math.max(1, n)); c.h.userData.color(t > tKe ? YEL : WHITE);
      const nx = c.cells[17]; const pul = t > tR ? 1 + Math.sin(t * 10) * 0.08 : 1; nx.scale.setScalar(nx.visible ? pul : 0.001); if (t > tR) nx.children[0].children.forEach((o) => o.material && o.material.color && o.material.color.setHex(RED));
      c.st.aim(0); stdCam(camera, t, d, -0.5); },
  },
  // 8 Regel 3 „Vergleich dich nicht mit dem Highlight-Video von Fremden. Vergleich dich mit dir von letzter Woche.“
  f_r3: {
    setup(s, c) { c.st = stage(s, { ang: 0.62 }); c.tag = title2(s, 'REGEL 3', [0, 0.95, 0.4]); c.bn = bigNum(s, 3);
      c.ph = phone(1.1, 1.7); c.ph.position.set(0, -0.2, 0.4); s.add(c.ph); c.hs = []; for (let i = 0; i < 3; i++) { const st = star(0.14, YEL); st.position.set(-0.3 + i * 0.3, 0.0, 0.42); s.add(st); c.hs.push(st); }
      c.ht = title('HIGHLIGHTS', 0.08, WHITE); c.ht.position.set(0, 0.35, 0.42); s.add(c.ht); c.ft = title('FREMDE', 0.08, GREY); c.ft.position.set(0, -0.5, 0.42); s.add(c.ft); c.px = xMark(1.0, RED, 0.08); c.px.position.set(0, -0.2, 0.5); s.add(c.px);
      c.a = bean(0x8a8a92); c.a.position.set(-0.85, FY, 0); s.add(c.a); c.b = bean(); c.b.position.set(0.85, FY, 0); s.add(c.b);
      c.ha = hud(s, 'LETZTE WOCHE', (v) => String(v), { h: 0.4, color: GREY }); c.ha.position.set(-0.85, 0.1, 0.3); c.hb = hud(s, 'HEUTE', (v) => String(v), { h: 0.4 }); c.hb.position.set(0.85, 0.1, 0.3);
      c.u = txt('+2', { h: 0.26, color: YEL }); c.u.position.set(0.85, 0.62, 0.3); s.add(c.u); c.lt = title('LIEGESTÜTZE', 0.08, GREY); c.lt.position.set(0, -0.32, 0.3); s.add(c.lt); },
    update(t, d, camera, c) { c.st.tick(t); const tD = A(c, ['3', 'drei'], 0.1), tV = A(c, ['vergleich'], 0.5), tH = A(c, ['highlightvideo', 'highlight'], tV + 0.7), tF = A(c, ['fremden'], tH + 0.6), tV2 = A(c, ['vergleich'], tF + 0.5, 2), tL = A(c, ['letzter'], tV2 + 0.8), tW = A(c, ['woche'], d - 0.4);
      bigGo(c.bn, c.tag, t, tD, tV); P(c.ph, t, tV + 0.1); P(c.ht, t, tH); c.hs.forEach((st, i) => P(st, t, tH + i * 0.08, 6)); P(c.ft, t, tF); P(c.px, t, tF + 0.15, 7);
      const ko = ease(c01((t - tV2) / 0.3)); if (t > tV2) for (const o of [c.ph, c.ht, c.ft, c.px, ...c.hs]) { o.scale.setScalar(Math.max(0.001, 1 - ko)); o.visible = ko < 1; }
      P(c.b, t, tV2 + 0.1); P(c.a, t, tL); idle(c.b, t); reset(c.a); idle(c.a, t + 1); c.a.userData.fig.rotation.y = 0.3; c.b.userData.fig.rotation.y = -0.3;
      P(c.ha, t, tL); c.ha.userData.set(8); P(c.hb, t, tV2 + 0.2); c.hb.userData.set(t > tW ? 10 : 8); c.hb.userData.color(t > tW ? YEL : WHITE); P(c.u, t, tW + 0.15, 6); P(c.lt, t, tL); if (t > tW) cheer(c.b, c01((t - tW) * 4), t);
      c.st.aim(t > tV2 ? 0.85 : 0); stdCam(camera, t, d, -0.45); },
  },
  // 9 „Motivation kommt nicht vor dem Fortschritt. Sie kommt danach.“ – Reihenfolge tauscht
  f_merksatz: {
    setup(s, c) { c.st = stage(s, { int: 5 }); c.m = labelCard('MOTIVATION', { th: 0.2, w: 1.9, h: 0.55 }); s.add(c.m); c.f = labelCard('FORTSCHRITT', { th: 0.2, w: 1.9, h: 0.55, color: YEL, frame: YEL }); s.add(c.f);
      c.ar = arrow(0.4, WHITE); c.ar.rotation.z = -Math.PI / 2; c.ar.position.set(0.15, 0.07, 0.45); s.add(c.ar); c.x = xMark(0.5, RED, 0.06); c.x.position.set(0.15, 0.07, 0.5); s.add(c.x); c.p = bean(); c.p.position.set(-1.45, FY, -0.9); c.p.userData.fig.rotation.y = 0.4; s.add(c.p); },
    update(t, d, camera, c) { c.st.tick(t); const tM = A(c, ['motivation'], 0.05), tN = A(c, ['nicht'], 0.6), tF = A(c, ['fortschritt'], tN + 0.5), tD = A(c, ['danach'], d - 0.5);
      P(c.m, t, 0.0); P(c.ar, t, tM + 0.2); P(c.f, t, tF); P(c.x, t, tN + 0.1, 7); if (t > tF + 0.3) c.x.visible = t < tD - 0.1;
      const k = ease(c01((t - tD + 0.15) / 0.45)); c.m.position.set(0.15 + Math.sin(k * Math.PI) * -0.6, lerp(0.55, -0.42, k), 0.4); c.f.position.set(0.15 + Math.sin(k * Math.PI) * 0.6, lerp(-0.42, 0.55, k), 0.4);
      P(c.p, t, tD); idle(c.p, t); if (t > tD) cheer(c.p, c01((t - tD - 0.2) * 4), t);
      c.st.aim(0); stdCam(camera, t, d, -0.45); },
  },
  // 10a „Speicher dir das.“
  f_save: saveShot('FÜR HEUTE ABEND', ['das']),
  // 10b „Und schreib in die Kommentare: Was war heute dein kleiner Sieg?“
  f_comment: commentShot('MEIN SIEG HEUTE:', '10 LIEGESTÜTZE ✓', ['heute'], ['sieg']),
};
