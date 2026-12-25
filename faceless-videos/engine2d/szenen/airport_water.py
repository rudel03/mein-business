"""me016 - Airport Water. Szenen: f(g, t, d, w) mit w(i) = Startzeit des i-ten Wortes ab Schnitt (relativ)."""
import math, numpy as np, skia
from leucht import *
from four_percent import handy, funken, greif, herz
from second_job import muenze, haufen, laptop, schein
from shower_idea import W_

SKRIPT = [
 (1, "*Beep.* | That's *you.* | *Eighteen* bucks | an hour.", [("beep", 0)]),
 (1, "Two *thousand* hours | a year. | On *sale.*", [("sale", 0)]),
 (1, "Who *picked* | that number? | *You?* | No. *Greg.*", [("who", 0), ("greg", 5)]),
 (1, "Greg has | a *spreadsheet.* | And a *budget.* | He said | a *number.* | You said | \"*sounds* good!\" | in *two* seconds.", [("sheet", 0), ("offer", 7), ("nod", 11)]),
 (1, "He had *more* | in the *drawer.*", [("more", 0)]),
 (1, "And you *work* hard. | I *know* you do. | But *hard* | isn't what | gets *paid.*", [("hard", 0), ("notpaid", 8)]),
 (1, "Look at *water.* | *One* buck | at the *store.* | *Three* at | the *gym.* | *Six* at | the *airport.*", [("water", 0), ("store", 3), ("gym", 8), ("airport", 12)]),
 (1, "*Same* damn water. | It didn't | work *harder.* | It changed *shelves.*", [("same", 0), ("sweat", 3), ("shelves", 7)]),
 (1, "So what's | *your* airport? | Where are people | *thirsty* | for what | *you* can do?", [("yourair", 0), ("thirsty", 4)]),
 (1, "Learn the thing | *nobody* else | wants to learn.", [("learn", 0)]),
 (1, "Then say | a *bigger* number. | Out *loud.* | And shut *up.*", [("bigger", 0), ("shutup", 7)]),
 (1, "Your voice | is gonna *shake.* | Say it *anyway.*", [("shake", 0)]),
 (1, "Some will | say *no.* | *Good.* | Wrong *shelf.*", [("nope", 0), ("wrong", 4)]),
 (1, "But *one* of them | is gonna say: | \"When can you *start?*\"", [("start", 0)]),
 (1, "And the next time | somebody tries | to *scan* you?", [("scan", 0)]),
 (1, "*You* hold | the *scanner.*", [("hold", 0)]),
]

# ---------- Bausteine ----------
def flasche(g, x, y, s=1., r=0, preis=None, gesicht=True, mund=1., k=1., blick=0):
    """Wasserflasche mit Gesicht; (x, y) = Boden Mitte"""
    g.push(x, y, r, s); g.fill([(-70, 0), (-70, -210), (-70, -270, -30, -290), (-30, -330), (30, -330), (30, -290), (70, -270, 70, -210), (70, 0)], 10, w=11, corner=14); g.box(0, -350, 78, 40, 8, 250, 0)
    v = 3 * math.sin(g.T * 5); g.fill([(-62, -8), (-62, -196 + v), (0, -196 - v * 2, 62, -196 + v), (62, -8)], 90, corner=8)
    if gesicht: 
        for q in (-1, 1): g.oval(q * 24 + blick, -140, 8, 13, 255, 0)
        g.line([(-18 + blick, -104 - 3 * mund), (blick, -104 + 14 * mund, 18 + blick, -104 - 3 * mund)], 7)
    g.pop()
    if preis and k > .02: g.push(x, y + 74 * s, -4, k * s); g.box(0, 0, 190, 100, 14, 250, 0); g.text(preis, 0, 28, 80, 0); g.pop()
def scanner(g, x, y, s=1., r=0, strahl=0., l=300):
    """Handscanner, Spitze zeigt nach links; (x, y) = Spitze"""
    g.push(x, y, r, s)
    if strahl > 0: g.fill([(-10, -14), (-10, 14), (-l, 120), (-l, -120)], 255, .20 * strahl); g.line([(-l, -112), (-l, 112)], 9, 255, strahl)
    g.fill([(0, -36), (120, -50), (140, 30), (0, 34)], 12, w=11, corner=10); g.fill([(70, 24), (130, 24), (160, 150), (100, 156)], 12, w=11, corner=10); g.line([(0, -30), (0, 30)], 12); g.pop()
def barcode(g, x, y, b, h, v=0):
    X = x - b / 2; r = np.random.RandomState(7)
    while X < x + b / 2 - 6: q = r.choice([4, 6, 10]); g.line([(X, y - h / 2), (X, y + h / 2)], q, v); X += q + r.choice([6, 9])
def regal(g, y, a=0, x0=60, x1=1020): g.box((x0 + x1) / 2, y + 12, x1 - x0, 24, 6, 14, 10)
def greg(g, x, y, s, **k):
    f = fig(g, x, y, s, **k); m = -1 if k.get('flip') else 1; X, Y = f['sh']; g.fill([(X - 8 * s, Y - 2), (X + 8 * s, Y - 2), (X + 18 * s, Y + 100 * s), (X, Y + 122 * s), (X - 18 * s, Y + 100 * s)], 255)
    hx, hy = f['head']; g.line([(hx - 40 * s, hy - 46 * s), (hx, hy - 78 * s, hx + 44 * s, hy - 44 * s)], 10 * s); return f
def schreibtisch(g, x, y=GY, b=520): g.box(x, y - 130, b, 250, 12, 10, 12); g.line([(x - b / 2 - 24, y - 258), (x + b / 2 + 24, y - 258)], 18)
def kiste(g, x, y, r, s, txt="?"): g.push(x, y, r, s); g.box(0, 0, 150, 130, 10, 12, 10); g.text(txt, 0, 24, 64); g.pop()

# ---------- 1 Hook: du auf dem Kassenband ----------
def beep(g, t, d, w):
    j = .3; T = t - j; g.halo = (520, 700, 760, 50); bl = math.exp(-5 * max(0, T)) if T > 0 else 0; g.cam(lerp(1.03, 1.12, t / d) + .04 * bl, CX, CY + 20, lerp(-1, 1, t / d)); g.ground()
    g.box(CX, 1080, 1000, 120, 60, 10, 13)
    for i in range(12): q = (i / 12 + t * .12) % 1; g.line([(70 + 940 * q, 1024), (70 + 940 * q, 1010)], 8, 150)
    for x in (130, 335, 540, 745, 950): g.circ(x, 1080, 34, None, 9, 200); q = -t * 4; g.line([(x, 1080), (x + 30 * math.cos(q), 1080 + 30 * math.sin(q))], 7, 200)
    # liegende Figur
    x = 500 - 40 * t / d; y = 960; g.push(x, y); g.line([(170, 0), (-90, 0)], 19); g.line([(-90, 0), (-190, -16), (-300, 4)], 19, corner=20); g.line([(-90, 0), (-200, 22), (-310, 26)], 19, corner=20); g.line([(130, 0), (60, -44 + 6 * math.sin(t * 12)), (0, -20)], 17, corner=20); g.line([(170, 0), (196, 0)], 19); g.circ(262, -14, 72, 0, 15)
    for q in (-1, 1): g.oval(262 + q * 24, -26, 8, 15 if bl < .4 else 4, 255, 0); g.line([(262 + q * 36, -58), (262 + q * 14, -66)], 7)
    g.oval(262, 18, 13, 11 + 6 * bl, 0, 7); g.box(40, -4, 170, 92, 6, 250, 0); barcode(g, 40, -14, 140, 56); g.text("0 18 0042", 40, 36, 20, 0); g.pop()
    # Kassierer-Arm mit Scanner von oben rechts, Strahl nach unten auf den Barcode
    g.push(560 - 40 * t / d, 590, -78 + 3 * math.sin(t * 6)); scanner(g, 0, 0, 1.15, 0, .55 + .45 * bl, 300); g.pop()
    g.line([(1140, 230), (800, 260), (640, 500)], 40, corner=60)
    # Kassen-Anzeige
    [g.line([(x, -60), (x, 380)], 9, 170) for x in (170, 390)]; k = 1 + .1 * bl; g.push(280, 480, -3, k); g.box(0, 0, 400, 210, 22, 250 if bl > .35 else 8, 13); v = 0 if bl > .35 else 255; g.text("$18.00", 0, 18, 92, v); g.text("PER HOUR", 0, 74, 40, v); g.pop()
    if T > 0: funken(g, 500, 930, T, 260, 14)

def sale(g, t, d, w):                                      # Einkaufswagen voller Stunden
    j = W_(w, 5, d, .65); T = t - j; g.halo = (CX, 700, 760, 44); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 30); g.ground(); r = np.random.RandomState(3); n = int(26 * c01(t / (d * .6)))
    for i in range(n): X, Y = 330 + (i % 7) * 74 + r.uniform(-8, 8), 800 - (i // 7) * 74 + r.uniform(-8, 8); clock(g, X, Y, 42, i + t * 2)
    g.fill([(230, 790), (860, 790), (800, 1040), (300, 1040)], 10, w=13, corner=8); [g.line([(230 + 630 * q, 790), (300 + 500 * q, 1040)], 6, 170) for q in (.2, .4, .6, .8)]; g.line([(250, 880), (840, 880)], 6, 170); g.line([(275, 960), (815, 960)], 6, 170); g.line([(860, 790), (930, 700), (1000, 700)], 14, corner=10)
    for x in (370, 730): g.line([(x, 1040), (x, 1110)], 11); g.circ(x, 1140, 34, 0, 11)
    k = back(c01(T / .2)) if T > 0 else 0
    if k > .02: g.push(545, 920, -8, k); g.fill([(-250 + 0, -70), (250, -70), (290, 0), (250, 70), (-250, 70), (-290, 0)], 250); g.text("ON SALE", 0, 38, 108, 0); g.pop()
def who(g, t, d, w):
    j = W_(w, 4, d, .7); T = t - j; g.halo = (CX, 640, 740, 42); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); a = t * 16; g.box(CX, 420, 520, 230, 24, 8, 13); s = f"${int(11 + (t * 23) % 17)}" if T < 0 else "$18"; g.text(s, CX, 476, 170)
    f = fig(g, CX, GY, 1.2, look=(.4 * math.sin(t * 5), -.7), brow=2, mouth=(11, 9), hl=(-30, 60) if T > 0 else (-60, 160), hr=(74, -40), br=1, bl=1)
    for i in range(3): g.text("?", 220 + i * 320 + (0 if i != 1 else 400), 800 - 60 * (i % 2) + 14 * math.sin(t * 6 + i), 120, 200) if i != 1 else None

# ---------- Greg ----------
def gregauf(g, t, d, w):                                   # Greg im Rampenlicht
    j = W_(w, 1, d, .45); T = t - j; k = seg(t, j - .12, j + .05); g.halo = (CX, 700, 640, 24 + 30 * k); g.cam(1.02 + (.06 * math.exp(-7 * T) if T > 0 else 0) + .03 * t, CX, CY + 30); g.ground(); g.beam(CX, 60, 140, CX, GY + 20, 640, .3 * k)
    greg(g, CX, GY, 1.45, look=(.1, 0), blink=.55, mouth=.8, hl=(-60, 150), hr=(74, 30), br=1); g.box(CX + 128, 760, 70, 80, 8, 245, 0); g.arc(CX + 168, 760, 22, -90, 180, 8)
    if T > 0: g.push(800, 420, 6, back(c01(T / .2))); g.box(0, 0, 360, 170, 14, 250, 0); g.text("hi, i'm", 0, -24, 46, 0, f="bold"); g.text("GREG", 0, 54, 86, 0); g.pop()
def sheet(g, t, d, w):
    j = W_(w, 4, d, .6); g.halo = (CX, 640, 760, 40); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY + 10); g.box(CX, 640, 900, 780, 18, 246, 0); g.box(CX, 300, 900, 100, 18, 20, 11); g.text("budget_FINAL_v7", CX, 318, 56, f="bold")
    for i in range(6): g.line([(90, 400 + i * 100), (990, 400 + i * 100)], 4, 150)
    for x in (430, 720): g.line([(x, 350), (x, 1030)], 4, 150)
    for i, (a, b, c) in enumerate((("chairs", "$900", "ok"), ("plants", "$400", "ok"), ("snacks", "$2k", "ok"), ("you", "$18", "lol"), ("golf", "$9k", "ok"))):
        if t > .05 + i * d * .1:
            if a == "you" and t > j - .1: g.box(CX, 750, 890, 96, 6, 0, 0)
            v = 255 if a == "you" and t > j - .1 else 40; g.text(a, 260, 470 + i * 100, 58, v, f="bold"); g.text(b, 575, 470 + i * 100, 58, v); g.text(c, 850, 470 + i * 100, 58, v, f="bold")
def offer(g, t, d, w):                                     # Zettel ueber den Tisch
    k = seg(t, .08, d * .7, out3); g.halo = (CX, 700, 740, 42); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 30); g.ground(); X = lerp(700, 400, k); greg(g, 860, GY, 1.2, flip=True, look=(.7, .2), blink=.6, mouth=.7, hl=(-50, 150), hr=((860 - X - 60) / 1.2, 86), br=1); fig(g, 180, GY, 1.2, look=(.8, .3), brow=2, mouth=0, hl=(-46, 160), hr=(40, 150)); schreibtisch(g, 530, GY, 480)
    g.push(X, 850, -5); g.box(0, 0, 240, 130, 8, 250, 0); g.text("$18", 0, 34, 98, 0); g.pop()
def nod(g, t, d, w):                                       # Stoppuhr: zwei Sekunden
    j = W_(w, 2, d, .35); g.halo = (420, 660, 740, 48); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); n = 26 * abs(math.sin(t * 9)); f = fig(g, 340, GY, 1.4, hy=n, look=(.3, .1), brow=2, mouth=1.6, hl=(-60, 160), hr=(92, -30), br=1); x, y = f['hr']; g.line([(x, y - 4), (x, y - 50)], 20)
    g.push(790, 620, 4 * math.sin(t * 30) * (t < d * .7)); g.circ(0, 0, 170, 8, 15); g.box(0, -200, 60, 50, 8, 250, 0); a = -math.pi / 2 + 2 * math.pi * .2 * min(2, t * 1.2); g.line([(0, 0), (130 * math.cos(a), 130 * math.sin(a))], 14); [g.line([(145 * math.cos(q * math.pi / 6), 145 * math.sin(q * math.pi / 6)), (124 * math.cos(q * math.pi / 6), 124 * math.sin(q * math.pi / 6))], 7, 200) for q in range(12)]; g.pop(); g.text(f"0:0{min(2, int(t * 1.2 + .3))}", 790, 920, 110)
    bubble(g, 640, 330, 520, 130, back(seg(t, j - .1, j + .1, c01)), (-160, 100)); (g.text("sounds good!", 640, 350, 66) if t > j else None)
def more(g, t, d, w):                                      # Schublade geht auf: voll Geld
    j = W_(w, 2, d, .35); k = seg(t, j - .15, j + .2, back); g.halo = (CX, 760, 760, 40 + 30 * k); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY + 40); g.ground(); f = greg(g, 270, GY, 1.2, look=(.9, .6), mouth=1.3, blink=.6, hl=(-50, 150), hr=(120, 90), br=-1); schreibtisch(g, 660, GY, 560); g.glow(660, 900, 360 * max(.01, k), 255, .5)
    r = np.random.RandomState(5)
    for i in range(9): q = 1 if k > .1 else 0; schein(g, 470 + i * 48, 930 - 60 * k - (i % 3) * 26 * k, r.uniform(-24, 24), .5) if q else None
    g.box(660, 990 + 40 * k, 480 + 30 * k, 130, 12, 14, 12); g.box(660, 990 + 40 * k, 130, 24, 12, None, 9)
    for i in range(4): q = (t * .8 + i / 4) % 1; muenze(g, 520 + i * 95, 880 - 260 * q, 24, t * 5 + i, 250) if k > .5 else None

# ---------- hart arbeiten ----------
def hard(g, t, d, w):                                      # Kistenturm auf dem Ruecken
    j = W_(w, 4, d, .55); g.halo = (CX, 640, 720, 42); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 10); g.ground(); z = 5 * math.sin(t * 26); f = fig(g, CX, GY, 1.2, crouch=46, brow=-3, mouth=(15, 8), look=(0, .1), hl=(-104, -60), hr=(104, -60), bl=-1, br=1, fl=-70, fr=70); hx, hy = f['head']; n = 3 + int(2 * c01(t / d * 1.2)); y = hy - 128
    for i in range(n): kiste(g, hx + z * i * .8, y - i * 118, (-1) ** i * 3 + z * .3, .95 + .2 * (i == 0), ("mon", "tue", "wed", "thu", "fri")[i])
    for i in range(4): q = (t * 1.8 + i / 4) % 1; g.circ(hx + (-1) ** i * (90 + 70 * q), hy - 20 + 120 * q * q, 9, 230, 0, a=1 - q)
def notpaid(g, t, d, w):                                   # Esel gegen Automat: der Schweiss zahlt nicht
    j = W_(w, 5, d, .7); T = t - j; g.halo = (CX, 680, 740, 40); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 30); g.ground(); g.box(740, 740, 420, 860, 26, 10, 14); g.box(740, 460, 330, 160, 12, 0, 10); g.text("INSERT", 740, 440, 50, 200); g.text("SWEAT", 740, 505, 66); g.line([(660, 640), (820, 640)], 18); g.box(740, 1000, 260, 120, 10, 0, 10)
    f = greif(g, 300, GY, 1.3, (640 + 8 * math.sin(t * 22), 640), look=(.8, -.1), brow=-2, mouth=-.5, hl=(-50, 150), br=1)
    for i in range(4): q = (t * 1.6 + i / 4) % 1; x, y = lerp(f['head'][0] + 50, 740, q), lerp(f['head'][1] - 40, 636, q) - 130 * math.sin(math.pi * q); g.fill([(x, y - 24), (x + 18, y + 4, x, y + 16), (x - 18, y + 4, x, y - 24)], 245)
    if T > 0: g.push(740, 1000, -5, back(c01(T / .2))); g.box(0, 0, 230, 90, 10, 250, 0); g.text("$0.00", 0, 26, 70, 0); g.pop()

# ---------- das Wasser ----------
def water(g, t, d, w):
    k = seg(t, 0, .25, back); g.halo = (CX, 700, 720, 54); g.cam(lerp(1.0, 1.16, ss(t / d)), CX, CY + 30); g.ground(); flasche(g, CX, GY - 20, 2.0 * max(.05, k), 3 * wob(t, .9), blick=6 * math.sin(t * 4)); [star(g, CX + 330 * math.cos(a), 760 + 300 * math.sin(a), 34 * max(0, math.sin(t * 7 + a * 3))) for a in (0, 1, 2.1, 3.1, 4.2, 5.2)]
def store(g, t, d, w):                                     # eine von vielen
    j = W_(w, 0, d, .1); g.halo = (CX, 700, 740, 40); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.box(CX, 290, 480, 110, 16, 250, 0); g.text("STORE", CX, 322, 88, 0)
    for y in (690, 1040): regal(g, y)
    for i in range(6): flasche(g, 140 + i * 160, 690, .72, gesicht=False)
    for i in range(6): flasche(g, 140 + i * 160, 1040, .72, gesicht=(i == 2), mund=-.6)
    g.push(CX, 1130, -3, back(seg(t, .05, .25, c01))); g.box(0, 0, 250, 110, 14, 250, 0); g.text("$1", 0, 34, 98, 0); g.pop()
def gym(g, t, d, w):
    g.halo = (CX, 700, 740, 46); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); g.box(CX, 290, 380, 110, 16, 250, 0); g.text("GYM", CX, 322, 88, 0); h = 60 * abs(math.sin(t * 5)); f = fig(g, 300, GY, 1.25, crouch=30, brow=-3, mouth=(14, 8), look=(.6, .1), hl=(-90, -110 - h), hr=(90, -110 - h), bl=-1, br=1); y = (f['hl'][1] + f['hr'][1]) / 2
    g.line([(90, y), (520, y)], 14); [g.box(x, y, 34, 150, 8, 245, 0) for x in (110, 500)]; g.box(790, 1080, 260, 200, 10, 12, 12); flasche(g, 790, 976, 1.05, 2 * wob(t), mund=.6); g.push(790, 1080, -3, back(seg(t, .05, .25, c01))); g.box(0, 0, 200, 110, 14, 250, 0); g.text("$3", 0, 34, 98, 0); g.pop()
def airport(g, t, d, w):                                   # Luxusregal am Gate
    j = W_(w, 0, d, .1); g.halo = (CX, 700, 780, 62); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 20); g.ground(); g.box(CX, 290, 620, 110, 16, 250, 0); g.text("AIRPORT", CX, 322, 88, 0)
    q = t / d; g.push(lerp(-100, 1100, q), lerp(560, 420, q), -10, .8); g.fill([(-130, -14), (110, -22), (150, 0), (110, 18), (-130, 14)], 245); g.fill([(-10, 0), (-70, 80), (-30, 80), (50, 0)], 245); g.fill([(-130, -10), (-160, -70), (-130, -70), (-90, -14)], 245); g.pop()
    g.beam(CX, 360, 120, CX, 1000, 420, .3); g.box(CX, 1080, 330, 200, 10, 12, 13); flasche(g, CX, 976, 1.15, 0, mund=1.4); g.push(CX, 1080, -3, back(seg(t, .05, .25, c01))); g.box(0, 0, 240, 130, 14, 250, 0); g.text("$6", 0, 42, 120, 0); g.pop()
    for i, x in enumerate((130, 285, 800, 950)): fig(g, x, GY, .95, flip=x > CX, look=(.8, -.1), mouth=(9, 9), brow=1, hair=(None, 'pony', 'cap', 'bun')[i], hl=(-50, 160), hr=(76, -10 + 5 * math.sin(t * 9 + i)), br=1)

def same(g, t, d, w):                                      # dreimal identisch
    j = W_(w, 1, d, .35); g.halo = (CX, 700, 760, 46); g.cam(lerp(1.0, 1.07, t / d) + .05 * math.exp(-8 * max(0, t - j)) * (t > j), CX, CY + 20); regal(g, 940)
    for i, p in enumerate(("$1", "$3", "$6")): k = seg(t, i * .06, .2 + i * .06, back); flasche(g, 230 + i * 310, 940, 1.25 * max(.02, k), 0, p, mund=(-.6, .4, 1.4)[i]); 
    for i in range(2): x = 385 + i * 310; (g.line([(x - 34, 700), (x + 34, 700)], 15), g.line([(x - 34, 736), (x + 34, 736)], 15)) if t > j else None
def sweat(g, t, d, w):                                     # Flasche stemmt Hanteln - Preis bleibt
    j = W_(w, 3, d, .7); T = t - j; g.halo = (CX, 700, 740, 44); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); h = 90 * abs(math.sin(t * 6)); X = 430; flasche(g, X, GY, 1.55, 3 * math.sin(t * 12), mund=-1); y = 640 - h
    for q in (-1, 1): g.line([(X + q * 108, 900), (X + q * 190, 800 - h * .5), (X + q * 170, y)], 15, corner=30)
    g.line([(X - 280, y), (X + 280, y)], 14); [g.box(X + q * 260, y, 40, 170, 8, 245, 0) for q in (-1, 1)]
    g.push(850, 860, 4, 1); g.box(0, 0, 250, 150, 14, 250, 0); g.text("$1", 0, 48, 130, 0); g.pop(); g.text("still", 850, 760, 66, 220, c01((t - .15) * 5))
def shelves(g, t, d, w):                                   # springt ein Regal hoeher
    j = W_(w, 1, d, .35); k = seg(t, j - .05, j + .32); g.halo = (700, 600, 760, 52); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 10); regal(g, 1080, 0, 60, 520); regal(g, 640, 0, 560, 1020); [flasche(g, 130 + i * 130, 1080, .62, gesicht=False) for i in (0, 1)]
    x, y = lerp(430, 790, k), lerp(1080, 640, k) - 160 * math.sin(math.pi * k); p = "$1" if k < .6 else "$6"; g.glow(790, 480, 380, 255, .3 * k); flasche(g, x, y, .95, 360 * k, mund=1.3 if k > .5 else .2)
    g.push(290 if k < .6 else 790, 1150 if k < .6 else 730, -3, 1 if k < .6 else back(c01((t - j - .15) / .2))); g.box(0, 0, 210, 110, 14, 250, 0); g.text(p, 0, 34, 98, 0); g.pop(); funken(g, 790, 520, t - j - .3, 260, 14)

# ---------- dein Flughafen ----------
def yourair(g, t, d, w):                                   # Anzeigetafel
    j = W_(w, 2, d, .5); g.halo = (CX, 620, 740, 42); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 20); g.ground(); g.push(0, -50); g.box(CX, 470, 900, 420, 18, 8, 13); g.text("DEPARTURES", CX, 340, 70)
    for i, (a, b) in enumerate((("couch", "never"), ("greg", "delayed"), ("you", "NOW"))):
        y = 440 + i * 86; h = a == "you" and t > j
        if h: g.box(CX, y - 20, 840, 78, 8, 250, 0)
        k = c01((t - .05 - i * .08) * 8); g.text(a, 140, y + 2, 58, 0 if h else 230, k, al="l"); g.text(b if t > .2 + i * .1 else "#%&!", 620, y + 2, 58, 0 if h else 230, k, al="l")
    g.pop(); x = lerp(300, 620, t / d); f = fig(g, x, GY, .98, walk=t * 2.4, look=(.3, -.7), brow=1, mouth=(9, 8), hr=(-84, 110)); hx, hy = f['hr']; g.line([(hx, hy), (hx - 40, GY - 130)], 9); g.box(hx - 60, GY - 80, 110, 120, 12, 12, 10); g.circ(hx - 90, GY - 10, 10, 255, 0); g.circ(hx - 30, GY - 10, 10, 255, 0)
def thirsty(g, t, d, w):                                   # Wueste: alle kriechen zu dir
    j = W_(w, 3, d, .4); g.halo = (760, 640, 760, 52); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 40); g.ground(); g.circ(180, 330, 74, 245, 0); [g.line([(180 + 96 * math.cos(a + t * .4), 330 + 96 * math.sin(a + t * .4)), (180 + 130 * math.cos(a + t * .4), 330 + 130 * math.sin(a + t * .4))], 9, 220) for a in np.arange(0, 6.2, .7)]
    for x, s in ((430, .9),): g.line([(x, 1180), (x, 960)], 34, 110); g.line([(x, 1080), (x - 60, 1080), (x - 60, 1010)], 24, 110, corner=20); g.line([(x, 1050), (x + 54, 1050), (x + 54, 980)], 24, 110, corner=20)
    fig(g, 830, GY, 1.3, look=(-.7, .3), brow=1, mouth=1.1, hl=(-80, -20), hr=(56, 170), bl=-1); flasche(g, 700, 790, .62, -8 + 4 * math.sin(t * 5), mund=1.2)
    for i in range(3):
        x = 90 + i * 175 + 60 * t / d; y = GY - 40; q = math.sin(t * 6 + i); g.line([(x - 90, y + 26), (x - 50, y - 26), (x + 30, y - 34)], 14, corner=16); g.line([(x + 30, y - 34), (x + 70 + 16 * q, y + 28)], 14); g.circ(x + 74, y - 70, 42, 0, 10); g.circ(x + 72, y - 80, 5, 255, 0); g.circ(x + 96, y - 80, 5, 255, 0); g.oval(x + 86, y - 54, 12, 9 + 4 * abs(q), 0, 6); g.fill([(x + 80, y - 48), (x + 92, y - 48), (x + 90, y - 22), (x + 82, y - 22)], 255)
def learn(g, t, d, w):                                     # alle laufen links, du nimmst rechts die Treppe
    j = W_(w, 3, d, .4); g.halo = (820, 560, 740, 48); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); g.box(250, 620, 330, 110, 12, 250, 0); g.text("EASY", 250, 654, 92, 0); g.line([(250, 675), (250, 800)], 12); g.line([(535, 400), (535, GY)], 12); g.box(560, 350, 360, 110, 12, 250, 0); g.text("BORING", 560, 382, 80, 0)
    for i in range(5): h = 90 + i * 130; g.box(610 + i * 78, GY - h / 2, 78, h, 4, 12, 10)
    for i in range(7): x = 60 + i * 64; fig(g, x, GY, .62, walk=t * 2 + i * .4, flip=True, hair=(None, 'bun', 'cap', 'pony')[i % 4], look=(.6, .1), mouth=.6, shadow=False, noise=0)
    n = lerp(0, 3.99, ss(t / d)); i = int(n); fr = ss(n - i); fig(g, 610 + (i + fr) * 78, GY - 90 - (i + fr) * 130 - 40 * math.sin(math.pi * fr), .85, walk=t * 3, look=(.7, -.4), brow=-2, mouth=.8, shadow=False)

# ---------- die groessere Zahl ----------
def bigger(g, t, d, w):                                    # du legst einen riesigen Zettel hin
    j = W_(w, 3, d, .4); k = seg(t, j - .15, j + .12, in2); T = t - j - .12; b = math.exp(-7 * T) if T > 0 else 0; g.halo = (CX, 680, 760, 50); g.cam(lerp(1.0, 1.08, t / d) + .05 * b, CX, CY + 30, 1.5 * b * math.sin(t * 40)); g.ground(); greg(g, 900, GY, 1.15, flip=True, look=(.6, .1), brow=2.5 if T > 0 else 0, blink=1 if T > 0 else .6, mouth=(13, 14) if T > 0 else .5, hl=(-50, 150), hr=(50, 150), hy=-24 * b)
    fig(g, 160, GY, 1.15, look=(.8, .1), brow=-2, mouth=(13, 7 + 7 * abs(math.sin(t * 13))), hl=(-50, 150), hr=(lerp(70, 130, k), lerp(-70, 60, k)), br=1); schreibtisch(g, 530, GY, 460)
    g.push(530, lerp(420, 770, k), lerp(-18, -4, k), 1 + .06 * b); g.box(0, 0, 440, 280, 14, 250, 0); g.text("$60", 0, 72, 200, 0); g.pop()
def shutup(g, t, d, w):                                    # Reissverschluss am Mund
    k = seg(t, .08, d * .7); g.halo = (CX, 660, 700, 46); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, 700); g.circ(CX, 660, 330, 0, 24)
    for q in (-1, 1): g.oval(CX + q * 100, 590, 28, 46, 255, 0); g.line([(CX + q * 160, 480), (CX + q * 64, 458 + 24)], 20)
    x0, x1 = CX - 170, CX + 170; X = lerp(x0, x1, k); g.line([(x0, 800), (x1, 800)], 12)
    if k < 1: g.fill([(X, 800), ((X + x1) / 2, 800 - 56 * (1 - k), x1, 800), ((X + x1) / 2, 800 + 70 * (1 - k), X, 800)], 0, w=12)
    for i in range(18): x = x0 + i * 20; (g.line([(x, 784), (x, 816)], 8) if x < X else None)
    g.box(X, 800, 44, 60, 8, 250, 0); g.box(X, 850, 24, 60, 8, None, 8); [g.line([(CX + 240 + i * 0, 420), (CX + 240, 420)], 1, 0) for i in range(0)]
def shake(g, t, d, w):                                     # zittert von Kopf bis Fuss - sagt es trotzdem
    j = W_(w, 5, d, .6); T = t - j; m = 1 if T < 0 else .35; g.halo = (CX, 680, 740, 44 + 14 * (T > 0)); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 30); g.ground(); z = lambda f, a: a * m * math.sin(t * f)
    fig(g, 400 + z(47, 9), GY, 1.4, look=(.6 + z(39, .1), -.1), brow=2 if T < 0 else -3, mouth=(14, 6 + 4 * abs(math.sin(t * 31))) if T < 0 else (17, 15), hl=(-70 + z(53, 8), 120), hr=(80, 60 + z(45, 9)) if T < 0 else (104, -30), br=1, tilt=z(41, 4)); 
    if T < 0: g.line([(620, 640)] + [(640 + i * 40, 640 + 34 * (-1) ** i * abs(math.sin(t * 9 + i)) + z(33, 6)) for i in range(9)], 11, 235); [g.line([(400 + q * 230, 520 + i * 90), (400 + q * (252 + 10 * math.sin(t * 40)), 550 + i * 90), (400 + q * 230, 580 + i * 90)], 8, 200, corner=4) for q in (-1,) for i in range(3)]
    else: g.push(770, 480, -5, back(c01(T / .2))); g.box(0, 0, 400, 240, 24, 250, 0); g.text("$60", 0, 62, 176, 0); g.pop(); funken(g, 770, 480, T, 330, 16)
def nope(g, t, d, w):                                      # Tueren knallen zu
    g.halo = (CX, 680, 740, 40); g.cam(lerp(1.0, 1.06, t / d), CX, CY + 30); g.ground()
    for i in range(3): 
        j = .08 + i * d * .24; k = seg(t, j, j + .1, in2); x = 220 + i * 320; b = math.exp(-9 * (t - j - .1)) if t > j + .1 else 0; g.box(x, 760, 230, 560, 6, 235 if k < 1 else 0, 13); g.fill([(x - 115, 480), (x - 115 + 230 * max(.12, k), 480 + 40 * (1 - k)), (x - 115 + 230 * max(.12, k), 1040 + 50 * (1 - k)), (x - 115, 1040)], 10, w=12); 
        if k >= 1: g.push(x, 700, -8 + 6 * i, 1 + .3 * b); g.box(0, 0, 190, 100, 12, 250, 0); g.text("NO", 0, 32, 88, 0); g.pop(); g.circ(x + 84, 800, 10, 255, 0)
    fig(g, 540, GY + 30, .0001)
def wrong(g, t, d, w):                                     # Haken dran, weiter
    j = W_(w, 1, d, .4); g.halo = (CX, 680, 740, 44); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); regal(g, 940, 0, -200, 620); [flasche(g, 90 + i * 150, 940, .8, gesicht=False) for i in range(2)]; k = ss(t / d); g.push(300, 1040, -2); g.box(0, 0, 420, 100, 14, 12, 10); g.text("WRONG SHELF", 0, 20, 54); g.pop(); g.ground()
    x = lerp(560, 860, k); y = lerp(940, GY, c01((k - .25) * 4)); fig(g, x, y, 1.15, walk=t * 2.4, look=(.8, 0), brow=1, mouth=1.4, shadow=False)
def start(g, t, d, w):                                     # die eine Tuer mit Licht
    j = W_(w, 7, d, .55); T = t - j; g.halo = (720, 660, 780, 60); g.cam(lerp(1.0, 1.12, ss(t / d)), lerp(CX, 580, ss(t / d)), CY + 30); g.ground(); k = seg(t, .1, .45, out3); g.fill([(660, GY), (900, GY), (lerp(900, 420, k), GY + 40), (lerp(660, 60, k), GY + 40)], 255, .2); g.box(780, 860, 270, 640, 6, 255 * k, 14); f = fig(g, 780, GY, 1.1, hair='bun', v=0 if k > .5 else 255, eyes=False, hl=(-104, -20), hr=(50, 160), bl=-1, shadow=False)
    fig(g, 270, GY, 1.25, look=(.8, -.1), brow=2, mouth=1.5 if T > 0 else (11, 11), hl=(-60, 150) if T < 0 else (-96, -110), hr=(70, 150) if T < 0 else (96, -110), bl=-1, br=1)
    bubble(g, 440, 370, 660, 180, back(seg(t, j - .1, j + .12, c01)), (190, 130)); (g.text("when can", 440, 355, 64), g.text("you start?", 440, 425, 64)) if T > 0 else None

# ---------- Ende ----------
def scan(g, t, d, w):                                      # Scanner kommt - du faengst den Strahl ab
    j = W_(w, 7, d, .75); g.halo = (420, 680, 760, 46); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 20); g.ground(); X = lerp(820, 620, seg(t, .05, d * .6)); f = greif(g, 280, GY, 1.35, (430, 720), look=(.8, 0), brow=-3, mouth=0, hl=(-60, 140), br=1) if t > j - .1 else fig(g, 280, GY, 1.35, look=(.8, 0), brow=-2, mouth=0, hl=(-60, 150), hr=(50, 165))
    scanner(g, X, 720, 1.1, 0, .6 + .4 * math.sin(t * 20), (X - 430) / 1.1 if t > j - .1 else (X - 300) / 1.1); g.line([(1140, 1010), (980, 960), (X + 150, 850)], 40, corner=50); g.circ(X + 150, 846, 40, 255, 0)
def hold(g, t, d, w):                                      # du haeltst ihn: Anzeige springt
    j = W_(w, 3, d, .55); T = t - j; b = math.exp(-5 * T) if T > 0 else 0; g.halo = (CX, 660, 780, 60); g.cam(lerp(1.1, 1.0, ss(t / d)) + .04 * b, CX, CY + 20); g.ground(); f = fig(g, 830, GY, 1.4, look=(-.5, 0), brow=-1.5, mouth=1.4, hl=(-130, 10), hr=(64, 120), bl=-1, br=-1); x, y = f['hl']; scanner(g, x - 90, y - 60, 1.0, 0, .5 + .5 * b, 200)
    g.push(280, 540, -3, 1 + .08 * b); g.box(0, 0, 420, 260, 24, 250 if b > .3 else 8, 14); v = 0 if b > .3 else 255; n = int(18 + 42 * c01((t - .1) / max(.2, j - .1))); g.text(f"${n}.00", 0, 20, 92, v); g.text("PER HOUR", 0, 84, 42, v); g.pop(); g.line([(280, 680), (280, GY)], 13, 190); funken(g, 270, 560, T, 420, 18); confetti(g, 300, 500, T, 40) if T > 0 else None

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
SZENEN['greg'] = gregauf
WEICH = {"wrong": .15}
WISCH = {"sheet", "store", "gym", "airport", "start"}
RUHIG = {"shutup"}
