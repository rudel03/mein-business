import { THREE, group, box, rbox, cyl, ball, mesh, mat, glow, gold, halo, decal, rng, S, prog, lerp, clamp, outBack } from '../core.js';
import { phil, mood } from '../phil.js';
// Waschmaschine: Trommel um (0, 2,2), Radius 1,45, Phil steckt darin. 10 rote + 10 blaue Socken. Sicheres Paar = 3 (check_logic.py).
const C0 = 14.0, CY = 2.2, R = 1.45, END = 36.2, RED = 0xe23a34, BLU = 0x2577e0, LX = [-.84, 0, .84], LY = 4.02;
function sock(c, par, s = 1) { const g = group(0, 0, 0, par); rbox(.2, .42, .12, .05, c, 0, .12, 0, g); rbox(.36, .2, .13, .06, c, .09, -.14, 0, g); rbox(.23, .1, .14, .03, 0xfff6e0, 0, .33, 0, g); ball(.07, 0xfff6e0, .25, -.15, 0, g, { s: [.7, 1.2, 1.05], cast: false }); g.scale.setScalar(s); return g; }
export function build(E) {
  const { scene } = E, r = rng(13); scene.background = new THREE.Color(0x2c4a78); scene.fog = null;
  // Waschküche
  for (let x = 0; x < 14; x++) for (let y = 0; y < 13; y++) rbox(.76, .76, .08, .03, (x * 7 + y * 3) % 5 ? 0x3f8f96 : 0x52a8a6, -5.2 + x * .8, .4 + y * .8, -2.2, scene, { cast: false });
  for (let i = 0; i < 13; i++) for (let j = 0; j < 10; j++) box(.94, .1, .94, (i + j) % 2 ? 0xf0dcb4 : 0xd98a5a, -5.7 + i * .95, -.05, -1.8 + j * .95, scene, { cast: false });
  rbox(9, .16, 1, .04, 0xb9774a, 0, 6.1, -1.7, scene); [[-1.7, 0xffc23d], [-1.1, 0xe8604c], [.9, 0x8a5cd0], [1.6, 0x3aa35c]].forEach(([x, c], i) => { rbox(.46, .8 + (i % 2) * .15, .36, .06, c, x, 6.6, -1.6, scene); cyl(.12, .14, .16, 10, 0xfff6e0, x, 7.12 + (i % 2) * .08, -1.6, scene); });
  const bk = group(-2.75, 0, 1.0, scene); cyl(.62, .5, .9, 14, 0xe9b45a, 0, .45, 0, bk); for (let i = 0; i < 6; i++) rbox(.5, .22, .4, .09, [0xffc23d, 0xfff6e0, 0x8a5cd0, 0x5fc0a0][i % 4], Math.cos(i) * .25, .95 + (i % 2) * .1, Math.sin(i) * .25, bk, { r: [i, i * .7, 0] });
  // Maschine
  const M = group(0, 0, 0, scene), sp = new THREE.Shape(); sp.moveTo(-2, 0); sp.lineTo(2, 0); sp.lineTo(2, 5.1); sp.lineTo(-2, 5.1); sp.closePath(); const ho = new THREE.Path(); ho.absarc(0, CY, R + .02, 0, Math.PI * 2, true); sp.holes.push(ho); mesh(new THREE.ExtrudeGeometry(sp, { depth: .12, bevelEnabled: false, curveSegments: 40 }), 0xfaf3e6, 0, 0, 0, M);
  [-1, 1].forEach(s => rbox(.1, 5.1, 2, .03, 0xe6dccb, s * 1.97, 2.55, -1, M)); rbox(4.05, .12, 2.1, .04, 0xfffaf0, 0, 5.12, -.95, M); [-1.6, 1.6].forEach(x => cyl(.13, .16, .14, 10, 0x38456f, x, -.02, -.1, M));
  rbox(3.7, .74, .1, .05, 0x38456f, 0, 4.66, .12, M); const kn = group(-1.45, 4.66, .2, M); cyl(.24, .26, .14, 20, 0xffc23d, 0, 0, 0, kn, { r: [Math.PI / 2, 0, 0] }); box(.05, .2, .04, 0x17152a, 0, .1, .09, kn); const leds = [0, 1, 2].map(i => { const m = new THREE.MeshLambertMaterial({ color: 0xff6a5a, emissive: 0xff4030, emissiveIntensity: 1 }); ball(.07, m, 1.2 + i * .22, 4.66, .2, M, { d: 1, cast: false }); return m; });
  rbox(1.95, .52, .04, .03, 0x0e1428, -.05, 4.66, .18, M, { cast: false }); const scr = (x, c) => decal(x, 1.85, .44, -.05, 4.66, .215, M, { fg: c, size: 120 }), sOn = scr('WASHING', '#ff7a66'), sDone = scr('DONE!', '#5df0b0'), sPre = scr('PRE-WASH: OK', '#ffc23d'), sMain = scr('NOW: 3 HOURS', '#ff7a66');
  const D = group(0, CY, 0, M); cyl(R + .02, R + .02, 1.7, 36, new THREE.MeshLambertMaterial({ color: 0x9fb0d6, side: THREE.BackSide, flatShading: true }), 0, 0, -.8, D, { r: [Math.PI / 2, 0, 0], cast: false }); cyl(R, R, .06, 36, 0x7f92c2, 0, 0, -1.64, D, { r: [Math.PI / 2, 0, 0], cast: false });
  for (let i = 0; i < 3; i++) { const a = i * 2.094; rbox(.2, .28, 1.5, .06, 0xdfe7fb, Math.sin(a) * (R - .1), Math.cos(a) * (R - .1), -.8, D, { r: [0, 0, -a], cast: false }); } for (let i = 0; i < 40; i++) { const q = .35 + (i % 4) * .28, a = i * 2.4; cyl(.045, .045, .02, 8, 0x38456f, Math.cos(a) * q, Math.sin(a) * q, -1.6, D, { r: [Math.PI / 2, 0, 0], cast: false }); }
  // Wasser und Schaum
  const lv = -.55, a0 = Math.asin(lv / R), ws = new THREE.Shape(); ws.absarc(0, 0, R - .02, Math.PI - a0, Math.PI * 2 + a0, false); ws.closePath(); const wat = mesh(new THREE.ExtrudeGeometry(ws, { depth: 1.45, bevelEnabled: false, curveSegments: 24 }), new THREE.MeshLambertMaterial({ color: 0x49b6f0, transparent: true, opacity: .5, depthWrite: false }), 0, CY, -1.58, M, { cast: false });
  const foam = [...Array(26)].map((_, i) => ball(.1 + .12 * r(), 0xffffff, 0, 0, 0, M, { d: 1, cast: false })), bub = [...Array(16)].map(() => ball(.06, new THREE.MeshLambertMaterial({ color: 0xe8fbff, transparent: true, opacity: .6 }), 0, 0, 0, scene, { d: 1, cast: false }));
  // Türring (klappt auf, Scharnier links)
  const door = group(-R - .15, CY, .16, M), dr = group(R + .15, 0, 0, door); mesh(new THREE.TorusGeometry(R + .08, .15, 10, 44), 0x5b678f, 0, 0, 0, dr); mesh(new THREE.TorusGeometry(R - .02, .05, 8, 44), 0xf0dcb4, 0, 0, .1, dr); rbox(.16, .5, .16, .05, 0xffc23d, R + .1, 0, .12, dr); mesh(new THREE.CircleGeometry(R - .04, 40), new THREE.MeshBasicMaterial({ color: 0xbfe8ff, transparent: true, opacity: .1, depthWrite: false }), 0, 0, .05, dr, { cast: false }); [[-.55, .75, .75], [-.3, .95, .4]].forEach(([x, y, l]) => box(.07, l, .01, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .35 }), x, y, .08, dr, { r: [0, 0, -.75], cast: false }));
  // Socken in der Trommel, Wäscheleine mit drei Plätzen
  const socks = [...Array(20)].map((_, i) => sock(i % 2 ? BLU : RED, M, .8)), line = group(0, 0, 0, scene); cyl(.02, .02, 5, 6, 0xfff6e0, 0, LY + .3, .55, line, { r: [0, 0, Math.PI / 2] }); const hang = LX.map((x, i) => { const g = group(x, LY, .55, line), a = sock(RED, g, 1.35), b = sock(BLU, g, 1.35); rbox(.08, .24, .1, .02, 0xffc23d, 0, .5, 0, g); return { g, a, b, h: halo(0x7dffb8, 2.0, 0, 0, -.1, g, 0) }; });
  const icon = [-.45, .45].map(x => { const g = group(x, LY, .6, scene); const s = sock(BLU, g, 1.6); return g; });
  const P = group(0, CY, -.6, scene), Ph = phil(); P.add(Ph.g); Ph.g.position.y = -1.2; const cap = [[0, .72, .1, .2], [-.2, .62, .1, .16], [.2, .64, .1, .17], [.02, .88, .05, .12]].map(([x, y, z, q]) => ball(q, 0xffffff, x, y, z, Ph.head, { d: 1, cast: false })), eyeF = [-1, 1].flatMap(s => [[0, 0, .13], [.09, .05, .08], [-.08, -.05, .08]].map(([x, y, q]) => ball(q, 0xffffff, s * .15 + x, .22 + y, .45, Ph.head, { d: 1, cast: false })));
  return t => {
    E.light({ sun: 0xfff0d8, si: 2.1, from: [-3, 8, 11], to: [0, 2.2, 0], sky: 0xffffff, ground: 0x8fa0d0, hi: 1.75, r: 7 });
    const u = t > 34.4 ? t - END : t, spin = t < 3.4 || t > 34.4, still = S(t, 30.8, 31.15) * (1 - S(t, 34.0, 34.4)), amp = 1 - still, rat = amp * (spin ? 1 : .45);
    M.position.set(Math.sin(t * 47) * .018 * rat, Math.abs(Math.sin(t * 39)) * .03 * rat, 0); M.rotation.z = Math.sin(t * 31) * .008 * rat;
    const dA = spin ? -u * 3.2 : -(t * 2.1) * 1; D.rotation.z = t > 30.8 && t < 34.4 ? -(30.8 * 2.1) - .5 * S(t, 30.8, 31.3) * (t < 34 ? 1 : 1) - 4 * S(t, 34.0, 34.4) : dA; kn.rotation.z = t > 33.8 ? 1.5 * S(t, 33.8, 34.0) : 0;
    leds.forEach((m, i) => { const g = t > 30.95 && t < 33.3; m.color.set(g ? 0x5df0b0 : 0xff6a5a); m.emissive.set(g ? 0x30d080 : 0xff4030); m.emissiveIntensity = g || Math.sin(t * 9 - i * 1.4) > 0 ? 1.1 : .1; }); sOn.visible = t < 11.7 || t > 24.1 && t < 30.95 || t > 35.2; sDone.visible = t >= 30.95 && t < 33.3; sPre.visible = t >= 33.3 && t < 34.25; sMain.visible = t >= 34.25 && t <= 35.2;
    wat.rotation.z = .16 * Math.sin(t * 4.3) * amp; foam.forEach((f, i) => { const x = -1.12 + (i % 13) * .187, z = -.25 - Math.floor(i / 13) * .5; f.position.set(x, CY + lv + .04 + x * Math.tan(wat.rotation.z) + Math.sin(t * 6 + i) * .05 * amp, z); });
    bub.forEach((b, i) => { const q = (t * .28 + i * .137) % 1; b.position.set(Math.sin(i * 7) * 2.2 + Math.sin(t * 2 + i) * .1, .4 + q * 6, .7 + (i % 3) * .3); b.scale.setScalar(.6 + (i % 4) * .3); });
    socks.forEach((s, i) => { const sp2 = spin ? 3.4 : 2.0, a = i * 2.4 + (t > 30.8 && t < 34.4 ? 30.8 * 2 : (spin ? u : t) * sp2), q = 1.05 + .16 * Math.sin(i * 5); const yy = Math.cos(a) * q, xx = Math.sin(a) * q; s.position.set(xx * (1 - .0 * still), CY + lerp(yy, -.75 + (i % 4) * .1, still), -.95 - (i % 3) * .2 + (i % 5 === 0 ? .6 : 0)); s.rotation.z = -a + i; });
    // Tür
    door.rotation.y = -1.9 * S(t, 31.2, 31.7) * (1 - S(t, 33.95, 34.2));
    // Phil
    let a = 0, m = {}, arms = null, z = -.6, y = 0, x = 0, blind = S(t, 9.0, 9.2) * (1 - S(t, 31.1, 31.3)), D1 = 12;
    if (spin) { a = 1.75 - u * 2.75; m = { panic: 1, lx: Math.sin(t * 7) }; arms = 'flail'; }
    else if (t < 6.4) { const k = S(t, 3.4, 3.9); a = lerp(1.75 - 3.4 * 2.75, -Math.PI * 2, k) + .12 * Math.sin(t * 5); m = { panic: 1 - S(t, 4.6, 5), ly: .8, nod: -.25 }; arms = t > 4.8 ? 'up' : null; }
    else if (t < 10.4) { a = .28 * Math.sin(t * 3.2); m = { lx: Math.sin(t * 6), panic: S(t, 9.2, 9.4) }; arms = t < 9 ? 'swat' : 'blind'; }
    else if (t < C0) { a = .2 * Math.sin(t * 2.6); m = { tilt: .1 * Math.sin(t * 3) }; arms = 'grope'; }
    else if (t < 24.1) { const q = t - C0, fl = S(q, 5.2, 6.4); a = .2 * Math.sin(t * 2.6) - Math.PI * 2 * fl; const sd = S(q, 7.2, 7.5); m = { panic: S(q, 5.0, 5.3) * (1 - S(q, 7.0, 7.2)), sad: sd * (1 - S(q, 9.6, 9.8)) }; arms = q < 2.6 ? 'grope' : q < 5 ? 'count' : sd > .4 ? null : 'flail'; }
    else if (t < 25.2) { a = .1 * Math.sin(t * 5); m = { joy: 1 }; }
    else if (t < 30.8) { a = .15 * Math.sin(t * 2.8); m = { ly: .8, nod: -.2, joy: S(t, 29.6, 29.9) }; arms = t < 29.6 ? 'up' : null; }
    else { const o = S(t, 31.6, 32.1) * (1 - S(t, 33.8, 34.15)); z = lerp(-.6, .55, o); y = .12 * o + (t > 32.1 && t < 33.3 ? Math.abs(Math.sin(t * 9)) * .08 : 0); const sh = S(t, 33.5, 33.75); m = { joy: 1 - sh, panic: sh, ly: sh, nod: -.25 * sh }; a = 0; }
    P.position.set(x, CY + y, z); P.rotation.z = a; mood(Ph, t, m); const f = (A, p, q, s) => A.rotation.set(p, q, s), w1 = Math.sin(t * D1), w2 = Math.sin(t * D1 + 2), L = Ph.armL, Q = Ph.armR;
    if (arms === 'flail') { f(L, -1.2, 0, -1.3 + .5 * w1); f(Q, -1.2, 0, 1.3 + .5 * w2); } if (arms === 'up') { f(L, -2.7, 0, .25); f(Q, -.4, 0, .2); } if (arms === 'swat') { f(L, -1.6, 0, -.8 + .6 * w1); f(Q, -1.6, 0, .8 + .6 * w2); } if (arms === 'blind' || arms === 'grope') { const g1 = Math.sin(t * 3.4), g2 = Math.cos(t * 2.9); f(L, -1.55 + .35 * g2, 0, -.5 + .6 * g1); f(Q, -1.55 - .35 * g1, 0, .5 + .6 * g2); } if (arms === 'count') { f(L, -1.5 + .15 * w1, 0, .28); f(Q, -1.5 - .15 * w1, 0, -.28); }
    eyeF.forEach((b, i) => { b.visible = blind > .01; b.scale.setScalar(Math.max(.01, outBack(blind)) * (1 + .05 * Math.sin(t * 5 + i))); }); cap.forEach(c => c.visible = t > 3.4 && t < 34.4);
    // Leine: gesuchtes Paar bzw. Phils Griffe
    icon.forEach((g, i) => { const k = outBack(prog(t, 4.9 + i * .3, 5.2 + i * .3)) * (1 - S(t, 6.3, 6.45)); g.visible = k > .01; g.scale.setScalar(Math.max(.01, k)); g.rotation.z = Math.sin(t * 6 + i) * .12; });
    const T = [26.0, 26.9, 28.5], flip = t > 28.5 && t < 30.75 ? (Math.floor((t - 28.5) / .55) % 2) : 1; line.visible = t > 25.2 && t < 30.8; hang.forEach((h, i) => { const k = outBack(prog(t, T[i], T[i] + .3)); h.g.visible = t > T[i]; h.g.scale.setScalar(Math.max(.01, k)); const red = i === 0 || i === 2 && flip === 0; h.a.visible = red; h.b.visible = !red; h.g.rotation.z = Math.sin(t * 5 + i) * .08; const pair = t > 28.5 && (i === 2 || (flip === 0 ? i === 0 : i === 1)); h.h.material.opacity = pair ? .85 : 0; h.g.position.y = LY + (pair ? Math.abs(Math.sin(t * 9)) * .08 : 0); });
  };
}
export const shots = [
  { t0: 0, k: [[0, [.1, 2.3, 4.1], [0, 2.2, -.5], 50], [3.4, [-.15, 2.25, 3.8], [0, 2.2, -.5], 50]] },
  { t0: 3.4, k: [[3.4, [.8, 3.6, 7.4], [0, 3.0, 0], 50], [4.7, [.4, 3.6, 6.8], [0, 3.15, 0], 50]] },
  { t0: 4.7, k: [[4.7, [-1.1, 3.2, 5.3], [0, 3.6, 0], 50], [6.4, [-.5, 3.5, 4.8], [0, 3.6, 0], 50]] },
  { t0: 6.4, k: [[6.4, [-.7, 2.5, 5.0], [0, 2.2, -.5], 50], [8.6, [.3, 2.4, 4.5], [0, 2.2, -.5], 50]] },
  { t0: 8.6, k: [[8.6, [.4, 2.5, 3.2], [0, 2.45, -.5], 50], [10.4, [0, 2.45, 2.7], [0, 2.5, -.5], 50]] },
  { t0: 10.4, k: [[10.4, [-.5, 2.8, 7.0], [0, 2.75, 0], 50], [14, [0, 2.9, 7.9], [0, 2.75, 0], 50], [24.1, [0, 2.8, 7.4], [0, 2.72, 0], 50]] },
  { t0: 24.1, k: [[24.1, [.2, 2.4, 4.6], [0, 2.3, -.5], 50], [25.25, [.1, 2.4, 4.2], [0, 2.3, -.5], 50]] },
  { t0: 25.25, k: [[25.25, [.5, 3.6, 7.0], [0, 3.3, 0], 50], [27.8, [0, 3.7, 6.3], [0, 3.4, 0], 50], [30.8, [-.2, 3.7, 5.9], [0, 3.45, 0], 50]] },
  { t0: 30.8, k: [[30.8, [.6, 3.0, 7.2], [0, 2.7, 0], 50], [32.6, [.3, 2.8, 5.9], [0, 2.75, 0], 50], [33.3, [.2, 3.1, 5.6], [0, 3.1, 0], 50], [34.4, [.1, 3.3, 5.4], [0, 3.3, 0], 50]] },
  { t0: 34.4, k: [[34.4, [.1, 3.1, 5.6], [0, 3.0, -.2], 50], [35.4, [.1, 2.5, 4.6], [0, 2.4, -.5], 50], [END, [.1, 2.3, 4.1], [0, 2.2, -.5], 50]] }];
export const exposure = 1.25;
export const whips = [];
export const countdown = { t0: C0, n: 10, y: 1640 };
const hd = (a, b, x, o = {}) => ({ t0: a, t1: b, txt: x, y: 250, size: 92, ...o });
export const texts = [
  hd(-1, 2.1, 'STUCK IN THE WASHER', { size: 98 }), hd(2.2, 3.35, "AND IT'S ON!", { style: 'red', size: 116 }), hd(3.6, 6.3, 'STOPS FOR 1 MATCHING PAIR', { size: 82 }), hd(6.55, 7.4, '10 RED', { style: 'bred', size: 120 }), hd(7.45, 8.5, '10 BLUE', { style: 'bblue', size: 120 }), hd(8.7, 10.3, "HE CAN'T SEE", { style: 'yellow', size: 104 }),
  hd(10.6, 24.0, 'HOW MANY SOCKS MUST HE GRAB', { size: 76, y: 205 }), { t0: 11.8, t1: 24.0, txt: 'FOR A SURE PAIR?', y: 308, size: 76 }, { t0: 12.4, t1: 24.0, txt: '10 RED + 10 BLUE', x: 330, y: 424, size: 58, style: 'yellow' }, { t0: 12.7, t1: 24.0, txt: 'NO PEEKING', x: 780, y: 424, size: 58, style: 'red' },
  hd(24.2, 25.2, '3!', { style: 'green', size: 210, y: 300 }), hd(25.4, 27.8, 'WORST CASE: 2 DIFFERENT', { size: 84 }), hd(28.1, 30.7, '#3 ALWAYS MATCHES', { style: 'green', size: 96 }), hd(31.0, 33.2, 'PHIL IS FREE!', { style: 'green', size: 104, y: 500 }), hd(33.5, 35.1, 'THAT WAS THE PRE-WASH', { style: 'red', size: 84, y: 575 })];
