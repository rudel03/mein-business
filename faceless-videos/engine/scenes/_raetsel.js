// Gemeinsame Bausteine für den englischen Rätsel-Kanal im Sticker-Stil (Referenz raetsel/01):
// Klassenzimmer mit Kreidetafel, Tafel-/Blatt-Inhalte, die Beat für Beat weiterwachsen (frühere Beats fertig, aktueller live aufs Wort).
import * as THREE from 'three';
import * as S from '../sticker.js';

export const BOARD = { w: 2.7, h: 2.5, x: 0, y: 2.05, z: -2.88 };

// Helles Illustrations-Klassenzimmer: graue Wand, Kreidetafel (Hochformat-tauglich), Pulte, Fenster, Pinnwand
export function classroom(scene, ctx, { board = true } = {}) {
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), S.flat(0x8d969e)); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; scene.add(fl);
  const wall = S.block(18, 5.5, 0.2, 0xe7e4dc); wall.position.set(0, 2.75, -3.05); scene.add(S.ink(wall));
  const base = S.block(18, 0.15, 0.05, 0xb9b3a6); base.position.set(0, 0.075, -2.93); scene.add(base);
  for (const x of [-4.8, 4.8]) { const wnd = S.block(1.9, 2.1, 0.05, 0xcfe3f1); wnd.position.set(x, 2.7, -2.92); scene.add(S.ink(wnd));
    const bar = S.block(0.05, 2.1, 0.06, 0xffffff); bar.position.set(x, 2.7, -2.9); scene.add(bar); }
  const pin = S.block(1.2, 0.9, 0.05, 0xc9a06a); pin.position.set(-2.7, 2.6, -2.92); scene.add(S.ink(pin));
  for (let i = 0; i < 4; i++) { const n = S.block(0.25, 0.3, 0.01, [0xfff59d, 0xffffff, 0xb3e5fc, 0xffccbc][i]); n.position.set(-3.1 + i * 0.27, 2.62 + (i % 2) * 0.12, -2.89); n.rotation.z = (i - 1.5) * 0.08; scene.add(n); }
  const clk = new THREE.Mesh(new THREE.CircleGeometry(0.25, 30), S.flat(0xffffff)); clk.position.set(2.3, 3.75, -2.94); scene.add(S.ink(clk));
  for (const x of [-2.6, 2.6]) { const d = S.block(1.5, 0.07, 0.8, 0xd8b98a); d.position.set(x, 0.75, 1.2); scene.add(S.ink(d));
    for (const lx of [-0.68, 0.68]) for (const lz of [-0.33, 0.33]) { const l = S.block(0.05, 0.72, 0.05, 0x4a4a4a); l.position.set(x + lx, 0.36, 1.2 + lz); scene.add(l); } }
  if (board) { const fr = S.block(BOARD.w + 0.16, BOARD.h + 0.16, 0.06, 0x8a6a3f); fr.position.set(BOARD.x, BOARD.y, BOARD.z - 0.04); scene.add(S.ink(fr));
    const tray = S.block(BOARD.w + 0.3, 0.06, 0.16, 0x8a6a3f); tray.position.set(BOARD.x, BOARD.y - BOARD.h / 2 - 0.1, BOARD.z + 0.06); scene.add(S.ink(tray));
    const b = S.sheet({ w: BOARD.w, h: BOARD.h, kind: 'chalk' }); b.position.set(BOARD.x, BOARD.y, BOARD.z); scene.add(b); ctx.board = b;
    ctx.chalk = S.pen('chalk', 1.3); scene.add(ctx.chalk); }
  ctx.scene = scene;
}

// list: [[key, item, word, n], …] in Reihenfolge. Für Shot `key`: alle Einträge früherer Keys fertig, eigene ab Wort (ctx.at)
export function fill(board, list, key, ctx, { lead = 0.05 } = {}) {
  const order = [...new Set(list.map((e) => e[0]))]; const ki = order.indexOf(key);
  const its = list.filter((e) => order.indexOf(e[0]) <= ki).map(([k, it, w, n]) => ({ ...it, t0: k === key ? Math.max(0, ctx.at(w, it.t0 ?? 0.2, n || 1) - lead) : -99 }));
  board.userData.board.items = its; board.userData.board.last = -1; return board;
}
// Tafel-Shot aktualisieren: zeichnen, Kreide folgt, Figuren schauen zur Kamera
export function tickBoard(ctx, t, cam, rest = [1.25, 0.9, -2.75]) { const tip = S.draw(ctx.board, t); S.penFollow(ctx.chalk, ctx.board, tip, rest, t); if (!tip) ctx.chalk.rotation.z = 0; }
export const camWide = [[0, 2.0, 6.0], [0, 2.0, BOARD.z]];
export const camBoard = [[0, 2.05, 2.45], [0, 2.05, BOARD.z]];
