// Baukasten 2D-Look „Kopfkino“ (Kanal psychotricks, 23.12.2026). Verwandt mit dem 2D-Flach-Look der Motivations-Shorts (flach.js):
// dunkler Raum, Punkt-Raster, Lichtkegel, flache leuchtende Figuren. Seit 25.12.2026 volle Köpfe mit Augen, Gedanken nur als Gedankenblase (denkblase); Glasköpfe hat der Inhaber abgelehnt.
// Koordinaten: 1080 × 1920, Boden bei BODEN, Untertitel bei y = 1500. Alles wird pro Bild neu gezeichnet und hängt nur von t ab.
export const FARBE = { nacht: '#0b0915', raster: '#2b2844', weiss: '#f5f2ec', grau: '#8d88a8', dunkel: '#1b1830', koralle: '#ff7f6e', gelb: '#ffd24a', rot: '#ff4a5a', minz: '#63e2ba', pink: '#ff7ab8', blau: '#7fb4ff' };
const F = FARBE; export const BODEN = 1300;
export const k01 = x => Math.max(0, Math.min(1, x)), lerp = (a, b, k) => a + (b - a) * k, sanft = x => { x = k01(x); return x * x * (3 - 2 * x); }, raus = x => 1 - (1 - k01(x)) ** 3;
export const plopp = x => { x = k01(x); return x <= 0 ? 0 : 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2; }; // Aufploppen mit Überschwinger
export const auf = (t, ab, d = .3) => plopp((t - ab) / d), zu = (t, ab, d = .25) => 1 - sanft((t - ab) / d), zufall = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5; return x - Math.floor(x); };
const TAU = Math.PI * 2;

// ---------- Grundformen ----------
export function in_(g, x, y, s, dreh, f) { g.save(); g.translate(x, y); if (dreh) g.rotate(dreh); if (Array.isArray(s)) g.scale(s[0], s[1]); else g.scale(s, s); f(g); g.restore(); }
export function kreis(g, x, y, r, c) { g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fill(); }
export function ring(g, x, y, r, w, c) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.stroke(); }
export function kasten(g, x, y, w, h, r, c, rand, rw = 7) { g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, r); if (c) { g.fillStyle = c; g.fill(); } if (rand) { g.strokeStyle = rand; g.lineWidth = rw; g.stroke(); } }
export function linie(g, p, w, c, geschl) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); if (geschl) g.closePath(); g.stroke(); }
export function flaeche(g, p, c) { g.fillStyle = c; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); }
export function text(g, s, x, y, h, c = F.weiss, al = 'center') { g.font = `900 ${h}px Mont`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y + h * .04); }
export const breite = (g, s, h) => { g.font = `900 ${h}px Mont`; return g.measureText(s).width; };

// ---------- Raum ----------
let rasterBild;
export function raum(g, { licht = [540], hell = 1, farbe = '#cfc6ff', boden = true, ton = F.nacht } = {}) {
  g.fillStyle = ton; g.fillRect(-900, -900, 2900, 3700);
  if (!rasterBild) { rasterBild = new OffscreenCanvas(1080, 1920); const r = rasterBild.getContext('2d'); r.fillStyle = F.raster; for (let x = 24; x < 1080; x += 48) for (let y = 24; y < 1920; y += 48) { r.beginPath(); r.arc(x, y, 2.6, 0, TAU); r.fill(); } }
  g.drawImage(rasterBild, 0, 0);
  for (const x of licht) { const v = g.createLinearGradient(0, 0, 0, BODEN); v.addColorStop(0, farbe + '00'); v.addColorStop(.25, farbe + '2c'); v.addColorStop(1, farbe + '14'); g.globalAlpha = hell; flaeche(g, [[x - 70, 0], [x + 70, 0], [x + 330, BODEN], [x - 330, BODEN]], v);
    const b = g.createRadialGradient(x, 0, 0, x, 0, 330); b.addColorStop(0, farbe + '3a'); b.addColorStop(1, farbe + '00'); g.save(); g.translate(0, BODEN); g.scale(1, .16); g.fillStyle = b; g.fillRect(x - 330, -330, 660, 660); g.restore(); g.globalAlpha = 1; }
  if (boden) { g.setLineDash([22, 16]); g.strokeStyle = '#5b5680'; g.lineWidth = 4; g.beginPath(); g.moveTo(-10, BODEN); g.lineTo(1090, BODEN); g.stroke(); g.setLineDash([]); }
}
// Kamera: Punkt (x, y) rückt in die Bildmitte, z = Vergrößerung
export function kamera(g, x, y, z, f) { g.save(); g.translate(540, 860); g.scale(z, z); g.translate(-x, -y); f(g); g.restore(); }

// ---------- Voller Kopf mit Augen ---------- Standard seit 25.12.2026 (Inhaber: keine Glasköpfe mehr). Über figur(…, { gesicht: {…} }).
// dx, dy = Blick −1 bis 1 · lid 0–1 = Augen zu · weit = Augengröße · mund: 'ruhig' | 'froh' | 'o' | 'weh' | 'keiner' · braue −1 (böse) bis 1 (ängstlich) · haar: 'dutt' | 'kurz' | 'locken' | 'lang' · haarc
export function vollkopf(g, x, y, r, c, { dx = 0, dy = 0, lid = 0, weit = 1, mund = 'ruhig', braue, iris = F.nacht, haar, haarc = '#3a2f5c' } = {}) {
  in_(g, x, y, r, 0, () => { const D = '#17122b', ax = dx * .2, ay = dy * .14 - .02;
    if (haar === 'dutt') kreis(g, 0, -1.12, .36, haarc); if (haar === 'lang') { g.fillStyle = haarc; g.beginPath(); g.roundRect(-1.12, -1.08, 2.24, 2.25, [1.1, 1.1, .35, .35]); g.fill(); } if (haar === 'locken') for (let i = 0; i < 9; i++) kreis(g, Math.cos(Math.PI + i * Math.PI / 8) * .92, Math.sin(Math.PI + i * Math.PI / 8) * .92 - .08, .36, haarc);
    kreis(g, 0, 0, 1, c);
    if (haar) { g.save(); g.beginPath(); g.arc(0, 0, 1.02, 0, TAU); g.clip(); g.fillStyle = haarc; g.beginPath(); g.ellipse(-.12, -1.02, 1.25, .6, -.12, 0, TAU); g.fill(); g.restore(); }
    for (const q of [-1, 1]) { const ex = q * .36 + ax, ey = ay + .06, e = .27 * weit; g.save(); g.beginPath(); g.ellipse(ex, ey, e, Math.max(.02, e * 1.16 * (1 - lid)), 0, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = D; g.lineWidth = .07; g.stroke(); g.clip();
      const px = ex + dx * e * .42, py = ey + dy * e * .42; kreis(g, px, py, e * .56, iris); if (iris !== F.nacht) kreis(g, px, py, e * .3, D); kreis(g, px - e * .18, py - e * .22, e * .15, '#fff'); g.restore();
      if (braue !== undefined) linie(g, [[ex - q * .2, ey - e * 1.2 - .16 - braue * .1], [ex + q * .22, ey - e * 1.2 - .16 + braue * .1]], .09, D); }
    const mx = ax * 1.2, my = .58 + ay * .6; g.strokeStyle = D; g.lineWidth = .08; g.lineCap = 'round'; g.beginPath();
    if (mund === 'keiner') { /* Szene malt den Mund selbst */ } else if (mund === 'o') { g.fillStyle = D; g.ellipse(mx, my, .12, .16, 0, 0, TAU); g.fill(); } else { if (mund === 'froh') g.arc(mx, my - .14, .26, .35, Math.PI - .35); else if (mund === 'weh') g.arc(mx, my + .2, .22, Math.PI + .45, -.45); else { g.moveTo(mx - .13, my); g.lineTo(mx + .13, my); } g.stroke(); } });
}
// ---------- Gedankenblase ---------- nur, wo ein Gedanke wirklich gezeigt werden muss. von = Punkt am Kopf; inhalt(g) zeichnet um (0, 0) in Pixeln und wird an der Wolke abgeschnitten
export function denkblase(g, x, y, w, h, k, von, inhalt, { rand = F.weiss, innen = '#221d42', dicke = 12 } = {}) {
  if (k <= .01) return; const pts = Array.from({ length: 12 }, (_, i) => [Math.cos(i / 12 * TAU) * w * .37, Math.sin(i / 12 * TAU) * h * .35, Math.min(w, h) * (.15 + .035 * (i % 2))]);
  const wolke = d => { const p = new Path2D(); p.ellipse(0, 0, w * .4 + d, h * .38 + d, 0, 0, TAU); for (const [a, b, r] of pts) { p.moveTo(a + r + d, b); p.arc(a, b, r + d, 0, TAU); } return p; };
  if (von) { const ty = y + Math.sign(von[1] - y) * h * .5, tx = x + (von[0] - x) * .55; for (const [q, r] of [[.85, 13], [.5, 20], [.12, 28]]) { const a = lerp(tx, von[0], q), b = lerp(ty, von[1], q), m = Math.min(1, k * 1.3); kreis(g, a, b, r * m, rand); kreis(g, a, b, (r - 6) * m, innen); } }
  in_(g, x, y, k, 0, () => { g.fillStyle = rand; g.fill(wolke(dicke)); g.fillStyle = innen; const p = wolke(0); g.fill(p); g.save(); g.clip(p); inhalt?.(g); g.restore(); });
}
// ---------- Kopf aus Glas ---------- ABGELEHNT vom Inhaber am 25.12.2026, nur noch für pe001/pe002
// inhalt(g) zeichnet in Einheiten: Kopfmitte (0, 0), Rand bei 1. licht 0–1 = wie wach der Kopf ist.
export function kopf(g, x, y, r, { c = F.weiss, inhalt, licht = .5, lichtfarbe = F.gelb, rand, gesicht } = {}) {
  if (gesicht) return vollkopf(g, x, y, r, c, gesicht);
  g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); const v = g.createRadialGradient(x, y - r * .2, r * .1, x, y, r); v.addColorStop(0, '#2d2752'); v.addColorStop(1, '#15112a'); g.fillStyle = v; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  if (licht > 0) { const l = g.createRadialGradient(x, y, 0, x, y, r); l.addColorStop(0, lichtfarbe + '66'); l.addColorStop(1, lichtfarbe + '00'); g.globalAlpha = licht; g.fillStyle = l; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.globalAlpha = 1; }
  if (inhalt) { g.save(); g.translate(x, y); g.scale(r, r); inhalt(g); g.restore(); }
  g.restore(); ring(g, x, y, r, rand ?? Math.max(8, r * .1), c);
  g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = r * .055; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, r * .8, -2.65, -2.05); g.stroke();
}
// ---------- Figur ---------- Rückgabe: Kopfmitte, Hände (Weltkoordinaten ohne Neigung). arme: [links, rechts] in Grad, 0 = hängt, 90 = waagerecht, 180 = hoch
export function figur(g, x, { y = BODEN, s = 1, c = F.weiss, arme = [12, 12], neig = 0, hoch = 0, geh, knie = 0, t = 0, kopfr = 92, atmen = 1, beine = true, ...k } = {}) {
  const A = Math.sin(t * 2.6 + x) * 4 * atmen, P = geh === undefined ? 0 : geh * TAU, H = { kopf: [x, y - (355 + kopfr - 92 + A) * s - hoch], r: kopfr * s }; H.hand = arme.map((a, i) => { const q = (i ? 1 : -1), w = a * Math.PI / 180; return [x + q * (66 + Math.sin(w) * 128) * s, y - hoch - (218 - Math.cos(w) * 128) * s]; });
  if (hoch < 200) { g.setLineDash([12, 9]); g.strokeStyle = '#6f6a94'; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y + 4, 105 * s, 17 * s, 0, 0, TAU); g.stroke(); g.setLineDash([]); }
  g.save(); g.translate(x, y - hoch - Math.abs(Math.sin(P)) * 9 * s); g.scale(s, s); g.rotate(neig);
  if (beine) for (const q of [-1, 1]) { const sw = Math.sin(P + (q > 0 ? Math.PI : 0)) * 26, z = knie * Math.sin(t * 46 + q) * 13; linie(g, [[q * 30, -78], [q * 30 + sw * .5 + z, -40], [q * 32 + sw, -12 - Math.max(0, Math.cos(P + (q > 0 ? Math.PI : 0))) * (geh === undefined ? 0 : 14)]], 34, c); }
  const arm = q => { const w = arme[q ? 1 : 0] * Math.PI / 180, z = q ? 1 : -1; linie(g, [[z * 62, -218], [z * (62 + Math.sin(w) * 62), -218 + Math.cos(w) * 66 + 6], [z * (66 + Math.sin(w) * 128), -218 + Math.cos(w) * 128]], 37, c); };
  g.fillStyle = c; g.beginPath(); g.roundRect(-80, -252 - A, 160, 192 + A, [70, 70, 30, 30]); g.fill(); arm(0); arm(1);
  kopf(g, 0, -355 - (kopfr - 92) - A, kopfr, { c, ...k }); g.restore(); return H;
}
// ---------- Sprechblase ---------- zeilen: Text oder [Text, Farbe]; zeiger = Punkt, auf den die Spitze zeigt; k = Aufplopp-Faktor
export function blase(g, x, y, zeilen, { h = 50, k = 1, zeiger, c = F.weiss, tc = F.nacht, dreh = 0, luft = 34 } = {}) {
  if (k <= 0.01) return; const Z = zeilen.map(z => Array.isArray(z) ? z : [z, tc]), w = Math.max(...Z.map(z => breite(g, z[0], h))) + luft * 2, H = Z.length * h * 1.22 + luft * 1.4;
  in_(g, x, y, k, dreh, () => { if (zeiger) { const dx = zeiger[0] - x, dy = zeiger[1] - y, u = Math.sign(dy) || 1, bx = Math.max(-w / 2 + 60, Math.min(w / 2 - 60, dx * .55)); flaeche(g, [[bx - 30, u * (H / 2 - 6)], [bx + 30, u * (H / 2 - 6)], [bx + Math.sign(dx - bx) * Math.min(46, Math.abs(dx - bx)), u * (H / 2 + 48)]], c); }
    kasten(g, 0, 0, w, H, 34, c); Z.forEach(([s, f], i) => text(g, s, 0, (i - (Z.length - 1) / 2) * h * 1.22, h, f)); }); return { w, h: H };
}
export function schild(g, s, x, y, h, { c = F.rot, tc = '#fff', k = 1, dreh = 0 } = {}) { if (k <= .01) return; in_(g, x, y, k, dreh, () => { kasten(g, 0, 0, breite(g, s, h) + h * .9, h * 1.55, h * .3, c); text(g, s, 0, 0, h, tc); }); }
export function zaehler(g, name, wert, x, y, k = 1, c = F.weiss) { if (k <= .01) return; in_(g, x, y, k, 0, () => { g.letterSpacing = '6px'; text(g, name, 0, -88, 32, '#b9b4d6'); g.letterSpacing = '0px'; text(g, String(wert), 0, 0, 132, c); }); }
export function wucht(g, t, ab, f, st = 16) { const q = t - ab, a = q >= 0 && q < .45 ? st * (1 - q / .45) : 0; g.save(); g.translate(Math.sin(q * 71) * a, Math.cos(q * 57) * a); f(); g.restore(); } // Bildruckeln
export function funken(g, t, ab, x, y, { n = 16, r = 260, c = F.gelb, d = .6, gr = 12 } = {}) { const q = (t - ab) / d; if (q <= 0 || q >= 1) return; for (let i = 0; i < n; i++) { const a = i / n * TAU + zufall(i), e = raus(q) * r * (.6 + .5 * zufall(i + 9)); kreis(g, x + Math.cos(a) * e, y + Math.sin(a) * e, gr * (1 - q), Array.isArray(c) ? c[i % c.length] : c); } }
export function konfetti(g, t, ab, { n = 50, x0 = 0, x1 = 1080, y0 = 250, c = [F.gelb, F.koralle, F.minz, F.blau, F.weiss] } = {}) { const q = t - ab; if (q < 0) return; for (let i = 0; i < n; i++) { const e = q - zufall(i) * .5; if (e < 0) continue; const y = y0 + e * (380 + 300 * zufall(i + 50)) - 120 * Math.sin(Math.min(1, e * 2) * Math.PI); if (y > BODEN - 8) continue; in_(g, lerp(x0, x1, zufall(i + 99)) + Math.sin(e * 5 + i) * 22, y, 1, e * 6 + i, () => kasten(g, 0, 0, 22, 13, 3, c[i % c.length])); } }

// ---------- Dinge (Einheit: passt in den Kreis mit Radius 1) ----------
export function elefant(g, t, { ruessel = 0, c = F.pink, blinzel = 1 } = {}) { const d = '#d9478c', w = Math.sin(t * 5) * .06;
  linie(g, [[-.62, .1], [-.78, .28 + w]], .05, d); for (const x of [-.42, -.12, .2]) { g.fillStyle = x === -.12 ? d : c; g.beginPath(); g.roundRect(x - .1, .3, .22, .48, .07); g.fill(); }
  g.fillStyle = c; g.beginPath(); g.ellipse(-.15, .1, .52, .4, 0, 0, TAU); g.fill(); kreis(g, .4, -.12, .34, c);
  const p = lerp(0, 1, ruessel); g.strokeStyle = c; g.lineWidth = .17; g.lineCap = 'round'; g.beginPath(); g.moveTo(.62, -.02); g.bezierCurveTo(.86, .1, .78, lerp(.5, .15, p), lerp(.72, .92, p) + w, lerp(.6, -.45, p)); g.stroke();
  in_(g, .2, -.14, [1 + w * 1.6, 1], 0, () => { g.fillStyle = d; g.beginPath(); g.ellipse(0, 0, .25, .34, .15, 0, TAU); g.fill(); g.fillStyle = '#ff9ccb'; g.beginPath(); g.ellipse(.01, .01, .16, .23, .15, 0, TAU); g.fill(); });
  kreis(g, .53, -.2, .055, '#1a1026'); kreis(g, .545, -.22, .02, '#fff'); linie(g, [[.56, .08], [.68, .17]], .05, '#fff'); }
export function torte(g, t) { for (const [y, w, c] of [[.42, 1.1, F.koralle], [.08, .8, F.weiss], [-.22, .5, F.koralle]]) { kasten(g, 0, y, w, .32, .06, c); for (let i = 0; i < 5; i++) kreis(g, -w / 2 + w * (i + .5) / 5, y - .13, w * .11, c === F.weiss ? '#ffb3a8' : '#fff'); } kasten(g, 0, -.5, .06, .24, .02, F.minz); const f = 1 + Math.sin(t * 19) * .15; g.fillStyle = F.gelb; g.beginPath(); g.ellipse(0, -.7, .06, .11 * f, 0, 0, TAU); g.fill(); kasten(g, 0, .61, 1.35, .06, .03, F.grau); }
export function pizza(g) { flaeche(g, [[-.5, -.4], [.5, -.4], [0, .62]], F.gelb); linie(g, [[-.5, -.42], [.5, -.42]], .18, '#d98a4a'); for (const [x, y] of [[-.18, -.14], [.17, -.1], [0, .2]]) kreis(g, x, y, .1, F.rot); }
export function katze(g, t) { g.fillStyle = F.grau; flaeche(g, [[-.48, -.1], [-.42, -.66], [-.08, -.36]], F.grau); flaeche(g, [[.48, -.1], [.42, -.66], [.08, -.36]], F.grau); g.fillStyle = F.grau; g.beginPath(); g.ellipse(0, .06, .52, .46, 0, 0, TAU); g.fill(); const z = Math.sin(t * 2.1) > .95 ? .02 : .1; for (const x of [-.2, .2]) { g.fillStyle = F.minz; g.beginPath(); g.ellipse(x, 0, .09, z, 0, 0, TAU); g.fill(); } flaeche(g, [[-.06, .16], [.06, .16], [0, .24]], F.pink); for (const q of [-1, 1]) linie(g, [[q * .2, .24], [q * .62, .18]], .025, '#fff'); }
export function kaffee(g, t) { kasten(g, -.06, .18, .66, .62, .1, F.weiss); ring(g, .34, .16, .17, .09, F.weiss); for (const q of [-.2, .06]) { g.strokeStyle = '#cfc9e6'; g.lineWidth = .06; g.beginPath(); for (let i = 0; i <= 8; i++) g.lineTo(q + Math.sin(i * .9 + t * 5) * .05, -.22 - i * .055); g.stroke(); } }
export function herz(g, c = F.koralle) { g.fillStyle = c; g.beginPath(); g.moveTo(0, .62); g.bezierCurveTo(-1.1, -.1, -.6, -.82, 0, -.32); g.bezierCurveTo(.6, -.82, 1.1, -.1, 0, .62); g.fill(); }
export function stern(g, c = F.gelb) { flaeche(g, Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? .3 : .68; return [Math.cos(a) * r, Math.sin(a) * r]; }), c); }
export function krone(g, c = F.gelb) { flaeche(g, [[-.6, .35], [-.7, -.35], [-.3, 0], [0, -.5], [.3, 0], [.7, -.35], [.6, .35]], c); for (const [x, y] of [[-.7, -.4], [0, -.56], [.7, -.4]]) kreis(g, x, y, .1, F.rot); }
export function mini(g, c = F.weiss, arme = [150, 150], t = 0) { linie(g, [[-.12, .5], [-.13, .78]], .15, c); linie(g, [[.12, .5], [.13, .78]], .15, c); g.fillStyle = c; g.beginPath(); g.roundRect(-.3, -.12, .6, .7, [.26, .26, .1, .1]); g.fill(); kreis(g, 0, -.42, .26, c); for (const q of [0, 1]) { const z = q ? 1 : -1, w = (arme[q] + Math.sin(t * 9) * 6) * Math.PI / 180; linie(g, [[z * .24, .06], [z * (.24 + Math.sin(w) * .42), .06 + Math.cos(w) * .42]], .14, c); } }
export function schere(g, k = 0) { for (const q of [-1, 1]) in_(g, 0, 0, 1, q * (.05 + .42 * k), () => { flaeche(g, [[-.07, .1], [.07, .1], [q * -.02, -1.15]], q > 0 ? '#e9e6f5' : '#c3bedb'); ring(g, q * -.2, .5, .22, .11, F.rot); linie(g, [[0, .08], [q * -.1, .3]], .11, F.rot); }); kreis(g, 0, .02, .07, F.nacht); }
export function regie(g, x, y, s, an) { in_(g, x, y, s, -.5, () => { kasten(g, 0, 0, 62, 150, 20, '#3a3558', F.weiss, 6); kreis(g, 0, -42, 15, an ? F.rot : '#8b3040'); for (let i = 0; i < 6; i++) kreis(g, i % 2 ? 13 : -13, 0 + Math.floor(i / 2) * 24, 7, F.weiss); }); }

// ---------- Kopfkino: Kletter-Film ---------- Bildfeld ±b × ±h in Einheiten; sturm, rutsch 0–1
export function kletterfilm(g, t, { b = 1, h = 1, sturm = 0, rutsch = 0, hell = 1 } = {}) {
  const v = g.createLinearGradient(0, -h, 0, h); const st = sturm; v.addColorStop(0, st > .5 ? '#1c2148' : '#3a2a86'); v.addColorStop(.6, st > .5 ? '#39406e' : '#8f63cf'); v.addColorStop(1, st > .5 ? '#232848' : '#ffcf94'); g.fillStyle = v; g.fillRect(-b, -h, 2 * b, 2 * h);
  if (st < .5) kreis(g, -.45, -.1, .2, '#fff1c2'); const z = st > .5 ? '#1a1f3f' : '#4c2f86';
  flaeche(g, [[-b, h], [-b, .25], [-.75, -.05], [-.5, .3], [-.2, .02], [.1, .45], [.4, .1], [b, .5], [b, h]], z);
  const fels = st > .5 ? '#6470b4' : '#22154a'; flaeche(g, [[b, -h], [.42, -h], [.3, -.62], [-.02, -.52], [.0, -.4], [.32, -.3], [.4, .1], [.28, .5], [.42, h], [b, h]], fels); linie(g, [[.3, -.62], [-.02, -.52], [0, -.4], [.32, -.3], [.4, .1], [.28, .5], [.42, h]], .035, st > .5 ? '#aab4f0' : '#b98be0');
  const sw = Math.sin(t * 3) * (.05 + rutsch * .13), hx = .04, hy = -.5; // hängt an der Kante
  g.save(); g.translate(hx, hy); g.rotate(sw); const c = F.koralle, y0 = .06 + rutsch * .05; linie(g, [[0, 0], [-.05, .2 + y0]], .055, c); if (rutsch < .5) linie(g, [[.12, -.03], [.02, .2 + y0]], .055, c); else linie(g, [[.0, .22 + y0], [.2 + Math.sin(t * 17) * .05, .14 + Math.cos(t * 17) * .07]], .055, c);
  kreis(g, .07, .12 + y0, .085, c); g.fillStyle = c; g.beginPath(); g.roundRect(-.1, .2 + y0, .16, .24, .07); g.fill(); for (const q of [-1, 1]) linie(g, [[-.02 + q * .04, .42 + y0], [-.02 + q * .09 + Math.sin(t * 8 + q) * .05, .62 + y0]], .06, c); g.restore();
  if (rutsch > .1) for (let i = 0; i < 9; i++) { const q = (t * 1.6 + zufall(i)) % 1; kreis(g, -.02 + zufall(i + 4) * .25, -.5 + q * 1.4, .018 + .015 * zufall(i), '#a99fd0'); }
  if (st > 0) { g.globalAlpha = st; for (let i = 0; i < 6; i++) { const x = -b + ((zufall(i) * 2 * b + t * .12) % (2 * b)); for (const [dx, r] of [[-.16, .13], [0, .2], [.17, .14]]) kreis(g, x + dx, -h + .1 + zufall(i + 3) * .1, r, '#4a5288'); }
    for (let i = 0; i < 60; i++) { const y = ((zufall(i) + t * 1.9) % 1) * 2 * h - h, x = zufall(i + 80) * 2 * b - b; linie(g, [[x, y], [x - .035, y + .12]], .009, '#a8c4ff'); }
    const bl = (t * 1.35) % 1; if (bl < .16) { g.globalAlpha = .3 * st; g.fillStyle = '#fff'; g.fillRect(-b, -h, 2 * b, 2 * h); g.globalAlpha = 1; linie(g, [[-.5, -h], [-.38, -.55], [-.52, -.5], [-.34, 0]], .03, '#fff7c9'); } g.globalAlpha = 1; }
  if (hell < 1) { g.fillStyle = `rgba(8,6,18,${1 - hell})`; g.fillRect(-b, -h, 2 * b, 2 * h); }
}
