// Kanal-Branding „Riddle Doodles“ (Rätsel-Kanal EN): Profilbild (logo) + YouTube-Banner (banner) im Sticker-Stil der Videos.
// Standbilder: logo 1080×1080, banner 2560×1440 (Sicherbereich Mitte 1546×423 → Tafel mit Titel liegt komplett darin).
import * as THREE from 'three';
import * as W from '../world.js';
import * as S from '../sticker.js';
import { classroom } from './_raetsel.js';
const { camMove } = W;
export const sky = new Proxy({}, { get: () => 'indoor' });
export const fx = { bloom: [0.05, 0.3, 0.98] };

const YOU = () => S.stickman({ hair: 'cap', acc: { type: 'beanie', color: 0xff7a1a }, face: 'smirk' });

export const shots = {
  logo: { setup(scene, ctx) {
      scene.add(new THREE.HemisphereLight(0xffffff, 0x888888, 1.2));
      const bg = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ color: 0x2f5a46, toneMapped: false })); bg.position.set(0, 1.4, -0.6); scene.add(bg);
      const b = S.sheet({ w: 2.2, h: 2.2, kind: 'chalk', px: 1024 }); b.position.set(0, 1.4, -0.55); scene.add(b);
      S.add(b, { kind: 'text', text: '?', x: 640, y: 560, size: 520, font: 'hand', color: '#f2b705', t0: -9 }, 
        { kind: 'circle', x: 880, y: 860, w: 170, h: 120, t0: -9 }, { kind: 'check', x: 90, y: 860, w: 120, h: 100, t0: -9 }); S.draw(b, 99);
      const y = YOU(); y.position.set(-0.12, 0, 0); S.setPose(y, S.POSES.chin); S.setFace(y, 'smile'); scene.add(y); ctx.y = y;
    },
    update(t, d, cam, ctx) { camMove(cam, [0.1, 1.5, 1.35], [0.1, 1.5, 1.35], [0.1, 1.5, 0], [0.1, 1.5, 0], 1); S.face(ctx.y, cam); } },

  banner: { setup(scene, ctx) {
      classroom(scene, ctx, { board: false });
      scene.children.filter((o) => o.position.x < -2.0 && o.position.x > -3.6 && o.position.y > 2.3 && o.position.y < 3.0).forEach((o) => scene.remove(o)); // Pinnwand weg
      const fr = S.block(5.0, 1.5, 0.06, 0x8a6a3f); fr.position.set(0, 2.05, -2.92); scene.add(S.ink(fr));
      const b = S.sheet({ w: 4.84, h: 1.34, kind: 'chalk', px: 2400 }); b.position.set(0, 2.05, -2.88); scene.add(b);
      const Wd = 2400, H = Math.round(2400 * 1.34 / 4.84);
      S.add(b, { kind: 'text', text: 'RIDDLE DOODLES', x: Wd / 2, y: 330, size: 270, font: 'title', align: 'center', t0: -9 },
        { kind: 'line', pts: [[560, 380], [1840, 392]], lw: 12, color: '#f2b705', t0: -9 },
        { kind: 'text', text: 'new riddles every week  ·  can you solve them?', x: Wd / 2, y: 545, size: 100, font: 'hand', align: 'center', t0: -9 },
        { kind: 'text', text: '?', x: 130, y: 380, size: 300, font: 'hand', color: '#f2b705', t0: -9 }, { kind: 'text', text: '?', x: 2150, y: 380, size: 300, font: 'hand', color: '#f2b705', t0: -9 });
      S.draw(b, 99);
      const ppl = [
        [YOU(), [-2.0, 0, -1.6], 'chin', 'smile'],
        [S.stickman({ hair: 'pony', acc: { type: 'scarf', color: 0x8e44ad } }), [-2.8, 0, -1.6], 'think', 'o'],
        [S.stickman({ hair: 'bald', acc: { type: 'beanie', color: 0x2e9e4f } }), [2.0, 0, -1.6], 'pointL', 'happy'],
        [S.stickman({ hair: 'spiky', acc: { type: 'cap', color: 0xd32f2f } }), [2.8, 0, -1.6], 'shrug', 'o']];
      ctx.ppl = ppl.map(([f, p, pose, fc]) => { f.position.set(...p); f.scale.setScalar(0.95); S.setPose(f, S.POSES[pose]); S.setFace(f, fc); scene.add(f); return f; }); },
    update(t, d, cam, ctx) { camMove(cam, [0, 2.05, 1.95], [0, 2.05, 1.95], [0, 2.05, -2.88], [0, 2.05, -2.88], 1); ctx.ppl.forEach((f) => S.face(f, cam)); } },
};
