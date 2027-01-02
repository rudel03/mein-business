import { THREE, group, box, rbox, cyl, ball, mesh, glow, gold, halo, decal, rng, S, prog, lerp, clamp, outBack } from '../core.js';
import { phil, mood } from '../phil.js';
import { bear, pose } from '../animals.js';
// Aufzug im Schacht: Kabine x ±1,7 · y 0–3,5 · z −1,2…1,0 (vorn offen). Tür hinten Mitte, darüber drei sprechende Knöpfe.
// Aussagen: ROT „ich öffne“, BLAU „ich nicht“, GRÜN „Rot nicht“; genau eine wahr → nur BLAU möglich (check_logic.py).
const C0 = 23.0, BX = [-.64, 0, .64], BY = 2.95, COL = [0xe23a34, 0x2577e0, 0x27a04a], FL = 3.9;
// Wahr/Lüge je Annahme (Rot, Blau, Grün öffnet)
const W = [[1, 1, 0], [0, 1, 1], [0, 0, 1]], P0 = [36.0, 40.75, 44.5], P1 = [40.7, 44.45, 48.0], SAY = [[36.9, 37.6, 38.3], [43.0, 41.9, 42.4], [45.6, 46.0, 46.4]];
export function build(E) {
  const { scene } = E, r = rng(12); scene.background = new THREE.Color(0x141a33); scene.fog = new THREE.Fog(0x141a33, 14, 30);
  // Schacht (läuft beim Absturz nach oben)
  const sh = group(0, 0, 0, scene); for (let n = -3; n < 5; n++) { const f = group(0, n * FL, 0, sh);
    [-1, 1].forEach(s => { for (let k = 0; k < 9; k++) for (let j = 0; j < 3; j++) box(.62, .38, .5, [0xc4613f, 0xb75538, 0xd06f4a][Math.floor(r() * 3)], s * (2.35 + j * .66 + (k % 2) * .14), .2 + k * .42, -.1, f, { cast: false }); box(2.4, 3.9, .3, 0x5f3440, s * 3.2, 1.95, -.3, f, { cast: false }); rbox(2.6, .26, 1.1, .04, 0xe9d3a6, s * 3.25, -.05, .1, f); const sg = group(s * 2.62, 1.9, .2, f); rbox(.72, .72, .08, .04, 0xffc23d, 0, 0, 0, sg); decal(String(7 + n), .6, .6, 0, 0, .05, sg, { fg: '#17152a', size: 150 }); });
    [-1, 1].forEach(s => box(.1, FL, .1, 0x8592b5, s * 1.93, FL / 2, -.9, f, { cast: false })); box(4.2, .14, .2, 0x49557f, 0, 0, -2.9, f, { cast: false }); box(4.4, FL, .1, 0x2b3560, 0, FL / 2, -3.3, f, { cast: false }); }
  // Kabine
  const C = group(0, 0, 0, scene), wood = 0xb9774a, metal = 0xf0dcb4; rbox(3.6, .2, 2.4, .05, 0x5b678f, 0, -.1, -.1, C); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) box(.56, .02, .54, (i + j) % 2 ? 0xf5e3c0 : 0xc9475a, -1.41 + i * .565, .01, -.93 + j * .55, C, { cast: false });
  [-1, 1].forEach(s => { rbox(.12, 3.5, 2.3, .03, 0x9a5f3c, s * 1.75, 1.75, -.1, C); for (let k = 0; k < 3; k++) rbox(.04, 2.9, .62, .02, 0xcf8c58, s * 1.68, 1.75, -.82 + k * .7, C, { cast: false }); rbox(.96, 3.5, .1, .03, wood, s * 1.24, 1.75, -1.2, C); rbox(.7, 1.1, .05, .03, 0xd99a63, s * 1.24, .75, -1.13, C, { cast: false }); rbox(.7, 1.5, .05, .03, 0xd99a63, s * 1.24, 2.3, -1.13, C, { cast: false }); cyl(.04, .04, .8, 8, gold(), s * 1.24, 1.42, -1.03, C, { r: [0, 0, Math.PI / 2] }); rbox(.12, 3.6, .14, .03, metal, s * 1.75, 1.75, 1.05, C); });
  box(1.6, 1.3, .1, wood, 0, 2.86, -1.2, C); rbox(2.1, .74, .1, .05, 0x38456f, 0, BY, -1.13, C); rbox(3.7, .22, 2.4, .05, 0x5b678f, 0, 3.6, -.1, C); rbox(3.7, .26, .14, .04, metal, 0, 3.55, 1.05, C); [-1, 1].forEach(s => rbox(.1, 2.24, .16, .03, metal, s * .78, 1.12, -1.12, C)); rbox(1.66, .1, .16, .03, metal, 0, 2.25, -1.12, C);
  const lampM = new THREE.MeshLambertMaterial({ color: 0xfff0c0, emissive: 0xffe2a0, emissiveIntensity: 1 }); rbox(1.7, .07, .8, .03, lampM, 0, 3.47, .1, C, { cast: false });
  const doors = [-1, 1].map(s => { const d = group(0, 0, -1.2, C); rbox(.72, 2.2, .07, .02, 0x9fb0d6, s * .36, 1.1, 0, d); rbox(.5, 1.85, .03, .02, 0xbccaea, s * .36, 1.1, .04, d, { cast: false }); box(.03, 2.1, .03, 0x4d5a86, s * .02, 1.1, .05, d, { cast: false }); return d; });
  // Etage hinter der Tür: noch mehr Bären
  const land = group(0, 0, -1.3, C); box(3.4, .1, 3, 0xe8c27a, 0, -.05, -1.6, land, { cast: false }); box(3.4, 3, .1, 0x3fa39a, 0, 1.5, -2.6, land, { cast: false }); const LB = [[-.36, -.65, .8], [.38, -.6, .8], [.02, -1.45, .92]].map(([x, z, s], i) => { const b = bear(); b.g.position.set(x, 0, z); b.g.scale.setScalar(s); land.add(b.g); return b; }); const ll = new THREE.PointLight(0xffe0b0, 9, 6); ll.position.set(0, 2.3, .1); land.add(ll);
  // Dach, Rolle, Seile
  rbox(1.0, .22, .5, .05, 0xffc23d, 0, 3.82, -.1, C); cyl(.32, .32, .16, 16, 0x8592b5, 0, 4.1, -.1, C, { r: [Math.PI / 2, 0, 0] });
  const rope = x => { const g = group(x, 4.1, -.1, scene); cyl(.055, .055, 14, 7, 0xd9dff0, 0, 7, 0, g); for (let k = 0; k < 40; k++) box(.13, .035, .13, 0x8d98bd, 0, .2 + k * .34, 0, g, { r: [0, 0, .5], cast: false }); return g; }, R1 = rope(-.26), R2 = rope(.26), segs = [...Array(12)].map(() => cyl(.055, .055, .3, 7, 0xd9dff0, 0, 0, 0, C)), fray = [...Array(7)].map((_, i) => cyl(.014, .014, .3, 4, 0xf4f6ff, 0, 0, 0, R1, { cast: false })), sparks = [...Array(16)].map(() => mesh(new THREE.OctahedronGeometry(.06), glow(0xffc850, 1.2), 0, 0, 0, scene, { cast: false }));
  // Knöpfe mit Gesicht
  const B = BX.map((x, i) => { const g = group(x, BY, -1.06, C), A = { g }; cyl(.3, .3, .06, 24, metal, 0, 0, 0, g, { r: [Math.PI / 2, 0, 0] }); const f = A.f = group(0, 0, .05, g); cyl(.24, .26, .14, 24, COL[i], 0, 0, .05, f, { r: [Math.PI / 2, 0, 0] });
    A.eyes = [-1, 1].map(s => { const e = group(s * .09, .07, .13, f); ball(.066, 0xfffaf0, 0, 0, 0, e, { s: [1, 1, .4], cast: false }); const p = ball(.034, 0x17152a, 0, 0, .025, e, { s: [1, 1, .4], cast: false }); e.userData.p = p; return e; }); A.brows = [-1, 1].map(s => rbox(.11, .028, .03, .01, 0x17152a, s * .09, .165, .13, f, { cast: false }));
    A.mouth = ball(.07, 0x3a1020, 0, -.115, .115, f, { s: [1, .3, .3], cast: false }); A.nose = group(0, -.015, .13, f); mesh(new THREE.ConeGeometry(.034, 1, 8), 0xffb98a, 0, .5, 0, A.nose, { cast: false }); A.nose.rotation.set(1.15, 0, i === 0 ? .55 : i === 2 ? -.55 : .35); A.h = halo([0xff6a5a, 0x5aa8ff, 0x5fe080][i], 1.3, 0, 0, .1, g, 0); return A; });
  const bb = bear(); C.add(bb.g); const Ph = phil(); C.add(Ph.g); const aL = Ph.armL, aR = Ph.armR;
  const cutlery = (arm, fork) => { const g = group(0, -.5, .02, arm); cyl(.035, .03, .34, 7, 0xe8604c, 0, -.12, 0, g); if (fork) { box(.2, .05, .04, 0xeef2ff, 0, -.32, 0, g); [-1, 0, 1].forEach(s => box(.035, .24, .035, 0xeef2ff, s * .08, -.45, 0, g)); } else rbox(.1, .42, .03, .012, 0xeef2ff, .02, -.48, 0, g); return g; };
  cutlery(bb.armL, 1); cutlery(bb.armR, 0); LB.forEach(b => { cutlery(b.armL, 1); cutlery(b.armR, 0); }); const drool = [...Array(4)].map(() => mesh(new THREE.OctahedronGeometry(.05), glow(0x8fdcff, .5), 0, 0, 0, bb.head, { s: [.8, 1.5, .8], cast: false }));
  return t => {
    E.light({ sun: 0xffe8c6, si: 2.2, from: [-3, 7, 11], to: [0, 1.4, 0], sky: 0xfff0e0, ground: 0x8c86c0, hi: 1.75, r: 7 });
    // Absturz 3,75–4,45, kleiner Ruck beim „drop“, Schwanken
    const fall = prog(t, 3.75, 4.4), sn = t > 3.72 && t < 52.65, jo = prog(t, 8.75, 9.3), shake = t > 4.4 && t < 5.1 ? Math.exp(-(t - 4.4) * 7) * Math.sin((t - 4.4) * 38) : 0, j2 = Math.sin(jo * Math.PI);
    sh.position.y = t >= 52.65 ? 0 : FL * fall * fall + (jo > 0 ? FL * jo * jo : 0); const tl = sn ? .055 * S(t, 3.72, 3.95) : 0;
    C.position.y = -.35 * Math.sin(fall * Math.PI) + shake * .16 - .3 * j2; C.rotation.z = tl + (sn ? .018 : .03) * Math.sin(t * (sn ? 1.7 : 5)) + shake * .04 + .03 * j2 * Math.sin(t * 40); lampM.emissiveIntensity = (t > 3.7 && t < 5.2 || t > 8.7 && t < 9.4) && Math.sin(t * 57) > .1 ? .15 : 1;
    // Seile
    R1.position.y = 4.1 + C.position.y; const br = sn ? S(t, 3.72, 4.2) : 0; R2.position.y = 4.1 + br * 9; R2.rotation.z = br ? Math.sin(t * 20) * .08 * (1 - br) : 0; segs.forEach((q, i) => { q.visible = sn; const k = Math.min(1, (t - 3.72) * 2.2), a = i * .55 + (1 - k) * 0, x = .26 + k * (.12 * i * Math.cos(i * .4 + Math.sin(t * 5) * .1)), y = 4.15 + i * .28 * (1 - k) + k * (.25 + .28 * Math.sin(i * .5)); q.position.set(x, y, -.1); q.rotation.z = k * (-1.2 + i * .28); });
    fray.forEach((q, i) => { q.visible = sn; const a = i * .9; q.position.set(Math.cos(a) * .1, .75 + i * .06, Math.sin(a) * .1); q.rotation.set(Math.sin(a) * .8, 0, -Math.cos(a) * (.8 + .3 * Math.sin(t * 9 + i))); });
    sparks.forEach((q, i) => { const s0 = i < 10 ? 3.74 : 8.9, u = t - s0; q.visible = u > 0 && u < .7; const a = i * 2.4; q.position.set(.2 + Math.cos(a) * u * 2.6, 4.6 + Math.sin(a) * u * 2 + 1.2 * u - 4 * u * u, .2 + u); q.rotation.set(t * 9, t * 7, 0); });
    // Phil
    const near = t < 3.5 || t >= 52.65, air = Math.sin(fall * Math.PI) * .75 + j2 * .7; let x = near ? -.5 : -1.02, z = near ? .25 : .15, y = air, ry = near ? .25 : .2, m = {}, arms = null, D = 13;
    if (t < 3.5 || t >= 52.65) { m = { panic: 1, lx: .9 + .1 * Math.sin(t * 9), turn: .15 }; x += Math.sin(t * 27) * .012; }
    else if (t < 5.2) m = { panic: 1, ly: -.6 };
    else if (t < 7.2) m = { lx: .5, ly: .9, nod: -.3, panic: .25 };
    else if (t < 8.6) m = { joy: S(t, 7.3, 7.5), lx: .6, turn: .35 };
    else if (t < 10.3) m = { panic: 1, ly: -.8 };
    else if (t < 17.5) { m = { lx: .6, ly: .9, nod: -.3, turn: .4, tilt: Math.sin(t * 2) * .1 }; arms = 'chin'; }
    else if (t < 20.5) m = { panic: S(t, 18.0, 18.3), lx: .3, ly: .6 };
    else if (t < C0) { m = { lx: Math.sin(t * 5), ly: .7, nod: -.15 }; arms = 'chin'; }
    else if (t < 33.1) { const u = t - C0, p = S(u, 2.9, 3.1) * (1 - S(u, 5.0, 5.2)) + S(u, 7.8, 8), s = S(u, 5.2, 5.4) * (1 - S(u, 7.7, 7.9)); m = { panic: Math.min(1, p), sad: s, lx: u < 2.9 ? Math.sin(t * 4) * .5 : .7, ly: u < 2.9 ? -.6 : .2, turn: s ? 0 : .15 }; arms = u < 2.9 ? 'count' : null; x += -.14 * S(u, 3, 3.4) * (1 - S(u, 5.2, 6)); y += p > .5 ? Math.abs(Math.sin(t * 12)) * .05 : 0; }
    else if (t < 36) { const k = S(t, 33.9, 34.5); x = lerp(-1.02, -.55, k); z = lerp(.15, -.35, k); m = { ly: 1, lx: .6, nod: -.35, brow: -.3, turn: .3 }; ry = .4; arms = 'point'; }
    else if (t < 47.75) { x = -.62; z = -.25; m = { lx: .6, ly: .9, nod: -.3, turn: .35, tilt: Math.sin(t * 2.3) * .12 }; arms = 'count'; if (t > 44.5) { m.joy = S(t, 47.0, 47.3); if (m.joy) arms = null; } }
    else if (t < 48.45) { const u = prog(t, 47.75, 48.3), k = S(t, 47.7, 48.0); x = lerp(-.62, 0, k); z = lerp(-.25, -.5, k); y = Math.sin(u * Math.PI) * 1.35; ry = Math.PI * k; m = { joy: 1 }; }
    else { const k = S(t, 48.5, 48.95), tu = S(t, 49.65, 49.9), sl = t > 51.6; x = lerp(0, -.86, S(t, 48.4, 48.8)); z = lerp(-.5, .1, k); ry = lerp(Math.PI, 2.2, k); ry = lerp(ry, .35, tu); const pr = S(t, 49.5, 49.65); m = { joy: 1 - pr, panic: pr, lx: .8 }; y = pr * (1 - tu) * .3; if (sl) { const u = prog(t, 51.75, 52.25), q = S(t, 51.65, 51.95) * (1 - S(t, 52.2, 52.5)); x = lerp(-.86, -.35, q); z = lerp(.1, -.55, q); y = Math.sin(u * Math.PI) * 1.3; ry = lerp(.35, Math.PI, q); m = { joy: 1 }; } }
    Ph.g.position.set(x, y, z); Ph.g.rotation.set(0, ry, near ? .06 : 0); mood(Ph, t, m); const f = (A, a, b, c) => A.rotation.set(a, b, c), w1 = Math.sin(t * D);
    if (near) f(aR, -1.35 + .1 * w1, 0, .35); if (arms === 'chin') { f(aL, -2.25, 0, .55 + .06 * w1); f(aR, -.6, 0, -.3); } if (arms === 'count') { f(aL, -1.5 + .15 * w1, 0, .28); f(aR, -1.5 - .15 * w1, 0, -.28); } if (arms === 'point') { f(aR, -2.7 + .06 * w1, 0, -.15); f(aL, -.3, 0, -.3); }
    // Bär
    let bx = near ? .5 : 1.05, bz = near ? 0 : -.1, by = air * .7, bry = near ? -.5 : -.35, bp = { ph: .4, lx: -.8 }; const lick = Math.sin(t * 8);
    if (near) { bp = { ph: .4, lx: -.9, wide: 1.2, brow: .3, turn: -.35, tilt: .1 + .05 * lick, talk: 1, lax: -1.2 - .15 * Math.sin(t * 7), laz: .15, rax: -1.9 - .2 * Math.sin(t * 7), raz: .25 }; bz += .1 * Math.sin(t * 3); }
    else if (t < 5.2) bp = { ph: .4, wide: 1.4, ly: -.7, lax: -2.4, rax: -2.4, laz: .5, raz: .5, brow: -.4 };
    else if (t < 10.3) bp = { ph: .4, lx: -.8, wide: 1 + .35 * j2, lax: -1.3 - j2, rax: -1.3 - j2, laz: .1, raz: .3 };
    else if (t < 20.5) bp = { ph: .4, lx: -.4, ly: .8, nod: -.2, lax: -.5, rax: -.5, tilt: .1 * Math.sin(t * 2.6) };
    else if (t < 33.1) { const u = Math.max(0, t - C0), a = S(u, 2.2, 3.0) * (1 - S(u, 5.0, 5.6)), e = S(u, 5.8, 6.1); bx -= .28 * a; bp = { ph: .4, lx: -.9, brow: .25 * a, turn: -.35, tilt: .06 * lick * a, talk: a > .5 || e > .5, lax: lerp(-.7, -1.45, a) - .25 * Math.abs(Math.sin(t * 6)) * (1 - a), laz: .15 + .2 * a, rax: -1.1 - .3 * Math.abs(Math.cos(t * 6)), raz: .1 }; }
    else if (t < 48.4) bx = 1.0, bz = -.45, bp = { ph: .4, lx: -.6, ly: .8, nod: -.2, lax: -.6, rax: -.6, tilt: .12 * Math.sin(t * 2.2), brow: -.2 };
    else { const wv = S(t, 49.7, 49.9); bp = { ph: .4, lx: -.8, turn: -.5, joy: 1, lax: -1.2, rax: lerp(-.5, -2.7, wv), raz: .2 + .3 * wv * Math.sin(t * 10), talk: wv, wide: 1.15 }; }
    bb.g.position.set(bx, by, bz); bb.g.rotation.y = bry; pose(bb, t, bp); drool.forEach((d, i) => { const u = (t * 1.3 + i / 4) % 1; d.visible = near || t > C0 + 2.2 && t < C0 + 5.4; d.position.set(-.08 + (i % 2) * .16, -.02 - u * .55, .52); });
    // Knöpfe
    const cur = P0.findIndex((a, i) => t >= a && t < P1[i]);
    B.forEach((A, i) => { const pop = t < 5.2 ? 1 : outBack(prog(t, 5.3 + i * .16, 5.6 + i * .16)), T0 = [10.4, 12.95, 14.9][i], T1 = [12.85, 14.75, 17.4][i], talk = t > T0 && t < T1; let no = 0, glowk = 0, hop = 0, sad = 0, lx = Math.sin(t * 1.7 + i * 2) * .5, ly = -.3, pr = 0;
      if (talk) { glowk = .75; hop = Math.abs(Math.sin(t * 9)) * .05; lx = i === 2 ? -1 : 0; }
      else if (t > 10.4 && t < 17.4) lx = Math.sign((t < 12.9 ? 0 : t < 14.85 ? 1 : 2) - i);
      if (t > 14.9 && t < 17.4 && i === 0) sad = 1;
      if (t > 17.5 && t < 20.5) { lx = Math.sin(t * 7 + i * 2.1); hop = Math.abs(Math.sin(t * 8 + i)) * .03; }
      if (t > 33.1 && t < 36 && i === 1) { glowk = .8 * S(t, 33.2, 33.5); hop = .06 * Math.abs(Math.sin(t * 8)); }
      if (cur >= 0) { const k = S(t, SAY[cur][i], SAY[cur][i] + .25); if (W[cur][i]) { hop = k * Math.abs(Math.sin(t * 9)) * .05; glowk = .7 * k; } else { no = k; sad = k; } if (i === cur) glowk = Math.max(glowk, .5 + .3 * Math.sin(t * 8)); }
      if (t >= 48 && t < 52.65) { no = i < 2 ? 1 : 0; pr = i === 1 ? S(t, 47.95, 48.05) * (1 - S(t, 51.9, 52.0)) : i === 0 ? S(t, 51.95, 52.05) : 0; if (i === 1) glowk = .9 * pr; }
      A.g.scale.setScalar(Math.max(.01, pop) * (1 + (talk ? .16 : 0) * S(t, T0, T0 + .15))); A.f.position.set(0, hop, .05 - .06 * pr); A.f.rotation.z = talk ? Math.sin(t * 11) * .08 : 0; A.h.material.opacity = glowk; A.nose.scale.set(1, .06 + .42 * no, 1);
      const bl = ((t * .41 + i * .3) % 1) < .04 ? .1 : 1; A.eyes.forEach(e => { e.scale.y = bl; e.userData.p.position.x = lx * .024; e.userData.p.position.y = ly * .02; }); A.brows.forEach((b, q) => { b.rotation.z = (q ? 1 : -1) * (sad ? -.35 : .12); }); A.mouth.scale.set(1, talk ? .25 + .75 * Math.abs(Math.sin(t * 13)) : hop > .01 ? .6 : .25, .3); });
    // Tür: rüttelt bei „opens the door“, geht bei Blau auf, Phil schließt sie wieder
    const rat = t > 6.9 && t < 8.4 ? Math.sin(t * 34) * .018 : 0, op = S(t, 48.3, 49.0) * (1 - S(t, 52.0, 52.35)); doors.forEach((d, i) => d.position.x = (i ? 1 : -1) * (.68 * op + Math.max(0, rat)) + rat * .4); land.visible = op > .001;
    if (land.visible) LB.forEach((b, i) => { b.g.position.y = Math.abs(Math.sin(t * 7 + i)) * .07; pose(b, t, { ph: i * .3, wide: 1.2, lx: i ? -.5 : 0, talk: 1, lax: -2.4 + .3 * Math.sin(t * 9 + i), rax: -2.4 + .3 * Math.cos(t * 9 + i), laz: -.1, raz: -.1, tilt: Math.sin(t * 4 + i) * .1 }); });
  };
}
export const shots = [
  { t0: 0, k: [[0, [-.15, 1.75, 3.75], [-.05, 1.42, 0], 50], [3.45, [.1, 1.7, 3.35], [0, 1.45, 0], 50]] },
  { t0: 3.45, k: [[3.45, [1.6, 5.4, 9.6], [0, 3.7, 0], 50], [4.3, [1.4, 5.0, 9.8], [0, 3.2, 0], 50], [5.2, [1.2, 4.6, 9.3], [0, 2.9, 0], 50]] },
  { t0: 5.2, k: [[5.2, [0, 2.7, 2.6], [0, 2.8, -1], 50], [6.95, [0, 2.75, 2.1], [0, 2.8, -1], 50]] },
  { t0: 6.95, k: [[6.95, [.5, 1.7, 4.9], [-.2, 1.5, -.8], 50], [8.5, [.2, 1.6, 4.3], [-.2, 1.45, -.8], 50]] },
  { t0: 8.5, k: [[8.5, [-1.0, .3, 6.4], [-.3, 1.7, 0], 50], [10.35, [-.8, .5, 5.9], [-.3, 1.65, 0], 50]] },
  { t0: 10.35, k: [[10.35, [-.5, 2.75, 1.9], [-.5, 2.85, -1], 50], [12.85, [-.62, 2.8, 1.5], [-.58, 2.86, -1], 50]] },
  { t0: 12.85, k: [[12.85, [.15, 2.75, 1.9], [0, 2.85, -1], 50], [14.8, [-.05, 2.8, 1.5], [0, 2.86, -1], 50]] },
  { t0: 14.8, k: [[14.8, [.6, 2.75, 1.5], [.55, 2.86, -1], 50], [16.2, [.2, 2.75, 2.1], [.15, 2.84, -1], 50], [17.5, [.1, 2.75, 2.3], [.05, 2.84, -1], 50]] },
  { t0: 17.5, k: [[17.5, [0, 2.6, 3.0], [0, 2.7, -1], 50], [20.4, [0, 2.3, 6.2], [0, 2.3, -.5], 50], [23.0, [0, 2.2, 7.4], [0, 2.38, 0], 50], [33.1, [0, 2.2, 7.0], [0, 2.36, 0], 50]] },
  { t0: 33.1, k: [[33.1, [.3, 2.5, 2.9], [0, 2.75, -1], 50], [35.95, [.5, 2.2, 3.6], [-.1, 2.45, -1], 50]] },
  { t0: 35.95, k: [[35.95, [-.3, 2.5, 4.0], [0, 2.5, -1], 50], [40.7, [0, 2.5, 3.5], [0, 2.55, -1], 50]] },
  { t0: 40.7, k: [[40.7, [.4, 2.5, 4.0], [0, 2.5, -1], 50], [44.45, [0, 2.5, 3.5], [0, 2.55, -1], 50]] },
  { t0: 44.45, k: [[44.45, [0, 2.5, 4.1], [0, 2.5, -1], 50], [47.4, [0, 2.45, 3.4], [0, 2.55, -1], 50], [48.3, [0, 2.1, 5.4], [0, 1.9, -.6], 50]] },
  { t0: 48.3, k: [[48.3, [0, 1.8, 5.6], [0, 1.6, -.6], 50], [49.6, [.1, 1.65, 4.7], [-.05, 1.4, -.8], 50], [51.2, [0, 1.7, 5.0], [-.05, 1.5, -.6], 50], [52.65, [0, 1.8, 5.8], [0, 1.7, -.6], 50]] },
  { t0: 52.65, k: [[52.65, [-.3, 1.8, 4.6], [-.05, 1.45, 0], 50], [53.4, [-.15, 1.75, 3.75], [-.05, 1.42, 0], 50]] }];
export const exposure = 1.3;
export const whips = [];
export const countdown = { t0: C0, n: 10, y: 1660 };
const hd = (a, b, x, o = {}) => ({ t0: a, t1: b, txt: x, y: 250, size: 92, ...o }), RS = ['bred', 'bblue', 'bgreen'], RT = ['RED: "I OPEN THE DOOR"', 'BLUE: "I DON\'T"', 'GREEN: "RED DOESN\'T"'], rows = (a, b, y0, st = 0) => RT.map((x, i) => ({ t0: a + i * st, t1: b, txt: x, y: y0 + i * 88, size: 60, style: RS[i] }));
const tag = (c) => [0, 1, 2].map(i => ({ t0: SAY[c][i], t1: P1[c], txt: W[c][i] ? 'TRUE' : 'LIE', at: [BX[i], BY - .3, -1], dy: 60, size: 58, style: W[c][i] ? 'cream' : 'dark' }));
export const texts = [
  hd(-1, 1.6, 'STUCK IN AN ELEVATOR', { size: 96 }), hd(1.7, 3.4, 'WITH A HUNGRY BEAR', { style: 'red', size: 100 }), hd(3.75, 5.15, 'SNAP!', { style: 'red', size: 150 }), hd(5.35, 6.9, '3 BUTTONS'), hd(7.0, 8.45, '1 OPENS THE DOOR', { style: 'yellow' }), hd(8.6, 10.3, '2 DROP PHIL', { style: 'red', size: 104 }),
  { t0: 10.9, t1: 12.8, txt: '"I OPEN THE DOOR"', y: 330, size: 96, style: 'bred' }, { t0: 13.5, t1: 14.75, txt: '"I DON\'T"', y: 330, size: 110, style: 'bblue' }, { t0: 15.6, t1: 17.45, txt: '"RED DOESN\'T"', y: 330, size: 104, style: 'bgreen' },
  hd(17.8, 20.4, 'ONLY 1 TELLS THE TRUTH', { style: 'yellow', size: 88 }), hd(20.75, 33.05, 'WHICH BUTTON OPENS THE DOOR?', { size: 76, y: 235 }), ...rows(21.0, 33.05, 340, .25), { t0: 22.0, t1: 33.05, txt: 'ONLY 1 TELLS THE TRUTH', y: 604, size: 60, style: 'yellow' },
  hd(33.2, 35.9, 'BLUE!', { style: 'bblue', size: 140 }), hd(36.0, 40.65, 'IF RED OPENS...', { style: 'bred' }), ...rows(36.0, 40.65, 370), ...tag(0), { t0: 39.75, t1: 40.65, txt: '2 TRUE = WRONG', y: 1590, size: 92, style: 'red' },
  hd(40.8, 44.4, 'IF GREEN OPENS...', { style: 'bgreen' }), ...rows(40.8, 44.4, 370), ...tag(1), { t0: 43.5, t1: 44.4, txt: '2 TRUE = WRONG', y: 1590, size: 92, style: 'red' },
  hd(44.55, 47.9, 'IF BLUE OPENS...', { style: 'bblue' }), ...rows(44.55, 47.9, 370), ...tag(2), { t0: 47.1, t1: 47.95, txt: 'ONLY 1 TRUE!', y: 1590, size: 100, style: 'green' },
  hd(48.35, 49.5, 'IT OPENS!', { style: 'green', size: 120 }), hd(49.7, 51.2, 'MORE BEARS', { style: 'red', size: 120 }), hd(51.45, 52.6, 'NOPE.', { size: 120 })];
