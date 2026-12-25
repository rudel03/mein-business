"""me019 - Paid in No. Szenen: f(g, t, d, w) mit w(i) = Startzeit des i-ten Wortes ab Schnitt (relativ)."""
import math, numpy as np
from leucht import *
from four_percent import funken, greif, herz
from second_job import muenze, haufen, schein, sofa
from shower_idea import W_
from payday_funeral import gesicht, note, tuerr, traenen

SKRIPT = [
 (1, "Somebody just | *slammed* a door | in your *face.*", [("slam", 0), ("face", 5)]),
 (1, "*Congratulations.* | You just made | *four* bucks.", [("congrats", 0), ("four", 1)]),
 (1, "Do the *math.* | Say one *yes* | pays two *hundred.*", [("math", 0), ("yes", 3)]),
 (1, "And it takes you | *fifty* tries.", [("fifty", 0)]),
 (1, "So every *single* try | is worth | *four* dollars.", [("slice", 0)]),
 (1, "Even the ones | that *hurt.*", [("hurt", 0)]),
 (1, "That *rude* email? | Four *bucks.*", [("email", 0)]),
 (1, "Your *cousin?* | \"Get a *real* job?\" | Four *bucks.*", [("cousin", 0)]),
 (1, "*Keep* the change.", [("change", 0)]),
 (1, "You've been | treating *no* | like a *stop* sign.", [("stop", 0)]),
 (1, "It's a *receipt.*", [("receipt", 0)]),
 (1, "You know who | *never* hears no? | The guy | who never *asks.*", [("never", 0), ("asks", 6)]),
 (1, "*Nobody* laughs | at him.", [("laughs", 0)]),
 (1, "*Nobody* pays him, | either.", [("pays", 0)]),
 (1, "And yeah, | it *stings.*", [("sting", 0)]),
 (1, "The *first* one | ruins your | whole *damn* day.", [("first", 0)]),
 (1, "By number *ten,* | you're eating | a *sandwich* | while they say it.", [("sandwich", 0)]),
 (1, "And somewhere | around *thirty,* | you get *good.*", [("good", 0)]),
 (1, "Now it only takes | *twenty.*", [("twenty", 0)]),
 (1, "Same *no.* | Now it's worth | *ten* bucks!", [("ten", 0)]),
 (1, "Is that | a *promise?* | Nope. | Could take you | *eighty.*", [("promise", 0), ("eighty", 5)]),
 (1, "But *zero* asks | is *zero* dollars.", [("zero", 0)]),
 (1, "*That* one's | *guaranteed.*", [("guar", 0)]),
 (1, "So *tomorrow,* | don't go looking | for a *yes.*", [("tomorrow", 0)]),
 (1, "Go *collect* | ten *no's.*", [("collect", 0)]),
 (1, "And when | that *door* | *slams* again?", [("again", 0)]),
 (1, "*Say* thank you.", [("thanks", 0)]),
 (1, "They just | *paid* you.", [("paid", 0)]),
]

# ---------- Bausteine ----------
def nein(g, x, y, s=1., r=0, txt="NO", v=250):
    """NO-Block, der Hauptdarsteller"""
    if s < .02: return
    b = 236 if len(txt) < 3 else 300; g.push(x, y, r, s); g.box(9, 11, b, 150, 18, 60, 6, 150); g.box(0, 0, b, 150, 18, v, 0); g.text(txt, 0, 43, 122, 0); g.pop()
def preis(g, txt, x, y, k=1., r=-6, size=76):
    """Preisschild"""
    if k <= 0: return
    q = g.tw(txt, size, "black") + 70; g.push(x, y, r, back(c01(k))); g.box(0, 0, q, size * 1.5, 16, 0, 9); g.text(txt, 0, size * .36, size); g.pop()
def umschlag(g, x, y, s=1., offen=0.):
    g.push(x, y, 0, s); g.box(0, 0, 420, 270, 16, 14, 13); q = lerp(1, -1, offen); g.fill([(-205, -128), (0, -128 + 150 * q), (205, -128)], 14 if q > 0 else 30, w=11, corner=8); g.pop()
def netz(g, x, y, R, sx=1, sy=1):
    A = np.arange(0, 1.6, .39)
    for a in A: g.line([(x, y), (x + sx * R * math.cos(a), y + sy * R * math.sin(a))], 4, 190)
    for q in (.35, .62, .9): g.line([(x + sx * R * q * math.cos(a), y + sy * R * q * math.sin(a)) for a in A], 4, 190)
def baum(g, x, y=GY, s=1.):
    g.push(x, y, 0, s); g.line([(-40, 0), (-24, -260), (-20, -420)], 13); g.line([(40, 0), (24, -260), (20, -420)], 13)
    for X, Y, R in ((-190, -520, 130), (190, -520, 130), (-80, -660, 150), (110, -650, 140), (0, -500, 150)): g.circ(X, Y, R, 16, 13)
    for X, Y, R in ((-190, -520, 122), (190, -520, 122), (-80, -660, 142), (110, -650, 132), (0, -510, 160)): g.circ(X, Y, R, 16, 0)
    g.pop()
def brot(g, x, y, s=1., r=0, biss=0):
    g.push(x, y, r, s); g.fill([(-80, -12), (-80, -52, 0, -56), (80, -52, 80, -12)], 246, corner=6); g.line([(-84, 0), (-42, 8, 0, 0), (42, -8, 84, 0)], 12, 150); g.box(0, 22, 160, 26, 10, 246, 0)
    for i in range(biss): g.circ(84 - i * 30, -26 + i * 14, 28, 0, 0)
    g.pop()

# ---------- 1 Hook: Die Tuer schlaegt zu, ein NO fliegt dir ins Gesicht ----------
def slam(g, t, d, w):
    j = .3; T = t - j; b = math.exp(-6 * T) if T > 0 else 0; g.halo = (720, 720, 800, 58); g.cam(lerp(1.0, 1.08, t / d) + .07 * b, CX, CY + 20, 2.4 * b * math.sin(t * 46)); g.ground()
    tuerr(g, 800, GY, 330, 760, c01(1 - max(0, T) / .09) * .9); k = c01(T / .3)
    if T < .12: g.line([(610, 720), (650, 700)], 1, 0)
    fl = out3(k); x = lerp(330, 270, fl); fig(g, x, GY - 60 * math.sin(math.pi * k), 1.3, look=(.8, -.1), brow=2 if T < 0 else 3, mouth=1.4 if T < 0 else (17, 20), hl=(lerp(-50, -150, fl), lerp(150, -40, fl)), hr=(lerp(110, 150, fl), lerp(-60 + 14 * math.sin(t * 20), -80, fl)), lean=-22 * fl, br=1, bl=-1)
    if T < 0: g.push(585, 560, -6); g.box(0, 0, 150, 96, 22, 250, 0); g.text("Hi!", 0, 24, 64, 0); g.pop()
    q = c01((T + .02) / .22)
    if q > 0: nein(g, lerp(760, 470, q), lerp(640, 560, q), lerp(.5, 1.75, out3(q)), lerp(20, -12, q)); funken(g, 640, 700, T, 420, 16)
def face(g, t, d, w):                                      # platt wie ein Pfannkuchen
    g.halo = (CX, 700, 740, 60); g.cam(lerp(1.16, 1.02, out3(t / d)), CX, CY + 20, 4 * math.exp(-5 * t) * math.sin(t * 40)); g.ground(); z = math.exp(-4 * t); tuerr(g, CX, GY + 40, 620, 1000, 0)
    f = fig(g, CX, GY + 20, 1.5, eyes=False, hl=(-150, -90 + 60 * t), hr=(150, -90 + 60 * t), bl=-1, br=1, hy=0); hx, hy = f['head']; g.push(hx, hy, 0, 1.25 + .3 * z, 1.05 - .2 * z); g.circ(0, 0, 74, 0, 15)
    for q in (-1, 1): g.line([(q * 28 - 13, -26), (q * 28 + 13, 0)], 9); g.line([(q * 28 + 13, -26), (q * 28 - 13, 0)], 9)
    g.line([(-34, 34), (-17, 24, 0, 34), (17, 44, 34, 34)], 9); g.pop()
    for i in range(5): a = t * 5 + i * 1.257; star(g, hx + 190 * math.cos(a), hy - 130 + 46 * math.sin(a), 34 if math.sin(a) > -.3 else 22)

# ---------- Glueckwunsch ----------
def congrats(g, t, d, w):
    g.halo = (CX, 640, 800, 66); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); g.beam(CX, 40, 200, CX, GY, 860, .34); g.box(CX, GY - 60, 420, 120, 8, 14, 13); g.text("#1", CX, GY - 30, 84); z = abs(math.sin(t * 9)); f = fig(g, CX, GY - 124 - 26 * z, 1.05, brow=2, mouth=(12, 11), hl=(-104, -110), hr=(104, -110), bl=-1, br=1, shadow=False, look=(0, -.5))
    nein(g, CX, f['head'][1] - 190, 1.2, 5 * math.sin(t * 9)); [confetti(g, x, 420, t + .12, 40, q) for x, q in ((170, 3), (910, 5))]; g.line([(f['sh'][0] - 34, f['sh'][1] + 6), (f['sh'][0], f['sh'][1] + 92), (f['sh'][0] + 34, f['sh'][1] + 6)], 7, 200); g.circ(f['sh'][0], f['sh'][1] + 112, 25, 250, 0)
def four(g, t, d, w):                                      # Kasse: NO rein, $4 raus
    j = W_(w, 3, d, .55); T = t - j; b = math.exp(-6 * T) if T > 0 else 0; g.halo = (560, 760, 780, 58); g.cam(lerp(1.0, 1.09, t / d) + .05 * b, CX, CY + 20); g.ground(); k = c01(t / max(.2, j)); 
    if k < 1: nein(g, 560, lerp(240, 560, in2(k)), lerp(1.2, .8, k), 10 * (1 - k))
    g.box(560, 830, 560, 280, 26, 14, 15); g.box(560, 640, 330, 130, 14, 0, 12); g.text("$4.00" if T > 0 else "$0.00", 560, 672, 88); [g.box(400 + (i % 5) * 80, 790 + (i // 5) * 74, 54, 48, 10, 235 if (i * 7 + int(t * 12)) % 5 else 90, 0) for i in range(10)]
    q = back(c01(T / .16)) if T > 0 else 0; g.box(560, 1010 + 70 * q, 600 + 40 * q, 110, 12, 14, 14); g.box(560, 1010 + 70 * q, 90, 20, 8, 240, 0)
    if T > 0: [muenze(g, 330 + i * 154, lerp(1060, 1010 - 26 * abs(math.sin(t * 8 + i)), q), 42, 0) for i in range(4)]; g.push(CX, 430, -5, q); g.text("KA-CHING!", 0, 0, 104); g.pop(); funken(g, 560, 960, T, 380, 14)

# ---------- Rechnung ----------
def rechne(g, t, d, w):                                    # Tafel, Kreide
    g.halo = (CX, 640, 780, 50); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); g.box(640, 560, 700, 520, 14, 10, 16); L = (("1 YES = $200", 480), ("50 TRIES", 610), ("1 NO = ???", 740))
    for i, (x, y) in enumerate(L): k = c01(t / d * 4.2 - i * .8); g.text(x, 660, y, 82, int(255 * k)) if k > .1 else None
    greif(g, 210, GY, 1.35, (355, 470 + 260 * c01(t / d) + 8 * math.sin(t * 30)), look=(.8, -.3), brow=1, mouth=.4, hl=(-60, 150), br=1)
def yes(g, t, d, w):                                       # goldener Schein-Riese
    j = W_(w, 3, d, .55); T = t - j; k = back(c01((t - .02) / .22)); g.halo = (CX, 640, 800, 68); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); g.beam(CX, 40, 260, CX, GY, 980, .32); g.push(CX, 470 + 12 * math.sin(t * 5), -4 + 2 * math.sin(t * 4), 2.3 * max(.02, k)); schein(g, 0, 0, 0, 1., "200"); g.pop()
    for x, q in ((210, 1), (870, -1)): fig(g, x, GY, .86, flip=q < 0, hl=(50, -180), hr=(100, -170), br=1, bl=1, brow=2, mouth=(12, 13), look=(.3, -.8), hy=-10 * abs(math.sin(t * 10 + q)))
    nein(g, CX, 930, 1.35 * back(c01(t / .16)), 4, "YES"); [star(g, x, y, 42 * abs(math.sin(t * 6 + x))) for x, y in ((130, 340), (960, 360), (900, 800), (170, 790))]
def tuerchen(g, x, y, s, an, k):
    g.push(x, y, 0, s); g.box(0, 0, 78, 124, 6, 250 if an == 2 else 12, 8); g.circ(24, 6, 5, 0 if an == 2 else 255, 0); g.text("YES" if an == 2 else "NO", 0, -18, 30 if an == 2 else 34, 0 if an == 2 else 255) if an else None; g.pop()
def fifty(g, t, d, w):                                     # 50 Tueren, 49 NO, 1 YES
    g.halo = (CX, 660, 800, 50); g.cam(lerp(1.1, 1.0, ss(t / d)), CX, CY - 20); n = 50 * c01(t / (d * .78))
    for i in range(50): x, y = 117 + (i % 10) * 94, 380 + (i // 10) * 160; an = 0 if i > n else (2 if i == 49 else 1); e = c01(n - i) if i <= n else 0; tuerchen(g, x, y, 1.02 + .28 * math.sin(math.pi * e) * (e < 1) + (.18 * abs(math.sin(t * 10)) if i == 49 and an else 0), an, 1)
    i = int(min(49, n)); x, y = 117 + (i % 10) * 94, 380 + (i // 10) * 160; g.glow(x, y, 200, 255, .5); g.text(str(min(50, int(n) + 1)), CX, 260, 130) 
def salami(g, t, d, w):                                    # $200 in Scheibchen
    j = W_(w, 6, d, .72); T = t - j; z = 0; h = abs(math.sin(t * 3 * math.pi)); g.halo = (500, 740, 780, 54); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 20, .8 * h); g.ground(); table(g, CX, GY, 900, 250); X = lerp(560, 440, t / d)
    g.push((150 + X) / 2, 845, 0); g.box(0, 0, X - 150, 150, 14, 246, 0); g.box(-6, 0, X - 190, 118, 8, None, 5, 60); g.text("$200", -10, 32, 92, 0); g.pop()
    for i in range(int(t * 3) + 1): x = X + 70 + i * 82; (g.push(x, 850, 12), g.box(0, 0, 34, 142, 8, 246, 0), g.pop(), g.text("$4", x + 4, 770 - 8 * (i % 2), 40)) if x < 970 else None
    q = lerp(560, 880, h); f = greif(g, 800, GY - 260, .95, (X + 150, q - 60), 'hl', look=(-.7, .5), brow=-1, mouth=.8, hr=(60, 150), bl=1, shadow=False); g.fill([(X + 10, q - 90), (X + 40, q - 90), (X + 40, q + 60), (X + 10, q + 20)], 250); g.line([(X + 25, q - 80), (X + 150, q - 60)], 20)
    if T > 0: preis(g, "$4 EACH", 330, 480, T / .15)
def hurt(g, t, d, w):                                      # NO-Pfeil im Herz, trotzdem $4
    j = W_(w, 4, d, .5); T = t - j; g.halo = (CX, 700, 740, 52); g.cam(lerp(1.0, 1.14, ss(t / d)), CX, CY - 10); g.ground(); k = c01(t / .16); f = fig(g, 480, GY, 1.6, look=(.4, .4), brow=3, mouth=-1.2 if T < 0 else .8, hl=(-70, 140), hr=(108, 60) if T < 0 else (150, -10), br=1, lean=-5); traenen(g, f, 1.6, t, 3); hx, hy = f['sh'][0] + 4, f['sh'][1] + 90; herz(g, hx, hy, 60 + 7 * math.sin(t * 9)); x = lerp(1180, hx + 60, in2(k)); g.line([(x, hy), (x + 200, hy - 26)], 15); nein(g, x + 230, hy - 34, .72, -7 + 5 * math.sin(t * 30) * math.exp(-4 * t))
    g.push(f['head'][0] - 30, f['head'][1] - 62, -24); g.box(0, 0, 84, 30, 12, 240, 0); [g.circ(q * 8, 0, 3, 60, 0) for q in (-1, 0, 1)]; g.pop()
    if T > 0: preis(g, "+$4", 820, 370, T / .15, 8, 104)

# ---------- jeder bringt vier Dollar ----------
def email(g, t, d, w):                                     # Boxhandschuh aus dem Umschlag
    j = W_(w, 3, d, .55); T = t - j; k = seg(t, .16, .34, back); g.halo = (380, 760, 760, 54); g.cam(lerp(1.0, 1.08, t / d) + .06 * math.exp(-8 * abs(t - .3)), CX, CY + 20); g.ground(); X = lerp(330, 640, k); Y = lerp(860, 690, k)
    P = [(330 + (X - 330) * i / 12 + (20 if i % 2 else -20) * k, 860 + (Y - 860) * i / 12 + (22 if i % 2 else -22) * k) for i in range(13)]; umschlag(g, 330, 960, 1.05, c01(t / .16)); g.line(P, 11, 220, corner=8) if k > .1 else None
    if k > .1: g.push(X + 40, Y - 10, -28); g.box(0, 0, 190, 160, 64, 250, 0); g.box(10, -74, 90, 60, 28, 250, 0); g.box(-104, 0, 44, 130, 10, 120, 0); g.text("NO", 14, 30, 84, 0); g.pop()
    fig(g, 830 + 30 * k, GY, 1.2, flip=True, look=(.5, 0), brow=3, mouth=(14, 15), lean=-16 * k, hl=(-120, -60 * k), hr=(90, 60 - 120 * k), bl=-1, br=1, hx=-16 * k); [star(g, 850 + 100 * math.cos(t * 6 + i * 2.1), 480 + 30 * math.sin(t * 6 + i * 2.1), 24) for i in range(3)] if k > .5 else None
    if T > 0: preis(g, "+$4", 300, 520, T / .15, -8, 100)
def cousin(g, t, d, w):                                    # Festessen, Cousin poltert
    j = W_(w, 6, d, .7); T = t - j; z = 7 * abs(math.sin(t * 12)); g.halo = (CX, 740, 780, 52); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); fig(g, 840, GY, 1.3, flip=True, hair='cap', look=(.7, .1), brow=-3, mouth=(15, 6 + z * 1.6), hl=(-50, 60), hr=(130, -10 - 12 * math.sin(t * 14)), br=1); fig(g, 230, GY, 1.25, look=(.7, 0), brow=1, mouth=0 if T < 0 else 1.6, hl=(-50, 90), hr=(50, 90), blink=.6 if T < 0 else 1); table(g, CX, GY + 20, 700, 270); plate(g, 400, 925, 86, sy=.3); g.fill([(610, 925), (620, 850, 690, 846), (760, 850, 770, 925)], 240); g.line([(764, 880), (806, 852)], 18, 240); g.circ(808, 850, 15, 240, 0)
    k = c01((t - W_(w, 2, d, .3)) / .15); bubble(g, 700, 360, 560, 160, k, tail=(120, 140)); g.text("GET A REAL JOB", 700, 380, 62, a=k)
    if T > 0: preis(g, "+$4", 215, 300, T / .15, -8, 90)
def change(g, t, d, w):                                    # Muenze schnippen
    k = c01(t / (d * .75)); g.halo = (320, 700, 740, 56); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); f = fig(g, 260, GY, 1.4, eyes=False, hl=(-60, 150), hr=(130, -60 - 30 * math.exp(-8 * t)), br=1, lean=-5); hx, hy = f['head']; g.push(hx, hy, 0, 1.4); g.fill([(-34, -14), (-4, -14), (-8, 8), (-28, 8)], 255); g.fill([(6, -14), (38, -14), (32, 8), (10, 8)], 255); g.line([(-48, -13), (50, -13)], 6); g.line([(-10, 26), (10, 36, 28, 20)], 6); g.pop()
    fig(g, 850, GY, 1.3, flip=True, hair='cap', look=(.5, -.6), brow=2, mouth=(13, 14), hl=(-40, 130), hr=(60, 40)); muenze(g, lerp(450, 770, k), lerp(640, 740, k) - 330 * math.sin(math.pi * k), 48, t * 20)

# ---------- Stoppschild -> Kassenzettel ----------
def achteck(g, x, y, R, txt): g.fill([(x + R * math.cos(math.pi * (i / 4 + .125)), y + R * math.sin(math.pi * (i / 4 + .125))) for i in range(8)], 250, corner=6); g.fill([(x + R * .87 * math.cos(math.pi * (i / 4 + .125)), y + R * .87 * math.sin(math.pi * (i / 4 + .125))) for i in range(8)], None or 250, w=7, lv=0, corner=6); g.text(txt, x, y + R * .26, R * .72, 0)
def stop(g, t, d, w):                                      # Auto wartet ewig am NO-Schild
    j = W_(w, 6, d, .65); k = seg(t, .1, d * .8); g.halo = (720, 640, 760, 50); g.cam(lerp(1.0, 1.09, ss(t / d)), CX, CY + 20); g.ground(); g.line([(800, GY), (800, 620)], 18); achteck(g, 800, 510, 190, "NO"); z = 3 * math.sin(t * 40)
    g.push(320, GY + z * .4); g.fill([(-230, -60), (-226, -150), (-130, -166), (-70, -290), (110, -290), (170, -166), (236, -150), (240, -60)], 14, w=14, corner=16); g.line([(20, -280), (20, -170)], 9); g.line([(-124, -164), (166, -164)], 9)
    for x in (-130, 130): g.circ(x, -50, 54, 0, 14); g.circ(x, -50, 16, 240, 0)
    g.pop(); fig(g, 370, GY - 60, .74, look=(.8, -.4), brow=2.5, mouth=-.7, hl=(60, 60), hr=(90, 50), sit=True, crouch=100, fl=(40, 20), fr=(50, 20), shadow=False) if 0 else None
    g.circ(385, GY - 228, 42, 0, 10); [g.oval(388 + q * 15, GY - 236, 5, 9, 255, 0) for q in (-1, 1)]; g.line([(368, GY - 206), (386, GY - 214, 402, GY - 206)], 6)
    for i in range(3): q = (t * .8 + i / 3) % 1; g.circ(70 - 60 * q, GY - 60 - 70 * q, 14 + 30 * q, None, 6, 200, 1 - q)
    if k > .2: g.push(0, 0); g.al = c01((k - .2) * 2); netz(g, 200, GY - 300, 150, -1, -1); netz(g, 800, 700, 150, -1, 1); g.al = 1; g.pop()
def receipt(g, t, d, w):                                   # Schild druckt Bon
    k = out3(c01(t / (d * .8))); L = 900 * k; g.halo = (CX, 680, 780, 60); g.cam(lerp(1.08, 1.0, ss(t / d)), CX, CY + 20, 1.2 * math.sin(t * 40) * (1 - k)); g.ground(); y0 = 420; P = [(330, y0), (330, y0 + L * .82)]
    for i in range(10): P += [(330 + (i + .5) * 42, y0 + L * .82 + (22 if i % 2 == 0 else 0))]
    P += [(750, y0 + L * .82), (750, y0)]; g.fill(P, 248)
    for i in range(5):
        y = y0 + 130 + i * 90
        if y < y0 + L * .82 - 20: g.text("NO", 372, y, 62, 0, al="l"); g.text("$4.00", 712 - g.tw("$4.00", 62, "black"), y, 62, 0, al="l")
    if k > .97: g.line([(368, 915), (712, 915)], 7, 0); g.text("TOTAL  $20", CX, 985, 58, 0)
    g.box(CX, 370, 560, 150, 28, 14, 15); g.box(CX, 432, 470, 16, 8, 240, 0); g.text("THANK YOU", CX, 386, 66)

# ---------- der, der nie fragt ----------
def never(g, t, d, w):                                     # unter der Glasglocke
    g.halo = (CX, 740, 760, 54); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); fig(g, CX, GY - 24, 1.12, look=(.5 * math.sin(t * 3), 0), brow=1, mouth=.6, hl=(-46, 100), hr=(46, 100)); g.fill([(300, GY - 20), (300, 620), (300, 370, CX, 370), (780, 370, 780, 620), (780, GY - 20)], 255, .07, w=0); g.line([(300, GY - 20), (300, 620), (300, 370, CX, 370), (780, 370, 780, 620), (780, GY - 20)], 11); g.circ(CX, 350, 24, 240, 0); g.box(CX, GY - 10, 620, 34, 12, 240, 0); g.line([(350, 900), (350, 640), (356, 520, 420, 460)], 12, 200, .6)
    for i in range(5):
        q = (t * 1.1 + i * .23) % 1; s_ = 1 if i % 2 else -1; Y = 520 + 110 * (i % 4); x = CX + s_ * (lerp(620, 330, q / .5) if q < .5 else lerp(330, 560, (q - .5) * 2)); y = Y if q < .5 else Y + 500 * (q - .5) ** 2 * 2; nein(g, x, y, .56, s_ * (0 if q < .5 else 200 * (q - .5)))
def asks(g, t, d, w):                                      # Nachricht nie abgeschickt
    g.halo = (CX, 700, 780, 52); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY + 20, -1.5); g.push(CX, 740, 4); g.box(0, 0, 640, 940, 70, 8, 16); g.box(0, -420, 160, 24, 12, 230, 0); g.box(-40, -170, 480, 270, 40, 240, 0); g.text("Hey! Do you", -40, -210, 66, 0); g.text("need help", -40, -140, 66, 0); g.text("with...", -40, -70, 66, 0); g.box(-30, 240, 430, 100, 50, None, 9); g.text("not sent", -50, 256, 50, 200, f="bold"); g.circ(248, 240, 52, 250, 0); g.fill([(228, 264), (228, 216), (274, 240)], 0); g.line([(-200, 210), (-200, 270)], 8, a=1 if int(t * 4) % 2 else 0)
    netz(g, 310, 180, 190, -1, 1); g.pop(); Y = 560 + 26 * math.sin(t * 4); g.line([(740, 300), (740, Y)], 4, 200); g.circ(740, Y + 26, 28, 0, 8); [g.line([(740 + q * 24, Y + 20 + i * 11), (740 + q * 64, Y + i * 24), (740 + q * 70, Y + 34 + i * 24)], 5, corner=5) for q in (-1, 1) for i in range(3)]
def laughs(g, t, d, w):                                    # allein auf der Buehne
    g.halo = (CX, 560, 680, 46); g.cam(lerp(1.06, 1.0, ss(t / d)), CX, CY + 20); g.beam(CX, 80, 100, CX, 800, 420, .4); g.line([(60, 800), (1020, 800)], 13); [g.fill([(q * 0 + (0 if q > 0 else 1080), 200), (q * 170 + (0 if q > 0 else 1080), 200), (q * 90 + (0 if q > 0 else 1080), 500, q * 40 + (0 if q > 0 else 1080), 800), (0 if q > 0 else 1080, 800)], 40, w=9, lv=230) for q in (1, -1)]
    fig(g, CX, 796, .82, look=(.6 * math.sin(t * 4), .4), brow=2, mouth=0, hl=(-60, 40), hr=(60, 40), bl=1, br=-1)
    for z in range(2):
        for i in range(5): x = 170 + i * 185 + (z % 2) * 0; y = 990 + z * 150; g.box(x, y - 50, 130, 110, 26, 14, 10); g.box(x, y + 24, 150, 36, 12, 14, 10)
    q = (t * .7) % 1; X = lerp(-60, 1140, q); g.circ(X, 1140, 44, None, 7); [g.line([(X, 1140), (X + 42 * math.cos(a + t * 9), 1140 + 42 * math.sin(a + t * 9))], 5) for a in np.arange(0, 6.2, .9)]
def pays(g, t, d, w):                                      # leerer Briefkasten, Motte
    g.halo = (640, 700, 740, 46); g.cam(lerp(1.0, 1.1, ss(t / d)), lerp(CX, 600, t / d), CY + 20); g.ground(); g.line([(700, GY), (700, 880)], 24); g.fill([(520, 880), (520, 740), (520, 620, 640, 620), (800, 620), (920, 620, 920, 740), (920, 880)], 14, w=14, corner=6); g.fill([(520, 880), (520, 740), (520, 620, 620, 620), (720, 620, 720, 740), (720, 880)], 0, w=12); g.fill([(520, 884), (720, 884), (700, 990), (500, 990)], 20, w=11); netz(g, 712, 660, 130, -1, 1)
    fig(g, 250, GY, 1.35, look=(.9, .1), brow=2.5, mouth=-.7, lean=10, hl=(-50, 150), hr=(80, 110), br=1); X, Y = 580 - 40 * c01(t / d) + 30 * math.sin(t * 9), 780 - 420 * c01(t / d) + 30 * math.cos(t * 7); z = abs(math.sin(t * 26)); [g.fill([(X, Y), (X + q * 96 * (.4 + z), Y - 76), (X + q * 78 * (.4 + z), Y + 40)], 235) for q in (-1, 1)]; g.line([(X, Y - 16), (X, Y + 20)], 11, 255)

# ---------- es tut weh ----------
def sting(g, t, d, w):                                     # NO-Biene
    j = W_(w, 3, d, .55); T = t - j; b = math.exp(-6 * T) if T > 0 else 0; k = c01(t / j); X = lerp(1100, 640, in2(k)) if T < 0 else 640 + 300 * out3(c01(T * 1.6)); Y = lerp(420, 860, in2(k)) if T < 0 else 860 - 330 * out3(c01(T * 1.6)); g.halo = (420, 720, 760, 52); g.cam(lerp(1.0, 1.08, t / d) + .06 * b, CX, CY + 20); g.ground()
    h = 190 * math.sin(math.pi * c01(T / .5)) if T > 0 else 0; fig(g, 400, GY - h, 1.35, flip=True, look=(.5, 0) if T < 0 else (0, -.7), brow=1 if T < 0 else 3, mouth=.5 if T < 0 else (18, 24), hl=(-50, 140) if T < 0 else (-130, -90), hr=(56, 140) if T < 0 else (130, -90), bl=-1 if T > 0 else 1, br=1 if T > 0 else -1, fl=-40 if T < 0 else -90, fr=40 if T < 0 else 90, flu=0 if T < 0 else 60, fru=0 if T < 0 else 60)
    z = abs(math.sin(t * 50)); g.push(X, Y, 0, 1.1); [g.oval(q * 36, -100, 34, 62 * (.4 + .6 * z), 200, 0, a=.7) for q in (-1, 1)]; g.oval(0, 0, 124, 80, 246, 0); [g.line([(q, -68), (q, 68)], 20, 0) for q in (52, 88)]; g.text("NO", -26, 30, 84, 0); g.fill([(-120, -18), (-190, 4), (-120, 26)], 250); g.line([(40, -74), (50, -112)], 1, 0); g.pop(); funken(g, 510, 880, T, 230, 12)
def first(g, t, d, w):                                     # im Bett, Regenwolke, NO auf dem Bauch
    g.halo = (CX, 760, 760, 44); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY + 20); g.ground(); g.line([(120, GY), (120, 720)], 18); g.line([(970, GY), (970, 880)], 18); g.box(545, 1050, 850, 130, 20, 14, 13); g.box(230, 950, 190, 90, 34, 240, 0); g.circ(300, 910, 74, 0, 14); 
    for q in (-1, 1): g.oval(300 + q * 25, 902, 8, 12, 255, 0); g.line([(300 + q * 40, 872), (300 + q * 14, 860)], 7)
    g.line([(278, 946), (300, 930, 322, 946)], 7); z = 10 * math.sin(t * 3); g.fill([(370, 990), (400, 900 + z, 600, 890 + z), (900, 900, 960, 990), (960, 1080), (370, 1080)], 40, w=12); nein(g, 640, 800 + z, 1.45, -4)
    g.push(600, 480 + 8 * math.sin(t * 2)); [g.circ(X, Y, R, 60, 0) for X, Y, R in ((-150, 20, 74), (-50, -30, 100), (80, -20, 92), (170, 24, 70))]; g.box(10, 50, 420, 84, 42, 60, 0); g.pop(); q = np.random.RandomState(5)
    for i in range(22): x, p, v = q.uniform(410, 800), q.uniform(0, 1), q.uniform(1.6, 2.2); z = (p + t * v) % 1; y = 580 + 300 * z; g.line([(x, y), (x - 8, y + 30)], 5, 210) if not (470 < x < 830 and y > 660) else None
def sandwich(g, t, d, w):                                  # kaut, waehrend Megafon bruellt
    j = W_(w, 5, d, .5); z = abs(math.sin(t * 9)); g.halo = (350, 700, 760, 56); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); f = fig(g, 300, GY, 1.6, look=(-.2, .2), brow=0, mouth=(12, 4 + 9 * z), blink=.55, hl=(-50, 150), hr=(74, -60 + 10 * z), br=-1); brot(g, f['hr'][0] + 10, f['hr'][1] - 34, 1.1, -10, 1 + int(3 * c01((t - j) / (d - j + .01))) if t > j else 0)
    fig(g, 900, GY, 1.2, flip=True, look=(.6, 0), brow=-3, mouth=0, hl=(-40, 130), hr=(66, -50), br=1); g.push(740, 610, 0); g.fill([(80, -22), (-90, -96), (-90, 96), (80, 22)], 240, corner=8); g.oval(-92, 0, 26, 96, 14, 11); g.pop()
    for i in range(3): q = (t * 1.3 + i / 3) % 1; nein(g, lerp(650, 610, q), 590 - 390 * q, .3 + .36 * q, -14 * q) if q > .06 else None
    preis(g, "NO #10", 830, 330, t / .15, 5, 74)
def good(g, t, d, w):                                      # jongliert mit NOs
    j = W_(w, 6, d, .7); g.halo = (CX, 640, 800, 60); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); g.beam(CX, 40, 220, CX, GY, 900, .3); z = math.sin(t * 9); g.circ(CX, GY - 88, 88, 14, 14); g.line([(CX - 84, GY - 88 + 20 * z), (CX, GY - 60, CX + 84, GY - 88 - 20 * z)], 8); fig(g, CX, GY - 178, 1.05, fl=-30, fr=30, look=(0, -.8), brow=1, mouth=1.8, hl=(-110, -10 - 26 * z), hr=(110, -10 + 26 * z), bl=-1, br=1, shadow=False, lean=3 * z)
    for i in range(6): a = t * 3.4 + i * math.pi / 3; nein(g, CX - 350 * math.cos(a), 560 - 220 * math.sin(a), .66, 20 * math.sin(a * 2))
    if t > j: [star(g, x, y, 44 * abs(math.sin(t * 8 + x))) for x, y in ((160, 900), (930, 880), (CX, 300))]

# ---------- mehr wert ----------
def twenty(g, t, d, w):                                    # aus 50 Tueren werden 20
    j = W_(w, 4, d, .55); g.halo = (CX, 640, 800, 54); g.cam(lerp(1.0, 1.08, ss(t / d)), CX, CY - 20); k = ss((t - j * .3) / (j * .8)); 
    for i in range(50):
        x0, y0 = 117 + (i % 10) * 94, 380 + (i // 10) * 160
        if i < 20: x, y = lerp(x0, 180 + (i % 5) * 180, k), lerp(y0, 420 + (i // 5) * 205, k); tuerchen(g, x, y, lerp(1.02, 1.42, k), 2 if i == 19 and t > j else 1, 1)
        elif k < 1: tuerchen(g, x0 + (i % 3 - 1) * 200 * k, y0 + 1000 * k * k, 1.02 * (1 - .5 * k), 1, 1)
    g.text("20" if t > j else str(int(lerp(50, 20, k))), CX, 275, 140)
def ten(g, t, d, w):                                       # Preisschild klappt um
    j = W_(w, 5, d, .6); T = t - j; b = math.exp(-6 * T) if T > 0 else 0; g.halo = (CX, 620, 800, 60 + 20 * b); g.cam(lerp(1.0, 1.1, ss(t / d)) + .06 * b, CX, CY + 20); g.ground(); f = fig(g, CX, GY, 1.3, look=(0, -.8), brow=1, mouth=.8 if T < 0 else (14, 15), hl=(-104, -128), hr=(104, -128), bl=-1, br=1); y = f['head'][1] - 215; nein(g, CX, y, 1.95, 2 * math.sin(t * 5)); g.line([(CX + 190, y + 100), (CX + 230, y + 190)], 6)
    k = abs(math.cos(math.pi * c01((T + .1) / .2))) if abs(T) < .1 else 1; g.push(CX + 250, y + 260, 8, 1 + .3 * b, max(.05, k)); g.box(0, 0, 250, 140, 18, 250, 0); g.text("$10" if T > 0 else "$4", 0, 36, 104, 0); g.line([(-90, 0), (90, 0)], 0.1, 0); g.pop()
    if T > 0: funken(g, CX + 250, y + 260, T, 200, 12)
def promise(g, t, d, w):                                   # Kristallkugel zuckt die Schultern
    j = W_(w, 4, d, .75); g.halo = (CX, 760, 720, 54); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); f = fig(g, CX, GY - 40, 1.3, look=(0, .6), brow=2, mouth=.2, hl=(-140, 40 + 10 * math.sin(t * 7)), hr=(140, 40 - 10 * math.sin(t * 7)), bl=-1, br=1); g.fill([(f['head'][0] - 100, f['head'][1] - 40), (f['head'][0], f['head'][1] - 250), (f['head'][0] + 100, f['head'][1] - 40)], 16, w=12, corner=8); star(g, f['head'][0], f['head'][1] - 110, 36)
    g.box(CX, GY - 40, 640, 120, 14, 14, 13); g.glow(CX, 930, 260, 255, .5); g.circ(CX, 940, 150, 6, 14); g.text("?" if t < j else "NOPE", CX, 975 if t < j else 962, 150 if t < j else 74); [g.circ(CX + 190 * math.cos(t * 2 + i), 930 + 160 * math.sin(t * 2.6 + i * 2), 6, 220, 0) for i in range(6)]
def eighty(g, t, d, w):                                    # lange Strasse, Schilder 50-60-70-80
    k = ss(t / d); g.halo = (560, 640, 760, 48); g.cam(lerp(1.0, 1.05, k), CX, CY + 20); g.ground(); X = -1500 * k
    for i, n in enumerate((50, 60, 70, 80)): x = 520 + i * 480 + X; g.line([(x, GY), (x, 700)], 14); b = 1.25 if i == 3 else 1; g.push(x, 620, -3, b); g.box(0, 0, 250, 170, 18, 250 if i == 3 else 14, 0 if i == 3 else 12); g.text(str(n), 0, 45, 124, 0 if i == 3 else 255); g.pop()
    [g.line([(x + X * 1.0 % 260 - 260, GY + 34), (x + X * 1.0 % 260 - 140, GY + 34)], 9, 160) for x in range(0, 1500, 260)]; fig(g, 300, GY, 1.2, walk=t * 4.2, look=(.8, 0), brow=2, mouth=(9, 8)); [g.circ(250 - 46 * ((t * 2 + i / 3) % 1), 560 - 40 * ((t * 2 + i / 3) % 1), 8, 240, 0, a=1 - (t * 2 + i / 3) % 1) for i in range(3)]
def zero(g, t, d, w):                                      # Taschenrechner
    j = W_(w, 5, d, .65); T = t - j; g.halo = (CX, 640, 780, 54); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20, -1); g.push(CX, 720, 3); g.box(0, 0, 620, 900, 46, 12, 16); g.box(0, -290, 520, 200, 18, 246, 0); s = "$0" if T > 0 else "0 x $200"; g.text(s, 230 - g.tw(s, 150 if T > 0 else 98, "black"), -240 if T > 0 else -256, 150 if T > 0 else 98, 0, al="l")
    for i in range(16): x, y = -195 + (i % 4) * 130, -90 + (i // 4) * 125; p = i == (15 if t > j - .16 else 12) and (t > j - .16 or t < .3); g.box(x, y, 104, 96, 18, 250 if p or i == 15 else 30, 0 if p or i == 15 else 7, 200); g.text("789/456x123-0.+="[i], x, y + 20, 58, 0 if p or i == 15 else 255)
    g.pop(); k = c01((T + .3) / .25) if T > -.3 else 0; [greif(g, 960, GY + 220, 1.4, (lerp(900, 740, k), 1085), 'hl', look=(-.8, 0), brow=2, mouth=-.6)] if 0 else None
def guar(g, t, d, w):                                      # Urkunde, Stempel
    j = W_(w, 2, d, .45); T = t - j; b = math.exp(-7 * T) if T > 0 else 0; g.halo = (CX, 660, 780, 54); g.cam(lerp(1.0, 1.08, t / d) + .08 * b, CX, CY + 20, 1.6 * b * math.sin(t * 50)); g.push(CX, 700, -3); g.box(0, 0, 800, 720, 14, 246, 0); g.box(0, 0, 750, 670, 8, None, 8, 0); g.text("CERTIFICATE", 0, -220, 80, 0); g.text("$0", 0, 60, 290, 0); g.line([(-260, 270), (-40, 270)], 6, 0); g.line([(-250, 256), (-200, 220, -180, 262), (-150, 226, -110, 250), (-70, 260)], 6, 0); g.pop()
    if T > 0: g.push(620, 860, -13, 1 + .25 * b); g.box(0, 0, 690, 160, 16, 0, 0); g.box(0, 0, 690, 160, 16, 0, 12); g.text("GUARANTEED", 0, 34, 94); g.pop()
    Y = lerp(200, 790, in2(c01(t / j))) if T < 0 else 790 - 700 * out3(c01(T / .4)); g.box(620, Y - 160, 90, 190, 30, 250, 9, 0); g.box(620, Y - 40, 420, 70, 16, 250, 9, 0)

# ---------- morgen ----------
def tomorrow(g, t, d, w):                                  # Fernglas weg
    j = W_(w, 3, d, .4); T = t - j; k = c01((t - W_(w, 7, d, .75)) / .4); g.halo = (CX, 900, 800, 70); g.cam(lerp(1.0, 1.08, ss(t / d)), CX, CY + 20); y = lerp(1240, 1040, ss(t / d)); g.circ(760, y, 190, 246, 0); [g.line([(760 + 230 * math.cos(a + t * .3), y + 230 * math.sin(a + t * .3)), (760 + 300 * math.cos(a + t * .3), y + 300 * math.sin(a + t * .3))], 13) for a in np.arange(0, 6.2, .52)]; g.box(CX, GY + 260, 1400, 520, 0, 0, 0); g.ground()
    f = fig(g, 300, GY, 1.4, look=(.8, -.1), brow=-1, mouth=.5 if k <= 0 else 1.5, hl=(-50, 150), hr=(96, -92) if k <= 0 else (150, -70 + 60 * k), br=1); X, Y, r = (f['head'][0] + 90, f['head'][1] - 6, 6 * math.sin(t * 3)) if k <= 0 else (f['head'][0] + 90 + 700 * k, f['head'][1] - 400 * k + 620 * k * k, 500 * k); g.push(X, Y, r); [(g.box(0, q * 24, 130, 40, 12, 246, 6, 0), g.box(68, q * 24, 26, 52, 8, 246, 6, 0)) for q in (-1, 1)]; g.pop()
    if k <= 0: g.push(720, 420, 5, back(c01(t / .2))); g.box(0, 0, 330, 160, 24, None, 11, dash=(28, 20)); g.text("YES?", 0, 40, 112, 200); g.pop()
def collect(g, t, d, w):                                   # NOs pfluecken wie Aepfel
    g.halo = (640, 600, 800, 58); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); baum(g, 700, GY, 1.12); [nein(g, x, y + 5 * math.sin(t * 5 + x), .5, r) for x, y, r in ((500, 560, -8), (880, 590, 9), (700, 420, 4), (610, 690, 6), (840, 440, -7))]; X = 330 + 40 * math.sin(t * 5); f = fig(g, X, GY, 1.3, look=(.5, -.5), brow=1, mouth=(13, 13), hl=(-90, 86), hr=(90, 86), bl=1, br=-1, fl=-46, fr=46); y = f['hr'][1]
    n = int(4 * c01(t / d * 1.2)); [nein(g, X - 60 + (i % 2) * 120, y - 40 - (i // 2) * 44, .46, (-9, 12, 6, -5)[i]) for i in range(n)]; g.fill([(X - 160, y - 30), (X + 160, y - 30), (X + 120, y + 130), (X - 120, y + 130)], 14, w=13, corner=10); [g.line([(X - 146 + i, y + 20 + i * .3), (X + 146 - i, y + 20 + i * .3)], 6, 190) for i in (0, 60)]
    for i in range(3): q = (t * 1.5 + i / 3) % 1; nein(g, lerp(560, X + 20, q), lerp(560, y - 60, q * q), .46, 160 * q)

# ---------- Schluss: dieselbe Tuer ----------
def again(g, t, d, w):                                     # wie Bild 1, aber er steht
    j = W_(w, 4, d, .6); T = t - j; b = math.exp(-6 * T) if T > 0 else 0; g.halo = (720, 720, 800, 58); g.cam(lerp(1.0, 1.08, t / d) + .07 * b, CX, CY + 20, 2.4 * b * math.sin(t * 46)); g.ground(); tuerr(g, 800, GY, 330, 760, c01(1 - max(0, T) / .09) * .9)
    f = fig(g, 300, GY, 1.3, look=(.8, -.1), brow=0, mouth=1.4, hl=(-60, 60), hr=(110, -60 + 14 * math.sin(t * 20)) if T < 0 else (134, -30), bl=1, br=1, lean=-3 * b)
    if T > 0: q = c01(T / .18); nein(g, lerp(760, f['hr'][0] + 100, q), lerp(640, f['hr'][1] - 40, q), lerp(.5, 1.05, q), lerp(20, -6, q)); funken(g, 640, 700, T, 420, 16)
    else: g.push(585, 560, -6); g.box(0, 0, 150, 96, 22, 250, 0); g.text("Hi!", 0, 24, 64, 0); g.pop()
def thanks(g, t, d, w):                                    # Verbeugung mit Hut
    k = seg(t, .05, d * .6); g.halo = (420, 720, 760, 58); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); tuerr(g, 900, GY, 280, 740, 0); f = fig(g, 280, GY, 1.4, lean=42 * k, tilt=8 * k, look=(.5, .3), brow=1, mouth=1.8, blink=1 - .75 * k, hl=(-110, 60 - 90 * k), hr=(80 + 40 * k, lerp(-120, 110, k)), bl=-1, br=1); x, y = f['hr']; g.push(x, y, 40 + 50 * k); g.box(0, 0, 170, 18, 8, 250, 0); g.box(0, -62, 110, 112, 8, 250, 0); g.box(0, -20, 110, 16, 0, 0, 0); g.pop()
    q = back(c01((t - W_(w, 1, d, .35)) / .16)); g.push(370, 400, -5, max(.01, q)); g.box(0, 0, 580, 140, 24, 250, 0); g.text("THANK YOU!", 0, 28, 74, 0); g.pop()
def paid(g, t, d, w):                                      # Briefschlitz spuckt Geld
    j = W_(w, 2, d, .4); T = t - j; g.halo = (CX, 700, 800, 68); g.cam(lerp(1.0, 1.08, ss(t / d)), CX, CY + 20, .8 * math.sin(t * 30) * (T > 0)); g.ground(); tuerr(g, 800, GY, 330, 760, 0); g.box(800, 800, 200, 40, 12, 240, 0); g.box(800, 800, 170, 16, 8, 0, 0); g.text("NO", 800, 660, 120)
    q = np.random.RandomState(8)
    for i in range(26):
        u = T - i * .035
        if u > 0: vx, vy = q.uniform(-1050, -350), q.uniform(-900, -100); gy = GY - 14 - q.uniform(0, 1) ** 2 * 120; z = min(u, 1.2); x, y = 720 + vx * out3(c01(z / 1.1)) * .75, 800 + vy * z + 1500 * z * z; e = y > gy; g.push(x, min(y, gy), (q.uniform(-20, 20) if e else 300 * u + i * 40), .46); schein(g, 0, 0, 0, 1., "4"); g.pop()
        else: q.uniform(0, 1, 3)
    fig(g, 300, GY, 1.3, look=(.6, -.2), brow=2, mouth=(17, 17) if T > 0 else 1.2, hl=(-120, -110) if T > 0 else (-50, 130), hr=(120, -110) if T > 0 else (60, 120), bl=-1 if T > 0 else 1, br=1 if T > 0 else -1, hy=-14 * abs(math.sin(t * 10)) * (T > 0))

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
SZENEN['math'] = rechne; SZENEN['slice'] = salami
WEICH = {"never": .12, "tomorrow": .15}
WISCH = {"fifty", "email", "cousin", "sandwich", "eighty", "collect"}
RUHIG = {"first", "laughs"}
