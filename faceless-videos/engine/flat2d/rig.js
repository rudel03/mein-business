// Flacher 2D-Baukasten für rap-animiert: Strichfigur mit Merkmalen, Autos, Widgets, Stadt, Texte.
const W = 1080, H = 1920;
let c;                                   // aktueller 2D-Kontext
const P = { ink: '#1b0d26', red: '#ff6a3d', dred: '#8d0b12', yel: '#ffc94d', wht: '#fff6ee', blk: '#0c0406', card: '#1d1038', card2: '#2c2a2e', blue: '#2f8dff', grn: '#ffc94d', grey: '#8d868a',
  cop: '#d8752c', copD: '#8a3d14', copL: '#ffb066', skin: '#6b3f28', skinD: '#4a2819', skinL: '#8a5638', ice: '#dff3ff' };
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
  at(x, y, 1, 0, () => { c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = i % 2 ? r * .16 : r; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.closePath(); c.fillStyle = col; c.shadowColor = '#e3d3ff'; c.shadowBlur = 18; c.fill(); });
}
// ---------- Himmel, Stadt, Boden ----------
// EINE Farbwelt für alle Szenen: Nachtviolett → Pfirsich, Akzente Orange + Gold, Creme. Szenen geben nur die Horizonthöhe an.
function sky(_a, _b, hor = 1500) { const g = c.createLinearGradient(0, 0, 0, hor); [[0, '#1d0f3d'], [.45, '#4b2577'], [.8, '#a4528f'], [1, '#ff9d7a']].forEach(q => g.addColorStop(...q)); c.fillStyle = g; c.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 46; i++) circ(hash(i + 900) * W, hash(i + 950) * 760, 1.5 + hash(i) * 2.5, `rgba(255,243,223,${.2 + .5 * hash(i + 30)})`); }
function city(scroll, floor = 1500, dens = 1) {
  const cols = ['#8f4c94', '#5c3186', '#341b5e'];
  for (let L = 0; L < 3; L++) {
    const w = [120, 160, 220][L], sp = [.12, .3, .6][L], n = 12, tot = w * n;
    for (let i = 0; i < n; i++) {
      const h = [620, 470, 300][L] * (.55 + hash(i + L * 50) * .6) * dens; let x = ((i * w - scroll * sp) % tot + tot) % tot - w;
      const y = floor - h, bw = w * .86; c.fillStyle = cols[L]; c.fillRect(x, y, bw, h); if (hash(i * 3 + L) > .6) line([[x + bw / 2, y], [x + bw / 2, y - 50]], cols[L], 5);
      const cw = [14, 17, 24][L], gx = bw / 5;
      for (let r = 0; r < h / (cw * 2.4) - 1; r++) for (let k = 0; k < 4; k++) if (hash(i * 71 + r * 13 + k * 7 + L * 900) > .6) { c.fillStyle = `rgba(255,222,140,${.25 + L * .25})`; c.fillRect(x + gx * (k + .6), y + 24 + r * cw * 2.4, cw * .7, cw); }
    }
    const z = c.createLinearGradient(0, floor - 520, 0, floor); z.addColorStop(0, 'rgba(255,157,122,0)'); z.addColorStop(1, `rgba(255,157,122,${[.4, .26, .12][L]})`); c.fillStyle = z; c.fillRect(-200, floor - 520, W + 400, 520);
  }
}
function ground(y = 1500) { const col = '#331a5c'; const g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, col); g.addColorStop(1, '#150a26'); c.fillStyle = g; c.fillRect(-200, y, W + 400, H - y + 200); line([[-200, y], [W + 200, y]], P.ink, 6); line([[-200, y + 7], [W + 200, y + 7]], 'rgba(255,190,150,.35)', 4); }
function rings(x, y, beat, n = 3, r0 = 180, col = '255,255,255') { for (let i = 0; i < n; i++) { const r = r0 + ((beat % 1) + i) * 190; circ(x, y, r); c.strokeStyle = `rgba(${col},${cl(.5 - r / 1500)})`; c.lineWidth = 5; c.stroke(); } }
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
const FIT = { std: { top: '#fff3df', topD: '#d9c4a8', hose: '#2b1a47', hoseD: '#5a3d85' }, lila: { top: '#7d4bb5', topD: '#a97bdb', hose: '#fff3df', hoseD: '#d9c4a8', lang: 1, glanz: 1 }, gold: { top: '#ffc94d', topD: '#c98a1c', hose: '#2b1a47', hoseD: '#5a3d85', lang: 1, glanz: 1 }, tux: { top: '#17101f', topD: '#4b3d60', hose: '#17101f', hoseD: '#4b3d60', lang: 1, glanz: 1, stacheln: 1 }, anzug: { top: '#38235e', topD: '#6a4a9c', hose: '#38235e', hoseD: '#6a4a9c', lang: 1, rolli: '#ff4f38', cape: '#ff4f38' } };
FIT.orange = { top: '#ff8a3d', topD: '#d9602a', hose: '#2b1a47', hoseD: '#5a3d85', zipper: 1 };
const RO = 7.5;                                                     // Konturstärke
// Rapper: Hautton, Beinlänge, Standard-Outfit. Kopf = eigene Funktion (gunnaHead, thugHead)
let ZIP = 0;
const STARS = { gunna: { skin: ['#6b3f28', '#4a2819', '#8a5638'], bein: 98, fit: 'std' }, thug: { skin: ['#4d2c1e', '#331a10', '#6f4430'], bein: 110, fit: 'anzug' }, kodak: { skin: ['#55311f', '#3a2013', '#7a4a32'], bein: 84, fit: 'orange' } };
function person(o) { const L = STARS[o.look]; if (!L) return figur(o); const alt = [P.skin, P.skinD, P.skinL]; [P.skin, P.skinD, P.skinL] = L.skin; ZIP = o.zip || 0; const r = figur({ ...o, fit: o.fit || L.fit }); [P.skin, P.skinD, P.skinL] = alt; return r; }
function figur(o) {
  const { x, floor = 0, s = 1, look = 'plain', t = 0, turn = 0, talk = 0, sway = 0, lift = 0, ice = 0, flip = 1, rim = P.ink } = o, p = { ...STAND, ...o.pose }, G = !!STARS[look], F = FIT[o.fit || 'std'], BL = G ? STARS[look].bein : 98;
  const hipL = [-17, 0], hipR = [17, 0], kL = pt(hipL, p.ll[0], BL), fL = pt(kL, p.ll[1], BL), kR = pt(hipR, p.rl[0], BL), fR = pt(kR, p.rl[1], BL);
  const neck = pt([0, 0], 180 - p.lean, 158), sd = Math.cos(p.lean * D), sn = Math.sin(p.lean * D), sw = G ? 42 : 30;
  const sL = [neck[0] - sw * sd, neck[1] + 20 - sw * sn], sR = [neck[0] + sw * sd, neck[1] + 20 + sw * sn], eL = pt(sL, p.la[0], 84), hL = pt(eL, p.la[1], 78), eR = pt(sR, p.ra[0], 84), hR = pt(eR, p.ra[1], 78);
  const Y = o.hipY ?? floor - (Math.max(fL[1], fR[1]) + 20) * s - lift, J = {}, W1 = '#fff3df';
  if (o.hipY == null && !o.rot && o.schatten !== 0) { c.save(); c.filter = 'blur(7px)'; c.beginPath(); c.ellipse(x, floor + 4 * s, 88 * s, 15 * s, 0, 0, 7); c.fillStyle = 'rgba(12,4,30,.5)'; c.fill(); c.restore(); }
  at(x, Y, [s * flip, s], (o.rot || 0) * D, () => {
    const duo = (pts, col, w) => { line(pts, rim, w + RO * 1.7); line(pts, col, w); };
    if (F.cape) { const w = i => Math.sin(t * 4 + i) * 9 + sway; c.beginPath(); c.moveTo(neck[0] + 6, neck[1] + 4); c.lineTo(sR[0] + 16, sR[1] - 6); c.bezierCurveTo(sR[0] + 62, 0, 96 + w(0), 60, 92 + w(1), 140); c.quadraticCurveTo(62 + w(2), 124, 40 + w(3), 146); c.quadraticCurveTo(20, 60, 0, 0); c.closePath(); c.fillStyle = F.cape; c.fill(); c.strokeStyle = rim; c.lineWidth = RO; c.stroke(); line([[sR[0] + 26, sR[1] + 40], [70 + w(1), 118]], '#c4301f', 6); }
    // Beine + Schuhe
    if (!o.sitzt) for (const [h, k, f, a] of [[hipL, kL, fL, p.ll[1]], [hipR, kR, fR, p.rl[1]]]) {
      duo([h, k, f], G ? F.hose : W1, G ? 32 : 19); if (G) line([[h[0] - 8, h[1] + 24], [k[0] - 8, k[1]], [f[0] - 7, f[1] - 24]], F.hoseD, 5);
      at(f[0], f[1], 1, -a * D * .6, () => { rr(-22, -9, 54, 29, 14); c.fillStyle = W1; c.fill(); c.strokeStyle = rim; c.lineWidth = RO * .8; c.stroke(); if (G) { line([[-17, 13], [27, 13]], '#c9bfb4', 4); line([[2, -5], [12, 0]], P.ink, 4); } });
    }
    // Rumpf
    if (G) {
      duo([neck, [neck[0] + sn * 24, neck[1] - 34]], P.skinD, 27);
      const T = [[sL[0] - 4, sL[1] - 14], [neck[0] - 18, neck[1] - 4], [neck[0] + 18, neck[1] - 4], [sR[0] + 4, sR[1] - 14], [44, 22], [-44, 22]];
      poly(T, rim, rim, 20 + RO); poly(T, F.top, F.top, 16); line([[36, 16], [sR[0] - 4, sR[1] + 26]], F.topD, 9); line([[-20, 14], [-24, -26]], F.topD, 5); line([[8, 16], [12, -14]], F.topD, 5);
      if (F.glanz) line([[sL[0] + 6, sL[1] + 14], [-28, -20]], 'rgba(255,255,255,.65)', 7);
      c.beginPath(); c.ellipse(neck[0], neck[1] - 2, 24, 14, 0, 0, Math.PI); c.fillStyle = P.skinD; c.fill(); c.strokeStyle = F.topD; c.lineWidth = 5; c.stroke();
      if (F.zipper) { const u = neck[0], v = neck[1]; line([[u, v + 10], [0, 26]], P.ink, 15); line([[u, v + 10], [0, 26]], '#5a3d85', 7); for (const q of [-1, 1]) { poly([[u + q * 4, v + 12], [u + q * 34, v - 12], [u + q * 38, v + 14], [u + q * 16, v + 34]], F.top, P.ink, 5); rr(q * 26 - 14, -78, 28, 26, 4); c.strokeStyle = F.topD; c.lineWidth = 5; c.stroke(); } }
      if (F.rolli) { const u = neck[0], v = neck[1]; poly([[u - 20, v - 4], [u + 20, v - 4], [6, 20], [-6, 20]], F.rolli, P.ink, 5);
        for (const q of [-1, 1]) poly([[u + q * 22, v - 8], [u + q * 40, v + 46], [q * 24, -58], [q * 6, 14]], F.top, F.topD, 4);
        rr(u - 20, v - 34, 40, 34, 9); c.fillStyle = F.rolli; c.fill(); c.strokeStyle = P.ink; c.lineWidth = 5; c.stroke(); line([[u - 14, v - 18], [u + 14, v - 18]], '#c4301f', 4); }
      if (F.stacheln) for (let i = 0; i < 13; i++) { const a = Math.PI * (i / 12), q = [neck[0] + Math.cos(a) * 30, neck[1] - 6 + Math.sin(a) * 14]; poly([[q[0] - 4, q[1]], [q[0] + 4, q[1]], [neck[0] + Math.cos(a) * 62, neck[1] - 8 + Math.sin(a) * 40]], '#cfd6e4', P.ink, 2.5); }
    } else duo([[0, 0], neck, [neck[0] + sn * 24, neck[1] - 30]], W1, 21);
    const arm = (A, E, Hn, a, side) => {
      if (!G) { duo([A, E, Hn], W1, 17); circ(Hn[0], Hn[1], 15 + RO * .7, rim); circ(Hn[0], Hn[1], 15, W1); return; }
      const u = [Math.sin(a * D), Math.cos(a * D)], n = [u[1], -u[0]], L = q => [E[0] + u[0] * q, E[1] + u[1] * q], O = (q, r) => { const m = L(q); return [m[0] + n[0] * r, m[1] + n[1] * r]; };
      duo([A, E, Hn], P.skin, 22);
      if (F.lang) { duo([A, E, L(50)], F.top, 27); line([[A[0] - 5, A[1] + 8], [E[0] - 5, E[1]], O(38, -5)], F.glanz ? 'rgba(255,255,255,.6)' : F.topD, 5); } else { duo([A, [lerp(A[0], E[0], .72), lerp(A[1], E[1], .72)]], F.top, 34); line([[A[0] - 9, A[1] + 8], [lerp(A[0], E[0], .7) - 9, lerp(A[1], E[1], .7)]], F.topD, 5);
        for (let i = 0; i < 4; i++) line([O(6 + i * 10, -7), O(10 + i * 10, 2), O(5 + i * 10, 7)], '#2c1610', 3); }             // Unterarm-Tattoos
      // Hand mit Daumen + Fingern
      const h = L(80); circ(h[0], h[1], 19, rim); duo([L(76), O(86, side * -17)], P.skin, 8); circ(h[0], h[1], 14.5, P.skin); for (const r of [-7, 0, 7]) line([O(84, r), O(94, r)], rim, 13); for (const r of [-7, 0, 7]) line([O(84, r), O(94, r)], P.skin, 7.5); circ(O(87, 0)[0], O(87, 0)[1], 4.5, '#fff');
      const band = (q, w, col) => { line([O(q, -14), O(q, 14)], P.ink, w + 5, 'butt'); line([O(q, -13), O(q, 13)], col, w, 'butt'); };
      if (side < 0) { band(62, 15, '#d7e6f2'); circ(L(62)[0], L(62)[1], 11, '#fff'); circ(L(62)[0], L(62)[1], 7, '#8fb6d8'); } else { band(56, 5, '#fff'); band(66, 6, P.ice); }
      if (F.stacheln) for (const r of [-1, 1]) for (const q of [46, 54]) poly([O(q - 4, r * 14), O(q + 4, r * 14), O(q, r * 32)], '#cfd6e4', P.ink, 2.5);
      const m = L(60); spark(m[0], m[1], 26, cl(Math.sin(t * 5 + side * 2)) * .9);
    };
    const head = () => at(neck[0] + sn * 92, neck[1] - (G ? 92 : 72), G ? 1.42 : 1, (p.lean * .5 + p.head) * D, () => look === 'gunna' ? gunnaHead(t, turn, talk, sway, o.mimik || 0) : look === 'thug' ? thugHead(t, turn, talk, sway, o.mimik || 0) : look === 'kodak' ? kodakHead(t, turn, talk, sway, o.mimik || 0) : plainHead(look, rim, o));
    if (G) chains(neck, t, ice, look);
    if (o.armsBack) { arm(sL, eL, hL, p.la[1], -1); arm(sR, eR, hR, p.ra[1], 1); }
    head(); if (!o.armsBack) { arm(sL, eL, hL, p.la[1], -1); arm(sR, eR, hR, p.ra[1], 1); }
    Object.assign(J, { hL, hR, neck });
  });
  const w = q => { const a = (o.rot || 0) * D, X = q[0] * s * flip, Z = q[1] * s; return [x + X * Math.cos(a) - Z * Math.sin(a), Y + X * Math.sin(a) + Z * Math.cos(a)]; }; return { hL: w(J.hL), hR: w(J.hR), neck: w(J.neck), hip: [x, Y] };
}
function plainHead(look, rim, o = {}) {
  circ(0, 0, 52, rim); circ(0, 0, 44, look === 'clown' ? '#fff' : '#fff3df');
  if (look === 'clown') { for (const [a, b, r] of [[-50, -10, 26], [-44, -38, 24], [50, -10, 26], [44, -38, 24]]) { circ(a, b, r + 5, rim); circ(a, b, r, '#ffb37a'); } circ(0, 0, 44, '#fff'); poly([[-22, -40], [22, -40], [4, -100]], P.yel, rim, 6); circ(4, -102, 11, P.red); }
  if (look === 'polizei') { poly([[-48, -22], [48, -22], [56, -54], [0, -70], [-56, -54]], '#5c3186', rim, 6); circ(0, -44, 9, P.yel); }
  const m = o.mund ?? .2, bl = o.brille; if (bl) { rr(-34, -14, 30, 18, 5); c.fillStyle = P.ink; c.fill(); rr(4, -14, 30, 18, 5); c.fill(); line([[-34, -10], [34, -10]], P.ink, 5); } else { circ(-14, -6, 6, rim); circ(18, -6, 6, rim); }
  if (look === 'clown') circ(2, 8, 11, P.red); c.beginPath(); c.ellipse(2, 24, 13, 2 + m * 13, 0, 0, 7); c.fillStyle = look === 'clown' ? P.red : rim; c.fill();
}
const stern = (x, y, r, col) => poly(Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }), col);
function chains(n, t, ice, look) {
  const curve = (w, d, r, cnt) => { for (let q = 0; q < 2; q++) for (let i = 0; i <= cnt; i++) { const k = i / cnt * 2 - 1, X = n[0] + k * w, Yy = n[1] + 2 + d * (1 - k * k); circ(X, Yy, q ? r : r + 3, q ? (Math.sin(t * 9 + i * 2.3) > .3 ? '#fff' : '#cfe3f2') : P.ink); } };
  c.save(); if (ice) { c.shadowColor = '#e6f6ff'; c.shadowBlur = ice * 60; } if (look !== 'thug') curve(27, 30, 3.8, 14); curve(32, 62, 4.6, 17);
  at(n[0], n[1] + 82, 1, Math.sin(t * 4) * .1, () => { if (look === 'kodak') { circ(0, 6, 27, P.ink); circ(0, 6, 22, '#ffc94d'); circ(0, 6, 14, '#fff3df'); stern(0, 6, 12, '#ff6a3d'); return; } if (look === 'thug') { for (const [col, w] of [[P.ink, 19], ['#a9cbe2', 12], ['#fff', 6]]) { line([[0, -14], [0, 26]], col, w); line([[-14, -2], [14, -2]], col, w); } return; } const M = [[-19, -13], [-10, 14], [0, -5], [10, 14], [19, -13]]; line(M, P.ink, 17); line(M, '#a9cbe2', 10); line(M, '#fff', 5); }); c.restore();
  for (let i = 0; i < 3; i++) spark(n[0] + (i - 1) * 24, n[1] + 40 + (i % 2) * 34, 22 + ice * 26, cl(Math.sin(t * 6 + i * 1.7)) * .9);
}
const HEX = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mixC = (a, b, k) => { a = HEX(a); b = HEX(b); return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], k)))})`; };
function strand(x0, y0, x1, y1, bend, w, id, dark = 0, F = ['#7d3a16', '#bb6229', '#e29a55', '#2f1208', '#5a240c', '#a4511d', 'rgba(255,226,170,.75)']) {              // dünner, geknoteter Loc: Ansatz dunkel, Spitze hell
  const mx = (x0 + x1) / 2 + bend, my = (y0 + y1) / 2 - 8, n = F === BLOND ? Math.max(12, Math.round(Math.hypot(x1 - x0, y1 - y0) / 5.2)) : 15, q = []; for (let i = 0; i <= n; i++) { const k = i / n, a = 1 - k, wob = Math.sin(k * 9 + id * 1.9) * 2.2 * k; q.push([a * a * x0 + 2 * a * k * mx + k * k * x1 + wob, a * a * y0 + 2 * a * k * my + k * k * y1, w / 2 * (1 + .17 * Math.sin(i * 2.1 + id)) * (k > .9 ? .75 : 1), k]); }
  for (const p of q) circ(p[0], p[1], p[2] + 2.4, F[3]); for (const p of q) circ(p[0], p[1], p[2], dark ? mixC(F[4], F[5], p[3]) : p[3] < .35 ? mixC(F[0], F[1], p[3] / .35) : mixC(F[1], F[2], (p[3] - .35) / .65));
  if (!dark) for (let i = 1; i < n; i += F === BLOND ? 4 : 2) circ(q[i][0] - w * .16, q[i][1] - w * .1, w * .15, F[6]);
}
function gunnaHead(t, turn, talk, sway, mimik) {                     // nach dem WUNNA-Video 2020 gezeichnet
  const T = turn * 9, sw = i => Math.sin(t * 5 + i * .8) * 3.5 + sway * .7 * (1 + .25 * Math.sin(i * 2.1 + t * 11)), I = '#26110b';
  for (let i = 0; i < 12; i++) { const k = i / 11 * 2 - 1; if (Math.abs(k) < .5) continue; strand(k * 40, -34, k * 70 + sw(i), 62 + 12 * hash(i + 3), k * 20, 12, i, 1); }
  // Ohren, Kopf: hohe Stirn, breite Wangen, kräftiger Kiefer
  for (const q of [-1, 1]) { c.beginPath(); c.ellipse(q * 45 + T * .3, 4, 8, 13, 0, 0, 7); c.fillStyle = P.skinD; c.fill(); c.strokeStyle = I; c.lineWidth = 4; c.stroke(); }
  const face = () => { c.beginPath(); c.moveTo(-42, -34); c.bezierCurveTo(-47, -6, -46, 18, -38, 36); c.bezierCurveTo(-30, 54, -15, 65, 0, 65); c.bezierCurveTo(15, 65, 30, 54, 38, 36); c.bezierCurveTo(46, 18, 47, -6, 42, -34); c.bezierCurveTo(37, -76, -37, -76, -42, -34); c.closePath(); };
  face(); c.fillStyle = P.skin; c.fill(); c.save(); c.clip(); c.fillStyle = P.skinD; c.beginPath(); c.ellipse(52 + T, 10, 26, 80, .12, 0, 7); c.fill(); c.fillStyle = 'rgba(160,104,70,.55)'; c.beginPath(); c.ellipse(T - 8, -46, 23, 11, -.1, 0, 7); c.fill(); c.beginPath(); c.ellipse(T - 28, 16, 8, 6, 0, 0, 7); c.fill();
  // Kinnbart + dünner Kieferflaum
  c.beginPath(); c.moveTo(T - 13, 55); c.quadraticCurveTo(T, 48, T + 13, 55); c.quadraticCurveTo(T + 12, 66, T, 67); c.quadraticCurveTo(T - 12, 66, T - 13, 55); c.closePath(); c.fillStyle = '#170a06'; c.fill(); c.restore(); face(); c.strokeStyle = I; c.lineWidth = 5; c.stroke();
  // Augen: schwere Lider, durch getönte Gläser sichtbar
  const bl = (t % 2.7) < .11 ? 1 : 0; for (const q of [-1, 1]) at(T + q * 20, -7, 1, q * .05, () => { c.beginPath(); c.ellipse(0, 1, 11.5, 7.5, 0, 0, 7); c.fillStyle = '#fff6ea'; c.fill(); c.save(); c.clip(); circ(turn * 4, 2, 6, '#2a120a'); circ(turn * 4 - 2, 0, 1.8, '#fff'); c.fillStyle = P.skinD; c.fillRect(-14, -10, 28, bl ? 22 : 9 - mimik * 4); c.restore(); line([[-12, bl ? 5 : -1 - mimik * 4], [12, bl ? 5 : -1 - mimik * 4]], I, 3.5); });
  // eckige Brille: breite dunkelgrüne Fassung, Bernsteinglas
  for (const q of [-1, 1]) { c.beginPath(); const X = T + q * 21.5; c.moveTo(X - 17, -20); c.lineTo(X + 17, -20); c.quadraticCurveTo(X + 20, -19, X + 19, -12); c.lineTo(X + 14, 5); c.quadraticCurveTo(X + 12, 9, X + 5, 9); c.lineTo(X - 5, 9); c.quadraticCurveTo(X - 12, 9, X - 14, 5); c.lineTo(X - 19, -12); c.quadraticCurveTo(X - 20, -19, X - 17, -20); c.closePath(); c.fillStyle = 'rgba(214,128,44,.36)'; c.fill(); c.strokeStyle = '#0f2219'; c.lineWidth = 7; c.stroke(); line([[X - 15, -21], [X + 15, -21]], '#3f6b4c', 2.5); line([[X - 9, 3], [X - 1, -14]], 'rgba(255,255,255,.55)', 3); }
  line([[T - 5, -14], [T + 5, -14]], '#0f2219', 7); line([[T - 40, -15], [-45, -13]], '#0f2219', 6); line([[T + 40, -15], [45, -13]], '#0f2219', 6);
  for (const q of [-1, 1]) line([[T + q * 10, -29 - mimik * 4], [T + q * 22, -33 - mimik * 5], [T + q * 34, -29 - mimik * 3]], '#1f0d07', 4.5);
  // breite Nase
  c.beginPath(); c.moveTo(T - 5, 4); c.quadraticCurveTo(T - 16, 17, T - 12, 21); c.quadraticCurveTo(T - 6, 25, T, 22); c.quadraticCurveTo(T + 6, 25, T + 12, 21); c.quadraticCurveTo(T + 16, 17, T + 5, 4); c.fillStyle = '#5b3320'; c.fill(); line([[T - 12, 19], [T - 9, 23], [T - 3, 22]], I, 3); line([[T + 12, 19], [T + 9, 23], [T + 3, 22]], I, 3); line([[T - 1, 6], [T - 1, 15]], P.skinL, 4);
  // Oberlippenbart, volle Lippen
  line([[T - 19, 32], [T - 10, 28.5], [T, 30], [T + 10, 28.5], [T + 19, 32]], '#1a0b07', 3.2); const o = 1 + talk * 11;
  c.beginPath(); c.ellipse(T, 41 + o * .3, 15, o, 0, 0, 7); c.fillStyle = '#2a0709'; c.fill(); if (talk > .15) { c.save(); c.clip(); c.fillStyle = '#fff'; c.fillRect(T - 11, 41 - o * .8, 22, 5.5); c.restore(); }
  c.beginPath(); c.moveTo(T - 20, 41); c.quadraticCurveTo(T - 8, 32 - talk * 4, T, 36 - talk * 4); c.quadraticCurveTo(T + 8, 32 - talk * 4, T + 20, 41); c.quadraticCurveTo(T, 41 - o * .9, T - 20, 41); c.fillStyle = '#6e352c'; c.fill(); c.strokeStyle = I; c.lineWidth = 2; c.stroke();
  c.beginPath(); c.moveTo(T - 20, 41); c.quadraticCurveTo(T, 42 + o * 1.7, T + 20, 41); c.quadraticCurveTo(T + 4, 54 + o * 1.5, T, 53 + o * 1.1); c.quadraticCurveTo(T - 8, 54 + o * 1.3, T - 20, 41); c.fillStyle = '#a4594d'; c.fill(); c.stroke(); line([[T - 6, 48 + o * 1.1], [T + 5, 48 + o * 1.1]], '#cc8274', 2.6);
  // Locs vorn: hoher Ansatz, Mittelscheitel, bis zum Kiefer
  c.beginPath(); c.moveTo(-46, -26); c.bezierCurveTo(-56, -86, 56, -86, 46, -26); c.bezierCurveTo(38, -52, 18, -58, 0, -57); c.bezierCurveTo(-18, -58, -38, -52, -46, -26); c.closePath(); c.fillStyle = '#6b2c0e'; c.fill(); c.strokeStyle = '#2f1208'; c.lineWidth = 4; c.stroke();
  for (let i = 0; i < 18; i++) { const q = i % 2 ? 1 : -1, j = i >> 1, L = [58, 66, 50, 62, 44, 52, 30, 8, -16][j], X = q * [66, 61, 57, 53, 51, 48, 46, 44, 40][j]; strand(q * (4 + j * 1.5) + T * .3, -68 + (j % 3) * 3, X + sw(i) * (1 - j * .07), L, q * [34, 30, 27, 25, 22, 20, 17, 12, 8][j], 10.5, i); }
  strand(0, -70, T - 13 + sw(3) * .4, -40, -9, 9, 4); strand(3, -70, T + 15 + sw(6) * .4, -42, 9, 9, 7);
  for (const q of [-1, 1]) { circ(q * 46 + T * .3, 17, 6.5, P.ink); circ(q * 46 + T * .3, 17, 4.5, '#fff'); } spark(46 + T * .3, 17, 18, cl(Math.sin(t * 4)));
}
const BLOND = ['#5d3c1f', '#cf9f55', '#f6dc9c', '#3a210f', '#5d3c1f', '#b98a48', 'rgba(255,248,220,.8)'];
function thugHead(t, turn, talk, sway, mimik) {                      // nach Fotos 2020: lange blonde Locs, schmale weiße Ovalbrille, Lippenpiercings
  const T = turn * 9, sw = i => Math.sin(t * 4.4 + i * .8) * 4.5 + sway * .9 * (1 + .25 * Math.sin(i * 2.1 + t * 9)), I = '#1c0d07';
  for (let i = 0; i < 14; i++) { const k = i / 13 * 2 - 1; if (Math.abs(k) < .42) continue; strand(k * 36, -40, k * 72 + sw(i), 108 + 20 * hash(i + 3), k * 22, 10, i, 1, BLOND); }
  for (const q of [-1, 1]) { c.beginPath(); c.ellipse(q * 40 + T * .3, 4, 7, 13, 0, 0, 7); c.fillStyle = P.skinD; c.fill(); c.strokeStyle = I; c.lineWidth = 4; c.stroke(); }
  // langes, schmales Gesicht: hohe Wangenknochen, spitzes Kinn
  const face = () => { c.beginPath(); c.moveTo(-37, -36); c.bezierCurveTo(-42, -8, -42, 8, -35, 26); c.bezierCurveTo(-28, 48, -14, 73, 0, 73); c.bezierCurveTo(14, 73, 28, 48, 35, 26); c.bezierCurveTo(42, 8, 42, -8, 37, -36); c.bezierCurveTo(32, -78, -32, -78, -37, -36); c.closePath(); };
  face(); c.fillStyle = P.skin; c.fill(); c.save(); c.clip(); c.fillStyle = P.skinD; c.beginPath(); c.ellipse(46 + T, 14, 24, 84, .16, 0, 7); c.fill(); poly([[-44, 24], [T - 24, 30], [T - 20, 56], [-40, 60]], P.skinD); c.fillStyle = 'rgba(160,104,74,.5)'; c.beginPath(); c.ellipse(T - 5, -44, 19, 10, -.1, 0, 7); c.fill(); c.beginPath(); c.ellipse(T - 25, 18, 9, 5, -.4, 0, 7); c.fill(); c.beginPath(); c.ellipse(T, 68, 10, 8, 0, 0, 7); c.fillStyle = '#140805'; c.fill(); c.restore(); face(); c.strokeStyle = I; c.lineWidth = 5; c.stroke();
  // schmale, wache Augen
  const bl = (t % 3.1) < .11 ? 1 : 0; for (const q of [-1, 1]) at(T + q * 17.5, -8, 1, q * -.06, () => { c.beginPath(); c.ellipse(0, 1, 9.5, 5.8, 0, 0, 7); c.fillStyle = '#fff6ea'; c.fill(); c.save(); c.clip(); circ(turn * 4, 1, 5, '#22100a'); circ(turn * 4 - 1.6, -1, 1.6, '#fff'); c.fillStyle = P.skinD; c.fillRect(-12, -9, 24, bl ? 20 : 5.5 - mimik * 3); c.restore(); line([[-10, bl ? 4 : -2.5 - mimik * 3], [10, bl ? 4 : -2.5 - mimik * 3]], I, 3); });
  // Brille: kleine liegende Ovale, weiße Fassung
  const oval = (w, col, g) => { for (const q of [-1, 1]) { c.beginPath(); c.ellipse(T + q * 18, -7, 15.5, 10.5, 0, 0, 7); if (g) { c.fillStyle = 'rgba(255,255,255,.14)'; c.fill(); } c.strokeStyle = col; c.lineWidth = w; c.stroke(); line([[T + q * 33.5, -9], [q * 41 + T * .3, -10]], col, w); } line([[T - 3, -9], [T + 3, -9]], col, w); }; oval(8.5, I, 1); oval(4.6, '#ffffff'); for (const q of [-1, 1]) line([[T + q * 18 - 8, -3], [T + q * 18 - 3, -13]], 'rgba(255,255,255,.6)', 2.5);
  for (const q of [-1, 1]) line([[T + q * 9, -27 - mimik * 4], [T + q * 18, -28 - mimik * 6], [T + q * 29, -24 - mimik * 3]], '#160a05', 4);
  c.beginPath(); c.moveTo(T - 4, 3); c.quadraticCurveTo(T - 14, 18, T - 11, 23); c.quadraticCurveTo(T - 5, 27, T, 24); c.quadraticCurveTo(T + 5, 27, T + 11, 23); c.quadraticCurveTo(T + 14, 18, T + 4, 3); c.fillStyle = '#40231a'; c.fill(); line([[T - 11, 21], [T - 8, 25], [T - 3, 24]], I, 3); line([[T + 11, 21], [T + 8, 25], [T + 3, 24]], I, 3); line([[T - 1, 6], [T - 1, 16]], P.skinL, 3.5);
  line([[T - 16, 35], [T - 8, 32], [T, 33], [T + 8, 32], [T + 16, 35]], '#160a05', 2.6);
  // Mund: breites Grinsen mit weißen Zähnen
  const o = 2 + talk * 11; c.beginPath(); c.moveTo(T - 17, 42); c.quadraticCurveTo(T, 41 - o * .5, T + 18, 40); c.bezierCurveTo(T + 10, 46 + o * 1.1, T - 10, 46 + o * 1.1, T - 17, 42); c.fillStyle = '#2a0709'; c.fill(); if (talk > .08) { c.save(); c.clip(); c.fillStyle = '#fff'; c.fillRect(T - 14, 38 - o * .3, 28, 6 + o * .25); c.restore(); }
  c.beginPath(); c.moveTo(T - 19, 42); c.quadraticCurveTo(T - 7, 35 - talk * 4, T, 38 - talk * 4); c.quadraticCurveTo(T + 7, 35 - talk * 4, T + 20, 40); c.quadraticCurveTo(T, 42 - o * .7, T - 19, 42); c.fillStyle = '#5a2d26'; c.fill(); c.strokeStyle = I; c.lineWidth = 2; c.stroke();
  c.beginPath(); c.moveTo(T - 19, 42); c.bezierCurveTo(T - 10, 44 + o * 1.05, T + 10, 44 + o * 1.05, T + 20, 40); c.bezierCurveTo(T + 15, 53 + o, T + 7, 55 + o, T, 55 + o); c.bezierCurveTo(T - 7, 55 + o, T - 15, 53 + o, T - 19, 42); c.fillStyle = '#8a4a40'; c.fill(); c.stroke();
  for (const q of [-1, 1]) { circ(T + q * 11, 55 + o * .8, 4, I); circ(T + q * 11, 55 + o * .8, 2.6, '#fff'); }
  if (ZIP > 0) { rr(T - 24, 34, 48, 22, 11); c.fillStyle = P.skinD; c.fill(); const e = lerp(-22, 22, ZIP); line([[T - 22, 45], [T + e, 45]], P.ink, 9); for (let x = -20; x < e; x += 7) line([[T + x, 39], [T + x, 51]], '#ffe27a', 3.5); rr(T + e - 5, 38, 11, 15, 3); c.fillStyle = P.yel; c.fill(); c.strokeStyle = P.ink; c.lineWidth = 3; c.stroke(); line([[T + e, 53], [T + e + 2, 64]], P.yel, 5); }
  // Haar: dunkler Ansatz, blonde Locs bis auf die Brust
  c.beginPath(); c.moveTo(-41, -28); c.bezierCurveTo(-52, -90, 52, -90, 41, -28); c.bezierCurveTo(34, -52, 16, -59, 0, -58); c.bezierCurveTo(-16, -59, -34, -52, -41, -28); c.closePath(); c.fillStyle = BLOND[0]; c.fill(); c.strokeStyle = BLOND[3]; c.lineWidth = 4; c.stroke();
  for (let i = 0; i < 12; i++) { const q = i % 2 ? 1 : -1, j = i >> 1; strand(q * (2 + j * 2.4) + T * .3, -77 + j * 1.6, q * (47 - j * 2.2) + T * .2, -14 + j * 5, q * (30 - j * 3.5), 9, i + 40, 0, BLOND); }
  for (let i = 0; i < 18; i++) { const q = i % 2 ? 1 : -1, j = i >> 1, L = [104, 122, 96, 114, 88, 100, 64, -18, -34][j], X = q * [66, 60, 56, 51, 48, 45, 43, 41, 38][j]; strand(q * (3 + j * 1.4) + T * .3, -72 + (j % 3) * 3, X + sw(i) * (1 - j * .06), L, q * [34, 30, 27, 24, 21, 18, 14, 10, 7][j], 9, i, 0, BLOND); }
  for (const q of [-1, 1]) { circ(q * 41 + T * .3, 18, 6, P.ink); circ(q * 41 + T * .3, 18, 4.2, '#fff'); } spark(41 + T * .3, 18, 18, cl(Math.sin(t * 4)));
}
function kodakHead(t, turn, talk, sway, mimik) {                     // nach Bühnenfoto: abstehende dicke Wicks, randlose Brille, Kreuz auf der Stirn, Goldzähne
  const T = turn * 9, I = '#170b06', wick = (a, l, w, i) => { const A = (a + Math.sin(t * 5 + i * 1.7) * 3 + sway * .5) * D, x0 = Math.cos(A) * 34, y0 = -34 + Math.sin(A) * 30, B = A + Math.sin(i * 2.3) * .22, n = 8; const q = []; for (let k = 0; k <= n; k++) { const e = k / n; q.push([x0 + Math.cos(lerp(A, B, e)) * l * e, y0 + Math.sin(lerp(A, B, e)) * l * e, w / 2 * (1 - .28 * e) * (1 + .09 * Math.sin(k * 2.4 + i))]); } for (const p of q) circ(p[0], p[1], p[2] + 3.5, '#0f0704'); for (const p of q) circ(p[0], p[1], p[2], '#3a2218'); for (let k = 1; k < n; k += 2) line([[q[k][0] - 5, q[k][1] - 4], [q[k][0] + 3, q[k][1] - 6]], '#7a4f38', 3); };
  [[168, 46, 25], [12, 46, 25], [195, 54, 27], [-15, 54, 27], [218, 50, 26], [-38, 50, 26], [148, 34, 22], [32, 34, 22]].forEach((q, i) => wick(...q, i));
  for (const q of [-1, 1]) { c.beginPath(); c.ellipse(q * 49 + T * .3, 4, 9, 14, 0, 0, 7); c.fillStyle = P.skinD; c.fill(); c.strokeStyle = I; c.lineWidth = 4; c.stroke(); circ(q * 50 + T * .3, 16, 6, P.ink); circ(q * 50 + T * .3, 16, 4.2, '#fff'); }
  // rundes, volles Gesicht
  const face = () => { c.beginPath(); c.moveTo(-46, -30); c.bezierCurveTo(-52, -4, -52, 22, -42, 38); c.bezierCurveTo(-32, 56, -16, 64, 0, 64); c.bezierCurveTo(16, 64, 32, 56, 42, 38); c.bezierCurveTo(52, 22, 52, -4, 46, -30); c.bezierCurveTo(40, -72, -40, -72, -46, -30); c.closePath(); };
  face(); c.fillStyle = P.skin; c.fill(); c.save(); c.clip(); c.fillStyle = P.skinD; c.beginPath(); c.ellipse(57 + T, 10, 26, 80, .1, 0, 7); c.fill(); c.fillStyle = 'rgba(160,104,74,.5)'; c.beginPath(); c.ellipse(T - 22, -36, 15, 8, -.2, 0, 7); c.fill(); for (const q of [-1, 1]) { c.beginPath(); c.ellipse(T + q * 30, 20, 11, 7, q * -.3, 0, 7); c.fill(); } line([[T - 9, 60], [T + 9, 60]], '#170b06', 7); c.restore(); face(); c.strokeStyle = I; c.lineWidth = 5; c.stroke();
  // Haaransatz + vordere Wicks
  c.beginPath(); c.moveTo(-48, -26); c.bezierCurveTo(-52, -88, 52, -88, 48, -26); c.bezierCurveTo(42, -46, 22, -53, 0, -52); c.bezierCurveTo(-22, -53, -42, -46, -48, -26); c.closePath(); c.fillStyle = '#2a170f'; c.fill(); c.strokeStyle = '#0f0704'; c.lineWidth = 4; c.stroke();
  [[242, 52, 27], [-62, 52, 27], [264, 40, 25], [-86, 42, 25]].forEach((q, i) => wick(...q, i + 10));
  // Tattoos: Kreuz auf der Stirn, kleines Zeichen unterm Auge
  line([[T, -47], [T, -31]], '#150a06', 3.6); line([[T - 5.5, -42], [T + 5.5, -42]], '#150a06', 3.6); line([[T - 33, 12], [T - 29, 17]], '#150a06', 3); line([[T - 29, 12], [T - 33, 17]], '#150a06', 3);
  const bl = (t % 2.9) < .11 ? 1 : 0; for (const q of [-1, 1]) at(T + q * 20, -7, 1, q * .08, () => { c.beginPath(); c.ellipse(0, 1, 11, 7, 0, 0, 7); c.fillStyle = '#fff6ea'; c.fill(); c.save(); c.clip(); circ(turn * 4, 2, 6, '#22100a'); circ(turn * 4 - 2, 0, 1.8, '#fff'); c.fillStyle = P.skinD; c.fillRect(-14, -10, 28, bl ? 22 : 8 - mimik * 4); c.restore(); line([[-12, bl ? 5 : -2 - mimik * 4], [12, bl ? 5 : -2 - mimik * 4]], I, 3.5); });
  // randlose Rechteckbrille mit Goldbügeln
  for (const q of [-1, 1]) { rr(T + q * 21 - 17, -17, 34, 21, 7); c.fillStyle = 'rgba(255,226,170,.2)'; c.fill(); c.strokeStyle = I; c.lineWidth = 5.5; c.stroke(); c.strokeStyle = '#ffd98a'; c.lineWidth = 2.6; c.stroke(); line([[T + q * 38, -11], [q * 49 + T * .3, -10]], '#0f0704', 7); line([[T + q * 38, -11], [q * 49 + T * .3, -10]], '#ffc94d', 3.6); line([[T + q * 21 - 8, 0], [T + q * 21, -13]], 'rgba(255,255,255,.55)', 2.5); } line([[T - 5, -9], [T + 5, -9]], '#ffc94d', 4);
  for (const q of [-1, 1]) line([[T + q * 9, -25 - mimik * 4], [T + q * 22, -29 - mimik * 6], [T + q * 34, -24 - mimik * 3]], '#120805', 5);
  // breite Nase
  c.beginPath(); c.moveTo(T - 6, 3); c.quadraticCurveTo(T - 19, 17, T - 14, 22); c.quadraticCurveTo(T - 6, 26, T, 23); c.quadraticCurveTo(T + 6, 26, T + 14, 22); c.quadraticCurveTo(T + 19, 17, T + 6, 3); c.fillStyle = '#472717'; c.fill(); line([[T - 14, 20], [T - 10, 24], [T - 3, 23]], I, 3); line([[T + 14, 20], [T + 10, 24], [T + 3, 23]], I, 3); line([[T - 1, 6], [T - 1, 15]], P.skinL, 4);
  // breites Grinsen mit Goldzähnen
  const o = 4 + talk * 11, M = () => { c.beginPath(); c.moveTo(T - 23, 35); c.quadraticCurveTo(T, 39 - o * .2, T + 23, 35); c.bezierCurveTo(T + 16, 42 + o * 1.15, T - 16, 42 + o * 1.15, T - 23, 35); c.closePath(); }; line([[T - 23, 35], [T - 27, 32]], I, 4); line([[T + 23, 35], [T + 27, 32]], I, 4);
  M(); c.lineJoin = 'round'; c.strokeStyle = I; c.lineWidth = 14; c.stroke(); c.strokeStyle = '#8a4a3c'; c.lineWidth = 9; c.stroke(); c.fillStyle = '#2a0709'; c.fill(); c.save(); M(); c.clip(); c.fillStyle = '#ffc94d'; c.fillRect(T - 24, 30, 48, 12.5); for (let i = -3; i <= 3; i++) line([[T + i * 7, 32], [T + i * 7, 42]], '#a86f00', 1.8); line([[T - 18, 37.5], [T + 16, 37.5]], '#fff1b8', 2.4); c.restore(); spark(T + 10, 38, 17, cl(Math.sin(t * 4.3)));
}
// ---------- Fahrzeuge (ohne Marken) ----------
const wheel = (x, y, r, rot) => { circ(x, y, r + 5, P.ink); circ(x, y, r, '#1c1024'); circ(x, y, r * .66, '#c9c4c8'); at(x, y, 1, rot, () => { for (let i = 0; i < 5; i++) { c.rotate(Math.PI * 2 / 5); c.fillStyle = '#1a0c0f'; c.fillRect(-r * .1, r * .12, r * .2, r * .5); } }); circ(x, y, r * .15, P.red); };
function sportsCar(x, y, s, o = {}) {   // offenes Coupé, fährt nach rechts, y = Boden
  at(x, y, s, o.tilt || 0, () => {
    if (o.driver) o.driver();
    c.beginPath(); c.moveTo(-318, -62); c.bezierCurveTo(-322, -118, -300, -140, -236, -146); c.lineTo(-120, -138); c.bezierCurveTo(-90, -100, 40, -100, 72, -132); c.bezierCurveTo(170, -130, 270, -112, 314, -76); c.bezierCurveTo(326, -60, 322, -40, 306, -36); c.lineTo(-300, -36); c.closePath();
    const g = c.createLinearGradient(0, -146, 0, -36); g.addColorStop(0, '#ff4a45'); g.addColorStop(.35, '#d1121a'); g.addColorStop(1, '#5a060b'); c.fillStyle = g; c.fill(); c.strokeStyle = P.ink; c.lineWidth = 7; c.stroke();
    poly([[72, -132], [96, -136], [38, -196], [26, -194]], 'rgba(190,230,255,.35)', '#ff8a80', 4);
    poly([[-150, -98], [-70, -92], [-92, -58], [-160, -58]], '#1a0305'); line([[-60, -84], [230, -92]], 'rgba(255,255,255,.5)', 4); line([[-56, -44], [150, -44]], '#1a0305', 8);
    line([[-318, -150], [-250, -160]], '#5a060b', 12); poly([[262, -104], [306, -84], [262, -84]], '#fff8d8'); glow('#ff2020', 30, () => { c.fillStyle = '#ff3b30'; c.fillRect(-318, -112, 14, 24); });
    wheel(-198, -46, 50, o.rot || 0); wheel(198, -46, 50, o.rot || 0);
  });
  beam(x + 300 * s, y - 92 * s, x + 900 * s, y - 40 * s, 120 * s, 'rgba(255,244,200,.35)');
}
function policeCar(x, y, s, t, rot) {
  at(x, y, s, 0, () => {
    c.beginPath(); c.moveTo(-250, -40); c.lineTo(-250, -108); c.lineTo(-160, -118); c.lineTo(-104, -178); c.lineTo(58, -178); c.lineTo(122, -118); c.lineTo(240, -100); c.lineTo(252, -40); c.closePath(); c.fillStyle = '#101014'; c.fill(); c.strokeStyle = P.ink; c.lineWidth = 7; c.stroke();
    c.fillStyle = '#e9e6ea'; c.fillRect(-96, -114, 170, 72); poly([[-138, -120], [-92, -166], [-26, -166], [-26, -120]], '#33475c'); poly([[-14, -120], [-14, -166], [48, -166], [92, -120]], '#33475c'); txt('POLICE', -11, -78, 36, '#15151a', { a: 'center', w: 900 });
    const f = Math.floor(t * 9) % 2; glow(f ? '#2a6bff' : '#ff2030', 70, () => { rr(-60, -200, 44, 22, 8); c.fillStyle = f ? '#4d8dff' : '#33101a'; c.fill(); rr(-14, -200, 44, 22, 8); c.fillStyle = f ? '#101c3a' : '#ff3040'; c.fill(); });
    wheel(-160, -40, 42, rot); wheel(160, -40, 42, rot);
  });
}
function luxuryCar(x, y, s, door) {      // lange Limousine, Tür hinten angeschlagen
  at(x, y, s, 0, () => {
    c.beginPath(); c.moveTo(-370, -52); c.lineTo(-366, -140); c.bezierCurveTo(-340, -164, -270, -166, -238, -168); c.bezierCurveTo(-196, -246, -150, -262, -60, -262); c.bezierCurveTo(30, -262, 70, -236, 112, -172); c.lineTo(330, -164); c.lineTo(352, -150); c.lineTo(356, -52); c.closePath();
    const g = c.createLinearGradient(0, -262, 0, -50); g.addColorStop(0, '#4b3a40'); g.addColorStop(.5, '#1d1216'); g.addColorStop(1, '#0a0406'); c.fillStyle = g; c.fill(); c.strokeStyle = P.ink; c.lineWidth = 7; c.stroke();
    poly([[-206, -174], [-160, -236], [-72, -244], [-72, -174]], '#e8b25a'); poly([[-52, -174], [-52, -244], [18, -236], [80, -174]], '#e8b25a'); line([[-360, -128], [350, -128]], 'rgba(255,255,255,.55)', 4);
    c.fillStyle = '#cfd3da'; c.fillRect(330, -158, 26, 92); for (let i = 0; i < 4; i++) { c.fillStyle = '#4a4e57'; c.fillRect(334 + i * 6, -152, 2.5, 80); } glow('#fff3c0', 40, () => { rr(296, -148, 26, 24, 6); c.fillStyle = '#fffbe6'; c.fill(); });
    if (door > 0) { poly([[-52, -174], [-52, -56], [-206, -56], [-206, -174]], '#c98a4a', P.ink, 5); poly([[-206, -178], [-206 - 120 * door, -166], [-206 - 120 * door, -44], [-206, -56]], '#3a2a3a', P.ink, 6); }
    wheel(-262, -50, 56, 0); wheel(246, -50, 56, 0);
  });
}
function umbrella(x, y, s, open, rot = 0) {
  at(x, y, s, rot, () => { line([[0, 0], [0, -250]], '#d9d4d8', 9); c.beginPath(); c.arc(4, 4, 16, 0, Math.PI); c.stroke();
    const w = lerp(22, 215, open), h = lerp(190, 118, open), top = -262; c.beginPath(); c.moveTo(-w, top + h); c.bezierCurveTo(-w * .85, top - 10, w * .85, top - 10, w, top + h); for (let i = 3; i > -3; i--) c.quadraticCurveTo(w * (i - .5) / 3, top + h - 26 * open, w * (i - 1) / 3, top + h); c.closePath(); c.fillStyle = P.red; c.fill(); c.strokeStyle = P.ink; c.lineWidth = 7; c.stroke();
    for (const k of [-.36, .36]) { c.beginPath(); c.moveTo(0, top + 12); c.quadraticCurveTo(w * k, top + 30, w * k * .95, top + h - 6); c.strokeStyle = 'rgba(80,0,5,.6)'; c.lineWidth = 5; c.stroke(); } line([[0, top + 4], [0, top - 22]], '#d9d4d8', 9); });
}
function rain(t, a = 1, n = 110) { c.save(); c.globalAlpha = a; for (let i = 0; i < n; i++) { const x = hash(i) * 1300 - 60, y = ((hash(i + 500) + t * (1.5 + hash(i + 90))) % 1) * 2000 - 60; line([[x, y], [x - 12, y + 50]], 'rgba(170,205,235,.5)', 3.5); } c.restore(); }
// ---------- Texte ----------
const zeig = (q, x, y, size, col, k) => at(x, y + (1 - eo(k)) * 26, lerp(1.12, 1, eo(k)), 0, () => { c.globalAlpha = cl(k * 2.5); c.font = `400 ${size}px Anton`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.shadowColor = 'rgba(12,4,30,.75)'; c.shadowBlur = 26; c.shadowOffsetY = 8; c.lineWidth = size * .09; c.strokeStyle = P.ink; c.strokeText(q, 0, 0); c.shadowColor = 'transparent'; const g = c.createLinearGradient(0, -size * .5, 0, size * .5), gold = col !== P.wht; g.addColorStop(0, gold ? '#ffe08a' : '#ffffff'); g.addColorStop(1, gold ? '#ffb52e' : '#ffe9d6'); c.fillStyle = g; c.fillText(q, 0, 0); });
function words(z, b, voll) {
  if (voll) {                                    // eigene Textdatei des Inhabers: ganze Zeile, Wort für Wort
    const ruf = (voll.match(/\(([^)]*)\)\s*$/) || [])[1]; voll = voll.replace(/\s*\([^)]*\)\s*$/, '');
    const w = voll.toUpperCase().split(/\s+/).filter(Boolean); let size = 128, rows; const br = q => { c.font = `400 ${size}px Anton`; return c.measureText(q).width; };
    for (;; size -= 6) { rows = [[]]; for (const q of w) { const r = rows[rows.length - 1]; if (r.length && br([...r, q].join(' ')) > 940) rows.push([q]); else r.push(q); } if (rows.length <= 3 || size < 70) break; }
    // Wortdauer nach Wortlänge geschätzt; das gerade gerappte Wort ist gold
    const ge = w.map(q => 1.6 + q.replace(/[^A-Z]/g, '').length), sum = ge.reduce((p, q) => p + q, 0); let acc = 0; const ab = ge.map(q => { const r = .08 + acc / sum * (ruf ? 3.1 : 3.55); acc += q; return r; });
    let n = 0; rows.forEach((r, j) => { c.font = `400 ${size}px Anton`; let x = (W - br(r.join(' '))) / 2; for (const q of r) { const ww = br(q), k = seg(b, ab[n], ab[n] + .18); if (k > 0) zeig(q, x + ww / 2, 390 + (j - (rows.length - 1) / 2) * size * 1.18, size, b < (ab[n + 1] ?? 9) ? P.yel : P.wht, k); x += ww + br(' '); n++; } });
    if (ruf) { const k = seg(b, 3.15, 3.35); if (k > 0) { c.save(); c.translate(W / 2, 390 + (rows.length / 2) * size * 1.18 + 44); c.rotate(-.04); zeig('(' + ruf.toUpperCase() + ')', 0, 0, 66, P.yel, k); c.restore(); } }
  } else for (const L of z.text) { if (b < L.b || b >= (L.bis ?? 9)) continue;
    let size = 172; const big = () => { c.font = `400 ${size}px Anton`; return L.w.map(q => c.measureText(q[0]).width); }; let ws = big(); const sum = () => ws.reduce((a, q) => a + q, 0) + 42 * (ws.length - 1); while (sum() > 930) { size -= 5; ws = big(); }
    let x = (W - sum()) / 2; L.w.forEach(([q, col, wb], i) => { const k = seg(b, wb, wb + .28); if (k > 0) zeig(q, x + ws[i] / 2, 385, size, col, k); x += ws[i] + 42; }); }
}
