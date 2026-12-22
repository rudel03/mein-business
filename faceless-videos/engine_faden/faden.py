"""Look „Goldener Faden“: ein einziger leuchtender Faden formt sich von Bild zu Bild um, dazu dunkle Profil-Silhouetten.
Alle Figuren sind Linien in einem Feld von etwa ±110 Einheiten; teil(figur, x, y, größe) setzt sie ins Bild (1080x1920)."""
import math, random, re, functools
import numpy as np, skia
W, H, N = 1080, 1920, 720
GOLD, ROT, HELL, BLAU = (255, 198, 92), (255, 104, 74), (255, 240, 205), (150, 214, 222)
SER = skia.Typeface.MakeFromFile('/usr/share/fonts/truetype/freefont/FreeSerifBoldItalic.ttf')  # Paket fonts-freefont-ttf
BG = dict(nacht=((11, 22, 34), (24, 54, 64), (62, 127, 134)), tief=((10, 12, 32), (26, 30, 72), (84, 92, 172)), glut=((24, 10, 18), (66, 26, 34), (170, 74, 52)), gold=((22, 18, 20), (74, 52, 32), (214, 150, 70)))
klemm = lambda x, a=0., b=1.: max(a, min(b, x))
def weich(t, a=0., d=1.): k = klemm((t - a) / d); return k * k * (3 - 2 * k)
zw = lambda a, b, k: a + (b - a) * k
F = lambda f, a=1.: skia.Color4f(f[0] / 255, f[1] / 255, f[2] / 255, klemm(a)).toColor()

def svg(d):
    p = skia.Path(); tk = re.findall(r'[MLQCZ]|-?[\d.]+', d); i = 0; n = {'M': 2, 'L': 2, 'Q': 4, 'C': 6}; m = {'M': p.moveTo, 'L': p.lineTo, 'Q': p.quadTo, 'C': p.cubicTo}; b = None
    while i < len(tk):
        if tk[i] == 'Z': p.close(); i += 1; continue
        if tk[i] in n: b = tk[i]; i += 1
        m[b](*map(float, tk[i:i + n[b]])); i += n[b]
    return p

@functools.lru_cache(600)
def _zug(d):
    """SVG-Pfad -> Liste von Linienzügen (numpy), gleichmäßig abgetastet."""
    aus = []; m = skia.PathMeasure(svg(d), False, 4)
    while True:
        L = m.getLength(); n = max(2, int(L / 3))
        if L > 0: aus.append(np.array([(a.x(), a.y()) for a in (m.getPosTan(L * i / n)[0] for i in range(n + 1))]))
        if not m.nextContour(): break
    return aus

def teil(fig, x=540, y=560, s=1., rot=0., sx=1.):
    """Figur (SVG-Text oder Liste von Linienzügen) verschieben, skalieren, drehen."""
    z = _zug(fig) if isinstance(fig, str) else [np.asarray(a, float) for a in fig]; c, q = math.cos(math.radians(rot)), math.sin(math.radians(rot)); R = np.array([[c, q], [-q, c]]) * s
    return [(a * [sx, 1]) @ R + [x, y] for a in z]
def von(punkt, teile, bauch=90):
    """Weicher Anlauf vom Punkt (z. B. Mund) in den Anfang der Figur: alles bleibt ein Faden."""
    a = np.array(punkt, float); b = teile[0][0]; k = np.linspace(0, 1, 60)[:, None]; m1, m2 = a + [np.sign(b[0] - a[0]) * bauch, bauch * .3], b + [0, bauch]
    return [np.vstack([(1 - k) ** 3 * a + 3 * (1 - k) ** 2 * k * m1 + 3 * (1 - k) * k * k * m2 + k ** 3 * b, teile[0]])] + teile[1:]
def punkte(teile):
    """Alle Züge auf N Punkte verteilen; sicht=0 dort, wo der Faden zum nächsten Zug springt."""
    L = [max(1., float(np.hypot(*np.diff(a, axis=0).T).sum())) for a in teile]; g = sum(L); n = [max(6, int(N * l / g)) for l in L]; n[int(np.argmax(n))] += N - sum(n); P, V = [], []
    for a, l, k in zip(teile, L, n):
        w = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(a, axis=0).T))]); t = np.linspace(0, w[-1], k); P.append(np.column_stack([np.interp(t, w, a[:, 0]), np.interp(t, w, a[:, 1])])); v = np.ones(k); v[-1] = 0; V.append(v)
    return np.vstack(P), np.concatenate(V)

# ---------- Figuren ----------
def kreis(r=100, a0=-90, n=90): a = np.radians(a0 + np.linspace(0, 360, n)); return [np.column_stack([np.cos(a) * r, np.sin(a) * r])]
def spirale(r=100, n=4, dreh=0., innen=4): k = np.linspace(1, 0, 260); a = k * n * 2 * math.pi + dreh; q = innen + (r - innen) * k; return [np.column_stack([np.cos(a) * q, np.sin(a) * q])]
def knaeuel(r=100, saat=8, t=0., n=30):
    z = random.Random(saat); k = np.linspace(0, 1, 420); a = k * n * 2.1; q = r * (.62 + .38 * np.sin(k * n * 1.37 + z.random() * 6)); return [np.column_stack([np.cos(a + .35 * np.sin(k * 23 + t)) * q, np.sin(a * 1.07 + .3 * np.sin(k * 17 - t)) * q * .82])]
def welle(b=200, h=30, t=0., n=5, form=1.): x = np.linspace(-1, 1, 200); return [np.column_stack([x * b, np.sin(x * n * math.pi + t * 5) * h * (1 - np.abs(x) ** 2) ** form * (1 + .5 * np.sin(x * 11 - t * 3))])]
BERG = 'M-150 90 L-70 -10 L-45 15 L10 -95 L10 -145 L52 -128 L10 -110 L10 -95 L60 -20 L85 -45 L150 90'
HERZ = 'M0 85 C-130 0 -95 -95 -40 -90 C-15 -88 0 -65 0 -50 C0 -65 15 -88 40 -90 C95 -95 130 0 0 85'
PUNKT = 'M0 78 C11 78 11 95 0 95 C-11 95 -11 78 0 78'
FRAGE = 'M-55 -45 C-55 -122 60 -122 58 -45 C56 5 0 5 0 50 ' + PUNKT
HAKEN = 'M0 -98 C-14 -98 -14 -120 0 -120 C14 -120 14 -98 0 -98 L0 45 C0 115 -95 115 -95 45 L-95 5 L-66 42'
OHR = 'M-10 105 C-34 92 -20 62 -35 35 C-92 -40 -50 -112 10 -106 C78 -100 82 -20 40 22 C15 47 42 88 -10 105 M-28 -22 C-32 -78 42 -82 36 -25 C32 8 -2 0 5 34'
AUGE = 'M-115 0 C-50 -78 50 -78 115 0 C50 78 -50 78 -115 0'
LID = 'M-115 -12 C-50 58 50 58 115 -12 M-74 24 L-92 54 M-30 40 L-38 74 M30 40 L38 74 M74 24 L92 54'
KRONE = 'M-88 70 L-108 -48 L-50 12 L0 -88 L50 12 L108 -48 L88 70 L-88 70 M-84 44 L84 44'
WARN = 'M-114 86 L0 -104 L114 86 L-114 86 M0 -46 L0 30 M0 50 C8 50 8 62 0 62 C-8 62 -8 50 0 50'
SCHILD = 'M0 -106 C36 -80 66 -74 96 -74 C98 20 62 78 0 110 C-62 78 -98 20 -96 -74 C-66 -74 -36 -80 0 -106 L0 110'
PFEIL = 'M-150 0 L150 0 L92 -46 M150 0 L92 46'
TRAENE = 'M0 -104 C40 -36 64 0 64 36 C64 118 -64 118 -64 36 C-64 0 -40 -36 0 -104'
FLAMME = 'M0 100 C-78 92 -82 18 -40 -24 C-22 -44 -30 -72 -8 -112 C6 -66 74 -34 66 34 C62 76 40 98 0 100 M0 100 C-34 84 -26 42 2 14 C30 48 30 84 0 100'
KOLBEN = 'M-26 -110 L26 -110 M-18 -110 L-18 -34 L-84 76 C-92 94 -84 106 -66 106 L66 106 C84 106 92 94 84 76 L18 -34 L18 -110 M-56 34 C-28 18 28 50 56 34'
SCHNECKE = 'M-128 66 C-150 20 -138 -12 -120 -26 L-134 -62 M-120 -26 L-104 -62 M-120 -26 C-92 -14 -96 30 -74 62 C10 74 90 74 142 84 C70 96 -90 92 -128 66'
BLASE = 'M-60 70 L-88 116 L-14 74 L70 74 C122 74 122 -74 70 -74 L-70 -74 C-122 -74 -122 64 -60 70 M-46 -8 C-32 -8 -32 12 -46 12 C-60 12 -60 -8 -46 -8 M0 -8 C14 -8 14 12 0 12 C-14 12 -14 -8 0 -8 M46 -8 C60 -8 60 12 46 12 C32 12 32 -8 46 -8'
def auge(bx=0., by=0., r=34): return teil(AUGE, 0, 0) + teil(kreis(r), bx, by) + teil(kreis(r * .4), bx, by)
def tuer(k=0.):
    """k=0 geschlossen, 1 = weit offen (Türblatt schwenkt nach links)."""
    u = zw(1, -.55, k); v = 26 * math.sin(math.pi * min(1, k * .9)); R = [(-64, 104), (-64, -30)] + [(-64 * math.cos(a), -30 - 78 * math.sin(a)) for a in np.linspace(0, math.pi, 24)] + [(64, 104), (-64, 104)]
    b = np.array([((x + 58) * u - 58, y * .96 + 2 + v * (x + 58) / 116 * (1 if y > 0 else -1)) for x, y in R]) * [.92, 1]; kx, ky = (36 + 58) * u - 58, 22; return [np.array(R, float), b, kreis(6)[0] + [kx * .92, ky]]
def waage(kipp=0.):
    a = math.radians(kipp); L = np.array([-105 * math.cos(a), -70 - 105 * math.sin(a)]); R = np.array([105 * math.cos(a), -70 + 105 * math.sin(a)]); aus = [np.array([(-46, 108), (46, 108), (0, 100), (0, -70), (0, -96)], float), np.array([L, R])]
    for q in (L, R): aus.append(np.array([q, q + [-40, 88], q + [40, 88], q])); w = np.linspace(0, math.pi, 20); aus.append(np.column_stack([np.cos(w) * 40, np.sin(w) * 22]) + q + [0, 88])
    return aus
def lupe(): return kreis(72, 45) + [np.array([(52, 52), (118, 118)], float)]
def uhr(z=0.): w = math.radians(z - 90); return kreis(94) + [np.array([(-16, -118), (16, -118), (0, -118), (0, -94)], float), np.array([(0, 0), (math.cos(w) * 72, math.sin(w) * 72)]), kreis(8)[0]]
def schnecke(t=0.): return teil(SCHNECKE) if False else teil(SCHNECKE, 0, 0) + teil(spirale(74, 3, 1.4), 22, -8)
def strasse(k=1.): u = np.linspace(0, k, 240); return [np.column_stack([(150 * (1 - u) ** 1.1 + 16) * np.sin(u * 13), 130 - 250 * u ** .8])]

# ---------- Personen ----------
KOPF = 'M120 900 C150 700 130 610 90 540 C20 440 10 250 90 140 C170 30 360 10 450 100 C490 145 500 200 492 250 C490 280 515 320 545 370 C552 392 530 402 508 402 C505 418 522 430 524 446 C522 458 506 462 500 466 C512 472 520 486 510 502 C500 520 512 536 508 560 C500 600 450 612 400 606 C370 640 380 740 430 900 Z'
KOERPER = 'M150 640 C130 790 40 850 -130 900 C-230 930 -280 1000 -300 1200 L-300 2600 L700 2600 L620 1080 C600 900 440 860 386 700 Z'
HAAR_DU = 'M70 470 C-20 330 0 130 110 60 C200 -30 350 -50 440 0 C500 30 540 70 520 120 C500 150 470 130 440 150 L300 300 L120 480 Z'
HAAR_SIE = 'M60 470 C-10 300 20 110 130 50 C260 -20 420 0 480 110 C500 160 470 190 440 190 L250 330 L110 480 Z'
def _umriss(wer):
    U = skia.PathOp.kUnion_PathOp; p = skia.Op(svg(KOPF), svg(KOERPER), U); p = skia.Op(p, svg(HAAR_DU if wer == 'du' else HAAR_SIE), U)
    if wer == 'sie': o = skia.Path(); o.addOval(skia.Rect.MakeLTRB(-90, 60, 110, 270)); p = skia.Op(p, o, U)
    return p
UMR = {w: _umriss(w) for w in ('du', 'sie')}
def ort(st, x, y): """Punkt im Kopf-Koordinatensystem -> Bild."""; return st[0] + x * abs(st[2]) * (1 if st[2] > 0 else -1), st[1] + y * abs(st[2])
mund = lambda st: ort(st, 530, 462)
hirn = lambda st: ort(st, 262, 235)
def person(c, wer, st, a=None):
    """st = (x, y, größe [negativ = blickt nach links], sichtbarkeit)."""
    a = st[3] if a is None else a
    if a < .02: return
    s = abs(st[2]); m = skia.Matrix(); m.setTranslate(st[0], st[1]); m.preScale(st[2], s); q = skia.Path(); UMR[wer].transform(m, q); x0, x1 = ort(st, 560, 0)[0], ort(st, -200, 0)[0]
    c.drawPath(q, skia.Paint(AntiAlias=True, Shader=skia.GradientShader.MakeLinear([skia.Point(x0, 0), skia.Point(x1, 0)], [F((21, 50, 62), a), F((5, 10, 16), a)])))
    c.save(); c.clipPath(q, doAntiAlias=True); k = max(.35, s / .8)
    for w, b, al in ((26 * k, 12 * k, .30), (6 * k, 2.4 * k, .85)): c.drawPath(q, skia.Paint(AntiAlias=True, Color=F((168, 228, 221), a * al), Style=skia.Paint.kStroke_Style, StrokeWidth=w, MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, b)))
    c.restore()

# ---------- Licht, Faden, Schrift ----------
def schein(c, x, y, r, f, a):
    if a > .01: c.drawCircle(x, y, r, skia.Paint(AntiAlias=True, Shader=skia.GradientShader.MakeRadial(skia.Point(x, y), r, [F(f, a), F(f, a * .35), F(f, 0)], [0, .45, 1])))
def linie(c, teile, f=GOLD, a=1., b=5.):
    """Nebenfaden (ohne Verwandlung) mit einfachem Leuchten."""
    if a < .02: return
    p = skia.Path()
    for z in teile: p.addPoly([skia.Point(*map(float, q)) for q in z[::2 if len(z) > 60 else 1]], False)
    for w, al, bl in ((b * 4.5, .22, b * 2.4), (b, 1, 0)): c.drawPath(p, skia.Paint(AntiAlias=True, Color=F(f if bl else tuple(int(zw(u, 255, .5)) for u in f), a * al), Style=skia.Paint.kStroke_Style, StrokeWidth=w, StrokeCap=skia.Paint.kRound_Cap, StrokeJoin=skia.Paint.kRound_Join, MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, bl) if bl else None))
def wort(c, x, y, t, g=90, f=HELL, a=1., rot=0., rand=0):
    if a < .02: return
    ft = skia.Font(SER, g); ft.setSubpixel(True); b = ft.measureText(t); c.save(); c.translate(x, y); c.rotate(rot)
    if rand: c.drawString(t, -b / 2, 0, ft, skia.Paint(AntiAlias=True, Color=F((6, 9, 14), .55 * a), MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 14), Style=skia.Paint.kStroke_Style, StrokeWidth=rand * 2)); c.drawString(t, -b / 2, 0, ft, skia.Paint(AntiAlias=True, Color=F((8, 11, 17), a), Style=skia.Paint.kStroke_Style, StrokeWidth=rand, StrokeJoin=skia.Paint.kRound_Join))
    else: c.drawString(t, -b / 2, 0, ft, skia.Paint(AntiAlias=True, Color=F(f, a * .5), MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 12)))
    c.drawString(t, -b / 2, 0, ft, skia.Paint(AntiAlias=True, Color=F(f, a))); c.restore(); return b
def faden(c, P, V, f, T, breite=6., a=1.):
    """Hauptfaden: gedehnte Stellen werden dünn, ein Lichtpunkt wandert durch."""
    if a < .02: return
    P = P + np.column_stack([np.sin(T * 1.3 + P[:, 1] * .013), np.cos(T * 1.1 + P[:, 0] * .012)]) * 3.5; L = np.hypot(*np.diff(P, axis=0).T); al = np.minimum(V[:-1], np.clip(26 / np.maximum(L, 1), 0, 1)); st = np.where(al > .75, 3, np.where(al > .4, 2, np.where(al > .15, 1, 0))); pf = {1: skia.Path(), 2: skia.Path(), 3: skia.Path()}; i = 0; Q = [skia.Point(float(x), float(y)) for x, y in P]
    while i < len(st):
        j = i
        while j < len(st) and st[j] == st[i]: j += 1
        if st[i]: pf[int(st[i])].addPoly(Q[i:j + 1], False)
        i = j
    kern = tuple(int(zw(u, 255, .62)) for u in f)
    for k, p in pf.items():
        q = (0, .16, .45, 1)[k] * a
        for w, al, b, fa in ((34, .20, 16, f), (15, .5, 6, f), (breite * (.5 + k / 6), 1, 0, kern)): c.drawPath(p, skia.Paint(AntiAlias=True, Color=F(fa, q * al), Style=skia.Paint.kStroke_Style, StrokeWidth=w, StrokeCap=skia.Paint.kRound_Cap, StrokeJoin=skia.Paint.kRound_Join, MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, b) if b else None))
    for v in (0, .5): x, y = P[int((T * .23 + v) % 1 * (len(P) - 1))]; schein(c, float(x), float(y), 46, f, .75 * a); c.drawCircle(float(x), float(y), 6.5, skia.Paint(AntiAlias=True, Color=F((255, 252, 240), a)))

STAUB = [(random.Random(i).random(), random.Random(i + 99).random(), random.Random(i + 7).random()) for i in range(90)]
@functools.lru_cache(1)
def _korn(): r = np.random.default_rng(1); g = np.clip(128 + r.normal(0, 13, (960, 540)), 0, 255).astype(np.uint8); return skia.Image.fromarray(np.ascontiguousarray(np.dstack([g, g, g, np.full_like(g, 255)])), colorType=skia.kRGBA_8888_ColorType)
def hintergrund(c, farben, T, lx=540, ly=720):
    o, m, g = farben; c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Shader=skia.GradientShader.MakeLinear([skia.Point(0, 0), skia.Point(0, H)], [F(o), F(m), F(tuple(v * .5 for v in o))], [0, .55, 1]))); schein(c, lx, ly, 820, g, .55)
    for i in range(4): schein(c, (i * 330 + T * (9 + i * 3)) % 1500 - 200, 1240 + 60 * math.sin(T * .3 + i), 430, tuple(zw(v, 255, .4) for v in g), .055)
def staub(c, f, T):
    for a, b, k in STAUB: x, y = (a * 1080 + 26 * math.sin(T * .4 + b * 9)) % 1080, (b * 1500 - T * (8 + 26 * k)) % 1500 + 60; c.drawCircle(x, y, 1 + 2.6 * k, skia.Paint(AntiAlias=True, Color=F(f, (.12 + .5 * k) * (.6 + .4 * math.sin(T * 1.5 + a * 20)))))
def korn(c):  # ruhendes Korn: wirkt wie Papier und hält die Dateien klein
    c.save(); c.scale(2.0, 2.0); c.drawImage(_korn(), 0, 0, skia.SamplingOptions(), skia.Paint(BlendMode=skia.BlendMode.kSoftLight, Alphaf=.4)); c.restore()

# ---------- Zusammensetzen ----------
LEER = dict(du=None, sie=None, fig=None, bg='nacht', f=GOLD, z=(1., 540, 760), vor=None, hinten=None, breite=6.)
def _mix(a, b, k): return tuple(zw(u, v, k) for u, v in zip(a, b))
def szene(c, neu, alt, k, T, m):
    """Zeigt den Übergang alt -> neu (k 0..1). Personen, Kamera, Farben und Faden wandern, nichts wird geschnitten."""
    n = {**LEER, **neu}; o = {**LEER, **(alt or neu)}; e = weich(k); bg = tuple(_mix(a, b, e) for a, b in zip(BG[o['bg']], BG[n['bg']])); f = _mix(o['f'], n['f'], e); z = _mix(o['z'], n['z'], e); hintergrund(c, bg, T)
    c.save(); c.translate(540 + 5 * math.sin(T * .7), 760 + 6 * math.sin(T * .9)); c.scale(z[0], z[0]); c.translate(-z[1], -z[2])
    for q, a in ((o, 1 - e), (n, e if alt else 1)):
        if q['hinten'] and a > .02: q['hinten'](c, a)
    for w in ('du', 'sie'):
        a, b = o[w], n[w]
        if a is None and b is None: continue
        a = a or (*b[:3], 0); b = b or (*a[:3], 0); st = _mix(a, b, e)
        if a[2] * b[2] < 0: st = (*(a if e < .5 else b)[:3], abs(2 * e - 1) * (a if e < .5 else b)[3])
        person(c, w, (st[0], st[1] + 5 * math.sin(T * 1.2 + (w == 'sie')), st[2], st[3]))
    P1, V1 = punkte(n['fig']); 
    if k < 1 and alt and alt is not neu:
        P0, V0 = punkte(o['fig']); v = np.linspace(0, .35, N); u = np.clip((k * 1.35 - v) / 1., 0, 1); u = (u * u * (3 - 2 * u))[:, None]; B = np.column_stack([np.sin(v * 22 + T), np.cos(v * 17 - T)]) * 70; P1 = P0 * (1 - u) + P1 * u + B * u * (1 - u) * 1.6; V1 = np.where(u[:, 0] < .5, V0, V1)
    faden(c, P1, V1, f, T, zw(o['breite'], n['breite'], e))
    for q, a in ((o, 1 - e), (n, e if alt else 1)):
        if q['vor'] and a > .02: q['vor'](c, a)
    c.restore(); staub(c, tuple(zw(v, 255, .4) for v in f), T); q = skia.Paint(Shader=skia.GradientShader.MakeRadial(skia.Point(540, 860), 1250, [F((3, 5, 10), 0), F((3, 5, 10), 0), F((3, 5, 10), .75)], [0, .5, 1])); c.drawRect(skia.Rect.MakeWH(W, H), q)
