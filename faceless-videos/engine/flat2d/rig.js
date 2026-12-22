// Flacher 2D-Baukasten für rap-animiert: Strichfigur mit Merkmalen, Autos, Widgets, Stadt, Texte.
const W = 1080, H = 1920;
let c;                                   // aktueller 2D-Kontext
const P = { red: '#ec1a22', dred: '#8d0b12', yel: '#ffcf1a', wht: '#fff6ee', blk: '#0c0406', card: '#1d1c1f', card2: '#2c2a2e', blue: '#2f8dff', grn: '#35d07f', grey: '#8d868a',
  cop: '#d8752c', copD: '#8a3d14', copL: '#ffb066', skin: '#6d402a', skinD: '#4b2a1b', ice: '#dff3ff' };
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
const seg = (v, a, b) => cl((v - a) / (b - a));
const eo = k => 1 - Math.pow(1 - cl(k), 3), io = k => (k = cl(k), k * k * (3 - 2 * k));
const back = k => { k = cl(k); const s = 1.9; return 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };
const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const circ = (x, y, r, f) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); if (f) { c.fillStyle = f; c.fill(); } };
const line = (pts, col, w, cap = 'round') => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.strokeStyle = col; c.lineWidth = w; c.lineCap = cap; c.lineJoin = 'round'; c.stroke(); };
const poly = (pts, f, s, w = 5) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(); } };
const at = (x, y, s, rot, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); if (Array.isArray(s)) c.scale(s[0], s[1]); else c.scale(s, s); fn(); c.restore(); };
const txt = (s, x, y, size, col = P.wht, o = {}) => { c.font = `${o.w || 700} ${size}px ${o.f || 'Inter'}`; c.textAlign = o.a || 'left'; c.textBaseline = o.b || 'middle'; c.fillStyle = col; c.fillText(s, x, y); };
const glow = (col, r, fn) => { c.save(); c.shadowColor = col; c.shadowBlur = r; fn(); c.restore(); };
function spark(x, y, r, k = 1, col = '#fff') {              // vierzackiger Glanz
  if (k <= 0) return; r *= k;
  at(x, y, 1, 0, () => { c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = i % 2 ? r * .16 : r; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.closePath(); c.fillStyle = col; c.shadowColor = '#bfe6ff'; c.shadowBlur = 18; c.fill(); });
}
// ---------- Himmel, Stadt, Boden ----------
function sky(a = '#0a0204', b = '#4a070d', hor = 1500) { const g = c.createLinearGradient(0, 0, 0, hor); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(-200, -200, W + 400, H + 400); }
function city(scroll, floor = 1500, dens = 1) {
  for (let L = 0; L < 3; L++) {
    const w = [120, 160, 220][L], sp = [.12, .3, .6][L], n = 12, tot = w * n, col = ['#2b060a', '#1a0407', '#0d0204'][L];
    for (let i = 0; i < n; i++) {
      const h = [620, 470, 300][L] * (.55 + hash(i + L * 50) * .6) * dens; let x = ((i * w - scroll * sp) % tot + tot) % tot - w;
      const y = floor - h, bw = w * .86; c.fillStyle = col; c.fillRect(x, y, bw, h);
      c.strokeStyle = `rgba(236,26,34,${[.12, .25, .45][L]})`; c.lineWidth = 2.5; c.strokeRect(x, y, bw, h + 20);
      if (hash(i * 3 + L) > .6) line([[x + bw / 2, y], [x + bw / 2, y - 50]], `rgba(236,26,34,.4)`, 3);
      const cw = [14, 17, 24][L], gx = bw / 5;
      for (let r = 0; r < h / (cw * 2.4) - 1; r++) for (let k = 0; k < 4; k++) if (hash(i * 71 + r * 13 + k * 7 + L * 900) > .6) { c.fillStyle = hash(r * k + i) > .85 ? 'rgba(236,60,40,.75)' : `rgba(255,205,110,${.35 + L * .2})`; c.fillRect(x + gx * (k + .6), y + 24 + r * cw * 2.4, cw * .7, cw); }
    }
  }
}
function ground(y = 1500, col = '#110305') { const g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, col); g.addColorStop(1, '#050102'); c.fillStyle = g; c.fillRect(-200, y, W + 400, H - y + 200); line([[-200, y], [W + 200, y]], P.red, 5); }
function rings(x, y, beat, n = 3, r0 = 180, col = '236,26,34') { for (let i = 0; i < n; i++) { const r = r0 + ((beat % 1) + i) * 190; circ(x, y, r); c.strokeStyle = `rgba(${col},${cl(.5 - r / 1500)})`; c.lineWidth = 5; c.stroke(); } }
function beam(x, y, x2, y2, w, col = 'rgba(255,240,200,.16)') { const g = c.createLinearGradient(x, y, x2, y2); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,240,200,0)'); const a = Math.atan2(y2 - y, x2 - x) + Math.PI / 2; poly([[x - 12, y], [x + 12, y], [x2 + Math.cos(a) * w, y2 + Math.sin(a) * w], [x2 - Math.cos(a) * w, y2 - Math.sin(a) * w]], g); }
// ---------- Karten ----------
function card(x, y, w, h, fn, k = 1, r = 34) { if (k <= 0) return; at(x + w / 2, y + h / 2, back(k), 0, () => { c.globalAlpha *= cl(k * 2); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; rr(-w / 2, -h / 2, w, h, r); c.fillStyle = P.card; c.fill(); c.shadowBlur = 0; c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 2.5; c.stroke(); c.translate(-w / 2, -h / 2); fn(); }); }
function pill(x, y, s, col, size = 34, k = 1, fg = '#fff') { if (k <= 0) return; c.font = `700 ${size}px Inter`; const w = c.measureText(s).width + size * 1.3; at(x, y, back(k), 0, () => { rr(-w / 2, -size * .85, w, size * 1.7, size); c.fillStyle = col; c.fill(); txt(s, 0, 2, size, fg, { a: 'center' }); }); }
// ---------- Figur ----------
// Pose: Winkel in Grad, 0 = nach unten, + = nach rechts. l/r = links/rechts im Bild.
const STAND = { lean: 0, head: 0, la: [-14, -8], ra: [14, 8], ll: [-7, -4], rl: [7, 4] };
const mix = (a, b, k) => { const o = {}; for (const q in STAND) { const u = a[q] ?? STAND[q], v = b[q] ?? STAND[q]; o[q] = Array.isArray(u) ? u.map((z, i) => lerp(z, v[i], k)) : lerp(u, v, k); } return o; };
const walk = (ph, amp = 1, arms = 1) => { const s = Math.sin(ph), q = Math.cos(ph); return { lean: 4, head: 0, ll: [26 * s * amp, 26 * s * amp - 22 * cl(q)], rl: [-26 * s * amp, -26 * s * amp - 22 * cl(-q)], la: [-14 - 22 * s * arms, -6 - 22 * s * arms], ra: [14 + 22 * s * arms, 24 + 22 * s * arms] }; };
// Gehen von vorn: nichts kreuzt vor dem Körper
const front = ph => { const s = Math.sin(ph), l = cl(s), r = cl(-s); return { lean: s * 3, head: -s * 3, ll: [-9 - 20 * l, -5 + 26 * l], rl: [9 + 20 * r, 5 - 26 * r], la: [-20 - 12 * r, -8 + 16 * r], ra: [20 + 12 * l, 8 - 16 * l] }; };
const D = Math.PI / 180, pt = (p, a, l) => [p[0] + Math.sin(a * D) * l, p[1] + Math.cos(a * D) * l];
function person(o) {
  const { x, floor, s = 1, look = 'plain', t = 0, turn = 0, talk = 0, sway = 0, lift = 0, ice = 0, flip = 1, rim = P.red } = o, p = { ...STAND, ...o.pose };
  const hipL = [-20, 0], hipR = [20, 0], kL = pt(hipL, p.ll[0], 98), fL = pt(kL, p.ll[1], 98), kR = pt(hipR, p.rl[0], 98), fR = pt(kR, p.rl[1], 98);
  const neck = pt([0, 0], 180 - p.lean, 158), sd = Math.cos(p.lean * D), sn = Math.sin(p.lean * D);
  const sL = [neck[0] - 44 * sd - 0, neck[1] + 18 - 44 * sn], sR = [neck[0] + 44 * sd, neck[1] + 18 + 44 * sn];
  const eL = pt(sL, p.la[0], 84), hL = pt(eL, p.la[1], 78), eR = pt(sR, p.ra[0], 84), hR = pt(eR, p.ra[1], 78);
  const G = look === 'gunna', Y = o.hipY ?? floor - (Math.max(fL[1], fR[1]) + 20) * s - lift, joints = {};
  at(x, Y, [s * flip, s], (o.rot || 0) * D, () => {
    const body = (col, d) => {
      if (!o.sitzt) { line([hipL, kL], col, 47 + d); line([kL, fL], col, 39 + d); line([hipR, kR], col, 47 + d); line([kR, fR], col, 39 + d);
      for (const [f, a] of [[fL, p.ll[1]], [fR, p.rl[1]]]) at(f[0], f[1], 1, -a * D * .6, () => { rr(-23 - d / 2, -8 - d / 2, 52 + d, 27 + d, 13); c.fillStyle = (d ? col : G ? P.wht : col); c.fill(); if (!d && G) { c.fillStyle = P.red; c.fillRect(-20, 11, 46, 5); } }); }
      poly([[sL[0] - 6, sL[1] - 14], [neck[0], neck[1] - 6], [sR[0] + 6, sR[1] - 14], [36, 8], [-36, 8]], col, col, 30 + d);
      line([neck, [neck[0] + sn * 20, neck[1] - 24]], d ? col : G ? P.skinD : col, 30 + d);
    };
    body(rim, 11); body(P.blk, 0);
    if (G) { // glänzende Jacke + Hose
      line([[neck[0], neck[1] + 34], [0, 12]], '#3a2226', 5); line([[neck[0] - 34, neck[1] + 46], [-32, -30]], 'rgba(255,255,255,.38)', 6); line([[neck[0] + 42, neck[1] + 60], [36, -20]], 'rgba(255,90,80,.55)', 5);
      if (!o.sitzt) line([pt(hipL, p.ll[0], 26), pt(hipL, p.ll[0], 82)].map(q => [q[0] - 11, q[1]]), 'rgba(255,255,255,.28)', 5); if (!o.sitzt) line([pt(hipR, p.rl[0], 26), pt(hipR, p.rl[0], 82)].map(q => [q[0] - 8, q[1]]), 'rgba(255,255,255,.28)', 5);
      poly([[neck[0] - 26, neck[1] - 2], [neck[0] + 26, neck[1] - 2], [neck[0], neck[1] + 44]], P.skinD);
    }
    const arm = (S, E, Hn, a, side) => {
      line([S, E], rim, 45); line([E, Hn], rim, 39); circ(Hn[0], Hn[1], 23, rim);
      line([S, E], P.blk, 35); line([E, Hn], P.blk, 29); if (G) line([[S[0] - 5, S[1] + 4], [E[0] - 5, E[1]]], 'rgba(255,255,255,.3)', 5);
      circ(Hn[0], Hn[1], 17, G ? P.skin : P.blk);
      if (G) { const w = [lerp(E[0], Hn[0], .74), lerp(E[1], Hn[1], .74)], n = [Math.cos(a * D), -Math.sin(a * D)];
        for (const q of side > 0 ? [0, 9] : [0]) { const m = [w[0] - Math.sin(a * D) * q, w[1] - Math.cos(a * D) * q]; line([[m[0] - n[0] * 15, m[1] - n[1] * 15], [m[0] + n[0] * 15, m[1] + n[1] * 15]], P.ice, 7, 'butt'); }
        if (side < 0) circ(w[0], w[1], 10, '#fff'), circ(w[0], w[1], 6, '#7db8e8'); spark(w[0], w[1], 26, cl(Math.sin(t * 5 + side * 2)) * .9); }
    };
    const head = () => at(neck[0] + sn * 62, neck[1] - 62, 1, (p.lean * .5 + p.head) * D, () => G ? gunnaHead(t, turn, talk, sway, ice, rim) : plainHead(look, rim));
    if (o.armsBack) { arm(sL, eL, hL, p.la[1], -1); arm(sR, eR, hR, p.ra[1], 1); }
    if (G) chains(neck, t, ice);
    head();
    if (!o.armsBack) { arm(sL, eL, hL, p.la[1], -1); arm(sR, eR, hR, p.ra[1], 1); }
    Object.assign(joints, { hL, hR, neck });
  });
  const w = q => [x + q[0] * s * flip, Y + q[1] * s]; return { hL: w(joints.hL), hR: w(joints.hR), neck: w(joints.neck), hip: [x, Y] };
}
function plainHead(look, rim) {
  circ(0, 0, 58, rim); circ(0, 0, 52, P.blk);
  if (look === 'clown') { for (const [a, b, r] of [[-52, -14, 30], [-46, -44, 28], [52, -14, 30], [46, -44, 28], [-60, 14, 22], [60, 14, 22]]) circ(a, b, r, P.yel); circ(0, 0, 50, '#f3e6dc'); circ(-19, -10, 8, P.blk); circ(19, -10, 8, P.blk); circ(0, 7, 15, P.red); c.beginPath(); c.arc(0, 12, 28, .3, 2.84); c.strokeStyle = P.red; c.lineWidth = 8; c.stroke(); poly([[-24, -46], [24, -46], [6, -104]], P.blue, P.wht, 4); circ(6, -104, 10, P.wht); }
}
function chains(n, t, ice) {
  const curve = (w, d, r, cnt) => { for (let i = 0; i <= cnt; i++) { const k = i / cnt * 2 - 1, X = n[0] + k * w, Yy = n[1] - 4 + d * (1 - k * k); const tw = .6 + .4 * Math.sin(t * 9 + i * 2.3); circ(X, Yy, r + 1.8, '#8fb9d6'); circ(X, Yy, r, `rgba(255,255,255,${.75 + .25 * tw})`); } };
  c.save(); c.shadowColor = '#cfeaff'; c.shadowBlur = 10 + ice * 55; curve(31, 36, 4.2, 15); curve(39, 74, 5.2, 19); c.restore();
  at(n[0], n[1] + 90, 1, Math.sin(t * 4) * .1, () => { c.save(); c.shadowColor = '#cfeaff'; c.shadowBlur = 14 + ice * 60; line([[-19, -13], [-10, 14], [0, -5], [10, 14], [19, -13]], '#8fb9d6', 13); line([[-19, -13], [-10, 14], [0, -5], [10, 14], [19, -13]], '#fff', 7); c.restore(); });
  for (let i = 0; i < 4; i++) { const k = cl(Math.sin(t * 6 + i * 1.7)); spark(n[0] + (i - 1.5) * 20, n[1] + 40 + (i % 2) * 34, 20 + ice * 24, k * .9); }
}
function loc(x0, y0, x1, y1, bend, w, col, hi) {                       // eine Dread-Strähne mit Drehung
  const mx = (x0 + x1) / 2 + bend, my = (y0 + y1) / 2; const path = () => { c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(mx, my, x1, y1); };
  c.lineCap = 'round'; path(); c.strokeStyle = '#3d1807'; c.lineWidth = w + 5; c.stroke(); path(); c.strokeStyle = col; c.lineWidth = w; c.stroke();
  c.save(); c.setLineDash([5, 8]); c.lineCap = 'butt'; path(); c.strokeStyle = hi; c.lineWidth = w * .62; c.stroke(); c.restore();
}
function gunnaHead(t, turn, talk, sway, ice, rim) {
  const sw = i => Math.sin(t * 5 + i * .8) * 5 + sway * (1 + .25 * Math.sin(i * 2.1 + t * 11)), T = turn * 11;
  // Dreads hinten
  for (let i = 0; i < 13; i++) { const k = i / 12 * 2 - 1; if (Math.abs(k) < .45) continue; const L = 104 + 14 * hash(i + 3) - Math.abs(k) * 12; loc(k * 47, -20, k * 74 + sw(i) * 1.4, L - 14 - Math.abs(sway) * .6, k * 26, 17, P.copD, '#b35a20'); }
  // Gesicht
  c.beginPath(); c.moveTo(-45, -30); c.bezierCurveTo(-49, 22, -34, 58, 0, 62); c.bezierCurveTo(34, 58, 49, 22, 45, -30); c.bezierCurveTo(40, -66, -40, -66, -45, -30); c.closePath(); c.fillStyle = P.skin; c.fill();
  c.beginPath(); c.moveTo(18, -50); c.bezierCurveTo(50, -40, 48, 30, 10, 61); c.bezierCurveTo(34, 58, 49, 22, 45, -30); c.closePath(); c.fillStyle = 'rgba(0,0,0,.2)'; c.fill();
  // Bart
  c.beginPath(); c.moveTo(T - 25, 24); c.bezierCurveTo(T - 27, 54, T - 14, 68, T, 68); c.bezierCurveTo(T + 14, 68, T + 27, 54, T + 25, 24); c.bezierCurveTo(T + 12, 15, T - 12, 15, T - 25, 24); c.fillStyle = '#1b0c07'; c.fill();
  c.beginPath(); c.ellipse(T, 36, 17, 12 + talk * 3, 0, 0, 7); c.fillStyle = P.skin; c.fill();
  c.beginPath(); c.ellipse(T, 36, 13, 2.5 + talk * 10, 0, 0, 7); c.fillStyle = '#250808'; c.fill();
  if (talk > .2) { c.save(); c.clip(); c.fillStyle = '#f4fbff'; c.fillRect(T - 13, 24, 26, 9); c.restore(); }
  line([[T - 6, 12], [T, 16], [T + 6, 12]], P.skinD, 5);
  // Brille
  for (const q of [-1, 1]) { rr(T + q * 23 - 19, -20, 38, 28, 10); const g = c.createLinearGradient(0, -20, 0, 8); g.addColorStop(0, '#0a0a10'); g.addColorStop(1, '#4a2a4e'); c.fillStyle = g; c.fill(); c.strokeStyle = '#f2c14a'; c.lineWidth = 5; c.stroke(); line([[T + q * 23 - 10, 1], [T + q * 23 + 1, -14]], 'rgba(255,255,255,.75)', 4); }
  line([[T - 5, -10], [T + 5, -10]], '#f2c14a', 5); line([[T - 42, -12], [-47, -12]], '#f2c14a', 5); line([[T + 42, -12], [47, -12]], '#f2c14a', 5);
  // Haaransatz + vordere Dreads
  c.beginPath(); c.moveTo(-52, -22); c.bezierCurveTo(-60, -88, 60, -88, 52, -22); c.bezierCurveTo(36, -50, -36, -50, -52, -22); c.closePath(); c.fillStyle = P.copD; c.fill();
  for (let i = 0; i < 12; i++) { const q = i % 2 ? 1 : -1, j = i >> 1, X = q * (62 - j * 3 + (j < 2 ? 5 : 0)), L = 82 - j * 22; loc(q * (3 + j * 5) + T * .3, -70 + j * 1.6, X + sw(i) * (1 - j * .1), L - Math.abs(sway) * .3, q * (30 - j * 2), 15.5, P.cop, P.copL); }
  loc(-3, -72, -24 + T + sw(2) * .3, -30, -12, 13, P.cop, P.copL); loc(4, -72, 20 + T + sw(5) * .3, -32, 12, 13, P.cop, P.copL);
  circ(-49, 20, 5, '#fff'); circ(49, 20, 5, '#fff'); spark(-49, 20, 20, cl(Math.sin(t * 4 + 1)));
}
// ---------- Fahrzeuge (ohne Marken) ----------
const wheel = (x, y, r, rot) => { circ(x, y, r + 5, P.red); circ(x, y, r, '#070203'); circ(x, y, r * .66, '#c9c4c8'); at(x, y, 1, rot, () => { for (let i = 0; i < 5; i++) { c.rotate(Math.PI * 2 / 5); c.fillStyle = '#1a0c0f'; c.fillRect(-r * .1, r * .12, r * .2, r * .5); } }); circ(x, y, r * .15, P.red); };
function sportsCar(x, y, s, o = {}) {   // offenes Coupé, fährt nach rechts, y = Boden
  at(x, y, s, o.tilt || 0, () => {
    if (o.driver) o.driver();
    c.beginPath(); c.moveTo(-318, -62); c.bezierCurveTo(-322, -118, -300, -140, -236, -146); c.lineTo(-120, -138); c.bezierCurveTo(-90, -100, 40, -100, 72, -132); c.bezierCurveTo(170, -130, 270, -112, 314, -76); c.bezierCurveTo(326, -60, 322, -40, 306, -36); c.lineTo(-300, -36); c.closePath();
    const g = c.createLinearGradient(0, -146, 0, -36); g.addColorStop(0, '#ff4a45'); g.addColorStop(.35, '#d1121a'); g.addColorStop(1, '#5a060b'); c.fillStyle = g; c.fill(); c.strokeStyle = '#ff8a80'; c.lineWidth = 4; c.stroke();
    poly([[72, -132], [96, -136], [38, -196], [26, -194]], 'rgba(190,230,255,.35)', '#ff8a80', 4);
    poly([[-150, -98], [-70, -92], [-92, -58], [-160, -58]], '#1a0305'); line([[-60, -84], [230, -92]], 'rgba(255,255,255,.5)', 4); line([[-56, -44], [150, -44]], '#1a0305', 8);
    line([[-318, -150], [-250, -160]], '#5a060b', 12); poly([[262, -104], [306, -84], [262, -84]], '#fff8d8'); glow('#ff2020', 30, () => { c.fillStyle = '#ff3b30'; c.fillRect(-318, -112, 14, 24); });
    wheel(-198, -46, 50, o.rot || 0); wheel(198, -46, 50, o.rot || 0);
  });
  beam(x + 300 * s, y - 92 * s, x + 900 * s, y - 40 * s, 120 * s, 'rgba(255,244,200,.35)');
}
function policeCar(x, y, s, t, rot) {
  at(x, y, s, 0, () => {
    c.beginPath(); c.moveTo(-250, -40); c.lineTo(-250, -108); c.lineTo(-160, -118); c.lineTo(-104, -178); c.lineTo(58, -178); c.lineTo(122, -118); c.lineTo(240, -100); c.lineTo(252, -40); c.closePath(); c.fillStyle = '#101014'; c.fill(); c.strokeStyle = '#8f8a90'; c.lineWidth = 4; c.stroke();
    c.fillStyle = '#e9e6ea'; c.fillRect(-96, -114, 170, 72); poly([[-138, -120], [-92, -166], [-26, -166], [-26, -120]], '#33475c'); poly([[-14, -120], [-14, -166], [48, -166], [92, -120]], '#33475c'); txt('POLICE', -11, -78, 36, '#15151a', { a: 'center', w: 900 });
    const f = Math.floor(t * 9) % 2; glow(f ? '#2a6bff' : '#ff2030', 70, () => { rr(-60, -200, 44, 22, 8); c.fillStyle = f ? '#4d8dff' : '#33101a'; c.fill(); rr(-14, -200, 44, 22, 8); c.fillStyle = f ? '#101c3a' : '#ff3040'; c.fill(); });
    wheel(-160, -40, 42, rot); wheel(160, -40, 42, rot);
  });
}
function luxuryCar(x, y, s, door) {      // lange Limousine, Tür hinten angeschlagen
  at(x, y, s, 0, () => {
    c.beginPath(); c.moveTo(-370, -52); c.lineTo(-366, -140); c.bezierCurveTo(-340, -164, -270, -166, -238, -168); c.bezierCurveTo(-196, -246, -150, -262, -60, -262); c.bezierCurveTo(30, -262, 70, -236, 112, -172); c.lineTo(330, -164); c.lineTo(352, -150); c.lineTo(356, -52); c.closePath();
    const g = c.createLinearGradient(0, -262, 0, -50); g.addColorStop(0, '#4b3a40'); g.addColorStop(.5, '#1d1216'); g.addColorStop(1, '#0a0406'); c.fillStyle = g; c.fill(); c.strokeStyle = P.red; c.lineWidth = 5; c.stroke();
    poly([[-206, -174], [-160, -236], [-72, -244], [-72, -174]], '#e8b25a'); poly([[-52, -174], [-52, -244], [18, -236], [80, -174]], '#e8b25a'); line([[-360, -128], [350, -128]], 'rgba(255,255,255,.55)', 4);
    c.fillStyle = '#cfd3da'; c.fillRect(330, -158, 26, 92); for (let i = 0; i < 4; i++) { c.fillStyle = '#4a4e57'; c.fillRect(334 + i * 6, -152, 2.5, 80); } glow('#fff3c0', 40, () => { rr(296, -148, 26, 24, 6); c.fillStyle = '#fffbe6'; c.fill(); });
    if (door > 0) { poly([[-52, -174], [-52, -56], [-206, -56], [-206, -174]], '#3a1510', P.red, 4); poly([[-206, -178], [-206 - 120 * door, -166], [-206 - 120 * door, -44], [-206, -56]], '#241519', P.red, 5); }
    wheel(-262, -50, 56, 0); wheel(246, -50, 56, 0);
  });
}
function umbrella(x, y, s, open, rot = 0) {
  at(x, y, s, rot, () => { line([[0, 0], [0, -250]], '#d9d4d8', 9); c.beginPath(); c.arc(4, 4, 16, 0, Math.PI); c.stroke();
    const w = lerp(22, 215, open), h = lerp(190, 118, open), top = -262; c.beginPath(); c.moveTo(-w, top + h); c.bezierCurveTo(-w * .85, top - 10, w * .85, top - 10, w, top + h); for (let i = 3; i > -3; i--) c.quadraticCurveTo(w * (i - .5) / 3, top + h - 26 * open, w * (i - 1) / 3, top + h); c.closePath(); c.fillStyle = P.red; c.fill(); c.strokeStyle = '#ff9a90'; c.lineWidth = 5; c.stroke();
    for (const k of [-.36, .36]) { c.beginPath(); c.moveTo(0, top + 12); c.quadraticCurveTo(w * k, top + 30, w * k * .95, top + h - 6); c.strokeStyle = 'rgba(80,0,5,.6)'; c.lineWidth = 5; c.stroke(); } line([[0, top + 4], [0, top - 22]], '#d9d4d8', 9); });
}
function rain(t, a = 1, n = 110) { c.save(); c.globalAlpha = a; for (let i = 0; i < n; i++) { const x = hash(i) * 1300 - 60, y = ((hash(i + 500) + t * (1.5 + hash(i + 90))) % 1) * 2000 - 60; line([[x, y], [x - 12, y + 50]], 'rgba(170,205,235,.5)', 3.5); } c.restore(); }
// ---------- Stichwörter ----------
function words(list, b) {                 // [{b, bis, w:[[Text, Farbe, Beat]]}]
  for (const L of list) { if (b < L.b || b >= (L.bis ?? 9)) continue;
    let size = 205; const big = () => { c.font = `400 ${size}px Anton`; return L.w.map(q => c.measureText(q[0]).width); }; let ws = big(); const sum = () => ws.reduce((a, q) => a + q, 0) + 42 * (ws.length - 1); while (sum() > 930) { size -= 5; ws = big(); }
    let x = (W - sum()) / 2; L.w.forEach(([s, col, wb], i) => { const k = seg(b, wb, wb + .28); if (k > 0) at(x + ws[i] / 2, 400, lerp(1.55, 1, eo(k)), (1 - eo(k)) * -.06, () => { c.globalAlpha = cl(k * 3); c.font = `400 ${size}px Anton`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col === P.red ? '#3a0206' : '#8d0b12'; c.fillText(s, 7, 9); c.lineWidth = 8; c.strokeStyle = '#0a0204'; c.lineJoin = 'round'; c.strokeText(s, 0, 0); c.fillStyle = col; c.fillText(s, 0, 0); }); x += ws[i] + 42; }); }
}
