"""me021 - Last Night You (Snooze). Szenen: f(g, t, d, w) mit w(i) = Startzeit des i-ten Wortes ab Schnitt (relativ)."""
import math, numpy as np
from leucht import *
from four_percent import funken, greif, herz
from shower_idea import W_
from payday_funeral import gesicht
from hungry_couch import sneaker, sonne

SKRIPT = [
 (1, "You *punched* someone | in the *face* | this morning.", [("punch", 0), ("dizzy", 6)]),
 (1, "It was *you.*", [("same", 0)]),
 (1, "*Last night* you.", [("rewind", 0)]),
 (1, "The one who set | the *alarm.*", [("alarmset", 0)]),
 (1, "Laid out | the *shoes.*", [("shoesout", 0)]),
 (1, "Went to bed | *believing* in you.", [("believe", 0)]),
 (1, "And you went: | *Snooze.* | *Snooze.* | *Snooze.*", [("went", 0), ("sn1", 3), ("sn2", 4), ("sn3", 5)]),
 (1, "For nine more *minutes* | of really *crappy* sleep.", [("nine", 0), ("crappy", 4)]),
 (1, "And then you spend | the whole *day* | *mad* at yourself.", [("day", 0), ("mad", 7)]),
 (1, "So tomorrow, | don't be a | *morning* person.", [("morning", 0)]),
 (1, "Just be a | good *friend.*", [("friend", 0)]),
 (1, "*Feet* on the floor. | That's *it.*", [("feet", 0), ("thatsit", 4)]),
 (1, "Because *tonight,* | somebody's going to | set that alarm | *again.*", [("tonight", 0), ("again", 5)]),
 (1, "Black *eye* | and all.", [("blackeye", 0)]),
 (1, "Still *believing* | in you.", [("still", 0)]),
 (1, "So this time, | give them | a *high five.*", [("flinch", 0), ("hifive", 5)]),
]

# ---------- Bausteine ----------
def faust(g, x, y, s=1., r=0):
    """Boxhandschuh, schlaegt nach rechts; (x, y) = Mitte"""
    g.push(x, y, r, s); g.box(-92, 0, 60, 96, 14, 150, 0); g.fill([(-66, -58), (-20, -92, 40, -78), (92, -60, 88, 6), (84, 70, 14, 72), (-50, 72, -66, 50)], 252, corner=10); g.line([(-40, -8), (0, -34, 34, -8), (30, 24, -6, 20)], 9, 0); g.pop()
def muetze(g, x, y, s=1., r=0, w=0.):
    """Gestreifte Zipfel-Schlafmuetze, Zipfel haengt lang herunter; (x, y) = Mitte Unterkante"""
    g.push(x, y, r, s); P = [(-54, 4), (-50, -62, 4, -78), (62, -92, 112 + w * .6, 10), (118 + w, 44), (104 + w, 46), (70, -18, 54, 4)]; g.fill(P, 70, w=8, corner=6)
    g.c.save(); g.c.clipPath(g.path(P, True), doAntiAlias=True); [g.line([(-70 + i * 40, 14), (-34 + i * 40, -110)], 15, 235) for i in range(6)]; g.c.restore(); g.fill(P, None, w=8, corner=6); g.circ(112 + w, 52, 13, 255, 0); g.pop()
def boese(g, f, s, look=(0, 0), flip=False, v=255):                        # zusammengezogene Brauen
    x, y = f['head']; q0 = -1 if flip else 1; ex, ey = x + q0 * look[0] * 17 * s, y + (look[1] * 14 - 2) * s; [g.line([(ex + q * 36 * s, ey - 40 * s), (ex + q * 7 * s, ey - 19 * s)], 9 * s, v) for q in (-1, 1)]
def auge(g, f, s, q=1, look=(0, 0)):                                       # Veilchen
    x, y = f['head']; g.circ(x + (q * 19 + look[0] * 17) * s, y + (look[1] * 14 - 2) * s, 22 * s, None, 8 * s, 170); g.circ(x + (q * 19 + look[0] * 17) * s, y + (look[1] * 14 - 2) * s, 17 * s, 105, 0); g.oval(x + (q * 19 + look[0] * 17) * s, y + (look[1] * 14 - 2) * s, 8 * s, 4 * s, 255, 0)
def gestern(g, x, y=GY, s=1.3, veil=False, look=(0, 0), wm=0., **k):
    """Du von gestern Abend: immer mit Schlafmuetze"""
    f = fig(g, x, y, s, look=look, **k); r = k.get('tilt', 0) + k.get('lean', 0) * .5
    if k.get('flip'): r = -r
    a = math.radians(r); hx, hy = f['head']; muetze(g, hx + 40 * s * math.sin(a), hy - 40 * s * math.cos(a), s * .94, r, wm)
    if veil: auge(g, f, s, 1, look)
    return f
def heute(g, x, y=GY, s=1.3, **k): return fig(g, x, y, s, hair='kid', **k)
def pflaster(g, x, y, s=1., r=0): g.push(x, y, r, s); g.box(0, 0, 66, 24, 12, 235, 0); g.box(0, 0, 22, 24, 2, 150, 0); g.pop()
def wecker(g, x, y, s=1., txt="6:30", ring=0., t=0., mund=None):
    """(x, y) = Mitte; ring = 0..1 klingelt"""
    z = ring * 7 * math.sin(t * 70); g.push(x + z, y, z * .8, s)
    for q in (-1, 1):
        g.line([(q * 62, 100), (q * 96, 146)], 18); g.push(q * 74, -118, q * 34); g.fill([(-52, 12), (-52, -48, 0, -48), (52, -48, 52, 12)], 250); g.pop()
    g.line([(0, -124), (0, -156)], 11); g.box(0 + z * 2.4, -164, 48, 24, 8, 255, 0); g.circ(0, 0, 124, 8, 16); g.text(txt, 0, 26 if mund is None else -10, 78); g.pop()
    if ring > 0: [g.arc(x, y - 40 * s, (190 + 44 * i + 30 * ((t * 5) % 1)) * s, a, 50, 9, 255, ring * (1 - i * .35)) for i in range(2) for a in (155, -25)]
def bett(g, x, decke=1., s=1.):
    """Seitenansicht, Kopfteil links; nach der Figur zeichnen. Matratze oben bei GY-160"""
    g.push(x, GY, 0, s); g.line([(-330, 0), (-330, -360)], 20); g.line([(330, 0), (330, -230)], 20); g.box(0, -105, 650, 100, 20, 246, 0)
    if decke: g.fill([(-110, -110), (-120, -205, -40, -215), (120, -236, 250, -214), (326, -204, 322, -70), (-104, -62)], 60, w=9, corner=20); [g.line([(-60 + i * 95, -200), (-50 + i * 95, -76)], 5, 130) for i in range(4)]
    g.pop()
def imbett(g, x, s=1.2, f=None, **k): return (f or heute)(g, x, GY - 165 + 222 * s, s, sit=True, fl=(170, -6), fr=(196, 4), shadow=False, **k)
def kissen(g, x, y, r=0): g.push(x, y, r); g.box(0, 0, 210, 96, 44, 225, 0); g.pop()
def zahn(g, x, y, r): g.push(x, y, r); g.fill([(-15, -17), (0, -10, 15, -17), (17, 6), (9, 20), (0, 6), (-9, 20), (-17, 6)], 255); g.pop()
def sterne(g, x, y, R, t, n=4):
    for i in range(n): a = t * 5 + i * 2 * math.pi / n; star(g, x + R * math.cos(a), y + R * .3 * math.sin(a), 34 + 9 * math.sin(a))
def fenster(g, x, y, w=260, h=320, nacht=True):
    g.box(x, y, w, h, 8, 20 if nacht else 250, 13); g.line([(x, y - h / 2), (x, y + h / 2)], 8, 255 if nacht else 40); g.line([(x - w / 2, y), (x + w / 2, y)], 8, 255 if nacht else 40)

# ---------- 1 Hook ----------
def punch(g, t, d, w):                                     # im Halbschlaf: Haken mitten ins Gesicht
    j = W_(w, 5, d, .6); q = t if t < j - .1 else t - j; zu = c01((j - t) / .1) if t < j else 0; k = zu if t > j - .1 and t < j else (0 if (t >= j) else ss(c01((t - .28) / .25)) * (1 if t < j - .1 else 0)); b = math.exp(-5 * max(0, q)); z = b * math.sin(t * 60)
    g.halo = (620, 560, 820, 70); g.cam(1.04 + .07 * b + .05 * t / d, 560, CY - 10, 2.5 * z); g.ground(); L = 20 * (1 - k * .8); hx = 600 + 34 * (1 - k)
    f = imbett(g, 150, 1.1, look=(.3, .2), blink=0, brow=-1, mouth=(11, 7), hl=(-30, 120), tilt=8)
    v = gestern(g, hx, GY, 1.5, look=(.45, -.1), brow=3, mouth=(18, 21 + 3 * z), lean=L, tilt=L * .9, hl=(-130, -40 + 30 * z), hr=(140, -70 - 30 * z), bl=-1, br=1, fl=-60, fr=84, wm=30 * z)
    x, y = v['head']; gx = x - (150 + 200 * k); gy = y + 34 + 70 * k; g.line([f['sh'], ((f['sh'][0] + gx) / 2, (f['sh'][1] + gy) / 2 + 90 * k), (gx - 110, gy + 26)], 24, 0); g.line([f['sh'], ((f['sh'][0] + gx) / 2, (f['sh'][1] + gy) / 2 + 90 * k), (gx - 110, gy + 26)], 18, corner=30); faust(g, gx, gy, 1.12, -14)
    bett(g, 200, s=.76)
    if k < .5: [g.line([(x - 60 + 130 * math.cos(a), y + 160 * math.sin(a)), (x - 60 + (170 + 40 * b) * math.cos(a), y + (230 + 40 * b) * math.sin(a))], 13, 255, .4 + .6 * b) for a in np.arange(-2.5, 2.6, .52) if abs(a) > .3 and not 1.0 < a < 2.2]
    r = np.random.RandomState(3)
    for i in range(6): u = (q if q >= 0 else t) + .10; vx, vy = r.uniform(260, 620), r.uniform(-700, -150); zahn(g, x + 60 + vx * u, y + 84 + vy * u + 900 * u * u, i * 50 + 500 * u)
def dizzy(g, t, d, w):                                     # sitzt am Boden, Sterne kreisen
    g.halo = (CX, 700, 800, 58); g.cam(lerp(1.02, 1.14, ss(t / d)), CX, CY + 40, 2 * math.sin(t * 4)); g.ground(); s = 1.75; a = 9 * math.sin(t * 7); v = gestern(g, CX, GY - 30 + 222 * s, s, veil=True, sit=True, fl=(-120, 14), fr=(120, 14), look=(.2 * math.sin(t * 8), .1), brow=2.5, mouth=(13, 6 + 3 * math.sin(t * 9)), tilt=a, hl=(-80, 160), hr=(80, 160), shadow=False)
    sterne(g, v['head'][0], v['head'][1] - 190, 290, t); zahn(g, 850, GY - 24, 20); zahn(g, 250, GY - 22, -40)
def same(g, t, d, w):                                      # Muetze ab: gleicher Kopf
    j = W_(w, 2, d, .5); T = t - j; k = back(c01(T / .18)) if T > 0 else 0; g.halo = (CX, 700, 800, 60); g.cam(lerp(1.0, 1.1, ss(t / d)) + .05 * math.exp(-6 * abs(T)), CX, CY + 10); g.ground()
    heute(g, 300, GY, 1.45, look=(.8, 0), brow=3, mouth=(14, 15), hl=(-60, 130), hr=(60, 120), br=1); m = min(1, max(0, T / .3)); f = heute(g, 780, GY, 1.45, look=(-.8, 0), brow=2, mouth=-1, hl=(-60, 130), hr=(60 + 60 * m, 60 - 90 * m) if T > 0 else (30, -80), br=1); auge(g, f, 1.45, -1, (-.8, 0)); muetze(g, f['head'][0] + 160 * out3(m), f['head'][1] - 58 - 90 * out3(m), 1.36, 50 * m)
    if k > 0: [(g.push(x, 300, r, k), g.box(0, 0, 270, 130, 22, 250, 0), g.text("YOU", 0, 38, 104, 0), g.fill([(-26, 60), (26, 60), (0, 104)], 250), g.pop()) for x, r in ((300, -5), (780, 5))]
def rewind(g, t, d, w):                                    # Uhr rueckwaerts, Mond geht auf
    k = ss(t / d); g.halo = (CX, 620, 800, 50); g.cam(lerp(1.14, 1.0, out3(t / d)), CX, CY, -4 * (1 - k)); r = np.random.RandomState(5); [star(g, r.uniform(60, 1020), r.uniform(180, 700), r.uniform(8, 18) * (.6 + .4 * math.sin(t * 7 + i)), k) for i in range(18)]
    g.ground(); g.glow(CX, 560, 420, 255, .3); clock(g, CX, 520, 270, 7 - 8 * k)
    [g.fill([(CX - 370 - i * 70 - 20 * ((t * 6) % 1), 520), (CX - 320 - i * 70 - 20 * ((t * 6) % 1), 480), (CX - 320 - i * 70 - 20 * ((t * 6) % 1), 560)], 255, 1 - i * .35) for i in range(2)]; gestern(g, CX, GY, 1.15, look=(0, -.6), brow=1, mouth=1.4, hl=(-70, 110), hr=(80, -80 + 14 * math.sin(t * 14)), br=1)
# ---------- was dieses Du alles gemacht hat ----------
def alarmset(g, t, d, w):                                  # dreht am Wecker
    j = W_(w, 5, d, .6); T = t - j; g.halo = (660, 700, 800, 58); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); g.box(740, GY - 90, 330, 180, 12, 14, 12); g.circ(740, GY - 90, 10, 255, 0); m = int(lerp(12 * 60, 6 * 60 + 30, ss(t / (j + .05)))); wecker(g, 740, 820, 1.25, f"{m // 60}:{m % 60:02d}", ring=.8 * math.exp(-4 * T) if T > 0 else 0, t=t)
    f = gestern(g, 300, GY, 1.4, look=(.8, .1), brow=1, mouth=1.5, hl=(-56, 140), hr=(188, 20 + 14 * math.sin(t * 16)), br=1, lean=4)
def shoesout(g, t, d, w):                                  # alles ordentlich hingelegt
    g.halo = (CX, 860, 780, 60); g.cam(lerp(1.04, 1.16, ss(t / d)), CX, CY + 130); g.ground(); f = gestern(g, 240, GY, 1.3, look=(.8, .8), brow=1, mouth=1.4, lean=12, hl=(-40, 130), hr=(150, 90), br=1)
    for i, (x, dt) in enumerate(((460, 0), (720, .16))): k = back(c01((t - dt + .1) / .2)); sneaker(g, x, GY - 14 - 300 * (1 - c01((t - dt + .1) / .2)), 1.05)
    k = back(c01((t - .36) / .18)); g.push(930, GY, 0, max(.01, k)); g.box(0, -110, 90, 200, 24, 30, 10); g.box(0, -226, 50, 30, 8, 255, 0); g.fill([(-40, -100), (0, -116, 40, -100), (40, -20), (-40, -20)], 230, corner=10); g.pop()
    k = back(c01((t - .5) / .18)); g.push(690, 830, -5, max(.01, k)); g.box(0, 0, 380, 190, 12, 250, 0); g.text("go get it!", 0, 4, 70, 0); g.line([(-110, 44), (0, 60, 110, 40)], 7, 0); g.pop()
def believe(g, t, d, w):                                   # Traum: du auf dem Gipfel
    k = c01((t + .1) / .3); g.halo = (600, 460, 760, 60); g.cam(lerp(1.0, 1.08, ss(t / d)), CX, CY); g.ground(); kissen(g, 210, 950, -30); f = imbett(g, 300, 1.2, f=gestern, look=(.6, -.7), brow=1, mouth=1.8, hl=(-20, 110), hr=(60, 100), br=1); bett(g, 400, s=1.)
    [g.circ(x, y, r, 0, 8, a=c01(k * 3 - i)) for i, (x, y, r) in enumerate(((430, 560, 16), (490, 500, 26)))]; g.push(700, 430, 0, max(.01, back(k))); g.oval(0, 0, 300, 230, 6, 11); g.fill([(-230, 120), (-90, -10), (-30, 40), (60, -56), (220, 120), (150, 178), (-150, 178)], 70, w=8, corner=8); sonne(g, -150, -100, 34, t, mund=1.6); z = abs(math.sin(t * 7)); heute(g, 62, -58 - 9 * z, .24, look=(0, 0), brow=1, mouth=1.8, hl=(-100, -110), hr=(100, -110), bl=-1, br=1, shadow=False); g.pop()
# ---------- Schlummern ----------
def went(g, t, d, w):                                      # stolz haelt es dir den Wecker hin, du holst aus
    k = ss(t / d); z = math.sin(t * 40); g.halo = (CX, 640, 820, 62); g.cam(lerp(1.0, 1.08, k), CX, CY, .6 * z); g.ground(); f = imbett(g, 230, 1.2, look=(.7, -.2), blink=.5, brow=0, mouth=-1, hl=(-30, 110), lean=-8 * k); boese(g, f, 1.2, (.7, -.2)); bett(g, 300, s=.85); v = gestern(g, 870, GY, 1.3, look=(-.7, 0), brow=1, mouth=2, hl=(-150, 20), hr=(-110, 60), bl=1, br=1); wecker(g, 585, 700, .82, "6:30", 1, t); faust(g, 330 - 60 * k, 560 - 60 * k, .95, -40 * k); g.line([f['sh'], (300, 760), (250 - 40 * k, 620 - 40 * k)], 17, corner=20)
def hau(g, t, d, n):                                       # drei verschiedene Treffer
    q = c01(t / .09); b = math.exp(-6 * max(0, t - .06)); z = b * math.sin(t * 60); g.halo = (CX, 640, 860, 60 + 26 * b); g.cam(1.03 + .1 * b, CX, CY + 10, (3, -4, 5)[n] * z)
    g.ground(); T = max(0, t - .06)
    if n == 0:                                             # in den Bauch
        v = gestern(g, 560 + 70 * out3(T / .3), GY, 1.55, look=(-.2, 0), brow=3, mouth=(15, 18), lean=20, tilt=16, hl=(-150, 20), hr=(-150, 60), fl=-20, fr=90, wm=30 * z); hx, hy = v['hip']; X, Y = lerp(100, hx - 60, q), hy - 120
    elif n == 1:                                           # von oben auf den Kopf: platt
        s = lerp(1, .5, c01(T / .06)) + .16 * math.sin(T * 26) * math.exp(-6 * T); g.push(CX, GY, 0, 2 - s, s); v = gestern(g, 0, 0, 1.6, look=(0, -.2), brow=3, mouth=(20, 10), hl=(-150, 60), hr=(150, 60), bl=-1, br=1, fl=-90, fr=90); g.pop(); X, Y = CX, GY + (-575 * 1.6) * s - 40 - 300 * (1 - q)
        [g.line([(CX + q_ * (300 + 90 * out3(T / .3)), GY - 20), (CX + q_ * (380 + 120 * out3(T / .3)), GY - 60)], 12, 255, b) for q_ in (-1, 1)]
    else:                                                  # Uppercut bis an die Decke
        y = GY - 330 * out3(T / .4); v = gestern(g, 620, y, 1.4, look=(.1, -.8), brow=3, mouth=(16, 17), lean=16, tilt=26, hl=(-140, 100), hr=(140, 60), bl=1, br=-1, flu=60 * c01(T / .2), fru=20, shadow=False, wm=40 * z); hx, hy = v['head']; X, Y = hx - 90, lerp(1100, hy + 150, q); [g.line([(620 + i * 90, GY - 20), (620 + i * 90, GY - 20 - 260 * out3(T / .4))], 9, 160) for i in (-1, 0, 1)]
    r = (0, 90, -70)[n]; faust(g, X, Y, 1.35, r); a = math.radians(r); ax, ay = X - 160 * math.cos(a), Y - 160 * math.sin(a); g.line([(ax, ay), (ax - 700 * math.cos(a), ay - 700 * math.sin(a))], 24)
    hx, hy = (X + 90 * math.cos(a), Y + 90 * math.sin(a)); funken(g, hx, hy, T + .03, 380, 16, w=12); rr = np.random.RandomState(n)
    for i in range(4): vx, vy = rr.uniform(-400, 500), rr.uniform(-900, -300); zahn(g, hx + vx * T, hy + vy * T + 1300 * T * T, 500 * T + i * 60)
def sn1(g, t, d, w): hau(g, t, d, 0)
def sn2(g, t, d, w): hau(g, t, d, 1)
def sn3(g, t, d, w): hau(g, t, d, 2)
def nine(g, t, d, w):                                      # neun Minuten: winziges Stueck vom Zifferblatt
    k = ss(t / (d * .8)); g.halo = (CX, 640, 800, 56); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY - 40); R = 330; g.circ(CX, 640, R, 6, 18); [g.line([(CX + math.sin(a) * R * .86, 640 - math.cos(a) * R * .86), (CX + math.sin(a) * R * .94, 640 - math.cos(a) * R * .94)], 11 if i % 5 == 0 else 5, 230) for i, a in enumerate(np.arange(0, 6.28, math.pi / 30))]
    A = k * 54; P = [(CX, 640)] + [(CX + R * .8 * math.sin(math.radians(q)), 640 - R * .8 * math.cos(math.radians(q))) for q in np.linspace(0, max(1, A), 14)]; g.fill(P, 255); g.line([(CX, 640), P[-1]], 16); g.circ(CX, 640, 22, 255, 0); g.text(f"+{max(1, round(9 * k))} MIN", CX, 800, 118)
def crappy(g, t, d, w):                                    # waelzt sich, Augen offen, Wecker lauert
    z = math.sin(t * 9); g.halo = (CX, 760, 760, 44); g.cam(lerp(1.05, 1.15, ss(t / d)), CX, CY + 60, 1.5 * z); g.ground(); kissen(g, 270, 930 + 6 * z, -24 + 6 * z); f = imbett(g, 330, 1.35, look=(.2 * z, .1), blink=1.25, brow=2, mouth=-1, tilt=-10 + 12 * z, hl=(-70, -10 + 40 * z), hr=(90, 10 - 40 * z), bl=-1, br=1); bett(g, 440, s=1.08)
    wecker(g, 850, 500, .8, "6:39", .5 + .5 * abs(z), t); [g.text("Z", 520 + i * 60, 560 - i * 60 + 10 * z, 60 + 14 * i, 150) for i in range(2)]; g.line([(500, 590), (640, 440)], 11, 255)
def day(g, t, d, w):                                       # eigene Regenwolke den ganzen Tag, Uhr rast
    g.halo = (CX, 700, 780, 46); g.cam(lerp(1.0, 1.08, ss(t / d)), CX, CY + 10); g.ground(); f = heute(g, 480, GY, 1.4, walk=t * 2.6, look=(.4, .8), brow=0, mouth=-.9, lean=12); boese(g, f, 1.4, (.4, .8)); clock(g, 870, 420, 120, 7 + t * 9)
    x, y = f['head'][0], f['head'][1] - 230; g.push(x, y + 6 * math.sin(t * 4)); [g.circ(X, Y, R, 100, 0) for X, Y, R in ((-120, 16, 62), (-34, -30, 88), (72, -18, 78), (138, 22, 56))]; g.box(8, 40, 340, 74, 37, 100, 0); g.pop(); r = np.random.RandomState(4)
    for i in range(16): X, p, v = r.uniform(-160, 170), r.uniform(0, 1), r.uniform(1.8, 2.4); q = (p + t * v) % 1; g.line([(x + X, y + 100 + 200 * q), (x + X - 10, y + 136 + 200 * q)], 7, 225)
    [g.line([((X - t * 700) % 1400 - 160, GY + 32), ((X - t * 700) % 1400 - 50, GY + 32)], 8, 150) for X in range(0, 1400, 230)]
def mad(g, t, d, w):                                       # Streit mit dem Spiegelbild
    z = math.sin(t * 22); g.halo = (CX, 700, 780, 56); g.cam(lerp(1.02, 1.14, ss(t / d)), CX, CY + 10, .8 * z); g.ground(); g.box(770, 760, 430, 780, 30, 22, 17)
    A = heute(g, 270, GY, 1.45, look=(.8, 0), brow=0, mouth=(15, 10 + 5 * z), hl=(-60, 100), hr=(150 + 10 * z, -40), br=1, lean=6); boese(g, A, 1.45, (.8, 0)); A = heute(g, 790, GY - 40, 1.35, flip=True, v=190, look=(.8, 0), brow=0, mouth=(15, 10 - 5 * z), hl=(-60, 100), hr=(140 - 10 * z, -40), br=1, lean=6, shadow=False); boese(g, A, 1.35, (.8, 0), True, 190); [g.line([(520 + 26 * math.cos(a), 560 + 26 * math.sin(a)), (520 + (56 + 10 * z) * math.cos(a), 560 + (56 + 10 * z) * math.sin(a))], 10) for a in np.arange(0, 6.2, .785)]
# ---------- Wende ----------
def morning(g, t, d, w):                                   # Morgenmensch wird durchgestrichen
    j = W_(w, 5, d, .65); T = t - j; z = abs(math.sin(t * 8)); g.halo = (CX, 600, 840, 66); g.cam(lerp(1.0, 1.08, ss(t / d)) + .05 * math.exp(-6 * abs(T)), CX, CY + 10); g.ground(); sonne(g, 220, 400, 88, t, mund=1.8); fig(g, 560, GY - 40 * z, 1.45, hair='pony', look=(0, -.2), brow=1, mouth=2.2, hl=(-120, -110), hr=(120, -60), bl=-1, br=1, fl=-60, fr=60, shadow=False)
    g.push(760, 640 - 40 * z, 8); g.fill([(-40, -70), (40, -70), (28, 60), (-28, 60)], 130, w=9); g.line([(6, -70), (30, -140)], 9); g.pop(); [g.line([(880 + i * 60 - 26, 420 + 50 * i + 10 * math.sin(t * 16 + i)), (880 + i * 60, 440 + 50 * i), (880 + i * 60 + 26, 420 + 50 * i + 10 * math.sin(t * 16 + i))], 9, corner=8) for i in range(2)]
    if T > 0: g.line([(250, 330), (850, 1130)], 48, 0, k=c01(T / .12)); g.line([(250, 330), (850, 1130)], 34, k=c01(T / .12)); g.line([(850, 330), (250, 1130)], 48, 0, k=c01((T - .1) / .12)); g.line([(850, 330), (250, 1130)], 34, k=c01((T - .1) / .12))
def friend(g, t, d, w):                                    # Hand hinhalten, hochziehen
    k = ss((t - .1) / (d * .6)); g.halo = (CX, 740, 800, 64); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 30); g.ground(); s = 1.4; f = gestern(g, 740, lerp(GY - 26 + 222 * s, GY, k), s, veil=False, flip=True, sit=k < .55, **(dict(fl=(-40, 20), fr=(110, 16)) if k < .55 else dict(fl=-40, fr=40, crouch=70 * (1 - k))), look=(.8, -.4 * (1 - k)), brow=2, mouth=lerp(-.6, 1.6, k), hl=(-60, 120), hr=(120, lerp(-60, 10, k)), br=1, shadow=False); auge(g, f, s, -1, (-.8, -.4 * (1 - k)))
    greif(g, 300, GY, 1.4, f['hr'], look=(.8, .5 * (1 - k)), brow=1, mouth=1.2, hl=(-50, 140), br=1, hair='kid', lean=8 * (1 - k)); herz(g, 520, 440 - 40 * k, 60 * back(c01((t - d * .5) / .2)))
def feet(g, t, d, w):                                      # riesige Fuesse landen
    k = in2(c01((t + .1) / .2)); T = t - .1; b = math.exp(-5 * T) if T > 0 else 0; g.halo = (CX, 900, 820, 60 + 26 * b); g.cam(1.03 + .09 * b, CX, CY + 40, 2.5 * b * math.sin(t * 55)); g.ground(y=GY, w=9); Y = lerp(500, GY - 14, k); g.box(CX, 300, 1300, 170, 40, 60, 12); [g.line([(-60 + i * 150, 230), (-50 + i * 150, 376)], 6, 140) for i in range(9)]
    for q in (-1, 1): x = CX + q * 160; zz = 6 * math.sin(t * 20 + q) * c01(T); g.line([(x, 390), (x, Y - 40)], 58, corner=10); g.fill([(x - 44, Y), (x - 50, Y - 96, x, Y - 100), (x + q * 40 + 50, Y - 90), (x + q * 150, Y - 60, x + q * 156, Y)] if q > 0 else [(x + 44, Y), (x + 50, Y - 96, x, Y - 100), (x - 90, Y - 90), (x - 150, Y - 60, x - 156, Y)], 255, corner=12); [g.circ(x + q * (62 + i * 24), Y - 20 - (6 - i) * 5 + zz * (i % 2), 15, 255, 4, 0) for i in range(4)]
    if T > 0: [g.line([(CX + q * (330 + 110 * out3(T / .3)), GY - 10), (CX + q * (420 + 150 * out3(T / .3)), GY - 50 - i * 60)], 13, 255, b) for q in (-1, 1) for i in range(3)]
def thatsit(g, t, d, w):                                   # Haken dran, strecken
    k = back(c01((t - .08) / .2)); z = math.sin(t * 6); g.halo = (CX, 640, 840, 72); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 10); g.ground(); bett(g, 250, s=.6); heute(g, 640, GY, 1.45, look=(0, -.4), brow=1, mouth=(14, 13), hl=(-70 + 10 * z, -170), hr=(70 + 10 * z, -170), bl=-1, br=1, lean=4 * z, blink=.2); g.push(300, 480, -6, max(.01, k)); g.circ(0, 0, 130, 250, 0); g.line([(-60, 6), (-14, 54), (66, -48)], 30, 0, k=c01((t - .15) / .2)); g.pop(); funken(g, 300, 480, t - .1, 240, 12)
# ---------- heute Abend ----------
def tonight(g, t, d, w):                                   # humpelt zum Wecker, Mond im Fenster
    k = t / d; g.halo = (CX, 700, 780, 46); g.cam(lerp(1.0, 1.08, ss(k)), CX, CY + 20); g.ground(); fenster(g, 210, 470, 250, 320); g.circ(240, lerp(570, 400, ss(k)), 44, 250, 0); g.line([(210, 310), (210, 630)], 8); g.line([(85, 470), (335, 470)], 8)
    g.box(860, GY - 90, 280, 180, 12, 14, 12); wecker(g, 860, 850, 1., "- -", 0, t); x = lerp(420, 600, k); f = gestern(g, x, GY + 6, 1.35, veil=True, walk=t * 2.6, look=(.7, 0), brow=1, mouth=.6, lean=4 + 7 * math.sin(t * 8.2)); pflaster(g, f['head'][0] - 46, f['head'][1] + 34, .9, -20)
def again(g, t, d, w):                                     # gross: der Zeiger wird wieder gestellt
    k = ss(t / (d * .75)); g.halo = (CX, 660, 820, 60); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY - 30); m = int(lerp(0, 390, k)); wecker(g, CX, 690, 2.3, f"{(m // 60) or 12}:{m % 60:02d}", ring=.7 * c01((t - d * .75) / .05) * c01((d - t) / .1), t=t); a = t * 11; X, Y = 850 + 34 * math.cos(a), 780 + 46 * math.sin(a); g.line([(1120, 1010), (X + 90, Y + 90), (X, Y)], 40, corner=30); g.circ(X, Y, 44, 255, 0); g.line([(X - 40, Y - 16), (X - 84, Y - 34)], 22); g.line([(X - 42, Y + 10), (X - 88, Y + 10)], 22)
def blackeye(g, t, d, w):                                  # Veilchen, Pflaster, Zahnluecke, Daumen hoch
    k = back(c01((t - .05) / .2)); g.halo = (CX, 640, 820, 68); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY - 30); y = 660; R = 250; g.line([(CX, y + R), (CX, 1300)], 34); g.line([(CX - 30, 1100), (300, 1240)], 32); g.circ(CX, y, R, 0, 24); muetze(g, CX - 34, y - 200, 3.7, -4, 6 * math.sin(t * 6))
    g.oval(CX - 86, y - 20, 27, 44 * (.12 if .5 < t < .6 else 1), 255, 0); g.circ(CX + 86, y - 20, 88, 105, 14, 170); g.oval(CX + 86, y - 8, 34, 13, 255, 0); g.fill([(CX - 110, y + 78), (CX, y + 110, CX + 110, y + 78), (CX + 80, y + 180, CX, y + 180), (CX - 80, y + 180, CX - 110, y + 78)], 255); g.box(CX + 30, y + 112, 34, 46, 4, 0, 0); g.line([(CX - 30, y + 96), (CX - 30, y + 170)], 5, 0); pflaster(g, CX - 170, y + 84, 2.0, -34)
    g.push(880, 960 + 200 * (1 - c01(k)), -6, 1.25); g.line([(10, 60), (30, 240)], 34); g.box(0, 0, 130, 120, 40, 255, 0); g.line([(-20, -40), (-26, -120)], 44); [g.line([(10, -26 + i * 28), (60, -26 + i * 28)], 6, 0) for i in range(3)]; g.pop()
def still(g, t, d, w):                                     # liegt da und glaubt weiter an dich
    q = .5 + .5 * math.sin(t * 5); g.halo = (500, 740, 760, 50); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY + 20); g.ground(); fenster(g, 860, 460, 250, 300); g.circ(890, 420, 42, 250, 0); g.line([(860, 310), (860, 610)], 8); g.line([(735, 460), (985, 460)], 8); kissen(g, 230, 950, -30); f = imbett(g, 320, 1.3, f=lambda *a, **k: gestern(*a, veil=True, **k), look=(.3, -.5), brow=1, mouth=1.5, hl=(20, 90), hr=(40, 90), br=1); g.glow(f['sh'][0] + 10, f['sh'][1] + 80, 230, 255, .35 + .2 * q); herz(g, f['sh'][0] + 14, f['sh'][1] + 76, 40 + 7 * q); bett(g, 420, s=1.); pflaster(g, f['head'][0] - 44, f['head'][1] + 36, .9, -20)
def flinch(g, t, d, w):                                    # Morgen: Faust kommt wieder, es zuckt zusammen
    k = ss(t / d); z = math.sin(t * 46); g.halo = (CX, 680, 820, 62); g.cam(lerp(1.0, 1.12, k), CX, CY, .5 * z); g.ground(); f = heute(g, 290, GY, 1.45, look=(.7, 0), brow=0, mouth=.5, hl=(-60, 130), hr=(120 - 60 * k, -90 - 40 * k), br=1); faust(g, f['hr'][0] + 40, f['hr'][1] - 30, .85, -30); v = gestern(g, 800 + 3 * z, GY, 1.35, flip=True, look=(.2, .3), blink=0, brow=3, mouth=-1.6, lean=-9, hl=(60 + 4 * z, -60), hr=(120 + 4 * z, -70), bl=1, br=1, crouch=30); wecker(g, 540, GY - 146 * .6, .6, "6:30", 1, t)
def hifive(g, t, d, w):                                    # Handschuh weg, Hand auf Hand
    j = W_(w, 1, d, .25); T = t - j; k = ss((T + .16) / .16); b = math.exp(-3.5 * T) if T > 0 else 0; g.halo = (CX, 560, 900, 70 + 30 * b); g.cam(1.02 + .1 * b + .06 * t / d, CX, CY - 10, 2.5 * b * math.sin(t * 50)); g.ground(); y = GY - 80 * math.sin(math.pi * c01((T + .1) / .6)); X, Y = CX, y - 660; g.beam(CX, -40, 200, CX, GY, 800, .28 * c01(T / .2 + .3))
    a = greif(g, 320, y, 1.45, (lerp(330, X - 12, k), lerp(560, Y, k)), look=(.6, -.6), brow=1, mouth=2.3, hl=(-110, 20), br=1, hair='kid', lean=6, shadow=False); v = gestern(g, 760, y, 1.45, flip=True, look=(.6, -.6), brow=1, mouth=2.3 if T > 0 else (9, 9), hl=(-110, 20), hr=((760 - lerp(800, X + 12, k)) / 1.45, (lerp(560, Y, k) - (y - 402 * 1.45)) / 1.45), br=1, lean=6, shadow=False); auge(g, v, 1.45, -1, (-.6, -.6))
    for q in (-1, 1): [g.line([(X + q * 12, Y - 4), (X + q * (12 + 0) + math.sin(math.radians(o)) * 46, Y - 4 - math.cos(math.radians(o)) * 46)], 13) for o in (-26, 0, 26)]
    if T > 0: funken(g, X, Y - 20, T, 460, 22, .7, 13); confetti(g, X, Y, T, 50, 4)
    if T > .1: g.push(CX, 270, -5, back(c01((T - .1) / .16))); sterne(g, 0, 0, 260, t * .6, 3); g.pop()

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {"tonight": .15, "still": .14}
WISCH = {"rewind", "shoesout", "day", "morning"}
RUHIG = {"tonight", "still", "crappy"}
