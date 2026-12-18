// RE02 (EN) „Three switches, one bulb“ im Sticker-Stil: flaches Puppenhaus im Schnitt (Keller → Erdgeschoss → Dachboden),
// Strichmännchen an den Schaltern, Logik live an der Kreidetafel (2 Zustände reichen nicht → Wärme als dritter Hinweis).
import * as THREE from 'three';
import * as W from '../world.js';
import * as S from '../sticker.js';
import * as D from '../detail.js';
import { classroom, fill, tickBoard, camBoard, BOARD } from './_raetsel.js';
const { camMove, clamp01, lerp } = W;

export const sky = new Proxy({}, { get: () => 'indoor' });
export const fx = { bloom: [0.1, 0.35, 0.95] };

const SW = [[-0.5, 1.35, -1.38], [0, 1.35, -1.38], [0.5, 1.35, -1.38]];
const BULB = [0.4, 7.15, -0.3];
const GLASS = [BULB[0], BULB[1] - 0.17, BULB[2]];

function schalter() { const g = new THREE.Group(); const pl = S.block(0.26, 0.38, 0.04, 0xffffff); g.add(S.ink(pl));
  const pv = new THREE.Group(); pv.position.z = 0.04; g.add(pv);
  const lv = S.block(0.07, 0.17, 0.07, 0x37474f); lv.position.y = 0.05; pv.add(lv); const kn = S.block(0.1, 0.055, 0.1, 0xd32f2f); kn.position.y = 0.14; pv.add(kn);
  const led = new THREE.Mesh(new THREE.CircleGeometry(0.03, 16), new THREE.MeshBasicMaterial({ color: 0x333333, toneMapped: false })); led.position.set(0, -0.14, 0.03); g.add(led);
  g.userData.lever = pv; g.userData.led = led; return g; }
function setSwitch(s, on) { s.userData.lever.rotation.x = on ? -0.75 : 0.75; s.userData.led.material.color.setHex(on ? 0x3bff7a : 0x333333); }

function birne(scene) { const g = new THREE.Group(); const w = S.block(0.02, 0.8, 0.02, 0x222222); w.position.y = 0.4; g.add(w); const so = S.block(0.09, 0.12, 0.09, 0x6d4c41); g.add(so);
  const glass = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 14), new THREE.MeshStandardMaterial({ color: 0xf3efe2, transparent: true, opacity: 0.85, roughness: 0.2, emissive: 0x000000 })); glass.position.y = -0.17; glass.scale.y = 1.15; g.add(glass);
  const fil = S.block(0.08, 0.03, 0.01, 0x8d6e63); fil.position.y = -0.16; g.add(fil);
  const led = new THREE.Group(); led.visible = false; const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.08, 0.1, 16), S.flat(0xeceff1)); ring.position.y = -0.06; led.add(ring); g.add(led);
  const halo = D.halo(0xffe7a0, 1.6, 0); halo.position.y = -0.17; g.add(halo); const pl = new THREE.PointLight(0xffd98a, 0, 7, 1.5); pl.position.y = -0.25; g.add(pl);
  g.position.set(...BULB); scene.add(g); g.userData = { glass, halo, pl, fil, led }; return g; }
// Zustand: 'off' | 'on' | 'warm' | 'cold' | 'led'
function bulb(b, z, k = 1) { const u = b.userData; const m = u.glass.material;
  m.emissive.setHex(0x000000); m.emissiveIntensity = 1; u.halo.material.opacity = 0; u.pl.intensity = 0; m.color.setHex(0xf3efe2);
  u.led.visible = z === 'led'; u.fil.visible = z !== 'led'; u.glass.scale.set(z === 'led' ? 1.05 : 1, z === 'led' ? 0.9 : 1.15, z === 'led' ? 1.05 : 1);
  if (z === 'on') { m.emissive.setHex(0xfff0b0); m.emissiveIntensity = 2.2 * k; u.halo.material.color.setHex(0xffe7a0); u.halo.material.opacity = 0.9 * k; u.halo.scale.setScalar(1.8); u.pl.intensity = 10 * k; }
  if (z === 'warm') { m.emissive.setHex(0xff6d2a); m.emissiveIntensity = 0.45 * k; u.halo.material.color.setHex(0xff7a30); u.halo.material.opacity = 0.5 * k; u.halo.scale.setScalar(1.1); u.pl.color.setHex(0xff7a30); u.pl.intensity = 1.5 * k; }
  if (z === 'cold') { m.color.setHex(0xdcecff); u.halo.material.color.setHex(0x7fb6ff); u.halo.material.opacity = 0.3 * k; u.halo.scale.setScalar(0.9); }
  if (z === 'led') { m.color.setHex(0xffffff); m.emissive.setHex(0xe8f4ff); m.emissiveIntensity = 1.6 * k; u.halo.material.color.setHex(0xe8f4ff); u.halo.material.opacity = 0.8 * k; u.halo.scale.setScalar(1.6); u.pl.color.setHex(0xeaf4ff); u.pl.intensity = 8 * k; } }
// aufsteigende Wärme-Schlieren
function heat(scene, ctx) { ctx.hz = []; for (let i = 0; i < 7; i++) { const s = D.halo(0xff8a3d, 0.25, 0); s.userData.o = i / 7; scene.add(s); ctx.hz.push(s); } }
function updHeat(ctx, t, k) { (ctx.hz || []).forEach((s, i) => { const q = (t * 0.55 + s.userData.o) % 1; s.position.set(GLASS[0] + Math.sin(t * 3 + i) * 0.07, GLASS[1] + 0.05 + q * 0.6, GLASS[2] + 0.12); s.material.opacity = 0.55 * k * Math.sin(q * Math.PI); s.scale.setScalar(0.12 + q * 0.25); }); }

// Flaches Illustrations-Puppenhaus im Schnitt: Keller (0–2.6), EG (2.8–5.3), Dachboden (5.5–8.3)
function house(scene, ctx) {
  ctx.scene = scene;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), S.flat(0x8bc06a)); ground.rotation.x = -Math.PI / 2; ground.position.set(0, 2.61, -12); scene.add(ground);
  const earth = S.block(30, 2.62, 3.4, 0x9c7a5b); earth.position.set(0, 1.3, -3.3); scene.add(earth);
  for (const x of [-9.6, 9.6]) { const e = S.block(14, 2.62, 6, 0x9c7a5b); e.position.set(x, 1.3, 0.6); scene.add(S.ink(e)); const g = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), S.flat(0x8bc06a)); g.rotation.x = -Math.PI / 2; g.position.set(x, 2.62, 0.6); scene.add(g); }
  // Wände je Stockwerk eigene Farbe
  for (const [y, h, c] of [[1.3, 2.6, 0xb8bec6], [4.05, 2.5, 0xf2dfb8], [6.9, 2.8, 0xd9c2a0]]) { const w = S.block(5.2, h, 0.1, c); w.position.set(0, y, -1.55); scene.add(w); }
  for (const x of [-2.65, 2.65]) { const s = S.block(0.15, 5.4, 3.2, 0xffffff); s.position.set(x, 2.7, 0); scene.add(S.ink(s)); }
  for (const [y, x0, x1, z0, z1] of [[2.7, -2.7, 1.45, -1.6, 1.6], [2.7, 1.45, 2.7, 1.25, 1.6], [5.4, -1.7, 2.7, -1.6, 1.6], [5.4, -2.7, -1.7, -1.6, 0.45], [5.4, -2.7, -1.7, 1.35, 1.6]]) {
    const c = S.block(x1 - x0, 0.2, z1 - z0, 0xa1887f); c.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); scene.add(S.ink(c)); }
  const kf = S.block(5.2, 0.05, 3.2, 0x7d8288); kf.position.set(0, 0.02, 0); scene.add(kf);
  // Giebeldach
  const rh = 2.8, hw = 2.85; for (const s of [-1, 1]) { const r = S.block(Math.hypot(hw, rh) + 0.35, 0.2, 3.6, 0xc0503a); r.position.set(s * hw / 2, 5.5 + rh / 2, 0); r.rotation.z = -s * Math.atan2(rh, hw); scene.add(S.ink(r)); }
  const gable = new THREE.Shape(); gable.moveTo(-hw, 0); gable.lineTo(hw, 0); gable.lineTo(0, rh); gable.lineTo(-hw, 0); const gm = new THREE.Mesh(new THREE.ShapeGeometry(gable), S.flat(0xd9c2a0)); gm.position.set(0, 5.5, -1.48); scene.add(gm);
  const beam = S.block(4.0, 0.14, 0.14, 0x6d4c41); beam.position.set(0, 7.4, -1.0); scene.add(S.ink(beam));
  for (const [x, z, s] of [[-1.5, -0.9, 0.55], [-0.95, -1.0, 0.42], [1.7, -0.95, 0.5]]) { const c = S.block(s, s * 0.8, s, 0xd7a86e); c.position.set(x, 5.5 + s * 0.4, z); scene.add(S.ink(c)); }
  // Erdgeschoss: Sofa, Fenster, Bild
  const sofa = S.block(1.4, 0.45, 0.6, 0x5c6bc0); sofa.position.set(-0.8, 3.05, -1.1); scene.add(S.ink(sofa)); const sb = S.block(1.4, 0.5, 0.15, 0x5c6bc0); sb.position.set(-0.8, 3.45, -1.38); scene.add(S.ink(sb));
  const win = S.block(0.9, 0.8, 0.03, 0x9fd3f0); win.position.set(1.1, 4.2, -1.48); scene.add(S.ink(win));
  // Keller: Regal, Rohr, Waschmaschine
  const shelf = S.block(0.8, 1.5, 0.3, 0x8d6e63); shelf.position.set(-1.95, 0.75, -1.25); scene.add(S.ink(shelf));
  for (let i = 0; i < 6; i++) { const j = S.block(0.14, 0.18, 0.14, [0xff8f00, 0xc62828, 0x7cb342][i % 3]); j.position.set(-2.2 + (i % 3) * 0.25, 0.7 + Math.floor(i / 3) * 0.55, -1.15); scene.add(j); }
  const wm = S.block(0.6, 0.8, 0.55, 0xffffff); wm.position.set(1.0, 0.4, -1.15); scene.add(S.ink(wm)); const door = new THREE.Mesh(new THREE.CircleGeometry(0.17, 24), S.flat(0x90a4ae)); door.position.set(1.0, 0.42, -0.87); scene.add(door);
  const pipe = S.block(5, 0.08, 0.08, 0x90a4ae); pipe.position.set(0, 2.35, -1.4); scene.add(pipe);
  // Kabel von Schalter 2 hoch zur Lampe (gelb)
  const cab = S.block(0.035, 5.9, 0.03, 0xffb300); cab.position.set(0, 4.45, -1.48); scene.add(cab); const cab2 = S.block(0.44, 0.035, 0.03, 0xffb300); cab2.position.set(0.2, 7.4, -1.47); scene.add(cab2);
  // Treppe Keller → EG (rechts), Leiter EG → Dachboden (links)
  for (let i = 0; i < 9; i++) { const st = S.block(0.9, 0.12, 0.3, 0x8d6e63); st.position.set(2.05, 0.3 * (i + 1), 1.2 - i * 0.28); scene.add(S.ink(st)); }
  for (let i = 0; i < 9; i++) { const st = S.block(0.7, 0.06, 0.08, 0x6d4c41); st.position.set(-2.2, 2.85 + i * 0.3, 0.9); scene.add(st); } for (const x of [-2.52, -1.88]) { const r = S.block(0.06, 2.8, 0.08, 0x6d4c41); r.position.set(x, 4.1, 0.9); scene.add(r); }
  // Schalter + Birne
  ctx.sw = SW.map((p) => { const s = schalter(); s.position.set(...p); scene.add(s); setSwitch(s, false); return s; });
  ctx.b = birne(scene); bulb(ctx.b, 'off');
  // Nummern über den Schaltern
  ctx.nums = SW.map((p, i) => { const n = S.note(String(i + 1), { size: 0.09 }); n.position.set(p[0], p[1] + 0.33, p[2] + 0.06); scene.add(n); return n; });
  // Strichmännchen
  ctx.you = S.stickman({ hair: 'cap', acc: { type: 'beanie', color: 0xef6c00 }, face: 'neutral' }); ctx.you.position.set(-1.0, 0.05, -0.2); scene.add(ctx.you);
  ctx.you.scale.setScalar(0.92);
}

// Notizen: [{text, pos, o, word|at, n}]
function mkNotes(scene, ctx, notes) { ctx.notes = notes.map((n) => { const m = S.note(n.text, n.o || {}); m.position.set(...n.pos); scene.add(m); Object.assign(m.userData, { at: n.at, w: n.word, n: n.n }); return m; }); }
function popNotes(ctx, t) { for (const m of ctx.notes) { const t0 = m.userData.w ? ctx.at(m.userData.w, m.userData.at ?? 0.3, m.userData.n || 1) : (m.userData.at ?? 0.3); S.pop(m, (t - t0) * 3.5); } }

// Generischer Haus-Shot
// man: {pos:[x,y,z] | fn(t,d,ctx)->[x,y,z], keys, face}; sw: [a,b,c] | fn(t,ctx)->[..]; bl: 'off'.. | fn(t,ctx)->[z,k]; hot: k | fn
function hs({ cam0, cam1, look0, look1, man = {}, sw = [0, 0, 0], bl = 'off', hot = 0, notes = [], extra } = {}) { return {
  setup(scene, ctx) { house(scene, ctx); heat(scene, ctx); mkNotes(scene, ctx, notes); if (man.face) S.setFace(ctx.you, man.face); if (man.hide) ctx.you.visible = false; if (extra && extra.setup) extra.setup(scene, ctx); },
  update(t, d, cam, ctx) {
    const s = typeof sw === 'function' ? sw(t, ctx, d) : sw; ctx.sw.forEach((x, i) => setSwitch(x, !!s[i]));
    const b = typeof bl === 'function' ? bl(t, ctx, d) : Array.isArray(bl) ? bl : [bl, 1]; bulb(ctx.b, b[0], b[1]);
    updHeat(ctx, t, typeof hot === 'function' ? hot(t, ctx, d) : hot);
    const pos = typeof man.pos === 'function' ? man.pos(t, d, ctx) : man.pos; if (pos) ctx.you.position.set(...pos);
    if (man.walk && man.walk(t, d, ctx)) S.setPose(ctx.you, S.walkPose(t * 1.6)); else S.animate(ctx.you, t, typeof man.keys === 'function' ? man.keys(ctx, d) : (man.keys || [[0, 'stand']]));
    if (man.faceAt) for (const [w, f, fb] of man.faceAt) if (t > ctx.at(w, fb ?? 0.5)) S.setFace(ctx.you, f);
    popNotes(ctx, t); if (extra && extra.update) extra.update(t, d, cam, ctx);
    camMove(cam, cam0, cam1, look0, look1, t / d); S.face(ctx.scene, cam); } }; }

// Tafel
const BT = [
  ['b13', { kind: 'text', text: 'A bulb shows:', x: 60, y: 160, size: 105, dur: 0.9 }, 'bulb'],
  ['b13', { kind: 'text', text: 'ON', x: 130, y: 330, size: 140, color: '#ffd54f', dur: 0.4 }, 'on'],
  ['b13', { kind: 'text', text: 'OFF', x: 560, y: 330, size: 140, color: '#90caf9', dur: 0.4 }, 'off'],
  ['b13', { kind: 'text', text: '= 2 answers', x: 160, y: 500, size: 115, dur: 0.8 }, 'two'],
  ['b14', { kind: 'text', text: '3 switches need', x: 60, y: 670, size: 105, dur: 0.9 }, 'three'],
  ['b14', { kind: 'text', text: '3 answers!', x: 60, y: 810, size: 125, color: '#ff8a80', dur: 0.7 }, 'enough'],
  ['b14', { kind: 'circle', x: 590, y: 800, w: 380, h: 140, color: '#ffd54f', lw: 9, dur: 0.5 }, 'third'],
];
const SUM = [
  ['sum', { kind: 'text', text: 'ON  =  switch 2', x: 60, y: 210, size: 112, color: '#ffd54f', dur: 0.5, t0: 0.15 }, '#'],
  ['sum', { kind: 'text', text: 'OFF + WARM  =  1', x: 60, y: 470, size: 112, color: '#ffab91', dur: 0.5, t0: 0.6 }, '#'],
  ['sum', { kind: 'text', text: 'OFF + COLD  =  3', x: 60, y: 730, size: 112, color: '#90caf9', dur: 0.5, t0: 1.05 }, '#'],
];
function boardShot(list, key, { camA = camBoard, camB = null, keys = null } = {}) { return {
  setup(scene, ctx) { classroom(scene, ctx); fill(ctx.board, list, key, ctx);
    ctx.tc = S.stickman({ hair: 'cap', acc: { type: 'glasses', color: 0xf2b705 }, face: 'smile' }); ctx.tc.position.set(1.85, 0, -2.2); scene.add(ctx.tc); },
  update(t, d, cam, ctx) { tickBoard(ctx, t, cam); const tip = ctx.board.userData.board.tip; S.animate(ctx.tc, t, keys || [[0, tip ? 'pointL' : 'hips']]);
    const b = camB || [[camA[0][0] + 0.25, camA[0][1] - 0.05, camA[0][2] - 0.35], camA[1]]; camMove(cam, camA[0], b[0], camA[1], b[1], t / d); S.face(ctx.scene, cam); } }; }

// Kamera-Positionen
const WIDE0 = [0.3, 4.6, 17.5], WIDE1 = [0, 4.3, 12.8], WL = [0, 4.2, 0];
const BASE0 = [-0.1, 1.55, 4.6], BASE1 = [-0.3, 1.5, 3.8], BL = [-0.35, 1.3, -1.2];
const SWC0 = [0.1, 1.45, 1.45], SWC1 = [0, 1.42, 1.05], SWL = [0, 1.38, -1.38];
const ATTW0 = [0.15, 6.5, 4.0], ATTW1 = [0.1, 6.55, 3.4], ATWL = [0.05, 6.55, -0.3];
const ATT0 = [0.5, 6.75, 2.4], ATT1 = [0.42, 6.85, 1.7], ATL = [0.4, 6.9, -0.3];
const at = (w, fb) => (ctx) => ctx.at(w, fb);
const after = (w, fb) => (t, ctx) => t > ctx.at(w, fb);

export const shots = {
  // 1 Hook: rasanter Push-In aufs Haus, Schalter unten, Birne oben
  hook: hs({ cam0: [0.6, 5.5, 24], cam1: WIDE1, look0: [0, 4.6, 0], look1: WL, man: { keys: [[0, 'think']], face: 'o' },
    bl: (t) => [t < 1.6 && Math.floor(t * 5) % 2 ? 'on' : 'off', 1],
    notes: [{ text: '?', pos: [1.2, 7.0, 1.0], o: { size: 2.0, color: '#c62828' }, at: 1.2 }] }),
  // 2 Keller, drei Schalter
  b2: hs({ cam0: BASE0, cam1: BASE1, look0: BL, look1: BL, man: { keys: [[0, 'stand'], [1.2, 'point']], face: 'neutral' },
    notes: [{ text: 'BASEMENT', pos: [0, 2.1, -1.3], o: { size: 0.2, bgc: '#ffffff' }, word: 'basement' }] }),
  // 3 alle aus
  b3: hs({ cam0: SWC0, cam1: SWC1, look0: SWL, look1: SWL, man: { hide: true },
    notes: SW.map((p, i) => ({ text: 'OFF', pos: [p[0], p[1] - 0.32, p[2] + 0.08], o: { size: 0.09, color: '#555' }, at: 0.4 + i * 0.2 })) }),
  // 4 Kamera fährt am Kabel hoch zur Birne
  b4: hs({ cam0: [-0.3, 1.6, 3.8], cam1: [0.35, 6.7, 2.6], look0: [0, 1.4, -1.4], look1: ATL, man: { keys: [[0, 'pointUp']], face: 'o' },
    notes: [{ text: 'ATTIC', pos: [-0.5, 6.45, -1.2], o: { size: 0.2, bgc: '#ffffff' }, word: 'attic' }, { text: 'only 1 switch\nworks this bulb', pos: [0.4, 6.4, 0.2], o: { size: 0.11, hl: '1 switch' }, word: 'bulb' }] }),
  // 5 die anderen zwei tun nichts
  b5: hs({ cam0: SWC0, cam1: [0.05, 1.4, 1.2], look0: SWL, look1: SWL, man: { hide: true },
    notes: [{ text: 'do nothing', pos: [0, 0.95, -1.3], o: { size: 0.11, color: '#c62828' }, word: 'nothing' }] }),
  // 6 vom Keller aus sieht man den Dachboden nicht
  b6: hs({ cam0: [3.2, 4.3, 12.5], cam1: [2.4, 4.2, 11.0], look0: WL, look1: WL, man: { keys: [[0, 'pointUp'], [1.4, 'shrug']], face: 'sad' },
    notes: [{ text: "can't see\nup there!", pos: [0.3, 3.9, 0.8], o: { size: 0.45, hl: "can't see" }, word: 'see' }] }),
  // 7 beliebig oft schalten
  b7: hs({ cam0: [0.6, 1.6, 2.6], cam1: [0.4, 1.5, 2.0], look0: [0, 1.3, -1.3], look1: [0, 1.3, -1.3], man: { pos: [-0.75, 0.05, -0.75], keys: [[0, 'point']], face: 'happy' },
    sw: (t) => [Math.floor(t * 3) % 2, Math.floor(t * 3 + 1) % 2, Math.floor(t * 2.2) % 2],
    notes: [{ text: 'flip as much\nas you want', pos: [0.35, 2.05, -0.9], o: { size: 0.11 }, word: 'flip' }] }),
  // 8 nur EINMAL hochgehen
  b8: hs({ cam0: [-2.5, 4.4, 13.5], cam1: [-1.6, 4.3, 12.0], look0: WL, look1: WL, man: { keys: [[0, 'pointUp']], face: 'o' },
    notes: [{ text: 'ONLY 1 TRIP\nUPSTAIRS', pos: [0.3, 4.3, 0.9], o: { size: 0.5, hl: 'ONLY 1 TRIP' }, word: 'once' }] }),
  // 9 Welcher Schalter?
  b9: hs({ cam0: BASE0, cam1: BASE1, look0: BL, look1: BL, man: { keys: [[0, 'headScratch']], face: 'o' },
    notes: SW.map((p, i) => ({ text: '?', pos: [p[0], p[1] + 0.62, p[2] + 0.1], o: { size: 0.14, color: '#c62828' }, at: 0.5 + i * 0.35 })) }),
  // 10 Zeitansage
  b10: hs({ cam0: [0.3, 1.6, 2.9], cam1: [0.15, 1.55, 2.4], look0: [0, 1.5, 0.1], look1: [0, 1.5, 0.1], man: { keys: [[0, 'think']], face: 'o' },
    notes: [{ text: '6 seconds', pos: [-0.05, 2.15, 0.3], o: { size: 0.1, hl: '6 seconds' }, word: 'six' }, { text: 'comment\nyour plan!', pos: [-0.1, 0.95, 0.5], o: { size: 0.075 }, word: 'write' }] }),
  // 11 Denkpause: ganzes Haus, Mitte frei
  denk: hs({ cam0: [0, 4.2, 13.5], cam1: [0, 4.2, 13.0], look0: WL, look1: WL, man: { keys: [[0, 'think']], face: 'neutral' } }),
  // 12 Erste Idee: einen Schalter umlegen und gucken
  b12: hs({ cam0: [0.6, 1.6, 2.6], cam1: [0.4, 1.5, 2.1], look0: [0, 1.3, -1.3], look1: [0, 1.3, -1.3], man: { pos: [-0.75, 0.05, -0.75], keys: [[0, 'stand'], [1.0, 'point']], face: 'smile' },
    sw: (t, ctx) => [t > ctx.at('flip', 1.6) + 0.3 ? 1 : 0, 0, 0],
    notes: [{ text: 'flip one,\ngo look?', pos: [0.35, 2.05, -0.9], o: { size: 0.11 }, word: 'flip' }] }),
  // 13–14 Tafel: zwei Zustände reichen nicht
  b13: boardShot(BT, 'b13'),
  b14: boardShot(BT, 'b14', { camA: [[0, 2.0, 2.4], [0, 1.95, BOARD.z]] }),
  // 15 Dritter Hinweis = Wärme
  b15: hs({ cam0: ATT0, cam1: ATT1, look0: ATL, look1: ATL, man: { hide: true }, bl: ['warm', 1], hot: (t, ctx) => clamp01((t - ctx.at('heat', 1) + 0.2) * 2),
    notes: [{ text: 'HEAT', pos: [0.4, 6.35, 0.1], o: { size: 0.2, color: '#e65100', hl: 'HEAT' }, word: 'heat' }] }),
  // 16 Schalter 1 an, 10 Minuten warten
  b16: hs({ cam0: [0.6, 1.6, 2.6], cam1: [0.4, 1.5, 2.1], look0: [0, 1.3, -1.3], look1: [0, 1.3, -1.3], man: { pos: [-0.75, 0.05, -0.75], keys: (ctx) => [[0, 'stand'], [ctx.at('one', 0.6), 'point'], [ctx.at('leave', 1.6), 'hips']], face: 'smile' },
    sw: (t, ctx) => [t > ctx.at('on', 0.9) ? 1 : 0, 0, 0],
    notes: [{ text: 'switch 1: ON', pos: [-0.5, 1.85, -1.25], o: { size: 0.075, bgc: '#ffd54f' }, word: 'on' }, { text: '10 min', pos: [0.5, 2.05, -1.0], o: { size: 0.13, hl: '10 min' }, word: 'ten' }] }),
  // 17 alte Glühbirne wird heiß
  b17: hs({ cam0: ATT0, cam1: ATT1, look0: ATL, look1: ATL, man: { hide: true }, bl: ['on', 1], hot: 1,
    notes: [{ text: 'old bulb\n= gets HOT', pos: [0.4, 6.35, 0.1], o: { size: 0.1, hl: 'HOT' }, word: 'hot' }] }),
  // 18 nach 10 Minuten Schalter 1 aus
  b18: hs({ cam0: SWC0, cam1: SWC1, look0: SWL, look1: SWL, man: { hide: true }, sw: (t, ctx) => [t < ctx.at('off', 1.3) ? 1 : 0, 0, 0],
    notes: [{ text: '10 min later', pos: [0, 1.85, -1.3], o: { size: 0.08 }, word: 'after' }, { text: 'switch 1: OFF', pos: [-0.25, 0.97, -1.3], o: { size: 0.075, bgc: '#90caf9' }, word: 'off' }] }),
  // 19 Schalter 2 an und hoch – Strichmännchen läuft zur Treppe
  b19: hs({ cam0: [1.8, 3.6, 11.5], cam1: [1.2, 4.4, 10.6], look0: [0.4, 2.8, 0], look1: [0.2, 4.4, 0],
    man: { pos: (t, d, ctx) => { const t0 = ctx.at('walk', d * 0.4); const k = clamp01((t - t0) / Math.max(0.5, d - t0 - 0.2));
      if (k < 0.3) return [lerp(-1.0, 2.05, k / 0.3), 0.05, lerp(-0.2, 1.3, k / 0.3)]; const q = (k - 0.3) / 0.7; return [2.05, 0.05 + q * 2.7, 1.3 - q * 2.4]; },
      walk: (t, d, ctx) => t > ctx.at('walk', d * 0.4), keys: [[0, 'point']], face: 'happy' },
    sw: (t, ctx) => [0, t > ctx.at('two', 0.6) + 0.2 ? 1 : 0, 0], bl: (t, ctx) => [t > ctx.at('two', 0.6) + 0.2 ? 'on' : 'off', 1],
    notes: [{ text: 'switch 2: ON', pos: [-0.3, 2.1, 0.5], o: { size: 0.25, bgc: '#ffd54f' }, word: 'two' }] }),
  // 20–22 die drei Fälle am Dachboden
  b20: hs({ cam0: ATTW0, cam1: ATTW1, look0: ATWL, look1: ATWL, man: { pos: [-0.45, 5.52, 0.35], keys: [[0, 'point']], face: 'happy' }, bl: ['on', 1],
    notes: [{ text: 'ON = switch 2', pos: [0.45, 6.05, 0.4], o: { size: 0.13, bgc: '#ffd54f' }, word: 'two' }] }),
  b21: hs({ cam0: ATTW0, cam1: ATTW1, look0: ATWL, look1: ATWL, man: { pos: [-0.45, 5.52, 0.35], keys: [[0, 'think'], [1.4, 'pointUp']], face: 'o' }, bl: ['warm', 1], hot: 0.8,
    notes: [{ text: 'OFF + WARM\n= switch 1', pos: [0.45, 6.05, 0.4], o: { size: 0.12, bgc: '#ffab91' }, word: 'one' }] }),
  b22: hs({ cam0: ATTW0, cam1: ATTW1, look0: ATWL, look1: ATWL, man: { pos: [-0.45, 5.52, 0.35], keys: [[0, 'chin'], [1.6, 'cheer']], face: 'smile' }, bl: ['cold', 1],
    notes: [{ text: 'OFF + COLD\n= switch 3', pos: [0.45, 6.05, 0.4], o: { size: 0.12, bgc: '#90caf9' }, word: 'three' }] }),
  // 23 Haken: LED wird kaum warm
  b23: hs({ cam0: ATT1, cam1: [0.4, 6.9, 1.4], look0: ATL, look1: ATL, man: { hide: true }, bl: (t, ctx) => [t < ctx.at('led', 2.4) ? 'on' : 'led', 1], hot: (t, ctx) => (t < ctx.at('led', 2.4) ? 1 : 0.05),
    notes: [{ text: 'old-school bulb', pos: [0.4, 6.45, 0.1], o: { size: 0.09 }, word: 'old' }, { text: 'LED = barely warm', pos: [0.4, 6.3, 0.15], o: { size: 0.075, color: '#c62828' }, word: 'barely' }],
    extra: { update(t, d, cam, ctx) { const k = t > ctx.at('led', 2.4); ctx.notes[0].visible = ctx.notes[0].visible && !k; } } }),
  // 24 Zusammenfassung an der Tafel, dann Rückfahrt zum Hook-Bild (Loop)
  sum: boardShot(SUM, 'sum', { camA: [[0, 2.15, 2.6], [0, 2.1, BOARD.z]], keys: [[0, 'cheer']] }),
  cta: hs({ cam0: [0.1, 1.6, 2.9], cam1: [0.6, 5.5, 24], look0: [0, 1.5, 0.1], look1: [0, 4.6, 0], man: { keys: [[0, 'wave']], face: 'happy' },
    notes: [{ text: 'comment below!', pos: [0, 2.25, 0.4], o: { size: 0.11 }, word: 'tell' }] }),
};
