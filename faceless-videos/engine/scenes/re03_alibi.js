// RE03 (EN) „Snow alibi“ im Sticker-Stil: verschneite Straße bei Nacht, drei Nachbarn als Strichmännchen,
// Hinweise (zugeschneite Spuren, Schnee auf Autodächern, frische Reifenspuren) + Zeitstrahl live an der Kreidetafel.
import * as THREE from 'three';
import * as W from '../world.js';
import * as S from '../sticker.js';
import * as D from '../detail.js';
import { classroom, fill, tickBoard, camBoard, BOARD } from './_raetsel.js';
const { camMove, clamp01, lerp } = W;

export const sky = new Proxy({}, { get: () => 'night' });
export const fx = { bloom: [0.12, 0.4, 0.92] };

const HX = { anna: -3.3, ben: 0, carl: 3.3 };
const CZ = 0.9; // Autos in der Einfahrt
const CAR = (n) => [HX[n], 0, CZ];
const PP = (n) => [HX[n] - 0.95, 0, 2.3]; // Standplatz der Figur

function car(color, snowy) { const g = new THREE.Group();
  const body = S.block(1.05, 0.42, 2.1, color); body.position.y = 0.42; g.add(S.ink(body));
  const cab = S.block(0.9, 0.38, 1.1, color); cab.position.set(0, 0.82, -0.1); g.add(S.ink(cab));
  const win = S.block(0.92, 0.26, 0.9, 0x9fd3f0); win.position.set(0, 0.84, -0.1); g.add(win);
  for (const [x, z] of [[-0.53, 0.65], [0.53, 0.65], [-0.53, -0.65], [0.53, -0.65]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.14, 16), S.flat(0x222222)); w.rotation.z = Math.PI / 2; w.position.set(x, 0.2, z); g.add(w); }
  for (const x of [-0.33, 0.33]) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.07, 12), new THREE.MeshBasicMaterial({ color: 0xfff3c4, toneMapped: false })); l.position.set(x, 0.45, 1.056); g.add(l); }
  if (snowy) { const s1 = S.block(1.0, 0.2, 1.15, 0xffffff); s1.position.set(0, 1.11, -0.1); g.add(S.ink(s1, { color: 0x9fb0c8 })); const s2 = S.block(1.08, 0.14, 0.5, 0xffffff); s2.position.set(0, 0.7, 0.8); g.add(s2); const s3 = S.block(1.08, 0.12, 0.42, 0xffffff); s3.position.set(0, 0.69, -0.85); g.add(s3); }
  return g; }

function house(x, color, roof, lit) { const g = new THREE.Group(); g.position.set(x, 0, -2.4);
  const b = S.block(2.7, 2.6, 2.2, color); b.position.y = 1.3; g.add(S.ink(b));
  const sh = new THREE.Shape(); sh.moveTo(-1.6, 0); sh.lineTo(1.6, 0); sh.lineTo(0, 1.3); sh.lineTo(-1.6, 0);
  const r = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 2.5, bevelEnabled: false }), S.flat(roof)); r.position.set(0, 2.6, -1.25); g.add(S.ink(r));
  const sn = new THREE.Mesh(new THREE.ExtrudeGeometry((() => { const s = new THREE.Shape(); s.moveTo(-1.62, 0.95); s.lineTo(0, 1.42); s.lineTo(1.62, 0.95); s.lineTo(1.62, 1.05); s.lineTo(0, 1.55); s.lineTo(-1.62, 1.05); return s; })(), { depth: 2.52, bevelEnabled: false }), S.flat(0xffffff)); sn.position.set(0, 2.15, -1.26); g.add(sn);
  const door = S.block(0.55, 1.1, 0.05, 0x6d4c41); door.position.set(0.7, 0.55, 1.11); g.add(S.ink(door));
  const wm = new THREE.MeshBasicMaterial({ color: lit ? 0xffd77a : 0x34405e, toneMapped: false });
  for (const [wx, wy] of [[-0.6, 1.6], [0.7, 1.95], [-0.6, 0.75]]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.5), wm); w.position.set(wx, wy, 1.115); g.add(w); }
  return g; }

function street(scene, ctx, { people = true, snow = 0 } = {}) {
  ctx.scene = scene;
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(80, 60), S.flat(0xf2f6fb)); sg.rotation.x = -Math.PI / 2; scene.add(sg);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(80, 3.2), S.flat(0xdbe2ea)); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.005, 5.0); scene.add(road);
  const kerb = S.block(80, 0.08, 0.12, 0xc4ccd6); kerb.position.set(0, 0.04, 3.35); scene.add(kerb);
  for (const [n, c, r, l] of [['anna', 0xf4c7a1, 0x6a4c93, true], ['ben', 0xb9d7c2, 0x2e5f3a, false], ['carl', 0xd9b8b0, 0x8a1c1c, false]]) scene.add(house(HX[n], c, r, l));
  // Bäume + Zäune
  for (let i = 0; i < 8; i++) { const x = -12 + i * 3.4 + (i % 2) * 0.6; if (Math.abs(x) < 5.2) continue; const t = new THREE.Mesh(new THREE.ConeGeometry(0.8, 2.6, 7), S.flat(0x2f5d3a)); t.position.set(x, 1.3, -3 - (i % 3)); scene.add(S.ink(t)); const c = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.7, 7), S.flat(0xffffff)); c.position.set(x, 2.35, -3 - (i % 3)); scene.add(c); }
  for (const x of [-5, -1.65, 1.65, 5]) { const f = S.block(0.08, 0.6, 3.6, 0xffffff); f.position.set(x, 0.3, 0.6); scene.add(S.ink(f)); }
  // Laternen
  for (const x of [-5.2, 5.2]) { const p = S.block(0.1, 3.2, 0.1, 0x37474f); p.position.set(x, 1.6, 3.6); scene.add(p); const h = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffe7a8, toneMapped: false })); h.position.set(x, 3.25, 3.6); scene.add(h); const hl = D.halo(0xffd98a, 1.4, 0.7); hl.position.copy(h.position); scene.add(hl); const pl = new THREE.PointLight(0xffe0a0, 6, 9, 1.4); pl.position.set(x, 3.1, 3.4); scene.add(pl); }
  const ml = new THREE.DirectionalLight(0xc8d6ff, 1.4); ml.position.set(-6, 12, 10); scene.add(ml); scene.add(new THREE.HemisphereLight(0xb8c8ff, 0x6070a0, 1.2));
  const mn = new THREE.Mesh(new THREE.CircleGeometry(1.6, 32), new THREE.MeshBasicMaterial({ color: 0xfff6d8, toneMapped: false, fog: false })); mn.position.set(-14, 16, -40); scene.add(mn);
  // Autos
  ctx.car = {}; for (const n of ['anna', 'ben', 'carl']) { const c = car({ anna: 0x3f7be0, ben: 0x7cb342, carl: 0xd32f2f }[n], n !== 'carl'); c.position.set(...CAR(n)); scene.add(c); ctx.car[n] = c; }
  // Carls frische Reifenspuren von der Straße bis zum Auto (dunkel, scharf)
  ctx.tracks = []; for (const dx of [-0.53, 0.53]) { const tr = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 4.6), S.flat(0x5d6670)); tr.rotation.x = -Math.PI / 2; tr.position.set(HX.carl + dx, 0.012, 4.0); scene.add(tr); ctx.tracks.push(tr);
    for (let i = 0; i < 15; i++) { const r = S.block(0.18, 0.01, 0.05, 0x3c434a); r.position.set(HX.carl + dx, 0.02, 1.9 + i * 0.3); scene.add(r); } }
  // Bens Joggingspuren: fast zugeschneit (hellgrau, weich)
  ctx.steps = []; for (let i = 0; i < 12; i++) { const f = new THREE.Mesh(new THREE.CircleGeometry(0.1, 12), S.flat(0xd6dde7)); f.rotation.x = -Math.PI / 2; f.scale.set(0.75, 1.4, 1); f.position.set(HX.ben - 0.95 + (i % 2) * 0.28, 0.011, 1.5 + i * 0.42); scene.add(f); ctx.steps.push(f); }
  // Schneefall
  const N = 600, pos = new Float32Array(N * 3); for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - 0.5) * 16; pos[i * 3 + 1] = Math.random() * 7; pos[i * 3 + 2] = -4 + Math.random() * 14; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  ctx.snow = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.06, transparent: true, opacity: snow, toneMapped: false })); scene.add(ctx.snow); ctx.snowBase = pos.slice();
  if (people) {
    ctx.a = S.stickman({ hair: 'pony', acc: { type: 'scarf', color: 0x8e24aa }, face: 'smile' });
    ctx.b = S.stickman({ hair: 'bald', acc: { type: 'beanie', color: 0x2e7d32 }, face: 'neutral' });
    ctx.c = S.stickman({ hair: 'spiky', acc: { type: 'cap', color: 0xc62828 }, face: 'smirk' });
    for (const [p, n] of [[ctx.a, 'anna'], [ctx.b, 'ben'], [ctx.c, 'carl']]) { p.position.set(...PP(n)); scene.add(p); }
    ctx.names = ['anna', 'ben', 'carl'].map((n) => { const m = S.note(n[0].toUpperCase() + n.slice(1), { size: 0.22, bgc: '#ffffff' }); m.position.set(PP(n)[0], 2.45, PP(n)[2]); scene.add(m); m.visible = false; return m; });
  }
}
function updSnow(ctx, t, k) { const p = ctx.snow.geometry.attributes.position; const b = ctx.snowBase;
  for (let i = 0; i < p.count; i++) { let y = b[i * 3 + 1] - t * 0.9; y = ((y % 7) + 7) % 7; p.array[i * 3 + 1] = y; p.array[i * 3] = b[i * 3] + Math.sin(t + i) * 0.15; }
  p.needsUpdate = true; ctx.snow.material.opacity = k; }

function mkNotes(scene, ctx, notes) { ctx.notes = notes.map((n) => { const m = S.note(n.text, n.o || {}); m.position.set(...n.pos); scene.add(m); Object.assign(m.userData, { at: n.at, w: n.word, n: n.n }); return m; }); }
function popNotes(ctx, t) { for (const m of ctx.notes) { const t0 = m.userData.w ? ctx.at(m.userData.w, m.userData.at ?? 0.3, m.userData.n || 1) : (m.userData.at ?? 0.3); S.pop(m, (t - t0) * 3.5); } }

// Generischer Straßen-Shot. ppl: {a,b,c: keys|fn(ctx,d)}; names: bool; snow: k | fn(t,ctx)
function st({ cam0, cam1, look0, look1, ppl = {}, faces = {}, names = false, snow = 0, notes = [], extra, hide = [] } = {}) { return {
  setup(scene, ctx) { street(scene, ctx); mkNotes(scene, ctx, notes); for (const [k, f] of Object.entries(faces)) S.setFace(ctx[k], f); for (const k of hide) ctx[k].visible = false; if (extra && extra.setup) extra.setup(scene, ctx); },
  update(t, d, cam, ctx) {
    for (const k of ['a', 'b', 'c']) { const v = ppl[k]; S.animate(ctx[k], t + (k === 'b' ? 0.4 : k === 'c' ? 0.8 : 0), typeof v === 'function' ? v(ctx, d) : (v || [[0, 'stand']])); }
    ctx.names.forEach((m, i) => S.pop(m, names ? (t - 0.2 - i * 0.25) * 3 : 0));
    updSnow(ctx, t, typeof snow === 'function' ? snow(t, ctx, d) : snow);
    popNotes(ctx, t); if (extra && extra.update) extra.update(t, d, cam, ctx);
    camMove(cam, cam0, cam1, look0, look1, t / d); S.face(ctx.scene, cam); } }; }

// Tafel: Fakten (b2–b4) und Zeitstrahl (b13–b19)
const FACTS = [
  ['b2', { kind: 'text', text: 'THE FACTS', x: 512, y: 150, size: 110, align: 'center', color: '#ffd54f', dur: 0.6 }, 'need'],
  ['b2', { kind: 'underline', x: 270, y: 180, w: 490, color: '#ffd54f', lw: 7, dur: 0.4 }, 'know'],
  ['b4', { kind: 'text', text: 'snow stopped: 10 pm', x: 60, y: 360, size: 100, dur: 1.0 }, 'after'],
  ['b4', { kind: 'text', text: 'after 10: no snow!', x: 60, y: 530, size: 100, color: '#ff8a80', dur: 1.0 }, 'single'],
];
const X8 = 110, X9 = 360, X10 = 610, X12 = 900, TY = 300;
const TL = [
  ['b13', { kind: 'line', pts: [[X8 - 30, TY], [X12 + 40, TY]], lw: 6, dur: 0.5, t0: 0.05 }, '#'],
  ['b13', { kind: 'text', text: '8pm', x: X8, y: TY + 80, size: 78, align: 'center', dur: 0.2, t0: 0.2 }, '#'],
  ['b13', { kind: 'text', text: '9pm', x: X9, y: TY + 80, size: 78, align: 'center', dur: 0.2, t0: 0.3 }, '#'],
  ['b13', { kind: 'text', text: '10pm', x: X10, y: TY + 80, size: 78, align: 'center', dur: 0.2, t0: 0.4 }, '#'],
  ['b13', { kind: 'text', text: '12am', x: X12, y: TY + 80, size: 78, align: 'center', dur: 0.2, t0: 0.5 }, '#'],
  ['b13', { kind: 'hl', x: X8 - 30, y: TY - 40, w: X10 - X8 + 30, h: 50, color: 'rgba(144,202,249,0.55)', dur: 0.6 }, 'snowing'],
  ['b13', { kind: 'text', text: 'snowing', x: (X8 + X10) / 2, y: TY - 70, size: 80, align: 'center', color: '#90caf9', dur: 0.5 }, 'snowing'],
  ['b13', { kind: 'text', text: 'Ben jogs', x: X9, y: 530, size: 96, align: 'center', color: '#a5d6a7', dur: 0.6 }, 'nine'],
  ['b13', { kind: 'arrow', pts: [[X9, 450], [X9, TY + 100]], color: '#a5d6a7', lw: 6, head: 24, dur: 0.3 }, 'nine'],
  ['b13', { kind: 'check', x: X9 + 140, y: 520, w: 70, h: 55, color: '#a5d6a7', lw: 9, dur: 0.3 }, 'matches'],
  ['b17', { kind: 'text', text: 'parked since 8pm', x: X8 - 40, y: 680, size: 90, dur: 0.9 }, 'home'],
  ['b17', { kind: 'text', text: '= buried in snow', x: X8 - 40, y: 790, size: 90, color: '#90caf9', dur: 0.9 }, 'buried'],
  ['b18', { kind: 'text', text: 'drove before 10', x: X8 - 40, y: 680, size: 90, dur: 0.9 }, 'driven'],
  ['b18', { kind: 'text', text: '= snowed over again', x: X8 - 40, y: 790, size: 90, color: '#90caf9', dur: 0.9 }, 'covered'],
  ['b19', { kind: 'text', text: 'Carl drove', x: 770, y: 570, size: 96, align: 'center', color: '#ff8a80', dur: 0.6 }, 'drove'],
  ['b19', { kind: 'arrow', pts: [[770, 480], [770, TY + 100]], color: '#ff8a80', lw: 7, head: 26, dur: 0.3 }, 'after'],
  ['b19', { kind: 'circle', x: 770, y: 530, w: 400, h: 130, color: '#ff5252', lw: 9, dur: 0.5 }, 'home'],
];
function boardShot(list, key, { camA = camBoard, camB = null, keys = null, wipe = [] } = {}) { return {
  setup(scene, ctx) { classroom(scene, ctx); fill(ctx.board, list, key, ctx); const its = ctx.board.userData.board.items;
    // Zeilen eines früheren Beats ausblenden (Tafel wird an dieser Stelle neu beschrieben)
    if (wipe.length) ctx.board.userData.board.items = its.filter((it) => !wipe.includes(it.text));
    ctx.tc = S.stickman({ hair: 'cap', acc: { type: 'hat', color: 0x5d4037 }, face: 'smile' }); ctx.tc.position.set(1.85, 0, -2.2); scene.add(ctx.tc); scene.add(new THREE.HemisphereLight(0xffffff, 0x888888, 1.6)); },
  update(t, d, cam, ctx) { tickBoard(ctx, t, cam); const tip = ctx.board.userData.board.tip; S.animate(ctx.tc, t, keys || [[0, tip ? 'pointL' : 'chin']]);
    const b = camB || [[camA[0][0] + 0.25, camA[0][1] - 0.05, camA[0][2] - 0.35], camA[1]]; camMove(cam, camA[0], b[0], camA[1], b[1], t / d); S.face(ctx.scene, cam); } }; }

const WIDE0 = [0.4, 4.5, 21], WIDE1 = [0, 2.0, 14.5], WL = [0, 2.3, 0];
const close = (n, dz = 3.2, dy = 1.55) => [[PP(n)[0] + 0.35, dy, PP(n)[2] + dz], [PP(n)[0] + 0.15, dy - 0.05, PP(n)[2] + dz - 0.6], [PP(n)[0] + 0.3, 1.35, PP(n)[2]]];
const carCam = (n) => [[HX[n] + 1.6, 2.4, CZ + 3.4], [HX[n] + 1.1, 2.1, CZ + 2.6], [HX[n], 0.8, CZ]];
const quote = (n, text, word, hl) => ({ text, pos: [PP(n)[0] + 0.55, 2.45, PP(n)[2] + 0.1], o: { size: 0.085, bgc: '#ffffff', hl }, word });

export const shots = {
  // 1 Hook: rasanter Push-In auf die Straße, drei Nachbarn, „LIAR?“
  hook: st({ cam0: [0.6, 6.5, 30], cam1: WIDE1, look0: [0, 2.6, 0], look1: WL, names: true, ppl: { a: [[0, 'hips']], b: [[0, 'shrug']], c: [[0, 'stand']] },
    notes: [{ text: 'WHO IS LYING?', pos: [0, 0.9, 4.5], o: { size: 0.4, color: '#c62828', bgc: '#ffffff' }, word: 'lying', at: 2.0 }] }),
  // 2 Fakten-Tafel
  b2: boardShot(FACTS, 'b2', { camA: [[0, 2.2, 2.7], [0, 2.3, BOARD.z]] }),
  // 3 Schneefall, stoppt bei „stopped“
  b3: st({ cam0: [1.5, 2.6, 11], cam1: [0.8, 2.2, 9], look0: [0, 2.0, 0], look1: [0, 1.8, 0], snow: (t, ctx) => clamp01(1 - (t - ctx.at('stopped', 2.4)) * 1.5),
    notes: [{ text: 'snowing\nall evening', pos: [-1.0, 3.2, 3.0], o: { size: 0.17, color: '#1565c0', bgc: '#ffffff' }, word: 'snowed' }, { text: 'STOP: 10 PM', pos: [1.0, 2.6, 3.0], o: { size: 0.2, color: '#c62828', bgc: '#ffffff' }, word: 'ten' }] }),
  b4: boardShot(FACTS, 'b4'),
  // 5–7 Aussagen
  b5: st({ cam0: close('anna')[0], cam1: close('anna')[1], look0: close('anna')[2], look1: close('anna')[2], ppl: { a: [[0, 'hips'], [1.0, 'point']] }, faces: { a: 'smile' },
    notes: [quote('anna', '"Home all evening,\nwatching TV."', 'home', 'Home all evening')] }),
  b6: st({ cam0: close('ben')[0], cam1: close('ben')[1], look0: close('ben')[2], look1: close('ben')[2], ppl: { b: (ctx) => [[0, 'cheer'], [ctx.at('bed', 2.0), 'shrug']] }, faces: { b: 'happy' },
    notes: [quote('ben', '"Jogging at 9,\nthen bed."', 'jogging', 'Jogging at 9')] }),
  b7: st({ cam0: close('carl')[0], cam1: close('carl')[1], look0: close('carl')[2], look1: close('carl')[2], ppl: { c: [[0, 'hips']] }, faces: { c: 'smirk' },
    notes: [quote('carl', '"Home since 8.\nNever left."', 'home', 'Never left')] }),
  // 8 drei Autos
  b8: st({ cam0: [-0.8, 4.4, 13.5], cam1: [0, 3.9, 12.2], look0: [0, 0.9, 1], look1: [0, 0.9, 1], ppl: {}, hide: ['a', 'b', 'c'],
    notes: ['anna', 'ben', 'carl'].map((n, i) => ({ text: n[0].toUpperCase() + n.slice(1) + "'s car", pos: [HX[n], 1.9, CZ + 1.3], o: { size: 0.34, bgc: '#ffffff' }, at: 0.5 + i * 0.4 })) }),
  // 9 Wer lügt? 5 Sekunden
  b9: st({ cam0: [0, 2.3, 10.5], cam1: [0, 2.1, 9.0], look0: [0, 1.4, 1.5], look1: [0, 1.4, 1.5], names: true, ppl: { a: [[0, 'think']], b: [[0, 'chin']], c: [[0, 'think']] }, faces: { a: 'o', b: 'o', c: 'o' },
    notes: [{ text: '5 seconds', pos: [0, 3.0, 2.6], o: { size: 0.4, hl: '5 seconds' }, word: 'five' }, { text: 'comment the name!', pos: [0, 0.8, 4.0], o: { size: 0.3, bgc: '#ffffff' }, word: 'write' }] }),
  // 10 Denkpause: ganze Straße mit allen Hinweisen, Mitte frei
  denk: st({ cam0: [0, 5.5, 15.5], cam1: [0, 5.3, 14.8], look0: [0, 0.6, 1.5], look1: [0, 0.6, 1.5], names: true }),
  // 11 Man denkt an Ben
  b11: st({ cam0: close('ben', 3.6)[0], cam1: close('ben', 3.6)[1], look0: close('ben')[2], look1: close('ben')[2], ppl: { b: [[0, 'shrug']] }, faces: { b: 'sad' },
    notes: [{ text: 'BEN?', pos: [PP('ben')[0] + 0.7, 2.35, PP('ben')[2]], o: { size: 0.16, color: '#c62828', bgc: '#ffffff' }, word: 'ben' }, { text: 'was outside', pos: [PP('ben')[0] + 0.8, 1.2, PP('ben')[2] + 0.3], o: { size: 0.09, bgc: '#ffffff' }, word: 'outside' }] }),
  // 12 Bens Fußspuren zugeschneit
  b12: st({ cam0: [HX.ben - 0.2, 2.6, 6.6], cam1: [HX.ben - 0.6, 1.6, 4.9], look0: [HX.ben - 0.8, 0, 3.0], look1: [HX.ben - 0.8, 0, 3.2], hide: ['b'],
    notes: [{ text: 'footprints:\ncovered with snow', pos: [HX.ben - 0.8, 0.55, 3.6], o: { size: 0.085, bgc: '#ffffff', hl: 'covered' }, word: 'covered' }] }),
  // 13 Zeitstrahl: Ben um 9, Schnee bis 10
  b13: boardShot(TL, 'b13', { camA: [[0, 2.15, 2.6], [0, 2.2, BOARD.z]] }),
  // 14 Annas Auto voller Schnee
  b14: st({ cam0: carCam('anna')[0], cam1: carCam('anna')[1], look0: carCam('anna')[2], look1: carCam('anna')[2], hide: ['a'],
    notes: [{ text: 'buried in snow', pos: [HX.anna, 1.75, CZ + 0.6], o: { size: 0.1, color: '#1565c0', bgc: '#ffffff' }, word: 'buried' }, { text: 'not moved since\nbefore 10 pm', pos: [HX.anna + 0.35, 0.45, CZ + 1.7], o: { size: 0.075, bgc: '#ffffff' }, word: 'moved' }] }),
  // 15 „Now look at Carl's car“ – Push-In
  b15: st({ cam0: [HX.carl - 1.5, 3.4, CZ + 6.5], cam1: [HX.carl + 0.6, 2.2, CZ + 3.0], look0: [HX.carl, 1.0, CZ], look1: [HX.carl, 0.7, CZ], hide: ['c'],
    notes: [{ text: '?', pos: [HX.carl + 0.2, 1.8, CZ + 0.3], o: { size: 0.3, color: '#c62828' }, word: 'car' }] }),
  // 16 kein Schnee auf dem Dach, frische Reifenspuren
  b16: st({ cam0: [HX.carl + 1.3, 2.6, CZ + 3.6], cam1: [HX.carl + 0.9, 2.3, CZ + 4.2], look0: [HX.carl, 0.8, CZ + 0.5], look1: [HX.carl, 0.2, CZ + 2.3], hide: ['c'],
    notes: [{ text: 'NO snow on roof', pos: [HX.carl, 1.55, CZ + 0.2], o: { size: 0.1, color: '#c62828', bgc: '#ffffff' }, word: 'roof' }, { text: 'fresh tire tracks', pos: [HX.carl, 0.35, CZ + 2.8], o: { size: 0.1, color: '#c62828', bgc: '#ffffff' }, word: 'tracks' }] }),
  // 17 Vergleich Anna vs. Carl (Tafel)
  b17: boardShot(TL, 'b17', { camA: [[0, 1.95, 2.6], [0, 1.9, BOARD.z]] }),
  b18: boardShot(TL, 'b18', { camA: [[0, 1.95, 2.6], [0, 1.9, BOARD.z]], wipe: ['parked since 8pm', '= buried in snow'] }),
  b19: boardShot(TL, 'b19', { camA: [[0, 2.2, 2.4], [0, 2.2, BOARD.z]], camB: [[0.1, 2.15, 2.1], [0, 2.2, BOARD.z]], wipe: ['parked since 8pm', '= buried in snow', 'drove before 10', '= snowed over again'] }),
  // 20 Carl lügt
  b20: st({ cam0: close('carl', 2.6)[0], cam1: close('carl', 1.9)[1], look0: close('carl')[2], look1: close('carl')[2], ppl: { c: [[0, 'scared']] }, faces: { c: 'shock' },
    notes: [{ text: 'LIAR!', pos: [PP('carl')[0] + 0.5, 2.25, PP('carl')[2] + 0.1], o: { size: 0.2, color: '#c62828', bgc: '#ffffff' }, word: 'lying' }] }),
  // 21 CTA + Rückfahrt zum Hook-Bild (Loop)
  cta: st({ cam0: [0, 2.3, 9.0], cam1: [0.6, 6.5, 30], look0: [0, 1.4, 1.5], look1: [0, 2.0, 0], names: true, ppl: { a: [[0, 'wave']], b: [[0, 'wave']], c: [[0, 'facepalm']] }, faces: { a: 'happy', b: 'happy', c: 'sad' },
    notes: [{ text: 'comment below!', pos: [0, 0.9, 4.5], o: { size: 0.4, bgc: '#ffffff' }, word: 'tell' }] }),
};
