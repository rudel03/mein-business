// RE01 (EN) „Pizza and soda“ im Sticker-Stil: Pizzeria mit Strichmännchen, Kassenbon wird live beschrieben,
// Lösung Schritt für Schritt an der Kreidetafel. Wort-Zeiten über ctx.at('wort').
import * as THREE from 'three';
import * as W from '../world.js';
import * as S from '../sticker.js';
import { pizzeria } from './r01_pizza.js';
import { classroom, fill, tickBoard, camBoard, camWide, BOARD } from './_raetsel.js';
const { camMove } = W;

export const sky = new Proxy({}, { get: () => 'indoor' });
export const fx = { bloom: [0.08, 0.35, 0.97] };

// ---------- Pizzeria mit Sticker-Figuren + Bon ----------
const RC = { x: -1.25, y: 1.19, z: 0.22 }; // Bon flach auf der Theke (links)
function shop(scene, ctx, { you = true, cashier = true } = {}) {
  pizzeria(scene, ctx, { chef: false });
  ctx.scene = scene;
  if (you) { ctx.you = S.stickman({ hair: 'cap', face: 'neutral' }); ctx.you.position.set(-0.55, 0, 1.05); scene.add(ctx.you); }
  if (cashier) { ctx.cs = S.stickman({ hair: 'spiky', acc: { type: 'cap', color: 0xc62828 }, face: 'smile' }); ctx.cs.position.set(0.9, 0.15, -1.0); scene.add(ctx.cs); }
  const r = S.sheet({ w: 0.62, h: 0.9, title: 'RECEIPT' }); r.rotation.x = -Math.PI / 2; r.position.set(RC.x, RC.y, RC.z); scene.add(r); ctx.rc = r;
  ctx.pen = S.pen('blue', 0.32); ctx.pen.rotation.x = -Math.PI / 2.6; scene.add(ctx.pen);
}
// Bon-Inhalt (wächst über die Beats)
const RCPT = [
  ['b2', { kind: 'text', text: 'Pizza + Soda = $11', x: 50, y: 330, size: 108, font: 'hand', dur: 1.1 }, 'pizza'],
  ['b3', { kind: 'text', text: 'Pizza = Soda + $10', x: 50, y: 520, size: 108, font: 'hand', dur: 1.1 }, 'pizza'],
  ['b3', { kind: 'hl', x: 40, y: 530, w: 930, h: 90, dur: 0.5 }, 'more'],
  ['b4', { kind: 'text', text: 'Soda = ?', x: 50, y: 720, size: 130, font: 'hand', color: '#c62828', dur: 0.6 }, 'much'],
  ['b18', { kind: 'text', text: '10.50 + 0.50 = 11.00', x: 50, y: 930, size: 84, font: 'hand', color: '#1b5e20', dur: 1.2 }, 'ten'],
  ['b18', { kind: 'check', x: 910, y: 1000, w: 90, h: 70, color: '#2e7d32', lw: 12, dur: 0.35 }, 'exactly'],
  ['b19', { kind: 'text', text: '10.50 − 0.50 = 10.00', x: 50, y: 1110, size: 84, font: 'hand', color: '#1b5e20', dur: 1.2 }, 'ten'],
  ['b19', { kind: 'check', x: 910, y: 1180, w: 90, h: 70, color: '#2e7d32', lw: 12, dur: 0.35 }, 'work'],
];
function rcShot(key) { return {
  setup(scene, ctx) { shop(scene, ctx); fill(ctx.rc, RCPT, key, ctx); },
  update(t, d, cam, ctx) { const tip = S.draw(ctx.rc, t); S.penFollow(ctx.pen, ctx.rc, tip, [RC.x + 0.42, RC.y + 0.02, RC.z + 0.2], t);
    S.animate(ctx.you, t, [[0, 'chin']]); S.animate(ctx.cs, t, [[0, 'stand']]);
    camMove(cam, [RC.x + 0.02, 2.32, RC.z + 0.5], [RC.x, 2.24, RC.z + 0.42], [RC.x, RC.y, RC.z - 0.02], [RC.x, RC.y, RC.z - 0.02], t / d); S.face(ctx.scene, cam); } }; }

// ---------- Tafel A: 1 $ prüfen, Tafel B: sauber lösen ----------
const BA = [
  ['b9', { kind: 'text', text: 'Soda = $1', x: 60, y: 180, size: 125, dur: 0.8 }, 'soda'],
  ['b9', { kind: 'text', text: 'Pizza = $1 + $10', x: 60, y: 340, size: 115, dur: 1.0 }, 'pizza'],
  ['b9', { kind: 'text', text: '= $11', x: 560, y: 480, size: 125, color: '#ffd54f', dur: 0.6 }, 'eleven'],
  ['b10', { kind: 'text', text: '$11 + $1 = $12', x: 60, y: 680, size: 125, dur: 1.0 }, 'eleven'],
  ['b10', { kind: 'text', text: 'must be $11!', x: 160, y: 830, size: 95, color: '#ff8a80', dur: 0.8 }, 'together'],
  ['b10', { kind: 'cross', x: 545, y: 90, w: 140, h: 120, color: '#ff5252', lw: 16, dur: 0.5 }, 'wrong'],
];
const BB = [
  ['b11', { kind: 'text', text: 'Soda = S', x: 60, y: 170, size: 115, dur: 0.7 }, 'call'],
  ['b12', { kind: 'text', text: 'Pizza = S + 10', x: 60, y: 320, size: 115, dur: 0.9 }, 'so'],
  ['b13', { kind: 'text', text: 'S + (S + 10) = 11', x: 60, y: 480, size: 108, color: '#ffd54f', dur: 1.4 }, "that's"],
  ['b14', { kind: 'text', text: '2S + 10 = 11', x: 60, y: 630, size: 115, dur: 1.0 }, 'two'],
  ['b15', { kind: 'text', text: '−10         −10', x: 200, y: 720, size: 64, color: '#ff8a80', dur: 0.6 }, 'take'],
  ['b15', { kind: 'text', text: '2S = 1', x: 60, y: 830, size: 115, dur: 0.6 }, 'two'],
  ['b16', { kind: 'text', text: 'S = 0.50', x: 990, y: 830, size: 130, color: '#ffd54f', align: 'right', dur: 0.6 }, 'soda'],
  ['b16', { kind: 'circle', x: 780, y: 790, w: 470, h: 160, color: '#ffd54f', lw: 10, dur: 0.5 }, 'fifty'],
];
function boardShot(list, key, { teacher = 'pointL', camA = camBoard, camB = null, wipe = false } = {}) { return {
  setup(scene, ctx) { classroom(scene, ctx); fill(ctx.board, list, key, ctx);
    ctx.tc = S.stickman({ hair: 'cap', acc: { type: 'glasses', color: 0xf2b705 }, face: 'smile' }); ctx.tc.position.set(1.85, 0, -2.2); scene.add(ctx.tc); },
  update(t, d, cam, ctx) { tickBoard(ctx, t, cam); const tip = ctx.board.userData.board.tip;
    S.animate(ctx.tc, t, [[0, tip ? 'pointL' : teacher]]);
    const b = camB || [[camA[0][0] + 0.25, camA[0][1] - 0.05, camA[0][2] - 0.35], camA[1]];
    camMove(cam, camA[0], b[0], camA[1], b[1], t / d); S.face(ctx.scene, cam); } }; }

// ---------- Figuren-Shots in der Pizzeria ----------
function shopShot({ you = 'stand', face = 'neutral', cs = 'stand', cam0, cam1, look0, look1, notes = [], extra } = {}) { return {
  setup(scene, ctx) { shop(scene, ctx); S.setFace(ctx.you, face); ctx.notes = notes.map((n) => { const m = S.note(n.text, n.o || {}); m.position.set(...n.pos); scene.add(m); m.userData.at = n.at; m.userData.w = n.word; return m; }); if (extra) extra.setup(scene, ctx); },
  update(t, d, cam, ctx) { const p = t / d; S.animate(ctx.you, t, Array.isArray(you) ? you : [[0, you]]); S.animate(ctx.cs, t, [[0, cs]]);
    for (const m of ctx.notes) S.pop(m, (t - (m.userData.w ? ctx.at(m.userData.w, m.userData.at || 0.3) : (m.userData.at || 0.3))) * 3.5);
    if (extra) extra.update(t, d, cam, ctx);
    camMove(cam, cam0, cam1, look0, look1, p); S.face(ctx.scene, cam); } }; }

const YOU = [-0.55, 1.45, 1.05];
export const shots = {
  // 1 Hook: rasanter Push-In auf das ratlose Strichmännchen vor Pizza + Soda
  hook: shopShot({ you: [[0, 'chin']], face: 'o', cam0: [0.2, 2.6, 9.5], cam1: [-0.35, 1.75, 3.0], look0: [0, 1.4, 0], look1: [-0.4, 1.45, 0.6],
    notes: [{ text: '$11?', pos: [0.05, 1.95, 0.3], o: { size: 0.21, hl: '$11' }, at: 1.0 }] }),
  // 2 Bon: Pizza + Soda = 11
  b2: rcShot('b2'),
  // 3 Bon: Pizza = Soda + 10
  b3: rcShot('b3'),
  // 4 Kassierer zeigt auf die Soda
  b4: shopShot({ you: 'chin', face: 'o', cs: 'pointL', cam0: [0.7, 1.9, 3.2], cam1: [0.5, 1.75, 2.6], look0: [0.3, 1.45, 0], look1: [0.35, 1.4, 0],
    notes: [{ text: 'SODA = ?', pos: [0.45, 1.95, 0.25], o: { size: 0.189, color: '#c62828' }, word: 'soda' }] }),
  // 5 Zeitansage + Kommentar-Aufruf
  b5: shopShot({ you: [[0, 'chin']], face: 'o', cam0: [-0.5, 1.6, 2.9], cam1: [-0.55, 1.55, 2.55], look0: [-0.55, 1.5, 1.0], look1: [-0.55, 1.5, 1.0],
    notes: [{ text: '5 seconds', pos: [-0.55, 1.92, 1.35], o: { size: 0.1, hl: '5 seconds' }, word: 'five' }, { text: 'comment\nyour answer!', pos: [-0.55, 1.18, 1.45], o: { size: 0.071 }, word: 'write' }] }),
  // 6 Denkpause: Bon von oben (Regeln oben, Mitte frei für Countdown)
  denk: { setup(scene, ctx) { shop(scene, ctx); fill(ctx.rc, RCPT, 'b4', ctx); ctx.rc.userData.board.items.forEach((i) => { i.t0 = -99; }); },
    update(t, d, cam, ctx) { S.draw(ctx.rc, t); ctx.pen.position.set(RC.x + 0.4, RC.y + 0.02, RC.z + 0.25); camMove(cam, [RC.x, 2.3, RC.z + 0.46], [RC.x, 2.26, RC.z + 0.44], [RC.x, RC.y, RC.z - 0.02], [RC.x, RC.y, RC.z - 0.02], t / d); S.face(ctx.scene, cam); } },
  // 7 „Most people instantly say one dollar“
  b7: shopShot({ you: [[0, 'stand'], [0.8, 'pointUp']], face: 'happy', cam0: [-0.3, 1.7, 3.0], cam1: [-0.45, 1.6, 2.4], look0: [-0.5, 1.5, 1.0], look1: [-0.55, 1.5, 1.0],
    notes: [{ text: '$1 !', pos: [-0.05, 2.2, 1.15], o: { size: 0.21 }, word: 'one' }] }),
  // 8 Wechsel ins Klassenzimmer: „Let's check it.“
  b8: { setup(scene, ctx) { classroom(scene, ctx); ctx.tc = S.stickman({ hair: 'cap', acc: { type: 'glasses', color: 0xf2b705 }, face: 'smirk' }); ctx.tc.position.set(0.7, 0, -1.6); scene.add(ctx.tc);
      ctx.n = S.note('Sounds right?', { size: 0.3 }); ctx.n.position.set(-0.05, 3.15, -1.5); scene.add(ctx.n); },
    update(t, d, cam, ctx) { S.draw(ctx.board, t); ctx.chalk.position.set(1.25, 0.9, -2.75); S.animate(ctx.tc, t, [[0, 'shrug'], [ctx.at('check', d * 0.6), 'wave']]); S.pop(ctx.n, (t - 0.2) * 3);
      camMove(cam, camWide[0], [0.4, 1.8, 4.2], camWide[1], [0.2, 1.7, -2], t / d); S.face(ctx.scene, cam); } },
  b9: boardShot(BA, 'b9'),
  b10: boardShot(BA, 'b10', { camA: [[0.1, 2.05, 2.1], [0, 1.9, BOARD.z]] }),
  b11: boardShot(BB, 'b11', { camA: [[0, 2.3, 2.6], [0, 2.4, BOARD.z]] }),
  b12: boardShot(BB, 'b12', { camA: [[0.3, 2.25, 2.3], [0, 2.3, BOARD.z]] }),
  b13: boardShot(BB, 'b13'),
  b14: boardShot(BB, 'b14', { camA: [[-0.2, 1.95, 2.2], [0, 1.95, BOARD.z]] }),
  b15: boardShot(BB, 'b15', { camA: [[0, 1.85, 2.3], [0, 1.8, BOARD.z]] }),
  b16: boardShot(BB, 'b16', { camA: [[0.2, 1.75, 2.0], [0.1, 1.7, BOARD.z]], teacher: 'cheer' }),
  // 17 Preisschilder an Pizza + Soda
  b17: shopShot({ you: 'stand', face: 'o', cs: 'wave', cam0: [0.1, 2.0, 3.3], cam1: [0.05, 1.85, 2.5], look0: [0, 1.35, 0], look1: [0, 1.35, 0.1],
    notes: [{ text: '$10.50', pos: [-0.38, 1.75, 0.35], o: { size: 0.126, bgc: '#ffd54f' }, word: 'pizza' }, { text: '$0.50', pos: [0.45, 1.95, 0.35], o: { size: 0.126, bgc: '#ffd54f' }, word: 'means', at: 0.2 }] }),
  b18: rcShot('b18'),
  b19: rcShot('b19'),
  // 20 Schnelles Denken: Facepalm
  b20: shopShot({ you: [[0, 'stand'], [1.2, 'facepalm']], face: 'sad', cam0: [-0.5, 1.6, 2.9], cam1: [-0.55, 1.6, 2.65], look0: [-0.55, 1.55, 1.0], look1: [-0.55, 1.55, 1.0],
    notes: [{ text: 'fast answer\n≠ right answer', pos: [-0.55, 2.0, 1.35], o: { size: 0.07, hl: 'right answer' }, word: 'quick' }] }),
  // 21 CTA + Loop zurück zum Anfangsbild
  cta: shopShot({ you: [[0, 'wave']], face: 'happy', cs: 'wave', cam0: [-0.3, 1.75, 2.8], cam1: [0.1, 2.3, 6.5], look0: [-0.5, 1.5, 1.0], look1: [0, 1.4, 0],
    notes: [{ text: '50¢ ?', pos: [-0.05, 2.25, 1.1], o: { size: 0.151, hl: '50¢' }, word: 'fifty' }, { text: 'comment below!', pos: [-0.3, 1.1, 1.3], o: { size: 0.12 }, word: 'tell' }] }),
};
