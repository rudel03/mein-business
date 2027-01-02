// Gemeinsame Helfer der Knet-Szenen ab 045 (vorher in jeder Szene einzeln kopiert). Z = Zustand: S Szene, cam, L Zeilen, ALLE Figuren, SET Orte, props.
import { THREE, clamp, ease, rnd, M, ball, at, tex } from '../knete.js';
export const PI = Math.PI, Z = { S: null, cam: null, L: null, ALLE: [], SET: {}, props: [], himmel: null, wo: [] };
export const v3 = (...a) => new THREE.Vector3(...a);
export const plane = (w, h, m, x, y, z, rx = 0) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); at(p, x, y, z, rx); p.receiveShadow = true; return p; };
export const mat = (map, r = .7, o = {}) => new THREE.MeshStandardMaterial({ map, roughness: r, envMapIntensity: .35, ...o });
export const verlauf = cs => new THREE.MeshBasicMaterial({ toneMapped: false, map: tex(64, 512, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); g.fillStyle = q; g.fillRect(0, 0, w, h); }) });
export const wolke = (x, y, z, s = 1) => { const g = new THREE.Group(), wm = M(0xffffff, { roughness: .9, emissive: 0xbfe4ff, emissiveIntensity: .25 }); for (const [a, b, r] of [[0, 0, .6], [-.6, -.1, .42], [.62, -.08, .45]]) g.add(at(ball(r, wm), a, b, 0)); at(g, x, y, z); g.scale.setScalar(s); return g; };
export function licht(boden = 0xb09a80) { const S = Z.S; S.add(Z.hemi = new THREE.HemisphereLight(0xffffff, boden, .62)); const k = Z.key = new THREE.DirectionalLight(0xfff0dc, 2); k.position.set(-2.8, 7, 6.5); k.castShadow = true; k.shadow.mapSize.set(1536, 1536); k.shadow.radius = 5; k.shadow.bias = -.0006; k.shadow.normalBias = .03; const q = k.shadow.camera; q.left = -7; q.right = 7; q.top = 9; q.bottom = -7; q.far = 30; S.add(k, k.target); Z.rim = new THREE.DirectionalLight(0xffe0a0, .8); Z.rim.position.set(3, 3, -3); S.add(Z.rim); }
// Licht auf eine andere Höhe schieben (Grube)
export const lichtY = y => { Z.key.position.y = 7 + y; Z.key.target.position.set(0, y, 0); Z.key.target.updateMatrixWorld(); };
export const wt = (i, w, n = 1) => { const k = Z.L[i].words.filter(q => q[0].toLowerCase().replace(/[^a-zäöüß0-9]/g, '').startsWith(w.toLowerCase())); return (k[n - 1] || k[0] || [0, Z.L[i].start])[1]; };
export const e = i => Z.L[i].start - .06;
export function stage(name, chars, props = [], abend = 0) {
  for (const k in Z.SET) Z.SET[k].visible = k === name; Z.ALLE.forEach(c => { c.g.visible = chars.includes(c); c.g.scale.setScalar(1); c.g.position.set(0, 0, 0); c.g.rotation.set(0, 0, 0, 'XYZ'); });
  Z.props.forEach(o => { o.visible = props.includes(o); o.position.set(0, 0, 0); o.rotation.set(0, 0, 0, 'XYZ'); o.scale.setScalar(1); });
  Z.himmel.material.color.setRGB(1 - abend * .45, 1 - abend * .62, 1 - abend * .35); Z.wo.forEach(q => q.visible = abend < .5); Z.key.intensity = 2 * (1 - abend * .45); Z.hemi.intensity = .62 * (1 - abend * .2); Z.rim.color.set(abend ? 0x9a8aff : 0xffe0a0); Z.rim.intensity = .8 + abend; lichtY(0); }
export const shot = (dist, l, d, { x = 0, y = 2.3, z = 0, zoom = .05, dx = 0, dy = .25 } = {}) => { const c = Z.cam; c.position.set(x + dx, y + dy, z + dist * (1 - zoom * ease(l / d))); c.lookAt(x, y, z); c.fov = 34; c.updateProjectionMatrix(); };
export const handPos = (c, s) => { c.g.updateWorldMatrix(true, true); return c.hand(s).getWorldPosition(v3()); };
export const stehe = (c, x, y, z, ry = 0, s = 1) => { c.g.position.set(x, y, z); c.g.rotation.y = ry; c.g.scale.setScalar(s); };
export const im = (o, x, y, z, ry = 0, s = 1) => { o.visible = true; at(o, x, y, z, 0, ry, 0); o.scale.setScalar(s); };
export const gehtE = (t, v = 7) => Math.abs(Math.sin(t * v)) * .07;
export const ein = (l, a = .3) => ease(clamp(l / a));
export { rnd };
