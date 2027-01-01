"""me031 - Firework (ruhig erzaehlt, PRODUKTIONSREGELN §00). Der Neujahrsvorsatz ist ein Feuerwerk (Fresh-Start-Effekt), der Wenn-dann-Plan ein Lichtschalter. Thema/Aufbau nach Referenz, Text und Bilder eigen."""
import math, numpy as np
from leucht import *
from shower_idea import W_, birne
from the_plant import du
from good_human import tasse, stadt, regen
from payday_funeral import tuerr, mond
from closing_time import schuh
from waiting_room import web, spinne

SKRIPT = [
 (1, "Your New Year's | resolution | is a *firework.*", [("rocket", 0)]),
 (1, "It's *loud.*", [("burst", 0)]),
 (1, "It's *bright.*", []),
 (1, "And then | it's *gone.*", []),
 (1, "Psychologists call it | the *fresh start* effect.", [("gift", 0)]),
 (1, "A new year makes | the old you | feel *far* away.", [("far", 0)]),
 (1, "So on day *one,* | you run.", [("run", 0)]),
 (1, "But that feeling | only lights the *match.*", [("match", 0)]),
 (1, "It doesn't know | what to do | on a *rainy* Tuesday.", [("rain", 0)]),
 (1, "So your shoes | stay by the *door.*", [("door", 0)]),
 (1, "You think you need | a *bigger* firework.", [("bigger", 0)]),
 (1, "But you need | a light *switch.*", [("switch", 0)]),
 (1, "It's called | an *if-then* plan.", []),
 (1, "If the coffee cup | is *empty,*", [("cup", 0)]),
 (1, "then the shoes | go *on.*", []),
 (1, "You don't wait | for the *mood.*", [("mood", 0)]),
 (1, "Cup empty. | Shoes *on.*", [("again", 0)]),
 (1, "Rainy *Tuesday?*", [("tuesday", 0)]),
 (1, "Cup empty. | Shoes *on.*", []),
 (1, "So tonight, | before the countdown, | write *one* line.", [("note", 0)]),
 (1, "If *this* happens, | then I do *that.*", []),
 (1, "Then let | the fireworks *end.*", [("end", 0)]),
 (1, "Let everyone | go *home.*", []),
 (1, "Your light | is still *on.*", [("light", 0)]),
]

def ruhig(g, t, d, v=56, z=.05, x=CX, hx=CX): g.halo = (hx, 720, 820, v); g.cam(1 + z * ss(t / d), x, CY + 10)
def rakete(g, x, y, s=1., r=0, feuer=0., t=0., txt="NEW ME", gr=74, stab=420):   # Feuerwerksrakete, Spitze oben, (x,y) = Mitte
    g.push(x, y, r, s); g.line([(0, 150), (0, stab)], 14, 235)
    if feuer: q = 1 + .18 * math.sin(t * 23); g.fill([(-34, 172), (34, 172), (0, 172 + 150 * q)], 255, corner=12); g.glow(0, 220, 210, 255, .4)
    g.box(0, 0, 150, 330, 14, 14, 12); g.fill([(-92, -160), (92, -160), (0, -300)], 250, corner=10); g.push(0, 0, -90); g.text(txt, 0, 26, gr); g.pop(); g.pop()
def bluete(g, x, y, R, k, a=1., n=12):                     # Feuerwerksbluete: wenige klare Strahlen
    if a <= 0 or k <= 0: return
    g.glow(x, y, R * 1.3 * k, 255, .35 * a)
    for j, (q, m) in enumerate(((1., n), (.55, n // 2 + 2))):
        for i in range(m): b = 2 * math.pi * i / m + j * .3; c, s = math.cos(b), math.sin(b); g.line([(x + c * R * q * k * .45, y + s * R * q * k * .45), (x + c * R * q * k, y + s * R * q * k)], 12, 255, a); g.circ(x + c * R * q * k * 1.1, y + s * R * q * k * 1.1, 10, 255, 0, a=a)
def turn(g, x, s, walk=None, flip=1):                      # Turnschuhe genau auf den Fuessen
    P = ((-54, 0), (54, 0)) if walk is None else tuple((78 * q * math.sin(walk * math.pi), max(0, q * math.cos(walk * math.pi)) * 46) for q in (1, -1))
    for f, u in P: g.push(x + f * s * flip, GY - 2 - u * s, 0, .62 * flip, .62); schuh(g, 14, 0, 1.); g.pop()
def schalter(g, x, y, an=0., s=1., txt=None):              # Wandschalter
    g.push(x, y, 0, s); g.box(0, 0, 210, 290, 22, 16, 12); g.box(0, 0, 96, 170, 14, 60, 8); g.box(0, lerp(38, -38, an), 80, 78, 10, 250, 0)
    if txt: g.box(0, -200, 170, 84, 14, 250, 0); g.text(txt, 0, -176, 66, 0)
    g.pop()
def blatt(g, x, y, a, b, k=1., s=1.): k > 0 and (g.push(x, y, 0, s * back(c01(k))), g.box(0, 0, 230, 210, 14, 10, 10), g.box(0, -76, 230, 60, 14, 250, 0), g.text(a, 0, -61, 39, 0), g.text(b, 0, 66, 90), g.pop())
def motz(t): return (14, 4 + 8 * abs(math.sin(t * 9)))

def rocket(g, t, d, w):                                    # Bild 0: du klammerst dich an die fliegende Rakete
    g.halo = (CX, 640, 820, 60); g.cam(1.02, CX, CY); z = math.sin(t * 5) * 5
    [g.line([(x, (o + t * 1500) % 1500 - 100), (x, (o + t * 1500) % 1500 + 40)], 6, 120, .7) for x, o in ((90, 100), (210, 800), (890, 400), (1000, 1100), (330, 1250), (770, 950))]
    rakete(g, 590 + z, 600, 1.35, 8, 1., t); f = du(g, 372 + z, 1130, 1.3, shadow=False, look=(.2, -.5), brow=3, mouth=(16, 14), lean=8, hr=(64, -40), hl=(84, 70), fl=(-70), fr=(60), flu=70 + 14 * math.sin(t * 7), fru=20 - 14 * math.sin(t * 7), br=1, bl=1)
def burst(g, t, d, w):                                     # laut, hell, weg
    A, B, C = W_(w, 1, d, .1), W_(w, 3, d, .38), W_(w, 7, d, .8); k = out3((t - .05) / .45); m = out3((t - B) / .4); a = 1 - ss((t - C + .5) / .45); g.halo = (CX, 520, 820, 40 + 50 * m * a); g.cam(1.02, CX, CY + 10); stadt(g, 50); g.ground()
    bluete(g, 640, 440, 190 + 70 * m, k, a, 14); m > 0 and (bluete(g, 210, 330, 100, m, a, 8), bluete(g, 940, 720, 90, m, a, 8)); weg = a < .5
    if weg: y = min(GY - 12, 560 + (max(0, t - C + .25) ** 2) * 2600); g.line([(690, y), (870, y)], 14, 220); [g.line([(560 + i * 60, 470 + i * 14), (545 + i * 60, 530 + i * 14)], 5, 90, .8) for i in (-1, 0, 1)]
    du(g, 270, GY, 1.05, look=(.6, -.8) if not weg else (.8, .5), brow=2, mouth=(14, 13) if not weg else -.8, hl=(-80, -130) if not weg else (-50, 140), hr=(90, -130) if not weg else (50, 140), bl=1, br=-1)
def gift(g, t, d, w):                                      # du springst wie neu aus einem Paket
    k = back(c01((t - .15) / .45)); ruhig(g, t, d, 62, .07); g.ground(); du(g, CX, GY - 40 - 110 * k, 1.35, shadow=False, look=(0, -.2), brow=1, mouth=2.2, hl=(-160, -70), hr=(160, -70), bl=1, br=-1); g.glow(CX, 700, 420, 255, .18 * k)
    g.box(CX, GY - 145, 430, 290, 10, 16, 12); g.box(CX, GY - 145, 60, 290, 0, 235, 0); g.push(CX + 320 * k, GY - 60, 24 * k); g.box(0, 0, 210, 60, 8, 40, 10); g.oval(-34, -52, 36, 24, 0, 10); g.oval(34, -52, 36, 24, 0, 10); g.pop()
    k > .5 and [star(g, x, y, 18 + 6 * math.sin(t * 4 + x)) for x, y in ((210, 460), (880, 420), (170, 740), (910, 720))]
def far(g, t, d, w):                                       # das alte Du treibt auf einer kleinen Insel davon
    k = ss(t / (d * .85)); ruhig(g, t, d, 58); g.box(250, GY + 20, 560, 40, 6, 90, 0); [g.line([(560 + i * 140 - (t * 40) % 60, GY + 26), (640 + i * 140 - (t * 40) % 60, GY + 26)], 7, 110) for i in range(4)]
    du(g, 280, GY, 1.35, look=(.9, -.1), brow=2, mouth=2., hl=(-50, 140), hr=(110, -110 + 18 * math.sin(t * 8)), br=1); x, s = lerp(690, 900, k), lerp(.95, .42, k); y = GY + 6; g.oval(x, y, 190 * s, 30 * s, 60, 8 * s + 2); g.al *= .75; fig(g, x, y - 6, s, True, hair='kid', look=(.6, 0), brow=2, mouth=-1, v=190, hl=(-50, 140), hr=(80, -90 + 14 * math.sin(t * 6)), br=1); g.al /= .75; g.text("OLD YOU", x, y - 560 * s - 26, lerp(58, 42, k), 200)
def run(g, t, d, w):                                       # Tag 1: du rennst
    g.halo = (CX, 720, 820, 60); g.cam(1.02, CX, CY + 10); [g.box((x - t * 420) % 1500 - 200, GY - h / 2, 220, h, 6, 8, 7, 70) for x, h in ((100, 360), (420, 500), (760, 420), (1120, 540))]; g.ground(); blatt(g, 830, 400, "JANUARY", "1", t / .3); W = t * 3.4; du(g, 440, GY, 1.4, walk=W, look=(.8, 0), brow=1, mouth=2.3, lean=10); turn(g, 440, 1.4, W)
def match(g, t, d, w):                                     # das Gefuehl ist nur das Streichholz
    J = W_(w, 6, d, .7); k = back(c01((t - J + .25) / .3)) if t > J - .25 else 0; ruhig(g, t, d, 40 + 26 * c01(k)); g.ground(); f = du(g, 390, GY, 1.4, look=(.8, -.5), brow=2, mouth=.9 if k else .2, hl=(-50, 140), hr=(130, -20), br=-1); X, Y = f['hr']; g.line([(X, Y + 20), (X + 90, Y - 170)], 18, 240); x, y = X + 90, Y - 178
    if k: q = k * (1 + .06 * math.sin(t * 17)); g.glow(x, y - 40, 330 * k, 255, .4); g.fill([(x, y - 150 * q), (x + 62 * q, y - 40, x + 34 * q, y + 14), (x, y + 26, x - 34 * q, y + 14), (x - 62 * q, y - 40, x, y - 150 * q)], 255); g.oval(x, y - 12, 14, 26, 120, 0)
    else: g.circ(x, y, 17, 170, 0)
def rain(g, t, d, w):                                      # Dienstag, Regen, das Streichholz geht aus
    J = W_(w, 7, d, .6); k = c01((t - J + .1) / .25); ruhig(g, t, d, 48); regen(g, t, 34, .5); g.ground(); blatt(g, 800, 420, "JANUARY", "TUE", 1.); f = du(g, 340, GY, 1.4, look=(.6, -.3), brow=3, mouth=-.8 if k > .5 else -.2, hl=(-50, 140), hr=(130, -20), br=-1); X, Y = f['hr']; g.line([(X, Y + 20), (X + 60, Y - 100)], 16, 240); x, y = X + 60, Y - 106
    if k < 1: q = 1 - k; g.glow(x, y - 20, 200 * q, 255, .35); g.fill([(x, y - 90 * q), (x + 38 * q, y - 20, x + 20 * q, y + 8), (x, y + 14, x - 20 * q, y + 8), (x - 38 * q, y - 20, x, y - 90 * q)], 255)
    else: g.circ(x, y, 12, 90, 0); [g.line([(x + 8 * math.sin(t * 3 + i), y - 30 - i * 44), (x + 16 * math.cos(t * 3 + i), y - 62 - i * 44)], 7, 130, .8 - i * .22) for i in range(3)]
def door(g, t, d, w):                                      # die Schuhe stehen an der Tuer, Spinnweben
    ruhig(g, t, d, 54, .08, 620); g.ground(); tuerr(g, 740, GY, 330, 700); schuh(g, 360, GY - 4, 1.7); schuh(g, 470, GY + 22, 1.7); k = ss((t - .3) / 1.1); X, Y = 400, GY - 330; g.line([(400, 180), (400, lerp(300, Y, k))], 5, 170); spinne(g, 400, lerp(300, Y, k), 1.15, 0, t); [g.line([(235, GY - 118 + i * 24), (300 - i * 12, GY - 126 + i * 10)], 4, 150) for i in range(3)]
def bigger(g, t, d, w):                                    # du schleppst eine riesige Rakete an
    k = ss(t / (d * .7)); ruhig(g, t, d, 58); g.ground(); x = lerp(120, 300, k); W = t * 2.2; du(g, x, GY, 1.25, look=(.8, -.6), brow=2, mouth=(15, 9), lean=12, hr=(130, -10), hl=(110, 60), br=1, bl=1, **(dict(walk=W) if k < 1 else {})); rakete(g, x + 390, 760, 1.75, 0, txt="NEW ME 2", gr=60, stab=235); g.box(x + 390, GY - 6, 330, 30, 6, 235, 0)
def switch(g, t, d, w):                                    # Lichtschalter; danach IF und THEN
    J, K = W_(w, 5, d, .4), W_(w, 9, d, .75); an = ss((t - J) / .15); k = c01((t - K + .15) / .25); g.halo = (CX, 640, 820, 34 + 40 * an); g.cam(1 + .03 * t / d, CX, CY + 10); g.ground(); g.line([(560, 690), (560, 300), (840, 300), (840, 390)], 9, 150, corner=30); f = du(g, 250, GY, 1.4, look=(.8, -.2 - .4 * an), brow=2, mouth=2. if an else .3, hl=(-50, 140), hr=(lerp(130, 168, ss((t - J + .3) / .3)), -8), br=-1); schalter(g, 560, 780, an, .95); birne(g, 840, 460, 1.25, 0, an, t)
    if k: g.push(560, 1000, 0, back(k)); g.box(0, 0, 190, 100, 16, 250, 0); g.text("IF", 0, 28, 80, 0); g.pop(); g.push(840, 720, 0, back(k)); g.box(0, 0, 250, 100, 16, 250, 0); g.text("THEN", 0, 28, 80, 0); g.pop()
def leer(g, t, d, J, K, nass=False):                       # Kueche: Tasse leer -> Schuhe an (immer gleicher Aufbau)
    k = ss((t - J + .3) / .3); q = ss((t - K + .25) / .3); g.box(800, 400, 260, 270, 8, 14, 11); g.line([(800, 265), (800, 535)], 7, 200); nass and [g.line([(700 + i * 42, 300 + (i * 61 + t * 500) % 200), (695 + i * 42, 330 + (i * 61 + t * 500) % 200)], 6, 210) for i in range(6)]
    g.ground(); table(g, 760, GY, 400, 260); f = du(g, 360, GY, 1.35, look=(.7, .5) if t < K - .2 else (.4, .9), brow=2, mouth=.5 if q < 1 else 2., hl=(-50, 140), hr=(150, 40) if t > J - .3 else (120, -60), br=-1); x0, y0 = f['hr']; x, y = lerp(f['hr'][0] + 20, 760, k), lerp(f['hr'][1] + 30, GY - 264, k); g.push(x, y, 0); tasse(g, 0, 0, 1.45); g.pop()
    if q < 1: [schuh(g, lerp(600 + i * 110, 360 + (i * 2 - 1) * 54 * 1.35, q), GY - 4 - 150 * math.sin(math.pi * q), lerp(1.1, .84, q)) for i in (0, 1)]
    else: turn(g, 360, 1.35)
    k >= 1 and [g.line([(760 + a * 90, GY - 420), (760 + a * 120, GY - 450)], 8, 230, 1 - c01((t - J - .3) / .4)) for a in (-1, 1)]
def cup(g, t, d, w): ruhig(g, t, d, 58); leer(g, t, d, W_(w, 5, d, .4), W_(w, 10, d, .85))
def mood(g, t, d, w):                                      # die Laune ist fast leer, du gehst trotzdem
    ruhig(g, t, d, 56); g.ground(); g.text("MOOD", 540, 260, 80); g.box(540, 365, 480, 150, 28, 10, 12); g.box(800, 365, 32, 70, 8, 250, 0); g.box(336, 365, 42, 108, 12, 250 if math.sin(t * 7) > -.3 else 110, 0); W = t * 2.5; x = lerp(150, 860, t / d); du(g, x, GY, 1.15, walk=W, look=(.8, 0), brow=1, mouth=1.6); turn(g, x, 1.15, W)
def again(g, t, d, w): ruhig(g, t, d, 58); leer(g, t, d, W_(w, 1, d, .3), W_(w, 3, d, .75))
def tuesday(g, t, d, w):                                   # Regen vor dem Fenster, gleicher Ablauf, dann raus
    J, K = W_(w, 3, d, .5), W_(w, 5, d, .8); ruhig(g, t, d, 50); blatt(g, 160, 330, "JANUARY", "TUE", t / .3, .85); leer(g, t, d, J, K, True)
def note(g, t, d, w):                                      # Zettel an der grossen Tasse
    J, K = W_(w, 7, d, .5), W_(w, 12, d, .85); ruhig(g, t, d, 60, .06); g.line([(40, GY - 40), (1040, GY - 40)], 18, 235); clock(g, 900, 330, 92, 21); g.push(500, GY - 50, 0, 6.9); g.line([(36, -66), (72, -66, 70, -40), (68, -18, 34, -20)], 7); g.fill([(-42, -84), (42, -84), (36, 0), (-36, 0)], 26, w=2, corner=6); g.pop()
    g.push(500, 845, -3, .94); g.box(0, 0, 440, 330, 10, 250, 0); a, b = c01((t - J + .6) / 1.), c01((t - K + .6) / .9)
    g.box(-140, -78, 120, 88, 12, 0, 0); g.text("IF", -140, -52, 66); g.box(-110, 72, 180, 88, 12, 0, 0); g.text("THEN", -110, 97, 60)
    if a > 0: g.push(80, -78, 0, back(a)); g.line([(36, -20), (66, -20, 64, 6), (60, 24, 32, 22)], 10, 0); g.fill([(-40, -38), (40, -38), (34, 44), (-34, 44)], 0, corner=8); g.pop()
    if b > 0: g.push(110, 104, 0, .95 * back(b)); g.fill([(-80, 0), (-80, -74), (-34, -74), (-14, -46), (50, -34, 82, 0)], 0, corner=10); g.pop()
    g.pop()
def end(g, t, d, w):                                       # die letzten Raketen, dann gehen alle heim
    C, K = W_(w, 4, d, .4), W_(w, 8, d, .75); a = 1 - ss((t - C) / .5); k = ss((t - C - .45) / 1.3); g.halo = (CX, 520, 820, 36 + 40 * a); g.cam(1.02, CX, CY + 10); stadt(g, 50); g.ground(); bluete(g, 540, 335, 175, 1, a, 14); bluete(g, 200, 440, 100, 1, a, 8); bluete(g, 890, 430, 105, 1, a, 8); W = t * 2.4
    for x, h, r in ((110, 'pony', -1), (300, 'cap', -1), (800, 'bun', 1), (970, None, 1)): X = x + r * 620 * k; fig(g, X, GY, .95, r < 0, hair=h, v=175, **(dict(walk=W, look=(.7, 0), brow=2, mouth=.4) if k > 0 else dict(look=(.3, -.9), brow=2, mouth=(11, 9), hl=(-80, -120), hr=(80, -120), bl=1, br=-1)))
    du(g, 540, GY, 1.1, look=(0, -.8) if k < .5 else (.5, .2), brow=2, mouth=1.6, hl=(-50, 140), hr=(50, 140))
def light(g, t, d, w):                                     # dunkle Strasse, nur dein Fenster leuchtet
    k = ss(t / (d * .8)); g.halo = (560, 640, 620, 50); g.cam(1 + .1 * k, 550, 700); mond(g, 880, 280, 48); [star(g, x, y, 9 + 3 * math.sin(t * 2 + x)) for x, y in ((130, 300), (330, 230), (650, 250))]
    [g.box(x, GY - h / 2, 270, h, 6, 6, 7, 75) for x, h in ((130, 560), (950, 620))]; [g.box(x + q, y, 70, 90, 4, 12, 5, 70) for x, T in ((130, (740, 900, 1060)), (950, (680, 840, 1000))) for y in T for q in (-60, 60)]
    g.box(540, GY - 380, 480, 760, 8, 8, 11, 170); g.glow(540, 760, 520, 255, .32); g.box(540, 770, 370, 560, 10, 240, 0); g.box(540, 770, 370, 560, 10, None, 12, 255); du(g, 540, 1046, .95, v=0, eyes=False, shadow=False, hl=(-50, 140), hr=(80, -110 + 14 * math.sin(t * 6)), br=1); g.ground()

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {k: .14 for k in ("gift", "far", "run", "match", "rain", "door", "bigger", "switch", "cup", "mood", "again", "note", "end", "light")}
WISCH = set()
RUHIG = set(SZENEN)
