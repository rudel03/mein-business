"""me013 - Four Percent. Szenen: f(g, t, d, w) mit w(i) = Startzeit des i-ten Wortes ab Schnitt (relativ)."""
import math, numpy as np, skia
from leucht import *

SKRIPT = [
 (1, "*Seven* people | are *plugged* into you | right now. | And you're at | *four* percent.", [("seven", 0), ("four", 8)]),
 (1, "Your *mom.* | Your best *friend.* | That *coworker* | with the \"quick question.\"", [("mom", 0), ("friend", 2), ("coworker", 5)]),
 (1, "It's *never* | a damn | quick *question.*", [("never", 0)]),
 (1, "You pick up | at *midnight.* | You help them *move.* | You remember | every *birthday.*", [("midnight", 0), ("move", 5), ("bdays", 9)]),
 (1, "But when they ask | how *you* are? | What do you *say?*", [("ask", 0), ("say", 7)]),
 (1, "\"I'm *good!\"*", [("good", 0)]),
 (1, "*Three* percent.", [("three", 0)]),
 (1, "Last week | you *cried* | in the *car.* | Two *minutes.* | Then you fixed | your *face* | and walked in | *smiling.*", [("car", 0), ("twomin", 7), ("fixface", 9), ("walkin", 14)]),
 (1, "So who *knew* | about that? | *Nobody.*", [("knew", 0), ("nobody", 5)]),
 (1, "And this is the part | that's gonna *sting.*", [("sting", 0)]),
 (1, "They're not | *bad* people. | They just think | you're the *wall.*", [("notbad", 0), ("wall", 4)]),
 (1, "Nobody asks | an *outlet* | if it's *tired.*", [("tired", 0)]),
 (1, "And how would | they *know?* | You never *told* them | you had a *battery.*", [("know", 0), ("hide", 5)]),
 (1, "Because you're *scared.* | That if you | stop *giving,* | they'll stop *staying.*", [("scared", 0), ("staying", 3)]),
 (1, "So find *out.* | *Tonight.* | One *text.*", [("findout", 0), ("tonight", 3)]),
 (1, "\"Hey. | I'm *not* okay. | You got | a *minute?\"*", [("message", 0)]),
 (1, "Some of them | will *unplug.* | *Let* them.", [("unplug", 0), ("letgo", 5)]),
 (1, "But *one* of them | is gonna | show *up.*", [("door", 0)]),
 (1, "With a *charger.*", [("charger", 0)]),
 (1, "You were *never* | the *outlet.*", [("plugin", 0)]),
 (1, "You're *allowed* | to need *one.*", [("need", 0)]),
]

# ---------- Bausteine ----------
def batt(g, x, y, s, pct, t=0, r=0, num=False, lade=False):
    """Akku stehend; pct 0..100. Blinkt unter 5."""
    g.push(x, y, r, s); g.box(0, -62, 26, 14, 4, 255, 0); g.box(0, 0, 66, 108, 14, 0, 8)
    h = 90 * max(.09, pct / 100); on = 1 if lade or pct >= 5 else .35 + .65 * (math.sin(t * 9) > -.2)
    g.box(0, 45 - h / 2, 48, h, 6, 255, 0, a=on)
    if lade: g.fill([(8, -36), (-16, 6), (-2, 6), (-8, 36), (16, -8), (2, -8)], 0, w=4, lv=255 if pct < 45 else 0)
    if num: g.text(f"{int(pct)}%", 0, -84, 44)
    g.pop()

def bez(a, c, b, k): u = 1 - k; return (u * u * a[0] + 2 * u * k * c[0] + k * k * b[0], u * u * a[1] + 2 * u * k * c[1] + k * k * b[1])
def kabel(g, a, b, t, sag=120, fluss=1, lw=9, v=190, k=1., n=3, sp=.9):
    """Kabel a->b mit Lichtpunkten, die nach b laufen (fluss=-1: nach a)"""
    c = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag); g.line([a, (*c, *b)], lw, v, k=k)
    if fluss and k >= 1:
        for i in range(n):
            q = (t * sp + i / n) % 1; q = q if fluss > 0 else 1 - q; p = bez(a, c, b, q); g.glow(*p, 40, 255, .55); g.circ(*p, 9, 255, 0)
def stecker(g, x, y, r, s=1.):
    """Stecker, Stifte zeigen in Richtung r=0 -> links"""
    g.push(x, y, r, s); g.line([(-36, -13), (-8, -13)], 8); g.line([(-36, 13), (-8, 13)], 8); g.fill([(-10, -28), (26, -22), (44, -9), (44, 9), (26, 22), (-10, 28)], 235, corner=8); g.pop()
def dose(g, x, y, s=1., gesicht=None, t=0, a=1):
    """Steckdose; gesicht = muede 0..1"""
    g.push(x, y, 0, s); g.box(0, 0, 240, 320, 34, 14, 12, a=a)
    if gesicht is None: 
        for q in (-1, 1): g.box(q * 38, -28, 22, 74, 7, 255, 0, a=a)
        g.oval(0, 66, 24, 26, 255, 0, a=a)
    g.pop()
def ich(g, x, y=GY, s=1.2, pct=4, lade=False, akku=True, **k):
    f = fig(g, x, y, s, **k); mx, my = (f['sh'][0] + f['hip'][0]) / 2, (f['sh'][1] + f['hip'][1]) / 2; f['b'] = (mx, my)
    if akku: batt(g, mx, my + 4, .92 * s, pct, g.T, lade=lade)
    return f
def greif(g, x, y, s, ziel, hand='hr', **k):
    """Figur, deren Hand genau am Zielpunkt liegt (Welt)"""
    al = g.al; g.al = 0; f = fig(g, x, y, s, a=0, **k); g.al = al; fx = -s if k.get('flip') else s
    k[hand] = ((ziel[0] - f['sh'][0]) / fx, (ziel[1] - f['sh'][1]) / s); return fig(g, x, y, s, **k)
def handy(g, x, y, s=1., r=0, an=True):
    g.push(x, y, r, s); 
    if an: g.glow(0, 0, 90, 255, .5)
    g.box(0, 0, 38, 66, 9, 235 if an else 10, 6); g.pop()
def funken(g, x, y, t, r=160, n=9, dur=.45, w=8):
    if t <= 0 or t > dur: return
    q = t / dur
    for i in range(n): a = i * 2 * math.pi / n + .3; R = 40 + r * out3(q); g.line([(x + R * math.cos(a), y + R * math.sin(a)), (x + (R + 60 * (1 - q)) * math.cos(a), y + (R + 60 * (1 - q)) * math.sin(a))], w, 255, 1 - q)
def herz(g, x, y, r, a=1): g.fill([(x, y + r), (x - r * 1.5, y - r * .1, x - r * .9, y - r * 1.1, x, y - r * .35), (x + r * .9, y - r * 1.1, x + r * 1.5, y - r * .1, x, y + r)], 255, a) if r > 1 else None

# ---------- 1 Hook ----------
SIEBEN = [(140, 1190, .74, None), (255, 1010, .56, 'bun'), (150, 760, .5, 'pony'), (930, 760, .5, 'cap'), (830, 1010, .56, 'kid'), (940, 1190, .74, 'pony'), (540, 1300, .0, None)]
def seven(g, t, d, w):
    g.halo = (CX, 660, 760, 46); q = seg(t, 0, d); z = lerp(1.0, 1.07, q); g.cam(z, CX, CY + 10, lerp(-1.5, 1.5, q))
    zug = 5 * math.sin(t * 16); me_x = CX + zug
    # sechs hinten/seitlich + einer von oben
    P = [(x, y, s, h) for x, y, s, h in SIEBEN if s] + [(540, 0, 0, None)]
    ends = []
    for i, (x, y, s, h) in enumerate(P[:6]):
        li = x < CX; g.line([(x - 90, y), (x + 90, y)], 5, 90)
        j = 10 * abs(math.sin(t * 6 + i)); f = fig(g, x, y - j, s, flip=not li, hair=h, look=(.8, .5), mouth=1, hl=(-40, 130), hr=(120, 60 + 20 * math.sin(t * 7 + i)), br=-1, noise=1); ends.append(f['hr'])
    f = ich(g, me_x, 1130, 1.42, 4, look=(.6 * math.sin(t * 5), .5), mouth=(12, 7 + 3 * math.sin(t * 12)), brow=-2.5, hl=(-128, -78 + 14 * math.sin(t * 13)), hr=(128, -78 - 14 * math.sin(t * 13)), bl=-1, br=1, tilt=6 * math.sin(t * 4), crouch=14, akku=False)
    ends.append((1010, 60)); b = f['b']
    an = [(-112, 66), (-112, 6), (-112, -54), (112, -54), (112, 6), (112, 66), (62, -128)]; batt(g, b[0], b[1] + 20, 2.1, 4, t); g.text('4%', b[0], b[1] + 30, 62)
    for i, (e, o) in enumerate(zip(ends, an)):
        k = 1 if i < 6 else seg(t, .1, .38, out3); p = (b[0] + o[0], b[1] + o[1] + 20)
        kabel(g, p, e, t * 1.3 + i * .2, 90 if i < 6 else -40, 1, 9, 210, k=k); a = math.degrees(math.atan2(e[1] - p[1], e[0] - p[0])); stecker(g, p[0], p[1], a if i == 6 else (180 if o[0] < 0 else 0), 1.0)
        if i < 6: g.circ(*e, 9, 255, 0)
    funken(g, b[0] + 30, b[1] - 90, t - .36, 200)

def four(g, t, d, w):
    g.halo = (CX, 700, 620, 40); g.cam(lerp(1.0, 1.2, ss(t / d)), CX, 700)
    for i, (x, y) in enumerate(((-60, 420), (-60, 760), (-60, 1080), (1140, 420), (1140, 760), (1140, 1080))):
        p = (CX + (-205 if x < 0 else 205), 560 + (i % 3) * 150); kabel(g, p, (x, y), t * 1.4 + i * .21, 60, 1, 20, 190, n=2); stecker(g, *p, 180 if x < 0 else 0, 2.1)
    j = w(3) if d > w(3) else .4; g.push(CX, 700, 3 * math.sin(t * 22) * (t > j) * math.exp(-3 * (t - j) if t > j else 0))
    g.box(0, -318, 130, 60, 18, 255, 0); g.box(0, 0, 340, 560, 60, 2, 20); on = 1 if math.sin(t * 10) > -.3 else .3
    g.box(0, 232, 270, 34, 12, 255, 0, a=on); g.glow(0, 232, 240, 255, .45 * on); g.text("4%", 0, 60, 170, a=1 if t > j else .85); g.pop()

# ---------- wer haengt dran ----------
def mom(g, t, d, w):
    g.halo = (330, 700, 700, 40); g.cam(lerp(1.12, 1.22, t / d), CX - 20, CY + 60); g.ground()
    f = fig(g, 300, GY, 1.3, hair='bun', wear='dress', look=(.8, 0), mouth=(11, 6 + 6 * abs(math.sin(t * 13))), hl=(-30, 110), hr=(70, -70), br=1, tilt=8); handy(g, f['hr'][0], f['hr'][1] - 12, 1, 14)
    m = ich(g, 840, GY, 1.12, 4, look=(-.8, 0), brow=-1.5, mouth=.4, tilt=-5); p = (m['b'][0] - 40, m['b'][1]); kabel(g, p, (f['hip'][0] + 60, f['hip'][1] - 30), t * 1.6, 230, 1, 11); stecker(g, *p, 180, .9)
def friend(g, t, d, w):
    g.halo = (700, 700, 700, 40); g.cam(lerp(1.15, 1.05, t / d), CX, CY + 60, 2); g.ground()
    j = 26 * abs(math.sin(t * 8)); f = fig(g, 760, GY - j, 1.25, flip=True, hair='pony', look=(.8, 0), mouth=(15, 13), hl=(-100, -110), hr=(100, 20), bl=-1, br=1, brow=2)
    m = ich(g, 260, GY, 1.12, 4, look=(.8, 0), brow=-1.5, mouth=.4, tilt=5); p = (m['b'][0] + 40, m['b'][1]); kabel(g, p, f['hr'], t * 1.6, 200, 1, 11); stecker(g, *p, 0, .9)
    for i in range(3): q = (t * 1.2 + i / 3) % 1; herz(g, 720 - 40 * i + 50 * math.sin(q * 5 + i), 480 - 260 * q, 26 * math.sin(math.pi * q))
def schreibtisch(g, x):
    table(g, x, GY, 420, 250); g.fill([(x - 90, GY - 262), (x - 120, GY - 400), (x + 60, GY - 400), (x + 80, GY - 262)], 12, w=9)
def coworker(g, t, d, w):
    g.halo = (CX, 700, 740, 36); j = w(4) if d > w(4) else d * .5; g.cam(lerp(1.0, 1.1, t / d), CX, CY + 40); g.ground()
    m = ich(g, 270, GY + 52, 1.12, 4, sit=True, fl=(70, 150), fr=(96, 150), kl=-1, kr=-1, crouch=30, hl=(110, 112), hr=(126, 104), look=(.9, -.4), brow=-1, mouth=0); schreibtisch(g, 420)
    x = lerp(1250, 830, seg(t, 0, .4, out3)); f = fig(g, x, GY, 1.2, flip=True, hair='cap', look=(.8, .3), mouth=1.2, brow=2, lean=10, hl=(-20, 130), hr=(100, -90 + 10 * math.sin(t * 12)), br=1)
    bubble(g, 690, 330, 480, 170, c01((t - j) / .22), (150, 180)); 
    if t > j + .1: g.text("quick question", 690, 346, 54)
    p = (m['b'][0] + 36, m['b'][1] - 20); kabel(g, p, (x - 40, f['hip'][1]), t * 1.7, 60, 1, 10); stecker(g, *p, 0, .8)
def never(g, t, d, w):
    g.halo = (CX, 600, 760, 36); q = seg(t, 0, d, ss); g.cam(lerp(1.05, 1.0, q), CX, CY); g.ground(); L = lerp(80, 1000, seg(t, .05, d * .8, in2))
    f = fig(g, 850, GY, 1.1, flip=True, hair='cap', look=(.8, .6), mouth=(12, 5 + 8 * abs(math.sin(t * 14))), hl=(60, -40), hr=(110, -60), br=1, bl=1, brow=2)
    X = 480; Y0 = 230; g.fill([(X - 220, Y0), (X + 220, Y0), (X + 220, Y0 + L), (X - 220, Y0 + L)], 240)
    for i in range(18):
        y = Y0 + 50 + i * 54
        if y < Y0 + L - 14: g.box(X - 172, y, 26, 26, 5, None, 4, 60); g.line([(X - 136, y), (X - 136 + 200 + 110 * math.sin(i * 2.3), y)], 13, 70)
    g.oval(X, Y0, 240, 24, 255, 0); g.circ(X - 240, Y0, 26, 0, 9); g.circ(X + 240, Y0, 26, 0, 9); g.line([(X + 240, Y0 + 20), (f['hr'][0], f['hr'][1])], 6, 150)
    g.push(130, GY); fig(g, 0, 0, .9, look=(.8, -.9), brow=-2, mouth=(9, 12), tilt=-10); g.pop()

# ---------- immer da ----------
def midnight(g, t, d, w):
    g.halo = (400, 820, 560, 22); g.cam(lerp(1.0, 1.14, t / d), CX, CY + 30); r = 9 * math.sin(t * 40) * (t < .5)
    g.text("12:00", CX - 60, 420, 210, 255, .55 + .45 * (math.sin(t * 6) > -.6)); g.text("AM", CX + 330, 420, 80, 200); g.ground(1090)
    g.box(CX, 1040, 960, 110, 30, 8, 10); g.box(210, 930, 250, 110, 40, 30, 9); g.line([(70, 1090), (70, 820)], 12)
    k = seg(t, .3, .6, back); g.push(300, 950, lerp(-78, -20, k)); g.circ(0, -40, 66, 0, 13)
    for q in (-1, 1): g.oval(q * 22 + 10, -44, 7, lerp(2, 9, k), 255, 0)
    g.line([(-6, -12), (22, -12)], 6); g.pop()
    g.fill([(360, 1000), (520, 930, 700, 950), (900, 930, 1010, 1010), (1010, 1050), (360, 1050)], 26, w=9, corner=14)
    hx, hy = lerp(700, 440, k), lerp(880, 840, k); g.line([(330, 1000), (480, 980), (hx + 6, hy + 30)], 17, corner=30); g.glow(hx, hy, 260, 255, .4); handy(g, hx, hy, 1.7, r)
    for i in (1, 2): g.arc(hx, hy, 80 + i * 34, -60 + r, 50, 7, 200, .8 * (t < .55)); g.arc(hx, hy, 80 + i * 34, 190 + r, 50, 7, 200, .8 * (t < .55))
def move(g, t, d, w):
    x = lerp(300, 420, t / d); g.halo = (CX, 700, 760, 38); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 40, 1.5); g.ground(); ph = t * 2.3
    j = 9 * math.sin(ph * 6.28); f = ich(g, x, GY, 1.2, 4, walk=ph, look=(.3, -.8), brow=-3, mouth=(12, 6), hl=(-70, -120), hr=(84, -120), bl=-1, br=1, crouch=26)
    y = f['hl'][1] - 8 + j * .3; g.push(x + 20, y, -4 + 3 * math.sin(ph * 6.28)); g.box(0, -64, 560, 110, 26, 14, 11); g.box(0, -160, 500, 130, 26, 14, 11); g.line([(0, -224), (0, -96)], 7, 170); g.box(-280, -100, 90, 170, 24, 14, 10); g.box(280, -100, 90, 170, 24, 14, 10)
    fig(g, 60, -118, .62, sit=True, crouch=30, fl=(70, 60), fr=(92, 60), hl=(60, 110), hr=(76, -20), br=1, hair='cap', mouth=1.2, look=(.6, 0)); g.pop()
    e = (980, GY - 30); p = (f['b'][0] + 36, f['b'][1]); kabel(g, p, e, t * 1.6, 90, 1, 10); stecker(g, *p, 10, .8); box3(g, 960, GY, 210, 170, "STUFF")
def bdays(g, t, d, w):
    g.halo = (CX, 640, 760, 38); g.cam(lerp(1.12, 1.0, seg(t, 0, .4, out3)), CX, CY + 40); g.ground(); f = ich(g, CX, GY, 1.08, 4, hl=(-86, -165), hr=(86, -165), bl=-1, br=1, look=(0, -1), brow=-2, mouth=.3, tilt=3 * math.sin(t * 6))
    y = f['hl'][1] - 6; g.line([(CX - 150, y), (CX + 150, y)], 12)
    for i in range(5):
        k = seg(t, .05 + i * .13, .22 + i * .13, in2); W2 = 250 - i * 22; Y = y - 38 - i * 70; sw = (i + 1) * 5 * math.sin(t * 5 + .4 * i); yy = lerp(-200, Y, k)
        if k > 0: g.push(CX + sw, yy, sw * .25); g.box(0, 0, W2, 62, 8, (14, 235)[i % 2], 9); c = (255, 20)[i % 2]; g.line([(0, -29), (0, 29)], 14, c); g.line([(0, -35), (-46, -73, -40, -29), (0, -35), (46, -73, 40, -29), (0, -35)], 7) if i == 4 else None; g.pop()
    confetti(g, CX, 500, t - .5, 30)

# ---------- und du? ----------
def ask(g, t, d, w):
    g.halo = (CX, 640, 700, 34); q = ss(t / d); g.cam(lerp(1.0, 1.25, q), CX, lerp(CY + 40, 740, q)); g.ground(); j = w(4) if d > w(4) else d * .5
    m = ich(g, CX, GY, 1.3, 4, look=(.3 * math.sin(t * 3), -.7), brow=1.5, mouth=0); f1 = fig(g, 130, GY, 1.0, look=(.9, 0), hair='pony', mouth=.8, tilt=8); f2 = fig(g, 950, GY, 1.0, flip=True, look=(.9, 0), hair='cap', mouth=.8, tilt=8)
    for f, s in ((f1, 1), (f2, -1)): p = (m['b'][0] - 42 * s, m['b'][1]); kabel(g, p, (f['hip'][0], f['hip'][1] - 60), t * 1.5, 150, 1, 9); stecker(g, *p, 180 if s > 0 else 0, .8)
    for i, (x, k) in enumerate(((300, 0), (780, .15))): bubble(g, x, 370, 270, 130, c01((t - j + .15 - k) / .22), ((-90, 130), (90, 130))[i]); (g.text("you?", x, 388, 60) if t > j + k else None)
def say(g, t, d, w):
    g.halo = (CX, 700, 600, 50); g.cam(lerp(3.1, 3.5, ss(t / d)), CX, 700); g.push(CX, 700, 0, 1.5); g.line([(0, 56), (0, 88)], 14); g.circ(0, 0, 56, 0, 9); lx = 12 * math.sin(t * 6)
    for q in (-1, 1): g.oval(lx * .7 + q * 19, -4, 7, 11, 255, 0); g.line([(lx * .7 + q * 30, -24), (lx * .7 + q * 10, -34)], 5)
    k = abs(math.sin(t * 5)); g.oval(lx * .5, 28, 9, 2 + 7 * k, 0, 5); g.pop()
    q = (t * .9) % 1; g.fill([(CX + 78, 640 + 60 * q), (CX + 90, 662 + 60 * q, CX + 78, 666 + 60 * q), (CX + 66, 662 + 60 * q, CX + 78, 640 + 60 * q)], 255, 1 - q)
def good(g, t, d, w):
    g.halo = (CX, 640, 700, 46); j = w(1) if d > w(1) else .2; g.cam(1.25 + .1 * math.exp(-8 * max(0, t - .05)), CX, 720); g.ground(); k = seg(t, 0, .22, back)
    f = ich(g, CX, GY, 1.35, 4, look=(0, .3), brow=-3, mouth=-1, hl=(-80, 120), hr=(lerp(120, 66, k), lerp(110, -50, k)), br=1, tilt=-4)
    hx, hy = f['head']; X, Y = lerp(hx + 260, hx + 8, k), lerp(hy + 260, hy, k); g.line([(X + 30, Y + 60), (f['hr'][0], f['hr'][1] + 40)], 12); g.circ(X, Y, 96, 250, 0)       # Laechel-Maske am Stiel
    for q in (-1, 1): g.arc(X + q * 34, Y - 8, 18, 200, 140, 9, 0)
    g.fill([(X - 52, Y + 20), (X, Y + 32, X + 52, Y + 20), (X + 34, Y + 74, X, Y + 74), (X - 34, Y + 74, X - 52, Y + 20)], 0); 
    for i in range(7): star(g, hx + 210 * math.cos(i * .9 + t), hy + 190 * math.sin(i * .9 + t), 30 * max(0, math.sin(t * 8 + i * 1.9)))
def three(g, t, d, w):
    g.halo = (CX, 700, 560, 24); j = min(.18, d * .3); c = t > j; g.cam(1.02 + (.08 * math.exp(-9 * (t - j)) if c else 0), CX, 700, 4 * math.exp(-6 * (t - j)) * math.sin(t * 40) if c else 0)
    g.box(CX, 382, 130, 60, 18, 255, 0); g.box(CX, 700, 340, 560, 60, 2, 20); on = 1 if math.sin(t * 14) > -.2 else .15; g.box(CX, 936, 270, 24, 10, 255, 0, a=on)
    y = 760; k = seg(t, 0, j, in2); g.c.save(); g.c.clipRect(skia.Rect.MakeXYWH(CX - 170, 560, 340, 330)); g.text("4%", CX, y + 330 * k, 170); g.text("3%", CX, y - 330 * (1 - k), 170); g.c.restore(); funken(g, CX, 700, t - j, 420, 12)

# ---------- Auto ----------
def auto(g, x, y, s, a=1):
    g.push(x, y, 0, s); g.fill([(-300, -40), (-300, -120, -210, -128), (-130, -230, -20, -232), (90, -232, 170, -134), (300, -120, 300, -40)], 8, w=11); g.fill([(-160, -134), (-104, -204, -30, -206), (-30, -134)], 190 if a else 0, a or 1); g.fill([(0, -134), (0, -206), (76, -204, 126, -134)], 190 if a else 0, a or 1)
    for q in (-180, 180): g.circ(q, -36, 52, 0, 11); g.circ(q, -36, 16, 255, 0)
    g.pop()
def regen(g, t, a=.4, n=60):
    r = np.random.RandomState(4)
    for i in range(n): x, y, v = r.uniform(-100, 1180), r.uniform(0, 1500), r.uniform(900, 1500); Y = (y + v * t) % 1500 - 100; g.line([(x, Y), (x - 8, Y + 46)], 4, 200, a)
def car(g, t, d, w):                                      # Blick durch die Frontscheibe
    g.halo = (CX, 660, 560, 34); g.cam(lerp(1.0, 1.22, ss(t / d)), CX, CY + 10); regen(g, t, .3)
    g.fill([(120, 900), (230, 400), (290, 350, 540, 345), (790, 350, 850, 400), (960, 900)], 6, w=13, corner=20); q = seg(t, w(3) - .2 if d > w(3) else .2, d)
    sob = 7 * math.sin(t * 15) * q; g.line([(CX, 900), (CX, 760 + sob)], 17); g.push(CX, 650 + 46 * q + sob, 5 * math.sin(t * 3)); g.circ(0, 0, 92, 0, 14)
    for s in (-1, 1):
        g.arc(s * 34, -6, 18, 10, 160, 9); g.line([(s * 56, -44 + 6 * q), (s * 22, -54 - 8 * q)], 8)
        for i in range(3): z = (t * 1.3 + i / 3) % 1; g.circ(s * (38 + 10 * z), 14 + 90 * z, 9 * (1 - .4 * z), 255, 0, a=1 - z)
    g.line([(-26, 48), (0, 26, 26, 48)], 9); g.pop()
    g.arc(CX, 1010, 210, 180, 180, 26); g.line([(CX - 210, 1010), (CX - 210, 1090)], 26); g.line([(CX + 210, 1010), (CX + 210, 1090)], 26)
    for s in (-1, 1): g.line([(CX + s * 40, 850), (CX + s * 190, 900), (CX + s * 140, 822)], 17, corner=40); g.circ(CX + s * 140, 822, 25, 255, 0)
    g.fill([(60, 900), (1020, 900), (1100, 1180), (-20, 1180)], None, w=12, corner=30); a = math.radians(-60 + 55 * math.sin(t * 5))
    for x in (250, 720): g.line([(x, 896), (x + 190 * math.sin(a), 800 - 200 * math.cos(a))], 8, 120)
def twomin(g, t, d, w):
    g.halo = (CX, 640, 620, 30); g.cam(lerp(1.0, 1.08, t / d), CX, CY); g.box(CX, 640, 640, 300, 40, 4, 13); s = int(120 * (1 - c01((t - .05) / max(.3, d * .8)))); g.text(f"{s // 60}:{s % 60:02d}", CX, 712, 210)
    regen(g, t, .25, 40); g.pill("CRY TIME", CX, 440, c01(t / .15), 40)
def fixface(g, t, d, w):                                  # Rueckspiegel
    g.halo = (CX, 640, 640, 32); g.cam(lerp(1.0, 1.1, t / d), CX, CY, -2); j = w(3) if d > w(3) else d * .6; k = seg(t, j - .25, j + .1); g.line([(CX, 60), (CX, 440)], 22, 170); g.box(CX, 640, 840, 420, 120, 4, 16)
    g.c.save(); g.c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(CX - 412, 438, 824, 404), 112, 112), True); X = CX; Y = 660
    g.circ(X, Y, 190, 0, 18); wi = seg(t, .05, j - .1)
    for s in (-1, 1): g.oval(X + s * 66, Y - 20, 17, 30, 255, 0); g.line([(X + s * 104, Y - 86 + 10 * (1 - k)), (X + s * 40, Y - 92 - 14 * (1 - k))], 12); g.circ(X + s * 84, Y + 46 + 30 * wi, 15 * (1 - wi) + .1, 255, 0)
    g.line([(X - 58, Y + 86 - 26 * k + 16 * (1 - k)), (X, Y + 74 + 54 * k - 12 * (1 - k), X + 58, Y + 86 - 26 * k + 16 * (1 - k))], 15); hx = lerp(X - 160, X + 130, wi) if t < j - .1 else X + lerp(130, 420, seg(t, j - .1, d))
    g.line([(hx + 200, Y + 260), (hx, Y + 40)], 34); g.circ(hx, Y + 40, 36, 255, 0); g.c.restore()
def walkin(g, t, d, w):
    g.halo = (300, 700, 700, 50); g.cam(lerp(1.0, 1.12, t / d), lerp(CX - 20, CX + 30, t / d), CY + 40); g.ground(); g.fill([(90, 420), (330, 420), (330, GY), (90, GY)], 220); g.box(210, 800, 260, 770, 8, None, 12)
    ph = t * 2.4; f = ich(g, lerp(250, 470, t / d), GY, 1.2, 3, walk=ph, mouth=1.4, brow=1, look=(.6, 0), hr=(110, -120 + 24 * math.sin(t * 16)), br=1)
    for i, (x, h) in enumerate(((790, 'pony'), (960, 'cap'))): q = fig(g, x, GY - 12 * abs(math.sin(t * 6 + i)), 1.05, flip=True, hair=h, mouth=1, look=(.8, 0), hr=(100, -80 + 20 * math.sin(t * 13 + i)), br=1)
    p = (f['b'][0] + 30, f['b'][1]); k = seg(t, d * .45, d * .7, out3); kabel(g, p, (780, GY - 270), t * 1.5, 130, 1, 10, k=k); (stecker(g, *p, 0, .8) if k > 0 else None)
    for i in range(3): z = (t * 1.1 + i / 3) % 1; g.circ(f['head'][0] - 60 - 60 * z, f['head'][1] + 10 + 160 * z * z, 8, 255, 0, a=.8 * (1 - z))

# ---------- niemand ----------
def knew(g, t, d, w):
    g.halo = (CX, 700, 640, 26); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 40); g.ground(); m = ich(g, CX, GY - 40, 1.0, 3, a=.75, look=(math.sin(t * 2.4), 0), brow=-2, mouth=-.4)
    for i, (x, h) in enumerate(((120, 'pony'), (330, None), (750, 'bun'), (960, 'cap'))): f = fig(g, x, GY + 30, 1.25, eyes=False, hair=h, tilt=(8, -6, 6, -8)[i], hl=(-40, 60), hr=(30, 40), bl=1, br=-1, armsback=False); g.glow(x, f['sh'][1] + 60, 150, 255, .28 + .1 * math.sin(t * 7 + i)); handy(g, x - 4, f['sh'][1] + 50, .95, 8 * (-1) ** i)
def nobody(g, t, d, w):                                   # Parkplatz von oben, ein Auto
    g.halo = (CX, 700, 420, 30); g.cam(lerp(1.5, .92, ss(t / d)), CX, 700, lerp(6, 0, t / d))
    for r in range(4):
        for c in range(7): X, Y = -60 + c * 200, 250 + r * 300; g.line([(X, Y), (X, Y + 190)], 6, 110)
        g.line([(-300, 250 + r * 300), (1400, 250 + r * 300)], 6, 110) if r % 2 == 0 else None
    g.glow(CX, 645, 230, 255, .3); g.box(CX, 645, 112, 176, 30, 8, 10); g.box(CX, 625, 78, 46, 10, 230, 0); g.box(CX, 700, 78, 26, 8, 120, 0); regen(g, t, .3, 50)
def sting(g, t, d, w):
    g.halo = (CX, 640, 700, 36); j = w(7) if d > w(7) else d * .8; q = c01(t / j); g.cam(1.05, CX, CY + 40); g.ground(); hit = t > j
    f = ich(g, 420, GY, 1.3, 3, look=(.9 * math.cos(q * 9), -.8 * abs(math.sin(q * 7))), brow=-3, mouth=(14, 14) if hit else (8, 5), hl=(-90, 0) if hit else (-52, 160), hr=(100, -10) if hit else (52, 160), bl=-1, br=1, hx=-16 * hit)
    a = q * 9; X = lerp(CX + 340 * math.cos(a), f['b'][0] + 110, in2(q)); Y = lerp(520 + 180 * math.sin(a * 1.4), f['b'][1], in2(q)); s = lerp(1.0, 1.7, q)
    for i in range(1, 9): z = max(0, q - i * .025); za = z * 9; g.circ(lerp(CX + 340 * math.cos(za), f['b'][0] + 110, in2(z)), lerp(520 + 180 * math.sin(za * 1.4), f['b'][1], in2(z)), 4, 160, 0, a=1 - i / 9)
    g.push(X, Y, 8 * math.sin(t * 20), s); wg = 24 + 20 * math.sin(t * 60); g.oval(6, -34, 16, wg, 200, 4, a=.6); g.oval(30, -32, 14, wg, 200, 4, a=.6); g.oval(14, 0, 46, 26, 240, 0)
    for x in (4, 22, 38): g.line([(x, -20), (x, 20)], 9, 0)
    g.fill([(-30, -7), (-66, 0), (-30, 7)], 255); g.circ(62, -2, 18, 240, 0); g.circ(67, -6, 5, 0, 0); g.pop(); funken(g, f['b'][0] + 40, f['b'][1], t - j, 260, 11)

# ---------- Wand ----------
def notbad(g, t, d, w):
    g.halo = (CX, 660, 760, 48); g.cam(lerp(1.1, 1.0, t / d), CX, CY + 40); g.ground()
    for i, (x, h, s) in enumerate(((180, 'bun', 1.05), (420, 'pony', 1.15), (680, None, 1.15), (910, 'cap', 1.05))):
        f = fig(g, x, GY - 14 * abs(math.sin(t * 5 + i)), s, hair=h, wear='dress' if h == 'bun' else None, mouth=1.2, brow=1, hl=(-50, 120), hr=(74, -120 + 26 * math.sin(t * 12 + i)), br=1, tilt=6 * math.sin(t * 4 + i)); z = (t * .8 + i * .27) % 1; herz(g, x, f['head'][1] - 90 - 130 * z, 30 * math.sin(math.pi * z))
def steine(g, x0, x1, y0, y1, k=1., v=110):
    h = 86
    for r in range(int((y1 - y0) / h) + 1):
        for c in range(-1, int((x1 - x0) / 180) + 2):
            X = x0 + c * 180 + (r % 2) * 90; q = c01(k * 1.8 - ((r * 7 + c * 5) % 11) / 14)
            if q > 0: g.box(X, y0 + r * h, 172 * back(q), 78 * back(q), 8, 8, 5, v)
def wall(g, t, d, w):                                     # Figur wird zur Wand
    j = w(5) if d > w(5) else d * .7; k = seg(t, .1, j, ss); g.halo = (CX, 700, 700, 30); g.cam(lerp(1.15, 1.0, t / d), CX, CY + 30); steine(g, 0, 1080, 130, 1230, k); g.glow(CX, 700, 420, 255, .16)
    if k < 1: ich(g, CX, GY, 1.3, 3, a=1 - k, look=(0, 0), brow=-2, mouth=0, akku=k < .4)
    q = seg(t, j - .3, j + .05); 
    if q > 0: g.push(CX, 660, 0, back(q)); dose(g, 0, 0, 1.5); g.pop()
    x = lerp(1300, CX + 116, seg(t, j - .05, j + .22, in2)); g.line([(1300, 900), (x + 140, 640), (x + 80, 632)], 24, 190, corner=60); stecker(g, x, 632, 0, 2.0); funken(g, CX + 40, 632, t - j - .2, 260)
def tired(g, t, d, w):                                    # muede Steckdose
    g.halo = (CX, 660, 700, 42); g.cam(lerp(1.0, 1.16, t / d), CX, 680); steine(g, 0, 1080, 130, 1230, 1, 60); j = w(5) if d > w(5) else d * .6; k = seg(t, j - .2, j + .3); g.push(CX, 660 + 8 * math.sin(t * 2.4), 2.5 * math.sin(t * 1.7), 2.0); g.box(0, 0, 240, 320, 34, 12, 12)
    o = 74 * (1 - .82 * k) if (t * .9) % 1 > .08 else 6
    for q in (-1, 1): g.box(q * 42, -40, 26, max(8, o), 8, 255, 0); g.line([(q * 64, -96 + 8 * k), (q * 24, -104 - 6 * k)], 8); g.arc(q * 42, 2, 20, 20, 140, 5, 150, k)
    g.oval(0, 74, 22 + 12 * k, 14 + 34 * k * abs(math.sin((t - j) * 2.6 + .6)), 255, 0); g.pop()
    for i in range(3):
        z = c01((t - j) * .9 - i * .22)
        if 0 < z < 1: g.text("Z", CX + 250 + 70 * i, 420 - 160 * z - 40 * i, 70 + 24 * i, a=math.sin(math.pi * z))
def know(g, t, d, w):
    g.halo = (CX, 640, 700, 32); g.cam(lerp(1.05, 1.15, t / d), CX, CY + 20); g.ground()
    for i, (x, h) in enumerate(((250, 'pony'), (CX, None), (830, 'cap'))):
        s = math.sin(t * 7 + i) * 8; f = fig(g, x, GY, 1.15, hair=h, hl=(-104, 30 - s), hr=(104, 30 - s), bl=-1, br=1, brow=2, mouth=0, tilt=9 * (-1) ** i, look=(.3 * (-1) ** i, 0)); g.text("?", x, f['head'][1] - 92 - 10 * math.sin(t * 5 + i), 110, a=seg(t, .1 + i * .12, .25 + i * .12))
def hide(g, t, d, w):                                     # Jacke zu, Akku verschwindet
    j = w(5) if d > w(5) else d * .6; g.halo = (CX, 660, 640, 40); k = seg(t, .15, j); o = seg(t, j + .1, j + .45); g.cam(lerp(1.25, 1.5, ss(t / d)), CX, lerp(760, 770, t / d)); g.ground()
    f = fig(g, CX, GY, 1.4, look=(.9 * math.sin(t * 5), .1), brow=-2, mouth=.6 * (1 - o), hl=(-lerp(120, 40, k), lerp(90, 176, k)), hr=(lerp(120, 40, k), lerp(90, 176, k)), bl=1, br=-1); x, y = (f['sh'][0] + f['hip'][0]) / 2, (f['sh'][1] + f['hip'][1]) / 2; batt(g, x, y + 4, 1.4, 3, t)
    for s in (-1, 1): e = lerp(150, 0, k); g.fill([(x + s * 70, y - 128), (x + s * (e * .75), y - 112), (x + s * e, y + 150), (x + s * 118, y + 150)], 78, w=8, lv=190, corner=12)
    for h in ('hl', 'hr'): g.circ(*f[h], 16, 255, 0)
    if o > 0: 
        g.glow(x, y, 200, 255, .5 * o * (.5 + .5 * (math.sin(t * 9) > -.2))); g.push(0, 0); oa = g.al; g.al = o * .55; batt(g, x, y + 4, 1.4, 3, t); g.al = oa; g.pop()

# ---------- Angst ----------
def scared(g, t, d, w):
    g.halo = (CX, 700, 560, 24); g.cam(lerp(1.5, 1.7, t / d), CX + 30, 760); z = 4 * math.sin(t * 38); f = ich(g, CX - 40 + z * .5, GY, 1.4, 2, look=(.8, .5), brow=-3.5, mouth=(11, 6), hl=(-30, 130), hr=(76, 96), br=-1)
    p = (f['b'][0] + 42, f['b'][1]); kabel(g, p, (1200, 880), t * 1.5, 60, 1, 13); stecker(g, *p, 0, 1.15); g.circ(*f['hr'], 24, 255, 0)
    for i in range(2): q = (t * 1.2 + i * .5) % 1; g.circ(f['head'][0] - 96, f['head'][1] - 40 + 100 * q, 9, 255, 0, a=1 - q)
def staying(g, t, d, w):
    g.halo = (CX, 700, 640, 30); a = w(4) if d > w(4) else d * .3; e = d - .15; g.cam(lerp(1.12, .96, ss(t / d)), CX, CY + 40); g.ground(); m = ich(g, CX, GY, 1.15, 2, look=(math.sin(t * 5), 0), brow=-3, mouth=-1, hl=(-60, 150), hr=(60, 150))
    for i, (x, h, s) in enumerate(((330, 'pony', 1.0), (750, 'cap', 1.0), (160, None, .9), (920, 'bun', .9))):
        q0 = lerp(a, e, i / 4); q = seg(t, q0, q0 + .28, in2); sg = 1 if x < CX else -1
        if q < 1: f = fig(g, x - sg * 240 * q, GY, s, a=1 - q, hair=h, flip=(sg < 0) != (q > 0), look=(.8, 0), mouth=0, walk=t * 3 if q > 0 else None)
        p = (m['b'][0] - sg * 42, m['b'][1] - 20 + 14 * i)
        if q <= 0: kabel(g, p, (x + sg * 10, f['hip'][1] - 60), t * 1.5 + i * .3, 130, 1, 9)
        else: g.line([(CX - sg * 90, GY - 6), (CX - sg * 200, GY - 30 * (1 - q), x, GY - 6)], 9, 150); stecker(g, CX - sg * 90, GY - 16, 180 if sg < 0 else 0, .7)

# ---------- eine Nachricht ----------
def zimmer(g, t, dy=0):
    g.push(0, dy)
    g.box(820, 470, 300, 360, 8, 4, 9, 170); g.line([(820, 290), (820, 650)], 6, 130); g.line([(670, 470), (970, 470)], 6, 130); g.circ(880, 390, 32, 235, 0); g.circ(894, 380, 28, 4, 0); 
    for x, y in ((720, 350), (750, 560), (920, 580)): star(g, x, y, 9 + 4 * math.sin(t * 4 + x))
    g.pop()
    g.box(CX, GY - 70, 900, 84, 24, 8, 10); g.line([(110, GY - 30), (110, GY)], 11); g.line([(970, GY - 30), (970, GY)], 11)
SITZ = dict(sit=True, fl=(60, 160), fr=(88, 160), kl=-1, kr=-1, crouch=30)
def findout(g, t, d, w):
    g.halo = (CX, 640, 700, 36); g.cam(lerp(1.3, 1.55, t / d), CX, 700); g.ground(); k = seg(t, .05, .3, out3); f = ich(g, CX, GY, 1.4, 2, look=(0, 0), brow=2 * k, mouth=0, tilt=-6 * k); x, y = f['b']; funken(g, x, y, t - .2, 230)
def tonight(g, t, d, w):
    g.halo = (400, 740, 600, 28); j = w(1) if d > w(1) else d * .4; g.cam(lerp(1.0, 1.2, ss(t / d)), lerp(CX, 460, t / d), CY + 40); g.ground(); zimmer(g, t); f = ich(g, 380, GY + 82, 1.2, 1, **SITZ, hl=(84, 84), hr=(98, 74), look=(.5, .8), brow=-2, mouth=-.2, tilt=10); k = seg(t, j - .15, j + .1)
    g.glow(f['hr'][0], f['hr'][1] - 20, 260 * k + 1, 255, .4 * k); handy(g, f['hr'][0] + 6, f['hr'][1] - 26, 1.25, 12, k > .5)
def message(g, t, d, w):
    g.halo = (CX, 640, 760, 40); g.cam(lerp(1.0, 1.08, t / d), CX, CY, -2); g.box(CX, 700, 660, 1080, 80, 5, 16); g.box(CX, 210, 180, 30, 15, 60, 0); batt(g, 800, 250, .5, 1, t, 90); g.text("1%", 735, 264, 38, al="r" if 0 else "c")
    g.line([(230, 320), (850, 320)], 4, 90); g.circ(290, 270, 26, 60, 0); g.line([(336, 270), (500, 270)], 14, 120); W2 = ["Hey.", "I'm", "not", "okay.", "You", "got", "a", "minute?"]; n = sum(t >= w(i) for i in range(8)); s = seg(t, d - .28, d - .1, out3)
    y = lerp(800, 560, s); g.box(CX + 30, y, 500, 230, 50, 245, 0); z1 = " ".join(W2[:min(n, 4)]); z2 = " ".join(W2[4:n]); X = CX - 180
    g.text(z1, X, y - 16, 46, 0, f="xb", al="l"); g.text(z2, X, y + 60, 46, 0, f="xb", al="l"); 
    if s <= 0 and math.sin(t * 14) > 0: q = z2 if n > 4 else z1; g.box(X + g.tw(q, 46, "xb") + 14, y + (40 if n > 4 else -34), 6, 56, 2, 0, 0)
    g.circ(790, 1080, 48, 255, 0); g.line([(790, 1104), (790, 1058)], 11, 0); g.line([(770, 1078), (790, 1056), (810, 1078)], 11, 0); funken(g, 790, 1080, t - d + .28, 120); g.box(480, 1080, 480, 84, 42, None, 6, 120)

# ---------- loslassen ----------
def unplug(g, t, d, w):
    j = w(4) if d > w(4) else d * .6; g.halo = (CX, 700, 700, 36); g.cam(1.12 + (.06 * math.exp(-8 * (t - j)) if t > j else 0), CX, CY + 30); g.ground(); m = ich(g, 330, GY, 1.3, 1, look=(.9, 0), brow=-2, mouth=(9, 6) if t > j else -.4); k = seg(t, j, j + .35, out3); T = max(0, t - j)
    p = (m['b'][0] + 42, m['b'][1]); q = (p[0] + 330 * k + 9 * math.sin(t * 30) * (t < j), p[1] - 90 * k); kabel(g, (q[0] + 40, q[1]), (1200, 960), t * 1.5, 150, 0 if T else 1, 11); stecker(g, *q, 18 * k, 1.1)
    greif(g, 640 + 200 * k, GY, 1.2, (q[0] + 46, q[1] + 8 * k), flip=True, hair='cap', look=(.8, .1), mouth=-.5, brow=2, hl=(-60, 130), lean=-10 * c01(t / j) * (1 - k), br=-1); g.circ(q[0] + 46, q[1] + 8 * k, 16, 255, 0); funken(g, *p, T, 260, 12)
def letgo(g, t, d, w):
    g.halo = (CX, 640, 760, 50); g.cam(lerp(1.2, 1.0, ss(t / d)), CX, CY + 30); g.ground(); k = seg(t, 0, d, out3); f = ich(g, CX, GY, 1.25, 1, look=(0, -.6), blink=.1, mouth=.6, brow=1, hl=(-lerp(52, 130, k), lerp(170, 30, k)), hr=(lerp(52, 130, k), lerp(170, 30, k)), bl=-1, br=1, tilt=-4)
    for i in range(6): s = 1 if i % 2 else -1; q = seg(t, i * .05, .3 + i * .05, in2); x = CX + s * lerp(60, 190 + 55 * i, q); y = lerp(f['b'][1], GY - 14, q); g.line([(x + s * 30, y), (x + s * 200, y + 60 * (1 - q), x + s * 420, GY - 8)], 9, 130); stecker(g, x, y, (0 if s > 0 else 180) + 60 * (1 - q), .8)

# ---------- eine kommt ----------
def door(g, t, d, w):
    j = w(6) if d > w(6) else d * .6; k = seg(t, j - .45, j + .05, out3); g.halo = (760, 700, 700, 16 + 40 * k); g.dust = .6 + .4 * k; g.cam(lerp(1.0, 1.15, ss(t / d)), lerp(CX, 590, ss(t / d)), CY + 40); g.ground()
    g.glow(790, 760, 620 * k + 1, 255, .4 * k); g.fill([(660, 400), (920, 400), (920, GY), (660, GY)], 235 * k + 5); g.box(790, 790, 280, 790, 8, None, 13)
    if k > 0: g.fill([(660, GY), (920, GY), (820, GY + 320), (180, GY + 320)], 255, .13 * k); f = fig(g, 790, GY, 1.05, hair='pony', v=0, eyes=False, hl=(-50, 160), hr=(60, 150), shadow=False); g.circ(f['head'][0], f['head'][1], 60, 0, 0)
    x1 = lerp(920, 700, 0) - 0; q = math.cos(k * 1.7); X = 920 - 0; XX = X - 260 * q; g.fill([(X, 400), (XX, 400 - 60 * math.sin(k * 1.7)), (XX, GY + 60 * math.sin(k * 1.7)), (X, GY)], 10, w=11); g.circ(lerp(X, XX, .85), 800, 13, 255, 0)
    for i in range(3): z = c01((t - .12 - i * .2) / .3); g.arc(700, 640, 40 + 90 * z, 150, 120, 8, 255, (1 - z) * (0 < z) * (k <= 0))
    f = ich(g, 270, GY, 1.1, 1, look=(.9, -.1), brow=lerp(-1, 2, k), mouth=(10, 9 * k + 1), a=.75 + .25 * k, tilt=6)
def charger(g, t, d, w):
    j = w(2) if d > w(2) else .3; k = seg(t, 0, max(.15, j), back); g.halo = (CX, 520, 760, 70); g.cam(lerp(1.0, 1.12, t / d), CX, CY); 
    for i in range(16): a = i * math.pi / 8 + t * .25; g.line([(CX + 300 * math.cos(a), 560 + 300 * math.sin(a)), (CX + 1200 * math.cos(a), 560 + 1200 * math.sin(a))], 16, 255, .10)
    y = lerp(1100, 560, k); g.line([(CX + 30, 1230), (CX + 34, 1100), (CX, y + 230)], 46, corner=60); g.line([(CX, y + 170), (CX + 220, y + 420, CX + 170, 1240)], 20, 190); g.circ(CX, y + 210, 74, 255, 0); g.glow(CX, y, 380, 255, .4); stecker(g, CX, y + 70, 90, 4.0)
    g.push(CX, y + 210); [g.line([(-60 + i * 36, -34), (-60 + i * 36, 30)], 5, 0) for i in range(1, 4)]; g.pop(); funken(g, CX, y - 90, t - j, 330, 12)
def plugin(g, t, d, w):
    j = min(.55, d * .4); k = seg(t, .05, j, in2); T = max(0, t - j); pc = 1 + 38 * out3(T / max(.4, d - j)); g.halo = (CX, 700, 760, 34 + 40 * (T > 0)); g.cam(lerp(1.1, 1.3, ss(t / d)) + (.07 * math.exp(-8 * T) if T else 0), CX - 60, CY + 20); g.ground()
    m = ich(g, 340, GY, 1.3, pc, lade=T > 0, look=(.7, .2 if not T else -.2), brow=2, mouth=1.2 if T > .15 else (9, 7), hl=(-60, 150), hr=(50, 160)); p = (m['b'][0] + 44, m['b'][1])
    x = lerp(p[0] + 150, p[0], k)
    if T: g.glow(*m['b'], 380, 255, .45 * (.7 + .3 * math.sin(t * 7)))
    kabel(g, (x + 40, p[1]), (1240, 1040), t * 2.2, 160, -1 if T else 0, 13, 220, n=4); stecker(g, x, p[1], 0, 1.3); greif(g, lerp(760, 690, k), GY, 1.25, (x + 52, p[1] + 4), flip=True, hair='pony', look=(.8, .3), mouth=1.1, brow=1, lean=8, hl=(-40, 150), br=-1); g.circ(x + 52, p[1] + 4, 18, 255, 0)
    if T: batt(g, m['b'][0], m['b'][1] + 4, 1.2, pc, t, lade=True)
    funken(g, *p, T, 330, 13)
def need(g, t, d, w):                                     # beide nebeneinander, gleiche Mitte wie im ersten Bild
    g.halo = (CX, 700, 760, 60); q = ss(t / d); g.cam(lerp(1.22, 1.0, q), CX, lerp(800, CY + 30, q)); g.ground(); zimmer(g, t, -190); pc = lerp(41, 78, t / d); j = w(4) if d > w(4) else d * .7; k = seg(t, .1, .5)
    m = ich(g, 400, GY + 82, 1.2, pc, lade=True, **SITZ, hl=(56, 146), hr=(72, 142), look=(.7, 0), mouth=1.1, brow=1, tilt=lerp(2, 13, k)); f = fig(g, 640, GY + 82, 1.2, **SITZ, hair='pony', hl=(-150, 30), hr=(72, 142), bl=1, look=(-.7, 0), mouth=1.1, brow=1, tilt=lerp(-2, -13, k))
    g.glow(*m['b'], 340, 255, .35 + .1 * math.sin(t * 5)); batt(g, m['b'][0], m['b'][1] + 4, 1.1, pc, t, lade=True); p = (m['b'][0] + 42, m['b'][1] + 10); kabel(g, p, (f['b'][0] if 'b' in f else f['hip'][0], f['hip'][1] - 70), t * 1.8, 110, -1, 12, 220, n=3); stecker(g, *p, 0, .95)
    for i in range(4): z = (t * .7 + i / 4) % 1; herz(g, CX - 20 + 60 * math.sin(i * 2.1 + z * 3), 560 - 260 * z, 24 * math.sin(math.pi * z) * seg(t, j - .2, j))

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w')}
WEICH = {"car": .25, "nobody": .2, "scared": .2, "tonight": .25, "door": .3, "need": .25}
WISCH = {"friend", "move", "walkin", "notbad", "know"}
RUHIG = {"car", "nobody", "scared", "staying", "tonight", "door", "need"}
