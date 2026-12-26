// Haus 7b: eigene Figuren (Ei, Würfel, Schildkröte) und das vorne offene Puppenhaus. Entwurfsszenen für die Freigabe.
import { THREE, M, box, ball, caps, cyl, at, group, tex, sign, rnd, lerp, ease } from '../knete.js';
const C = { creme: 0xf6e7cb, koralle: 0xf0715a, petrol: 0x1f7a7d, dunkel: 0x174c55, senf: 0xe8ad3c, holz: 0xb9794a, haut: 0xf3b98f, pappe: 0xc99257, tinte: 0x1c1a26 };
let S, cam, X = {};
const flach = (w, h, c) => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshBasicMaterial({ color: c })); m.scale.set(w, h, 1); return m; };
function gesicht(z, dx, y, r = .075) { // Punktaugen, Strichbrauen, einfacher Mund
  const g = group(), au = [-1, 1].map(s => { const a = group(flach(r, r * 1.45, C.tinte), at(flach(r * .3, r * .36, 0xffffff), r * .25, r * .6, .004)); at(a, s * dx, y, z); g.add(a); return a; });
  const br = [-1, 1].map(s => { const b = at(box(.2, .05, .04, C.tinte, .02), s * dx, y + .24, z); g.add(b); return b; });
  const mu = at(flach(.13, .1, 0x6b2030), 0, y - .3, z); g.add(mu);
  g.userData.set = ({ auge = 1, braue = 0, hoch = 0, mund = .4, breit = 1 } = {}) => { au.forEach(a => a.scale.set(auge, auge, 1)); br.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * braue; b.position.y = y + .24 + hoch; }); mu.scale.set(.13 * breit, .02 + .14 * mund, 1); };
  g.userData.set(); return g;
}
const arm = (r, l, c, hand) => { const g = group(at(caps(r, l, c), 0, -l / 2, 0), at(ball(r * 1.25, hand), 0, -l - r * .6, 0)); return g; };
export function du() {
  const g = group(), k = group(); g.add(k);
  const streif = tex(256, 256, (c, w, h) => { c.fillStyle = '#3f73c9'; c.fillRect(0, 0, w, h); c.fillStyle = '#6f9be2'; for (let i = 0; i < 8; i++) c.fillRect(i * 32, 0, 10, h); }, [2, 1]);
  const ei = ball(.62, C.haut); ei.scale.set(1, 1.35, .92); at(ei, 0, 1.12, 0);
  const an = new THREE.Mesh(new THREE.SphereGeometry(.645, 36, 20, 0, Math.PI * 2, Math.PI * .56, Math.PI * .44), new THREE.MeshStandardMaterial({ map: streif, roughness: .7, side: 2 })); an.castShadow = true; an.scale.copy(ei.scale); an.position.copy(ei.position);
  k.add(ei, an); [.8, .55].forEach((y, i) => k.add(at(ball(.04, 0xffffff), 0, y + .06, .565 - i * .05)));
  for (let i = 0; i < 3; i++) k.add(at(caps(.03, .2, 0x7b3f22), (i - 1) * .07, 2.02, 0, 0, 0, -(i - 1) * .5));
  const f = gesicht(.61, .17, 1.45); k.add(f);
  const L = at(arm(.1, .42, 0x3f73c9, C.haut), -.6, 1.1, .08), R = at(arm(.1, .42, 0x3f73c9, C.haut), .6, 1.1, .08); k.add(L, R);
  [-1, 1].forEach(s => { k.add(at(caps(.1, .14, C.haut), s * .24, .24, 0)); const fu = ball(.16, s < 0 ? C.koralle : C.haut); fu.scale.set(.85, .6, 1.3); k.add(at(fu, s * .24, .1, .08)); if (s < 0) k.add(at(cyl(.125, .125, .16, C.koralle), -.24, .22, 0)); });
  g.userData = { f: f.userData.set, L, R, k }; return g;
}
export function pohl() {
  const g = group(), k = group(); g.add(k);
  const kittel = 0x5b7f95; k.add(at(box(1.2, .98, .84, kittel, .14), 0, .72, 0), at(box(1.08, .74, .78, 0xe9a57e, .16), 0, 1.5, 0), at(box(.035, .86, .03, C.dunkel, .01), 0, .7, .425));
  [-1, 1].forEach(s => { k.add(at(box(.36, .26, .03, 0x4c6d82, .02), s * .32, .5, .43), at(box(.3, .1, .04, C.creme, .02), s * .15, 1.12, .42, 0, 0, s * .55), at(box(.4, .17, .62, 0x5a3a2a, .07), s * .28, .09, .08), at(box(.2, .3, .5, 0x9a9da3, .08), s * .56, 1.5, -.12)); });
  k.add(at(box(.14, .3, .03, C.senf, .01), -.32, .68, .45), at(box(.045, .34, .04, C.koralle, .01), .28, .72, .46));
  for (let i = 0; i < 4; i++) k.add(at(caps(.022, .78, 0x9a9da3), 0, 1.885, -.2 + i * .1, 0, 0, Math.PI / 2));
  const f = gesicht(.41, .22, 1.52, .06); k.add(f); [1, 3].forEach(i => f.children[i].scale.set(1.5, 2.4, 1.5)); [2, 3].forEach(i => { f.children[i].scale.set(1.6, 2.3, 2); f.children[i].children.length; });
  [-1, 1].forEach(s => { [[0, .15, .36, .035], [0, -.15, .36, .035], [.17, 0, .035, .33], [-.17, 0, .035, .33]].forEach(q => k.add(at(box(q[2], q[3], .04, C.koralle, .01), s * .22 + q[0], 1.52 + q[1], .43))); }); k.add(at(box(.1, .035, .04, C.koralle, .01), 0, 1.52, .43));
  k.add(at(box(.13, .3, .2, 0xd98a68, .06), 0, 1.4, .45));
  const L = at(arm(.12, .4, 0x5b7f95, 0xe9a57e), -.7, .98, .05), R = at(arm(.12, .4, 0x5b7f95, 0xe9a57e), .7, .98, .05); k.add(L, R);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.4, .045, 10, 32), M(C.senf, { metalness: .5, roughness: .3 })); const bund = group(ring);
  for (let i = 0; i < 9; i++) { const a = -Math.PI * (.12 + i * .095), q = group(at(box(.07, .36, .04, i % 2 ? 0xc8d0d4 : C.senf, .015), 0, -.2, 0), at(box(.13, .05, .04, i % 2 ? 0xc8d0d4 : C.senf, .01), .05, -.34, 0), at(cyl(.1, .1, .045, i % 2 ? 0xc8d0d4 : C.senf), 0, 0, 0, Math.PI / 2)); at(q, Math.cos(a) * .42, Math.sin(a) * .42, (i % 3) * .05, 0, 0, a + Math.PI / 2); bund.add(q); }
  k.add(at(bund, -.86, .42, .34)); g.userData = { f: f.userData.set, L, R, k, bund }; return g;
}
export function ruediger() {
  const g = group(), p = new THREE.Mesh(new THREE.SphereGeometry(.5, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M(C.koralle)); p.castShadow = true; p.scale.set(1.1, .85, .9); g.add(at(p, 0, .2, 0));
  const rand = cyl(.54, .5, .1, C.senf); rand.scale.set(1.08, 1, .9); g.add(at(rand, 0, .2, 0));
  [[0, .62, 0], [.3, .5, .2], [-.3, .5, .2], [0, .47, .3], [.3, .5, -.2], [-.3, .5, -.2]].forEach(q => { const b = ball(.11, 0xf7a08c); b.scale.y = .4; g.add(at(b, ...q)); });
  const gr = 0x6fae7a; [[.34, .26], [-.34, .26], [.34, -.26], [-.34, -.26]].forEach(([x, z]) => g.add(at(ball(.13, gr), x, .09, z)));
  g.add(at(caps(.1, .16, gr), .58, .34, .05, 0, 0, -.6), at(ball(.2, gr), .74, .5, .05));
  const a = at(flach(.045, .05, C.tinte), .74, .52, .255), lid = at(box(.13, .045, .03, 0x4f8f60, .015), .74, .56, .25), mund = at(box(.12, .018, .02, C.tinte, .008), .76, .42, .245); g.add(a, lid, mund); return g;
}
let pm; export function paket(w, h, d, i = 0) { pm ||= [C.pappe, 0xb67f48, 0xd9a86c].map(c => M(c, { roughness: .8 })); const g = group(box(w, h, d, pm[i % 3], .025)); g.add(at(box(w * .16, h * 1.01, d * 1.015, i % 4 === 1 ? C.koralle : 0xead2a4, .005), 0, 0, 0)); if (i % 3 === 0) g.add(at(box(w * .3, h * .3, .01, 0xffffff, .003), w * .27, h * .2, d / 2 + .008)); return g; }
const tapete = (a, b, art) => new THREE.MeshStandardMaterial({ roughness: .9, map: tex(256, 256, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { if (art === 0) c.fillRect(x * 64, 0, 22, h); else if (art === 1) { c.beginPath(); c.arc(x * 64 + 32, y * 64 + 32, 12, 0, 7); c.fill(); } else { c.beginPath(); c.moveTo(x * 64 + 32, y * 64 + 12); c.lineTo(x * 64 + 50, y * 64 + 32); c.lineTo(x * 64 + 32, y * 64 + 52); c.lineTo(x * 64 + 14, y * 64 + 32); c.fill(); } } }, [2, 1.3]) });
const wand = (w, h, m) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.receiveShadow = true; return q; };
const FH = 2.35, RW = 3.9, TW = 1.75, TX = RW / 2 + TW / 2;
function haus() { // 4 Etagen + Keller; links Zimmer, rechts Treppenhaus
  const g = group(), T = [tapete('#8fb7a8', '#a3c7b9', 0), tapete('#f2c078', '#f7d39b', 1), tapete('#e88f7c', '#f0a593', 2), tapete('#86aecb', '#9dc0d9', 0)];
  for (let e = -1; e < 4; e++) { const y = e * FH, kel = e < 0; g.add(at(wand(RW, FH, kel ? M(0x6d7480, { roughness: .95 }) : T[e]), 0, y + FH / 2, -1.5), at(wand(TW, FH, M(kel ? 0x5f6672 : 0xf3dfba, { roughness: .9 })), TX, y + FH / 2, -1.5));
    g.add(at(box(RW + TW + .3, .16, 3.1, kel ? 0x59606b : C.holz, .03), TW / 2, y, 0), at(box(RW + TW + .34, .17, .06, C.creme, .02), TW / 2, y, 1.55), at(box(.1, FH, 1.5, C.creme, .02), RW / 2, y + FH / 2, -.75));
    if (e < 3) for (let s = 0; s < 7; s++) g.add(at(box(.3, .16, 1.0, 0xa35f3d, .02), TX - .68 + s * .22, y + .2 + s * (FH / 7.3), -1.0)); }
  [-1, 1].forEach(s => g.add(at(box(.2, FH * 5, 3.1, C.koralle, .04), s < 0 ? -RW / 2 - .1 : RW / 2 + TW + .1, FH * 1.5, 0)));
  g.add(at(box(RW + TW + .9, .26, 3.7, C.petrol, .08), TW / 2, FH * 4 + .1, 0), at(box(.6, 1.1, .6, C.koralle, .04), -1.2, FH * 4 + .7, -.4), at(box(.74, .14, .74, C.creme, .03), -1.2, FH * 4 + 1.25, -.4));
  const nr = sign('7b', .8, .56, '#174c55', '#f6e7cb', { size: .72 }); g.add(at(nr, TX, FH - .35, -1.44));
  const f = (x, y) => g.add(at(box(.95, 1.05, .06, C.creme, .03), x, y, -1.47), at(wand(.8, .9, new THREE.MeshBasicMaterial({ color: 0xc9e9f0 })), x, y, -1.43), at(box(.05, .9, .05, C.creme, .01), x, y, -1.41));
  f(-1, FH * 3 + 1.4); f(-.9, FH + 1.4); f(-1, 1.4);
  const sofa = (x, y, c) => g.add(at(box(1.5, .4, .7, c, .12), x, y + .32, -.95), at(box(1.5, .6, .24, c, .1), x, y + .65, -1.25), at(box(.24, .5, .74, c, .1), x - .75, y + .45, -.95), at(box(.24, .5, .74, c, .1), x + .75, y + .45, -.95));
  sofa(.6, FH + .08, C.petrol); sofa(.7, FH * 3 + .08, C.senf);
  g.add(at(box(1.2, .9, .6, C.creme, .06), 1.05, .55, -1.1), at(box(1.28, .08, .68, C.holz, .02), 1.05, 1.02, -1.1), at(cyl(.16, .14, .2, C.koralle), .8, 1.16, -1.1));
  [-1.3, -.35].forEach(x => g.add(at(box(.78, .95, .7, 0xf2f2ee, .06), x, -FH + .56, -1.05), at(cyl(.25, .25, .05, 0x8fb7c9), x, -FH + .55, -.69, Math.PI / 2), at(cyl(.29, .29, .03, 0x9aa3ab), x, -FH + .55, -.705, Math.PI / 2)));
  g.add(at(cyl(.02, .02, .4, C.tinte), 0, FH * 2 - .28, -.4), at(cyl(.1, .3, .24, C.senf), 0, FH * 2 - .55, -.4)); return g;
}
const nachbar = (i) => { const g = group(), c = [0x9c5fb0, 0x5b9e5f, 0xd9743f, 0x4b7fc4, 0xd35a83, 0x3f9a96, 0xc9a02f][i % 7], h = [0xf3b98f, 0x8c5a3c, 0xe2a071, 0xc98556][i % 4], art = i % 3; const b = art === 0 ? cyl(.16, .34, .95, c) : art === 1 ? ball(.38, c) : box(.55, .85, .42, c, .1); g.add(at(b, 0, .5, 0)); const y = art === 1 ? 1.05 : 1.18; g.add(at(ball(.25, h), 0, y, 0), at(ball(.2, [0x3a2a22, 0xd8d8d4, 0xb5622e][i % 3]), 0, y + .13, -.07)); [-1, 1].forEach(s => g.add(at(flach(.03, .045, C.tinte), s * .085, y + .02, .25), at(ball(.09, C.tinte), s * .13, .06, .05))); return g; };
export function init(scene, c) { S = scene; cam = c; scene.background = new THREE.Color(0x6fc3d2); scene.environmentIntensity = .5;
  const so = new THREE.DirectionalLight(0xffe9c8, 1.75); so.position.set(-5, 13, 12); so.target.position.set(0, 4, 0); so.castShadow = true; so.shadow.mapSize.set(2048, 2048); Object.assign(so.shadow.camera, { left: -9, right: 9, top: 12, bottom: -10, far: 40 }); so.shadow.bias = -.0006; so.shadow.normalBias = .03; scene.add(so, so.target, new THREE.HemisphereLight(0xe8f6ff, 0xc98f66, .12));
  X.du = du(); X.pohl = pohl(); X.rue = ruediger(); X.haus = haus();
  X.studio = group(at(box(30, .2, 30, 0xf3d9ae, .01), 0, -.1, 0), at(wand(30, 20, M(0xf3d9ae, { roughness: 1 })), 0, 8, -5));
  X.scheibe = group(); X.scheibe.add(at(wand(20, 20, M(C.koralle, { roughness: .9 })), 0, 0, -3)); { const m = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .16, depthWrite: false }); [[-1.05, 3.55, .16], [-.8, 3.4, .07], [1.1, .95, .16]].forEach(q => X.scheibe.add(at(new THREE.Mesh(new THREE.PlaneGeometry(q[2], 1.3), m), q[0], q[1], 1.02, 0, 0, -.6))); [[-1.75, 2.3, .3, 5.1], [1.75, 2.3, .3, 5.1], [0, -.05, 3.8, .3], [0, 4.7, 3.8, .3]].forEach(q => X.scheibe.add(at(box(q[2], q[3], .3, C.creme, .04), q[0], q[1], 1.0))); X.scheibe.add(at(box(4.2, .2, .7, C.petrol, .05), 0, -.28, 1.2)); [-1, 1].forEach(s => X.scheibe.add(at(wand(6, 14, M(C.koralle, { roughness: .9 })), s * 4.9, 2, .9))); [[0, 8.35], [0, -3.65]].forEach(q => X.scheibe.add(at(wand(3.9, 7, M(C.koralle, { roughness: .9 })), q[0], q[1], .9))); }
  X.wand0 = group(); for (let r = 0; r < 9; r++) { let x = -1.75; for (let i = 0; x < 1.7; i++) { const w = .55 + rnd(r * 9 + i) * .5; X.wand0.add(at(paket(w, .52, .7, r * 3 + i), x + w / 2, .26 + r * .54, -.55 + rnd(i + r * 5) * .25, 0, (rnd(i * 3 + r) - .5) * .12, (rnd(i + r * 2) - .5) * .05)); x += w + .01; } }
  X.voll = group(); for (let i = 0; i < 62; i++) { const s = .34 + rnd(i) * .34, r = Math.floor(i / 9); X.voll.add(at(paket(s * 1.2, s, s, i), -1.7 + (i % 9) * .42, FH * 2 + .28 + r * .33, -.9 + rnd(i + 7) * 1.1, 0, rnd(i + 3) - .5, (rnd(i + 5) - .5) * .2)); }
  X.schl = Array.from({ length: 16 }, (_, i) => nachbar(i)); X.zettel = group(sign('41', .52, .4, '#fffaf0', '#c43b2b', { size: .8 }));
  X.tuer = group(at(wand(14, 9, tapete('#f3dfba', '#efd4a6', 0)), 0, 3, -1.3), at(box(1.8, 3.1, .1, C.petrol, .04), 0, 1.5, -1.25), at(box(14, .2, 9, C.holz, .02), 0, -.1, 2), at(ball(.08, C.senf), .7, 1.4, -1.15));
  X.p1 = paket(.62, .45, .5, 0); X.gras = group(at(box(60, .3, 8, 0x5fa352, .01), 0, -.1, -6), at(box(60, 9, 8, 0x8a5a3c, .01), 0, -4.7, -6.05));
  Object.values(X).flat().forEach(o => scene.add(o)); }
const nur = (...a) => { Object.values(X).flat().forEach(o => { o.visible = false; }); a.flat().forEach(o => { o.visible = true; o.scale.setScalar(1); }); };
const kam = (y, z, ty, fov = 34, x = 0) => { cam.position.set(x, y, z); cam.lookAt(0, ty, 0); cam.fov = fov; cam.updateProjectionMatrix(); };
export const shots = () => [
  [0, t => { nur(X.scheibe, X.wand0, X.du); const d = X.du, z = Math.sin(t * 13) * .02; at(d, z, .75, .5, 0, 0, .07); d.scale.set(1.28, 1.2, .55); d.userData.f({ auge: 1.35, braue: -.35, hoch: .08, mund: .35, breit: 1.5 }); d.userData.L.rotation.set(-.2, 0, -2.5); d.userData.R.rotation.set(-.2, 0, 2.35); kam(2.5, 9.9, 2.25); }],
  [1, t => { nur(X.studio, X.du, X.pohl, X.rue, X.p1); at(X.du, -.85, 0, 0, 0, .16); at(X.pohl, .85, 0, -.3, 0, -.14); at(X.rue, .25, 0, 1.5, 0, -.15); X.rue.scale.setScalar(.62); X.du.userData.f({ mund: .6, hoch: .05 }); X.pohl.userData.f({ braue: .32, hoch: -.05, mund: .1, breit: .9 }); X.du.userData.L.rotation.set(-1.0, 0, .4); X.du.userData.R.rotation.set(-1.0, 0, -.4); X.pohl.userData.L.rotation.set(-.2, 0, -.25); X.pohl.userData.R.rotation.set(0, 0, .25); at(X.p1, -.75, .72, .78, 0, .16); X.p1.scale.setScalar(.9); kam(1.9, 10.4, 1.1); }],
  [2, t => { nur(X.haus, X.voll, X.du, X.pohl, X.rue, X.schl, X.gras); const d = X.du; at(d, -.3, FH * 2 + .55, 1.05, 0, 0, .1); d.scale.setScalar(.82); d.userData.f({ auge: 1.3, braue: -.35, hoch: .08, mund: 1 }); d.userData.L.rotation.set(0, 0, -2.6); d.userData.R.rotation.set(0, 0, 2.6); at(X.pohl, TX - .1, FH * 2 + .08, .85, 0, -.5); X.pohl.scale.setScalar(.7); X.pohl.userData.f({ braue: .32, hoch: -.05, mund: .1, breit: .9 }); X.pohl.userData.R.rotation.set(-1.2, 0, .3);
    at(X.rue, TX - .1, FH + .08, 1.15, 0, .2); X.rue.scale.setScalar(.62); X.schl.forEach((q, i) => { const e = i < 3 ? 1 : i < 9 ? 0 : -1, n = i < 3 ? i : i < 9 ? i - 3 : i - 9, h = Math.abs(Math.sin(t * 5 + i)) * .05; at(q, i < 3 ? TX - .55 + n * .55 : 2 * TW - .55 - n * .78 - (e < 0 ? .1 : 0), e * FH + .08 + h, i < 3 ? .3 : .75 + (n % 2) * .3, 0, i < 3 ? 0 : .35); q.scale.setScalar(.86); }); const px = TW / 2; cam.position.set(px + .4, 5.2, 26.5); cam.lookAt(px, 4.05, 0); cam.fov = 34; cam.updateProjectionMatrix(); }],
  [3, t => { nur(X.tuer, X.pohl, X.zettel, X.rue); at(X.pohl, 0, 0, .3, 0, 0); X.pohl.scale.setScalar(1.15); X.pohl.userData.f({ braue: .32, hoch: -.05, mund: .1, breit: .9 }); X.pohl.userData.L.rotation.set(0, 0, -.25); X.pohl.userData.R.rotation.set(-1.75, 0, .1); at(X.zettel, .83, 1.4, 1.35, 0, 0, .08); X.zettel.scale.setScalar(1.25); at(X.rue, .75, 0, 1.7, 0, Math.PI - .2); X.rue.scale.setScalar(.6); kam(1.75, 10.6, 1.25); }]];
export const pills = () => []; export const highlight = [];
