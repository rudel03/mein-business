"""pe002 – Respekt: der Warnsatz, der nach hinten losgeht. PLAN = (Beat, Wort im Beat, Einstellung)."""
import math
from malen import *
from pe001 import kamera, FORSCH
PLAN = [('party', 0, 'runde'), ('party', 5, 'mund_auf'), ('party', 7, 'stopp'), ('party', 8, 'aufgeblasen'), ('late', 0, 'zu_spaet'), ('late', 2, 'popcorn'), ('crack', 0, 'klappe'), ('crack', 4, 'buero_klein'), ('crack', 11, 'stapel'), ('crack', 15, 'leer'), ('crack', 18, 'uebergabe'),
        ('proof', 0, 'lupe'), ('proof', 5, 'beweise'), ('lab', 0, 'labor'), ('lab', 3, 'zwei_kabinen'), ('lab', 11, 'zeiger'), ('lazy', 0, 'sofa'), ('lazy', 9, 'hilft_nicht'), ('lazy', 12, 'daumen'),
        ('sign', 0, 'schild'), ('sign', 9, 'pfeil'), ('sign', 12, 'zeigt_auf_dich'), ('delete', 0, 'haendedruck'), ('delete', 9, 'loeschen'), ('marathon', 0, 'laufen'), ('marathon', 4, 'weinen'), ('marathon', 9, 'kein_etikett'), ('marathon', 12, 'frag_sie'),
        ('needy', 0, 'bitte'), ('needy', 7, 'folgen'), ('needy', 9, 'erwischt'), ('needy', 10, 'kommentar')]
ARR = 'ARROGANT'
def gruppe(p, S, mimik, blick=(0, .3), y=760, n=4, **k):
    for i, x in enumerate((110, 400, 690, 980)[:n]): person(p, x, y + (i % 2) * 40, .84, GAESTE[(1, 0, 3, 4)[i]], S.T, mimik, blick=(blick[0] or (540 - x) / 500, blick[1]), saat=i, **k)
def becher(p, x, y): p.viel([(x - 34, y - 50), (x + 34, y - 50), (x + 24, y + 50), (x - 24, y + 50)], ROT, 8); p.oval(x, y - 50, 34, 9, CREME, 6)

@kamera('party', 1.0, 1.1, ton=[('plopp', .05, .12)])
def runde(p, S):
    gruppe(p, S, 'froh'); person(p, 540, 960, 1.25, DU, S.T, 'cool', blick=(0, 0), mund=S.m, lh=(-190, 40), rh=(170, 150)); becher(p, 752, 1130); blase(p, 560, 330, 840, 200, (560, 610), .75 + .25 * feder(S.t, .02)); p.text(560, 330, 'I DON\'T WANT TO SOUND...', 76, INK)
@kamera('party', 1.35, 1.6, 540, 760)
def mund_auf(p, S): gruppe(p, S, 'neugier'); person(p, 540, 960, 1.25, DU, S.T, 'stolz', blick=(.3, -.3), mund=S.m, lh=(-190, 40), rh=(170, 150)); becher(p, 752, 1130)
@kamera('koralle', 1.0, 1.05, ton=[('stempel', 0, .35)])
def stopp(p, S):
    k = feder(S.t, 0, .2)
    with p.bei(540, 740, 0, .6 + .4 * k):
        p.viel([(math.cos(math.radians(22.5 + 45 * i)) * 430, math.sin(math.radians(22.5 + 45 * i)) * 430) for i in range(8)], WEISS, 14); p.viel([(math.cos(math.radians(22.5 + 45 * i)) * 385, math.sin(math.radians(22.5 + 45 * i)) * 385) for i in range(8)], ROT, 0); p.text(0, 0, 'STOP', 330, WEISS)
@kamera('party', 1.0, 1.1, ton=[('aufwaerts', .3, .1), ('ding', 1.3, .07)])
def aufgeblasen(p, S):
    gruppe(p, S, 'genervt'); k = weich(S.t, .3, 1.2); person(p, 540, 1100, 1.15, DU, S.T, 'stolz', blick=(0, -.4), kopf=1 + .75 * k, lh=(-150, 280), rh=(150, 280)); y = 1100 - 1.15 * 283 * (1 + .75 * k); s = .7 + .6 * k
    with p.bei(540, y + 14, 2 * math.sin(S.T * 3), s): p.viel([(-120, 0), (-140, -130), (-66, -60), (0, -160), (66, -60), (140, -130), (120, 0)], SENF, 9); p.rechteck(-124, -12, 248, 42, SENF, 8, 9); [p.kreis(x, 9, 11, f, 5) for x, f in ((-70, KORALLE), (0, MINT), (70, KORALLE))]
    etikett(p, 540, 1190, 'MORE ARROGANT', 96, ROT, WEISS, k=feder(S.t, 1.1))
@kamera('party', 1.1, 1.25, 540, 660, ton=[('rums', 0, .25)])
def zu_spaet(p, S): gruppe(p, S, 'genervt', (0, .0)); p.form(_dunkel(), INK, 0, a=.28, glatt=True)
def _dunkel(): q = skia.Path(); q.addRect(skia.Rect.MakeLTRB(-400, -400, 1500, 2400)); return q
@kamera('party', 1.0, 1.1, ton=[('klack', i * .3, .18) for i in range(5)])
def popcorn(p, S):
    for i, x in enumerate((230, 560, 880)):
        a = max(0, math.sin(S.T * 6 + i * 2)); person(p, x, 800, 1.05, GAESTE[(1, 0, 4)[i]], S.T, 'neugier', blick=(math.sin(S.T * 1.5) * .3, 0), mund=.6 * a, saat=i, lh=(-50, 260), rh=(60 - 20 * a, 240 - 260 * a))
        p.viel([(x - 95, 1000), (x + 75, 1000), (x + 55, 1210), (x - 75, 1210)], ROT, 9); [p.viel([(x - 60 + j * 54, 1005), (x - 34 + j * 54, 1005), (x - 34 + j * 44, 1205), (x - 54 + j * 44, 1205)], WEISS, 0) for j in range(3)]; [p.kreis(x - 80 + j * 30, 992 - (j % 2) * 18, 24, (255, 240, 190), 6) for j in range(6)]
@kamera('pflaume', 1.0, 1.5, 540, 600, ton=[('knarz', .35, .12), ('freude', .8, .06)])
def klappe(p, S):
    k = max(0, feder(S.t, .35, .5)); person(p, 540, 1010, 2.0, GAESTE[2], S.T, 'neugier' if S.t > .3 else 'genervt', blick=(0, -1 if S.t > .3 else 0), klappe=k, saat=2)
    if k > .3: p.kreis(560, 560, 30 * min(1, k), WACHE['haut'], 7); p.kurve('M518 552 C510 506 610 506 602 552 Z', (54, 76, 150), 7); p.kreis(550, 560, 4, INK, 0); p.kreis(572, 560, 4, INK, 0)

def pult(p): p.rechteck(-60, 1120, 1200, 60, HOLZ, 12); p.rechteck(-60, 1180, 1200, 1000, dunkel(HOLZ, .3), 0)
def stapel_karten(p, x, y, n, T=0): [p.rechteck(x - 130 + 5 * math.sin(i * 2.3), y - 26 * i - 30, 260, 34, (WEISS, SENF, KORALLE, MINT)[i % 4], 6, 6) for i in range(n)]
@kamera('kopf', 1.0, 1.12, 540, 850, ton=[('plopp', .2, .1)])
def buero_klein(p, S): person(p, 480, 900, 1.05, WACHE, S.T, 'genervt', blick=(.2, 0), lh=(-120, 210), rh=(140, 200)); pult(p); stapel_karten(p, 830, 1120, 9); p.kreis(200, 1080, 40, SENF, 8); p.rechteck(180, 1000, 40, 60, HOLZ, 8, 7)
@kamera('kopf', 1.1, 1.22, 700, 900, ton=[('papier', .1, .14), ('papier', .5, .14)])
def stapel(p, S):
    person(p, 420, 900, 1.05, WACHE, S.T, 'neugier', blick=(1, .5), lh=(-120, 210), rh=(230, 60)); pult(p); stapel_karten(p, 780, 1120, 9)
    for i, (t, f) in enumerate((('FUNNY', MINT), ('SMART', HIMMEL), ('LAZY', FLIEDER))): k = feder(S.t, .1 + i * .22); etikett(p, 780, 820 - i * 135, t, 84, f, INK, (-5, 4, -3)[i], k)
@kamera('kopf', 1.0, 1.1, ton=[('papier', .05, .15)])
def leer(p, S): person(p, 200, 930, .9, WACHE, S.T, 'neugier', blick=(1, -.2), rh=(170, 20), lh=(-100, 220)); pult(p); karte(p, 660, 800, 1.15 * (.8 + .2 * feder(S.t, 0)), DU, S.T, dreh=3); [frage(p, 660 + i * 78, 984, 74, (170, 160, 180), a=.8) for i in (-1, 0, 1)]
@kamera('kopf', 1.02, 1.14, 600, 860, ton=[('zisch', .1, .12), ('stempel', .95, .4)])
def uebergabe(p, S):
    k = weich(S.t, .1, .55); an = feder(S.t, .9, .2); person(p, 200, 930, .9, WACHE, S.T, 'genervt' if an < .5 else 'stolz', blick=(1, -.1), rh=(170, 20), lh=(-100, 220)); pult(p); karte(p, 660, 800, 1.15, DU, S.T, ARR if an > 0 else '', 3, k=max(.01, an))
    hx, hy = zw(1250, 730, k) + 520 * weich(S.t, 1.15, .4), zw(760, 985, k)
    p.linie([(hx + 700, hy - 160), (hx + 110, hy + 30)], 150, KORALLE, 10); p.kreis(hx + 90, hy + 26, 86, DU['haut'], 10)
    if an <= 0: etikett(p, hx - 60, hy, ARR, 80, ROT, WEISS, 3)
@kamera('kopf', 1.05, 1.18, 600, 860, ton=[('ding', .8, .06)])
def lupe(p, S):
    person(p, 270, 920, 1.05, WACHE, S.T, 'neugier', blick=(1, .3), rh=(240, 130), lh=(-100, 220)); pult(p); karte(p, 730, 800, 1.1, DU, S.T, ARR, 3); x = 600 + 260 * weich(S.t, .15, 1.0); p.linie([(x - 80, 1070), (x - 160, 1150)], 30, HOLZ, 8); p.kreis(x, 980, 118, (200, 232, 255), 16, a=.35); p.kreis(x, 980, 118, None, 18); p.linie([(x - 60, 930), (x - 20, 900)], 14, WEISS, a=.8)
@kamera('kopf', 1.0, 1.12, ton=[('plopp', .1, .1), ('plopp', .45, .1), ('plopp', .8, .1), ('stempel', 1.2, .2)])
def beweise(p, S):
    p.rechteck(90, 180, 900, 640, (196, 142, 92), 14, 14); pk = [(260, 340), (540, 300), (820, 350), (360, 650), (720, 660)]
    for i, (x, y) in enumerate(pk):
        k = feder(S.t, .08 + i * .2, .25)
        if k > 0:
            with p.bei(x, y, (-5, 3, 6, 4, -4)[i], k):
                p.rechteck(-95, -105, 190, 210, WEISS, 6, 7); p.c.save(); p.c.clipRect(skia.Rect.MakeXYWH(-80, -90, 160, 150)); p.rechteck(-80, -90, 160, 150, (HIMMEL, SENF, MINT, FLIEDER, KORALLE)[i], 0, 0); person(p, 0, 62, .46, DU, S.T, ('stolz', 'cool', 'strahlt', 'genervt', 'schock')[i], lh=None, rh=None, saat=i); p.c.restore(); p.kreis(0, -100, 13, ROT, 5)
    if S.t > .5: p.linie([(260, 240), (540, 200), (820, 250), (720, 560), (360, 550), (260, 240)], 6, ROT, a=weich(S.t, .5))
    person(p, 540, 1080, 1.0, WACHE, S.T, 'neugier', blick=(math.sin(S.T * 4), -.9), lh=(-230, -40), rh=(230, -60)); etikett(p, 540, 760, 'PROOF?', 100, SENF, k=feder(S.t, 1.15))
@kamera('labor', 1.02, 1.1)
def labor(p, S):
    person(p, 310, 850, 1.1, FORSCH[0], S.T, 'neugier', blick=(1, 0), rh=(140, 180), lh=(40, 200)); person(p, 790, 850, 1.1, FORSCH[1], S.T, 'neugier', blick=(-1, 0), saat=3, lh=(-120, 160)); p.rechteck(330, 960, 180, 230, HOLZ, 12, 8); p.rechteck(346, 985, 148, 190, CREME, 6, 5); [p.linie([(366, 1020 + i * 34), (470 - i * 12, 1020 + i * 34)], 7, (150, 140, 160)) for i in range(4)]; tisch(p, 1180, (120, 170, 180)); etikett(p, 540, 330, '4 STUDIES, 2008', 92, SENF, k=feder(S.t, .1))
def warnung(p, x, y, s): 
    with p.bei(x, y, 0, s): p.viel([(0, -90), (104, 84), (-104, 84)], SENF, 12); p.text(0, 28, '!', 120, INK)
@kamera('labor', 1.0, 1.08, ton=[('plopp', 'w4', .12), ('plopp', 'w7', .12)])
def zwei_kabinen(p, S):
    for i, x in enumerate((285, 795)):
        p.rechteck(x - 235, 260, 470, 1000, ((255, 214, 190), (190, 226, 250))[i], 24, 12); person(p, x, 940, 1.05, GAESTE[2], S.T, 'stolz', blick=(0, -.2), mund=S.m, lh=(-110, 230), rh=(110, 230), saat=1); blase(p, x + (45 if i == 0 else 0), 460, 250, 170, (x, 640)); y = 460
        with p.bei(x + (45 if i == 0 else 0), y + 46, 0, .5): p.viel([(-120, 0), (-140, -130), (-66, -60), (0, -160), (66, -60), (140, -130), (120, 0)], SENF, 12)
        etikett(p, x, 1190, ('WITH', 'WITHOUT')[i], 92, (SENF, CREME)[i], k=feder(S.t, S.w((4, 7)[i])))
    warnung(p, 110, 430, .95 * (.7 + .3 * feder(S.t, S.w(4) - .1)))
@kamera('koralle', 1.0, 1.1, ton=[('aufwaerts', .5, .1), ('rums', 1.1, .15)])
def zeiger(p, S):
    k = feder(S.t, .5, .6)
    for i, (x, txt, a) in enumerate(((290, 'WITH', -50 + 105 * k), (790, 'WITHOUT', -50 + 62 * k))):
        p.kurve(f'M{x-220} 800 C{x-220} 500 {x+220} 500 {x+220} 800 Z', CREME, 12); [p.linie([(x + 170 * math.sin(math.radians(b)), 790 - 170 * math.cos(math.radians(b))), (x + 140 * math.sin(math.radians(b)), 790 - 140 * math.cos(math.radians(b)))], 12, (MINT, SENF, KORALLE, ROT, ROT)[j]) for j, b in enumerate(range(-60, 61, 30))]
        w = a + 2 * math.sin(S.T * 14) * k; p.linie([(x, 790), (x + 128 * math.sin(math.radians(w)), 790 - 128 * math.cos(math.radians(w)))], 16, INK); p.kreis(x, 790, 26, INK, 0); etikett(p, x, 890, txt, 80, (SENF, CREME)[i])
    warnung(p, 290, 470, .8); p.text(540, 260, 'HOW ARROGANT?', 120, WEISS, rand=12); person(p, 540, 1230, .8, GAESTE[2], S.T, 'schock', blick=(-1, -.8), lh=(-150, 40), rh=(150, 40))
FAUL = dict(GAESTE[2], top=(240, 200, 120))
def sitz(p):
    """Sofafront mit angewinkelten Beinen: verdeckt die stehenden Beine der Figur."""
    p.rechteck(20, 1130, 1040, 480, (190, 74, 82), 40); p.rechteck(60, 1110, 960, 130, (214, 92, 98), 50)
    for sx in (-1, 1): p.linie([(540 + sx * 70, 1140), (540 + sx * 90, 1290), (540 + sx * 84, 1590)], 56, (70, 74, 130), 8); p.oval(540 + sx * 100, 1620, 56, 28, WEISS, 8)
@kamera('sofa', 1.0, 1.1, ton=[('plopp', .9, .1)])
def sofa(p, S):
    person(p, 540, 900, 1.15, FAUL, S.T, 'muede', blick=(0, .1), mund=S.m if S.t > S.w(3) else 0, lh=(-250, 90), rh=(180, 170), neig=-7); sitz(p); p.rechteck(700, 1040, 60, 130, INK, 12, 7)
    blase(p, 600, 370, 780, 200, (560, 590), feder(S.t, S.w(3) - .1)); 
    if S.t > S.w(3): p.text(600, 370, 'I DON\'T MEAN TO SOUND LAZY', 64, INK)
@kamera('sofa', 1.1, 1.2, ton=[('stempel', .15, .3)])
def hilft_nicht(p, S): person(p, 540, 900, 1.15, FAUL, S.T, 'schock', blick=(0, .8), lh=(-190, 120), rh=(190, 120)); sitz(p); k = feder(S.t, .1, .2); etikett(p, 540, 1040, 'LAZY', 150, FLIEDER, INK, -7, 1.6 - .6 * k if k > 0 else 0)
@kamera('senf', 1.0, 1.1, ton=[('abwaerts', .2, .1), ('abwaerts', .9, .08)])
def daumen(p, S):
    person(p, 540, 830, 1.0, FAUL, S.T, 'traurig', blick=(0, .5), lh=(-130, 290), rh=(130, 290))
    for i, x in enumerate((150, 930)): person(p, x, 1010, .95, GAESTE[(1, 3)[i]], S.T, 'genervt', blick=(1 - 2 * i, -.4), saat=i, lh=(60, 170), rh=(-60, 180))
    for i in range(3): k = klemm(S.t * 1.3 - i * .5); herz(p, 400 + i * 140, 330 + 90 * k, 70, misch(KORALLE, (120, 108, 140), k), 16 * k); k > .6 and p.linie([(400 + i * 140, 360 + 60 * k), (388 + i * 140, 392 + 60 * k), (412 + i * 140, 420 + 60 * k)], 8, INK)
    etikett(p, 540, 1190, 'LIKED LESS', 104, k=feder(S.t, .7))
def schildform(p, f, s=1): p.kurve('M0 -300 C90 -250 180 -240 250 -240 C260 40 180 220 0 330 C-180 220 -260 40 -250 -240 C-180 -240 -90 -250 0 -300 Z', f, 14)
@kamera('mint', 1.0, 1.1, ton=[('klack', .1, .3)])
def schild(p, S):
    person(p, 540, 800, 1.35, DU, S.T, 'stolz', blick=(.3, -.2), lh=(-170, 190), rh=(170, 190))
    with p.bei(540, 1060, 2 * math.sin(S.T * 3), .8 + .2 * feder(S.t, 0)): schildform(p, (110, 130, 190)); p.text(0, -60, 'NOT', 110, WEISS, rand=8); p.text(0, 60, ARR, 100, WEISS, rand=8)
    [p.kreis(540 + sx * 235, 1052, 44, DU['haut'], 9) for sx in (-1, 1)]
def pfeilschild(p, dreh, sx, k=1):
    with p.bei(540, 950, dreh, sx, 1): p.viel([(-330, -110), (130, -110), (130, -190), (340, 0), (130, 190), (130, 110), (-330, 110)], SENF, 14); p.text(-70, 0, ARR, 122, INK)
@kamera('mint', 1.0, 1.06, ton=[('zisch', .02, .15), ('stempel', .3, .2)])
def pfeil(p, S):
    k = weich(S.t, 0, .3); person(p, 540, 760, 1.2, DU, S.T, 'schock' if k > .5 else 'stolz', blick=(0, .9), lh=(-190, 130), rh=(190, 130)); c = abs(math.cos(k * math.pi)) + .02
    if k < .5:
        with p.bei(540, 1000, 0, c, 1): schildform(p, (110, 130, 190))
    else: pfeilschild(p, 0, c)
@kamera('mint', 1.05, 1.18, ton=[('zisch', .05, .12), ('rums', .5, .25)])
def zeigt_auf_dich(p, S):
    k = feder(S.t, .05, .45); person(p, 540, 720, 1.15, DU, S.T, 'schock', blick=(0, .9), lh=(-230, 40), rh=(230, 40))
    with p.bei(540, 1080, -90 * k): p.viel([(-250, -90), (90, -90), (90, -160), (270, 0), (90, 160), (90, 90), (-250, 90)], SENF, 14)
    etikett(p, 540, 1180, ARR, 100, ROT, WEISS, -3, feder(S.t, .5))
@kamera('party', 1.0, 1.1)
def haendedruck(p, S):
    a = 14 * math.sin(S.T * 9); person(p, 270, 860, 1.15, DU, S.T, 'strahlt', blick=(1, 0), mund=S.m, rh=(235, 190 + a), lh=(-120, 300)); person(p, 810, 860, 1.15, GAESTE[3], S.T, 'neugier', blick=(-1, 0), saat=2, lh=(-235, 190 + a), rh=(120, 300)); etikett(p, 540, 330, 'RESPECT', 140, SENF, k=feder(S.t, S.w(3)))
ZEILEN = ("I DON'T WANT", 'TO SOUND', 'ARROGANT,', 'BUT')
@kamera('pflaume', 1.0, 1.08, ton=[('tasten', .25, .12), ('ding', 1.7, .08)])
def loeschen(p, S):
    p.rechteck(110, 250, 860, 900, CREME, 40, 14); p.rechteck(110, 250, 860, 90, KORALLE, 40, 14); [p.kreis(170 + i * 50, 295, 14, WEISS, 5) for i in range(3)]; ges = sum(map(len, ZEILEN)); weg = int(ges * klemm((S.t - .25) / max(.5, S.d - .75))); rest = ges - weg; y = 450
    for z in ZEILEN:
        n = max(0, min(len(z), rest)); rest -= n; t = z[:n]; b = p.text(180, y, t, 136, ROT if z == 'BUT' else INK, mitte=False) if t else 0
        if 0 < n < len(z) or (n == len(z) and rest == 0): p.linie([(196 + b, y - 60), (196 + b, y + 60)], 12, KORALLE)
        y += 170
    if weg >= ges: p.linie([(196, 390), (196, 510)], 12, KORALLE, a=1 if math.sin(S.T * 10) > 0 else .1)
    d = 10 if weg < ges and math.sin(S.T * 36) > 0 else 0; p.rechteck(650, 1010 + 16, 270, 110, INK, 24, 0); p.rechteck(650, 1010 + d, 270, 104, KORALLE, 24, 9); p.text(770, 1052 + d, 'DELETE', 66, WEISS); p.linie([(1180, 1500), (960, 1240), (880, 1136 + d)], 90, KORALLE, 9); p.kreis(876, 1130 + d, 46, DU['haut'], 9)
LAUF = dict(DU, kapuze=False, top=(90, 190, 220), hose=(60, 50, 90), nummer='26')
def strasse(p, S, v):
    """Fahrbahn mit vorbeiziehenden Streifen und Hecken, damit die Läuferin oder der Läufer wirklich vorankommt."""
    p.rechteck(-220, 940, 1520, 1200, (104, 100, 122), 0); q = (S.T * v) % 260
    [p.viel([(x - q, 1090), (x - q + 130, 1090), (x - q + 110, 1116), (x - q - 20, 1116)], CREME, 0) for x in range(-200, 1600, 260)]; [p.oval(x - (S.T * v * .8) % 390, 925, 90, 46, (84, 160, 96), 8) for x in range(-150, 1800, 390)]
@kamera('strasse', 1.0, 1.08, ton=[('klack', i * .25, .14) for i in range(6)])
def laufen(p, S):
    strasse(p, S, 950); ph = S.T * 11; person(p, 500, 640, 1.05, LAUF, S.T, 'strahlt', blick=(.6, 0), mund=S.m * .6, beine=ph, lh=(-120 + 90 * math.sin(ph), 170 - 60 * math.sin(ph)), rh=(120 - 90 * math.sin(ph) * -1, 170 + 60 * math.sin(ph)), neig=5)
    for i in range(4): u = (S.t * 1.6 + i * .25) % 1; p.linie([(320 - 330 * u, 760 + i * 120), (200 - 330 * u, 760 + i * 120)], 12, WEISS, a=1 - u)
@kamera('strasse', 1.1, 1.24, 520, 700, ton=[('klack', i * .4, .1) for i in range(5)])
def weinen(p, S):
    strasse(p, S, 60); x = 850 - 60 * S.t; p.linie([(x, 1010), (x, 420)], 22, INK); etikett(p, x - 40, 400, 'MILE 20', 78, MINT, INK, 0); ph = S.T * 5
    person(p, 380, 760, 1.2, LAUF, S.T, 'betteln', blick=(0, -.2), mund=S.m * .8, beine=ph, lh=(-150, 230 - 30 * math.sin(ph)), rh=(150, 230 + 30 * math.sin(ph)), neig=9)
    for i in range(6): u = (S.t * 1.3 + i / 6) % 1; sx = -1 if i % 2 else 1; p.oval(405 + sx * (64 + 80 * u), 590 + 260 * u * u, 13, 18, HIMMEL, 5, a=1 - u * u)
@kamera('kopf', 1.0, 1.12, 560, 840, ton=[('ding', .1, .08), ('papier', .6, .12)])
def kein_etikett(p, S): person(p, 220, 930, .95, WACHE, S.T, 'schock' if S.t < .5 else 'muede', blick=(.9, 0), lh=(-190, 40), rh=(190, 40)); pult(p); karte(p, 690, 800, 1.15, LAUF, S.T, dreh=3)
@kamera('party', 1.02, 1.14, ton=[('plopp', .1, .12)])
def frag_sie(p, S):
    person(p, 270, 880, 1.15, DU, S.T, 'neugier', blick=(1, 0), mund=S.m, rh=(200, 170), lh=(-120, 300)); person(p, 810, 880, 1.15, GAESTE[3], S.T, 'strahlt', blick=(-1, 0), saat=2, lh=(-60, 150), rh=(120, 300)); blase(p, 470, 370, 380, 230, (320, 590), .7 + .3 * feder(S.t, .05)); p.text(470, 370, 'AND YOU?', 100, KORALLE)
@kamera('mint', 1.0, 1.15, 540, 760)
def bitte(p, S): person(p, 540, 930, 1.7, DU, S.T, 'cool', blick=(.2, 0), mund=S.m, lh=(-60, 200), rh=(150, 40))
@kamera('mint', 1.1, 1.35, 540, 700, ton=[('ding', .05, .08)])
def folgen(p, S): person(p, 540, 960, 1.9, DU, S.T, 'betteln', blick=(0, -.1), mund=S.m, lh=(-34, 60), rh=(34, 60))
@kamera('mint', 1.3, 1.36, 540, 700, ton=[('stempel', .1, .4)])
def erwischt(p, S): person(p, 540, 960, 1.9, DU, S.T, 'schock', blick=(0, -1), lh=(-34, 60), rh=(34, 60)); k = feder(S.t, .08, .18); etikett(p, 540, 500, 'NEEDY', 170, ROT, WEISS, -7, 1.7 - .7 * k if k > 0 else 0)
@kamera('senf', 1.0, 1.08, ton=[('plopp', .3 + i * .35, .12) for i in range(3)])
def kommentar(p, S):
    person(p, 540, 1080, 1.05, WACHE, S.T, 'neugier', blick=(0, -.7), lh=(-210, 30), rh=(210, 30))
    for i, (x, y, t) in enumerate(((390, 280, 'NO OFFENSE, BUT...'), (690, 460, "I'M NOT RUDE, BUT..."), (400, 640, 'JUST BEING HONEST...'))): k = feder(S.t, .25 + i * .35, .3); blase(p, x, y, 600, 140, (x + (120 if x < 500 else -120), y + 120), k); k > .5 and p.text(x, y, t, 68, INK)
