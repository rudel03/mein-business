"""me014 - Second Job. Szenen: f(g, t, d, w) mit w(i) = Startzeit des i-ten Wortes ab Schnitt (relativ)."""
import math, numpy as np, skia
from leucht import *
from four_percent import handy, funken, greif, SITZ

SKRIPT = [
 (1, "You have a | *second* job.", [("job", 0)]),
 (1, "Every *night.* | Two *hours.* | And it pays you | *nothing.*", [("night", 0), ("nothing", 4)]),
 (1, "You clock in | on the *couch.* | One *video.* | Then one *more.* | Then it's | *one* a.m.", [("couch", 0), ("scroll", 6), ("oneam", 11)]),
 (1, "And somebody | *is* getting *paid* | for that shift. | Just not *you.*", [("paid", 0), ("notyou", 8)]),
 (1, "His *boat* | is gorgeous, | by the way.", [("boat", 0)]),
 (1, "Now do the *math.* | Two hours a night. | That's *seven* hundred | and *thirty* hours | a year.", [("math", 0)]),
 (1, "That's *eighteen* | full work *weeks.*", [("weeks", 0)]),
 (1, "*Eighteen!* | You gave a | stranger's *app* | *four* months | of your damn *life.*", [("eighteen", 0), ("feed", 1)]),
 (1, "And then you say, | \"I don't have *time.\"*", [("notime", 0)]),
 (1, "You know that guy | from *school?* | The one who's | suddenly doing *well?*", [("school", 0), ("well", 7)]),
 (1, "He's not *smarter* | than you. | He *quit* | that job.", [("smarter", 0), ("quit", 5)]),
 (1, "He learned | one *skill.* | He was *bad* at it.", [("skill", 0), ("bad", 4)]),
 (1, "He sent *fifty* | messages. | *Forty-nine* people | said *no.*", [("fifty", 0), ("no", 4)]),
 (1, "One said *yes.*", [("yes", 0)]),
 (1, "And that first | *hundred* bucks? | It felt *better* | than any paycheck.", [("hundred", 0), ("felt", 5)]),
 (1, "Because he *made* it | himself.", [("made", 0)]),
 (1, "Is it *guaranteed?* | *Hell* no. | But you know | what *is?*", [("dice", 0), ("whatis", 5)]),
 (1, "The *couch.* | The couch | pays *zero.* | Every single *time.*", [("thecouch", 0), ("zero", 2)]),
 (1, "So tonight, | *quit.* | Phone in | the *drawer.* | One *hour.* | *Your* thing.", [("tonight", 0), ("drawer", 3), ("hour", 7)]),
 (1, "You're already | working *nights.*", [("nights", 0)]),
 (1, "Start working | for *you.*", [("foryou", 0)]),
]

# ---------- Bausteine ----------
def muenze(g, x, y, r=26, dreh=0., v=250):
    k = max(.14, abs(math.cos(dreh))); g.oval(x, y, r * k, r, v, 0)
    if k > .5: g.push(x, y, 0, k, 1); g.circ(0, 0, r * .78, None, 3, 40); g.text("$", 0, r * .4, r * 1.15, 0); g.pop()
def haufen(g, x, y, n, r=24, seed=2):
    """Muenzberg, n = Anzahl"""
    b = max(3, int((2 * n) ** .5)); i = 0
    for z in range(b):
        for q in range(b - z):
            if i >= n: return
            X = x + (q - (b - z - 1) / 2) * r * 1.9; g.oval(X, y - 12 - z * r * .85, r, r * .5, 245, 4, 0); i += 1
def rad(g, x, y, r, a):
    """Hamsterrad"""
    g.circ(x, y, r, None, 14); g.circ(x, y, r - 26, None, 5, 130)
    for i in range(18): q = a + i * math.pi / 9; g.line([(x + (r - 26) * math.cos(q), y + (r - 26) * math.sin(q)), (x + r * math.cos(q), y + r * math.sin(q))], 7, 210)
    g.line([(x - r * .55, y + r + 62), (x, y), (x + r * .55, y + r + 62)], 8, 90)
def laeufer(g, x, y, s, ph, **k):
    a = math.sin(ph * math.pi); return fig(g, x, y - 10 * abs(math.cos(ph * math.pi)), s, walk=ph, lean=k.pop('lean', 12), hl=(-70 * a + 20, 70 - 40 * abs(a)), hr=(70 * a + 20, 70 - 40 * abs(a)), bl=-1, br=-1, noise=0, shadow=False, **k)
def reich(g, x, y, s, t, **k):
    f = fig(g, x, y, s, eyes=False, **k); hx, hy = f['head']; m = -1 if k.get('flip') else 1; g.push(hx, hy, 0, s * m, s)
    g.box(0, -62, 130, 14, 5, 255, 0); g.box(0, -112, 84, 96, 6, 255, 0); g.line([(-42, -80), (42, -80)], 9, 0)
    g.fill([(-40, -16), (-4, -16), (-8, 10), (-34, 10)], 255); g.fill([(8, -16), (46, -16), (40, 10), (12, 10)], 255); g.line([(-54, -14), (54, -14)], 6); g.line([(-14, 26), (8, 38, 26, 22)], 6); g.pop(); return f
def sofa(g, x, y=GY, s=1.):
    g.push(x, y, 0, s); g.box(0, -190, 640, 210, 44, 12, 11); g.box(0, -80, 620, 100, 26, 12, 11); g.line([(0, -126), (0, -36)], 6, 150); g.box(-330, -120, 100, 190, 36, 14, 11); g.box(330, -120, 100, 190, 36, 14, 11); g.line([(-300, -24), (-300, 0)], 12); g.line([(300, -24), (300, 0)], 12); g.pop()
def laptop(g, x, y, s=1., an=1.):
    g.push(x, y, 0, s); g.glow(0, -90, 230, 255, .35 * an); g.fill([(-100, -4), (-118, -150), (76, -150), (94, -4)], 14, w=9); g.line([(-120, 0), (150, 0)], 12); g.pop()
def schein(g, x, y, r=0, s=1., txt="100"):
    g.push(x, y, r, s); g.box(0, 0, 330, 156, 12, 245, 0); g.box(0, 0, 296, 124, 8, None, 5, 40); g.circ(0, 0, 44, None, 5, 40); g.text("$", 0, 25, 70, 0); g.text(txt, -112, -26, 34, 0); g.text(txt, 96, 50, 34, 0); g.pop()

# ---------- 1 Hook: Hamsterrad druckt Geld fuer einen anderen ----------
def maschine(g, t, mir=False, n0=16):
    a = -t * 5.5; X, Y, R = 330, 800, 290
    rad(g, X, Y, R, a)
    f = laeufer(g, X, Y + R - 28, 1.0, t * 4.4 + .3, look=(.8, .2 if not mir else -.2), brow=1 if mir else -2.5, mouth=1.3 if mir else (12, 8 + 4 * math.sin(t * 12)))
    if not mir:
        for i in range(3): q = (t * 1.8 + i / 3) % 1; g.circ(f['head'][0] - 60 - 90 * q, f['head'][1] - 10 + 60 * q * q, 9 * (1 - .5 * q), 255, 0, a=1 - q)
    # Rohr: Rad -> Muenzen
    g.box(X + 40, 440, 150, 90, 16, 8, 10); g.text("$", X + 40, 462, 62)
    return f
def strom(g, t, a, b, hoch, n=7, sp=.9, r=26):
    for i in range(n): q = (t * sp + i / n) % 1; muenze(g, lerp(a[0], b[0], q), lerp(a[1], b[1], q) - hoch * 4 * q * (1 - q), r, t * 7 + i)
def job(g, t, d, w):
    g.halo = (CX, 700, 780, 46); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 30, lerp(-1.2, 1, t / d)); g.ground(); maschine(g, t)
    haufen(g, 850, GY, 36, 25); reich(g, 850, GY - 100, .95, t, sit=True, crouch=30, fl=(110, 120), fr=(130, 90), hl=(-70, 110), hr=(-104, -10 + 6 * math.sin(t * 5)), bl=-1, br=1, lean=-12)
    strom(g, t, (450, 420), (670, GY - 40), 150)

def night(g, t, d, w):
    g.halo = (CX, 600, 640, 34); j = w(2) if d > w(2) else d * .5; g.cam(lerp(1.0, 1.1, t / d), CX, CY); k = seg(t, .05, d * .9, ss)
    a = lerp(-2.6, -.5, k); g.circ(CX + 420 * math.cos(a), 700 + 420 * math.sin(a), 62, 240, 0); g.circ(CX + 420 * math.cos(a) + 26, 700 + 420 * math.sin(a) - 14, 54, 4, 0)
    clock(g, CX, 740, 300, 11 + 2 * k); 
    for i in range(14): star(g, 90 + (i * 271) % 900, 200 + (i * 173) % 260, 11 + 6 * math.sin(t * 5 + i))
    if t > j: q = c01((t - j) / .4); g.c.save(); p = skia.Paint(AntiAlias=True, Color=col(255, .28 * q)); g.c.drawArc(skia.Rect.MakeLTRB(CX - 240, 500, CX + 240, 980), -120, 60 * q, True, p); g.c.restore()
def nothing(g, t, d, w):
    j = w(4) if d > w(4) else d * .6; g.halo = (CX, 640, 700, 36); g.cam(lerp(1.08, 1.0, t / d), CX, CY + 40); g.ground(); f = fig(g, 300, GY, 1.3, look=(.8, .3), brow=-2, mouth=(10, 8) if t > j else 0, hl=(60, 60), hr=(120, 40), bl=-1, br=-1)
    k = seg(t, .1, j, out3); X, Y = 660, 820; g.push(X, Y - 60 - 170 * k, 3 * wob(t, .8)); g.box(0, 0, 440, 250, 10, 245, 0); g.text("PAYCHECK", 0, -62, 46, 40, f="xb"); g.text("$0.00", 0, 62, 118, 0, seg(t, j - .1, j)); g.pop()
    g.fill([(X - 260, Y - 60), (X, Y + 70), (X + 260, Y - 60), (X + 260, Y + 220), (X - 260, Y + 220)], 12, w=11, corner=8)
    if t > j - .1: q = t - j + .1; mx, my = X + 60 + 190 * math.sin(q * 3), Y - 330 - 160 * q; z = 26 * abs(math.sin(t * 24)) + 6; g.oval(mx - z * .7, my, z, 20, 220, 0); g.oval(mx + z * .7, my, z, 20, 220, 0); g.line([(mx, my - 16), (mx, my + 20)], 8, 120)

# ---------- Couch ----------
LIEG = dict(sit=True, crouch=30, kl=-1, kr=-1)
def liegt(g, x, y, t, **k):
    """halb liegend auf der Couch, Handy vorm Gesicht"""
    f = fig(g, x, y, 1.1, sit=True, crouch=30, lean=-38, tilt=20, fl=(170, 8), fr=(196, -16), kl=-1, kr=-1, hl=(96, 40), hr=(110, 24), bl=-1, br=-1, look=(.9, .4), **k); g.glow(f['hr'][0] + 10, f['hr'][1] - 20, 210, 255, .35 + .1 * math.sin(t * 9)); handy(g, f['hr'][0] + 8, f['hr'][1] - 26, 1.15, 18); return f
def couch(g, t, d, w):
    j = w(5) if d > w(5) else d * .7; g.halo = (CX, 760, 700, 36); g.cam(lerp(1.0, 1.14, ss(t / d)), CX, CY + 60); g.ground(); sofa(g, 500, GY, 1.15)
    g.push(880, 440); g.box(0, 0, 230, 260, 20, 8, 10); g.text("11:00", 0, -40, 66); g.box(0, 84, 150, 18, 6, 0, 6); q = seg(t, .1, .35, in2); g.box(0, lerp(260, 130, q), 110, 150, 6, 240, 0); g.text("IN", 0, lerp(280, 150, q), 50, 0); g.pop()
    y = lerp(560, GY - 100, seg(t, 0, .35, in2)); b = 14 * swing(t - .35, 1, 3, 5) if t > .35 else 0; liegt(g, 430, y + 250 + b, t, mouth=0, blink=.6)
def scroll(g, t, d, w):
    j = w(2) if d > w(2) else d * .5; g.halo = (CX, 660, 760, 50); g.cam(lerp(1.02, 1.12, t / d), CX, CY, 3); g.box(CX, 690, 560, 990, 76, 4, 17); g.c.save(); g.c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(CX - 262, 214, 524, 952), 60, 60), True)
    n = t / .26; b = int(n); f = ss(c01((n - b) * 1.6)); 
    for i in range(b - 1, b + 3):
        Y = 690 + (i - b - f) * 952; v = (40, 235, 90, 170)[i % 4]; g.box(CX, Y, 504, 926, 50, v, 0); c = 0 if v > 120 else 255; k = i % 5; g.push(CX, Y - 60, 0, 1.6)
        if k == 0: g.fill([(-50, -70), (80, 0), (-50, 70)], c, corner=10)
        elif k == 1: g.circ(0, 0, 70, None, 12, c); g.line([(-26, 18), (0, 38, 26, 18)], 9, c); g.circ(-24, -14, 9, c, 0); g.circ(24, -14, 9, c, 0)
        elif k == 2: g.circ(0, 0, 66, c, 0); g.fill([(-62, -20), (-56, -92), (-14, -60)], c); g.fill([(62, -20), (56, -92), (14, -60)], c); [(g.circ(q * 24, -6, 9, v, 0), g.line([(q * 30, 22), (q * 96, 12)], 5, c), g.line([(q * 30, 30), (q * 96, 36)], 5, c)) for q in (-1, 1)]; g.line([(-14, 24), (0, 34, 14, 24)], 6, v)
        elif k == 3: g.fill([(0, -80), (22, -24), (80, -24), (34, 14), (52, 72), (0, 38), (-52, 72), (-34, 14), (-80, -24), (-22, -24)], c, corner=5)
        else: g.text("LOL", 0, 30, 100, c)
        g.pop(); g.line([(CX - 200, Y + 340), (CX + 60, Y + 340)], 18, c, .6); g.line([(CX - 200, Y + 390), (CX - 20, Y + 390)], 14, c, .4)
    g.c.restore(); ty = 900 - 200 * f * (f < 1); g.line([(1130, 1330), (CX + 190, ty + 60)], 92, 255); g.line([(1130, 1330), (CX + 190, ty + 60)], 72, 0); g.circ(CX + 184, ty + 50, 46, 0, 11)
def oneam(g, t, d, w):
    g.halo = (CX, 700, 640, 40); g.cam(lerp(1.35, 1.6, ss(t / d)), CX, 740); j = w(2) if d > w(2) else d * .5; g.text("1:00", CX - 34, 480, 150, a=1 if t > j else .15); g.text("AM", CX + 170, 480, 50, 200)
    g.push(CX, 700); g.circ(0, 0, 120, 0, 17); b = .55 if (t * 1.4) % 1 > .18 else .08
    for q in (-1, 1):
        g.oval(q * 42, -6, 17, 30 * b, 255, 0); g.arc(q * 42, 14, 27, 20, 140, 6, 170); g.arc(q * 42, 24, 30, 30, 120, 5, 110); g.line([(q * 62, -42), (q * 22, -46)], 8)
    g.line([(-26, 62), (26, 62)], 9); g.pop(); g.glow(CX, 930, 330, 255, .5 + .1 * math.sin(t * 13)); g.box(CX, 950, 130, 90, 14, 240, 0); 
    for q in (-1, 1): g.line([(CX + q * 260, 1240), (CX + q * 170, 1000), (CX + q * 74, 956)], 22, corner=30); g.circ(CX + q * 74, 956, 24, 255, 0)

def paid(g, t, d, w):                                     # Handy = Muenzschacht nach oben
    g.halo = (CX, 640, 760, 44); q = ss(t / d); g.cam(1.0, CX, lerp(CY + 60, CY - 60, q)); g.ground(); sofa(g, 330, GY, .8); f = liegt(g, 280, GY + 130, t, mouth=0)
    a = (f['hr'][0] + 20, f['hr'][1] - 50); g.line([a, (560, 640, 800, 700), (980, 740, 930, 420)], 60, 60); g.line([a, (560, 640, 800, 700), (980, 740, 930, 420)], 46, 6)
    P = skia.PathMeasure(g.path([a, (560, 640, 800, 700), (980, 740, 930, 420)]), False); L = P.getLength()
    for i in range(9): z = (t * .75 + i / 9) % 1; p, _ = P.getPosTan(z * L); muenze(g, p.x(), p.y(), 24, t * 6 + i)
    g.fill([(780, 420), (1060, 420), (1030, 300), (810, 300)], 12, w=11, corner=8); haufen(g, 920, 306, 10, 22); reich(g, 640, 700 - 0, .0001, t)
def notyou(g, t, d, w):
    j = w(2) if d > w(2) else d * .5; g.halo = (CX, 700, 640, 34); g.cam(lerp(1.0, 1.12, t / d), CX, CY + 40); g.ground(); k = seg(t, j - .2, j + .05, out3)
    f = fig(g, CX, GY, 1.4, look=(.3 * math.sin(t * 5), .7), brow=-2, mouth=-.7, hl=(-lerp(50, 96, k), lerp(160, 176, k)), hr=(lerp(50, 96, k), lerp(160, 176, k)), bl=1, br=-1)
    for s, h in ((-1, 'hl'), (1, 'hr')): x, y = f['hip'][0] + s * 34, f['hip'][1] + 4; g.fill([(x - 26, y), (x + 26, y), (x + s * 60 * k + 22, y + 90 * k + 8), (x + s * 60 * k - 26, y + 96 * k + 8)], 235, corner=6)
    for i in range(4): q = c01((t - j) / .7); g.circ(CX + (-1) ** i * (120 + 30 * i), f['hip'][1] + 90 + 260 * q * q, 6, 200, 0, a=(1 - q) * (t > j))
def boat(g, t, d, w):
    g.halo = (CX, 480, 760, 52); g.cam(lerp(1.0, 1.1, t / d), CX, CY, 1.6 * math.sin(t * 2.4)); y = 900 + 14 * math.sin(t * 2.6); g.circ(860, 330, 80, 245, 0)
    for i in range(10): q = i * .628 + t * .4; g.line([(860 + 104 * math.cos(q), 330 + 104 * math.sin(q)), (860 + 140 * math.cos(q), 330 + 140 * math.sin(q))], 8, 220)
    g.push(CX - 20, y, 2 * math.sin(t * 2.2)); g.fill([(-430, -60), (470, -90), (360, 90), (-370, 90)], 14, w=12, corner=12); g.fill([(-300, -66), (-240, -190), (180, -190), (260, -78)], 10, w=10, corner=10)
    for i in range(4): g.box(-190 + i * 104, -128, 74, 46, 12, 235, 0)
    g.fill([(-160, -192), (-120, -270), (40, -270), (90, -192)], 10, w=10, corner=8); g.line([(130, -192), (130, -400)], 9); g.fill([(134, -396), (240, -372), (134, -340)], 245); g.text("LOL", 60, 38, 74); g.pop()
    reich(g, 380, y - 40, .72, t, sit=True, crouch=30, fl=(110, 40), fr=(126, 24), hl=(-50, 100), hr=(90, -50 + 10 * math.sin(t * 6)), br=1, lean=-16, shadow=False)
    for r in range(4): g.line([(-60, 1000 + r * 56)] + [(-60 + i * 100 + 50, 1000 + r * 56 + 34 * (-1) ** i * math.sin(t * 2 + r), -60 + (i + 1) * 100, 1000 + r * 56) for i in range(12)], 9 - r, 230 - 45 * r)

# ---------- Rechnung ----------
def math_(g, t, d, w):
    g.halo = (CX, 640, 760, 34); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY - 20); g.box(CX, 660, 900, 820, 20, 6, 14); g.box(CX, 660, 860, 780, 10, None, 4, 90); a, b, c = w(4), w(7), w(9)
    if d < c: a, b, c = d * .2, d * .35, d * .5
    def z(txt, x, y, s, j, v=255): 
        k = seg(t, j - .05, j + .15, c01); (g.push(x, y, 0, back(k)), g.text(txt, 0, 0, s, v), g.pop()) if k > 0 else None
    z("2 h", 330, 470, 130, a); z("×", 520, 466, 110, b, 200); z("365", 740, 470, 130, b)
    g.line([(190, 540), (890, 540)], 11, k=seg(t, b + .1, c, out3)); n = int(730 * out3(c01((t - c) / max(.3, (w(13) if d > w(13) else d) - c)))); 
    if t > c: g.glow(CX, 720, 420, 255, .25); g.text(str(n), CX, 800, 270); z("hours", CX, 930, 90, w(14) if d > w(14) else d * .8, 220)
def weeks(g, t, d, w):
    g.halo = (CX, 660, 760, 38); g.cam(lerp(1.12, 1.0, ss(t / d)), CX, CY); n = 18 * c01(t / (d * .7))
    for i in range(18):
        k = c01((n - i) * 1.2)
        if k > 0: x, y = 190 + (i % 6) * 140, 380 + (i // 6) * 250; g.push(x, y, (1 - k) * 30 + (-1) ** i * 2, back(k)); g.box(0, 0, 122, 210, 12, 10, 8); g.box(0, -80, 122, 50, 12, 250, 0); g.text(str(i + 1), 0, -66, 38, 0); [g.line([(-36, -30 + q * 26), (36, -30 + q * 26)], 8, 150) for q in range(5)]; g.pop()
def eighteen(g, t, d, w):
    g.halo = (CX, 700, 700, 50); g.cam(lerp(1.5, 1.0, seg(t, 0, .2, out3)) + .06 * t, CX, 700, 3 * swing(t, 1, 4, 5)); g.text("18", CX, 880, 520); funken(g, CX, 700, t - .05, 420, 14)
def feed(g, t, d, w):                                     # Handy-Monster frisst Monate
    g.halo = (680, 680, 760, 40); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 20); g.ground(); m = abs(math.sin(t * 7)); X = 750; g.push(X, 750 + 6 * math.sin(t * 9)); g.box(0, 0, 440, 800, 60, 6, 15)
    for q in (-1, 1): g.fill([(q * 150, -250), (q * 50, -210), (q * 60, -150), (q * 140, -160)], 255, corner=10); g.circ(q * 96 - 14, -186, 13, 0, 0)
    h = 60 + 130 * m; g.box(-20, 60, 340, h, 40, 0, 12); 
    for i in range(6): x = -150 + i * 52; g.fill([(x, 60 - h / 2), (x + 26, 60 - h / 2 + 42), (x + 52, 60 - h / 2)], 255); g.fill([(x, 60 + h / 2), (x + 26, 60 + h / 2 - 42), (x + 52, 60 + h / 2)], 255)
    g.pop(); f = fig(g, 210, GY, 1.2, look=(.8, -.1), mouth=0, blink=.4, hl=(80, 20 + 40 * m), hr=(120, 20 - 40 * m), bl=-1, br=-1)
    for i, n in enumerate(("JAN", "FEB", "MAR", "APR")):
        q = c01((t - .1 - i * d * .2) / .5)
        if 0 < q < 1: g.push(lerp(350, 700, q), lerp(720, 810, q) - 260 * q * (1 - q) * 2, 200 * q, 1 - .45 * q); g.box(0, 0, 170, 180, 12, 250, 0); g.text(n, 0, 24, 66, 0); g.pop()
def notime(g, t, d, w):
    j = w(4) if d > w(4) else d * .4; g.halo = (CX, 760, 760, 40); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 50); g.ground()
    for i in range(11): x, y, r = 90 + i * 90, GY - 60 - 60 * (i % 3), 74 + 10 * (i % 2); clock(g, x, y, r, 3 + i + t * (1 + i % 3))
    k = seg(t, j - .1, j + .15, out3); f = fig(g, CX, GY - 70, 1.25, look=(.2, -.2), brow=2, mouth=(11, 5 + 7 * abs(math.sin(t * 13))), hl=(-lerp(52, 112, k), lerp(160, 20, k)), hr=(lerp(52, 112, k), lerp(160, 20, k)), bl=-1, br=1, tilt=8 * k, shadow=False)
    for i in range(7): x = 60 + i * 160; clock(g, x, GY - 10, 86, 7 + i * 2 + t * 2)
    if t > j: q = (t - j); clock(g, lerp(160, 200, q), min(620 + 900 * q * q, GY - 190), 60, 5 + t * 3)

# ---------- der Typ aus der Schule ----------
def typ(g, x, y=GY, s=1.2, **k): return fig(g, x, y, s, hair='cap', **k)
def school(g, t, d, w):
    g.halo = (CX, 640, 700, 38); g.cam(lerp(1.0, 1.25, ss(t / d)), lerp(CX, 700, ss(t / d)), CY - 40, -2); g.box(CX, 660, 960, 860, 24, 8, 13); g.line([(CX, 240), (CX, 1080)], 9, 160); g.text("CLASS OF '15", 300, 330, 50, 220)
    for i in range(6):
        x, y = 185 + (i % 2) * 230 + (i // 4) * 0, 470 + (i // 2) * 220; g.box(x, y, 180, 190, 8, 0, 6, 150); g.circ(x, y - 10, 40, 0, 8, 200); g.line([(x - 60, y + 86), (x, y + 36, x + 60, y + 86)], 8, 200); g.circ(x - 13, y - 14, 5, 200, 0); g.circ(x + 13, y - 14, 5, 200, 0)
    k = back(seg(t, .15, .4, c01)); g.push(770, 640, 0, .9 + .1 * k); g.box(0, 0, 370, 430, 12, 0, 11); g.c.save(); g.c.clipRect(skia.Rect.MakeLTRB(-180, -210, 180, 210)); fig(g, 0, 640, 1.5, hair='cap', mouth=-.4, brow=-1, look=(-.6, .3), shadow=False); g.c.restore(); g.pop(); g.text("most likely to", 770, 930, 40, 200, f="bold"); g.text("nap", 770, 985, 56)
def well(g, t, d, w):
    j = w(4) if d > w(4) else d * .5; g.halo = (560, 640, 780, 56); g.cam(lerp(1.0, 1.12, t / d), CX, CY + 40); g.ground(); k = seg(t, 0, j, out3)
    for i in range(5): h = 90 + i * 105; q = seg(t, i * .06, i * .06 + .25, out3); g.box(170 + i * 185, GY - h * q / 2, 150, h * q, 8, 12, 9)
    n = lerp(0, 4, k); i = int(n); fr = n - i; x = 170 + n * 185; y = GY - (90 + (i + (fr if fr > 0 else 0)) * 105) - 90 * math.sin(math.pi * fr); typ(g, x, y, .95, look=(.5, -.5), mouth=1.3, brow=1, hl=(-104, -70), hr=(104, -96), bl=-1, br=1, shadow=False)
    for i in range(7): star(g, x + 170 * math.cos(i * .9 + 3.2), y - 480 + 150 * math.sin(i * .9 + 3.2), 30 * max(0, math.sin(t * 7 + i * 1.7)))
def smarter(g, t, d, w):                                  # Waage: gleiches Hirn
    g.halo = (CX, 600, 760, 38); a = swing(t, 11, .9, 1.6); g.cam(lerp(1.08, 1.0, t / d), CX, CY + 20); g.ground(); g.line([(CX, 420), (CX, GY)], 16); g.line([(CX - 120, GY), (CX + 120, GY)], 20); g.circ(CX, 420, 24, 255, 0)
    q = math.radians(a); 
    for s in (-1, 1):
        x, y = CX + s * 320 * math.cos(q), 420 + s * 320 * math.sin(q); g.line([(CX, 420), (x, y)], 13); g.line([(x - 130, y + 300), (x, y), (x + 130, y + 300)], 6, 170); g.fill([(x - 160, y + 300), (x + 160, y + 300), (x + 100, y + 356, x, y + 360), (x - 100, y + 356, x - 160, y + 300)], 12, w=10)
        g.push(x, y + 216); g.glow(0, 0, 170, 255, .3); g.fill([(-90, 60), (-120, 0, -84, -30), (-70, -90, -16, -76), (20, -110, 56, -70), (110, -60, 98, -6), (120, 40, 80, 62), (0, 90, -90, 60)], 14, w=10); g.line([(-40, 40), (-60, 0, -20, -10), (10, -20, -6, -52)], 7); g.line([(20, 46), (10, 10, 48, 6), (76, 0, 56, -34)], 7); g.pop()
        g.text("HIM" if s < 0 else "YOU", x, y + 450, 60, 235)
def quit_(g, t, d, w):
    j = w(1) if d > w(1) else d * .3; T = max(0, t - j); g.halo = (CX, 700, 760, 44); g.cam(1.0 + (.07 * math.exp(-8 * T) if T else 0), CX + 10, CY + 50); g.ground(); X = 640 + 1100 * T * T + 160 * T
    k = seg(t, .02, j, in2); typ(g, 250, GY, 1.25, look=(.8, 0), brow=-2 if not T else 1, mouth=1.2 if T else -.2, lean=lerp(6, -16, k), hl=(-90, 60), hr=(-20, 60), fl=-20, fr=lerp(40, 190, k) if T < .3 else 60, fru=lerp(0, 190, k) if T < .3 else 0)
    rad(g, X, GY - 290, 250, 9 * T * T + 3 * T); funken(g, 470, GY - 240, T, 260, 12)
def skill(g, t, d, w):
    g.halo = (560, 700, 640, 34); g.cam(lerp(1.0, 1.16, ss(t / d)), CX, CY + 50); g.ground(); g.line([(780, 924), (840, 700), (730, 600)], 10, 200, corner=12); g.fill([(690, 640), (760, 560), (800, 610), (730, 690)], 240); g.beam(740, 640, 90, 560, 930, 380, .3)
    m = math.sin(t * 24) * 12; typ(g, 330, GY + 56, 1.2, sit=True, fl=(80, 150), fr=(106, 150), kl=-1, kr=-1, crouch=30, hl=(120, 96 + m), hr=(142, 96 - m), lean=8, look=(.9, .3), brow=-1.5, mouth=0); table(g, 600, GY, 560, 250); laptop(g, 580, GY - 258, 1.0)
    for i in range(3): z = (t * .9 + i / 3) % 1; g.text(("</>", "?", "$")[i], 560 + 90 * math.sin(i * 2 + z * 3), 720 - 330 * z, 60, a=.8 * math.sin(math.pi * z))
def bad(g, t, d, w):
    j = w(2) if d > w(2) else d * .5; g.halo = (CX, 640, 700, 40); g.cam(1.05 + (.06 * math.exp(-8 * (t - j)) if t > j else 0), CX, CY); g.box(CX, 620, 800, 540, 30, 6, 14); g.line([(CX - 80, 890), (CX - 110, 1010)], 14); g.line([(CX + 80, 890), (CX + 110, 1010)], 14); g.line([(CX - 200, 1014), (CX + 200, 1014)], 16)
    k = seg(t, .02, j, out3); g.line([(220, 520), (330, 470), (430, 560), (520, 540), (600, 700), (700, 680), (840, 820)], 15, k=k); 
    if t > j: g.push(CX, 610, -9, back(c01((t - j) / .2))); g.box(0, 0, 420, 170, 20, 250, 0); g.text("0 / 10", 0, 44, 118, 0); g.pop()
def fifty(g, t, d, w):
    g.halo = (300, 800, 700, 40); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); typ(g, 190, GY, 1.2, look=(.8, -.5), mouth=1, brow=1, hl=(-60, 120), hr=(130, -60 - 60 * math.sin(t * 16)), br=1, lean=6); n = min(50, int(50 * c01(t / (d * .8))))
    for i in range(16):
        q = (t - .02 - i * d * .05) / .8
        if 0 < q < 1.6: a = -.15 - .75 * ((i * 7) % 11) / 11; x, y = 330 + 760 * q * math.cos(a), 760 + 900 * q * math.sin(a) + 90 * q * q; g.push(x, y, math.degrees(a) + 12 * math.sin(t * 6 + i), .8 + .2 * (i % 3)); g.fill([(-60, -30), (66, 0), (-60, 34), (-36, 4)], 245); g.line([(-36, 4), (60, 0)], 4, 60); g.pop()
    g.pill(f"{n} SENT", 720, 1040, c01(t / .2), 54)
def no(g, t, d, w):
    g.halo = (CX, 680, 760, 34); g.cam(lerp(1.12, 1.0, t / d), CX, CY); r = np.random.RandomState(8); 
    for i in range(49):
        q = seg(t, .02 + i * (d * .72) / 49, .1 + i * (d * .72) / 49, c01)
        if q > 0: x, y = 110 + (i % 7) * 143, 230 + (i // 7) * 142; g.push(x, y, r.uniform(-14, 14), lerp(1.9, 1, out3(q))); g.box(0, 0, 128, 92, 14, (12, 235)[(i * 5) % 3 == 0], 7); g.text("NO", 0, 21, 58, (255, 0)[(i * 5) % 3 == 0]); g.pop()
        else: r.uniform(-14, 14)
def yes(g, t, d, w):
    j = w(2) if d > w(2) else d * .5; T = max(0, t - j); g.halo = (CX, 660, 760, 30 + 50 * (T > 0)); g.cam(1.0 + (.12 * math.exp(-8 * T) if T else 0), CX, CY); g.box(CX, 690, 560, 990, 76, 5, 17); g.box(CX, 250, 160, 28, 14, 70, 0); 
    for i in range(3): g.box(CX - 60, 370 + i * 110, 330, 80, 26, 26, 5, 90); g.text("no", CX - 160, 386 + i * 110, 46, 130)
    if T: g.glow(CX, 830, 460, 255, .4); g.push(CX + 20, 830, -3, back(c01(T / .22))); g.box(0, 0, 420, 210, 50, 250, 0); g.text("YES", 0, 52, 146, 0); g.pop(); funken(g, CX, 830, T, 420, 14)
    elif t > .05: g.box(CX - 60, 830, 200, 90, 40, 40, 6); [g.circ(CX - 110 + i * 50, 830 - 12 * max(0, math.sin(t * 14 - i)), 12, 255, 0) for i in range(3)]
def hundred(g, t, d, w):
    k = seg(t, 0, .35, back); g.halo = (CX, 560, 780, 64); g.cam(lerp(1.0, 1.12, t / d), CX, CY)
    for i in range(14): a = i * math.pi / 7 + t * .25; g.line([(CX + 330 * math.cos(a), 600 + 330 * math.sin(a)), (CX + 1200 * math.cos(a), 600 + 1200 * math.sin(a))], 16, 255, .10)
    y = lerp(1100, 600, k); g.glow(CX, y, 460, 255, .35); schein(g, CX, y, 4 * wob(t, .8), 2.0)
    for s in (-1, 1): g.line([(CX + s * 440, 1240), (CX + s * 400, y + 260), (CX + s * 326, y + 90)], 36, corner=60); g.circ(CX + s * 326, y + 84, 44, 255, 0)
def felt(g, t, d, w):
    g.halo = (CX, 640, 780, 50); g.cam(lerp(1.08, 1.0, t / d), CX, CY + 30); g.ground(); h = 210 * abs(math.sin(t * 5.2)); b = 12 * math.sin(t * 10); f = typ(g, 470, GY - h, 1.25, look=(.2, -.6), mouth=1.4, brow=1, hl=(-90, -130 + b), hr=(96, -140 - b), bl=-1, br=1, flu=60 * (h > 30), fru=80 * (h > 30)); schein(g, f['hr'][0] + 20, f['hr'][1] - 40, 10 * math.sin(t * 9), .75)
    g.push(850, GY - 60, 14); g.box(0, 0, 230, 130, 8, 20, 7, 110); g.text("PAYCHECK", 0, 12, 36, 120, f="xb"); g.pop(); confetti(g, 470, 700, t, 40)
def made(g, t, d, w):                                     # Muenze selbst schmieden
    g.halo = (600, 800, 700, 44); ph = (t * 2.3 + .35) % 1; k = in2(c01(ph / .45)) if ph < .45 else 1 - ss((ph - .45) / .55); g.cam(lerp(1.05, 1.16, t / d), CX, CY + 60); g.ground(); X, Y = 690, 950
    g.fill([(X - 170, Y), (X + 190, Y), (X + 150, Y + 60), (X + 60, Y + 84), (X + 60, Y + 170), (X + 120, GY), (X - 120, GY), (X - 60, Y + 170), (X - 60, Y + 84), (X - 120, Y + 60)], 16, w=11, corner=8); g.glow(X, Y - 20, 200, 255, .45); g.oval(X, Y - 14, 66, 20, 250, 0); g.text("$", X, Y - 2, 34, 0)
    a = lerp(-75, 14, k); f = greif(g, 380, GY, 1.25, (lerp(540, 480, k), lerp(600, 850, k)), hair='cap', look=(.9, .4), brow=-3, mouth=(12, 5), hl=(-60, 130), lean=lerp(-6, 16, k), br=1); g.push(*f['hr'], a); g.line([(-20, 0), (190, 0)], 16); g.box(200, 0, 90, 130, 10, 240, 0); g.pop()
    if .4 < ph < .85:
        for i in range(12): q = (ph - .4) / .45; b = -2.9 + i * .24; g.line([(X + (60 + 300 * q) * math.cos(b), Y - 10 + (60 + 300 * q) * math.sin(b)), (X + (100 + 330 * q) * math.cos(b), Y - 10 + (100 + 330 * q) * math.sin(b))], 7, 255, 1 - q)

# ---------- keine Garantie ----------
def wuerfel(g, x, y, r, n, s=1.):
    g.push(x, y, r, s); g.box(0, 0, 270, 270, 46, 245, 0); P = {1: [(0, 0)], 3: [(-1, -1), (0, 0), (1, 1)], 5: [(-1, -1), (1, -1), (0, 0), (-1, 1), (1, 1)], 6: [(-1, -1), (-1, 0), (-1, 1), (1, -1), (1, 0), (1, 1)], 2: [(-1, 1), (1, -1)]}[n]; [g.circ(a * 74, b * 74, 26, 0, 0) for a, b in P]; g.pop()
def dice(g, t, d, w):
    j = w(3) if d > w(3) else d * .6; k = c01(t / max(.2, j)); g.halo = (CX, 720, 760, 42); g.cam(1.0 + (.06 * math.exp(-8 * (t - j)) if t > j else 0), CX, CY + 20); g.ground(); q = out3(k); b = abs(math.cos(k * 8)) * 420 * (1 - k)
    wuerfel(g, lerp(-160, 370, q), GY - 140 - b, 720 * q - 720, [5, 3, 6, 2][int(k * 9) % 4] if k < 1 else 2); wuerfel(g, lerp(-420, 730, q), GY - 140 - b * .7, 1080 * q - 1080, [1, 6, 3, 5][int(k * 11) % 4] if k < 1 else 1)
    if t > j: g.push(CX, 540, -6, back(c01((t - j) / .2))); g.box(0, 0, 600, 170, 24, 6, 12); g.text("NO PROMISES", 0, 30, 76); g.pop()
def whatis(g, t, d, w):
    g.halo = (CX, 660, 700, 40); g.cam(lerp(1.0, 1.12, t / d), CX, CY + 30); g.ground(); fig(g, CX, GY, 1.45, look=(.5 * math.sin(t * 4), -.2), brow=2.5, mouth=(10, 5 + 6 * abs(math.sin(t * 12))), hl=(-40, 140), hr=(74, -40), br=1, tilt=8); g.text('?', CX + 230, 470 + 10 * math.sin(t * 6), 170)
def thecouch(g, t, d, w):
    g.halo = (CX, 700, 520, 24); k = seg(t, .05, .25, out3); g.cam(lerp(1.15, 1.0, t / d), CX, CY + 40); g.ground(); g.beam(CX, 60, 160, CX, GY + 30, 900, .34 * k); sofa(g, CX, GY, 1.2)
    for i in range(4): star(g, 200 + i * 230, 780 - 60 * (i % 2), 26 * max(0, math.sin(t * 9 + i)))
def zero(g, t, d, w):                                     # Spielautomat: immer 0
    A = [w(2) if d > w(2) else d * .4, w(3) if d > w(3) else d * .55, w(5) if d > w(5) else d * .8]; g.halo = (CX, 660, 760, 44); s = sum(math.exp(-10 * (t - a)) for a in A if t > a); g.cam(lerp(1.0, 1.08, t / d) + .04 * s, CX, CY + 10); g.ground()
    g.box(CX, 720, 800, 860, 60, 10, 15); g.box(CX, 350, 640, 110, 30, 245, 0); g.text("THE COUCH", CX, 378, 78, 0)
    for i, a in enumerate(A):
        x = CX + (i - 1) * 232; g.box(x, 650, 206, 300, 20, 2, 9); g.c.save(); g.c.clipRect(skia.Rect.MakeXYWH(x - 98, 506, 196, 288))
        if t < a: o = (t * 2400 + i * 90) % 280; [g.text(("$", "7", "$", "9")[(q + i + int(t * 8.6)) % 4], x, 440 + q * 280 + o - 200, 190, 190) for q in range(3)]
        else: g.text("0", x, 722 - 30 * math.exp(-9 * (t - a)) * math.cos(30 * (t - a)), 210)
        g.c.restore()
    g.box(CX, 980, 520, 90, 20, 0, 10); g.text("YOU WIN: $0", CX, 1000, 54, a=1 if t > A[2] and math.sin(t * 16) > -.5 else .12); h = seg(t, 0, .2); g.line([(CX + 400, 760), (CX + 470, 760), (CX + 470, lerp(520, 700, h) if t < .3 else lerp(700, 520, seg(t, .3, .7)))], 16); g.circ(CX + 470, lerp(520, 700, h) if t < .3 else lerp(700, 520, seg(t, .3, .7)), 36, 255, 0)

# ---------- kuendigen ----------
def tonight(g, t, d, w):
    j = w(2) if d > w(2) else d * .6; T = max(0, t - j); g.halo = (CX, 700, 760, 44); g.cam(1.02 + (.09 * math.exp(-8 * T) if T else 0), CX, CY + 40); g.ground(); X, Y = 420, 800
    if not T: rad(g, X, Y, 290, -t * 5); laeufer(g, X, Y + 262, 1.0, t * 4 + .2, look=(.8, 0), brow=-3, mouth=-.2)
    else:
        r = np.random.RandomState(3)
        for i in range(20): a = i * .314; v = 500 + 500 * r.rand(); x, y = X + (290 + v * out3(T * 1.2)) * math.cos(a), Y + (290 + v * out3(T * 1.2)) * math.sin(a) + 700 * T * T; g.push(x, y, math.degrees(a) + 90 + 400 * T * (r.rand() - .5)); g.arc(0, 290, 290, -99, 18, 14); g.pop()
        k = out3(T / .5); laeufer(g, lerp(X, 700, k), GY - 120 * math.sin(math.pi * k), 1.2, 1.3 + t * 3, look=(.8, -.2), brow=-3, mouth=1.2, lean=18); funken(g, X + 200, Y, T, 420, 16)
def drawer(g, t, d, w):
    j = w(3) if d > w(3) else d * .7; k = seg(t, .02, j - .12, in2); z = seg(t, j - .1, j + .06, in2); g.halo = (CX, 640, 700, 38); g.cam(1.04 + (.05 * math.exp(-9 * (t - j - .06)) if t > j + .06 else 0), CX, CY + 10); g.box(CX, 840, 860, 620, 20, 10, 14); g.line([(110, 520), (970, 520)], 18); g.box(CX, 1040, 780, 170, 14, 10, 10); g.box(CX, 1040, 160, 26, 13, None, 9)
    o = 150 * (1 - z); g.box(CX, 700, 780, 200, 12, 0, 10); 
    if z < 1: g.push(CX, lerp(120, 690 + 0, k), lerp(40, 4, k), 2.6 if k < 1 else 2.6); (handy(g, 0, 0, 1, 0, True)); g.pop()
    g.box(CX, 720 + o, 800, 210 - o * .2, 14, 12, 12); g.box(CX, 720 + o, 180, 28, 14, None, 10)
    if t > j + .06:
        for i in range(8): g.glow(CX + (i - 3.5) * 120, 620, 80, 255, .3 * (1 - c01((t - j - .06) * 2.2)))
def hour(g, t, d, w):
    j = w(2) if d > w(2) else d * .5; g.halo = (560, 660, 760, 44); g.cam(lerp(1.0, 1.14, ss(t / d)), CX, CY + 40); g.ground(); m = math.sin(t * 26) * 12; k = seg(t, j - .1, j + .3, out3)
    fig(g, 300, GY + 56, 1.2, sit=True, fl=(80, 150), fr=(106, 150), kl=-1, kr=-1, crouch=30, hl=(120, 96 + m), hr=(142, 96 - m), lean=10, look=(.9, .2), brow=-2.5, mouth=.8); table(g, 590, GY, 580, 250); laptop(g, 560, GY - 258, 1.05, 1.4); clock(g, 200, 390, 110, 21 + c01(t / d))
    if k > 0:                                            # Idee waechst aus dem Laptop
        x, y = 760, 560; g.glow(x, y, 330 * k, 255, .4); g.push(x, y, 0, back(k)); g.fill([(0, -190), (62, -90, 60, 40), (-60, 40), (-62, -90, 0, -190)], 12, w=12); g.circ(0, -60, 28, 245, 0); g.fill([(-60, -10), (-110, 70), (-56, 50)], 245); g.fill([(60, -10), (110, 70), (56, 50)], 245); f = 1 + .3 * math.sin(t * 30); g.fill([(-34, 50), (0, 50 + 110 * f), (34, 50)], 255); g.pop()
def nights(g, t, d, w):
    g.halo = (CX, 640, 760, 24); q = ss(t / d); g.cam(lerp(1.0, 1.22, q), lerp(CX, 500, q), lerp(CY, CY - 30, q)); g.circ(850, 300, 60, 235, 0); g.circ(876, 286, 52, 4, 0); r = np.random.RandomState(6)
    for i, (x, b, h) in enumerate(((60, 210, 620), (900, 260, 700), (290, 200, 480), (720, 190, 520), (500, 240, 760))):
        g.box(x, 1130 - h / 2, b, h, 6, 5, 9, 170)
        for a in range(int(b // 60)):
            for c in range(int((h - 40) // 76)): X, Y = x - b / 2 + 40 + a * 58, 1130 - h + 40 + c * 76; hell = i == 4 and a == 1 and c == 2; g.box(X, Y, 34, 46, 4, 250 if hell else 16, 0 if hell else 3, 80); (g.glow(X, Y, 170, 255, .6 + .1 * math.sin(t * 6)), g.circ(X, Y - 4, 9, 0, 0), g.line([(X, Y + 6), (X, Y + 22)], 8, 0)) if hell else None
def foryou(g, t, d, w):                                   # wie Bild 1, aber die Muenzen gehoeren dir
    j = w(3) if d > w(3) else d * .5; g.halo = (CX, 700, 780, 64); g.cam(lerp(1.12, 1.0, ss(t / d)), CX, CY + 30); g.ground(); f = maschine(g, t, True); n = int(6 + 30 * c01(t / d)); g.glow(850, GY - 120, 330, 255, .35); haufen(g, 850, GY, n, 27)
    strom(g, t, (450, 420), (850, GY - 160), 90, 6); k = back(seg(t, j - .05, j + .2, c01)); g.line([(850, GY - 20), (850, 700)], 10, 220, seg(t, j - .1, j)); (g.push(850, 660, 4 * wob(t, 1), k), g.box(0, 0, 250, 120, 18, 250, 0), g.text("YOURS", 0, 26, 66, 0), g.pop()) if k > 0 else None

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
SZENEN['math'] = math_; SZENEN['quit'] = quit_
WEICH = {"oneam": .2, "nights": .25}
WISCH = {"boat", "well", "fifty", "felt", "hour"}
RUHIG = {"oneam", "nights", "thecouch"}
