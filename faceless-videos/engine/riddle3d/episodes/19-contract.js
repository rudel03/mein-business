import { THREE, group, box, rbox, cyl, ball, mesh, glow, decal, S, prog, lerp, clamp, outBack, rng } from '../core.js';
import { phil, mood } from '../phil.js';
import { bear, pose } from '../animals.js';
// Badezimmer: Phil badet einen Bären. Vertrag „1 Bad in jedem Monat, der 28 Tage hat“. Lösung am Wandkalender: 28 Tage = vier volle Reihen, das hat jeder Monat → 12.
const M = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'], DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const T = { why: 4.0, pap: 6.75, rule: 7.1, ask: 12.3, cnt: 15.0, ans: 25.3, feb: 27.4, jan: 30.0, all: 34.6, last: 39.0, fam: 40.85 };
const tex = (w, h, f) => { const k = document.createElement('canvas'); k.width = w; k.height = h; f(k.getContext('2d')); const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const pageTex = (m, st) => tex(630, 500, q => { q.fillStyle = '#fffaf0'; q.fillRect(0, 0, 630, 500); q.fillStyle = m % 2 ? '#3d7fc0' : '#e8604c'; q.fillRect(0, 0, 630, 100); q.fillStyle = '#fffaf0'; q.font = '88px BC'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(M[m], 315, 56);
  for (let d = 1; d <= DAYS[m]; d++) { const x = 45 + (d - 1) % 7 * 90, y = 143 + Math.floor((d - 1) / 7) * 78; if (st && d <= 28) { q.fillStyle = d === 28 ? '#1f9e5f' : '#bdf0d2'; q.fillRect(x - 43, y - 37, 86, 74); } if (st > 1 && d > 28) { q.fillStyle = '#ff9a3d'; q.fillRect(x - 43, y - 37, 86, 74); } q.fillStyle = st && d === 28 ? '#ffffff' : '#17152a'; q.font = (st && d === 28 ? 74 : 56) + 'px BC'; q.fillText(d, x, y + 4); } });
const paperTex = L => tex(800, 860, q => { q.fillStyle = '#fff3d2'; q.fillRect(0, 0, 800, 860); q.strokeStyle = '#c99a4a'; q.lineWidth = 14; q.strokeRect(22, 22, 756, 816); q.textAlign = 'center'; q.textBaseline = 'middle'; L.forEach(([s, y, z, c]) => { q.fillStyle = c || '#17152a'; q.font = z + 'px BC'; q.fillText(s, 400, y); }); });
export function build(E) {
  const { scene } = E; scene.background = new THREE.Color(0xbfe6e4); scene.fog = null; const R = rng(5);
  const W = group(0, 0, 0, scene); box(22, .2, 12, 0xf3e3cf, 0, -.1, 2, W, { cast: false }); for (let i = -6; i <= 6; i++) for (let k = 0; k < 7; k++) if ((i + k) % 2) box(1, .02, 1, 0xe2cbb0, i, .005, -1.5 + k, W, { cast: false });
  box(22, 14, .2, 0xa9dcd8, 0, 7, -2.1, W, { cast: false }); for (let i = -10; i <= 10; i++) box(.03, 2.6, .02, 0x8cc7c3, i, 1.3, -1.98, W, { cast: false }); [.65, 1.3, 1.95].forEach(y => box(22, .03, .02, 0x8cc7c3, 0, y, -1.98, W, { cast: false })); box(22, .14, .1, 0xfffaf0, 0, 2.62, -1.95, W, { cast: false });
  // Kalender
  const cal = M.map((_, m) => { const g = group((m % 3 - 1) * 1.62, 7.45 - Math.floor(m / 3) * 1.33, -1.9, scene); rbox(1.56, 1.26, .06, .03, 0xfffaf0, 0, 0, 0, g, { cast: false }); const s = [0, 1, 2].map(k => { if (k === 2 && m) return null; const x = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.19), new THREE.MeshLambertMaterial({ map: pageTex(m, k) })); x.position.z = .04; g.add(x); return x; }); cyl(.04, .04, .1, 8, 0xd8322e, 0, .56, .05, g, { r: [Math.PI / 2, 0, 0], cast: false }); return { g, s }; });
  // Wanne mit Schaum
  const tb = group(-.6, 0, .1, scene); rbox(2.9, 1.1, 1.7, .32, 0xfffdf8, 0, .75, 0, tb); rbox(3.1, .16, 1.9, .08, 0xfffdf8, 0, 1.28, 0, tb); [-1, 1].forEach(s => [-1, 1].forEach(z => ball(.17, 0xffb52e, s * 1.1, .15, z * .6, tb))); const foam = []; for (let i = 0; i < 46; i++) { const a = R() * 6.28, d = Math.sqrt(R()); foam.push(ball(.16 + R() * .16, 0xffffff, Math.cos(a) * d * 1.3, 1.36 + R() * .1, Math.sin(a) * d * .72, tb, { d: 1 })); }
  const bub = [...Array(14)].map(() => ball(.09, new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: .75 }), 0, 0, 0, scene, { cast: false, d: 1 }));
  const duck = group(.45, 1.5, .62, tb); ball(.17, 0xffd23d, 0, 0, 0, duck, { s: [1.2, .8, 1] }); ball(.12, 0xffd23d, .1, .18, 0, duck); mesh(new THREE.ConeGeometry(.05, .12, 5), 0xf2742b, .24, .17, 0, duck, { r: [0, 0, -1.57] });
  // Bären mit Badehaube
  const mk = c => { const A = bear(); A.head.children.slice(-6).forEach(x => x.visible = false); A.body.children.slice(-2).forEach(x => x.visible = false); ball(.43, c, 0, .47, -.06, A.head, { s: [1.08, .78, 1.02] }); mesh(new THREE.TorusGeometry(.42, .06, 7, 22), 0xfffaf0, 0, .46, -.04, A.head, { r: [Math.PI / 2 - .12, 0, 0] }); ball(.3, 0xd9a878, 0, .38, .3, A.body, { s: [1.05, 1.15, .6] }); scene.add(A.g); return A; };
  const B = mk(0xff8fb0); B.g.scale.setScalar(1.18); B.g.position.set(-.6, .32, -.05);
  // Familie vor der Tür
  const door = group(5.2, 0, -1.95, scene); rbox(3.6, 4.0, .16, .06, 0xfffaf0, 0, 1.95, 0, door); box(3.2, 3.75, .06, 0x5a3f56, 0, 1.87, .08, door, { cast: false }); const fam = [[0x8f7be0, 1.3, 4.45, -1.0], [0xffc23d, 1.12, 5.85, -.95], [0x5fd0a5, .72, 5.25, -.15]].map(([c, s, x, z]) => { const A = mk(c); A.g.scale.setScalar(s); A.g.position.set(x, 0, z); return A; });
  // Vertrag (zwei Blätter)
  const pp = group(0, 0, 0, scene), sheet = (L, z) => { const g = group(0, 0, z, pp); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.72), new THREE.MeshLambertMaterial({ map: paperTex(L), side: THREE.DoubleSide })); m.position.y = -.86; m.castShadow = true; g.add(m); return g; };
  const p2 = sheet([['PAGE 2', 130, 110, '#d8322e'], ['VALID FOR', 330, 130], ['THE WHOLE', 490, 130], ['FAMILY', 680, 200, '#d8322e']], 0), p1 = sheet([['CONTRACT', 120, 120, '#d8322e'], ['1 BATH', 290, 190], ['IN EVERY MONTH', 440, 112], ['THAT HAS', 560, 112], ['28 DAYS', 710, 190]], .03);
  const Ph = phil(); scene.add(Ph.g); Ph.g.scale.setScalar(1.18); const br = group(0, -.6, .05, Ph.armL); cyl(.035, .035, .8, 7, 0xb8794a, 0, -.3, 0, br); rbox(.2, .14, .42, .04, 0xb8794a, 0, -.72, .05, br); rbox(.18, .14, .38, .02, 0xfffaf0, 0, -.84, .05, br);
  const L = { sun: 0xfff0d8, si: 1.9, from: [-4, 11, 12], to: [0, 2.5, 0], sky: 0xffffff, ground: 0xd9b48c, hi: 1.75, r: 9 };
  return t => {
    const r = t % 100; E.light(L); const alt = t >= 100, wash = t >= T.why && t < T.pap && !alt || t >= T.cnt - .2 && t < T.ans, hold = !alt && (t < T.why || t >= T.pap && t < T.ask), end = t >= T.last && !alt;
    foam.forEach((f, i) => f.scale.setScalar(1 + .06 * Math.sin(r * 2 + i))); bub.forEach((b, i) => { const k = (r * .16 + i / 14) % 1; b.position.set(-.6 + Math.sin(i * 2.4 + k * 4) * 1.5, 1.5 + k * 2.3, .5 + Math.cos(i * 1.7) * .4); b.scale.setScalar(.6 + (i % 3) * .3); b.visible = k < .93 && t < T.last; }); duck.position.y = 1.5 + Math.sin(r * 2.2) * .03; duck.rotation.z = Math.sin(r * 1.8) * .1;
    // Kalender: Februar → Januar (28, dann +3) → alle
    const J = T.jan; cal.forEach(({ g, s }, m) => { let st = 0, t0 = 1e9; if (!alt) { if (m === 1 && t >= T.feb + 1.25) { st = 1; t0 = T.feb + 1.25; } if (m === 0 && t >= J + 1.15) { st = 1; t0 = J + 1.15; } if (m === 0 && t >= J + 2.85) { st = 2; t0 = J + 2.85; } const o = T.all + .15 + m * .2; if (m > 1 && t >= o) { st = 1; t0 = o; } if (m === 0 && t >= T.all) st = 1; } s.forEach((x, k) => x && (x.visible = k === st)); const p = prog(t, t0, t0 + .4); g.scale.setScalar(st ? 1 + .1 * Math.sin(p * Math.PI) : 1); });
    // Vertrag: Bär hält ihn hoch, am Schluss Phil
    pp.visible = hold || end && t < T.fam || t >= 100 && t < 110; if (end) { pp.position.set(1.72, 1.95, 1.25); pp.scale.setScalar(.95); } else { pp.position.set(-.6, 1.98, 1.22); pp.scale.setScalar(1); } pp.rotation.x = -.06; pp.rotation.z = hold ? .025 * Math.sin(r * 2.6) : 0; const fl = end ? S(t, T.last + .55, T.last + 1.25) : 0; p1.rotation.x = -fl * 2.9; p1.visible = fl < .97;
    pose(B, r, { ph: .3, lx: hold ? .5 : wash ? .3 : .9, ly: hold ? -.2 : 0, turn: hold ? .1 : t >= T.ans && t < T.feb ? .25 : .12 * Math.sin(r * 1.4), tilt: wash ? .1 * Math.sin(r * 2.1) : 0, brow: t >= T.ans && t < T.feb ? .3 : wash ? -.2 : .08, lax: hold ? -1.25 : -.3, rax: hold ? -1.25 : -.3, laz: hold ? .32 : .5, raz: hold ? .32 : .5, wide: wash ? .35 : 1 }); B.jaw.rotation.x = wash || t >= T.ans && t < T.feb ? .25 : 0;
    fam.forEach((A, i) => pose(A, r, { ph: i * .3, lx: -.8, turn: -.25 + .1 * Math.sin(r * 2 + i), brow: .15, tilt: .06 * Math.sin(r * 2.4 + i * 2), lax: -.2 - (i === 1 ? 2.3 : 0) * S(t, T.fam + .2, T.fam + .5), laz: .3 + .25 * Math.sin(r * 9) * (i === 1), rax: -1.0, raz: .15 }));
    // Phil
    br.visible = wash || t >= T.ask && t < T.last; let m, x = 1.6, z = .55, ry = -1.05; if (alt) { m = { panic: .6, lx: -.6 }; } else if (t < T.pap) m = { panic: 0, sad: .5, lx: -.4, brow: -.4 }; else if (t < T.ask) { m = { lx: -.9, ly: -.5, brow: -.4, wide: 1 }; ry = -.55; z = .2; } else if (t < T.cnt) { m = { lx: -.2, ly: .8, nod: -.25 }; ry = -.3; } else if (t < T.ans) { const q = t - T.cnt; ry = -1.05; m = q < 5 ? { lx: 0, ly: .5, nod: -.12, brow: -.2 } : { sad: .6, brow: -.3 }; } else if (t < T.feb) { ry = -.25; m = { panic: S(t, T.ans + .8, T.ans + 1.1), lx: -.3, brow: -.4 }; } else if (t < T.last) { ry = -.25; m = { ly: .8, nod: -.2, brow: -.3 }; } else if (t < T.fam) { ry = 0; x = 1.72; z = .1; m = { ly: -1, nod: .3, brow: -.4 }; } else { x = 3.0; z = .7; ry = .3; m = { panic: S(t, T.fam + .3, T.fam + .8), lx: .7, brow: -.4 }; }
    Ph.g.position.set(x, 0, z); Ph.g.rotation.y = ry; mood(Ph, r, m); if (wash && !alt) { Ph.armL.rotation.set(-1.98 + .15 * Math.sin(r * 5), 0, .06 + .07 * Math.sin(r * 5 + 1)); Ph.armR.rotation.set(-1.1, 0, .1); } if (end && t < T.fam) { Ph.armL.rotation.set(-1.15 - .4 * Math.sin(fl * Math.PI), 0, -.35); Ph.armR.rotation.set(-1.15, 0, .35); }
  };
}
const N = (t, p, l) => [t, p, l, 50];
export const shots = [
  { t0: 0, k: [N(0, [-.55, 1.8, 5.3], [-.6, 1.6, .6]), N(T.why, [-.55, 1.7, 4.75], [-.6, 1.55, .6])] },
  { t0: T.why, k: [N(T.why, [.25, 2.7, 7.9], [.2, 2.0, 0]), N(T.pap, [.2, 2.6, 7.4], [.2, 1.95, 0])] },
  { t0: T.pap, k: [N(T.pap, [-.55, 1.7, 5.1], [-.6, 1.5, .6]), N(T.ask, [-.55, 1.65, 4.75], [-.6, 1.5, .6])] },
  { t0: T.ask, k: [N(T.ask, [.1, 4.6, 10.6], [.1, 4.55, 0]), N(T.ans, [.1, 4.55, 10.2], [.1, 4.55, 0])] },
  { t0: T.ans, k: [N(T.ans, [.4, 2.6, 7.7], [.3, 2.3, 0]), N(T.feb, [.4, 2.6, 7.2], [.3, 2.25, 0])] },
  { t0: T.feb, k: [N(T.feb, [0, 7.3, 3.0], [0, 7.55, -1.9]), N(T.jan - .1, [0, 7.3, 2.7], [0, 7.55, -1.9]), N(T.jan + .75, [-1.62, 7.3, 2.4], [-1.62, 7.55, -1.9]), N(T.all - .2, [-1.62, 7.3, 2.2], [-1.62, 7.55, -1.9]), N(T.all + .9, [0, 4.9, 9.6], [0, 5.1, 0]), N(T.last, [0, 4.9, 9.3], [0, 5.1, 0])] },
  { t0: T.last, k: [N(T.last, [1.7, 2.0, 5.3], [1.72, 1.55, .6]), N(T.fam, [1.7, 1.95, 5.0], [1.72, 1.55, .6])] },
  { t0: T.fam, k: [N(T.fam, [4.35, 2.9, 8.4], [4.4, 2.35, 0]), N(45, [4.35, 2.8, 7.9], [4.4, 2.3, 0])] },
  { t0: 100, k: [N(100, [-.55, 1.8, 5.2], [-.6, 1.55, .6]), N(102, [-.55, 1.7, 4.7], [-.6, 1.5, .6])] },
  { t0: 110, k: [N(110, [4.6, 2.5, 6.4], [4.75, 1.85, 0]), N(112, [4.65, 2.5, 5.9], [4.8, 1.85, 0])] }];
export const exposure = 1.05;
export const whips = [];
export const countdown = { t0: T.cnt, n: 10, y: 1620 };
export const fade = () => 0;
const hd = (a, b, x, o = {}) => ({ t0: a, t1: b, txt: x, y: 250, size: 100, ...o });
export const texts = [
  hd(T.ask + .3, T.ans - .05, 'HOW MANY BATHS A YEAR?', { y: 200, size: 98 }), hd(T.ask + .8, T.ans - .05, '1 BATH IN EVERY MONTH THAT HAS 28 DAYS', { y: 305, size: 56, style: 'yellow' }),
  hd(T.ans + .1, T.ans + .9, 'NOT 1', { style: 'red', size: 150 }), hd(T.ans + 1.0, T.feb - .05, '12 BATHS!', { style: 'green', size: 160 }),
  hd(T.feb + 1.25, T.jan + .1, 'FEBRUARY: 28 DAYS', { size: 110 }), hd(T.jan + 1.15, T.all - .1, 'JANUARY: 28 DAYS', { size: 110 }), hd(T.jan + 2.85, T.all - .1, '+ 3 MORE', { size: 100, y: 390, style: 'yellow' }),
  hd(T.all + 1.0, T.last - .05, 'EVERY MONTH HAS 28 DAYS', { style: 'green', size: 92, y: 200 })];
