// me011 „Stay“ (Kanal motivation, ENGLISCH) – erstes Video im 2D-Flach-Look (Referenz motivation/10, Baukasten flach.js).
// Thema: Niemand hört am ersten Tag auf, sondern in der langweiligen Mitte. Fortschritt = lange flach, dann der Sprung.
// Look: schwarzer Raum, Punkt-Raster, Lichtkegel, weiße flache Figuren, Linien-Grafik; Szenen gehen nahtlos ineinander über (gleicher Raum, Figur bleibt stehen).
import * as THREE from 'three';
import { W, G, D, GROUND, flat, mesh, at, md1, back, fillRect, outline, panel, disc, ringF, seg, dashLine, dashEllipse, path, glowSpot, cone, room,
  figure, setArm, stand, walk, sag, hop, clap, type, opa, desk, monitor, editorUI, playIcon, windowF, phoneF, tile, checkF, crossF, stat, label, big, confetti,
  P, A, c01, lerp, out3, ease, txt } from './flach.js';

export const fx = { exposure: 1.0, bloom: [0.3, 0.45, 0.8], calm: true, warm: 0 };
export const sky = new Proxy({}, { get: () => 'black' });

const CY = 0.1; // Kamera-Mitte (Boden bei y = -3 liegt im unteren Viertel, oben bleibt Platz für die Untertitel)
const cam2 = (camera, x = 0, y = CY, z = 10) => { z *= 0.9; camera.position.set(x, y, z); camera.lookAt(x, y, 0); };
const drift = (camera, t, d, z0 = 10, z1 = 9.4, x = 0, y = CY) => cam2(camera, x, y, lerp(z0, z1, ease(t / d)));
const GREYF = 0x9a9aa2;
const fig = (o = {}) => figure(o);
const place = (s, p, x, y = GROUND) => { p.position.set(x, y, 0); s.add(p); return p; };

export const shots = {
  // 1a „Nobody quits on day one.“ – Figur kommt herein, DAY 1, kleiner Hüpfer
  s_day1: {
    setup(s, c) { room(s, { spots: [0] }); c.p = place(s, fig(), -3.6); c.st = at(stat('DAY', (v) => String(v), { h: 0.9 }), 0, 0.0, 0); s.add(c.st); c.st.userData.set(1); },
    update(t, d, camera, c) { const k = ease(c01(t / 0.9)); c.p.position.x = lerp(-3.6, 0, k); if (k < 1) walk(c.p, t); else { stand(c.p, t); hop(c.p, t - 0.9, c01((t - 0.95) * 3) * (t < d - 0.2 ? 1 : 0), 1.6); }
      P(c.st, t, 0.15, 6); drift(camera, t, d); },
  },
  // 1b „They quit on day forty-three.“ – Zähler rollt bis 43, Figur sackt zusammen, dreht um und geht
  s_day43: {
    setup(s, c) { const r = room(s, { spots: [0] }); c.cone = r.cones[0]; c.p = place(s, fig(), 0); c.st = at(stat('DAY', (v) => String(v), { h: 0.9 }), 0, 0.0, 0); s.add(c.st); },
    update(t, d, camera, c) { const t43 = A(c, ['forty-three.', 'forty-three', '43.', '43'], d * 0.55); const k = ease(c01(t / Math.max(0.3, t43 + 0.1)));
      c.st.userData.set(Math.max(1, Math.round(lerp(1, 43, k)))); stand(c.p, t); sag(c.p, k);
      const tw = t43 + 0.35; if (t > tw) { const w = t - tw; c.p.scale.x = -1; walk(c.p, w, 2); c.p.position.x = -w * 1.6; sag(c.p, 0.6); }
      c.cone.userData.set(lerp(0.085, 0.04, c01((t - tw) * 1.5))); drift(camera, t, d, 9.4, 9.0); },
  },
  // 2a „The start is exciting. New plan. New playlist. Day one.“ – Notizzettel, Handy mit Noten, DAY-1-Kachel
  s_start: {
    setup(s, c) { room(s, { spots: [0] }); c.p = place(s, fig(), 0);
      c.plan = panel(1.0, 1.25, { r: 0.08 }); at(c.plan, -1.75, -1.55, 0); s.add(c.plan); c.plan.add(at(label('PLAN', 0.1), 0, 0.42, 0.02));
      c.lines = [0, 1, 2].map((i) => { const g = new THREE.Group(); g.add(at(checkF(0.28, W, 0.035), -0.28, 0, 0)); g.add(at(fillRect(0.42, 0.06, 0.02, GREYF), 0.12, 0, 0)); g.position.set(0, 0.12 - i * 0.26, 0.02); c.plan.add(g); return g; });
      c.ph = at(phoneF(0.62, 1.1), 1.75, -1.5, 0); s.add(c.ph); c.ph.add(at(playIcon(0.12), 0, 0.12, 0.02)); c.bars = [0, 1, 2, 3, 4].map((i) => { const b = at(fillRect(0.06, 0.3, 0.02), -0.16 + i * 0.08, -0.22, 0.02); c.ph.add(b); return b; });
      c.notes = [0, 1, 2].map((i) => { const n = txt('♪', { h: 0.28, glow: 6 }); s.add(n); return n; });
      c.day = at(tile(1.2, 0.8, 'DAY 1'), 0, 0.15, 0); s.add(c.day); },
    update(t, d, camera, c) { const tP = A(c, ['plan.', 'plan'], 1.0), tL = A(c, ['playlist.', 'playlist'], 1.8), tD = A(c, ['Day', 'day'], 2.6);
      stand(c.p, t); setArm(c.p, lerp(-1.25, 0.5, out3((t - tD) * 3)));
      P(c.plan, t, tP - 0.1, 6); c.lines.forEach((l, i) => { l.visible = t > tP + 0.1 + i * 0.12; });
      P(c.ph, t, tL - 0.1, 6); c.bars.forEach((b, i) => { b.scale.y = 0.3 + Math.abs(Math.sin(t * 9 + i * 1.3)) * 0.9; });
      c.notes.forEach((n, i) => { const tt = t - tL - i * 0.25; n.visible = tt > 0; n.position.set(1.75 + 0.5 + i * 0.12, -1.0 + md1(tt * 0.6) * 1.2, 0.1); n.material.opacity = 1 - md1(tt * 0.6); n.material.transparent = true; });
      P(c.day, t, tD - 0.05, 6); drift(camera, t, d); },
  },
  // 2b „Everyone claps.“ – kleine Figuren klatschen, Konfetti
  s_claps: {
    setup(s, c) { room(s, { spots: [0] }); c.p = place(s, fig(), 0); c.day = at(tile(1.2, 0.8, 'DAY 1'), 0, 0.15, 0); s.add(c.day);
      c.crowd = [-2.4, -1.75, -1.1, 1.1, 1.75, 2.4].map((x, i) => { const f = place(s, fig({ c: GREYF, s: 0.62 }), x); f.scale.x = x < 0 ? 0.62 : -0.62; return f; });
      c.conf = confetti(46, { x: [-2.8, 2.8], y0: 1.2 }); s.add(c.conf); },
    update(t, d, camera, c) { hop(c.p, t, 1, 1.8); c.crowd.forEach((f, i) => { const tt = t - 0.05 * i; f.visible = tt > 0; f.scale.y = 0.62 * back(tt * 4); clap(f, t, 1, i); }); c.conf.userData.tick(t); drift(camera, t, d, 9.4, 9.0); },
  },
  // 3 „The end is exciting too. The result. The ‚how did you do it?‘“ – Podest, RESULT-Rahmen, Fragen-Blasen
  s_end: {
    setup(s, c) { room(s, { spots: [0] }); c.pod = at(panel(1.3, 0.5, { r: 0.05 }), 0, GROUND + 0.25, 0); s.add(c.pod); c.pod.add(at(txt('1', { h: 0.28, weight: 900, glow: 0 }), 0, 0, 0.02));
      c.p = place(s, fig(), 0, GROUND + 0.5);
      c.res = at(panel(1.5, 0.95, { r: 0.08 }), 0, 0.15, 0); s.add(c.res); c.res.add(at(label('RESULT', 0.09), 0, 0.3, 0.02)); c.ck = at(checkF(0.9, W, 0.07), 0, -0.08, 0.03); c.res.add(c.ck);
      c.fans = [-2.0, 2.0].map((x) => { const f = place(s, fig({ c: GREYF, s: 0.62 }), x); f.scale.x = x < 0 ? 0.62 : -0.62; return f; });
      c.bub = [-1.75, 1.75].map((x, i) => { const b = at(panel(1.4, 0.55, { r: 0.12, t: 0.028 }), x, -1.45 + i * 0.35, 0); b.add(at(txt('HOW?!', { h: 0.17, weight: 800, glow: 0 }), 0, 0, 0.02)); s.add(b); return b; }); },
    update(t, d, camera, c) { const tR = A(c, ['result.', 'result'], 1.2), tH = A(c, ['how'], 2.2); hop(c.p, t, c01((t - tR) * 3), 1.4);
      P(c.pod, t, 0.0, 6); P(c.res, t, tR - 0.1, 6); c.ck.visible = t > tR + 0.15;
      c.fans.forEach((f, i) => { f.visible = t > tH - 0.3; clap(f, t, 1, i * 2); }); c.bub.forEach((b, i) => P(b, t, tH + i * 0.15, 6)); drift(camera, t, d); },
  },
  // 4a „But in between, there's a long, boring stretch where nothing happens.“ – Zeitstrahl START … END, Kamera fährt die lange flache Mitte ab
  s_line: {
    setup(s, c) { room(s, { spots: [0, 6, 12], wide: 24 }); const y = GROUND; s.add(seg(-2.2, y, 16, y, 0.04, W));
      for (let x = -2.2; x < 16; x += 0.5) s.add(at(fillRect(0.03, 0.14, 0, G), x, y, 0));
      const st = at(label('START', 0.13), -2.2, y + 0.35, 0); s.add(st); s.add(at(disc(0.09), -2.2, y, 0.02));
      c.p = place(s, fig({ s: 0.7 }), -1.6); c.mid = label('THE MIDDLE', 0.13); s.add(c.mid); c.zero = at(stat('PROGRESS', (v) => v, { h: 0.42 }), 0, 0, 0); s.add(c.zero); c.zero.userData.set('0%'); },
    update(t, d, camera, c) { const x = lerp(-0.6, 11, ease(t / d)); walk(c.p, t, 1.6); c.p.position.x = x - 0.4; c.mid.position.set(x, GROUND - 0.4, 0.05); c.mid.visible = t > 0.4; c.zero.position.set(x, -0.4, 0.05); P(c.zero, t, A(c, ['nothing'], d * 0.6), 6);
      cam2(camera, x, CY, 9.6); },
  },
  // 4b „Same work.“ – am Tisch, Monitor, RESULTS 0, Fenster wechselt Tag/Nacht
  s_desk: {
    setup(s, c) { room(s, { spots: [0] }); c.p = place(s, fig(), -1.2); c.dk = at(desk(2.4, 1.05), 0.5, GROUND, 0); s.add(c.dk); c.mon = at(monitor(1.55, 1.0), 0.65, GROUND + 1.08, 0); s.add(c.mon);
      c.mon.userData.screen.add(editorUI(c.mon.userData.sw, c.mon.userData.sh, 5)); c.win = at(windowF(0.9, 0.9), -1.9, -0.2, 0); s.add(c.win); c.sky = at(fillRect(0.82, 0.82, 0, W, 0.0), -1.9, -0.2, -0.01); s.add(c.sky);
      c.st = at(stat('RESULTS', (v) => String(v), { h: 0.48 }), 0.65, 0.3, 0); s.add(c.st); c.st.userData.set(0); },
    update(t, d, camera, c) { type(c.p, t); c.sky.material.opacity = 0.05 + 0.25 * (0.5 + 0.5 * Math.sin(t * 7)); P(c.st, t, 0.1, 6); drift(camera, t, d, 9.6, 9.2); },
  },
  // 4c „Same mirror. Nothing new.“ – Spiegel mit grauem Spiegelbild, Benachrichtigung „0 new“
  s_mirror: {
    setup(s, c) { room(s, { spots: [0] }); c.p = place(s, fig(), -0.9); c.mir = at(outline(1.25, 2.1, 0.55, 0.04), 0.95, GROUND + 1.15, 0); s.add(c.mir);
      c.ref = place(s, fig({ c: 0x6b6b74 }), 0.95, GROUND + 0.1); c.ref.scale.set(-0.85, 0.85, 1); c.ref.position.z = -0.02; c.ref.userData.shadow.visible = false;
      c.nt = at(panel(1.6, 0.55, { r: 0.12, t: 0.028 }), -0.4, 0.05, 0); s.add(c.nt); c.nt.add(at(ringF(0.12, 0.03), -0.5, 0, 0.02)); c.nt.add(at(txt('0 NEW', { h: 0.19, weight: 800, glow: 0 }), 0.15, 0, 0.02)); },
    update(t, d, camera, c) { const tN = A(c, ['Nothing', 'nothing'], d * 0.5); stand(c.p, t); stand(c.ref, t); sag(c.p, 0.4); sag(c.ref, 0.4); P(c.mir, t, 0, 7); P(c.nt, t, tN - 0.05, 6); drift(camera, t, d, 9.2, 8.8); },
  },
  // 5 „Picture two people starting on the same day.“ – zwei Figuren, zwei Lichtkegel, DAY 1 über beiden
  s_two: {
    setup(s, c) { room(s, { spots: [-1.35, 1.35] }); c.a = place(s, fig(), -1.35); c.b = place(s, fig(), 1.35); c.b.scale.x = -1;
      c.la = at(label('A', 0.16), -1.35, GROUND - 0.4, 0); c.lb = at(label('B', 0.16), 1.35, GROUND - 0.4, 0); s.add(c.la, c.lb);
      c.st = at(stat('DAY', (v) => String(v), { h: 0.7 }), 0, 0.0, 0); s.add(c.st); c.st.userData.set(1); },
    update(t, d, camera, c) { const tT = A(c, ['two'], 0.4), tS = A(c, ['same'], d * 0.6); [c.a, c.b].forEach((f, i) => { f.visible = t > tT + i * 0.18 - 0.1; f.scale.y = back((t - tT - i * 0.18 + 0.1) * 4); stand(f, t + i); });
      c.la.visible = c.a.visible; c.lb.visible = c.b.visible; P(c.st, t, tS - 0.05, 6); drift(camera, t, d, 9.8, 9.4); },
  },
  // 6a „One needs to see progress. No results?“ – A starrt aufs Handy, Fortschrittsbalken leer, drei Nullen
  s_needs: {
    setup(s, c) { room(s, { spots: [-1.3, 1.6] }); c.a = place(s, fig(), -1.3); c.b = place(s, fig({ c: 0x55555c }), 1.6); c.b.scale.x = -1;
      c.ph = at(phoneF(0.32, 0.56), 0.55, 0.95, 0.05); c.a.userData.root.add(c.ph);
      c.bar = new THREE.Group(); c.bar.add(outline(2.6, 0.32, 0.16, 0.03)); c.fill = at(fillRect(0.2, 0.2, 0.1), -1.18, 0, 0.01); c.bar.add(c.fill); c.bar.add(at(label('PROGRESS', 0.1), 0, 0.36, 0)); at(c.bar, 0, -0.1, 0); s.add(c.bar);
      c.zs = [-0.8, 0, 0.8].map((x) => { const z = at(tile(0.62, 0.48, '0'), x, -0.95, 0); s.add(z); return z; }); },
    update(t, d, camera, c) { const tN = A(c, ['results?', 'results', 'No'], d * 0.6); stand(c.a, t); stand(c.b, t); setArm(c.a, 0.9); c.a.userData.head.position.x = 0.06;
      P(c.bar, t, 0.1, 6); c.fill.scale.x = 0.6 + 0.4 * Math.abs(Math.sin(t * 5)); c.zs.forEach((z, i) => P(z, t, tN + i * 0.12, 7)); drift(camera, t, d, 9.6, 9.2); },
  },
  // 6b „They quit, start something new, and hit the same wall a month later.“ – alter Monitor aus, Figur geht zum NEW-Monitor, Wand wächst, Rückprall
  s_restart: {
    setup(s, c) { room(s, { spots: [-1.6, 1.2] }); c.old = at(monitor(1.1, 0.75), -1.9, GROUND, 0); s.add(c.old); c.oldUI = editorUI(c.old.userData.sw, c.old.userData.sh, 2); c.old.userData.screen.add(c.oldUI);
      c.x = at(crossF(0.45, W, 0.05), 0, 0, 0.03); c.old.userData.screen.add(c.x);
      c.a = place(s, fig(), -0.9); c.new = at(panel(1.0, 0.6, { r: 0.08 }), 1.85, -1.4, 0); s.add(c.new); c.new.add(at(txt('NEW', { h: 0.24, weight: 900, glow: 0 }), 0, 0, 0.02));
      c.wall = at(fillRect(0.35, 2.4, 0.04, 0x8d8d95), 1.0, GROUND + 1.2, 0.02); s.add(c.wall); c.ml = at(label('A MONTH LATER', 0.14), 0.0, 0.35, 0); s.add(c.ml); },
    update(t, d, camera, c) { const tQ = A(c, ['quit,', 'quit'], 0.3), tS = A(c, ['start'], 0.9), tW = A(c, ['wall'], d * 0.6), tM = A(c, ['month'], tW + 0.4);
      c.oldUI.visible = t < tQ + 0.05; c.x.visible = t > tQ + 0.05; P(c.x, t, tQ, 7);
      const kw = c01((t - tS) / Math.max(0.4, tW - tS - 0.1)); const x = lerp(-0.9, 0.45, ease(kw)); c.a.position.x = x;
      if (t > tS && kw < 1) walk(c.a, t, 2.2); else stand(c.a, t); P(c.new, t, tS + 0.2, 6);
      c.wall.visible = t > tW - 0.05; c.wall.scale.y = Math.max(0.001, back((t - tW + 0.05) * 4)); c.wall.position.y = GROUND + 1.2 * c.wall.scale.y;
      if (t > tW + 0.1) { const b = c01((t - tW - 0.1) * 4); c.a.position.x = 0.45 - 0.35 * Math.sin(b * Math.PI / 2); sag(c.a, b * 0.7); }
      P(c.ml, t, tM - 0.05, 6); drift(camera, t, d); },
  },
  // 7a „The other just keeps the streak. Not because it's fun.“ – B tippt Kacheln ab, Haken füllen das Raster, DAYS zählt
  s_streak: {
    setup(s, c) { room(s, { spots: [-1.9, 0.7] }); c.b = place(s, fig(), -1.95); c.grid = at(panel(3.3, 2.1, { r: 0.08, fill: 0x101013 }), 0.55, -1.35, 0); c.grid.scale.setScalar(0.92); s.add(c.grid);
      c.cells = []; for (let i = 0; i < 20; i++) { const tl = at(tile(0.56, 0.4, null), -1.25 + (i % 5) * 0.62, 0.68 - Math.floor(i / 5) * 0.46, 0.02); const ck = at(checkF(0.42, W, 0.04), 0, 0, 0.02); tl.add(ck); tl.userData.ck = ck; c.grid.add(tl); c.cells.push(tl); }
      c.st = at(stat('DAYS', (v) => String(v), { h: 0.5 }), -1.6, 0.15, 0); s.add(c.st); c.fun = at(new THREE.Group(), 0.55, 0.3, 0); s.add(c.fun);
      c.fun.add(txt('FUN?', { h: 0.26, weight: 900, glow: 0 })); c.fx = at(crossF(0.55, W, 0.05), 0, 0, 0.03); c.fun.add(c.fx); },
    update(t, d, camera, c) { const tF = A(c, ['fun.', 'fun'], d * 0.75); const n = Math.floor(c01(t / (d * 0.95)) * 20); c.st.userData.set(Math.max(1, Math.round(lerp(1, 43, c01(t / (d * 0.95)))))); P(c.st, t, 0.05, 6);
      c.cells.forEach((tl, i) => { tl.userData.ck.visible = i < n; tl.scale.setScalar(i === n - 1 ? 1 + 0.15 * c01(1 - md1(t * 4)) : 1); }); setArm(c.b, 0.35 + Math.sin(t * 8) * 0.12); stand(c.b, t);
      P(c.fun, t, tF - 0.1, 6); c.fx.visible = t > tF + 0.25; drift(camera, t, d, 9.6, 9.3); },
  },
  // 7b „Because it's Tuesday.“ – Kalenderblatt TUESDAY, Haken zeichnet sich
  s_tuesday: {
    setup(s, c) { room(s, { spots: [0] }); c.b = place(s, fig(), -1.6); c.cal = at(panel(2.3, 1.7, { r: 0.1 }), 0.75, -1.1, 0); s.add(c.cal);
      c.cal.add(at(fillRect(2.22, 0.36, 0.06, 0x3a3a42), 0, 0.65, 0.01)); c.cal.add(at(txt('TUESDAY', { h: 0.2, weight: 900, glow: 0 }), 0, 0.65, 0.02));
      c.ck = path([[-0.45, -0.15], [-0.1, -0.5], [0.55, 0.25]], { t: 0.11 }); c.ck.position.z = 0.03; c.cal.add(c.ck); },
    update(t, d, camera, c) { const tT = A(c, ['Tuesday.', 'Tuesday'], 0.5); stand(c.b, t); setArm(c.b, lerp(-1.25, 0.3, out3((t - tT) * 3)));
      P(c.cal, t, 0.0, 6); c.ck.userData.draw(c01((t - tT - 0.1) * 2.5)); drift(camera, t, d, 9.6, 9.0); },
  },
  // 8a „Here's what nobody draws on the chart: progress isn't a line.“ – Achsen, gerade Linie zeichnet sich, wird durchgestrichen
  s_chart: {
    setup(s, c) { room(s, { spots: [0], floor: false }); c.ax = new THREE.Group(); c.ax.add(seg(-2.4, -2.7, -2.4, 0.5, 0.04)); c.ax.add(seg(-2.4, -2.7, 2.5, -2.7, 0.04)); s.add(c.ax);
      c.ax.add(at(label('PROGRESS', 0.11), -1.75, 0.65, 0)); c.ax.add(at(label('TIME', 0.11), 2.2, -2.95, 0));
      c.ln = path([[-2.4, -2.7], [2.3, 0.3]], { t: 0.05 }); s.add(c.ln); c.x = at(crossF(1.0, W, 0.08), 0, -1.2, 0.05); s.add(c.x); c.tag = at(label('WHAT YOU EXPECT', 0.12), -1.3, -1.4, 0); s.add(c.tag); },
    update(t, d, camera, c) { const tP = A(c, ['progress'], d * 0.4), tL = A(c, ['line.', 'line'], d * 0.8); P(c.ax, t, 0, 6); c.ln.userData.draw(c01((t - tP + 0.2) / 0.7));
      c.tag.visible = t > tP + 0.3; c.x.visible = t > tL; P(c.x, t, tL, 7); if (t > tL) opa(c.ln, 0.35); drift(camera, t, d, 9.8, 9.5); },
  },
  // 8b „It's a long, flat stretch. Then a jump.“ – Zickzack flach, dann steile Kurve; kleine Figur reitet auf der Spitze
  s_real: {
    setup(s, c) { room(s, { spots: [1.5], floor: false }); s.add(seg(-2.4, -2.7, -2.4, 0.5, 0.04)); s.add(seg(-2.4, -2.7, 2.5, -2.7, 0.04));
      const pts = []; for (let i = 0; i <= 10; i++) { const x = -2.4 + i * 0.36; pts.push([x, -2.6 + (i % 2 ? 0.12 : 0)]); } for (let i = 1; i <= 18; i++) { const k = i / 18; pts.push([1.2 + k * 1.15, -2.6 + Math.pow(k, 2.6) * 3.1]); }
      c.cv = path(pts, { t: 0.05 }); s.add(c.cv); c.nflat = 11 / pts.length; c.dot = glowSpot(0.5, 0.5); s.add(c.dot); c.f = fig({ s: 0.3 }); s.add(c.f); c.f.userData.shadow.visible = false;
      c.st = at(stat('SKILL', (v) => v, { h: 0.4 }), -1.0, -0.2, 0); s.add(c.st); },
    update(t, d, camera, c) { const tJ = A(c, ['jump.', 'jump'], d * 0.75); const L = c.cv.userData.len; const kf = c01(t / Math.max(0.5, tJ - 0.1)) * c.nflat; const kj = c01((t - tJ + 0.1) / 0.6);
      const k = t < tJ - 0.1 ? kf : c.nflat + (1 - c.nflat) * ease(kj); c.cv.userData.draw(k); const [x, y] = c.cv.userData.tip(k); c.dot.position.set(x, y, 0.1); c.f.position.set(x, y + 0.02, 0.05);
      if (kj > 0 && kj < 1) hop(c.f, t, 0.5); else stand(c.f, t); c.st.userData.set(k <= c.nflat + 0.01 ? 'FLAT' : 'JUMP'); P(c.st, t, 0.1, 6);
      drift(camera, t, d, 9.6, 9.3); },
  },
  // 9 „The flat part isn't failure. It's where the jump gets built.“ – FAILURE? durchgestrichen, Bausteine stapeln sich unter dem Sprung
  s_built: {
    setup(s, c) { room(s, { spots: [0.5], floor: false }); s.add(seg(-2.4, -2.7, -2.4, 0.5, 0.04)); s.add(seg(-2.4, -2.7, 2.5, -2.7, 0.04));
      const pts = []; for (let i = 0; i <= 10; i++) pts.push([-2.4 + i * 0.36, -2.6 + (i % 2 ? 0.12 : 0)]); for (let i = 1; i <= 18; i++) { const k = i / 18; pts.push([1.2 + k * 1.15, -2.6 + Math.pow(k, 2.6) * 3.1]); }
      c.cv = path(pts, { t: 0.05 }); s.add(c.cv); c.cv.userData.draw(1); c.hl = at(fillRect(3.7, 0.5, 0.2, W, 0.0), -0.6, -2.5, -0.02); s.add(c.hl);
      c.fail = at(new THREE.Group(), -0.6, 0.25, 0); c.fail.add(txt('FAILURE?', { h: 0.26, weight: 900, glow: 0 })); c.fx = at(seg(-0.85, 0, 0.85, 0, 0.06), 0, 0, 0.02); c.fail.add(c.fx); s.add(c.fail);
      c.bricks = []; let i = 0; for (let col = 0; col < 6; col++) { const x = -2.1 + col * 0.6; for (let r = 0; r <= col; r++) { const b = at(fillRect(0.52, 0.2, 0.03, i % 2 ? 0xd9d9df : W), x, -2.55 + 0.05 + r * 0.24 + 0.24, 0.01); b.visible = false; s.add(b); c.bricks.push({ b, k: i++ }); } } },
    update(t, d, camera, c) { const tF = A(c, ['failure.', 'failure'], 0.9), tB = A(c, ['built.', 'built', 'jump'], d * 0.7); c.hl.material.opacity = 0.08 + 0.05 * Math.sin(t * 4);
      P(c.fail, t, tF - 0.4, 6); c.fx.visible = t > tF + 0.15; c.fx.scale.x = Math.max(0.001, out3((t - tF - 0.15) * 4)); const n = c.bricks.length;
      c.bricks.forEach(({ b, k }) => { const tt = t - (tF + 0.5) - k * ((tB - tF) / n); b.visible = tt > 0; b.scale.y = Math.max(0.001, back(tt * 6)); }); drift(camera, t, d, 9.6, 9.4); },
  },
  // 10 „So if your middle feels boring, good. You're exactly where everyone else quits.“ – Zeitstrahl am Boden, YOU ARE HERE, die anderen drehen in der Mitte um
  s_here: {
    setup(s, c) { room(s, { spots: [0] }); s.add(at(label('START', 0.12), -2.0, GROUND - 0.35, 0)); s.add(at(label('END', 0.12), 2.05, GROUND - 0.35, 0)); s.add(at(disc(0.08), -2.0, GROUND, 0.02)); s.add(at(disc(0.08), 2.05, GROUND, 0.02));
      c.me = place(s, fig({ s: 0.75 }), 0); c.pin = new THREE.Group(); c.pin.add(at(panel(1.7, 0.45, { r: 0.12, t: 0.028 }), 0, 0, 0)); c.pin.add(at(txt('YOU ARE HERE', { h: 0.15, weight: 800, glow: 0 }), 0, 0, 0.02));
      c.pin.add(seg(0, -0.24, 0, -0.62, 0.03)); at(c.pin, 0, GROUND + 2.05, 0); s.add(c.pin);
      c.oth = [0, 1, 2, 3, 4, 5].map((i) => { const f = place(s, fig({ c: GREYF, s: 0.5 }), -2.6); return f; }); },
    update(t, d, camera, c) { const tM = A(c, ['middle'], 0.5), tQ = A(c, ['quits.', 'quits'], d - 0.6); stand(c.me, t); P(c.pin, t, tM - 0.1, 6);
      c.oth.forEach((f, i) => { const st = i * 0.42; const tt = t - st; const turnX = -0.75 + (i % 3) * 0.18; const walkT = 1.1; if (tt < 0) { f.visible = false; return; } f.visible = true;
        if (tt < walkT) { f.scale.x = 0.5; f.position.x = lerp(-2.6, turnX, tt / walkT); walk(f, tt, 2.4); opa(f, 1); }
        else { f.scale.x = -0.5; const w = tt - walkT; f.position.x = turnX - w * 1.4; walk(f, w, 2.4); sag(f, 0.5); opa(f, c01(1 - w * 0.9)); } });
 drift(camera, t, d, 9.8, 9.4); },
  },
  // 11 „Stay.“ – nur sie bleibt, Lichtkegel wird hell, der Weg nach rechts leuchtet auf
  s_stay: {
    setup(s, c) { const r = room(s, { spots: [0] }); c.cone = r.cones[0]; c.p = place(s, fig(), 0); c.road = path([[0.4, GROUND], [3.2, GROUND]], { t: 0.05 }); c.road.position.z = 0.03; s.add(c.road);
      c.halo = at(glowSpot(2.2, 0), 0, GROUND + 0.9, -0.3); s.add(c.halo);  },
    update(t, d, camera, c) { const k = out3(t / 0.5); stand(c.p, t); c.cone.userData.set(lerp(0.085, 0.24, k)); c.halo.material.opacity = 0.14 * k; c.road.userData.draw(c01(t / (d * 0.8)));
      drift(camera, t, d, 9.0, 8.3); },
  },
  // 12a „Save this for the day you want to quit.“ – Lesezeichen füllt sich
  s_save: {
    setup(s, c) { room(s, { spots: [0] }); c.p = place(s, fig(), -1.5); const sh = new THREE.Shape(); sh.moveTo(-0.5, 0.7); sh.lineTo(0.5, 0.7); sh.lineTo(0.5, -0.7); sh.lineTo(0, -0.35); sh.lineTo(-0.5, -0.7); sh.lineTo(-0.5, 0.7);
      c.bm = new THREE.Group(); const pts = [[-0.5, 0.7], [0.5, 0.7], [0.5, -0.7], [0, -0.35], [-0.5, -0.7], [-0.5, 0.7]]; for (let i = 1; i < pts.length; i++) c.bm.add(seg(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], 0.05));
      c.fill = mesh(new THREE.ShapeGeometry(sh), W); c.fill.position.z = -0.01; c.bm.add(c.fill); at(c.bm, 0.8, -1.3, 0); s.add(c.bm); c.lb = at(label('SAVE', 0.16), 0.8, -2.35, 0); s.add(c.lb); },
    update(t, d, camera, c) { const tS = A(c, ['Save'], 0.1); stand(c.p, t); setArm(c.p, lerp(-1.25, 0.2, out3((t - tS) * 3))); P(c.bm, t, tS - 0.05, 6); c.fill.visible = t > tS + 0.45;
      c.fill.scale.y = Math.max(0.001, out3((t - tS - 0.45) * 3)); c.lb.visible = t > tS + 0.3; drift(camera, t, d, 9.6, 9.2); },
  },
  // 12b „And tell me: what are you in the middle of right now?“ – Kommentar-Blase tippt sich
  s_comment: {
    setup(s, c) { room(s, { spots: [-1.6] }); c.p = place(s, fig(), -1.6); c.bub = at(panel(3.2, 1.0, { r: 0.18 }), 0.65, -0.95, 0); s.add(c.bub);
      c.bub.add(seg(-0.9, -0.5, -1.2, -0.85, 0.035));
      const ws = ["I'm", 'in', 'the', 'middle', 'of', '…']; c.txt = ws.map((_, i) => { const m = txt(ws.slice(0, i + 1).join(' '), { h: 0.2, weight: 700, glow: 0 }); m.position.set(0, 0, 0.02); m.visible = false; c.bub.add(m); return m; });
      c.caret = at(fillRect(0.03, 0.26, 0), 1.25, 0, 0.02); c.bub.add(c.caret); c.cm = at(label('COMMENT BELOW', 0.12), 0.65, -1.85, 0); s.add(c.cm); },
    update(t, d, camera, c) { const tW = A(c, ['what'], 0.6); stand(c.p, t); setArm(c.p, lerp(-1.25, 0.15, out3((t - tW) * 3))); P(c.bub, t, 0.05, 6);
      const n = Math.min(c.txt.length, Math.floor((t - tW) / 0.22) + 1); c.txt.forEach((m, i) => { m.visible = i === n - 1; }); c.caret.position.x = n > 0 ? c.txt[n - 1].geometry.parameters.width / 2 - 0.03 : 0;
      c.caret.visible = md1(t * 2) < 0.5; P(c.cm, t, tW + 1.0, 6); drift(camera, t, d, 9.4, 9.0); },
  },
};
