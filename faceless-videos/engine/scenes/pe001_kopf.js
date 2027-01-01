// pe001 „Your crush went climbing“ im 2D-Look „Kopfkino“. Du = weiß, Crush = koralle. Zeilennummern = lines in video.json.
import { FARBE as F, BODEN, k01, lerp, sanft, raus, plopp, auf, zu, zufall, in_, kreis, ring, kasten, linie, flaeche, text, breite, raum, kamera, kopf, figur, blase, schild, zaehler, wucht, funken, konfetti, torte, herz, stern, mini, regie, kletterfilm } from './kopf.js';
export const wichtig = ['head', 'slammed', 'climbing', 'love', 'inside', 'movie', 'cliff', 'storm', 'go', 'your', 'last', 'word', 'scariest', 'again', 'clever', 'never', 'answer', 'cake', 'comments'];
export const sprecher = { A: '#ffb0a5', D: '#bfe0ff' };
const CX = 300, DX = 780, film = (o) => (g, t) => kletterfilm(g, t, o);
const leer = g => { ring(g, 0, 0, .34, .06, '#4a4470'); };
const aus = (g, q) => { if (q < .22) { const k = q / .22; g.fillStyle = '#fff'; g.fillRect(-1, -.02 - .5 * (1 - k) ** 2, 2, .04 + (1 - k) ** 2); } else if (q < .45) kreis(g, 0, 0, .12 * (1 - (q - .22) / .23), '#fff'); }; // Bildröhre geht aus
const crush = (g, t, o = {}) => figur(g, CX, { t, c: F.koralle, ...o }), du = (g, t, o = {}) => figur(g, DX, { t, ...o });
// Kinosaal: Leinwand mit Vorhang, Zuschauerköpfe
function kino(g, t, bild, { hell = 1, y = 640 } = {}) {
  g.fillStyle = '#0a0716'; g.fillRect(0, 0, 1080, 1920); const v = g.createRadialGradient(540, y, 100, 540, y, 900); v.addColorStop(0, `rgba(255,210,74,${.2 * hell})`); v.addColorStop(1, 'rgba(255,210,74,0)'); g.fillStyle = v; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.beginPath(); g.roundRect(90, y - 330, 900, 660, 24); g.clip(); g.translate(540, y); g.scale(450, 450); bild(g); g.restore(); kasten(g, 540, y, 900, 660, 24, null, F.weiss, 10);
  for (const q of [-1, 1]) for (let i = 0; i < 3; i++) { g.fillStyle = i % 2 ? '#a83248' : '#c9405a'; g.beginPath(); g.roundRect(540 + q * (478 + i * 30) - 17, y - 390, 34, 790 + Math.sin(t * 1.5 + i) * 10, 14); g.fill(); } kasten(g, 540, y - 385, 1080, 60, 10, '#c9405a');
}
const sitze = (g, n = 5) => { for (let i = 0; i < n; i++) kasten(g, 108 + i * 216, 1350, 190, 190, 40, '#4b1c34', '#7c2f4c', 6); };

export const shots = [
  // Riesiger Kopf mit offener Tür, du kletterst hinein. Dann knallt die Tür zu.
  [0, (g, t, c) => { const zuk = c.w(1, 'slammed') + .05, a = 1 - k01((t - zuk) / .12), T0 = c.z(1), y = 760, r = 400;
    raum(g, { licht: [540], farbe: '#ffd9a0' }); wucht(g, t, zuk + .1, () => {
      g.fillStyle = F.koralle; g.beginPath(); g.roundRect(330, 1130, 420, 260, [190, 190, 0, 0]); g.fill();
      kopf(g, 540, y, r, { c: F.koralle, licht: .5 + .4 * a, rand: 30, inhalt: g => { if (a > .05) kletterfilm(g, t, { hell: .55 + .45 * a }); else { g.fillStyle = '#120e24'; g.fillRect(-1, -1, 2, 2); } } });
      // Türrahmen + Türblatt
      const L = 390, B = 300, O = 520, U = 1010; g.save(); if (a <= .02) kasten(g, 540, 765, B, 490, 16, '#e9614f'); g.restore(); kasten(g, 540, 765, B + 14, 504, 20, null, F.weiss, 16);
      const w = lerp(B, -190, sanft(a)); flaeche(g, [[L, O], [L + w, O - 46 * a], [L + w, U + 46 * a], [L, U]], '#e9614f'); linie(g, [[L, O], [L + w, O - 46 * a], [L + w, U + 46 * a], [L, U]], 9, F.weiss, true); kreis(g, L + w * .84, 770, 14, F.gelb);
      // Leiter und du
      const st = 1 - k01((t - zuk) / .5), fl = t > zuk ? (t - zuk) : 0; for (const x of [500, 640]) linie(g, [[x, 1010], [x - 10, BODEN + 40]], 12, F.grau); for (let i = 0; i < 6; i++) linie(g, [[498 - i, 1050 + i * 52], [638 - i, 1050 + i * 52]], 10, F.grau);
      const kl = lerp(0, 1, sanft(t / Math.max(.6, T0))), X = 565 + fl * 260, Y = lerp(1190, 1085, kl) - Math.sin(Math.min(1, fl * 1.6) * Math.PI) * 170 + fl * fl * 420;
      figur(g, X, { t, y: Y, hoch: 1, s: .62, arme: fl ? [150, 150] : [165 + Math.sin(t * 9) * 15, 165 - Math.sin(t * 9) * 15], neig: fl * 2.4, licht: .7, lichtfarbe: F.gelb });
      schild(g, 'BAM!', 760, 480, 100, { k: auf(t, zuk + .06, .2) , dreh: .16 }); funken(g, t, zuk + .06, 540, 765, { r: 480, c: [F.weiss, F.gelb], gr: 16 }); }); }],
  // „I went climbing this weekend!“
  [2, (g, t, c) => { const s = c.z(3); raum(g, { licht: [CX, DX] }); const k = auf(t, s - .05), h = crush(g, t, { arme: t > s ? [25, 120 + Math.sin(t * 8) * 18] : [12, 30], hoch: t > s ? Math.abs(Math.sin((t - s) * 7)) * 22 : 0, kopfr: 112, licht: .4 + k * .5, inhalt: g => in_(g, 0, 0, Math.max(.01, k), 0, () => kletterfilm(g, t)) }); du(g, t, { inhalt: leer, licht: .15, kopfr: 112 });
    blase(g, 420, 610, ['I WENT', ['CLIMBING!', '#d9402f']], { h: 84, k, zeiger: [CX, h.kopf[1] - 110] }); }],
  // „Me too!“ wächst über alles
  [4, (g, t, c) => { const s = c.z(5), L = c.w(5, 'love'), k = auf(t, s - .05), w = 1 + .42 * raus((t - L) / .35), drang = sanft((t - s) / .4); raum(g, { licht: [CX, DX] }); wucht(g, t, L, () => {
    const h = crush(g, t, { kopfr: 112, arme: [10, lerp(60, 8, drang)], neig: -.13 * drang, licht: lerp(.9, .15, drang), inhalt: g => kletterfilm(g, t, { hell: lerp(1, .25, drang) }) });
    if (drang < 1) blase(g, 420 - drang * 620, 610 + drang * 160, ['I WENT', ['CLIMBING!', '#d9402f']], { h: 84, dreh: -drang * .9, zeiger: [CX - drang * 620, 760] });
    const e = du(g, t, { kopfr: 112, arme: t > s ? [150, 150 + Math.sin(t * 14) * 14] : [12, 40], hoch: t > s ? Math.abs(Math.sin((t - s) * 8)) * 34 : 0, licht: .8, inhalt: g => mini(g, F.weiss, [150, 150], t) });
    blase(g, 540, t > L - .1 ? 485 : 560, t > L - .1 ? ['ME TOO!', ['I LOVE', '#2b6fd6'], ['CLIMBING!', '#2b6fd6']] : ['ME TOO!'], { h: 92, k: k * w, zeiger: [DX - 60, 760], dreh: Math.sin(t * 20) * .008 }); }); }],
  // Herz zwischen beiden, das auf „right?“ bricht
  [6, (g, t, c) => { const s = c.z(6), b = c.w(6, 'right') + .15, q = k01((t - b) / .3), k = auf(t, s); raum(g, { licht: [CX, DX], farbe: '#ffc4d4' }); crush(g, t, { kopfr: 112, arme: [10, 10], neig: -.06 * q, licht: .1, inhalt: g => kletterfilm(g, t, { hell: .12 }) }); du(g, t, { kopfr: 112, arme: [70, 40], licht: .8, inhalt: g => in_(g, 0, .02, .8 + Math.sin(t * 9) * .07, 0, () => herz(g)) });
    for (const z of [-1, 1]) in_(g, 540 + z * q * 46, 620 + q * q * 90, 230 * k * (1 + .06 * Math.sin(t * 9)), z * q * .42, () => { g.beginPath(); g.rect(z < 0 ? -1.3 : 0, -1.3, 1.3, 2.6); g.clip(); herz(g, q ? '#a5475a' : F.koralle); if (q) linie(g, [[0, -.34], [z * .1 * -1, -.1], [z * .06, .12], [z * -.08, .3], [0, .6]], .07, F.nacht); });
    if (q) text(g, '?', 540, 610, 150 * plopp(q), F.weiss); }],
  // Kamera fährt in den Kopf des Crushs
  [7, (g, t, c, { s, d }) => { const k = sanft((s - d * .3) / (d * .7)), z = Math.exp(lerp(0, Math.log(7.2), k)); kamera(g, lerp(540, CX, sanft(k * 2.2)), lerp(860, 925, sanft(k * 2.2)), z, g => { raum(g, { licht: [CX, DX] }); crush(g, t, { kopfr: 112, atmen: 0, licht: .3 + k * .6, inhalt: g => kletterfilm(g, t, { hell: .15 + .85 * k }) }); du(g, t, { kopfr: 112, licht: .2, inhalt: leer, arme: [80, 12], neig: -.05 }); }); }],
  // Der ganze Film: Klippe, Sturm, fast losgelassen
  [8, (g, t, c) => { const st = sanft((t - c.w(9, 'storm') + .1) / .3), ru = sanft((t - c.w(9, 'almost')) / .4), z = 1 + .28 * sanft((t - c.z(9)) / 3.5); wucht(g, t, c.w(9, 'let'), () => kino(g, t, g => { g.scale(z, z); g.translate(lerp(0, -.02, z - 1), lerp(0, .5, (z - 1) / .28) * .55); kletterfilm(g, t, { sturm: st, rutsch: ru, h: 1.1 }); }), 20);
    if (t < c.z(9)) schild(g, 'IN YOUR CRUSH’S HEAD', 540, 1060, 44, { c: F.gelb, tc: F.nacht, k: auf(t, c.z(8) + .1) }); for (const [w, s] of [['cliff', 'THE CLIFF'], ['storm', 'THE STORM'], ['almost', 'ALMOST LET GO!']]) { const a = c.w(9, w), e = w === 'cliff' ? c.w(9, 'storm') - .1 : w === 'storm' ? c.w(9, 'the', 3) : 1e9; if (t > a - .05 && t < e) schild(g, s, 540, 1060, 58, { c: w === 'almost' ? F.rot : F.gelb, tc: w === 'almost' ? '#fff' : F.nacht, k: auf(t, a - .05, .2) }); }
    sitze(g); kopf(g, 540, 1215, 86, { c: F.koralle, licht: .8, inhalt: g => in_(g, 0, .05, .75 + .08 * Math.sin(t * 10), 0, () => herz(g)) }); }],
  // Klick: ausgeschaltet
  [10, (g, t, c) => { const a = c.w(10, 'switched') + .1, q = t - a; raum(g, { licht: [CX, DX], hell: q > 0 ? .55 : 1 }); wucht(g, t, a, () => { const h = crush(g, t, { kopfr: 150, arme: q > 0 ? [6, 6] : [20, 60], neig: q > 0 ? -.1 * k01(q * 4) : 0, licht: q > 0 ? 0 : .8, inhalt: g => q < 0 ? kletterfilm(g, t, { sturm: 1, rutsch: 1 }) : aus(g, q) });
    const e = du(g, t, { kopfr: 112, arme: [98, 14], licht: .4, inhalt: g => mini(g, F.weiss, [30, 30], t) }); regie(g, e.hand[0][0] - 20, e.hand[0][1], 1.15, q > -.05 && q < .3);
    if (q > -.05 && q < .35) for (let i = 0; i < 3; i++) { g.strokeStyle = F.rot; g.lineWidth = 9; g.beginPath(); g.arc(590, e.hand[0][1] - 20, 40 + i * 34 + q * 60, Math.PI * .82, Math.PI * 1.22); g.stroke(); } schild(g, 'OFF', CX, 580, 110, { k: auf(t, a, .2) }); }, 14); }],
  // Jetzt läuft dein Film
  [11, (g, t, c) => { const s = c.w(11, 'your'), k = auf(t, s - .05); kino(g, t, g => { const v = g.createLinearGradient(0, -.8, 0, .8); v.addColorStop(0, '#2b6fd6'); v.addColorStop(1, '#9fd0ff'); g.fillStyle = v; g.fillRect(-1, -.8, 2, 1.6); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + t * .5; flaeche(g, [[0, .1], [Math.cos(a) * 2, .1 + Math.sin(a) * 2], [Math.cos(a + .22) * 2, .1 + Math.sin(a + .22) * 2]], 'rgba(255,255,255,.16)'); } flaeche(g, [[-.6, .8], [0, .3], [.6, .8]], '#1d3f86'); in_(g, 0, -.02, .62 * (1 + Math.abs(Math.sin(t * 7)) * .05), 0, () => mini(g, F.weiss, [155, 155], t)); in_(g, 0, -.47, .16, 0, () => { g.rotate(.1 * Math.sin(t * 6)); stern(g); }); });
    schild(g, 'ME, ME, ME', 540, 1060, 74, { c: '#2b6fd6', k }); sitze(g); const m = Math.sin(t * 2) * 5; kopf(g, 540 + m, 1225, 86, { c: F.koralle, licht: 0, inhalt: g => { for (let i = 0; i < 3; i++) kreis(g, -.36 + i * .36, 0, .09, i <= (t * 3) % 4 ? F.grau : '#3a3558'); } }); text(g, 'z', 690, 1240 - (t * 60) % 60, 60, F.grau); text(g, 'z', 750, 1190 - (t * 60) % 60, 80, F.grau); }],
  // Eigene Geschichte in den Papierkorb
  [12, (g, t, c) => { const a = c.w(12, "don't") - .05, b = c.w(12, 'story'), q = k01((t - b) / .45); raum(g, { licht: [CX + 200, DX] }); const e = du(g, t, { kopfr: 112, arme: [t > a ? lerp(120, 85, q) : 30, 12], licht: .5, inhalt: g => mini(g, F.weiss, [20, 20], t) });
    linie(g, [[250, 1090], [280, BODEN - 6], [440, BODEN - 6], [470, 1090]], 14, F.grau); linie(g, [[230, 1090], [490, 1090]], 16, F.grau); for (const x of [320, 360, 400]) linie(g, [[x, 1130], [x, 1260]], 8, '#5b5680');
    const x = lerp(500, 360, q), y = lerp(640, 1180, q * q) - Math.sin(q * Math.PI) * 120; if (q < .98) blase(g, x, y, [['MY STORY', '#2b6fd6'], ['BLA BLA BLA', F.grau]], { h: 74, k: lerp(1, .22, q) * auf(t, c.z(12) - .05), dreh: -q * 2.2, zeiger: q ? undefined : [DX - 40, 790] });
    if (t > a && !q) { const k = auf(t, a, .2); linie(g, [[500 - 250 * k, 640 - 110 * k], [500 + 250 * k, 640 + 110 * k]], 24, F.rot); linie(g, [[500 - 250 * k, 640 + 110 * k], [500 + 250 * k, 640 - 110 * k]], 24, F.rot); } if (q >= .98) funken(g, t, b + .44, 360, 1080, { n: 9, r: 140, c: F.grau, d: .4 }); }],
  // Das letzte Wort greifen
  [13, (g, t, c) => { const a = c.w(13, 'last'), k = sanft((t - a) / .32), zug = sanft((t - c.w(13, 'word') - .12) / .3); raum(g, { licht: [CX, DX] }); const h = crush(g, t, { kopfr: 112, arme: [12, 60], licht: .4, inhalt: g => kletterfilm(g, t, { hell: .45 }) });
    blase(g, 380, 610, ['I WENT', zug > .05 ? ['', F.nacht] : ['CLIMBING', k > .9 ? '#b98a00' : '#d9402f']], { h: 84, zeiger: [CX, 760] }); const e = du(g, t, { kopfr: 112, arme: [lerp(20, 128, k), 12], neig: -.06 * k, licht: .7, inhalt: g => text(g, '!', 0, 0, .9, F.gelb) });
    const Z = [lerp(e.hand[0][0], 620, k * (1 - zug)), lerp(e.hand[0][1], 668, k * (1 - zug))]; if (k > 0) { linie(g, [e.hand[0], Z], 37, F.weiss); kreis(g, ...Z, 30, F.weiss); }
    if (zug > .05) schild(g, 'CLIMBING', lerp(400, 700, zug), lerp(668, 700, zug), lerp(84, 92, zug), { c: F.gelb, tc: F.nacht, dreh: Math.sin(t * 9) * .04 }); }],
  // Die Nachfrage
  [14, (g, t, c) => { const s = c.z(14), b = c.w(14, 'what'), k = auf(t, s - .05); raum(g, { licht: [CX, DX] }); const an = sanft((t - c.w(14, 'scariest')) / .5); crush(g, t, { kopfr: 112, arme: [12, lerp(12, 50, an)], licht: .1 + .6 * an, inhalt: g => kletterfilm(g, t, { hell: .1 + .6 * an }) }); du(g, t, { kopfr: 112, arme: [75, 20], neig: -.05, licht: .8, inhalt: g => text(g, '?', 0, 0, 1.3 + .1 * Math.sin(t * 8), F.gelb) });
    blase(g, 570, 580, t > b - .1 ? [['CLIMBING?', '#b98a00'], 'WHAT WAS THE', ['SCARIEST PART?', '#d9402f']] : [['CLIMBING?', '#b98a00']], { h: t > b - .1 ? 78 : 104, k, zeiger: [DX - 60, 790] }); }],
  // Der Film läuft wieder
  [15, (g, t, c) => { const a = c.w(15, 'movie') - .1, k = sanft((t - a) / .3), z = 1 + .5 * sanft((t - c.z(15)) / 1.6); kamera(g, lerp(540, CX + 90, z * 2 - 2), lerp(860, 900, z * 2 - 2), z, g => { raum(g, { licht: [CX, DX], farbe: '#ffe2a0' }); if (k > 0) for (let i = 0; i < 14; i++) { const w = i / 14 * Math.PI * 2 + t * .4; g.globalAlpha = k; linie(g, [[CX + Math.cos(w) * 170, 925 + Math.sin(w) * 170], [CX + Math.cos(w) * (205 + 14 * Math.sin(t * 9 + i)), 925 + Math.sin(w) * (205 + 14 * Math.sin(t * 9 + i))]], 13, F.gelb); g.globalAlpha = 1; }
    crush(g, t, { kopfr: 135, atmen: 0, arme: [lerp(12, 150, k), lerp(12, 150, k)], hoch: k * Math.abs(Math.sin(t * 8)) * 26, licht: k, inhalt: g => kletterfilm(g, t, { sturm: k, hell: .15 + .85 * k, rutsch: k }) }); du(g, t, { kopfr: 112, arme: [40, 20], licht: .6, inhalt: g => in_(g, 0, 0, .7, 0, () => herz(g)) }); }); funken(g, t, a, 430, 800, { r: 420 }); }],
  // Reden und lachen
  [16, (g, t, c) => { const s = c.z(16), L = c.w(16, 'laugh'); raum(g, { licht: [CX, DX], farbe: '#ffe2a0' }); const la = t > L; crush(g, t, { kopfr: 112, arme: [60 + Math.sin(t * 7) * 40, 110 + Math.sin(t * 9) * 30], neig: Math.sin(t * 5) * .05, licht: 1, inhalt: g => kletterfilm(g, t, { sturm: 1, rutsch: 1 }) }); du(g, t, { kopfr: 112, arme: la ? [50, 50] : [20, 20], hoch: la ? Math.abs(Math.sin((t - L) * 11)) * 26 : 0, licht: .9, inhalt: g => kletterfilm(g, t, { sturm: 1, rutsch: 1, hell: .85 }) });
    [['AND THEN…', 345, 720, 0], ['THE ROPE!', 420, 580, .28], ['NO WAY!', 290, 440, .55]].forEach(([w, x, y, d], i) => blase(g, x, y, [[w, '#d9402f']], { h: 62, k: auf(t, s + d), dreh: (i - 1) * .05 })); schild(g, 'HAHA!', 800, 690, 84, { c: F.gelb, tc: F.nacht, k: auf(t, L, .2), dreh: .1 + Math.sin(t * 18) * .04 }); }],
  // Kein einziger schlauer Spruch
  [17, (g, t, c) => { const a = c.w(17, 'one') - .1; raum(g, { licht: [DX - 240] }); figur(g, 540, { t, s: 1.15, kopfr: 112, arme: [t > a ? 65 : 12, t > a ? 65 : 12], licht: .9, inhalt: g => in_(g, 0, .02, .72 + Math.sin(t * 8) * .06, 0, () => herz(g)) }); zaehler(g, 'CLEVER LINES USED', 0, 540, 600, auf(t, c.z(17) + .05), F.gelb); }],
  // Es kommt nichts zurück
  [18, (g, t, c, { s, d }) => { raum(g, { licht: [CX, DX], hell: .7 }); crush(g, t, { kopfr: 112, arme: [12, 55], licht: .3, inhalt: g => in_(g, 0, 0, .7, 0, () => mini(g, F.koralle, [150, 150], t)) }); du(g, t, { kopfr: 112, arme: [60 - s * 12, 12], licht: .4, inhalt: g => text(g, '?', 0, 0, 1.1, F.weiss) });
    for (let i = 0; i < 4; i++) { const q = k01((s - i * d * .2) / (d * .28)); if (q > 0 && q < 1) in_(g, lerp(DX - 60, CX + 60, q), 880 - Math.sin(q * Math.PI) * 210, 1, -q * 4, () => { kreis(g, 0, 0, 48, F.gelb); text(g, '?', 0, 0, 66, F.nacht); }); }
    zaehler(g, 'YOU ASKED', Math.min(4, 1 + Math.floor(s / (d * .2))), DX, 590, auf(t, c.z(18)), F.gelb); zaehler(g, 'THEY ASKED', 0, CX, 590, auf(t, c.w(18, 'never') - .05), F.koralle); }],
  // Auch das ist eine Antwort: du gehst
  [19, (g, t, c, { s }) => { const a = c.w(19, 'answer'), w = Math.max(0, t - a - .1); raum(g, { licht: [CX, DX], hell: .8 }); crush(g, t, { kopfr: 112, arme: [12, 55], licht: .3, inhalt: g => in_(g, 0, 0, .7, 0, () => mini(g, F.koralle, [150, 150], t)) }); figur(g, DX + w * 260, { t, kopfr: 112, geh: w ? w * 2 : undefined, neig: w ? .05 : 0, arme: w ? [30, 30] : [12, 12], licht: .9, inhalt: g => linie(g, [[-.4, .02], [-.1, .32], [.44, -.34]], .17, F.minz) });
    blase(g, CX + 60, 610, [['…', F.grau]], { h: 120, zeiger: [CX, 760] }); schild(g, '= NO', 690, 610, 110, { c: F.minz, tc: F.nacht, k: auf(t, a - .05, .22) }); }],
  // „I baked a cake!“
  [20, (g, t, c) => { const s = c.z(21), k = auf(t, s - .05); raum(g, { licht: [540], farbe: '#ffd0c4' }); figur(g, 540, { t, s: 1.2, kopfr: 150, c: F.koralle, arme: k ? [120 + Math.sin(t * 9) * 14, 120 - Math.sin(t * 9) * 14] : [12, 12], hoch: k ? Math.abs(Math.sin((t - s) * 7)) * 26 : 0, licht: .5 + .5 * k01(k), inhalt: g => { if (k) in_(g, 0, .06, .92 * k, 0, () => torte(g, t)); } }); blase(g, 540, 480, ['I BAKED', ['A CAKE!', '#d9402f']], { h: 92, k, zeiger: [540, 640] }); konfetti(g, t, s, { n: 34 }); }],
  // Frage an die Zuschauer
  [22, (g, t, c) => { const b = c.w(22, 'tell'); raum(g, { licht: [CX, DX] }); crush(g, t, { kopfr: 112, arme: [12, 40], licht: .9, inhalt: g => in_(g, 0, .06, .88, 0, () => torte(g, t)) }); const e = du(g, t, { kopfr: 112, arme: [t > b ? 150 : 100, 20], licht: .8, inhalt: g => text(g, '?', 0, 0, 1.2 + .12 * Math.sin(t * 7), F.gelb) });
    const an = t % .7 < .4; blase(g, 560, 590, [['CAKE?', '#b98a00'], [an ? '________|' : '________ ', F.grau]], { h: 92, k: auf(t, c.z(22) - .05), zeiger: [DX - 40, 780] }); schild(g, 'COMMENT', 560, 385, 72, { c: F.minz, tc: F.nacht, k: auf(t, b) * (1 + .04 * Math.sin(t * 10)) }); }],
];
