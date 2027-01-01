"""me015 - Shower Idea. Szenen: f(g, t, d, w) mit w(i) = Startzeit des i-ten Wortes ab Schnitt (relativ)."""
import math, numpy as np, skia
from leucht import *
from four_percent import handy, funken, greif, herz
from second_job import muenze, haufen, laptop, schein

SKRIPT = [
 (1, "Somebody just | got *rich.* | Off *your* idea.", [("robbed", 0)]),
 (1, "You had it *first.* | Two *years* ago. | In the *shower.*", [("first", 0), ("ago", 4), ("shower", 7)]),
 (1, "You even said it | out *loud.* | \"Somebody should | *make* that.\"", [("said", 0), ("duck", 6)]),
 (1, "Well. | Somebody *did.*", [("did", 0)]),
 (1, "Now it's on | your *phone.* | And you're telling | everyone, | \"That was | *my* idea!\"", [("phone", 0), ("myidea", 5)]),
 (1, "No, babe. | You had | a *thought.* | He had | a *Tuesday.*", [("thought", 0), ("tuesday", 6)]),
 (1, "He wasn't | a *genius.* | He wasn't *rich.* | He had a | *kitchen* table | and a *bad* logo.", [("genius", 0), ("notrich", 4), ("kitchen", 7), ("logo", 12)]),
 (1, "Version one | was *ugly* as hell. | He had *four* | customers. | One was his *mom.*", [("ugly", 0), ("four", 6), ("mom", 10)]),
 (1, "But *four* became | *forty.* | Forty became | *four* *hundred.*", [("grow", 0)]),
 (1, "And *you?* | You were still | waiting for | the *right* time.", [("waiting", 0)]),
 (1, "Here's what | *nobody* tells you. | Ideas are *free.* | Everybody's got | a drawer *full.*", [("secret", 0), ("gratis", 5), ("full", 8)]),
 (1, "You get *paid* | for the *ugly* part. | The part where | it's *Saturday,* | and you do it | *anyway.*", [("part", 0), ("saturday", 7)]),
 (1, "Will it *work?* | *Maybe* not.", [("maybe", 0)]),
 (1, "But \"*maybe*\" beats | \"I *almost* did.\"", [("almost", 0)]),
 (1, "And the *good* news? | You're gonna | *shower* again | tomorrow.", [("news", 0), ("again", 4)]),
 (1, "So next time, | don't just | *dry* off.", [("dry", 0)]),
 (1, "*Write* it down. | *Build* | the ugly one. | *Ask* one person | for ten *bucks.*", [("write", 0), ("build", 3), ("ask", 7)]),
 (1, "Somebody's gonna | get *rich* | off your *next* idea.", [("again2", 0)]),
 (1, "Make *damn* sure | it's *you.*", [("yours", 0)]),
]
def W_(w, i, d, f): return w(i) if .08 < w(i) < d - .05 else d * f

# ---------- Bausteine ----------
def birne(g, x, y, s=1., r=0, an=1., t=0.):
    """Idee = Gluehbirne; (x, y) = Mitte des Glases"""
    if an > 0: g.glow(x, y, 200 * s, 255, .42 * an)
    g.push(x, y, r, s); g.circ(0, 0, 58, 250 if an > .5 else 8, 9); g.fill([(-28, 48), (28, 48), (22, 78), (-22, 78)], 250 if an > .5 else 8, w=8)
    c = 0 if an > .5 else 170; g.line([(-22, 8), (-10, -16), (0, 10), (10, -16), (22, 8)], 6, c, corner=4); g.line([(-22, 90), (22, 90)], 9, 230); g.line([(-15, 104), (15, 104)], 9, 230)
    if an > .5:
        for i in range(8):
            q = -math.pi + i * math.pi / 7; k = 84 + 5 * math.sin(t * 9 + i); g.line([(k * math.cos(q), k * math.sin(q)), ((k + 24) * math.cos(q), (k + 24) * math.sin(q))], 8, 255)
    g.pop()
def dusche(g, t, x=400, wasser=1.):
    g.line([(x - 250, GY), (x - 250, 300), (x - 30, 300), (x - 30, 350)], 14, 210, corner=40); g.fill([(x - 110, 392), (x - 70, 350), (x + 10, 350), (x + 50, 392)], 235)
    r = np.random.RandomState(5)
    for i in range(int(34 * wasser)):
        q = (t * 1.7 + r.rand()) % 1; u = r.uniform(-1, 1); y = 400 + 760 * q; X = x - 30 + u * (80 + 90 * q); g.line([(X, y), (X + u * 5, y + 44)], 5, 200, .7)
    for i in range(7): q = (t * 2 + i / 7) % 1; g.circ(x - 220 + i * 66, GY - 8 - 26 * math.sin(math.pi * q), 5, 220, 0, a=1 - q)
def schaum(g, x, y, s=1.):
    for a, b, r in ((-44, -44, 26), (-10, -66, 32), (30, -50, 28), (56, -30, 18), (-62, -18, 18)): g.circ(x + a * s, y + b * s, r * s, 245, 4, 0)
def dieb(g, x, y, s, t, maske=True, **k):
    f = fig(g, x, y, s, hair='kid', eyes=not maske, **k)
    if maske:
        hx, hy = f['head']; m = -1 if k.get('flip') else 1; g.push(hx, hy, 0, s * m, s); g.box(8, -6, 104, 36, 14, 255, 0); g.oval(-10, -6, 9, 10, 0, 0); g.oval(30, -6, 9, 10, 0, 0); g.line([(-8, 26), (12, 40, 34, 20)], 6); g.pop()
    return f
def tuer(g, x, y, w=190, h=360, offen=0): g.box(x, y - h / 2, w, h, 8, 0, 10); g.circ(x + w * .32, y - h * .48, 9, 255, 0)
def laden(g, x, y, s, t, name="YOUR IDEA"):
    g.push(x, y, 0, s); g.box(0, -270, 760, 540, 10, 8, 13); g.box(0, -480, 700, 130, 16, 250, 0); g.text(name, 0, -454, 84, 0)
    for i in range(8): g.fill([(-400 + i * 100, -390), (-300 + i * 100, -390), (-300 + i * 100, -330, -350 + i * 100, -290), (-400 + i * 100, -330, -400 + i * 100, -390)], 245 if i % 2 == 0 else 20, w=5)
    g.box(-190, -130, 280, 220, 8, 60, 9); g.box(180, -130, 180, 260, 8, 235, 0); g.glow(180, -120, 260, 255, .35); g.pop()
def kunde(g, x, y, s, i, t, **k): return fig(g, x, y - 16 * s * abs(math.sin(t * 7 + i * 1.3)), s, hair=(None, 'bun', 'pony', 'cap')[i % 4], mouth=1.1, noise=0, shadow=False, **k)

# ---------- 1 Hook ----------
def robbed(g, t, d, w):                                   # Dieb zieht dir unter der Dusche die Idee aus dem Kopf
    g.halo = (600, 560, 760, 48); g.cam(lerp(1.04, 1.14, t / d), CX, CY + 20, lerp(-1, 1, t / d)); g.ground(); dusche(g, t, 360)
    f = fig(g, 330, GY, 1.3, look=(.1, -.1), blink=.12, mouth=.9, hl=(-74, -96 + 10 * math.sin(t * 11)), hr=(70, -98 - 10 * math.sin(t * 11)), bl=1, br=-1); hx, hy = f['head']; schaum(g, hx, hy, 1.25)
    k = seg(t, .55, max(.9, d * .8), ss); bx, by = lerp(560, 640, k), lerp(440, 400, k) + 8 * math.sin(t * 5)
    g.line([(hx + 30, hy - 60), ((hx + bx) / 2, by - 40 + 60 * k, bx - 60, by + 50)], 9, 230, 1 - k * .9, dash=[4, 20])
    birne(g, bx, by, 1.15, 8 + 10 * k, 1, t)
    f2 = greif(g, 900, GY, 1.25, (bx + 62, by + 78), hand='hr', flip=True, hair='kid', eyes=False, lean=10, hl=(-40, 60), bl=1, br=1, fl=-60, fr=70)
    x, y = f2['head']; g.push(x, y, 0, -1.3, 1.3); g.box(8, -6, 104, 36, 14, 255, 0); g.oval(-10, -6, 9, 10, 0, 0); g.oval(30, -6, 9, 10, 0, 0); g.line([(-8, 26), (12, 40, 34, 20)], 6); g.pop()
    sx, sy = f2['hl']; g.fill([(sx - 10, sy), (sx + 90, sy + 40, sx + 120, sy + 190), (sx + 110, sy + 290, sx, sy + 290), (sx - 110, sy + 290, sx - 100, sy + 180), (sx - 90, sy + 50, sx - 10, sy)], 16, w=11); g.text("$", sx + 6, sy + 220, 120)

# ---------- du hattest sie zuerst ----------
def first(g, t, d, w):
    j = W_(w, 3, d, .6); g.halo = (CX, 600, 760, 50); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 10); g.ground()
    for x, h, n in ((250, 130, "2"), (830, 90, "3"), (540, 230, "1")): g.box(x, GY - h / 2, 270, h, 8, 12, 11); g.text(n, x, GY - h / 2 + 36, 100)
    f = fig(g, 540, GY - 230, 1.15, look=(.1, -.7), mouth=1.4, brow=1, hl=(-104, -80), hr=(84, -128 - 8 * math.sin(t * 9)), bl=-1, br=1, shadow=False); birne(g, f['hr'][0] + 4, f['hr'][1] - 104, .9, 6 * wob(t), 1, t); confetti(g, 830, 480, t - j + .1, 34) if t > j - .1 else None
def ago(g, t, d, w):                                       # Kalender blaettert zurueck
    g.halo = (CX, 640, 700, 40); g.cam(lerp(1.0, 1.1, t / d), CX, CY); g.box(CX, 670, 620, 700, 26, 245, 0); g.box(CX, 380, 620, 120, 26, 20, 12)
    for x in (-180, 180): g.box(CX + x, 316, 30, 90, 14, 0, 9)
    k = c01(t / (d * .75)); n = int(24 * out3(k)); y = 2026 - (n + 11) // 12 if n else 2026; g.text(str(max(2024, y)), CX, 410, 90); g.text(f"-{n}", CX, 760, 250, 0); g.text("months", CX, 880, 80, 60)
    for i in range(5): q = (t * 2.2 + i / 5) % 1; (g.push(CX - 900 * q, 640 - 340 * math.sin(math.pi * q * .8), -160 * q, 1 - .4 * q), g.box(0, 0, 330, 300, 14, 235, 6, 0), g.line([(-100, -40), (100, -40)], 14, 90), g.line([(-100, 20), (60, 20)], 14, 90), g.pop()) if k < 1 else None
def shower(g, t, d, w):
    g.halo = (560, 560, 740, 46); g.cam(lerp(1.05, 1.2, ss(t / d)), 520, CY - 40); g.ground(); dusche(g, t, 540)
    f = fig(g, 510, GY, 1.4, look=(.2, -.8), brow=2, mouth=(12, 13), hl=(-60, -84), hr=(66, -86), bl=1, br=-1); schaum(g, *f['head'], 1.35); k = back(seg(t, .08, .3, c01)); birne(g, 800, 470, 1.2 * max(.01, k), 6 * wob(t, 1), 1, t); funken(g, 800, 470, t - .1, 200, 12)

def said(g, t, d, w):                                      # singt es ins Duschkopf-Mikro
    j = W_(w, 5, d, .7); g.halo = (420, 620, 760, 46); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 30); g.ground(); dusche(g, t, 330, .5)
    f = fig(g, 330, GY, 1.3, look=(.6, -.2), brow=1, mouth=(13, 6 + 9 * abs(math.sin(t * 14))), hl=(-110, 30), hr=(88, -36), br=1, bl=-1, lean=-6, tilt=6 * math.sin(t * 5)); schaum(g, *f['head'], 1.25); x, y = f['hr']; g.line([(x - 12, y + 40), (x + 6, y - 26)], 26, 235); g.circ(x + 10, y - 44, 26, 245, 0)
    for i in range(4): q = (t * 1.3 + i / 4) % 1; g.arc(x + 20, y - 40, 60 + 380 * q, -42, 70, 13, 255, (1 - q) * .9)
def duck(g, t, d, w):                                      # nur die Gummiente hoert zu
    j = W_(w, 2, d, .5); g.halo = (CX, 700, 700, 46); g.cam(lerp(1.0, 1.2, ss(t / d)), CX, CY - 10); y = 830 + 12 * math.sin(t * 3)
    bubble(g, CX, 400, 760, 190, back(seg(t, 0, .2, c01)), (-220, 130)); g.text("somebody should", CX, 385, 66, a=c01(t * 6)); g.text("make that", CX, 455, 66, a=c01(t * 6))
    g.push(CX + 60, y, 3 * math.sin(t * 2.4)); g.fill([(-210, 0), (-250, -90), (-130, -50), (0, -60, 40, -60), (180, -40, 190, 50), (180, 160, 0, 160), (-180, 160, -210, 0)], 245); g.circ(90, -120, 100, 245, 0); g.fill([(176, -140), (264, -110), (180, -84)], 150); g.oval(118, -140, 12, 16 * (.1 if .5 < t % 1.1 < .6 else 1), 0, 0); g.line([(-60, 20), (0, 90, 90, 30)], 10, 90); g.pop()
    for i in range(4): g.line([(-60, 940 + i * 56)] + [(-10 + k * 100, 940 + i * 56 + 26 * (-1) ** k * math.sin(t * 2 + i), 40 + k * 100, 940 + i * 56) for k in range(12)], 10 - 2 * i, 230 - 50 * i)
    r = np.random.RandomState(2); [g.circ(r.uniform(60, 1020), 930 - 30 * r.rand() - 10 * math.sin(t * 2 + i), r.uniform(12, 30), 8, 6, 220) for i in range(16)]

def did(g, t, d, w):                                       # Eroeffnung: Band wird durchgeschnitten
    j = W_(w, 2, d, .55); T = max(0, t - j); g.halo = (CX, 640, 780, 54); g.cam(lerp(1.0, 1.06, t / d) + (.06 * math.exp(-8 * T) if T else 0), CX, CY + 30); g.ground(); laden(g, CX, GY, 1.15, t)
    f = dieb(g, 540, GY + 30, .9, t, maske=False, look=(0, .3), mouth=1.4, brow=1, hl=(-60, 60), hr=(50, 66), bl=-1, br=1); q = in2(T * 2)
    for s in (-1, 1): g.line([(CX + s * 470, 960), (CX + s * lerp(230, 380, q), 1010 + 130 * q, CX + s * lerp(8, 300, q), 985 + 180 * q)], 24, 250)
    if not T: g.circ(CX, 985, 26, 250, 0)
    confetti(g, CX, 700, T, 60) if T else None
def phone(g, t, d, w):                                     # Werbung fuer deine Idee
    j = W_(w, 4, d, .6); g.halo = (CX, 680, 740, 48); g.cam(lerp(1.0, 1.12, t / d), CX, CY, -2); g.box(CX, 690, 560, 990, 76, 5, 17); g.box(CX, 620, 500, 560, 30, 240, 0); g.push(CX, 560, 4 * wob(t, .9)); g.circ(0, 0, 110, 0, 0); birne(g, 0, -16, 1.0, 0, 1, t); g.pop(); g.text("YOUR IDEA", CX, 810, 78, 0)
    for i in range(5): star(g, CX - 160 + i * 80, 960, 34 * back(c01((t - .15 - i * .08) / .2)))
    k = 1 + .06 * math.sin(t * 10); g.push(CX, 1080, 0, k); g.box(0, 0, 380, 96, 48, 250, 0); g.text("$49  BUY", 0, 22, 58, 0); g.pop()
    n = int(10412 + 900 * t); g.text(f"{n:,} sold", CX, 280, 52, 210)
def myidea(g, t, d, w):                                    # Party: keiner hoert zu
    j = W_(w, 5, d, .7); g.halo = (CX, 660, 740, 42); T = max(0, t - j); g.cam(lerp(1.0, 1.1, t / d) + (.05 * math.exp(-8 * T) if T else 0), CX, CY + 40); g.ground()
    for i, x in enumerate((130, 330, 780, 960)): fig(g, x, GY, 1.05, flip=x < 540, look=(.8, 0), blink=.35, mouth=0 if i % 2 else -.4, hair=('bun', 'cap', 'pony', None)[i], hl=(-52, 170), hr=(66, -10 + 4 * math.sin(t * 2 + i)), br=1, tilt=8); 
    fig(g, CX, GY, 1.2, look=(.3 * math.sin(t * 9), -.1), brow=-3, mouth=(16, 8 + 10 * abs(math.sin(t * 15))), hl=(-96, -70 + 20 * math.sin(t * 12)), hr=(100, -76 - 20 * math.sin(t * 12)), bl=-1, br=1)
    if T: g.push(CX, 340, -4, back(c01(T / .18))); g.box(0, 0, 480, 150, 24, 250, 0); g.text("MY IDEA!", 0, 34, 96, 0); g.pop()

# ---------- Gedanke gegen Dienstag ----------
def thought(g, t, d, w):                                   # Gedankenblase platzt
    j = W_(w, 5, d, .65) + .16; T = max(0, t - j); g.halo = (CX, 560, 700, 42); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); fig(g, 330, GY, 1.3, look=(.7, -.8), mouth=(10, 10) if T else .8, brow=2 if T else 0, hl=(-40, 150), hr=(60, -10), br=1)
    if not T:
        s = 1 + .05 * math.sin(t * 6); g.circ(480, 640, 18, 8, 9); g.circ(540, 570, 30, 8, 9); g.push(740, 420, 0, s); [g.circ(a, b, r, 8, 10) for a, b, r in ((-120, 10, 90), (120, 10, 90), (0, -60, 110), (0, 60, 100))]; g.oval(0, 0, 170, 100, 8, 0); g.pop(); birne(g, 740, 410, .85, 0, 1, t)
    else: funken(g, 740, 420, T, 300, 18, .5); g.text("pop", 740, 440, 90, a=1 - T * 1.6)
def tuesday(g, t, d, w):
    j = W_(w, 3, d, .6); T = max(0, t - j); g.halo = (CX, 660, 740, 46); g.cam(1.02 + (.06 * math.exp(-8 * T) if T else 0), CX, CY + 20); g.ground(); g.box(700, 560, 560, 600, 22, 246, 0); g.box(700, 310, 560, 120, 22, 20, 11); g.text("TUESDAY", 700, 342, 92)
    f = greif(g, 270, GY, 1.3, (520, 640 + 8 * math.sin(t * 20)), hair='kid', look=(.8, -.2), brow=-2, mouth=.7, hl=(-50, 150), br=1)
    for i, z in enumerate(("make it", "break it", "fix it")): 
        g.box(530, 450 + i * 120, 52, 52, 8, 246, 8, 0); g.text(z, 580, 470 + i * 120, 62, 0, al="l")
        if t > .1 + i * d * .28: k = seg(t, .1 + i * d * .28, .22 + i * d * .28); g.line([(510, 448 + i * 120), (528, 470 + i * 120), (566, 416 + i * 120)], 13, 0, k=k)

# ---------- er war nichts Besonderes ----------
def genius(g, t, d, w):                                    # Zeugnis mit D
    j = W_(w, 3, d, .5); g.halo = (CX, 640, 720, 40); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 20); g.ground(); dieb(g, 260, GY, 1.3, t, False, look=(.8, -.2), mouth=(9, 6), brow=1, hl=(-46, 160), hr=(40, -84), br=-1)
    g.push(720, 610, 5); g.box(0, 0, 460, 640, 12, 246, 0); g.text("REPORT", 0, -230, 76, 0)
    for i, (a, b) in enumerate((("math", "D"), ("art", "D"), ("genius", "lol"))): k = back(seg(t, .08 + i * .16, .24 + i * .16, c01)); g.text(a, -190, -100 + i * 140, 62, 60, al="l", f="bold"); (g.push(130, -120 + i * 140, -8, k), g.text(b, 0, 26, 100, 0), g.pop()) if k > .02 else None
    g.pop()
def notrich(g, t, d, w):                                   # leerer Geldbeutel
    g.halo = (CX, 700, 700, 38); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 10); k = seg(t, 0, .25, out3)
    for s in (-1, 1): g.line([(CX + s * 470, 1230), (CX + s * 420, 960), (CX + s * 330, 830)], 34, corner=60); g.circ(CX + s * 330, 826, 42, 255, 0)
    g.fill([(CX - 320, 700), (CX + 320, 700), (CX + 330, 960), (CX - 330, 960)], 14, w=13, corner=30); g.fill([(CX - 320, 700), (CX - 300, 700 - 190 * k), (CX + 300, 700 - 190 * k), (CX + 320, 700)], 26, w=11, corner=20); g.box(CX + 230, 830, 140, 80, 30, 14, 10); g.circ(CX + 210, 830, 12, 255, 0)
    q = t * 1.1; mx, my = CX - 60 + 150 * math.sin(q * 4), 600 - 260 * q; z = 34 * abs(math.sin(t * 24)) + 8; g.oval(mx - z * .7, my, z, 27, 235, 0); g.oval(mx + z * .7, my, z, 27, 235, 0); g.line([(mx, my - 22), (mx, my + 26)], 9, 110)
def kitchen(g, t, d, w):
    g.halo = (CX, 640, 740, 40); g.cam(lerp(1.0, 1.12, t / d), CX, CY + 40); g.ground(); g.box(820, 460, 300, 210, 10, 5, 10, 180); g.line([(820, 460), (820, 565)], 6, 130)
    for i in range(3): g.box(160 + i * 170, 420, 150, 170, 8, 6, 9, 170); g.circ(215 + i * 170, 440, 7, 200, 0)
    m = 12 * math.sin(t * 24); g.line([(560, 180), (560, 520)], 7, 180); g.fill([(480, 590), (520, 510), (600, 510), (640, 590)], 235); g.beam(560, 590, 130, 560, 950, 520, .25)
    fig(g, 320, GY + 56, 1.2, hair='kid', sit=True, fl=(80, 150), fr=(106, 150), kl=-1, kr=-1, crouch=30, hl=(120, 96 + m), hr=(142, 96 - m), lean=8, look=(.9, .3), brow=-1.5, mouth=0); table(g, 610, GY, 620, 250); laptop(g, 560, GY - 258, .95); g.box(800, GY - 300, 76, 80, 8, 240, 0); g.arc(842, GY - 300, 22, -90, 180, 8)
    for i in range(3): q = (t + i / 3) % 1; g.line([(785 + i * 16, GY - 350 - 60 * q), (795 + i * 16, GY - 375 - 60 * q, 785 + i * 16, GY - 400 - 60 * q)], 6, 200, 1 - q)
def logo(g, t, d, w):                                      # grauenhaftes Logo
    j = W_(w, 2, d, .4); g.halo = (CX, 640, 720, 44); g.cam(1.0 + (.06 * math.exp(-7 * (t - j)) if t > j else 0) + .05 * t, CX, CY); g.box(CX, 640, 820, 640, 20, 246, 0); k = 1 + .02 * math.sin(t * 8)
    g.push(CX, 610, -7, k); g.oval(0, -30, 230, 150, 246, 16, 0); g.circ(-70, -80, 26, 0, 0); g.circ(90, -50, 40, 0, 0); g.line([(-110, 20), (-30, 90, 40, 10), (90, 60, 140, 0)], 15, 0); g.line([(-220, -40), (-330, -120)], 16, 0); g.line([(226, -10), (330, 60)], 16, 0); g.fill([(-40, -170), (-10, -270), (40, -200), (80, -280), (96, -150)], 0); g.pop(); g.push(CX, 870, 5); g.text("kompany", 0, 0, 110, 0); g.pop()

# ---------- hässlich, dann mehr ----------
def ugly(g, t, d, w):                                      # Version 1 klappert auseinander
    j = W_(w, 3, d, .5); T = max(0, t - j); g.halo = (CX, 760, 740, 42); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 40, 1.5 * math.sin(t * 20) * math.exp(-3 * T) * (T > 0)); g.ground(); z = 5 * math.sin(t * 40); g.push(620, GY, z * .3)
    g.box(0, -170, 430, 300, 14, 10, 13); g.push(-150, -350, -14); g.box(0, 0, 180, 110, 10, 10, 11); g.pop(); g.push(120, -390, 16 + z); g.box(0, 0, 130, 200, 10, 10, 11); g.pop(); g.line([(10, -330), (-20, -480), (40, -560 + z)], 9); g.circ(40, -570 + z, 20, 255, 0)
    for x, r in ((-140, 62), (130, 46)): g.circ(x, -r + 10, r, 0, 12); g.line([(x - r * .6, -r + 10), (x + r * .6, -r + 10)], 7)
    g.push(0, -200, 5); g.box(0, 0, 200, 90, 8, 250, 0); g.text("v1", 0, 28, 82, 0); g.pop(); g.line([(-215, -60), (-120, -90), (-60, -40), (30, -80)], 22, 190); g.pop()
    dieb(g, 200, GY, 1.2, t, False, look=(.8, -.1), mouth=1.4, brow=1, hl=(-90, -60), hr=(100, 30), bl=-1, br=1); q = T * 2
    if T: g.push(860 + 200 * q, 800 - 300 * q + 500 * q * q, 500 * q); g.box(0, 0, 70, 50, 6, 10, 9); g.pop()
    for i in range(3): u = (t * 1.2 + i / 3) % 1; g.circ(790 + 60 * u, 720 - 260 * u, 20 + 40 * u, None, 8, a=1 - u)
def four(g, t, d, w):
    g.halo = (CX, 700, 720, 42); g.cam(lerp(1.08, 1.0, t / d), CX, CY + 40); g.ground()
    for i in range(4): k = seg(t, i * d * .16, i * d * .16 + .16, out3); kunde(g, 200 + i * 225, GY - 500 * (1 - k), 1.1, (0, 3, 2, 1)[i], t * .6, a=k, hl=(-52, 170), hr=(60, -20 if i % 2 else 170), look=(0, .1)) if k > 0 else None
    for i in range(4): k = seg(t, i * d * .16, i * d * .16 + .16, out3); g.text(str(i + 1), 200 + i * 225, 460, 100, a=k)
def mom(g, t, d, w):
    j = W_(w, 3, d, .5); g.halo = (CX, 640, 740, 52); g.cam(lerp(1.0, 1.15, ss(t / d)), CX, CY + 20); g.ground(); f = fig(g, CX, GY, 1.3, wear='dress', hair='bun', look=(0, -.1), mouth=1.5, brow=1, hl=(-92, -120 - 14 * math.sin(t * 11)), hr=(92, -120 + 14 * math.sin(t * 11)), bl=-1, br=1)
    x = (f['hl'][0] + f['hr'][0]) / 2; y = (f['hl'][1] + f['hr'][1]) / 2 - 130; g.push(x, y, 3 * math.sin(t * 9)); g.box(0, 0, 640, 170, 14, 250, 0); g.text("BEST KOMPANY", 0, 26, 72, 0); g.pop()
    for i in range(5): q = (t * .9 + i / 5) % 1; herz(g, 170 + (i % 2) * 720 + 40 * math.sin(i + t * 3), 1050 - 420 * q, 34, 1 - q)
def grow(g, t, d, w):                                      # 4 -> 40 -> 400
    a, b, c = W_(w, 3, d, .3), W_(w, 6, d, .65), W_(w, 7, d, .75); n = 4 if t < a else 40 if t < b else 400; s = t - (0 if n == 4 else a if n == 40 else b); g.halo = (CX, 700, 780, 36 + n / 14); g.cam(1.0 + .07 * math.exp(-7 * s) + .03 * t, CX, CY + 30); g.ground()
    if n == 4: [kunde(g, 270 + i * 180, GY, .85, i, t) for i in range(4)]
    elif n == 40: [kunde(g, 90 + (i % 10) * 100 + 40 * ((i // 10) % 2), GY - 330 + (i // 10) * 110, .46, i, t + i) for i in range(40)]
    else:
        for i in range(400):
            x, y = 40 + (i % 32) * 32 + 14 * ((i // 32) % 2), 560 + (i // 32) * 50 - 9 * abs(math.sin(t * 8 + i * .7)); g.circ(x, y, 11, 0, 5); g.line([(x, y + 12), (x, y + 34)], 6)
    g.push(CX, 400, -3, back(c01(s / .18 + .3))); g.text(str(n), 0, 60, 250); g.pop()

def waiting(g, t, d, w):                                   # Skelett an der Haltestelle
    j = W_(w, 1, d, .2); g.halo = (420, 700, 720, 40); g.cam(lerp(1.0, 1.14, ss(t / d)), CX, CY + 40); g.ground(); g.line([(840, GY), (840, 420)], 14); g.box(840, 400, 330, 210, 20, 248, 0); g.text("RIGHT", 840, 390, 82, 0); g.text("TIME", 840, 466, 82, 0); g.line([(120, 960), (640, 960)], 16); g.line([(170, 960), (170, GY)], 12); g.line([(590, 960), (590, GY)], 12)
    f = fig(g, 390, GY, 1.2, sit=True, crouch=40, fl=(70, 170), fr=(98, 170), kl=-1, kr=-1, look=(.9, -.2), blink=.5, mouth=0, hl=(40, 128), hr=(66, 128), bl=-1, br=-1); hx, hy = f['head']
    k = seg(t, .1, d * .8); b = 40 + 190 * k; g.fill([(hx - 44, hy + 46), (hx - 30, hy + 60 + b, hx + 6, hy + 60 + b * 1.1), (hx + 44, hy + 60 + b, hx + 50, hy + 40), (hx, hy + 80, hx - 44, hy + 46)], 0, w=9); [g.line([(hx + q * 16, hy + 74), (hx + q * 13, hy + 50 + b * .8)], 5, 200) for q in (-1, 0, 1)]
    for i in range(6): g.line([(hx, hy), (hx - 300 + 0 * i, hy - 260)], 3, 150, k * .0)
    for q, r in ((0, 60), (1, 105), (2, 150)): g.arc(640, 960, r * k + 1, 180, 90, 4, 190, k)
    for i in range(4): q = math.pi + i * math.pi / 6; g.line([(640, 960), (640 + 170 * k * math.cos(q), 960 + 170 * k * math.sin(q))], 4, 190, k)
    clock(g, 300, 400, 120, 3 + 9 * t)

# ---------- Wahrheit ----------
def secret(g, t, d, w):
    g.halo = (CX, 640, 700, 40); g.cam(lerp(1.0, 1.16, ss(t / d)), CX, 700); s = 2.9; g.c.save(); g.c.clipRect(skia.Rect.MakeLTRB(-200, -200, 1300, 1175))
    for q, look in ((-1, .9), (1, -.4)): fig(g, CX + q * 255, 1880, s, flip=q > 0, look=(look if q < 0 else .7, 0), mouth=(9, 5 + 5 * abs(math.sin(t * 16))) if q < 0 else (12, 12), brow=1 if q < 0 else 2.5, hair=None if q > 0 else 'pony', hl=(-60, 170), hr=(70, -24) if q < 0 else (52, 175), br=1, tilt=8 if q < 0 else 0, shadow=False)
    for i in range(3): u = (t * 1.6 + i / 3) % 1; g.arc(CX, 760, 20 + 50 * u, -35, 70, 7, 255, 1 - u)
    g.c.restore()
def gratis(g, t, d, w):                                      # Wuehlkiste
    g.halo = (CX, 700, 760, 54); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 20); g.ground(); r = np.random.RandomState(4)
    for i in range(13): birne(g, 250 + (i % 7) * 97 + 40 * (i // 7), 830 - 84 * (i // 7) + 8 * math.sin(t * 6 + i), .72, r.uniform(-40, 40), 1, t)
    g.fill([(170, 880), (910, 880), (860, GY), (220, GY)], 10, w=13, corner=8); g.push(CX, 1020, -4, back(c01(t / .2 + .3))); g.box(0, 0, 480, 170, 14, 250, 0); g.text("FREE", 0, 52, 150, 0); g.pop()
    k = (t * 1.2) % 1; birne(g, lerp(900, 640, k), lerp(200, 700, k) - 120 * math.sin(math.pi * k), .6, 300 * k, 1, t)
def full(g, t, d, w):                                      # Schublade quillt ueber
    j = W_(w, 4, d, .6); T = max(0, t - .12); g.halo = (CX, 700, 740, 50); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 10); g.box(CX, 930, 860, 480, 20, 10, 14); g.line([(110, 690), (970, 690)], 18); r = np.random.RandomState(9); k = back(seg(t, 0, .22, c01))
    for i in range(16): a = r.uniform(-1, 1); v = r.uniform(300, 760); q = min(T, 1.2); x, y = CX + a * 420 * min(1, q * 2.4), 780 - v * q * 1.6 + 700 * q * q; birne(g, x, min(y, 800 - (i % 3) * 50), .55, a * 90 + 120 * q * a, 1 if i % 4 else 0, t)
    g.box(CX, 860 + 30 * k, 800 + 60 * k, 220, 14, 12, 13); g.box(CX, 860 + 30 * k, 190, 30, 14, None, 10); g.text("someday", CX, 1080, 74, 150)
def part(g, t, d, w):                                      # Berg: hinter dem Schlamm liegt das Geld
    k = ss(t / d); g.halo = (820, 760, 700, 48); g.cam(lerp(1.0, 1.12, k), CX, CY + 40); g.ground(y=GY); g.fill([(-60, 1000), (300, 960, 560, 1010), (760, 1040, 800, GY + 10), (-60, GY + 10)], 34, w=9, lv=170)
    r = np.random.RandomState(3); [g.circ(r.uniform(0, 740), r.uniform(1040, 1160), r.uniform(6, 16), 90, 0) for _ in range(26)]
    x = lerp(180, 560, k); y = 1130; al = 14 * math.sin(t * 9); fig(g, x, y, 1.1, hair='kid', walk=t * 2.2, lean=20, look=(.9, .1), brow=-3, mouth=(11, 5), shadow=False); g.fill([(x - 170, 1020), (x, 1000 + al, x + 170, 1024), (x + 170, 1150), (x - 170, 1150)], 34); g.text("UGLY PART", 330, 1130, 62, 200)
    haufen(g, 890, GY, 15, 23); [muenze(g, 860 + i * 60, 820 + 20 * math.sin(t * 5 + i), 30, t * 4 + i) for i in range(3)]
def saturday(g, t, d, w):                                  # draussen Party, drinnen Arbeit
    j = W_(w, 9, d, .75); g.halo = (CX, 660, 740, 38); g.cam(lerp(1.0, 1.06, t / d), CX, CY + 40); g.ground(); g.box(760, 480, 500, 440, 10, 26, 12); g.c.save(); g.c.clipRect(skia.Rect.MakeXYWH(516, 266, 488, 428))
    for i in range(4): fig(g, 580 + i * 125, 760 - 34 * abs(math.sin(t * 8 + i)), .8, hair=('bun', 'cap', 'pony', None)[i], mouth=1.3, hl=(-80, -110), hr=(80, -110), bl=-1, br=1, shadow=False, noise=0)
    g.circ(760, 310, 44, 240, 0); [g.line([(760, 310), (760 + 420 * math.cos(a + t), 310 + 420 * math.sin(a + t))], 10, 255, .25) for a in (0, .8, 1.6, 2.4, 3.2, 4, 4.8, 5.6)]; g.c.restore(); g.line([(760, 260), (760, 700)], 9, 210)
    g.box(190, 380, 230, 220, 16, 246, 0); g.box(190, 300, 230, 60, 16, 20, 9); g.text("SAT", 190, 440, 100, 0); m = 12 * math.sin(t * 24)
    fig(g, 260, GY + 56, 1.2, hair='kid', sit=True, fl=(80, 150), fr=(106, 150), kl=-1, kr=-1, crouch=30, hl=(120, 96 + m), hr=(142, 96 - m), lean=10, look=(.9, .3), brow=-3, mouth=0 if t < j else .9); table(g, 540, GY, 560, 250); laptop(g, 510, GY - 258, 1.0)

# ---------- vielleicht ----------
def maybe(g, t, d, w):                                     # Muenzwurf
    j = W_(w, 3, d, .55); g.halo = (CX, 560, 760, 46); g.cam(lerp(1.0, 1.08, t / d), CX, CY); k = c01(t / d); y = 900 - 560 * math.sin(math.pi * min(1, k * 1.05)) ; a = t * 13; q = abs(math.cos(a)); g.glow(CX, y, 260, 255, .35); g.oval(CX, y, 150, 150 * max(.1, q), 248, 0); 
    if q > .35: g.push(CX, y, 0, 1, q); g.text("YES" if math.cos(a) > 0 else "NO", 0, 38, 104, 0); g.pop()
    g.line([(1040, 1240), (840, 1080), (640, 1040)], 40, corner=50); g.circ(620, 1036, 52, 255, 0); g.line([(620, 1036), (560, 990 - 60 * (t < .2))], 26)
def almost(g, t, d, w):                                    # Pokale: 'maybe' gross, 'almost did' = Staub
    j = W_(w, 3, d, .45); T = max(0, t - j); g.halo = (320, 640, 740, 46); g.cam(lerp(1.06, 1.0, t / d), CX, CY + 30); g.ground()
    def ring(x, h, v): g.box(x, GY - h / 2, 400, h, 10, 12, 11)
    ring(300, 260, 1); fig(g, 300, GY - 260, 1.1, hair='kid', look=(.7, .3), mouth=1.3, brow=1, hl=(-100, -100), hr=(100, -110 + 10 * math.sin(t * 9)), bl=-1, br=1, shadow=False); g.text("maybe", 300, GY - 110, 90)
    k = back(seg(t, j - .1, j + .15, c01)); ring(780, 110, 1); g.text("almost did", 780, GY - 36, 62, 190, k if k > 0 else 0); fig(g, 780, GY - 110, 1.0, flip=True, look=(.7, -.5), mouth=-.9, brow=1, tilt=-6, shadow=False, a=.75)
    for i in range(3): q = (t * .8 + i / 3) % 1; g.circ(780 + 70 * math.sin(i * 2 + t * 2), 640 - 110 * q, 8, 170, 0, a=1 - q)

# ---------- morgen wieder ----------
def news(g, t, d, w):
    g.halo = (CX, 660, 720, 46); g.cam(1.0 + .05 * t, CX, CY, -4 * math.exp(-5 * t)); g.push(CX, 660, 3 + 700 * (1 - out3(t / .3)) * (t < .3), .3 + .7 * out3(t / .3)); g.box(0, 0, 760, 800, 6, 244, 0); g.text("GOOD", 0, -190, 210, 0); g.text("NEWS", 0, 0, 210, 0); g.line([(-330, -350), (330, -350)], 10, 0)
    for i in range(5): g.line([(-330, 80 + i * 50), (-20, 80 + i * 50)], 16, 120)
    g.box(180, 180, 280, 230, 6, 20, 0); g.pop(); (birne(g, 726, 832, .8, 0, 1, t) if t > .3 else None)
def again(g, t, d, w):                                     # Endlos-Dusche: jede bringt eine Idee
    j = W_(w, 2, d, .4); g.halo = (CX, 620, 780, 50); q = ss(t / d); g.cam(lerp(1.06, .98, q), CX, CY + 20); g.ground()
    for i, x in enumerate((180, 540, 900)):
        g.line([(x - 130, GY), (x - 130, 470), (x - 20, 470), (x - 20, 500)], 10, 200, corner=30); g.fill([(x - 70, 530), (x - 45, 500), (x + 5, 500), (x + 30, 530)], 235); r = np.random.RandomState(i)
        for z in range(14): u = (t * 1.7 + r.rand()) % 1; X = x - 20 + r.uniform(-60, 60); g.line([(X, 540 + 600 * u), (X, 575 + 600 * u)], 4, 200, .7)
        f = fig(g, x, GY, .95, look=(0, -.5), mouth=1.2, hl=(-60, -84 + 8 * math.sin(t * 11)), hr=(64, -86 - 8 * math.sin(t * 11)), bl=1, br=-1); schaum(g, *f['head'], .9); k = back(seg(t, .1 + i * d * .22, .3 + i * d * .22, c01)); birne(g, x + 60, 390, .75 * k, 0, 1, t) if k > .02 else None
        g.text(("MON", "TUE", "WED")[i], x, 250, 62, 220, k if k > 0 else 0)
def dry(g, t, d, w):                                       # Idee rutscht in den Abfluss
    k = c01(t / d); g.halo = (CX, 700, 740, 40); g.cam(lerp(1.0, 1.14, ss(k)), CX, CY + 30); g.ground(); f = fig(g, 330, GY, 1.35, look=(.5, -.6), mouth=.9, blink=.12, hl=(-70, -80 + 16 * math.sin(t * 18)), hr=(74, -80 - 16 * math.sin(t * 18)), bl=1, br=-1); x, y = f['head']; g.fill([(x - 92, y + 10), (x - 100, y - 110, x, y - 116), (x + 100, y - 110, x + 92, y + 10), (x + 60, y - 40, x, y - 44), (x - 60, y - 40, x - 92, y + 10)], 235)
    g.oval(800, GY - 6, 130, 26, 0, 10); [g.line([(740 + i * 40, GY - 16), (740 + i * 40, GY + 6)], 6, 180) for i in range(4)]; q = in2(k); a = t * 5 * (1 + q); birne(g, 800 + 150 * (1 - q) * math.cos(a), lerp(640, GY - 60, q), lerp(1.0, .35, q), 60 * math.sin(a), 1, t)
    for i in range(3): r = 150 - i * 40; g.arc(800, GY - 10 - i * 60, r, math.degrees(a) + i * 90, 150, 6, 200, .6)

def write(g, t, d, w):                                     # an die beschlagene Scheibe geschrieben
    g.halo = (CX, 620, 740, 46); g.cam(lerp(1.0, 1.1, t / d), CX, CY); g.box(CX, 640, 840, 760, 26, 40, 14); r = np.random.RandomState(6)
    for i in range(24): x, y = r.uniform(150, 930), r.uniform(300, 960); g.line([(x, y), (x, y + 50 * ((t * .8 + r.rand()) % 1))], 6, 150, .6)
    k = c01(t / (d * .75)); g.push(CX, 560); g.line([(-60, 90), (-60, 50), (-130, -10, -130, -80), (-130, -210, 0, -210), (130, -210, 130, -80), (130, -10, 60, 50), (60, 90), (-60, 90)], 20, 255, k=k); g.pop(); (g.text("$ ?", CX, 860, 150) if k > .8 else None)
    P = skia.PathMeasure(g.path([(-60, 90), (-60, 50), (-130, -10, -130, -80), (-130, -210, 0, -210), (130, -210, 130, -80), (130, -10, 60, 50), (60, 90), (-60, 90)]), False); p, _ = P.getPosTan(P.getLength() * k); X, Y = CX + p.x(), 560 + p.y(); g.line([(1130, 1330), (X + 34, Y + 40)], 92, 255); g.line([(1130, 1330), (X + 34, Y + 40)], 72, 0); g.circ(X + 28, Y + 34, 46, 0, 11)
def build(g, t, d, w):                                     # jetzt baust DU Version 1
    ph = (t * 2.6 + .2) % 1; k = in2(c01(ph / .45)) if ph < .45 else 1 - ss((ph - .45) / .55); g.halo = (620, 760, 740, 46); g.cam(lerp(1.0, 1.12, t / d), CX, CY + 40); g.ground(); g.push(700, GY, 2 * math.sin(t * 30) * (ph > .4)); g.box(0, -150, 400, 260, 12, 10, 13); g.push(-70, -340, -10); g.box(0, 0, 190, 130, 10, 10, 11); g.pop(); g.line([(90, -280), (120, -420)], 9); g.circ(-110, -40, 48, 0, 11); g.circ(110, -36, 40, 0, 11); g.push(20, -170, 4); g.box(0, 0, 230, 96, 8, 250, 0); g.text("MINE", 0, 30, 82, 0); g.pop(); g.pop(); birne(g, 822, 700, .62, 0, 1, t)
    f = greif(g, 270, GY, 1.3, (lerp(420, 450, k), lerp(620, 830, k)), look=(.9, .2), brow=-3, mouth=.8, hl=(-60, 120), lean=lerp(-4, 12, k), br=1); g.push(*f['hr'], lerp(-75, 14, k)); g.line([(-20, 0), (120, 0)], 14); g.box(130, 0, 64, 100, 8, 240, 0); g.pop()
    if .4 < ph < .8: funken(g, 590, 850, (ph - .4) * 1.1, 150, 10)
def ask(g, t, d, w):                                       # zehn Dollar wechseln die Hand
    j = W_(w, 4, d, .6); k = seg(t, j - .25, j + .1); g.halo = (CX, 660, 760, 50); g.cam(lerp(1.0, 1.14, ss(t / d)), CX, CY + 20); g.ground(); hx, hy = lerp(690, 560, k), 800
    greif(g, 230, GY, 1.3, (lerp(470, 480, k), 820), look=(.8, 0), mouth=1.5 if k > .7 else .3, brow=1, hl=(-50, 160), br=1); greif(g, 850, GY, 1.3, (hx + 90, hy + 20), flip=True, hair='bun', look=(.8, 0), mouth=1, hl=(-50, 160), br=1); schein(g, hx, hy, -6, .72, "10"); funken(g, 520, 800, t - j - .05, 260, 14)

# ---------- Ende ----------
def again2(g, t, d, w):                                    # wie Bild 1, aber diesmal haelst du fest
    j = W_(w, 3, d, .5); k = seg(t, j - .1, j + .2); z = 14 * math.sin(t * 16) * k; g.halo = (560, 560, 760, 48); g.cam(lerp(1.0, 1.12, t / d), CX, CY + 20, 1.2 * math.sin(t * 9) * k); g.ground(); dusche(g, t, 330, .8); bx, by = 560 + z, 520
    f = greif(g, 300, GY, 1.3, (lerp(440, bx - 58, k), lerp(480, by + 60, k)), look=(.9, -.1), brow=-3 if k > .5 else 1, mouth=0 if k > .5 else .8, hl=(-70, -80) if k < .5 else (-60, 120), lean=-8 * k, br=1); schaum(g, *f['head'], 1.25); birne(g, bx, by, 1.15, z, 1, t)
    f2 = greif(g, 850, GY, 1.3, (bx + 62, by + 60), flip=True, hair='kid', eyes=False, lean=-10 * k, hl=(-60, 100), br=1); x, y = f2['head']; g.push(x, y, 0, -1.3, 1.3); g.box(8, -6, 104, 36, 14, 255, 0); g.oval(-10, -6, 9, 10, 0, 0); g.oval(30, -6, 9, 10, 0, 0); g.oval(12, 28, 9, 9, 0, 6); g.pop()
def yours(g, t, d, w):                                     # dein Laden, dein Name
    j = W_(w, 4, d, .6); T = max(0, t - j); g.halo = (CX, 640, 780, 62); g.cam(lerp(1.1, 1.0, ss(t / d)) + (.05 * math.exp(-8 * T) if T else 0), CX, CY + 30); g.ground(); laden(g, 670, GY, .95, t, "YOU"); 
    f = fig(g, 165, GY + 10, 1.15, look=(.2, -.1), mouth=1.5, brow=1, hl=(-60, 150) if not T else (-100, -90), hr=(66, -140 + 8 * math.sin(t * 8)), bl=-1, br=1); birne(g, f['hr'][0] + 2, f['hr'][1] - 86, .8, 5 * wob(t), 1, t); schaum(g, *f['head'], 1.1); haufen(g, 900, GY + 10, int(3 + 18 * c01(t / d)), 25); confetti(g, 660, 420, T, 46) if T else None

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {"dry": .15}
WISCH = {"did", "tuesday", "four", "full", "build"}
RUHIG = {"secret", "duck"}
