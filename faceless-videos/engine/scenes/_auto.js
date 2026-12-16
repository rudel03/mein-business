// Gemeinsame Auto-/Werkstatt-Bausteine für 021 Abschleppdienst, 023 Autoaufbereitung, 024 Reifenwechsel.
import * as THREE from 'three';
import * as W from '../world.js';
import * as D from '../detail.js';

export function tag(ctx, scene, key, text, color, h, pos) { const t = W.tag(text, color, h); t.position.set(...pos); scene.add(t); ctx[key] = t; return t; }

// Reifen (liegt standardmäßig aufrecht, Achse = x)
export function tire(r = 0.36, w = 0.26, { rim = 0xb0b6bc, flat = false } = {}) {
  const g = new THREE.Group();
  const rub = new THREE.Mesh(new THREE.TorusGeometry(r * 0.78, r * 0.26, 10, 22), W.M(0x1a1a1a));
  rub.scale.z = w / (r * 0.52); g.add(rub);
  const rm = W.cyl(r * 0.55, r * 0.55, w * 0.7, rim, 14); rm.rotation.x = Math.PI / 2; g.add(rm);
  for (let i = 0; i < 5; i++) { const s = W.box(0.04, r * 0.9, 0.03, 0x8a9096); s.rotation.z = (i / 5) * Math.PI; s.position.z = w * 0.36; g.add(s); }
  const hub = W.cyl(r * 0.14, r * 0.14, w * 0.8, 0x5c6268, 8); hub.rotation.x = Math.PI / 2; g.add(hub);
  const o = new THREE.Group(); g.rotation.y = Math.PI / 2; o.add(g); if (flat) { o.rotation.z = Math.PI / 2; } return o;
}
// Reifenstapel (liegend)
export function tireStack(n = 4, r = 0.36) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const t = tire(r, 0.26, { flat: true }); t.position.y = r * 0.45 + i * 0.27; t.rotation.y = i * 0.7; g.add(t); } return g; }

// Abschleppwagen mit Plateau + Kran + Rundumleuchten
export function towTruck(color = 0xf5b400) {
  const g = new THREE.Group();
  const cab = W.box(2.3, 1.9, 1.9, color); cab.position.set(0, 1.55, 2.6); g.add(cab);
  const win = W.box(2.1, 0.75, 0.05, 0x1e2a36); win.position.set(0, 1.95, 3.56); g.add(win);
  const grill = W.box(1.6, 0.4, 0.05, 0x333333); grill.position.set(0, 0.95, 3.56); g.add(grill);
  // Plateau an einem Drehpunkt (vorne): kann nach hinten fahren und kippen → Rampe bis zum Boden (towLoad)
  const piv = new THREE.Group(); piv.position.set(0, 1.0, 2.0); g.add(piv);
  const bed = W.box(2.4, 0.25, 5.2, 0x4a4f55); bed.position.set(0, 0, -2.6); piv.add(bed);
  for (const x of [-0.75, 0.75]) { const r = W.box(0.4, 0.03, 5.0, 0x666d74); r.position.set(x, 0.14, -2.6); piv.add(r); }
  const lip = W.box(2.4, 0.06, 0.5, 0x3a3f44); lip.position.set(0, -0.06, -5.35); lip.rotation.x = 0.25; piv.add(lip);
  const winch = W.cyl(0.2, 0.2, 0.7, 0x222222, 10); winch.rotation.z = Math.PI / 2; winch.position.set(0, 0.35, -0.2); piv.add(winch);
  const chassis = W.box(1.8, 0.4, 6.6, 0x2a2d31); chassis.position.set(0, 0.6, 0.2); g.add(chassis);
  const ram = W.box(0.2, 1, 0.2, 0x9aa1a8); ram.visible = false; g.add(ram);
  const cable = W.box(0.04, 0.04, 1, 0x111111); cable.visible = false; g.add(cable);
  for (const x of [-0.9, 0.9]) { const b = W.ball(0.14, 0xff9800, 1, { emissive: 0xff7a00, emissiveIntensity: 2 }); b.position.set(x, 2.6, 2.6); g.add(b); (g.userData.beacons ||= []).push(b); }
  const bar = W.box(2.2, 0.12, 0.3, 0x222222); bar.position.set(0, 2.52, 2.6); g.add(bar);
  for (const [x, z] of [[-1.15, 2.6], [1.15, 2.6], [-1.15, -1.6], [1.15, -1.6], [-1.15, -2.6], [1.15, -2.6]]) { const w = W.cyl(0.48, 0.48, 0.35, 0x161616, 12); w.rotation.z = Math.PI / 2; w.position.set(x, 0.48, z); g.add(w); }
  const stripe = W.box(2.32, 0.12, 1.92, 0x111111); stripe.position.set(0, 1.0, 2.6); g.add(stripe);
  Object.assign(g.userData, { bed: piv, ram, cable });
  return g;
}
// Plateau-Stellung b: 0 = flach auf dem Wagen, 0..0.5 nach hinten fahren, 0.5..1 anheben + kippen (Hinterkante auf dem Boden)
const TILT = 0.268, SLIDE = 3.0, LIFT = 0.5;
export function bedPose(tt, b) {
  const s = W.ease(W.clamp01(b * 2)), u = W.ease(W.clamp01(b * 2 - 1)); const piv = tt.userData.bed;
  piv.position.set(0, 1.0 + LIFT * u, 2.0 - SLIDE * s); piv.rotation.x = -TILT * u;
  const ram = tt.userData.ram; const zr = piv.position.z - 1.2; const top = piv.position.y - 0.125 - 1.2 * Math.sin(TILT * u); const h = top - 0.8;
  ram.visible = h > 0.05; if (ram.visible) { ram.scale.y = h; ram.position.set(0, 0.8 + h / 2, zr); }
}
function surf(piv, s) { const a = -piv.rotation.x; return [piv.position.y + 0.125 * Math.cos(a) - s * Math.sin(a), piv.position.z - 0.125 * Math.sin(a) - s * Math.cos(a)]; }
// Realistisches Aufladen: Plateau fährt aus und kippt, Seilwinde zieht das Auto die Rampe hoch, Plateau fährt zurück.
// k = 0..1 (Fortschritt), Auto wird Kind des Abschleppwagens, ry = Ausrichtung zum Wagen (0 = Front Richtung Fahrerhaus).
// Startpunkt des Autos (k=0) in Wagen-Koordinaten: z = TOW_START (≈ 9,1 m hinter dem Wagen-Ursprung).
export const TOW_START = -(SLIDE - 2.0) - 0.125 * Math.sin(TILT) - 8.4 * Math.cos(TILT);
export function towLoad(tt, car, k, ry = 0) {
  if (car.parent !== tt) tt.add(car);
  const b = k < 0.3 ? k / 0.3 : k < 0.72 ? 1 : 1 - (k - 0.72) / 0.28; bedPose(tt, b);
  const piv = tt.userData.bed; const a = -piv.rotation.x;
  const S0 = 8.4, S1 = 2.7; const s = k < 0.3 ? S0 : W.lerp(S0, S1, W.ease(W.clamp01((k - 0.3) / 0.42)));
  let y, z, f;
  if (k < 0.3) { y = 0; z = TOW_START; f = 0; }
  else { [y, z] = surf(piv, s); y = Math.max(0, y); f = W.clamp01((6.6 - s) / 2.2); f = f * f * (3 - 2 * f); }
  car.position.set(0, y, z); car.rotation.set(-a * f, ry, 0);
  const cab = tt.userData.cable; cab.visible = k > 0.22 && k < 0.74;
  if (cab.visible) { const [wy, wz] = surf(piv, 0.2); const p0 = new THREE.Vector3(0, wy + 0.25, wz); const p1 = new THREE.Vector3(0, y + 0.4 + 2.0 * Math.sin(a * f), z + 2.0 * Math.cos(a * f));
    const dir = p1.clone().sub(p0); const len = dir.length(); cab.position.copy(p0).addScaledVector(dir, 0.5); cab.scale.set(1, 1, len); cab.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.normalize()); }
}
export function blink(truck, t) { (truck.userData.beacons || []).forEach((b, i) => { b.material.emissiveIntensity = Math.sin(t * 12 + i * Math.PI) > 0 ? 3 : 0.2; }); }

// Supermarkt-Parkplatz mit Markt im Hintergrund, Laternen, geparkten Autos, Einkaufswagen
export function supermarketLot(scene, { seed = 3, cars = 10, night = false } = {}) {
  let s = seed; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  scene.add(W.ground(400, 0x6f8f4e)); scene.add(W.parkingLot(70, 60));
  const m = W.warehouse(34, 9, 18); m.position.set(0, 0, -30); scene.add(m);
  const sign = W.box(12, 1.6, 0.3, 0xd32f2f, { emissive: 0xb71c1c, emissiveIntensity: night ? 1.4 : 0.4 }); sign.position.set(0, 7.2, -20.8); scene.add(sign);
  const cols = [0x2f3b4c, 0x8a1c1c, 0xd8d8d8, 0x1d4f7a, 0x3c3c3c, 0x6b7a4a, 0xf4f4f4];
  for (let i = 0; i < cars; i++) { const c = D.carDetail(cols[Math.floor(rnd() * cols.length)]); const row = i % 2 ? -14 : 14; c.position.set(-28 + Math.floor(i / 2) * 6.4 + rnd(), 0, row * 0.7 - 4); scene.add(c); }
  for (const x of [-18, -6, 6, 18]) { const l = D.streetLamp({ h: 5.5, style: 'modern', pool: night }); l.position.set(x, 0, -12); scene.add(l); }
  for (let i = 0; i < 3; i++) { const c = W.cart(); c.position.set(-6 + i * 0.7, 0, -16); c.scale.setScalar(0.8); scene.add(c); }
}

// Abschlepphof: Zaun, Kies, viele Autos in Reihen, Container-Büro, Flutlicht
export function towYard(scene, { n = 14, seed = 5, x0 = -12 } = {}) {
  let s = seed; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  scene.add(W.ground(400, 0x8a8170));
  const g = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), W.M(0x9b968c, { roughness: 1 })); g.rotation.x = -Math.PI / 2; g.position.y = 0.02; scene.add(g);
  for (let x = -26; x <= 26; x += 2) { const p = W.cyl(0.04, 0.04, 2.4, 0x7d858c, 5); p.position.set(x, 1.2, -12); scene.add(p); }
  const mesh = W.box(52, 2.2, 0.02, 0x9aa3ad, { transparent: true, opacity: 0.35 }); mesh.position.set(0, 1.2, -12); scene.add(mesh);
  const wire = W.box(52, 0.05, 0.05, 0x666666); wire.position.set(0, 2.45, -12); scene.add(wire);
  const cols = [0x2f3b4c, 0x8a1c1c, 0xd8d8d8, 0x1d4f7a, 0x3c3c3c, 0x6b7a4a, 0xe0a800, 0x5d4037];
  for (let i = 0; i < n; i++) { const c = D.carDetail(cols[Math.floor(rnd() * cols.length)]); c.position.set(x0 + (i % 7) * 3.6, 0, -9 + Math.floor(i / 7) * 5.5); c.rotation.y = Math.PI / 2 + (rnd() - 0.5) * 0.2; scene.add(c); }
  const office = W.box(6, 2.6, 2.4, 0x607d8b); office.position.set(12, 1.3, -9.5); scene.add(office);
  const ow = W.box(1.4, 0.8, 0.05, 0xffe9a8, { emissive: 0xffd27a, emissiveIntensity: 0.8 }); ow.position.set(11, 1.6, -8.28); scene.add(ow);
  for (const x of [-20, 20]) { const m = W.cyl(0.08, 0.08, 7, 0x555555, 6); m.position.set(x, 3.5, -11); scene.add(m); const f = W.box(1.2, 0.5, 0.3, 0xeeeeee, { emissive: 0xffffff, emissiveIntensity: 1.5 }); f.position.set(x, 7, -10.8); scene.add(f); }
}

// Werkstatthalle: Fliesenboden, Rolltor, Werkbank, Werkzeugwand, Hebebühne optional
export function workshop(scene, { wall = 0xd9dde0, floor = 0x8e9296, lift = true, tires = true, door = 'snow' } = {}) {
  const W_ = 12, Dp = 9, H = 4.2;
  const f = new THREE.Mesh(new THREE.PlaneGeometry(W_ + 30, Dp + 30), D.mat(floor, D.TX.plaster([8, 8]))); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; scene.add(f);
  const bw = D.tbox(W_, H, 0.2, wall, D.TX.brick([4, 1.5])); bw.position.set(0, H / 2, -Dp / 2); scene.add(bw);
  for (const sx of [-1, 1]) { const sw = D.tbox(0.2, H, Dp, wall, D.TX.plaster([3, 1.5])); sw.position.set(sx * W_ / 2, H / 2, 0); scene.add(sw); }
  const ceil = W.box(W_, 0.1, Dp, 0x9ea4a8); ceil.position.set(0, H, 0); scene.add(ceil);
  for (let i = -2; i <= 2; i++) { const t = W.box(0.15, 0.25, Dp, 0x6d747a); t.position.set(i * 2.5, H - 0.15, 0); scene.add(t); }
  const oil = new THREE.Mesh(new THREE.CircleGeometry(0.6, 16), W.M(0x3a3a3a, { transparent: true, opacity: 0.5 })); oil.rotation.x = -Math.PI / 2; oil.position.set(1.8, 0.012, 0.6); scene.add(oil);
  const yl = W.box(0.12, 0.01, Dp - 1, 0xf9c400); yl.position.set(-2.2, 0.015, 0); scene.add(yl); const yl2 = yl.clone(); yl2.position.x = 2.2; scene.add(yl2);
  const rt = W.box(4.2, 3.4, 0.1, 0xb0b8bf); rt.position.set(-3.2, 1.7, -4.45); scene.add(rt);
  for (let i = 0; i < 12; i++) { const l = W.box(4.2, 0.03, 0.12, 0x8a939b); l.position.set(-3.2, 0.2 + i * 0.28, -4.38); scene.add(l); }
  const wb = W.box(3, 0.9, 0.8, 0x6d4c41); wb.position.set(3.4, 0.45, -4.0); scene.add(wb);
  const pw = W.box(3, 1.4, 0.05, 0x9e9e9e); pw.position.set(3.4, 1.9, -4.42); scene.add(pw);
  for (let i = 0; i < 8; i++) { const tl = W.box(0.06, 0.4, 0.04, [0xd32f2f, 0x1976d2, 0x424242, 0xfbc02d][i % 4]); tl.position.set(2.2 + i * 0.33, 1.9, -4.36); tl.rotation.z = (i % 3 - 1) * 0.2; scene.add(tl); }
  const lamp = W.box(3, 0.08, 0.4, 0xffffff, { emissive: 0xffffff, emissiveIntensity: 1.6 }); lamp.position.set(0, 4.1, -1); scene.add(lamp);
  if (tires) { for (let i = 0; i < 4; i++) { const st = tireStack(4 + (i % 2)); st.position.set(-5.3 + (i % 2) * 0.85, 0, -3.5 + Math.floor(i / 2) * 0.9); scene.add(st); } }
  let lf = null; if (lift) { lf = carLift(); lf.position.set(0, 0, -1.6); scene.add(lf); }
  return lf;
}
export function carLift() { const g = new THREE.Group(); for (const x of [-1.5, 1.5]) { const p = W.box(0.3, 3.2, 0.3, 0x1565c0); p.position.set(x, 1.6, 0); g.add(p); const a = W.box(0.9, 0.12, 0.2, 0xf9a825); a.position.set(x * 0.7, 0.4, 0.9); g.add(a); const b = W.box(0.9, 0.12, 0.2, 0xf9a825); b.position.set(x * 0.7, 0.4, -0.9); g.add(b); g.userData.arms = [...(g.userData.arms || []), a, b]; } return g; }

// Wuchtmaschine
export function balancer() { const g = new THREE.Group(); const b = W.box(0.8, 0.9, 0.7, 0xc62828); b.position.y = 0.45; g.add(b); const sh = W.cyl(0.05, 0.05, 0.5, 0x888888, 6); sh.rotation.z = Math.PI / 2; sh.position.set(0.55, 0.85, 0); g.add(sh); const sc = W.box(0.4, 0.3, 0.05, 0x9fd3ff, { emissive: 0x6fa8d8, emissiveIntensity: 0.9 }); sc.position.set(0, 1.15, 0.2); sc.rotation.x = -0.4; g.add(sc); const t = tire(0.32); t.position.set(0.75, 0.85, 0); g.add(t); g.userData.tire = t; return g; }

// Hochregal fürs Reifenhotel
export function rack(levels = 4, len = 4, { fill = 0.85, seed = 2 } = {}) { let s = seed; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280; const g = new THREE.Group();
  for (const x of [-len / 2, len / 2]) for (const z of [-0.45, 0.45]) { const p = W.box(0.08, levels * 0.9 + 0.2, 0.08, 0xff6f00); p.position.set(x, (levels * 0.9 + 0.2) / 2, z); g.add(p); }
  for (let l = 0; l < levels; l++) { const sh = W.box(len, 0.06, 1, 0x455a64); sh.position.set(0, 0.15 + l * 0.9, 0); g.add(sh); for (let i = 0; i < Math.floor(len / 0.55); i++) { if (rnd() > fill) continue; const t = tire(0.32); t.position.set(-len / 2 + 0.35 + i * 0.55, 0.5 + l * 0.9, 0); g.add(t); } }
  return g; }
