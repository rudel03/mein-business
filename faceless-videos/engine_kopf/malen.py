"""Zeichen-Bausteine für den Look „Cracked Open“ (Skia, alles eigene Formen, 0 Credits).
Koordinaten: 1080×1920. Figuren haben ihren Nullpunkt am Hals; Kopf darüber, Körper darunter."""
import math, os, random, skia
from contextlib import contextmanager
B, H = 1080, 1920
INK = (38, 22, 46); PFLAUME = (62, 34, 84); KORALLE = (255, 107, 94); SENF = (255, 196, 61); MINT = (116, 221, 183)
CREME = (255, 244, 226); HIMMEL = (112, 168, 250); FLIEDER = (178, 142, 232); ROT = (226, 56, 62); WEISS = (255, 255, 255); HOLZ = (176, 108, 72)
HIER = os.path.dirname(os.path.abspath(__file__))
ANTON = skia.Typeface.MakeFromFile(os.path.join(HIER, '..', 'engine', 'fonts', 'Anton-Regular.ttf'))

def misch(a, b, k): return tuple(a[i] + (b[i] - a[i]) * k for i in range(3))
def hell(f, k=.18): return misch(f, WEISS, k)
def dunkel(f, k=.2): return misch(f, INK, k)
def farbe(f, a=1.): return skia.Color4f(f[0] / 255, f[1] / 255, f[2] / 255, a).toColor()
def klemm(x, a=0., b=1.): return max(a, min(b, x))
def weich(t, a, d=.35): k = klemm((t - a) / d); return k * k * (3 - 2 * k)                    # 0→1 ab Zeit a
def feder(t, a, d=.4):                                                                       # 0→1 mit leichtem Überschwingen
    k = klemm((t - a) / d); return 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2 if k > 0 else 0.
def zw(a, b, k): return a + (b - a) * k

class Stift:
    def __init__(s, c): s.c = c
    @contextmanager
    def bei(s, x=0, y=0, dreh=0, sx=1, sy=None):
        s.c.save(); s.c.translate(x, y); s.c.rotate(dreh); s.c.scale(sx, sx if sy is None else sy); yield; s.c.restore()
    def _farbe(s, f, a=1): return skia.Paint(Color=farbe(f, a), AntiAlias=True)
    def _strich(s, f, w, a=1): return skia.Paint(Color=farbe(f, a), AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=w, StrokeCap=skia.Paint.kRound_Cap, StrokeJoin=skia.Paint.kRound_Join)
    def form(s, pfad, f, rand=8, a=1, glatt=False):
        if f is not None:
            p = s._farbe(f, a)
            if not glatt:
                r = pfad.getBounds()
                p.setShader(skia.GradientShader.MakeLinear([skia.Point(r.left(), r.top()), skia.Point(r.left() + r.width() * .5, r.bottom() + 1)], [farbe(hell(f, .12), a), farbe(dunkel(f, .14), a)]))
            s.c.drawPath(pfad, p)
        if rand: s.c.drawPath(pfad, s._strich(INK, rand, a))
    def oval(s, x, y, rx, ry, f, rand=8, **k): p = skia.Path(); p.addOval(skia.Rect.MakeLTRB(x - rx, y - ry, x + rx, y + ry)); s.form(p, f, rand, **k)
    def kreis(s, x, y, r, f, rand=8, **k): s.oval(x, y, r, r, f, rand, **k)
    def rechteck(s, x, y, b, h, f, r=18, rand=8, **k): p = skia.Path(); p.addRoundRect(skia.Rect.MakeXYWH(x, y, b, h), r, r); s.form(p, f, rand, **k)
    def viel(s, pts, f, rand=8, zu=True, **k):
        p = skia.Path(); p.moveTo(*pts[0]); [p.lineTo(*q) for q in pts[1:]]
        if zu: p.close()
        s.form(p, f, rand, **k)
    def kurve(s, d, f, rand=8, **k): s.form(skia.ParsePath.FromSVGString(d) if hasattr(skia, 'ParsePath') else _svg(d), f, rand, **k)
    def linie(s, pts, w, f, rand=0, a=1):
        p = skia.Path(); p.moveTo(*pts[0])
        if len(pts) == 3: p.quadTo(*pts[1], *pts[2])
        else: [p.lineTo(*q) for q in pts[1:]]
        if rand: s.c.drawPath(p, s._strich(INK, w + 2 * rand, a))
        s.c.drawPath(p, s._strich(f, w, a))
    def text(s, x, y, txt, g, f=INK, rand=0, rf=INK, a=1, mitte=True):
        ft = skia.Font(ANTON, g); b = ft.measureText(txt); x0 = x - b / 2 if mitte else x; blob = skia.TextBlob.MakeFromString(txt, ft); y0 = y + g * .43
        if rand: s.c.drawTextBlob(blob, x0, y0, s._strich(rf, rand * 2, a))
        s.c.drawTextBlob(blob, x0, y0, s._farbe(f, a)); return b
    def schein(s, x, y, r, f, a=.6):
        p = skia.Paint(AntiAlias=True); p.setShader(skia.GradientShader.MakeRadial(skia.Point(x, y), r, [farbe(f, a), farbe(f, 0)])); s.c.drawCircle(x, y, r, p)

def _svg(d):
    import re
    p = skia.Path(); tk = re.findall(r'[MLQCZ]|-?[\d.]+', d); i = 0; z = {'M': 2, 'L': 2, 'Q': 4, 'C': 6}; m = {'M': p.moveTo, 'L': p.lineTo, 'Q': p.quadTo, 'C': p.cubicTo}; bef = None
    while i < len(tk):
        if tk[i] == 'Z': p.close(); i += 1; continue
        if tk[i] in z: bef = tk[i]; i += 1
        n = z[bef]; m[bef](*map(float, tk[i:i + n])); i += n
    return p

# ---------- Figuren ----------
DU = dict(top=KORALLE, haut=(255, 226, 200), haar=(94, 58, 40), frisur='wuschel', kapuze=True)
SCHWARM = dict(top=MINT, haut=(226, 172, 134), haar=(44, 28, 48), frisur='bob')
WACHE = dict(top=(74, 104, 190), haut=(255, 214, 188), haar=(236, 236, 240), frisur='muetze', bart=True)
GAESTE = [dict(top=SENF, haut=(158, 104, 78), haar=(36, 24, 34), frisur='locken'), dict(top=FLIEDER, haut=(255, 226, 200), haar=(226, 122, 60), frisur='dutt', brille=True),
          dict(top=HIMMEL, haut=(226, 172, 134), haar=(52, 34, 34), frisur='kurz'), dict(top=(240, 140, 170), haut=(120, 78, 60), haar=(30, 20, 28), frisur='bob'),
          dict(top=(120, 190, 100), haut=(255, 214, 188), haar=(240, 206, 110), frisur='wuschel'), SCHWARM]

def _haar_hinten(p, w):
    if w['frisur'] == 'bob': p.kurve('M-138 -190 C-190 -330 190 -330 138 -190 C168 -90 158 0 128 34 L-128 34 C-158 0 -168 -90 -138 -190 Z', w['haar'])
    if w['frisur'] == 'locken':
        for a in range(-20, 201, 22): p.kreis(math.cos(math.radians(a)) * 128, -168 - math.sin(math.radians(a)) * 118, 46, w['haar'])
    if w['frisur'] == 'dutt': p.kreis(0, -330, 54, w['haar'])

def _schaedel(p, w):
    f = w['haar']; p.oval(0, -150, 122, 138, w['haut']); k = w['frisur']
    if k in ('bob',): p.kurve('M-124 -150 C-140 -330 140 -330 124 -150 C100 -214 40 -240 -30 -232 C-70 -226 -104 -200 -124 -150 Z', f)
    if k == 'wuschel': p.kurve('M-126 -160 C-160 -250 -110 -300 -70 -292 C-50 -334 30 -330 44 -304 C100 -316 146 -250 126 -160 C112 -196 96 -214 78 -222 C60 -200 30 -206 14 -226 C-6 -200 -44 -200 -58 -222 C-84 -214 -110 -196 -126 -160 Z', f)
    if k == 'kurz': p.kurve('M-126 -150 C-140 -320 140 -330 126 -150 C118 -180 112 -200 100 -214 L70 -200 L48 -226 L14 -202 L-14 -228 L-46 -204 L-70 -224 C-100 -206 -116 -180 -126 -150 Z', f)
    if k in ('dutt', 'locken'): p.kurve('M-124 -160 C-134 -310 134 -310 124 -160 C104 -220 60 -236 0 -236 C-60 -236 -104 -220 -124 -160 Z', f)
    if k == 'muetze':
        p.kurve('M-134 -214 C-160 -330 160 -330 134 -214 Z', (54, 76, 150)); p.rechteck(-134, -226, 268, 40, (40, 56, 116), 12); p.kurve('M-120 -190 C-60 -160 60 -160 120 -190 C70 -176 -70 -176 -120 -190 Z', INK, 6); p.kreis(0, -262, 22, SENF, 6)

def gesicht(p, T, mimik='froh', blick=(0, 0), mund=0., brille=False, bart=False, saat=0):
    lid = {'cool': .45, 'genervt': .5, 'muede': .55, 'stolz': .4}.get(mimik, 0); phase = (T + saat * 1.37) % 3.3
    if phase < .12: lid = 1
    gross = 1.22 if mimik in ('schock', 'betteln') else 1
    for sx in (-1, 1):
        x, y = sx * 47, -150; p.oval(x, y, 29 * gross, 35 * gross, WEISS, 6, glatt=True)
        p.kreis(x + blick[0] * 13, y + blick[1] * 15, 14 * (1.35 if mimik == 'betteln' else 1), INK, 0, glatt=True); p.kreis(x + blick[0] * 13 - 5, y + blick[1] * 15 - 6, 5, WEISS, 0, glatt=True)
        if lid:
            p.c.save(); q = skia.Path(); q.addOval(skia.Rect.MakeLTRB(x - 30 * gross, y - 36 * gross, x + 30 * gross, y + 36 * gross)); p.c.clipPath(q, doAntiAlias=True)
            p.rechteck(x - 40, y - 80, 80, 80 - 36 + 72 * lid, (222, 170, 146), 0, 6, glatt=True); p.c.restore()
        br = {'schock': (-22, 0), 'betteln': (-14, 14), 'traurig': (-8, 14), 'genervt': (6, -14), 'boese': (6, -18), 'stolz': (-14, -4), 'cool': (-4 if sx < 0 else -20, 0), 'neugier': (-4 if sx < 0 else -24, -4)}.get(mimik, (-8, 2))
        p.linie([(x - sx * 26, y - 52 + br[0] - br[1]), (x + sx * 28, y - 52 + br[0] + br[1] * .6)], 11, INK)
    if brille:
        for sx in (-1, 1): p.kreis(sx * 47, -150, 44, None, 8)
        p.linie([(-6, -152), (6, -152)], 8, INK)
    if mund > .12: p.oval(0, -72, 27 + 8 * mund, 7 + 27 * mund, (122, 30, 52), 6, glatt=True); p.oval(0, -72 + 14 * mund, 14, 9 * mund, KORALLE, 0, glatt=True)
    elif mimik in ('froh', 'neugier'): p.kurve('M-34 -84 Q0 -46 34 -84', None, 9)
    elif mimik == 'strahlt': p.kurve('M-46 -90 L46 -90 Q38 -36 0 -36 Q-38 -36 -46 -90 Z', WEISS, 8)
    elif mimik in ('traurig', 'betteln'): p.kurve('M-28 -62 Q0 -88 28 -62', None, 9)
    elif mimik == 'schock': p.oval(0, -68, 20, 24, (122, 30, 52), 7)
    elif mimik in ('cool', 'stolz'): p.kurve('M-26 -70 Q10 -58 36 -84', None, 9)
    else: p.linie([(-26, -70), (26, -72)], 9, INK)
    if mimik in ('strahlt', 'verliebt'):
        for sx in (-1, 1): p.kreis(sx * 84, -100, 18, KORALLE, 0, a=.45, glatt=True)
    if bart: p.kurve('M0 -104 C-20 -118 -66 -108 -78 -74 C-50 -84 -20 -78 0 -92 C20 -78 50 -84 78 -74 C66 -108 20 -118 0 -104 Z', (236, 236, 240), 6)

def person(p, x, y, s, w, T, mimik='froh', blick=(0, 0), mund=0., lh=(-120, 300), rh=(120, 300), klappe=0., beine=None, neig=0., saat=0, spiegel=1, kopf=1., koerper=True, aermel=None):
    """lh/rh = Handziel relativ zum Hals; klappe 0–1 öffnet den Kopf; beine = Laufphase, sonst steht die Figur."""
    at = math.sin(T * 2.2 + saat * 2) * 4
    with p.bei(x, y + at, neig, s * spiegel, s):
        with p.bei(0, 0, math.sin(T * 1.3 + saat) * 1.6, kopf): _haar_hinten(p, w)
        if koerper:
            if beine is None: beine = 0
            if beine == 0: p.oval(0, 632, 150, 22, INK, 0, a=.3, glatt=True)
            for sx in (-1, 1):
                a = math.sin(beine + (0 if sx < 0 else math.pi)); fx, fy = sx * 40 + a * 90, 610 - max(0, math.cos(beine + (0 if sx < 0 else math.pi))) * 60 * (1 if beine else 0)
                p.linie([(sx * 40, 360), (sx * 44 + a * 70, 490), (fx, fy)], 46, w.get('hose', (70, 74, 130)), 7); p.oval(fx + 20, fy + 14, 46, 24, WEISS, 7)
        if koerper:
            p.kurve('M-60 -6 C-130 0 -150 40 -146 110 L-128 390 Q0 420 128 390 L146 110 C150 40 130 0 60 -6 Z', w['top'], 9)
            if w.get('kapuze'): p.kurve('M-76 -4 Q0 74 76 -4 Q50 40 0 42 Q-50 40 -76 -4 Z', dunkel(w['top'], .12), 7); p.linie([(-24, 44), (-28, 108)], 7, CREME); p.linie([(24, 44), (28, 104)], 7, CREME)
            if w.get('kittel'): p.viel([(-30, 0), (0, 90), (30, 0)], w['kittel'], 6); p.linie([(0, 90), (0, 390)], 6, INK)
            if w.get('schlips'): p.viel([(-26, 0), (0, 70), (26, 0)], WEISS, 6); p.viel([(-14, 40), (14, 40), (24, 190), (0, 220), (-24, 190)], ROT, 6)
            if w.get('nummer'): p.rechteck(-62, 150, 124, 90, WEISS, 8, 6, glatt=True); p.text(0, 196, w['nummer'], 62, INK)
            if w['frisur'] == 'muetze': p.rechteck(-90, 80, 60, 34, SENF, 6, 5); [p.kreis(0, 60 + i * 70, 9, SENF, 4) for i in range(4)]
        p.linie([(0, -40), (0, 6)], 44, w['haut'], 7)
        def kopf_malen(): _schaedel(p, w); gesicht(p, T, mimik, blick, mund, w.get('brille'), w.get('bart'), saat)
        with p.bei(0, 0, math.sin(T * 1.3 + saat) * 1.6, kopf):
            if klappe <= .001: kopf_malen()
            else:
                S = -212; p.c.save(); p.c.clipRect(skia.Rect.MakeLTRB(-400, S, 400, 200), doAntiAlias=True); kopf_malen(); p.c.restore()
                p.oval(0, S, 112, 26, (92, 34, 70), 8, glatt=True); p.schein(0, S - 40, 230 * klappe, SENF, .5 * klappe)
                with p.bei(112, S, 82 * klappe): p.c.save(); p.c.translate(-112, -S); p.c.clipRect(skia.Rect.MakeLTRB(-400, -500, 400, S), doAntiAlias=True); kopf_malen(); p.c.restore(); p.linie([(-224, 0), (0, 0)], 9, INK)
        for sx, z in ((-1, lh), (1, rh)):
            if z is None: continue
            a = (sx * 122, 66); d = math.hypot(z[0] - a[0], z[1] - a[1]); L = max(330, d * 1.04); h = math.sqrt(max(0, (L / 2) ** 2 - (d / 2) ** 2)); mx, my = (a[0] + z[0]) / 2, (a[1] + z[1]) / 2
            nx, ny = -(z[1] - a[1]) / max(d, 1), (z[0] - a[0]) / max(d, 1); v = 1 if nx * sx > 0 else -1
            p.linie([a, (mx + nx * h * v * .9, my + ny * h * v * .9), z], 44, w['top'], 7); p.kreis(z[0], z[1], 32, w['haut'], 7)

# ---------- Requisiten ----------
def herz(p, x, y, r, f=KORALLE, dreh=0, rand=8, a=1):
    with p.bei(x, y, dreh, r / 100): p.kurve('M0 90 C-150 -10 -90 -110 0 -46 C90 -110 150 -10 0 90 Z', f, rand * 100 / max(r, 1) if r < 100 else rand, a=a)
def etikett(p, x, y, txt, g=70, f=CREME, tf=INK, dreh=-4, k=1.):
    if k <= .01: return
    b = skia.Font(ANTON, g).measureText(txt)
    with p.bei(x, y, dreh, k): p.rechteck(-b / 2 - g * .5 + 8, -g * .78 + 10, b + g, g * 1.56, INK, 14, 0, glatt=True); p.rechteck(-b / 2 - g * .5, -g * .78, b + g, g * 1.56, f, 14, 8); p.text(0, 0, txt, g, tf)
def blase(p, x, y, b, h, zeiger=(0, 0), k=1., f=WEISS):
    """Sprechblase um (x, y); zeiger = Spitze absolut."""
    if k <= .01: return
    with p.bei(x, y, 0, k):
        zx, zy = zeiger[0] - x, zeiger[1] - y; q = skia.Path(); q.addRoundRect(skia.Rect.MakeXYWH(-b / 2, -h / 2, b, h), 60, 60); u = skia.Path(); m = klemm(zx, -b / 2 + 90, b / 2 - 90); yy = h / 2 - 12 if zy > 0 else -h / 2 + 12
        u.moveTo(m - 34, yy); u.lineTo(zx, zy); u.lineTo(m + 34, yy); u.close(); p.form(skia.Op(q, u, skia.PathOp.kUnion_PathOp), f, 9, glatt=True)
def frage(p, x, y, g, f=SENF, dreh=0, a=1): 
    with p.bei(x, y, dreh): p.text(0, 0, '?', g, f, rand=max(5, g * .06), a=a)
def berg(p, x, y, s, T=0):
    with p.bei(x, y, 0, s):
        p.viel([(-190, 90), (-60, -100), (0, -30), (70, -130), (190, 90)], (128, 118, 160)); p.viel([(28, -72), (70, -130), (104, -68), (76, -78), (56, -58)], WEISS, 5, glatt=True)
        k = (T * .5) % 1; kx, ky = zw(-130, 20, k), zw(34, -72, k) - 0
        kx, ky = -120 + 26 * math.sin(T * 5) * .2, 10; p.linie([(20, -80), (-70, -60), (kx + 14, ky)], 5, KORALLE); p.kreis(kx, ky - 34, 17, CREME, 5); p.linie([(kx, ky - 18), (kx + 6, ky + 22)], 16, KORALLE, 4); p.linie([(kx, ky - 8), (kx + 34, ky - 34 + 6 * math.sin(T * 6))], 9, CREME, 3); p.linie([(kx + 6, ky + 22), (kx + 34, ky + 34)], 10, INK)
def tasse(p, x, y, s=1, T=0):
    with p.bei(x, y, 0, s):
        p.oval(0, 66, 90, 18, WEISS, 6); p.kreis(66, 10, 26, None, 12); p.kurve('M-62 -40 L62 -40 Q58 62 0 62 Q-58 62 -62 -40 Z', WEISS, 8); p.oval(0, -40, 62, 15, (110, 66, 44), 7, glatt=True)
        for i in (-1, 1): p.kurve(f'M{i*20} -66 Q{i*20+16*math.sin(T*2+i)} -96 {i*20} -124', None, 0); p.linie([(i * 20, -66), (i * 20 + 18 * math.sin(T * 2 + i), -96), (i * 20, -130)], 6, WEISS, a=.5)
def tisch(p, y=1180, f=HOLZ): p.rechteck(-200, y, 1480, 60, hell(f, .1), 20); p.rechteck(-160, y + 60, 1400, 900, dunkel(f, .25), 0)
def karte(p, x, y, s, w, T, txt='', dreh=0, tf=WEISS, f=ROT, k=1.):
    """Karteikarte mit Porträt und Etikettfeld."""
    with p.bei(x, y, dreh, s):
        p.rechteck(-190, -250, 380, 500, CREME, 20, 9); p.rechteck(-150, -215, 300, 290, HIMMEL, 10, 7); p.c.save(); p.c.clipRect(skia.Rect.MakeXYWH(-146, -211, 292, 282)); person(p, 0, 50, .86, w, T, 'froh', lh=None, rh=None); p.c.restore()
        p.rechteck(-150, 110, 300, 96, WEISS, 8, 6, glatt=True)
        if txt and k > 0:
            with p.bei(0, 158, -3, 1 + (1 - k) * 1.4): p.rechteck(-158, -54, 316, 108, f, 10, 8); p.text(0, 0, txt, min(76, 520 / max(len(txt), 1)), tf)

# ---------- Hintergründe (einmal gezeichnet, 1400×2300, Versatz 160/190) ----------
def _wand(p, o, u, ab=1180, boden=None):
    q = skia.Paint(); q.setShader(skia.GradientShader.MakeLinear([skia.Point(0, -190), skia.Point(0, ab)], [farbe(o), farbe(u)])); p.c.drawRect(skia.Rect.MakeLTRB(-200, -200, 1300, 2200), q)
    if boden: p.rechteck(-220, ab, 1520, 1100, boden, 0, 9)
def bg_cafe(p):
    _wand(p, (84, 46, 104), (150, 78, 110), 1100, (92, 54, 66)); p.rechteck(110, 90, 860, 640, (30, 26, 70), 24, 14); r = random.Random(4)
    p.c.save(); p.c.clipRect(skia.Rect.MakeXYWH(118, 98, 844, 624)); p.schein(760, 250, 260, SENF, .35); p.kreis(760, 250, 62, CREME, 0)
    for i in range(9):
        x, h = 100 + i * 100, r.randint(160, 380); p.rechteck(x, 730 - h, 92, h + 20, (54 + i * 4, 44, 104), 0, 6)
        for a in range(3):
            for b in range(h // 60): 
                if r.random() > .4: p.rechteck(x + 14 + a * 24, 750 - h + b * 56, 14, 26, SENF, 2, 0, glatt=True)
    p.c.restore(); p.linie([(540, 90), (540, 730)], 14, INK); p.rechteck(80, 722, 920, 34, HOLZ, 8)
    for x, y in ((150, 60), (540, 10), (930, 60)): p.linie([(x, -200), (x, y)], 7, INK); p.schein(x, y + 90, 300, SENF, .4); p.kurve(f'M{x-90} {y+80} Q{x} {y-60} {x+90} {y+80} Z', KORALLE); p.oval(x, y + 82, 40, 16, CREME, 5)
    for x in (30, 1050): p.rechteck(x - 60, 960, 120, 150, KORALLE, 14); [p.kurve(f'M{x} 970 Q{x+d*60} {880-abs(d)*10} {x+d*110} {800+abs(d)*60} Q{x+d*30} {900} {x} 970 Z', (70, 150, 110), 7) for d in (-1.1, -.5, .1, .6, 1.1)]
def bg_buero(p):
    _wand(p, (170, 190, 205), (206, 214, 218), 1120, (120, 126, 140))
    for i in range(6): p.rechteck(140, 110 + i * 84, 380, 70, (228, 236, 240), 4, 6)
    for x in (640, 830): p.rechteck(x, 500, 170, 620, (138, 150, 166), 10); [p.rechteck(x + 16, 520 + i * 146, 138, 126, (168, 180, 194), 8, 6) or p.rechteck(x + 60, 560 + i * 146, 50, 18, INK, 6, 0) for i in range(4)]
    p.kreis(790, 250, 104, WEISS, 12); p.linie([(790, 250), (790, 180)], 9, INK); p.linie([(790, 250), (842, 272)], 9, INK); p.rechteck(-60, 820, 160, 300, (120, 126, 150), 10)
def bg_kopf(p):
    _wand(p, (124, 44, 92), (214, 92, 112), 1160, (96, 40, 84)); r = random.Random(7)
    for i in range(30):
        x, y = r.randint(-160, 1220), r.randint(-160, 1080); d = r.choice((-1, 1)); p.linie([(x, y), (x + 60 * d, y + 70), (x - 10 * d, y + 130)], 16, (106, 34, 84), a=.35)
    p.rechteck(-220, 1090, 1520, 74, (150, 60, 100), 0)
    for sx in (300, 780):
        p.kreis(sx, 430, 178, (90, 30, 74), 12); p.kreis(sx, 430, 148, (156, 214, 255), 9); p.c.save(); q = skia.Path(); q.addCircle(sx, 430, 143); p.c.clipPath(q, doAntiAlias=True)
        p.schein(sx + 40, 380, 160, WEISS, .7); p.viel([(sx - 160, 540), (sx - 60, 430), (sx + 30, 520), (sx + 90, 460), (sx + 170, 560), (sx + 170, 620), (sx - 160, 620)], (110, 180, 150), 6); p.c.restore(); p.linie([(sx - 90, 350), (sx - 40, 310)], 16, WEISS, a=.7)
    p.rechteck(-120, 700, 330, 26, HOLZ, 6); p.rechteck(870, 700, 330, 26, HOLZ, 6)
    for i, x in enumerate((-80, 10, 100, 910, 1000, 1090)): p.rechteck(x, 606, 68, 94, (MINT, SENF, HIMMEL, KORALLE, FLIEDER, MINT)[i], 14, 7); p.rechteck(x + 6, 590, 56, 22, CREME, 6, 6); p.rechteck(x + 14, 640, 40, 26, CREME, 3, 4)
    for x in (90, 990): p.linie([(x, -200), (x, 90), (x + (60 if x < 500 else -60), 200)], 26, (180, 120, 60), 7)
    p.schein(540, 160, 460, SENF, .28)
def bg_labor(p):
    _wand(p, (150, 216, 208), (206, 238, 228), 1130, (92, 150, 160)); [p.linie([(-200, y), (1300, y)], 4, WEISS, a=.6) for y in range(-100, 1130, 120)]; [p.linie([(x, -200), (x, 1130)], 4, WEISS, a=.6) for x in range(-100, 1300, 120)]
    for x in (150, 540, 930): p.rechteck(x - 130, 20, 260, 34, WEISS, 10, 7); p.schein(x, 60, 260, WEISS, .6)
def bg_party(p):
    _wand(p, (52, 28, 92), (122, 50, 122), 1150, (74, 36, 80)); r = random.Random(3)
    for i in range(16): x, y = r.randint(-100, 1180), r.randint(60, 900); p.schein(x, y, r.randint(60, 150), r.choice((KORALLE, SENF, MINT, HIMMEL)), .22)
    for j, y in enumerate((60, 230)):
        pts = [(x, y + 60 * math.sin((x + j * 180) / 240 * math.pi) ** 2) for x in range(-200, 1301, 20)]; p.linie(pts, 6, INK)
        for i, q in enumerate(pts[::4]): f = (KORALLE, SENF, MINT, HIMMEL)[i % 4]; p.schein(q[0], q[1] + 26, 60, f, .5); p.kreis(q[0], q[1] + 26, 18, f, 5)
    for i in range(7): x = -80 + i * 200; f = misch((70, 34, 96), (120, 60, 130), (i % 3) / 3); h = 700 + (i % 3) * 50; p.kreis(x, h, 74, f, 0, glatt=True); p.rechteck(x - 100, h + 66, 200, 500, f, 80, 0, glatt=True)
def bg_strasse(p):
    _wand(p, (108, 186, 246), (206, 234, 250), 900); p.schein(860, 170, 300, WEISS, .7); p.kreis(860, 170, 90, SENF, 8)
    for x, y, s in ((200, 190, 1), (560, 330, .7), (1050, 420, .8)):
        with p.bei(x, y, 0, s): p.kurve('M-130 40 C-190 40 -180 -40 -110 -36 C-96 -110 20 -116 44 -52 C120 -80 170 40 100 40 Z', WEISS)
    r = random.Random(5)
    for i in range(9): x = -120 + i * 165; h = r.randint(200, 420); p.rechteck(x, 900 - h, 150, h, (FLIEDER, KORALLE, SENF, MINT)[i % 4], 6); [p.rechteck(x + 22 + a * 60, 930 - h + b * 80, 40, 48, CREME, 4, 5) for a in range(2) for b in range(int(h / 90))]
    p.rechteck(-220, 880, 1520, 60, (120, 190, 110), 0); p.rechteck(-220, 940, 1520, 1200, (104, 100, 122), 0); [p.viel([(x, 1090), (x + 130, 1090), (x + 110, 1116), (x - 20, 1116)], CREME, 0) for x in range(-200, 1300, 260)]
def bg_sofa(p):
    _wand(p, (96, 150, 150), (150, 196, 180), 1130, (150, 100, 80)); p.rechteck(120, 130, 330, 260, CREME, 10, 12); berg(p, 285, 280, .7); p.linie([(900, 1130), (900, 420)], 14, INK); p.schein(900, 420, 340, SENF, .5); p.viel([(800, 430), (860, 260), (940, 260), (1000, 430)], SENF)
    p.rechteck(40, 700, 1000, 420, (190, 74, 82), 80); p.rechteck(-20, 840, 180, 330, (170, 60, 72), 60); p.rechteck(920, 840, 180, 330, (170, 60, 72), 60); p.rechteck(140, 960, 800, 180, (214, 92, 98), 50)
def _strahlen(p, a, b, x=540, y=820):
    _wand(p, a, a); [p.viel([(x, y)] + [(x + 2200 * math.cos(math.radians(w + d)), y + 2200 * math.sin(math.radians(w + d))) for d in (0, 11)], b, 0, glatt=True) for w in range(0, 360, 22)]; p.schein(x, y, 700, WEISS, .22)
def bg_mint(p): _strahlen(p, (78, 180, 158), (98, 200, 174))
def bg_senf(p): _strahlen(p, (244, 172, 52), (252, 190, 78))
def bg_pflaume(p): _strahlen(p, (74, 42, 104), (90, 54, 122))
def bg_koralle(p): _strahlen(p, (230, 84, 82), (242, 104, 98))
_bg = {}
def hintergrund(name):
    if name not in _bg:
        fl = skia.Surface(1400, 2300); c = fl.getCanvas(); c.translate(160, 190); globals()['bg_' + name](Stift(c)); _bg[name] = fl.makeImageSnapshot()
    return _bg[name]
