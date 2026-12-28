import { THREE, group, box, rbox, cyl, ball, mesh, glow, decal, halo, S, prog, lerp, clamp, outBack, rng } from '../core.js';
import { phil, mood } from '../phil.js';
import { bear, pose } from '../animals.js';
// Geburtstagstorte mit 10 Kerzen: Phil niest 3 aus, 7 brennen über Nacht ganz herunter → am Morgen sind 3 übrig.
export const T = { sneeze: .5, why: 3.7, rule: 7.5, same: 10.8, ask: 13.6, cnt: 16.3, ans: 26.6, why1: 28.9, gone: 33.8, why2: 36.1, last: 39.6, eat: 41.55 };
const OUTC = i => i >= 7, X = i => -1.35 + i * .3, H = .78, CY = 1.98;
export function build(E) {
  const { scene } = E; scene.background = new THREE.Color(0xf2b8a0); scene.fog = null; const R = rng(8);
  const W = group(0, 0, 0, scene); box(20, .2, 12, 0xb8794a, 0, -.1, 2, W, { cast: false }); for (let i = -8; i <= 8; i++) box(.04, .01, 12, 0x9a6238, i * 1.1, .01, 2, W, { cast: false }); box(20, 14, .2, 0xf4c2a4, 0, 7, -2.6, W, { cast: false }); for (let i = -9; i <= 9; i++) if (i % 2) box(.7, 14, .02, 0xefb594, i * .7, 7, -2.48, W, { cast: false }); box(20, .3, .12, 0xfff3e0, 0, .15, -2.45, W, { cast: false });
  // Fenster und Uhr
  const sky = new THREE.MeshBasicMaterial({ color: 0xffa06a }), wd = group(-.95, 6.25, -2.4, scene); rbox(2.3, 2.1, .14, .05, 0xfffaf0, 0, 0, 0, wd, { cast: false }); const pane = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.8), sky); pane.position.z = .08; wd.add(pane); const moon = ball(.3, glow(0xfff6d0, 1), 0, 0, .1, wd, { cast: false, s: [1, 1, .1] }), sunB = ball(.36, glow(0xffd23d, 1), 0, 0, .1, wd, { cast: false, s: [1, 1, .1] }); const stars = [...Array(9)].map(() => ball(.03, glow(0xffffff, 1), (R() - .5) * 1.8, (R() - .5) * 1.5, .1, wd, { cast: false, d: 0 })); box(.08, 1.85, .05, 0xfffaf0, 0, 0, .14, wd, { cast: false }); box(2.05, .08, .05, 0xfffaf0, 0, 0, .14, wd, { cast: false });
  const ck = group(1.35, 6.3, -2.4, scene); cyl(.72, .72, .1, 32, 0x3d7fc0, 0, 0, 0, ck, { r: [Math.PI / 2, 0, 0], cast: false }); cyl(.6, .6, .12, 32, 0xfffaf0, 0, 0, .01, ck, { r: [Math.PI / 2, 0, 0], cast: false }); for (let i = 0; i < 12; i++) box(.05, .1, .02, 0x17152a, Math.sin(i * .5236) * .5, Math.cos(i * .5236) * .5, .08, ck, { cast: false, r: [0, 0, -i * .5236] }); const hh = group(0, 0, .1, ck), mh = group(0, 0, .12, ck); box(.07, .32, .02, 0x17152a, 0, .14, 0, hh, { cast: false }); box(.045, .46, .02, 0xd8322e, 0, .2, 0, mh, { cast: false });
  // Luftballons
  [[-2.5, 4.4, 0x5fd0a5], [2.55, 4.6, 0x8f7be0], [-2.75, 3.4, 0xffc23d], [2.8, 3.5, 0xe8604c]].forEach(([x, y, c]) => { ball(.42, c, x, y, -2, W, { s: [1, 1.2, 1] }); cyl(.012, .012, 2.6, 4, 0xfffaf0, x, y - 1.8, -2, W, { cast: false }); });
  // Tisch, Torte
  rbox(4.6, .16, 2.2, .06, 0xfffaf0, 0, 1.04, .2, scene); rbox(4.5, 1.0, 2.1, .05, 0x5fb8c9, 0, .5, .2, scene); decal('HAPPY BIRTHDAY', 3.7, .62, 0, .5, 1.28, scene, { fg: '#fff6e0', size: 128 }); rbox(3.5, .08, 1.3, .04, 0xd9e6f0, 0, 1.16, .3, scene);
  const slab = (x0, x1) => { const g = group((x0 + x1) / 2, 1.2, .3, scene), w = x1 - x0; box(w, .32, .95, 0xf2c98a, 0, .16, 0, g); box(w, .08, .96, 0xe8604c, 0, .34, 0, g); box(w, .26, .95, 0xf2c98a, 0, .5, 0, g); rbox(w + .02, .18, 1.0, .05, 0xffd9e6, 0, .7, 0, g); for (let x = -w / 2 + .15; x < w / 2; x += .3) { ball(.09, 0xffffff, x, .8, .42, g); ball(.09, 0xffffff, x, .8, -.42, g); rbox(.14, .2 + .1 * ((x * 7 | 0) % 2), .05, .02, 0xffd9e6, x, .58, .49, g, { cast: false }); } return g; };
  const big = slab(-1.6, .6), small = slab(.6, 1.6), crumbs = group(0, 1.22, .3, scene); for (let i = 0; i < 26; i++) ball(.03 + R() * .05, i % 3 ? 0xf2c98a : 0xffd9e6, -1.55 + R() * 2.05, 0, (R() - .5) * .9, crumbs, { d: 0 });
  // Kerzen
  const col = [0xe8604c, 0x3d7fc0, 0xffc23d, 0x3aa35c, 0x8f7be0]; const C = [...Array(10)].map((_, i) => { const g = group(X(i), CY, .3, scene), b = group(0, 0, 0, g); cyl(.075, .075, H, 12, col[i % 5], 0, H / 2, 0, b); [.18, .4, .62].forEach(y => cyl(.079, .079, .06, 12, 0xfffaf0, 0, y, 0, b, { cast: false })); const top = group(0, H, 0, g); cyl(.012, .012, .1, 5, 0x2a2226, 0, .04, 0, top, { cast: false }); const f = group(0, .07, 0, top); mesh(new THREE.ConeGeometry(.075, .26, 8), glow(0xffb52e, 1), 0, .15, 0, f, { cast: false }); ball(.075, glow(0xffd87a, 1), 0, .05, 0, f, { cast: false }); const h = halo(0xffa94a, .9, 0, .12, .05, top, .5); const sm = [0, 1, 2, 3].map(() => ball(.05, new THREE.MeshLambertMaterial({ color: 0x8a8596, transparent: true }), 0, 0, 0, top, { cast: false, recv: false, d: 1 })); return { g, b, top, f, h, sm }; });
  const ring = [7, 8, 9].map((i, k) => decal(String(k + 1), .3, .36, X(i), CY + H + .33, .32, scene, { fg: '#17152a', size: 150 }));
  const pl = new THREE.PointLight(0xffa94a, 0, 9, 1.6); pl.position.set(-.4, 3.1, 1.0); scene.add(pl);
  // Bär mit Partyhut, Phil
  const B = bear(); scene.add(B.g); B.g.scale.setScalar(1.3); B.head.children.slice(-6).forEach(x => x.visible = false); B.body.children.slice(-2).forEach(x => x.visible = false); ball(.3, 0xd9a878, 0, .38, .3, B.body, { s: [1.05, 1.15, .6] }); const hat = group(0, .62, 0, B.head); mesh(new THREE.ConeGeometry(.24, .56, 14), 0x3d7fc0, 0, .22, 0, hat); ball(.09, 0xffc23d, 0, .52, 0, hat); mesh(new THREE.TorusGeometry(.22, .035, 6, 18), 0xffc23d, 0, -.03, 0, hat, { r: [Math.PI / 2, 0, 0] });
  const tear = [...Array(8)].map(() => mesh(new THREE.OctahedronGeometry(.06), glow(0x6fd0ff, .5), 0, 0, 0, B.head, { cast: false }));
  const Ph = phil(); scene.add(Ph.g); Ph.g.scale.setScalar(1.3); const drops = [...Array(34)].map(() => ({ m: ball(.045, glow(0xbfeaff, .4), 0, 0, 0, scene, { cast: false, d: 0 }), a: R(), b: R(), c: R() }));
  const cream = group(0, 0, 0, Ph.head); [[0, -.12, .38, .1], [-.13, -.08, .36, .09], [.14, -.09, .36, .09], [-.2, .03, .33, .07], [.21, .02, .33, .07], [0, .12, .45, .06], [.05, -.22, .33, .08], [-.08, -.2, .34, .07]].forEach(([x, y, z, s]) => ball(s, 0xffe3ec, x, y, z, cream, { cast: false }));
  const EVE = { sun: 0xffe2c0, si: 1.9, from: [-5, 10, 10], to: [0, 2, 0], sky: 0xfff2e2, ground: 0xc98a6a, hi: 1.5, r: 8 }, NIGHT = { sun: 0x7f95e0, si: .75, from: [-5, 10, 10], to: [0, 2, 0], sky: 0x8a90d8, ground: 0x4a3a60, hi: .95, r: 8 }, DAY = { sun: 0xfff3d8, si: 2.2, from: [-5, 10, 10], to: [0, 2, 0], sky: 0xffffff, ground: 0xd9a884, hi: 1.7, r: 8 }; const c1 = new THREE.Color(0xffa06a), c2 = new THREE.Color(0x232a5c), c3 = new THREE.Color(0x8fd4f5);
  return t0 => {
    const alt = t0 >= 100, r = t0 % 100, t = alt ? (t0 >= 110 ? T.eat + 1 + r % 10 : T.rule + .4 + r % 10 * .5) : t0;
    const ni = S(t, T.rule + 1.6, T.same + .5), mo = S(t, T.gone - .7, T.gone + .6); if (mo > 0) E.mix(NIGHT, DAY, mo); else E.mix(EVE, NIGHT, ni); sky.color.copy(c1).lerp(c2, ni).lerp(c3, mo);
    const nk = ni * (1 - mo), run = lerp(prog(t, T.why1 + .5, T.gone - .1), S(t, T.why1 + .5, T.gone - .1), .35); moon.visible = ni > .3 && mo < .15; moon.position.set(lerp(-.55, .7, run), .35 + .25 * Math.sin(run * 3.1), .1); sunB.visible = mo > .4 || ni < .4; sunB.position.set(mo > .5 ? -.45 : .5, mo > .5 ? lerp(-.9, .35, mo) : lerp(-.35, -.8, ni), .1); stars.forEach(s => s.visible = nk > .5);
    const hrs = lerp(lerp(7, 10, ni), 19, run); hh.rotation.z = -hrs * Math.PI / 6; mh.rotation.z = -hrs * Math.PI * 2;
    // Kerzen: 7–9 gehen beim Niesen aus, 0–6 schmelzen
    const lit0 = 1 - S(t, T.sneeze + .25, T.sneeze + .4), gust = Math.exp(-Math.pow((t - T.sneeze - .35) * 3.2, 2)); C.forEach((c, i) => { const o = OUTC(i), k = o ? 0 : clamp((run - i * .008) / .94), h = 1 - k; c.g.visible = h > .02; c.b.scale.y = Math.max(.01, h); c.top.position.y = H * h; const on = o ? lit0 : (h > .03 ? 1 : 0); c.f.visible = c.h.visible = on > .02; const fl = 1 + .12 * Math.sin(r * 13 + i * 2) + .08 * Math.sin(r * 21 + i); c.f.scale.set(1, fl * Math.max(.05, on), 1); c.f.rotation.z = gust * (o ? 1.2 : .75) + .06 * Math.sin(r * 7 + i); c.h.material.opacity = (.3 + .3 * nk) * on; c.h.scale.setScalar(.8 + .25 * nk);
      c.sm.forEach((s, q) => { const u = (r * .45 + q / 4) % 1; s.visible = o && t > T.sneeze + .4 && t < T.ask; s.position.set(Math.sin(u * 6 + i) * .06, .1 + u * .75, 0); s.scale.setScalar(.6 + u * 1.3); s.material.opacity = .6 * (1 - u); }); });
    pl.intensity = 8 * nk * (1 - S(t, T.gone - 1.0, T.gone)); ring.forEach((d, k) => { const p = outBack(prog(t, T.why2 + .55 + k * .32, T.why2 + .85 + k * .32)); d.visible = !alt && t >= T.why2 + .55 + k * .32 && t < T.eat; d.scale.setScalar(Math.max(.01, p)); }); if (t > T.why2 && t < T.eat) C.forEach((c, i) => { const q = prog(t, T.why2 + .55 + (i - 7) * .32, T.why2 + .95 + (i - 7) * .32); c.g.scale.setScalar(OUTC(i) ? 1 + .18 * Math.sin(q * Math.PI) : 1); }); else C.forEach(c => c.g.scale.setScalar(1));
    const eaten = t >= T.eat; big.visible = !eaten; crumbs.visible = eaten;
    // Bär
    const cry = t > T.sneeze + 1.0 && t < T.same ? S(t, T.sneeze + 1.0, T.sneeze + 1.5) : 0, go = S(t, T.rule + 1.75, T.rule + 3.2), back = t >= T.why2 + 3.5 ? 1 : 0, bx = back ? -.75 : lerp(-.75, -5.2, go); B.g.visible = back || t < T.same; B.g.position.set(bx, 1.15 + (go > 0 && go < 1 ? Math.abs(Math.sin(t * 9)) * .12 : 0), -1.15); B.g.rotation.y = back ? 0 : -1.2 * S(t, T.rule + 1.6, T.rule + 1.95);
    pose(B, r, { ph: .3, lx: eaten ? .95 : t < T.why ? .6 : back ? .7 : 0, ly: eaten ? 0 : -.6, turn: eaten ? .55 * S(t, T.eat + .5, T.eat + .9) : t < T.why ? .25 : .1, nod: cry * .15 + (back && !eaten ? .15 : 0), brow: eaten ? .35 : -.4 * cry, wide: t < T.sneeze + 1 || back ? 1.15 : 1, lax: -.3 - .9 * cry, rax: -.3 - .9 * cry, laz: .2, raz: .2 }); B.jaw.rotation.x = t < T.sneeze + 1.4 && t > T.sneeze ? .5 : .3 * cry;
    tear.forEach((d, i) => { const u = (r * 1.0 + i / 4) % 1, x = i < 4 ? -1 : 1, k = cry * Math.sin(u * Math.PI); d.visible = k > .05; d.position.set(x * (.2 + u * .1), .24 - u * .55, .46); d.scale.set(.9 * k, 1.5 * k, .9 * k); });
    // Phil: Niesen, Schreck, Nacht, Sahnegesicht
    const inh = S(t, -.6, T.sneeze - .08), ex = S(t, T.sneeze - .05, T.sneeze + .12) * (1 - S(t, T.sneeze + .5, T.sneeze + .9)), pre = t < T.sneeze + .9 && !alt; let m; if (pre) m = { brow: -.4, turn: -.35, nod: -.45 * inh * (1 - S(t, T.sneeze - .05, T.sneeze + .1)) + .45 * ex }; else if (t < T.why) m = { panic: S(t, 1.5, 1.8), lx: -.8, turn: -.3 }; else if (t < T.same) m = { sad: .7, lx: -.7, brow: -.4 }; else if (t < T.ask) m = { ly: -.3, lx: -.4, brow: -.2 }; else if (t < T.ans) { const q = t - T.cnt; m = q < 5 ? { lx: -.7 + .5 * Math.sin(t * 1.5), ly: -.4, turn: -.25, brow: -.2 } : { lx: -.4, ly: .7, nod: -.12, brow: -.35 }; } else if (t < T.why1) m = { panic: S(t, T.ans + .85, T.ans + 1.1), lx: -.5, turn: -.2 }; else m = { lx: eaten ? .9 : -.6, ly: eaten ? .5 : -.4, brow: eaten ? -.35 : 0, turn: eaten ? .15 : -.2 };
    Ph.g.visible = !(t >= T.why1 && t < T.eat && !alt); Ph.g.position.set(eaten ? 1.35 : 1.75, 1.15, -1.0 + (pre ? .35 * ex : 0)); Ph.g.rotation.y = eaten ? 0 : -.35; mood(Ph, r, m); if (pre) { Ph.mouth.scale.set(1, lerp(.5, 1.2, Math.max(inh * .5, ex)), 1); Ph.eyes.forEach(e => e.scale.y = lerp(.5, .08, ex)); } if (t >= T.ask && t < T.ans) Ph.armL.rotation.set(-2.2, 0, .55); cream.visible = eaten; if (eaten) { Ph.mouth.scale.set(.8, .25 + .3 * Math.abs(Math.sin(t * 7)), 1); Ph.tongue.visible = false; Ph.sweat.forEach((d, i) => d.visible = false); }
    drops.forEach(d => { const k = prog(t, T.sneeze + d.a * .12, T.sneeze + .65 + d.a * .35); d.m.visible = !alt && k > 0 && k < 1; const q = S(k, 0, 1); d.m.position.set(lerp(1.5, -.1 - d.b * 1.1, q) , lerp(3.05, 2.55 + (d.c - .5) * 1.1, q) - k * k * .4, lerp(-.3, .3 + d.b * .9, q)); d.m.scale.setScalar(2.1 - k * 1.1); });
  };
}
const N = (t, p, l) => [t, p, l, 50];
export const shots = [
  { t0: 0, k: [N(0, [.3, 4.0, 8.1], [.28, 2.75, 0]), N(T.why, [.3, 3.9, 7.7], [.28, 2.75, 0])] },
  { t0: T.why, k: [N(T.why, [.2, 3.7, 7.3], [.2, 2.5, .3]), N(T.why + 1.9, [.2, 3.7, 7.1], [.2, 2.5, .3]), N(T.why + 3.0, [.5, 3.4, 5.0], [.75, 2.4, .3]), N(T.rule, [.5, 3.4, 4.9], [.75, 2.4, .3])] },
  { t0: T.rule, k: [N(T.rule, [.15, 3.9, 8.2], [.15, 2.85, 0]), N(T.same, [.1, 3.9, 8.4], [.1, 2.85, 0])] },
  { t0: T.same, k: [N(T.same, [0, 4.4, 9.4], [0, 3.9, 0]), N(T.ans, [0, 4.3, 8.9], [0, 3.9, 0])] },
  { t0: T.ans, k: [N(T.ans, [1.0, 3.7, 6.2], [1.0, 3.1, 0]), N(T.why1, [1.0, 3.7, 5.7], [1.0, 3.1, 0])] },
  { t0: T.why1, k: [N(T.why1, [.05, 4.3, 8.5], [.05, 3.75, 0]), N(T.why2 - .1, [.05, 4.3, 8.0], [.05, 3.75, 0]), N(T.why2 + .7, [.2, 3.6, 6.4], [.2, 2.45, .3]), N(T.last, [.2, 3.6, 6.1], [.2, 2.45, .3]), N(T.eat, [0, 3.9, 7.4], [.0, 2.75, 0])] },
  { t0: T.eat, k: [N(T.eat, [.3, 3.9, 7.4], [.25, 2.75, 0]), N(45.2, [.35, 3.8, 6.8], [.3, 2.75, 0])] },
  { t0: 100, k: [N(100, [-.6, 3.6, 5.4], [-.6, 2.9, 0]), N(102, [-.6, 3.6, 4.8], [-.6, 2.9, 0])] },
  { t0: 110, k: [N(110, [1.3, 3.8, 4.6], [1.35, 3.1, 0]), N(112, [1.2, 3.8, 5.6], [.9, 2.9, 0])] }];
export const exposure = 1.05;
export const whips = [];
export const countdown = { t0: T.cnt, n: 10, y: 1640 };
export const fade = () => 0;
const hd = (a, b, x, o = {}) => ({ t0: a, t1: b, txt: x, y: 250, size: 100, ...o });
export const texts = [
  hd(.5, 1.9, 'ACHOO!', { size: 190, y: 300, rot: -.05 }),
  hd(T.why + .3, T.why + 1.95, '10 CANDLES', { size: 130 }), hd(T.why + 2.15, T.rule - .05, '3 ARE OUT', { size: 130, style: 'yellow' }),
  hd(T.same + .5, T.ask, 'NOBODY TOUCHES THEM', { size: 98 }),
  hd(T.ask + .2, T.ans - .05, 'HOW MANY CANDLES ARE LEFT', { y: 180, size: 86 }), hd(T.ask + .9, T.ans - .05, 'IN THE MORNING?', { y: 285, size: 86 }), hd(T.ask + 1.5, T.ans - .05, '10 CANDLES, 3 WENT OUT', { y: 385, size: 60, style: 'yellow' }),
  hd(T.ans + .1, T.ans + .95, 'NOT 7', { style: 'red', size: 150 }), hd(T.ans + 1.05, T.why1 - .05, '3 CANDLES!', { style: 'green', size: 150 }),
  hd(T.why1 + .3, T.gone - .1, '7 KEEP BURNING', { size: 110, style: 'yellow', y: 200 }), hd(T.gone + .2, T.why2 + .3, '7 ARE GONE', { size: 120, y: 200 }), hd(T.why2 + .7, T.last + .2, '3 ARE LEFT', { style: 'green', size: 130 })];
