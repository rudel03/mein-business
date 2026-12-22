"""pe001 – Crush: die Nachfrage zählt. Eine Funktion pro Einstellung; PLAN = (Beat, Wort im Beat, Einstellung)."""
import math
from malen import *
PLAN = [('cafe', 0, 'cafe_satz'), ('cafe', 5, 'cafe_crush'), ('cafe', 7, 'schnell'), ('me', 0, 'ich_liebe'), ('me', 5, 'scheinwerfer'), ('interview', 0, 'arbeit'), ('interview', 7, 'verhoer'),
        ('crack', 0, 'klappe'), ('crack', 5, 'waechter'), ('crack', 8, 'liste'), ('crack', 14, 'waechter_nah'), ('lab', 0, 'labor'), ('lab', 5, 'fast400'), ('lab', 12, 'viele_fragen'), ('lab', 20, 'kaum'),
        ('result', 0, 'messer'), ('result', 6, 'ahnungslos'), ('hook', 0, 'sorten'), ('hook', 8, 'angel'), ('hook', 14, 'aufzug'), ('deeper', 0, 'nachfrage'), ('deeper', 7, 'tor'),
        ('room', 0, 'raum'), ('room', 6, 'speeddate'), ('room', 13, 'weniger'), ('answer', 0, 'stille'), ('answer', 8, 'gehen'), ('loop', 0, 'cafe_ende'), ('loop', 6, 'du_dran'), ('loop', 10, 'kommentar')]
def kamera(bg, z0=1.02, z1=1.1, fx=540, fy=760, ton=()):
    def w(f): f.kamera = (bg, z0, z1, fx, fy); f.ton = list(ton); return f
    return w

def zu_zweit(p, S, du, sie, bl=None, tassen=True):
    person(p, 285, 850, 1.12, DU, S.T, **du); person(p, 800, 850, 1.12, SCHWARM, S.T, saat=2, **sie); tisch(p)
    if tassen: tasse(p, 440, 1130, .8, S.T); tasse(p, 650, 1130, .8, S.T + 1)

@kamera('cafe', 1.0, 1.08, ton=[('plopp', .12, .14)])
def cafe_satz(p, S):
    zu_zweit(p, S, dict(mimik='froh', blick=(1, 0), lh=(-90, 290), rh=(110, 290)), dict(mimik='strahlt', blick=(-1, 0), mund=S.m, lh=(-150, 190 + 20 * math.sin(S.T * 7)), rh=(120, 290)))
    k = .75 + .25 * feder(S.t, .02); blase(p, 560, 330, 560, 330, (745, 560), k); berg(p, 560, 340, 1.05 * k, S.T)
@kamera('cafe', 1.25, 1.36, 800, 700)
def cafe_crush(p, S):
    zu_zweit(p, S, dict(mimik='froh', blick=(1, 0)), dict(mimik='strahlt', blick=(-.6, 0), mund=S.m, lh=(-150, 170), rh=(110, 280)))
    for i in range(4): k = (S.t * .7 + i * .25) % 1; herz(p, 600 + i * 120 + 16 * math.sin(S.T * 3 + i), 560 - 300 * k, 26 + 8 * (i % 2), a=1 - k)
@kamera('senf', 1.0, 1.16, 540, 720, ton=[('tick', .1 + i * .28, .16) for i in range(6)])
def schnell(p, S):
    k = klemm(S.t / S.d); q = skia.Path(); q.moveTo(540, 700); q.arcTo(skia.Rect.MakeLTRB(80, 240, 1000, 1160), -90, 359.9 * (1 - k), False); q.close(); p.kreis(540, 700, 480, CREME, 12); p.form(q, KORALLE, 0)
    person(p, 540, 900, 1.7, DU, S.T, 'schock', blick=(math.sin(S.T * 9), 0), lh=(-150, 60), rh=(150, 60))
    for i in range(3): u = (S.t * 1.1 + i * .33) % 1; p.kurve(f'M{330+i*210} {470+u*170} Q{310+i*210} {510+u*170} {330+i*210} {516+u*170} Q{350+i*210} {510+u*170} {330+i*210} {470+u*170} Z', HIMMEL, 5, a=1 - u)
@kamera('cafe', 1.12, 1.22, 340, 740, ton=[('plopp', 0, .12)])
def ich_liebe(p, S):
    zu_zweit(p, S, dict(mimik='strahlt', blick=(0, -.4), mund=S.m, lh=(-30, 130), rh=(150, 120)), dict(mimik='genervt' if S.t > 1 else 'froh', blick=(-1, 0)))
    blase(p, 480, 340, 480, 260, (330, 560), .7 + .3 * feder(S.t, 0)); p.text(480, 340, 'ME! ME!', 128, KORALLE, rand=0)
@kamera('cafe', 1.02, 1.12, 420, 740, ton=[('klack', .0, .3), ('abwaerts', .25, .08)])
def scheinwerfer(p, S):
    zu_zweit(p, S, dict(mimik='stolz', blick=(0, -.6), mund=S.m * .7, lh=(-190, 60), rh=(190, 60)), dict(mimik='genervt', blick=(-1, -.2)))
    a = .72 * weich(S.t, 0, .12); q = skia.Path(); q.addRect(skia.Rect.MakeLTRB(-300, -300, 1500, 2300)); u = skia.Path(); u.moveTo(200, -300); u.lineTo(370, -300); u.lineTo(640, 1230); u.lineTo(-70, 1230); u.close(); p.form(skia.Op(q, u, skia.PathOp.kDifference_PathOp), (20, 8, 34), 0, a=a, glatt=True); p.schein(285, 600, 420, SENF, .3)
    etikett(p, 290, 330, 'THE ME SHOW', 84, SENF, k=feder(S.t, .2))
@kamera('cafe', 1.02, 1.1, ton=[('plopp', 0, .12)])
def arbeit(p, S):
    zu_zweit(p, S, dict(mimik='cool', blick=(1, 0), mund=S.m, rh=(170, 150)), dict(mimik='muede', blick=(-1, .3), lh=(-60, -20), rh=(120, 290)))
    blase(p, 500, 340, 520, 260, (340, 560), .7 + .3 * feder(S.t, 0)); p.rechteck(400, 300, 200, 130, (140, 88, 60), 16, 9); p.rechteck(455, 268, 90, 40, None, 12, 10); p.linie([(400, 356), (600, 356)], 8, INK); p.kreis(500, 358, 14, SENF, 5); frage(p, 680, 345, 130, KORALLE)
@kamera('buero', 1.0, 1.1, 540, 700, ton=[('stempel', .55, .22)])
def verhoer(p, S):
    person(p, 800, 930, .9, SCHWARM, S.T, 'schock', blick=(-1, 0), lh=(-60, 260), rh=(60, 260), saat=2); person(p, 310, 800, 1.15, dict(DU, kapuze=False, schlips=True, top=(66, 74, 110), brille=True), S.T, 'genervt', blick=(1, .2), mund=S.m * .6, lh=(-20, 270), rh=(150, 230))
    p.rechteck(-60, 1130, 1200, 60, HOLZ, 12); p.rechteck(-20, 1190, 1120, 700, dunkel(HOLZ), 0); p.viel([(400, 1000), (560, 980), (580, 1130), (410, 1130)], CREME, 7); [p.linie([(430, 1030 + i * 26), (540, 1020 + i * 26)], 6, (150, 140, 160)) for i in range(4)]
    etikett(p, 560, 340, 'JOB INTERVIEW', 104, ROT, WEISS, -5, feder(S.t, .5, .25))
@kamera('pflaume', 1.0, 1.5, 540, 600, ton=[('knarz', .5, .12), ('freude', 1.0, .06)])
def klappe(p, S):
    k = feder(S.t, .45, .55); person(p, 540, 1010, 2.0, SCHWARM, S.T, 'neugier' if S.t > .4 else 'froh', blick=(0, -1 if S.t > .4 else 0), klappe=max(0, k), lh=None, rh=None, saat=2)
    if k > .3: p.kreis(520, 560, 30 * min(1, k), WACHE['haut'], 7); p.kurve('M478 552 C470 506 570 506 562 552 Z', (54, 76, 150), 7); p.kreis(510, 560, 4, INK, 0); p.kreis(532, 560, 4, INK, 0)

def schranke(p, k, x=250, y=1010):
    with p.bei(x, y, -78 * k): 
        p.rechteck(-60, -26, 800, 52, WEISS, 20, 9); p.c.save(); q = skia.Path(); q.addRoundRect(skia.Rect.MakeXYWH(-56, -22, 792, 44), 16, 16); p.c.clipPath(q); [p.viel([(i * 120, -30), (i * 120 + 60, -30), (i * 120 + 30, 30), (i * 120 - 30, 30)], ROT, 0) for i in range(7)]; p.c.restore()
    p.rechteck(x - 50, y - 60, 100, 260, SENF, 16, 9); p.kreis(x, y, 24, INK, 0)
@kamera('kopf', 1.0, 1.12, 560, 860, ton=[('plopp', 0, .12)])
def waechter(p, S):
    p.rechteck(330, 560, 420, 560, (74, 24, 66), 200, 12); p.schein(540, 760, 260, SENF, .35); person(p, 560, 860, .82, WACHE, S.T, 'genervt', blick=(0, 0), lh=(-60, 200), rh=(60, 200), beine=0); schranke(p, 0)
@kamera('kopf', 1.05, 1.3, 540, 800, ton=[('tasten', 0, .08), ('ding', 1.1, .06)])
def liste(p, S):
    person(p, 540, 800, 1.0, WACHE, S.T, 'neugier', blick=(0, 1), lh=(-190, 230), rh=(200, 210))
    with p.bei(540, 1000, -3): p.rechteck(-230, -170, 460, 420, HOLZ, 22, 10); p.rechteck(-200, -130, 400, 360, CREME, 8, 6, glatt=True); p.rechteck(-70, -196, 140, 56, (150, 150, 170), 12, 7); p.rechteck(-170, -40, 84, 84, WEISS, 10, 8); p.text(60, 4, 'LISTENING?', 64, INK); [p.linie([(-160, 100 + i * 50), (150 - i * 60, 100 + i * 50)], 9, (206, 196, 190)) for i in range(2)]
@kamera('kopf', 1.1, 1.42, 540, 760)
def waechter_nah(p, S): p.schein(540, 700, 600, SENF, .35); person(p, 540, 960, 2.0, WACHE, S.T, 'genervt', blick=(0, .1), mund=S.m, lh=(-140, 260), rh=(60, 30), neig=-3)
FORSCH = [dict(top=WEISS, haut=(158, 104, 78), haar=(36, 24, 34), frisur='dutt', brille=True, kittel=MINT), dict(top=WEISS, haut=(255, 226, 200), haar=(120, 120, 134), frisur='kurz', kittel=HIMMEL)]
@kamera('labor', 1.02, 1.1)
def labor(p, S):
    person(p, 310, 850, 1.1, FORSCH[0], S.T, 'neugier', blick=(1, 0), rh=(140, 180), lh=(40, 200)); person(p, 790, 850, 1.1, FORSCH[1], S.T, 'cool', blick=(-1, 0), saat=3, lh=(-120, 160)); p.rechteck(330, 960, 180, 230, HOLZ, 12, 8, ); p.rechteck(346, 985, 148, 190, CREME, 6, 5); [p.linie([(366, 1020 + i * 34), (470 - i * 12, 1020 + i * 34)], 7, (150, 140, 160)) for i in range(4)]; tisch(p, 1180, (120, 170, 180))
    etikett(p, 540, 330, 'HARVARD TEAM, 2017', 88, SENF, k=feder(S.t, .1))
@kamera('mint', 1.25, 1.0, 540, 700, ton=[('tasten', 0, .07)])
def fast400(p, S):
    n = 0
    for r in range(8):
        for q in range(6):
            i = r * 6 + q; k = feder(S.t, .012 * i, .2); x, y = 110 + q * 172, 230 + r * 132
            if k > 0: w = GAESTE[(i * 5 + r) % 6]; [person(p, x, y + 60, .4 * k, w, S.T, ('froh', 'neugier', 'strahlt')[i % 3], blick=((-1) ** q, 0), lh=None, rh=None, koerper=False, saat=i)]
    etikett(p, 540, 690, '398 PEOPLE', 150, CREME, k=feder(S.t, .35))
def duo(p, S, w1, w2, m1, m2, **k): person(p, 285, 900, 1.12, w1, S.T, m1, blick=(1, 0), mund=S.m, rh=(160, 170), **k); person(p, 800, 900, 1.12, w2, S.T, m2, blick=(-1, 0), saat=2); tisch(p, 1210, (120, 170, 180))
@kamera('labor', 1.0, 1.08, ton=[('plopp', i * .24, .1) for i in range(9)])
def viele_fragen(p, S):
    duo(p, S, GAESTE[1], GAESTE[0], 'strahlt', 'froh')
    for i in range(9): 
        k = feder(S.t, i * .24, .25)
        if k > 0: x, y = 330 + (i % 3) * 200 + (i // 3) * 30, 560 - (i // 3) * 140; p.kreis(x, y, 62 * k, WEISS, 8, glatt=True); frage(p, x, y, 84 * k, (KORALLE, SENF, MINT)[i % 3])
    etikett(p, 540, 1130, '9 OR MORE', 84, SENF, k=feder(S.t, .6))
@kamera('labor', 1.05, 1.14)
def kaum(p, S):
    duo(p, S, GAESTE[2], GAESTE[4], 'muede', 'genervt'); p.kreis(540, 560 + 8 * math.sin(S.T * 2), 58, WEISS, 8, glatt=True); frage(p, 540, 560 + 8 * math.sin(S.T * 2), 78, (170, 160, 180)); etikett(p, 540, 1130, '4 AT MOST', 84, k=feder(S.t, .2))
@kamera('koralle', 1.0, 1.08, ton=[('aufwaerts', .15, .08), ('ding', 1.15, .07)])
def messer(p, S):
    for x, z, w, txt, mi in ((300, 5.79, GAESTE[1], 'MANY QUESTIONS', 'strahlt'), (780, 5.31, GAESTE[2], 'FEW QUESTIONS', 'froh')):
        k = weich(S.t, .1, 1.0); h = 690 * z / 7 * k; p.rechteck(x - 90, 440, 180, 690, (255, 226, 214), 60, 10); p.c.save(); q = skia.Path(); q.addRoundRect(skia.Rect.MakeXYWH(x - 84, 446, 168, 678), 54, 54); p.c.clipPath(q); p.rechteck(x - 90, 1130 - h, 180, h + 20, SENF if z > 5.5 else FLIEDER, 0, 8); p.c.restore()
        person(p, x, 1130 - h + 20, .74, w, S.T, mi, lh=None, rh=None, koerper=False, saat=x); p.text(x, 1040, f'{z*k:.1f}', 110, INK); etikett(p, x, 1215, txt, 58, dreh=0)
    p.text(540, 200, 'LIKED BY THEIR PARTNER (1 TO 7)', 60, WEISS, rand=8)
@kamera('labor', 1.05, 1.16, ton=[('plopp', .5, .1)])
def ahnungslos(p, S):
    person(p, 330, 900, 1.3, GAESTE[1], S.T, 'neugier', blick=(-1, -.3), mund=S.m * .5, lh=(-230, 60), rh=(210, 70)); person(p, 850, 960, 1.0, GAESTE[0], S.T, 'verliebt', blick=(-1, -.2), saat=2, lh=(-30, 120), rh=(30, 120)); 
    for i in range(6): k = (S.t * .55 + i / 6) % 1; herz(p, 760 + 60 * math.sin(i * 2.1 + S.T), 760 - 480 * k, 34 + 14 * (i % 3), a=1 - k * k)
    tisch(p, 1210, (120, 170, 180)); etikett(p, 330, 330, 'NO IDEA', 96, k=feder(S.t, .35))
@kamera('pflaume', 1.0, 1.12, ton=[('ding', 1.2, .08)])
def sorten(p, S):
    g = feder(S.t, 1.0, .4)
    for i, (x, y) in enumerate(((210, 420), (870, 400), (190, 980), (890, 980), (540, 260))): frage(p, x, y + 14 * math.sin(S.T * 2 + i), 210, misch((150, 120, 180), PFLAUME, .5 * klemm(g)), dreh=(-14, 12, 10, -12, 0)[i])
    p.schein(540, 700, 480 * klemm(g), SENF, .7); frage(p, 540, 690, 470 + 130 * g, SENF, 4 * math.sin(S.T * 2))
    if g > 0: etikett(p, 540, 1160, 'FOLLOW-UP', 120, CREME, k=g)
@kamera('cafe', 1.0, 1.14, 540, 700, ton=[('zisch', .1, .12), ('klack', .75, .25)])
def angel(p, S):
    k = weich(S.t, .15, .5); zieh = weich(S.t, .85, .7); person(p, 230, 980, 1.05, DU, S.T, 'neugier', blick=(.8, -.8), mund=S.m * .5, lh=(80, 60), rh=(150, 20)); x, y = zw(840, 640, zieh), zw(480, 620, zieh)
    sp = (560, 250); p.linie([(390, 990), (450, 640), sp], 16, HOLZ, 6); hx, hy = zw(560, x - 262, k), zw(300, y - 70, k); p.linie([sp, ((sp[0] + hx) / 2, max(sp[1], hy) + 70 * (1 - k)), (hx, hy)], 5, WEISS)
    blase(p, x, y, 440, 200, (x + 160, y + 190), 1); p.text(x, y, 'CLIMBING', 110, INK); p.kurve(f'M{hx} {hy} L{hx} {hy+70} C{hx} {hy+130} {hx-70} {hy+120} {hx-62} {hy+66}', None, 16); p.linie([(hx, hy), (hx, hy + 66)], 7, (200, 205, 220)); tisch(p, 1230)
@kamera('pflaume', 1.0, 1.06, ton=[('abwaerts', .15, .09), ('ding', 1.2, .08)])
def aufzug(p, S):
    k = weich(S.t, .1, max(.6, min(1.0, S.d * .6))); v = 620 * k
    for i, (txt, f) in enumerate((('WHAT?', HIMMEL), ('HOW WAS IT?', FLIEDER), ('SCARIEST PART?', KORALLE), ('', SENF))): y = 260 + i * 620 - v; p.rechteck(-60, y, 1200, 596, dunkel(f, .12 + .1 * i), 0, 12); p.rechteck(-60, y + 596, 1200, 24, INK, 0, 0); p.text(740, y + 170, txt, 100, WEISS, rand=9, a=klemm((1300 - y - 170) / 90))
    p.rechteck(120, 60, 300, 1800, dunkel(PFLAUME, .5), 0, 10); y = 720; p.linie([(270, 0), (270, y - 270)], 10, INK); p.rechteck(140, y - 270, 260, 480, SENF, 20, 10); p.rechteck(162, y - 246, 216, 430, (255, 236, 190), 12, 6); p.c.save(); p.c.clipRect(skia.Rect.MakeXYWH(165, y - 243, 210, 424)); person(p, 270, y + 10, .72, DU, S.T, 'neugier', blick=(0, .8)); p.c.restore(); p.linie([(270, y - 246), (270, y + 184)], 4, INK, a=.4)
@kamera('cafe', 1.05, 1.2, ton=[('plopp', 0, .1), ('freude', 1.7, .07)])
def nachfrage(p, S):
    an = weich(S.t, S.w(3), .3); zu_zweit(p, S, dict(mimik='neugier', blick=(1, 0), mund=S.m, lh=(-30, 210), rh=(150, 220), neig=6), dict(mimik='strahlt' if an > .5 else 'neugier', blick=(-1, 0), lh=(-60 - 60 * an, 250 - 90 * an), rh=(110 + 60 * an, 280 - 160 * an)))
    p.schein(800, 680, 420, SENF, .5 * an); blase(p, 420, 330, 560, 270, (330, 560), .7 + .3 * feder(S.t, 0)); berg(p, 350, 345, .72, S.T); frage(p, 585, 335, 170, KORALLE, 6 * math.sin(S.T * 5))
@kamera('kopf', 1.0, 1.25, 560, 800, ton=[('knarz', .1, .1), ('freude', .5, .08)])
def tor(p, S):
    k = feder(S.t, .1, .6); p.rechteck(330, 560, 420, 560, (74, 24, 66), 200, 12); p.schein(540, 800, 200 + 620 * k, SENF, .45 + .4 * klemm(k)); person(p, 740, 860, .82, WACHE, S.T, 'strahlt', blick=(-.5, 0), lh=(-60, 200), rh=(150, -190 * k), beine=0); schranke(p, k, 230)
    [herz(p, 420 + (i - 2) * 62, 1040 - 420 * klemm((S.t - .3 - i * .08) / 1.3), 40, a=klemm((S.t - .3 - i * .08) * 5) * (1 - klemm((S.t - .3 - i * .08) / 1.3) ** 3)) for i in range(5)]
@kamera('party', 1.0, 1.1, ton=[('plopp', i * .22, .09) for i in range(6)])
def raum(p, S):
    for i, x in enumerate((120, 400, 690, 960)): person(p, x, 700 + (i % 2) * 40, .72, GAESTE[i], S.T, 'neugier', blick=((540 - x) / 500, .5), saat=i)
    a = math.sin(S.T * 6); person(p, 540 + 160 * math.sin(S.T * 2.2), 960, 1.15, DU, S.T, 'strahlt', blick=(a, 0), mund=S.m, lh=(-230, -10 + 60 * a), rh=(230, -10 - 60 * a))
    for i in range(7): k = (S.t * 1.0 + i / 7) % 1; w = math.pi * (1.1 + .8 * ((i * 3) % 7) / 6); herz(p, 540 + math.cos(w) * (230 + 380 * k), 860 + math.sin(w) * (230 + 380 * k), 38, a=klemm(6 * k) * klemm(3 - 3 * k))
@kamera('party', 1.0, 1.12, ton=[('plopp', .3 + i * .3, .09) for i in range(4)])
def speeddate(p, S):
    for i, x in enumerate((180, 540, 900)): k = klemm(S.t * 1.2 - i * .4); person(p, x, 660, .82, GAESTE[(1, 3, 0)[i]], S.T, 'neugier' if S.t < 1.3 + i * .15 else 'genervt', blick=(0, .8), saat=i, lh=(-60, 250), rh=(60, 250))
    p.rechteck(-100, 880, 1280, 40, HOLZ, 12); p.rechteck(-80, 920, 1240, 420, dunkel(FLIEDER, .35), 6); [p.linie([(x, 930), (x, 1330)], 7, INK) for x in (360, 720)]
    person(p, 540, 1130, 1.0, DU, S.T, 'verliebt', blick=(math.sin(S.T * 5), -.8), lh=(-240, -60), rh=(240, -60))
    for i, x in enumerate((180, 540, 900)): k = feder(S.t, .3 + i * .3, .4); etikett(p, x, 845, 'YOU!', 62 , KORALLE, WEISS, -4, max(0, k))
    etikett(p, 540, 250, 'SPEED DATING, 2007', 80, SENF, k=feder(S.t, .05))
@kamera('party', 1.05, 1.18, 540, 800, ton=[('abwaerts', .05, .1)])
def weniger(p, S):
    for i, x in enumerate((130, 380, 700, 950)): person(p, x, 700, .78, GAESTE[(1, 3, 0, 4)[i]], S.T, 'genervt', blick=(-1 if x < 540 else 1, -.2), saat=i, neig=-8 if x < 540 else 8, lh=(70, 150), rh=(-70, 170))
    person(p, 540, 990, 1.1, DU, S.T, 'traurig', blick=(0, .7), lh=(-130, 290), rh=(130, 290)); herz(p, 540, zw(560, 640, weich(S.t, 0, .8)), 90, (130, 110, 150), 14 * weich(S.t, .1)); p.linie([(540, 580), (520, 620), (556, 650), (534, 700)], 9, INK); etikett(p, 540, 300, 'WANTED LESS', 110, k=feder(S.t, .1))
@kamera('cafe', 1.0, 1.1, ton=[('tick', .3 + i * .5, .14) for i in range(5)])
def stille(p, S):
    zu_zweit(p, S, dict(mimik='traurig', blick=(1, .2), mund=0), dict(mimik='muede', blick=(-.1, 1), lh=(-50, 190), rh=(60, 230)))
    p.rechteck(726, 1000, 90, 150, INK, 14, 8); p.schein(770, 960, 130, HIMMEL, .5)
    blase(p, 640, 340, 330, 210, (760, 545), .7 + .3 * feder(S.t, 0)); [p.kreis(560 + i * 80, 340 - 14 * max(0, math.sin(S.T * 5 - i * .8)), 20, (180, 172, 190), 0) for i in range(3)]
@kamera('cafe', 1.0, 1.08, 420, 800, ton=[('papier', .2, .12)])
def gehen(p, S):
    x = 400 - 240 * S.t; person(p, x, 800, 1.1, DU, S.T, 'stolz', blick=(-1, 0), lh=(-170, 30 + 14 * math.sin(S.T * 9)), rh=(120, 290), beine=S.T * 5)
    person(p, 800, 850, 1.12, SCHWARM, S.T, 'muede', blick=(0, 1), lh=(-50, 190), rh=(60, 230), saat=2); p.rechteck(760, 1000, 90, 150, INK, 14, 8); tisch(p); tasse(p, 440, 1130, .8, S.T)
    etikett(p, 400, 330, 'THAT\'S AN ANSWER', 88, MINT, k=feder(S.t, .15))
@kamera('cafe', 1.0, 1.08, ton=[('plopp', .3, .12)])
def cafe_ende(p, S):
    zu_zweit(p, S, dict(mimik='neugier', blick=(1, 0)), dict(mimik='strahlt', blick=(-1, 0), mund=S.m, lh=(-150, 190 + 20 * math.sin(S.T * 7)), rh=(120, 290)))
    k = .75 + .25 * feder(S.t, .3); blase(p, 560, 330, 560, 330, (745, 560), k); berg(p, 560, 340, 1.05 * k, S.T)
@kamera('cafe', 1.1, 1.25, 540, 700)
def du_dran(p, S): person(p, 540, 960, 1.75, SCHWARM, S.T, 'neugier', blick=(0, 0), mund=S.m, lh=(-40, 160), rh=(100, 90), saat=2); p.schein(540, 700, 700, SENF, .15)
@kamera('mint', 1.0, 1.08, ton=[('plopp', 0, .14), ('tasten', .15, .06)])
def kommentar(p, S):
    person(p, 300, 1010, 1.0, DU, S.T, 'strahlt', blick=(.8, -.8), lh=(-140, 250), rh=(170, -60)); person(p, 810, 1010, 1.0, SCHWARM, S.T, 'strahlt', blick=(-.8, -.8), saat=2, lh=(-170, -60))
    blase(p, 540, 450, 820, 330, (300, 700), .8 + .2 * feder(S.t, 0)); p.rechteck(200, 390, 680, 120, (240, 234, 244), 40, 6, glatt=True); p.linie([(250, 420), (250, 480)], 9, INK, a=1 if math.sin(S.T * 9) > 0 else .05); p.text(550, 450, 'YOUR REPLY', 70, (170, 160, 180))
