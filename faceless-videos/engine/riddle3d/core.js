// Rätsel-Engine: eine durchgehende 3D-Welt pro Folge, Kamerafahrten über Schlüsselbilder, Schrifttafeln als Ebene darüber.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { THREE };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, p) => a + (b - a) * p;
export const prog = (t, a, b) => clamp((t - a) / (b - a));
export const smooth = p => p * p * p * (p * (p * 6 - 15) + 10);
export const outBack = p => 1 + 2.7 * Math.pow(p - 1, 3) + 1.7 * Math.pow(p - 1, 2);
export const S = (t, a, b) => smooth(prog(t, a, b));
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }
const cache = new Map();
export const mat = (c, o = {}) => { const k = c + JSON.stringify(o); if (!cache.has(k)) cache.set(k, new THREE.MeshLambertMaterial({ color: c, flatShading: true, ...o })); return cache.get(k); };
export const glow = (c, i = 1) => mat(c, { emissive: c, emissiveIntensity: i });
let goldM; export const gold = () => goldM ??= new THREE.MeshStandardMaterial({ color: 0xffb52e, metalness: .5, roughness: .3, emissive: 0x6a3a00, emissiveIntensity: .55, flatShading: true, envMapIntensity: 1.5 });
export function mesh(g, m, x = 0, y = 0, z = 0, par, o = {}) {
  const k = new THREE.Mesh(g, m && m.isMaterial ? m : mat(m)); k.position.set(x, y, z); k.castShadow = o.cast ?? true; k.receiveShadow = o.recv ?? true;
  if (o.r) k.rotation.set(...o.r); if (o.s) k.scale.set(...(Array.isArray(o.s) ? o.s : [o.s, o.s, o.s])); par?.add(k); return k; }
export const box = (w, h, d, m, x, y, z, par, o) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, par, o);
export const rbox = (w, h, d, r, m, x, y, z, par, o) => mesh(new RoundedBoxGeometry(w, h, d, 2, r), m, x, y, z, par, o);
export const cyl = (rt, rb, h, n, m, x, y, z, par, o) => mesh(new THREE.CylinderGeometry(rt, rb, h, n), m, x, y, z, par, o);
export const ball = (r, m, x, y, z, par, o) => mesh(new THREE.IcosahedronGeometry(r, o?.d ?? 2), m, x, y, z, par, o);
export function rock(r, m, x, y, z, par, seed = 1, o = {}) { // verformter Stein; gleiche Ecken gleich verschieben, sonst reißt die Form auf
  const g = new THREE.IcosahedronGeometry(r, o.d ?? 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const h = Math.sin(p.getX(i) * 12.9 / r + p.getY(i) * 78.2 / r + p.getZ(i) * 37.7 / r + seed) * 43758.5; const f = 1 + (h - Math.floor(h) - .5) * (o.j ?? .28); p.setXYZ(i, p.getX(i) * f, p.getY(i) * f, p.getZ(i) * f); }
  g.computeVertexNormals(); return mesh(g, m, x, y, z, par, o); }
export const group = (x = 0, y = 0, z = 0, par) => { const g = new THREE.Group(); g.position.set(x, y, z); par?.add(g); return g; };
let haloT; export function halo(c, s, x, y, z, par, op = .6) {
  if (!haloT) { const k = document.createElement('canvas'); k.width = k.height = 128; const q = k.getContext('2d'), g = q.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = g; q.fillRect(0, 0, 128, 128); haloT = new THREE.CanvasTexture(k); }
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloT, color: c, blending: THREE.AdditiveBlending, transparent: true, opacity: op, depthWrite: false, fog: false })); sp.scale.set(s, s, 1); sp.position.set(x, y, z); par?.add(sp); return sp; }
export function textTex(txt, w, h, o = {}) { const k = document.createElement('canvas'); k.width = w; k.height = h; const q = k.getContext('2d'); if (o.bg) { q.fillStyle = o.bg; q.fillRect(0, 0, w, h); } q.fillStyle = o.fg || '#fff4d6'; q.font = `${o.size || h * .7}px BC`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(txt, w / 2, h * .54); const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
export function decal(txt, w, h, x, y, z, par, o = {}) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: textTex(txt, Math.round(w / h * 160), 160, o), transparent: true, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.set(x, y, z); if (o.r) m.rotation.set(...o.r); par?.add(m); return m; }
export function skyDome(stops) { const k = document.createElement('canvas'); k.width = 4; k.height = 512; const q = k.getContext('2d'), g = q.createLinearGradient(0, 0, 0, 512); stops.forEach(([p, c]) => g.addColorStop(p, c)); q.fillStyle = g; q.fillRect(0, 0, 4, 512); const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; return new THREE.Mesh(new THREE.SphereGeometry(180, 24, 24), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false })); }

const STYLE = { cream: ['#fff6e0', '#17152a'], yellow: ['#ffc23d', '#17152a'], green: ['#5df0b0', '#10261f'], red: ['#ff5a52', '#fffaf0'], dark: ['#17152a', '#fff6e0'], bred: ['#d8322e', '#fffaf0'], bblue: ['#1f6fd6', '#fffaf0'], bgreen: ['#1f8a40', '#fffaf0'] };
function plate(q, T, t, cam, W, H) {
  if (t < T.t0 || t >= T.t1) return; const a = prog(t, T.t0, T.t0 + .2), b = 1 - prog(t, T.t1 - .1, T.t1); let sc = Math.max(0, outBack(a)) * b; if (sc <= .01) return;
  let x = T.x ?? 540, y = T.y ?? 260; if (T.at) { const v = new THREE.Vector3(...(typeof T.at === 'function' ? T.at(t) : T.at)).project(cam); if (v.z > 1) return; x = (v.x + 1) * 540 + (T.dx || 0); y = (1 - v.y) * 960 + (T.dy || 0); }
  const sz = T.size || 74, [bg, fg] = STYLE[T.style || 'cream']; q.save(); q.scale(W / 1080, H / 1920); q.font = `${sz}px BC`; const w = q.measureText(T.txt).width + sz * .52, h = sz * 1.16;
  if (T.at) x = clamp(x, w / 2 + 50, 1030 - w / 2); q.translate(x, y); q.rotate(T.rot || 0); q.scale(sc, sc);
  q.fillStyle = 'rgba(15,10,35,.85)'; q.fillRect(-w / 2 + 7, -h / 2 + 8, w, h); q.fillStyle = bg; q.fillRect(-w / 2, -h / 2, w, h); q.fillStyle = fg; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(T.txt, 0, sz * .045); q.restore(); }
function count(q, t, C, W, H) { const p = t - C.t0; if (p < 0 || p >= C.n) return; const n = C.n - Math.floor(p), f = p % 1, k = p < .2 ? outBack(p / .2) : 1; q.save(); q.scale(W / 1080, H / 1920); q.translate(C.x ?? 540, C.y); q.scale(k, k);
  q.fillStyle = '#fff6e0'; q.beginPath(); q.arc(0, 0, 100, 0, 7); q.fill(); q.fillStyle = '#17152a'; q.beginPath(); q.arc(0, 0, 95, 0, 7); q.fill(); q.strokeStyle = '#ffc23d'; q.lineWidth = 12; q.beginPath(); q.arc(0, 0, 80, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - p / C.n)); q.stroke();
  const s = 1 + .16 * Math.pow(1 - f, 6); q.scale(s, s); q.fillStyle = '#fff6e0'; q.font = '104px BC'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(n, 0, 6); q.restore(); }

export function camAt(shots, t) { // shots: [{t0, k:[[t,[pos],[look],fov?],…]}]  – jede Fahrt weich über alle Schlüsselbilder (Hermite)
  let s = shots[0]; for (const q of shots) if (t >= q.t0) s = q; const k = s.k; let i = 0; while (i < k.length - 2 && t >= k[i + 1][0]) i++; if (k.length === 1) return [k[0][1], k[0][2], k[0][3] || 50];
  const flat = j => [...k[j][1], ...k[j][2], k[j][3] || 50], p = clamp((t - k[i][0]) / (k[i + 1][0] - k[i][0])), h = k[i + 1][0] - k[i][0], A = flat(i), B = flat(i + 1);
  const tan = j => { if (j === 0 || j === k.length - 1) return A.map(() => 0); const a = flat(j - 1), c = flat(j), b = flat(j + 1), h0 = k[j][0] - k[j - 1][0], h1 = k[j + 1][0] - k[j][0]; return a.map((_, n) => { const d0 = (c[n] - a[n]) / h0, d1 = (b[n] - c[n]) / h1; return d0 * d1 <= 0 ? 0 : 2 * d0 * d1 / (d0 + d1); }); };
  const m0 = tan(i), m1 = tan(i + 1), p2 = p * p, p3 = p2 * p, v = A.map((a, n) => (2 * p3 - 3 * p2 + 1) * a + (p3 - 2 * p2 + p) * h * m0[n] + (-2 * p3 + 3 * p2) * B[n] + (p3 - p2) * h * m1[n]);
  return [v.slice(0, 3), v.slice(3, 6), v[6]]; }

export async function boot(ep, W, H) {
  const R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.setSize(W, H); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = ep.exposure || 1.2;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, W / H, .08, 400);
  const env = new THREE.Scene(); env.add(skyDome([[0, '#fff2d0'], [.45, '#ffb45a'], [.55, '#6a4a7a'], [1, '#2a2448']])); scene.environment = new THREE.PMREMGenerator(R).fromScene(env, .02).texture;
  const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1), sun = new THREE.DirectionalLight(0xffffff, 2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 3; sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; scene.add(hemi, sun, sun.target);
  const E = { scene, cam, hemi, sun, R, mix(a, b, p) { if (p <= 0 || p >= 1) return E.light(p <= 0 ? a : b); const h = (x, y) => new THREE.Color(x).lerp(new THREE.Color(y), p), l = (x, y) => Array.isArray(x) ? x.map((v, i) => lerp(v, y[i], p)) : lerp(x, y, p); E.light({ sun: h(a.sun, b.sun), sky: h(a.sky, b.sky), ground: h(a.ground, b.ground), si: l(a.si, b.si), hi: l(a.hi, b.hi), from: l(a.from, b.from), to: l(a.to, b.to), r: b.r }); }, light(o) { sun.color.set(o.sun); sun.intensity = o.si; sun.position.set(...o.from); sun.target.position.set(...o.to); hemi.color.set(o.sky); hemi.groundColor.set(o.ground); hemi.intensity = o.hi; const c = sun.shadow.camera, r = o.r || 8; if (c.right !== r) { c.left = c.bottom = -r; c.right = c.top = r; c.near = .5; c.far = 60; c.updateProjectionMatrix(); } } };
  const update = ep.build(E), out = document.createElement('canvas'); out.width = W; out.height = H; const q = out.getContext('2d');
  const one = t => { update(t); const [p, l, f] = camAt(ep.shots, t); cam.position.set(...p); cam.fov = f; cam.up.set(0, 1, 0); cam.lookAt(...l); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); R.render(scene, cam); };
  return (t, quality = .95) => {
    const fast = (ep.whips || []).some(([a, b]) => t >= a && t < b), n = fast ? 6 : 1;   // Reißschwenks mit echter Bewegungsunschärfe
    for (let i = 0; i < n; i++) { one(t + i / n / 36); q.globalAlpha = 1 / (i + 1); q.drawImage(R.domElement, 0, 0); } q.globalAlpha = 1; if (fast) one(t);
    const g = q.createRadialGradient(W / 2, H * .48, H * .3, W / 2, H * .5, H * .66); g.addColorStop(0, 'rgba(10,5,30,0)'); g.addColorStop(1, 'rgba(10,5,30,.34)'); q.fillStyle = g; q.fillRect(0, 0, W, H);
    const fd = ep.fade?.(t) || 0; if (fd) { q.fillStyle = `rgba(6,5,16,${fd})`; q.fillRect(0, 0, W, H); }
    ep.overlay?.(q, t, W, H); ep.texts.forEach(T => plate(q, T, t, cam, W, H)); count(q, t, ep.countdown, W, H); return out.toDataURL('image/jpeg', quality); }; }
