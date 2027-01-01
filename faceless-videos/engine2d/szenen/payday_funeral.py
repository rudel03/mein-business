"""me018 - Payday Funeral. Szenen: f(g, t, d, w) mit w(i) = Startzeit des i-ten Wortes ab Schnitt (relativ)."""
import math, numpy as np, skia
from leucht import *
from four_percent import handy, funken, greif, herz
from second_job import muenze, haufen, laptop, schein, sofa, reich
from shower_idea import W_

SKRIPT = [
 (1, "Your *paycheck* | just *died.* | It was | *four* days old.", [("funeral", 0), ("stone", 4)]),
 (1, "Cause of *death?* | \"I *deserve* this.\"", [("death", 0), ("deserve", 3)]),
 (1, "Forty bucks | on *tacos.* | Sixty on *shoes* | you'll wear *twice.*", [("tacos", 0), ("shoes", 4)]),
 (1, "And a *gym* | you visit | like a *museum.*", [("museum", 0)]),
 (1, "And the *worst* part? | You *worked* | for that money. | Forty *damn* hours.", [("worst", 0), ("hours", 9)]),
 (1, "Look. | You're not *bad* | with money. | You just keep | *firing* it.", [("look", 0), ("firing", 6)]),
 (1, "Every *dollar* | you get | is an *employee.*", [("crew", 0)]),
 (1, "And every *Friday,* | you send them | *all* home.", [("home", 0)]),
 (1, "They barely got | to take their | *coats* off!", [("coats", 0)]),
 (1, "You know who | *doesn't?* | Your *landlord.* | His dollars | work *nights.*", [("landlord", 0), ("nights", 6)]),
 (1, "So next *payday,* | before *anybody* else | gets paid, | *hire* five.", [("payday", 0), ("before", 3), ("hire", 8)]),
 (1, "Not the *leftovers.* | The *first* five.", [("leftover", 0), ("first5", 3)]),
 (1, "Buy the *mop.* | The *mic.* | The *class.* | The thing that | makes *more* of them.", [("mop", 0), ("mic", 3), ("klass", 5), ("press", 7)]),
 (1, "*Some* won't | come *back.*", [("lost", 0)]),
 (1, "But *one* night, | one of them | comes *home* | with a *friend.*", [("wait", 0), ("friend", 3)]),
 (1, "And then *four.* | And then you're | gonna need a | *bigger* couch.", [("four", 0), ("couch", 3)]),
 (1, "So *cancel* | the *funeral.*", [("cancel", 0)]),
 (1, "This one's | still *breathing.*", [("breath", 0)]),
]

# ---------- Bausteine ----------
def gesicht(g, x, y, s, look=(0, 0), mund=1., brauen=0, tot=False, blink=1., v=0):
    for q in (-1, 1):
        X, Y = x + q * 24 * s + look[0] * 9 * s, y - 8 * s + look[1] * 7 * s
        if tot: g.line([(X - 10 * s, Y - 10 * s), (X + 10 * s, Y + 10 * s)], 7 * s, v); g.line([(X + 10 * s, Y - 10 * s), (X - 10 * s, Y + 10 * s)], 7 * s, v)
        else:
            g.oval(X, Y, 7 * s, (12 * blink + 1.5) * s, v, 0)
            if brauen: g.line([(X - 11 * s, Y - (24 - q * 5 * brauen) * s), (X + 11 * s, Y - (24 + q * 5 * brauen) * s)], 6 * s, v)
    X, Y = x + look[0] * 9 * s, y + 24 * s
    if isinstance(mund, tuple): g.oval(X, Y, mund[0] * s, mund[1] * s, v, 0)
    else: g.line([(X - 15 * s, Y - 4 * mund * s), (X, Y + 12 * mund * s, X + 15 * s, Y - 4 * mund * s)], 6 * s, v)
def note(g, b=210, h=126):
    """Scheinkoerper um (0,0)"""
    g.box(0, 0, b, h, 12, 246, 0); g.box(0, 0, b - 20, h - 20, 7, None, 4, 90)
    for q in (-1, 1): g.text("$", q * (b / 2 - 28), q * (h / 2 - 34) + 10, 30, 60)
def helm(g, x, y, s=1., r=0): g.push(x, y, r, s); g.fill([(-52, 0), (-50, -58, 0, -60), (50, -58, 52, 0)], 20, w=9); g.box(0, 2, 136, 14, 7, 250, 0); g.line([(0, -56), (0, -10)], 8); g.pop()
def dol(g, x, y=GY, s=1., walk=None, flip=False, hut=False, hl=(-130, -70), hr=(130, -70), r=0, huepf=0., mantel=0., **k):
    """Dollar-Mitarbeiter, (x, y) = Boden Mitte. Haende relativ zur Koerpermitte."""
    g.push(x, y - huepf, r, -s if flip else s, s); g.glow(0, 4 + huepf / s, 110, 255, .16, .12); a = 30 * math.sin((walk or 0) * math.pi); b = 5 * abs(math.sin((walk or 0) * math.pi)) + 2 * math.sin(g.T * 4 + x)
    for q, z in ((-1, a), (1, -a)): X = q * 36; g.line([(X, -84), (X + z * .5, -42), (X + z, -7), (X + z + (18 if walk is not None else 18 * q), -7)], 11, corner=10)
    g.push(0, -140 - b); 
    for h, q in ((hl, -1), (hr, 1)): g.line([(q * 100, -4), (h[0] * .5 + q * 72, h[1] * .5 + 24), h], 11, corner=22); g.circ(h[0], h[1], 10, 255, 0)
    note(g); gesicht(g, 0, 0, 1.05, **k)
    if hut: helm(g, 0, -62, 1.)
    g.pop(); g.pop()
def x_note(g, x, y, s, r=0, **k): g.push(x, y, r, s); note(g, 330, 190); gesicht(g, 0, 6, 1.7, **k); g.pop()
def regen(g, t, n=40, a=.45):
    q = np.random.RandomState(9)
    for i in range(n): X, ph, v = q.uniform(-60, 1200), q.uniform(0, 1), q.uniform(1.4, 2.1); z = (ph + t * v) % 1; Y = 120 + 1060 * z; g.line([(X - 30 * z, Y), (X - 34 * z, Y + 40)], 4, 200, a)
def schirm(g, x, y, s=1., r=0):
    """(x, y) = Griffhand"""
    g.push(x, y, r, s); g.line([(0, 20), (0, -190)], 9); g.fill([(-150, -170), (-130, -300, 0, -306), (130, -300, 150, -170), (112, -196, 75, -170), (38, -196, 0, -170), (-38, -196, -75, -170), (-112, -196, -150, -170)], 14, w=10); g.line([(0, -306), (0, -330)], 9); g.pop()
def traenen(g, f, s, t, n=4):
    hx, hy = f['head']
    for q in (-1, 1):
        for i in range(n): z = (t * 1.7 + i / n + (q > 0) * .1) % 1; g.circ(hx + q * (24 + 74 * z) * s, hy + (6 - 60 * z + 200 * z * z) * s, 8 * s, 240, 0, a=1 - z)
def sarg(g, x, y, s=1., deckel=1.):
    """offener Sarg, schraeg von oben; (x, y) = Mitte"""
    g.push(x, y, 0, s); P = [(-330, -70), (-190, -140), (300, -110), (330, 0), (300, 110), (-190, 140), (-330, 70)]
    if deckel > 0: g.push(20, -170 * deckel, -5 * deckel); g.fill(P, 8, w=11, corner=8); g.line([(-40, -84), (-40, 84)], 14, 170); g.line([(-110, -30), (60, -30)], 14, 170); g.pop()
    g.fill(P, 22, w=14, corner=8); g.fill([(a * .9, b * .84) for a, b in P], 0, w=5, lv=130, corner=8); g.pop()
def blume(g, x, y, s=1., r=0):
    g.push(x, y, r, s); g.line([(0, 0), (6, 60, 0, 120)], 7, 210); g.line([(2, 70), (34, 46)], 7, 210)
    for i in range(6): a = i * math.pi / 3; g.circ(20 * math.cos(a), 20 * math.sin(a), 13, 245, 0)
    g.circ(0, 0, 10, 0, 0); g.pop()
def tuerr(g, x, y=GY, b=230, h=520, offen=0.):
    if offen > 0:
        g.fill([(x - b / 2, y), (x + b / 2, y), (x + b / 2 + 200 * offen, y + 46), (x - b / 2 - 200 * offen, y + 46)], 255, .2 * offen); g.glow(x, y - h / 2, 460, 255, .4 * offen)
    g.box(x, y - h / 2, b, h, 6, 245 if offen > 0 else 6, 13)
    k = 1 - .8 * offen; g.fill([(x - b / 2, y - h), (x - b / 2 + b * k, y - h + 34 * offen), (x - b / 2 + b * k, y + 34 * offen), (x - b / 2, y)], 10, w=11); g.circ(x - b / 2 + b * k * .84, y - h * .47 + 16 * offen, 9, 255, 0)
def mond(g, x, y, r): g.circ(x, y, r, 245, 0); g.circ(x + r * .45, y - r * .2, r * .85, 0, 0)

# ---------- 1 Hook: Beerdigung ----------
def funeral(g, t, d, w):
    j = W_(w, 3, d, .6); T = t - j; b = math.exp(-6 * T) if T > 0 else 0; g.halo = (CX, 720, 780, 56); g.cam(lerp(1.02, 1.12, ss(t / d)) + .04 * b, CX, CY + 20, lerp(-1.2, .8, t / d)); regen(g, t); g.ground()
    g.beam(CX, 60, 180, CX, 1000, 760, .26)
    for x, h, fl in ((120, 'bun', False), (960, 'cap', True)): f = fig(g, x, GY - 30, 1.02, flip=fl, hair=h, look=(.5, .6), brow=2, mouth=-1, hl=(-46, 160), hr=(52, -20), br=1, shadow=False); schirm(g, f['hr'][0], f['hr'][1], .92, 4 * wob(t, .5, x))
    [g.line([(x, 1010), (x - q * 26, GY)], 13, 200) for x, q in ((330, 1), (760, -1))]
    sarg(g, CX, 880, 1.12); g.push(CX, 880); g.box(-10, 0, 470, 210, 60, 60, 0); g.pop(); x_note(g, 530, 868, 1.12, -4 + b * 3 * math.sin(t * 50), tot=True, mund=-1.1)
    g.text("PAYCHECK", 548, 1118, 64); g.line([(380, 1138), (716, 1138)], 5, 180)
    k = seg(t, j - .25, j, in2); blume(g, 664, lerp(420, 906, k), .95, lerp(-60, 74, k))
def stone(g, t, d, w):                                     # Grabstein + Schein-Geist
    j = W_(w, 2, d, .4); k = seg(t, 0, .3, back); g.halo = (420, 700, 760, 50); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 20); regen(g, t, 30); g.ground(); f = fig(g, 860, GY, 1.3, flip=True, look=(.6, .2), brow=3, mouth=(13, 12 + 4 * math.sin(t * 14)), hl=(-20, 40), hr=(30, 40), bl=1, br=-1); traenen(g, f, 1.3, t)
    g.push(380, GY, 0, 1, max(.02, k)); g.fill([(-210, 0), (-210, -330), (-210, -540, 0, -540), (210, -540, 210, -330), (210, 0)], 14, w=15); g.text("R.I.P.", 0, -390, 92); g.text("PAYCHECK", 0, -290, 62); g.pop()
    for i, (a, x) in enumerate((("FRI", 285), ("TUE", 475))): q = c01((t - j + .15 - i * .22) * 7); g.text(a, x, GY - 180, 84 * (1 + .3 * (1 - q)), a=q)
    g.line([(364, GY - 208), (396, GY - 208)], 10, a=c01((t - j) * 6)); [blume(g, 200 + i * 90, GY - 100, .7, (-14, 6, 0, 12, -8)[i]) for i in range(5)]
    q = t / d; g.push(660 + 30 * math.sin(t * 4), lerp(640, 330, q), 6 * math.sin(t * 3), .62); g.al = .8; z = 24 * math.sin(t * 16); [g.fill([(s_ * 160, -10), (s_ * 250, -120 - z, s_ * 330, -40 - z), (s_ * 260, 20, s_ * 160, 40)], 220) for s_ in (-1, 1)]; g.oval(0, -140, 70, 18, None, 10); note(g, 330, 190); gesicht(g, 0, 6, 1.7, mund=.9, blink=.2); g.al = 1.; g.pop()

# ---------- Todesursache ----------
def death(g, t, d, w):                                     # Kreideumriss + Lupe
    g.halo = (CX, 860, 740, 46); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 40); g.ground(GY - 220); g.push(600, 1050, -8); g.box(0, 0, 420, 210, 12, None, 10, dash=(26, 18)); g.pop()
    for i, (x, y) in enumerate(((330, 1130), (640, 880), (900, 1090))): k = seg(t, .05 + i * .12, .25 + i * .12, back); g.push(x, y, 0, max(.01, k)); g.fill([(-44, 40), (0, -50), (44, 40)], 250, corner=6); g.text(str(i + 1), 0, 32, 52, 0); g.pop()
    X = lerp(430, 700, ss(t / d)); f = greif(g, 230, GY - 60, 1.3, (X - 110, 850), lean=14, look=(.8, .6), brow=-2, mouth=0, hl=(-40, 150), br=1, hair='cap'); g.line([(X - 116, 850), (X - 40, 930)], 18); g.circ(X + 40, 1000, 104, 20, 15); g.push(X + 40, 1000); g.text("$?", 0, 40, 104); g.pop(); g.line([(0, 420), (1080, 330)], 56, 245)
    g.push(CX, 375, -4.8); [g.text("CRIME SCENE", -390 + i * 390, 16, 42, 0) for i in range(3)]; g.pop()
def deserve(g, t, d, w):                                   # Kaufknopf, Pakete regnen
    j = W_(w, 1, d, .35); T = t - j; b = math.exp(-7 * T) if T > 0 else 0; g.halo = (360, 700, 760, 50); g.cam(lerp(1.0, 1.08, t / d) + .05 * b, CX, CY + 20); g.ground(); g.push(330, 700, -5, 1); g.box(0, 0, 430, 780, 54, 8, 15); x_note(g, 0, -170, .9, 5 * math.sin(t * 5), mund=-1, brauen=-1, look=(.2, .4)); g.push(0, 180, 0, 1 - .14 * b); g.box(0, 0, 330, 150, 40, 250, 0); g.text("BUY NOW", 0, 24, 62, 0); g.pop(); g.pop()
    z = 40 * (1 - c01(b * 1.5)) if T > 0 else 40; greif(g, 830, GY, 1.4, (420 + z, 890), 'hl', look=(-.8, .1), brow=1, mouth=1.6, hr=(70, 150), bl=1)
    q = np.random.RandomState(4)
    for i in range(11): z = c01((T - .03 * i) * 2.2); x = q.uniform(120, 980); (g.push(x, lerp(-140, GY - 60 - 120 * (i % 3), in2(z)), q.uniform(-14, 14)), g.box(0, 0, 130, 110, 8, 12, 9), g.line([(0, -52), (0, -10)], 16, 160), g.pop()) if T > 0 else None
def tacos(g, t, d, w):                                     # Taco frisst Scheine
    m = abs(math.sin(t * 9)); g.halo = (640, 760, 760, 52); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 20, 1.2 * math.sin(t * 9)); g.ground(); X, Y, R = 660, GY - 40, 370
    dom = lambda r_, x, y: [(x - r_, y), (x - r_, y - r_ * 1.34, x + r_, y - r_ * 1.34, x + r_, y)]
    g.push(0, 0); g.fill(dom(R, X + 56, Y - 26), 12, w=13, corner=6)
    for i in range(13): a = math.pi * (1 - i / 12); g.circ(X + 20 + 352 * math.cos(a), Y - 24 - 352 * math.sin(a) * 1.0 + 5 * math.sin(t * 18 + i), (40, 30, 46)[i % 3], (235, 90, 170)[i % 3], 6, 0)
    g.fill(dom(R, X, Y), 16, w=15, corner=6); [g.circ(X + a, Y - b, 10, 150, 0) for a, b in ((-250, 60), (-150, 30), (240, 70), (170, 30), (270, 150), (30, 30), (-60, 440 - 90), (200, 330 - 40))]; g.pop()
    for q in (0, 1): g.circ(X - 74 + q * 140, Y - 336 - 10 * m, 42, 250, 0); g.circ(X - 90 + q * 140, Y - 330 - 10 * m, 18, 0, 0)
    g.oval(X - 20, Y - 170, 150, 26 + 84 * m, 0, 13); [g.fill([(X - 104 + i * 56, Y - 188 - 74 * m), (X - 76 + i * 56, Y - 140 - 66 * m), (X - 48 + i * 56, Y - 188 - 74 * m)], 245) for i in range(3)]
    for i in range(3): z = (t * 1.5 + i / 3) % 1; g.push(lerp(-100, X - 30, z), lerp(620, Y - 170, z) - 200 * math.sin(math.pi * z), 380 * z, .62 * (1 - .75 * in2(z))); note(g, 330, 190); gesicht(g, 0, 6, 1.7, mund=(14, 18)); g.pop()
    g.push(190, 440, -6, back(seg(t, .05, .25, c01))); g.box(0, 0, 250, 130, 14, 250, 0); g.text("$40", 0, 40, 108, 0); g.pop()
def schuh(g, x, y, s=1., flip=False):
    g.push(x, y, 0, -s if flip else s, s); g.fill([(-130, -20), (-134, -170), (-40, -176), (-20, -110, 60, -96), (150, -84, 156, -20)], 14, w=13, corner=8); g.box(12, -8, 300, 30, 14, 250, 0); [g.line([(-26 + i * 26, -146 + i * 18), (4 + i * 26, -120 + i * 12)], 9) for i in range(4)]; g.line([(-110, -60), (-30, -46), (40, -70)], 12, 200, corner=20); g.pop()
def shoes(g, t, d, w):                                     # glaenzend -> verstaubt
    j = W_(w, 4, d, .6); k = seg(t, j - .15, j + .2); g.halo = (CX, 760, 740, 58 - 26 * k); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY + 20); g.box(CX, 1080, 640, 190, 10, 12, 13); g.text("$60", CX, 1112, 100); schuh(g, 360, 980, 1.0); schuh(g, 720, 980, 1.0)
    [star(g, x, y, 44 * abs(math.sin(t * 8 + x)) * (1 - k)) for x, y in ((230, 700), (560, 660), (860, 740), (700, 560))]
    if k > 0:
        for a in np.arange(0, 1.6, .3): g.line([(150, 440), (150 + 420 * k * math.cos(a), 440 + 420 * k * math.sin(a))], 4, 200, .8)
        for R in (110, 210, 310, 400): g.line([(150 + R * math.cos(a), 440 + R * math.sin(a)) for a in np.arange(0, 1.6, .3)], 4, 200, .8 * k)
        Y = 560 + 120 * k + 16 * math.sin(t * 5); g.line([(800, 250), (800, Y)], 4, 210); g.circ(800, Y + 30, 34, 0, 9); [g.line([(800 + q * 28, Y + 26 + i * 12), (800 + q * 74, Y + 4 + i * 26), (800 + q * 82, Y + 40 + i * 26)], 6, corner=6) for q in (-1, 1) for i in range(3)]; [g.circ(800 + q * 12, Y + 26, 5, 255, 0) for q in (-1, 1)]; g.push(CX, 330, -4, back(k)); g.box(0, 0, 420, 120, 14, 250, 0); g.text("WORN: 2x", 0, 28, 76, 0); g.pop()
def museum(g, t, d, w):                                    # Laufband hinter der Kordel
    g.halo = (680, 680, 760, 56); g.cam(lerp(1.0, 1.1, ss(t / d)), lerp(CX, 580, t / d), CY + 20); g.ground(); g.beam(700, 60, 120, 700, GY, 620, .32); g.box(700, GY - 40, 560, 80, 6, 14, 12); g.fill([(470, GY - 92), (900, GY - 92), (920, GY - 130), (490, GY - 130)], 14, w=12); g.line([(890, GY - 120), (820, GY - 470)], 16); g.line([(820, GY - 470), (720, GY - 440)], 16); g.push(840, GY - 490, -16); g.box(0, 0, 130, 80, 8, 12, 11); g.text("0.0", 0, 18, 46); g.pop()
    g.box(700, 420, 430, 150, 8, 12, 10); g.text("TREADMILL", 700, 412, 58); g.text("never touched", 700, 462, 40, 210, f="bold")
    for x in (400, 1000): g.line([(x, GY + 20), (x, GY - 190)], 13); g.circ(x, GY - 204, 16, 255, 0)
    g.line([(400, GY - 180), (700, GY - 60 + 6 * math.sin(t * 3), 1000, GY - 180)], 14, 220); fig(g, 230, GY + 20, 1.3, look=(.8, -.2), brow=2, mouth=(9, 10), hl=(-34, 110), hr=(20, 106), bl=1, br=-1, tilt=8 * ss(t / d), hair='cap'); star(g, 610, 700, 34 * abs(math.sin(t * 6))); star(g, 930, 560, 26 * abs(math.sin(t * 6 + 1)))

# ---------- das Schlimmste ----------
def worst(g, t, d, w):                                     # du haeltst ihn im Arm
    g.halo = (CX, 720, 720, 54); g.cam(lerp(1.0, 1.16, ss(t / d)), CX, CY + 30); regen(g, t, 30); g.ground(); g.beam(CX, 60, 140, CX, GY, 560, .28); f = fig(g, CX, GY, 1.45, look=(0, .7), brow=3, mouth=(13, 10 + 4 * math.sin(t * 11)), hl=(-86, 92), hr=(86, 92), bl=1, br=-1, tilt=5 * math.sin(t * 3)); traenen(g, f, 1.45, t, 5); x_note(g, CX, (f['hl'][1] + f['hr'][1]) / 2 - 36, .84, 3 * math.sin(t * 3), tot=True, mund=-1)
    [g.circ(x, y, 13, 255, 0) for x, y in (f['hl'], f['hr'])]
def hours(g, t, d, w):                                     # 40 Uhren stuerzen herunter
    n = int(41 * c01(t / (d * .62))); g.halo = (CX, 640, 780, 46); g.cam(lerp(1.06, 1.0, ss(t / d)), CX, CY + 20); g.ground(); f = fig(g, CX, GY, .9, crouch=26, brow=3, mouth=(13, 11), look=(0, -.8), hl=(-80, -110), hr=(80, -110), bl=-1, br=1)
    for i in range(min(40, n)): e = c01((t - i * d * .62 / 40) * 7); x, y = 120 + (i % 8) * 120, 650 - (i // 8) * 108; clock(g, x, lerp(y - 300, y, in2(e)), 45, i + t * 3, e)
    if n >= 40: T = t - d * .62; g.push(CX, 440, -6, back(c01(T / .15))); g.box(0, 0, 740, 200, 20, 250, 0); g.text("40 HOURS", 0, 44, 122, 0); g.pop()
def look(g, t, d, w):                                      # ganz nah, Schein streicheln
    j = W_(w, 3, d, .4); k = seg(t, 0, .25, back); g.halo = (400, 680, 740, 54); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY - 10); g.ground(); z = 14 * math.sin(t * 10); f = greif(g, 480, GY, 1.55, (706, 800 + z), lean=10, look=(.15 if t < j else .7, 0), brow=1.5, mouth=.9, hl=(-60, 150), br=1); dol(g, 800, GY, 1.7, look=(-.6, -.2), mund=1.1, brauen=0, hl=(-120, 60), hr=(120, 60)); g.circ(*f['hr'], 17, 255, 0)
    herz(g, 860, 700 - 60 * ((t * .9) % 1), 34, 1 - (t * .9) % 1)
def firing(g, t, d, w):                                    # Rauswurf mit Karton
    j = W_(w, 3, d, .5); T = t - j; b = math.exp(-7 * T) if T > 0 else 0; g.halo = (400, 700, 740, 46); g.cam(lerp(1.0, 1.08, t / d) + .05 * b, CX, CY + 20); g.ground(); fig(g, 220, GY, 1.3, look=(.7, .1), brow=-3, mouth=(14, 12), hl=(-50, 150), hr=(170, -10 - 14 * b), br=1); g.box(300, GY - 120, 330, 230, 10, 12, 12)
    X = lerp(600, 830, c01((t - j * .6) / max(.2, d - j * .6))); dol(g, X, GY, 1.25, walk=t * 3, mund=-1.2, look=(.3, .6), brauen=-1, hl=(-40, 66), hr=(60, 66)); g.push(X + 20, GY - 112); g.box(0, 0, 170, 90, 6, 12, 10); g.text("stuff", 0, 14, 40); blume(g, 40, -84, .5, 10); g.pop()
    if T > 0: g.push(620, 430, -8, back(c01(T / .15)) * (1 + .2 * b)); g.box(0, 0, 620, 190, 18, 250, 0); g.box(0, 0, 590, 160, 12, None, 7, 0); g.text("FIRED", 0, 58, 164, 0); g.pop()

# ---------- Mitarbeiter ----------
def crew(g, t, d, w):                                      # Belegschaft tritt an
    j = W_(w, 6, d, .62); T = t - j; g.halo = (CX, 760, 780, 56); g.cam(lerp(1.12, 1.0, ss(t / d)), CX, CY + 20); g.ground()
    for z, (n, y, s) in enumerate(((5, 830, .72), (4, 990, .9), (3, GY, 1.1))):
        for i in range(n): x = CX + (i - (n - 1) / 2) * 250 * s * 1.05; q = seg(t, .04 * i + .1 * z, .04 * i + .1 * z + .2, back); h = 34 * abs(math.sin(t * 9 + i + z)) * (T > 0); dol(g, x, y, s * max(.02, q), hut=T > -.05, huepf=h, hr=(70, -84) if T > 0 else (118, 50), hl=(-118, 50), mund=1.3, brauen=.0, look=(0, -.1))
    k = back(c01((T + .1) / .2)) if T > -.1 else 0
    if k > 0: g.push(CX, 420, -3, k); g.box(0, 0, 640, 140, 20, 250, 0); g.text("YOUR TEAM", 0, 32, 90, 0); g.pop()
def home(g, t, d, w):                                      # Freitag: alle raus
    g.halo = (240, 700, 760, 50); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); tuerr(g, 200, GY, 250, 560, 1.); f = fig(g, 420, GY - 20, 1.15, look=(.8, 0), brow=1, mouth=1.5, hl=(-50, 150), hr=(90, -100 + 26 * math.sin(t * 14)), br=1, shadow=False)
    for i in range(6): z = (t * .34 + i / 6) % 1; x = lerp(200, 1240, z); dol(g, x, GY + 40, .92, walk=t * 3 + i * .5, mund=(-.8, .9)[i % 2], look=(.6, .2), hl=(-116, 40), hr=(120, 60)); g.box(x + 110, GY + 40 - 128 * .92 + 92, 64, 46, 8, 14, 8)
    g.push(700, 420, 4, 1); g.box(0, 0, 480, 230, 20, 250, 0); g.text("FRIDAY", 0, 0, 108, 0); g.text("everybody out!", 0, 72, 54, 60, f="bold"); g.pop()
def coats(g, t, d, w):                                     # Mantel halb aus - Stiefel
    j = W_(w, 6, d, .62); T = t - j; g.halo = (480, 740, 740, 50); g.cam(lerp(1.0, 1.08, t / d) + (.05 * math.exp(-7 * T) if T > 0 else 0), CX, CY + 20); g.ground(); g.line([(170, GY), (170, 560)], 14); [g.line([(170, 600), (170 + q * 64, 560)], 12) for q in (-1, 1)]; g.line([(110, GY), (230, GY)], 14)
    X, Y, R = (490, GY, 0) if T < 0 else (490 - 900 * T, GY - 760 * T + 500 * T * T, -500 * T); z = 8 * math.sin(t * 16) * (T < 0); g.push(X, Y - (150 if T > 0 else 0), R); g.push(0, 150 if T > 0 else 0); dol(g, 0, 0, 1.6, look=(-.3, .2) if T < 0 else (0, 0), mund=.5 if T < 0 else (15, 18), hl=(-150, -30 + z), hr=(140, 30), r=z * .3)
    g.push(0, -224 + z * .3, z * .4); g.fill([(20, -112), (176, -112), (196, 130), (40, 130)], 40, w=10, corner=14); g.line([(170, -80), (236, 40 + z * 2)], 46, 255); g.line([(170, -80), (236, 40 + z * 2)], 30, 40); [g.circ(58, -60 + i * 60, 8, 255, 0) for i in range(3)]; g.pop(); g.pop(); g.pop()
    k = seg(t, j - .14, j, in2) - .35 * seg(t, j + .1, j + .4); g.push(lerp(1260, 700, k), GY - 230, -16 * k); g.fill([(-90, 40), (-86, -20), (40, -40), (50, -330), (190, -330), (190, 60), (-60, 60)], 16, w=14, corner=16); g.box(60, 64, 290, 30, 10, 250, 0); g.pop(); funken(g, 620, GY - 230, T, 260, 14)

# ---------- Vermieter ----------
def landlord(g, t, d, w):                                  # Balkon, Dollars faecheln
    j = W_(w, 4, d, .6); g.halo = (CX, 620, 780, 54); g.cam(lerp(1.14, 1.0, ss(t / d)), CX, CY + 20); g.ground(); g.box(CX, 1010, 620, 420, 6, 10, 13); [g.box(330 + i * 140, 1000 + q * 130, 80, 90, 6, (235 if (i + q) % 2 else 14), 8) for i in range(4) for q in (0, 1)]; g.box(CX, 806, 760, 34, 6, 250, 0)
    if t > j - .1: g.push(CX, 890, -2, back(c01((t - j + .1) / .2))); g.box(0, 0, 300, 96, 12, 250, 0); g.text("RENT", 0, 30, 82, 0); g.pop()
    chair(g, 530, 789, 1.0); reich(g, 526, 620, 1.0, t, sit=True, crouch=222, fl=(112, 60), fr=(140, 30), hl=(-80, 40), hr=(116, 10), lean=-8, bl=-1, br=-1, kl=-1, kr=-1); g.box(646, 590, 60, 70, 8, 245, 0); g.line([(646, 555), (676, 500)], 6)
    for q in (-1, 1): z = 16 * math.sin(t * 9); dol(g, CX + q * 340, 790, .8, flip=q > 0, mund=1., look=(.6, .1), hr=(130, -60 + z), hl=(-110, 50)); x = CX + q * 340 - q * 116; y = 790 - .8 * (200 - z); g.push(x, y, -q * (30 + z)); g.fill([(0, 0), (-60, -110), (0, -150, 60, -110)], 240); g.pop()
def nights(g, t, d, w):                                    # Nachtschicht: Muenztuerme bauen
    g.halo = (CX, 760, 780, 44); g.cam(lerp(1.0, 1.09, t / d), CX, CY + 20); mond(g, 860, 330, 84); [star(g, x, y, 14 + 8 * math.sin(t * 5 + x)) for x, y in ((150, 300), (330, 420), (560, 290), (700, 460), (960, 520))]; g.ground()
    for i, x in enumerate((250, 540, 830)):
        n = 3 + i * 2 + int(5 * c01(t / d)); [g.oval(x, GY - 14 - q * 25, 76, 22, 245, 5, 0) for q in range(n)]
    for i, (x, fl) in enumerate(((110, False), (400, False), (690, False), (970, True))): z = abs(math.sin(t * 8 + i * .8)); q = (110 + 20 * z, -110 + 130 * z); dol(g, x, GY + 40, .84, flip=fl, hut=True, brauen=.8, mund=.3, look=(.6, .2), hr=q, hl=(-104, 40)); m = -1 if fl else 1; hx, hy = x + m * q[0] * .84, GY + 40 + (-140 + q[1]) * .84; g.push(hx, hy, m * (lerp(-40, 50, z))); g.line([(0, 30), (0, -90)], 11); g.box(0, -96, 90, 40, 8, 245, 0); g.pop(); funken(g, hx + m * 70, hy + 10, (t * 8 / math.pi + i * .25) % 1 * .39 - .2, 70, 6, .2, 6)

# ---------- die ersten fuenf ----------
def payday(g, t, d, w):                                    # Gehalt am Fallschirm
    k = out3(t / d); g.halo = (560, 640, 760, 54); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); y = lerp(330, 700, k); g.push(640, y, 6 * math.sin(t * 4)); g.fill([(-230, -110), (-210, -330, 0, -336), (210, -330, 230, -110), (170, -150, 115, -110), (57, -150, 0, -110), (-57, -150, -115, -110), (-170, -150, -230, -110)], 16, w=12); [g.line([(q, -110), (q * .55, 60)], 5, 200) for q in (-220, 0, 220)]; x_note(g, 0, 130, .95, 0, mund=1.4, look=(-.3, .3)); g.pop()
    fig(g, 230, GY, 1.35, look=(.7, -.7), brow=2, mouth=1.6, hl=(-90, -100), hr=(100, -110), bl=-1, br=1, hy=-8 * abs(math.sin(t * 9))); g.push(210, 350, -5); g.box(0, 0, 220, 210, 16, 250, 0); g.box(0, -76, 220, 56, 12, 20, 8); g.text("FRI", 0, 62, 100, 0); g.pop()
def before(g, t, d, w):                                    # Schlange mit offenen Haenden
    j = W_(w, 1, d, .4); g.halo = (320, 680, 760, 50); g.cam(lerp(1.0, 1.09, ss(t / d)), CX, CY + 20); g.ground(); k = seg(t, j - .1, j + .12, back); fig(g, 200, GY, 1.45, look=(.7, 0), brow=-2.5, mouth=0, hl=(-60, 150), hr=(lerp(60, 132, k), lerp(140, -20, k)), br=1); q = 350 + 20 * k; g.box(q + 24, GY - 610, 84, 110, 28, 250, 0); [g.line([(q - 4 + i * 19, GY - 650), (q - 4 + i * 19, GY - 706)], 16) for i in range(4)]; g.line([(q - 18, GY - 590), (q - 46, GY - 630)], 16)
    for i, n in enumerate(("RENT", "TACOS", "SHOES")): x = 560 + i * 185 + 40 * (1 - k) * -1 + 14 * k; y = GY - (i % 2) * 26; fig(g, x, y, 1.02, flip=True, look=(.8, 0), brow=2, mouth=(11, 9), hair=('bun', 'cap', 'pony')[i], hl=(-40, 150), hr=(104, 40 + 10 * math.sin(t * 12 + i)), br=-1); g.pill(n, x, GY - 620 - (i % 2) * 84, 1, 38)
def hire(g, t, d, w):                                      # fuenf treten vor
    j = W_(w, 1, d, .5); T = t - j; g.halo = (CX, 760, 780, 60); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); g.beam(CX, 60, 300, CX, GY + 30, 1000, .26); fig(g, CX, 800, 1.0, look=(0, .5), brow=-1, mouth=1.4, hl=(-104, 40), hr=(104, 40), bl=-1, br=1, shadow=False)
    for i in range(5): k = seg(t, i * .06, .22 + i * .06, back); dol(g, 130 + i * 205, GY + 20 + 24 * abs(i - 2) * -1 + 20, .86 * max(.02, k), hut=True, huepf=30 * abs(math.sin(t * 10 + i)) * (T > 0), brauen=.7, mund=1.2, hl=(-106, 50), hr=(70, -80)); (g.push(130 + i * 205, 890, 0, back(c01((T - i * .03) / .15))), g.circ(0, 0, 40, 250, 0), g.text(str(i + 1), 0, 20, 56, 0), g.pop()) if T > i * .03 else None
def leftover(g, t, d, w):                                  # Freitag? Mittwoch: nur Kruemel
    g.halo = (CX, 760, 700, 40); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY + 20); g.line([(60, 1000), (1020, 1000)], 16); plate(g, CX, 960, 300, sy=.3); g.push(CX - 40, 920, -14); g.box(0, 0, 150, 60, 8, 230, 0); g.fill([(75, -30), (40, -10), (75, 6), (46, 30), (80, 30)], 0); gesicht(g, -20, -6, .6, mund=-1, look=(0, .3)); g.pop(); [g.circ(600 + i * 34, 940 + 9 * (i % 2), 8, 230, 0) for i in range(4)]
    a = t * 7; X, Y = CX + 230 * math.cos(a), 700 + 90 * math.sin(2 * a); g.circ(X, Y, 15, 255, 0); [g.oval(X + q * 18, Y - 14, 14, 7 + 6 * abs(math.sin(t * 60)), None, 5) for q in (-1, 1)]; g.push(CX, 470, -4, back(c01(t / .2))); g.box(0, 0, 640, 150, 18, None, 10); g.text("LEFTOVERS", 0, 34, 98); g.pop()
    g.line([(240, 520), (lerp(240, 850, ss((t - .25) / .2)), lerp(520, 410, ss((t - .25) / .2)))], 24) if t > .25 else None
def first5(g, t, d, w):                                    # Podest, Goldmedaille
    g.halo = (CX, 700, 780, 64); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); g.beam(CX, 40, 200, CX, GY, 900, .32)
    for i, (x, h) in enumerate(((150, 130), (345, 210), (540, 320), (735, 210), (930, 130))): g.box(x, GY - h / 2, 190, h, 6, 12, 11); k = seg(t, abs(i - 2) * .06, .22 + abs(i - 2) * .06, back); dol(g, x, GY - h, .84 * max(.02, k), hut=True, mund=1.4, brauen=0, huepf=26 * abs(math.sin(t * 9 + i)), hl=(-120, -80), hr=(120, -80))
    g.text("#1", CX, GY - 110, 150); confetti(g, CX, 640, t - .1, 40)

# ---------- an die Arbeit ----------
def mop(g, t, d, w):
    z = math.sin(t * 7); X = CX + 60 * z; g.halo = (CX, 760, 760, 54); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20, 1.5 * z); g.ground(); g.line([(X + 60, GY - 330), (X + 250 + 90 * z, GY - 40)], 18); bx = X + 262 + 90 * z; [g.line([(bx, GY - 60), (bx + q * 22 - 24 * z, GY - 4)], 15, 235) for q in range(-3, 4)]; dol(g, X - 90, GY, 1.75, hut=True, brauen=.8, mund=1.2, look=(.6, .3), hl=(-60, 86), hr=(112, -40)); [star(g, 200 + i * 190, GY + 6 - 40 * (i % 2), 40 * abs(math.sin(t * 6 + i))) for i in range(5)]
    for i in range(7): q = (t * .6 + i * .37) % 1; g.circ(620 + 260 * math.sin(i * 2.1), GY - 60 - 640 * q, 16 + 6 * (i % 3), None, 6, 235, 1 - q)
def mic(g, t, d, w):
    z = abs(math.sin(t * 12)); g.halo = (420, 720, 760, 56); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); g.box(720, 660, 150, 240, 74, 14, 13); [g.line([(652, 600 + i * 40), (788, 600 + i * 40)], 6, 170) for i in range(4)]; g.arc(720, 690, 122, 0, 180, 13); g.line([(720, 812), (720, GY)], 15); g.line([(620, GY), (820, GY)], 17); dol(g, 330, GY, 1.75, hut=False, look=(.7, 0), mund=(14 + 6 * z, 8 + 16 * z), blink=.2, hl=(-130, -50 - 40 * z), hr=(136, -60)); [g.arc(560, 720, 40 + ((t * 2 + i / 3) % 1) * 110, -36, 72, 10, a=1 - (t * 2 + i / 3) % 1) for i in range(3)]
    g.line([(200, 880 - 4), (190, 640, 330, 640), (470, 640, 460, 876)], 15) ; [g.box(x, 890, 50, 90, 16, 20, 11) for x in (150, 508)]; g.circ(920, 470, 30 + 6 * math.sin(t * 8), 250, 0); g.text("REC", 920, 570, 60)
def klass(g, t, d, w):
    g.halo = (CX, 640, 760, 48); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); g.box(CX, 510, 820, 420, 12, 10, 16); g.text("$1", 280, 550, 130, k_(t, 0)); g.line([(400, 505), (560, 505)], 14, k=c01(t * 5)); g.line([(520, 470), (562, 505), (520, 540)], 14, a=c01(t * 5 - .8)); g.text("$2", 690, 550, 150, k_(t, .2)); g.line([(590, 600), (800, 590)], 12, k=c01(t * 5 - 1.6))
    for i, x in enumerate((230, 540, 850)): g.box(x, GY - 70, 220, 24, 6, 250, 0); [g.line([(x + q * 90, GY - 60), (x + q * 96, GY + 20)], 11) for q in (-1, 1)]; dol(g, x, GY - 60, .92, mund=1. if i != 2 else (10, 12), look=(.1, -.8), blink=1 if i != 2 else .2, hl=(-110, 50), hr=(104, -90 + 12 * math.sin(t * 14)) if i == 1 else (110, 50)); g.box(x, GY - 70, 220, 24, 6, 250, 0)
def k_(t, a): return int(255 * c01((t - a) * 9))
def press(g, t, d, w):                                     # Maschine: einer rein, viele raus
    j = W_(w, 4, d, .5); T = t - j; z = math.sin(t * 34) * 4 * (T < .1); g.halo = (CX, 700, 780, 56); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); k = seg(t, .05, j, in2)
    if T < 0: g.push(250, lerp(330, 560, k), 0, 1 - .3 * k); note(g); gesicht(g, 0, 0, 1.05, mund=1.2, look=(0, .8)); helm(g, 0, -62); g.pop()
    g.push(z, 0); g.fill([(130, 560), (370, 560), (310, 700), (190, 700)], 14, w=13); g.box(330, 880, 460, 380, 24, 12, 15); g.box(330, 860, 300, 130, 14, 0, 10); g.text("MORE", 330, 894, 92, 255 if T < 0 or int(t * 10) % 2 else 120)
    for i, x in enumerate((180, 480)): a = t * 5 * (1 - 2 * i); g.circ(x, 1090, 56, 10, 11); [g.line([(x, 1090), (x + 50 * math.cos(a + q * 2.09), 1090 + 50 * math.sin(a + q * 2.09))], 8) for q in range(3)]
    g.box(610, 940, 100, 200, 8, 16, 12); g.pop(); [g.circ(520, 640 - 150 * ((t * 1.2 + i / 3) % 1), 20 + 40 * ((t * 1.2 + i / 3) % 1), None, 8, 200, 1 - (t * 1.2 + i / 3) % 1) for i in range(3)]
    if T > 0:
        for i in range(5):
            q = T - i * .13
            if q > 0: p = c01(q / .45); dol(g, lerp(640, 1010 - i * 78, p), GY + (i % 2) * 46, .74, hut=True, mund=1.4, walk=t * 3 if p < 1 else None, huepf=200 * math.sin(math.pi * p) + (24 * abs(math.sin(t * 9 + i)) if p >= 1 else 0), hl=(-116, -70), hr=(116, -70))
def lost(g, t, d, w):                                      # einer geht, die anderen gruessen
    k = t / d; g.halo = (820, 760, 620, 44); g.cam(lerp(1.0, 1.08, ss(k)), CX, CY + 20); g.ground(GY - 90); g.fill([(300, GY + 40), (620, GY + 40), (840, GY - 90), (800, GY - 90)], 255, .13); mond(g, 830, 420, 96); q = ss(k); s = lerp(.9, .42, q); x, y = lerp(610, 800, q), lerp(GY - 6, GY - 84, q); g.al = lerp(1, .55, q); dol(g, x, y, s, walk=t * 3, mund=-.6, look=(.8, 0), hl=(-104, 50), hr=(110, 0)); g.line([(x + 110 * s, y - 140 * s), (x + 150 * s, y - 250 * s)], 8 * s + 2); g.circ(x + 156 * s, y - 262 * s, 34 * s, 230, 0); g.al = 1
    for i in range(2): dol(g, 160 + i * 230, GY + 50, 1.05, mund=-.7, brauen=-1, look=(.8, -.2), hl=(-108, 56), hr=(66, -74)); 
def wait(g, t, d, w):                                      # du wartest nachts an der Tuer
    g.halo = (300, 640, 660, 34); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); tuerr(g, 800, GY, 260, 580); g.box(480, 480, 190, 190, 10, 6, 11); mond(g, 480, 480, 52); g.box(800, GY + 26, 300, 26, 8, 60, 6, 170); clock(g, 200, 440, 84, 3 + t * .8); chair(g, 270, GY, 1.05); fig(g, 262, GY - 170, 1.2, sit=True, crouch=222, fl=(108, 20), fr=(118, 24), kl=-1, kr=-1, look=(.8, .1), brow=2, mouth=0, blink=.55 + .3 * math.sin(t * 5), hl=(70, 130), hr=(90, 130), bl=1, br=1)
def friend(g, t, d, w):                                    # Tuer auf: zwei!
    j = W_(w, 7, d, .72); T = t - j; g.halo = (700, 700, 800, 66); g.cam(lerp(1.0, 1.12, ss(t / d)) + (.04 * math.exp(-6 * T) if T > 0 else 0), lerp(CX, 570, ss(t / d)), CY + 20); g.ground(); tuerr(g, 800, GY, 280, 600, seg(t, .05, .35)); x = lerp(800, 620, seg(t, .2, j)); dol(g, x, GY + 30, 1.15, walk=t * 3 if T < 0 else None, flip=True, hut=True, mund=1.5, look=(.6, 0), hr=(110, -80 - 14 * math.sin(t * 14)), hl=(-116, 10), huepf=24 * abs(math.sin(t * 9)) * (T > 0))
    k = seg(t, j - .1, j + .25, back)
    if k > .02: X = lerp(860, 890, k); dol(g, X, GY + 30, 1.0 * k, flip=True, mund=1.3, look=(.5, 0), hl=(-112, 40), hr=(120, 4), huepf=18 * abs(math.sin(t * 9 + 1))); [g.fill([(X, GY - 206), (X + q * 56, GY - 238), (X + q * 56, GY - 174)], 250, w=7, lv=0) for q in (-1, 1)]; g.circ(X, GY - 206, 13, 250, 6, 0)
    fig(g, 230, GY, 1.3, look=(.8, .1), brow=2, mouth=(15, 14) if T < 0 else 1.8, hl=(-92, -90) if T > 0 else (-50, 60), hr=(92, -90) if T > 0 else (60, 60), bl=-1, br=1, hy=-14 * abs(math.sin(t * 10)) * (T > 0)); herz(g, 760, 640 - 90 * c01(T), 50 * back(c01(T / .2)), 1) if T > 0 else None

# ---------- immer mehr ----------
def four(g, t, d, w):                                      # vier auf dem Sofa, Popcorn
    g.halo = (CX, 760, 760, 54); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); sofa(g, CX, GY, 1.25)
    for i in range(4): k = seg(t, .05 + i * .07, .25 + i * .07, back); dol(g, 255 + i * 190, lerp(500, GY - 96, c01(k)), .84, mund=1.3, look=((.5, .2, -.2, -.5)[i], .2), hl=(-104, 40), hr=(104, 40), hut=i == 0)
    g.box(CX, GY - 120, 120, 130, 8, 250, 0); [g.line([(500 + i * 40, GY - 180), (506 + i * 34, GY - 60)], 12, 40) for i in range(3)]; q = np.random.RandomState(2); [g.circ(490 + q.uniform(0, 100), GY - 190 - 70 * abs(math.sin(t * 7 + i)), 14, 245, 0) for i in range(8)]
def couch(g, t, d, w):                                     # Sofa bricht
    j = W_(w, 6, d, .6); T = t - j; b = math.exp(-6 * T) if T > 0 else 0; q = c01(T / .1) if T > 0 else 0; g.halo = (CX, 740, 780, 60); g.cam(lerp(1.0, 1.07, t / d) + .05 * b, CX, CY + 20, 2 * b * math.sin(t * 40)); g.ground()
    g.push(CX, GY + 20 * q, 5 * q); sofa(g, 0, 0, 1.25); g.pop(); n = int(4 + 13 * c01(t / j)); P = [(170 + i * 185, GY - 96) for i in range(5)] + [(255 + i * 190, GY - 260) for i in range(4)] + [(170 + i * 185, GY - 400) for i in range(5)] + [(350 + i * 190, GY - 540) for i in range(3)]
    for i in range(min(n, 17)): x, y = P[i]; e = c01((t - (i - 4) * j / 13) * 6) if i > 3 else 1; dol(g, x, lerp(y - 260, y, in2(e)) + 20 * q, .8, r=(x - CX) * .02 * q * 2, mund=1.4 if i % 3 else (12, 12), look=(math.sin(i * 2.), .1), hl=(-112, -60 - 20 * math.sin(t * 9 + i)), hr=(112, -60 + 20 * math.sin(t * 9 + i)), hut=i % 4 == 0)
    if T > 0: funken(g, 190, GY - 10, T, 180, 9); funken(g, 890, GY - 10, T, 180, 9); g.text("CRACK!", 800, 330, 104 * back(c01(T / .15)))
def cancel(g, t, d, w):                                    # Deckel fliegt weg
    j = W_(w, 3, d, .55); T = t - j; b = math.exp(-6 * T) if T > 0 else 0; g.halo = (CX, 740, 780, 56); g.cam(lerp(1.0, 1.08, t / d) + .06 * b, CX, CY + 20); g.ground()
    for x, h, fl in ((120, 'bun', False), (960, 'cap', True)): f = fig(g, x, GY - 30, 1.02, flip=fl, hair=h, look=(.6, .2 if T < 0 else -.6), brow=2, mouth=-.6 if T < 0 else (14, 15), hl=(-46, 160) if T < 0 else (-80, -80), hr=(52, -20) if T < 0 else (80, -80), bl=-1, br=1, shadow=False); z = max(0, T); schirm(g, f['hr'][0] - (1 if fl else -1) * -260 * z * (1 if x < CX else 1), f['hr'][1] - 900 * z, .92, 320 * z)
    [g.line([(x, 1010), (x - q * 26, GY)], 13, 200) for x, q in ((330, 1), (760, -1))]; sarg(g, CX, 880, 1.12, 0); z = 7 * math.sin(t * 50) * (T < 0) * c01(t * 3)
    if T > 0: g.push(CX, 850, -4, 1 + .1 * b); x_note(g, 0, 0, 1.12, 0, mund=(16, 18), brauen=1); g.pop()
    P = [(-330, -70), (-190, -140), (300, -110), (330, 0), (300, 110), (-190, 140), (-330, 70)]; q = max(0, T); g.push(CX + z + 500 * q, 880 - 1500 * q, 300 * q + z * .3, 1.14); g.fill(P, 10, w=14, corner=8); g.line([(-40, -84), (-40, 84)], 14, 190); g.line([(-110, -30), (60, -30)], 14, 190); g.pop(); funken(g, CX, 860, T, 420, 18)
    k = back(c01(t / .15)); g.push(CX, 460, -7, k); g.box(0, 0, 800, 170, 18, 250, 0); g.box(0, 0, 772, 142, 12, None, 7, 0); g.text("CANCELLED", 0, 40, 112, 0); g.pop()
def breath(g, t, d, w):                                    # wie Bild 1 - aber er lebt
    j = W_(w, 3, d, .5); z = .5 + .5 * math.sin(t * 5 - 1); g.halo = (CX, 740, 800, 60 + 12 * z); g.cam(lerp(1.12, 1.02, ss(t / d)), CX, CY + 20, lerp(.8, -1.2, t / d)); g.ground(); g.beam(CX, 60, 180, CX, 1000, 760, .26); [g.line([(x, 1010), (x - q * 26, GY)], 13, 200) for x, q in ((330, 1), (760, -1))]
    f = fig(g, 130, GY - 10, 1.25, look=(.8, .2), brow=2, mouth=1.7, hl=(-50, 150), hr=(120, 30), br=-1, shadow=False); fig(g, 960, GY - 30, 1.02, flip=True, hair='cap', look=(.6, .3), brow=2, mouth=1.4, hl=(-70, -90), hr=(80, -90), bl=-1, br=1, shadow=False)
    sarg(g, CX, 880, 1.12); x_note(g, 550, 850 - 14 * z, 1.12 + .09 * z, -4, mund=1.5 if t > j else .4, blink=c01((t - .15) * 5), look=(-.5, -.1)); herz(g, 770, 600 - 20 * z, 30 + 14 * z)
    # Herzschlag
    Q = [(0, 0), (.3, 0), (.36, -20), (.42, 0), (.47, 0), (.5, -120), (.55, 70), (.6, 0), (.7, -26), (.78, 0), (1, 0)]; pts = []
    for r_ in range(4): pts += [(-100 + (r_ + a) * 330, 440 + b) for a, b in Q]
    g.line(pts, 11, k=min(1, .2 + t / d)); 

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {"lost": .15, "wait": .15}
WISCH = {"tacos", "museum", "home", "nights", "mic", "klass"}
RUHIG = {"worst"}
