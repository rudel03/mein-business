"""me020 - Hungry Couch. Szenen: f(g, t, d, w) mit w(i) = Startzeit des i-ten Wortes ab Schnitt (relativ)."""
import math, numpy as np
from leucht import *
from four_percent import funken, greif, herz
from shower_idea import W_, birne
from payday_funeral import gesicht, tuerr, traenen
from paid_in_no import netz

SKRIPT = [
 (1, "Your *couch* | is *eating* you.", [("eaten", 0)]),
 (1, "It started with | your *shoes.*", [("shoes", 0)]),
 (1, "*Gym?* | Nah, *tomorrow.* | *Gulp.*", [("gym", 0), ("gulp", 3)]),
 (1, "Then it got | your *friends.*", [("friends", 0)]),
 (1, "You *coming* out? | Ugh, *next* time. | *Gulp.*", [("chat", 0), ("gulp2", 6)]),
 (1, "Then your | big *idea.*", [("idea", 0)]),
 (1, "Your *Saturdays.*", [("saturday", 0)]),
 (1, "Your good *mood.*", [("mood", 0)]),
 (1, "And now you're | lying in there, | in the *dark,* | wondering why | *everything* | feels like *crap.*", [("dark", 0), ("crap", 9)]),
 (1, "You're not *lazy.* | You're *waiting.*", [("lazy", 0), ("waiting", 3)]),
 (1, "Waiting to | *feel* like it.", [("sign", 0)]),
 (1, "But that feeling | *never* shows up | *before* you go.", [("before", 0)]),
 (1, "It shows up | ten minutes *after.*", [("after", 0)]),
 (1, "*Late.* | Every *damn* time.", [("late", 0)]),
 (1, "So go | *without* it.", [("burst", 0)]),
 (1, "Lift *badly.*", [("lift", 0)]),
 (1, "Go to the party | in an *ugly* shirt.", [("party", 0)]),
 (1, "Say *hi* first, | with your voice | *shaking.*", [("hi", 0)]),
 (1, "Start the thing | with *no* clue | how it ends.", [("start", 0)]),
 (1, "And *look* at that. | You're *laughing* again.", [("look", 0), ("laugh", 4)]),
 (1, "That's not *luck.* | You got *up.*", [("luck", 0), ("up", 3)]),
 (1, "The couch will be | *hungry* again | tomorrow.", [("hungry", 0)]),
 (1, "Let it *starve.*", [("starve", 0)]),
]

# ---------- Bausteine ----------
def monster(g, x, y=GY, s=1., auf=1., look=(0, 0), brauen=2, t=0., breit=1., zunge=0., duenn=0., v=16):
    """Die Couch: Rueckenlehne = Kopf mit Augen, Sitz = Maul mit Zaehnen. auf = 0..1 Maul offen. Rueckgabe: Maulmitte (Welt)"""
    g.push(x, y, 0, s * breit, s); q = lerp(1, .55, duenn); B = 330 * q; m = 210 * auf; lw = 15
    for f in (-1, 1): g.line([(f * (B - 20), -30), (f * (B - 20), 0)], 18)
    yt = -230 - m                                                            # Unterkante Oberkiefer
    g.fill([(-B, yt), (-B + 4, yt - 250), (-B + 10, yt - 310, -B + 80, yt - 310), (B - 80, yt - 310), (B - 10, yt - 310, B - 4, yt - 250), (B, yt)], v, w=lw, corner=20)
    if auf > .03: g.fill([(-B + 14, yt), (B - 14, yt), (B - 6, -190), (-B + 6, -190)], 0, w=lw)
    n = 7
    for i in range(n):                                                       # Zaehne
        a = -B + 26 + (2 * B - 52) * i / n; b = -B + 26 + (2 * B - 52) * (i + 1) / n; h = min(62, m * .42 + 4)
        if auf > .03: g.fill([(a, yt + 4), (b, yt + 4), ((a + b) / 2, yt + h)], 250); g.fill([(a, -192), (b, -192), ((a + b) / 2, -192 - h)], 250)
    if auf <= .03: g.line([(-B + 20, -210)] + [(-B + 20 + (2 * B - 40) * i / 14, -210 + (12 if i % 2 else -12)) for i in range(1, 14)] + [(B - 20, -210)], 9)
    g.box(0, -110, 2 * B, 170, 34, v, lw)
    if zunge > 0: g.fill([(-70, -200), (-80, -60 + 60 * zunge), (-70, 10 + 60 * zunge, 0, 10 + 60 * zunge), (70, 10 + 60 * zunge, 80, -60 + 60 * zunge), (70, -200)], 200, w=8, lv=255, corner=14); g.line([(0, -190), (0, -50 + 50 * zunge)], 7, 90)
    for f in (-1, 1): g.box(f * (B + 38), -170 + 8 * math.sin(t * 5), 100, 280, 44, v, lw)
    for f in (-1, 1):                                                        # Augen
        ex, ey = f * 105 * q, yt - 170; g.oval(ex, ey, 52 * lerp(1, .8, duenn), 58, 250, 0); g.circ(ex + look[0] * 24, ey + look[1] * 28, 22, 0, 0)
        if brauen: g.line([(ex - 62, ey - 72 + f * -14 * brauen), (ex + 62, ey - 72 + f * 14 * brauen * -1 + 28 * brauen * f * (1 if f < 0 else -1) * 0)], 0.1, 0); g.fill([(ex - f * 66, ey - 62 + 22 * brauen), (ex + f * 66, ey - 62 - 14 * brauen), (ex + f * 66, ey - 100), (ex - f * 66, ey - 100)], v); g.line([(ex - f * 66, ey - 62 + 22 * brauen), (ex + f * 66, ey - 62 - 14 * brauen)], 15)
    g.pop(); return x, y - (210 + m / 2) * s
def sneaker(g, x, y, s=1., r=0):
    g.push(x, y, r, s); g.fill([(-92, 0), (-92, -96), (-34, -96), (-20, -60, 20, -52), (100, -42, 100, 0)], 246, corner=10); g.box(4, 8, 204, 26, 12, 150, 0); [g.line([(-14 + i * 26, -66 + i * 8), (-2 + i * 26, -40 + i * 5)], 8, 0) for i in range(3)]; g.pop()
def tasche(g, x, y, s=1., r=0):
    g.push(x, y, r, s); g.line([(-70, -60), (-50, -150, 0, -150), (50, -150, 70, -60)], 14); g.box(0, 0, 320, 160, 50, 246, 0); g.text("GYM", 0, 34, 96, 0); g.pop()
def sonne(g, x, y, R, t=0., mund=1., s=1., look=(0, 0), blink=1., tot=False):
    """Die gute Laune = kleine Sonne mit Gesicht"""
    g.glow(x, y, R * 3.2, 255, .4); [g.line([(x + R * 1.28 * math.cos(a + t), y + R * 1.28 * math.sin(a + t)), (x + R * 1.62 * math.cos(a + t), y + R * 1.62 * math.sin(a + t))], R * .13) for a in np.arange(0, 6.2, .6283)]; g.circ(x, y, R, 250, 0); gesicht(g, x, y, R / 62, look=look, mund=mund, blink=blink, tot=tot)
def laune(g, x, y, s, t, ph=None, **k):
    """Sonne mit Beinen (das Gefuehl, das zu spaet kommt)"""
    ph = t * 5 if ph is None else ph
    for q in (0, math.pi): a = math.sin(ph * math.pi + q); g.line([(x + (14 if q else -14) * s, y - 110 * s), (x + 60 * a * s, y - 52 * s), (x + (80 * a - 20) * s, y - max(0, math.cos(ph * math.pi + q)) * 36 * s), (x + (80 * a + 14) * s, y - max(0, math.cos(ph * math.pi + q)) * 36 * s)], 13 * s, corner=8)
    sonne(g, x, y - (190 + 10 * abs(math.sin(ph * math.pi))) * s, 88 * s, t * .6, **k)
def schluck(g, t, d, txt="GULP"):                                            # Maul schnappt zu, Beule wandert
    k = c01(t / .1); b = math.exp(-7 * max(0, t - .1)); g.halo = (CX, 760, 800, 58); g.cam(lerp(1.05, 1.14, t / d) + .08 * b, CX, CY + 30, 2 * b * math.sin(t * 50)); g.ground(); monster(g, CX, GY, 1.28 * (1 + .05 * b), 1 - k, brauen=1, look=(.3 * math.sin(t * 6), .5), breit=1 + .12 * b)
    funken(g, CX, 910, t - .08, 460, 18); q = back(c01((t - .06) / .16)); g.push(CX, 330, -5, max(.01, q)); g.box(0, 0, 540, 170, 26, 250, 0); g.text(txt, 0, 46, 128, 0); g.pop()

# ---------- 1 Hook: nur noch Beine schauen aus dem Maul ----------
def eaten(g, t, d, w):                                     # du krallst dich fest, sie zieht dich rein
    j = W_(w, 3, d, .55); T = t - j; z = math.sin(t * 19); b = math.exp(-6 * T) if T > 0 else 0; g.halo = (CX, 760, 800, 66); g.cam(lerp(1.02, 1.12, ss(t / d)) + .05 * b, CX, CY + 40, .8 * z); g.ground()
    mx, my = monster(g, CX, GY, 1.14, .82 + .14 * abs(math.sin(t * 8)), look=(.15 * z, 1), brauen=2, t=t); k = ss(T / .35) if T > 0 else 0; hy = my + 96 - 80 * k + 5 * z; R = lerp(104, 82, k); H = GY - 30 - 110 * k
    for q in (-1, 1): X = CX + q * 300; [g.line([(X + i * 24, GY + 30), (X + i * 24, H)], 7, 170) for i in (-1, 0, 1)] if k > 0 else None; P_ = [(CX + q * 40, my + 20), (CX + q * 215, my + 70 - 40 * k), (X, H)]; g.line(P_, 34, 0, corner=30); g.line(P_, 21, corner=30); [g.line([(X, H), (X + i * 24, H + 34)], 11) for i in (-1, 0, 1)]
    g.circ(CX, hy, R, 0, 18); [g.oval(CX + q * R * .36, hy - R * .24, 13, 21, 255, 0) for q in (-1, 1)]; [g.line([(CX + q * R * .62, hy - R * .5), (CX + q * R * .2, hy - R * .74)], 9) for q in (-1, 1)]; g.oval(CX, hy + R * .42, R * .26, R * (.3 + .06 * z), 255, 0)
    q = back(c01((t + .12) / .14)); g.push(230, 300, -7, max(.01, q) * (1 + .05 * z)); g.box(0, 0, 330, 150, 26, 250, 0); g.text("HELP!", 0, 40, 104, 0); g.pop()
# ---------- was sie frisst ----------
def shoes(g, t, d, w):                                     # Zunge holt sich die Turnschuhe
    j = W_(w, 4, d, .6); k = in2(c01((t - j * .5) / (d - j * .5 - .05))); g.halo = (400, 800, 780, 56); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY + 40); g.ground(); mx, my = monster(g, 350, GY, .95, .75, look=(.9, .8), brauen=1, t=t); X = lerp(850, mx + 60, k); Y = lerp(GY - 20, my + 20, k) - 60 * math.sin(math.pi * k); u = out3(c01(t / (j * .5 + .01)))
    ex = lerp(mx, X, u if k <= 0 else 1); ey = lerp(my + 40, Y - 20, u if k <= 0 else 1); P = [(mx, my + 40), ((mx + ex) / 2, my + 190 * (1 - k) + 24 * math.sin(t * 14), ex, ey)]; g.line(P, 66, 255); g.line(P, 50, 190); s = 1 - .45 * k
    if k < .97: sneaker(g, X, Y, 1.05 * s, -30 * k + 4 * math.sin(t * 20)); sneaker(g, X + 90 * s, Y - 14, 1.05 * s, 16 - 60 * k)
def gym(g, t, d, w):                                       # du winkst ab, Tasche rutscht ins Maul
    j = W_(w, 1, d, .4); T = t - j; g.halo = (CX, 760, 780, 54); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 40); g.ground(); auf = .3 + .7 * ss(t / d); mx, my = monster(g, 710, GY, .95, auf, look=(-.8, .6), brauen=1, t=t); k = in2(c01(T / (d - j)))
    fig(g, 190, GY, 1.3, look=(.5, .3), brow=-1, mouth=0 if T < 0 else -.4, blink=.5, hl=(-50, 140), hr=(110, 20) if T < 0 else (120, -40 + 40 * math.sin(t * 15)), br=1, lean=-6); x = lerp(430, mx, k); y = lerp(GY - 90, my + 10, k) - 70 * math.sin(math.pi * k); tasche(g, x, y, lerp(1, .8, k), 200 * k)
def gulp(g, t, d, w): schluck(g, t, d, "CHOMP")
def friends(g, t, d, w):                                   # drei Freunde winken - vor dem offenen Maul
    j = W_(w, 4, d, .6); g.halo = (CX, 760, 800, 58); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 40); g.ground(); mx, my = monster(g, CX, GY, 1.22, .35 + .65 * ss(t / (j + .1)), look=(0, .9), brauen=1, t=t)
    for i, (x, h) in enumerate(((290, 'pony'), (540, 'cap'), (790, 'bun'))): a = math.sin(t * 13 + i); fig(g, x, GY + 40 - 26 * abs(math.sin(t * 8 + i)), .92, hair=h, look=(0, -.2), brow=1, mouth=1.8, hl=(-60, 110), hr=(70 + 14 * a, -120), br=1, shadow=False)
def chat(g, t, d, w):                                      # Nachrichten: sie fragen, du sagst ab
    j = W_(w, 3, d, .5); T = t - j; g.halo = (CX, 700, 780, 54); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20, 1.2); g.push(CX, 720, -3); g.box(0, 0, 680, 940, 70, 8, 16); g.box(0, -420, 170, 24, 12, 230, 0)
    k = back(c01((t + .1) / .16)); g.push(-70, -230, 0, max(.01, k)); g.box(0, 0, 470, 230, 44, 40, 9); g.text("You coming", 0, -14, 68); g.text("out?", 0, 66, 68); g.pop(); [g.push(-250 + i * 74, -70, 0, back(c01((t - .25 - i * .1) / .15)) + .01) or (gesicht(g, 0, 0, .1) if 0 else g.circ(0, 0, 32, 250, 0)) or gesicht(g, 0, 0, .55, mund=1.4) or g.pop() for i in range(3)]
    if T > 0: g.push(70, 90, 0, back(c01(T / .16))); g.box(0, 0, 470, 150, 44, 250, 0); g.text("ugh, next time", 0, 20, 56, 0); g.pop()
    if T > .3: g.push(70, 270, 0, back(c01((T - .3) / .16))); g.box(0, 0, 470, 150, 44, 250, 0); g.text("next time x 14", 0, 20, 56, 0); g.pop()
    g.pop()
def gulp2(g, t, d, w): schluck(g, t, d, "*BURP*")
def idea(g, t, d, w):                                      # Gluehbirne wird vom Kopf gepflueckt
    j = W_(w, 3, d, .6); k = in2(c01((t - j * .5) / (d * .92 - j * .5))); g.halo = (CX, 640, 800, 58); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 30); g.ground(); mx, my = monster(g, 720, GY, 1.05, .8, look=(-.9, -.2), brauen=1, t=t); f = fig(g, 210, GY, 1.3, look=(.7, -.6), brow=2, mouth=(12, 14), hl=(-60, 120), hr=(130, -90), br=1); x0, y0 = f['head'][0], f['head'][1] - 210; x, y = lerp(x0, mx, k), lerp(y0, my, k) - 0 * math.sin(math.pi * k); birne(g, x, y, 1.4 - .6 * k, 70 * k, 1, t)
def saturday(g, t, d, w):                                  # Kalender, alle Samstage herausgebissen
    g.halo = (CX, 700, 800, 56); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY + 20, -1); g.box(CX, 680, 860, 800, 30, 12, 15); g.box(CX, 340, 860, 120, 30, 246, 0); n = c01(t / (d * .7)) * 4
    for c, L in enumerate("MTWTFSS"): g.text(L, 176 + c * 121, 366, 72, 0)
    for r in range(4):
        for c in range(7):
            x, y = 176 + c * 121, 490 + r * 160
            if c == 5:
                if n > r: g.circ(x, y, 62, 0, 0); [g.circ(x + 56 * math.cos(a), y + 56 * math.sin(a), 20, 0, 8) for a in np.arange(0, 6.2, .7)]; g.circ(x, y, 54, 0, 0); funken(g, x, y, (n - r) * d * .175, 90, 8)
                else: g.box(x, y, 100, 126, 14, 250, 0); g.text(str(r * 7 + 6), x, y + 20, 56, 0)
            else: g.text(str(r * 7 + c + 1), x, y + 20, 54, 150)
    r = min(3, int(n)); u = n - int(n) if n < 4 else 1; g.push(781, 490 + r * 160, 0, .8); o = 60 * abs(math.cos(u * math.pi)); [g.fill([(-95, q * (18 + o)), (95, q * (18 + o)), (95, q * (90 + o)), (-95, q * (90 + o))], 30, w=10, corner=16) or [g.fill([(-80 + i * 40, q * (18 + o)), (-40 + i * 40, q * (18 + o)), (-60 + i * 40, q * (o - 14))], 250) for i in range(4)] for q in (-1, 1)] if n < 4 else None; g.pop()
def mood(g, t, d, w):                                      # die kleine Sonne haelt sich am Zahn fest, dann weg
    j = W_(w, 2, d, .5); T = t - j; k = in2(c01(T / (d - j - .02))); z = math.sin(t * 34) * 7; g.halo = (CX, 700, 780, 50 * (1 - .7 * k)); g.cam(lerp(1.05, 1.16, ss(t / d)), CX, CY + 60); g.ground(); mx, my = monster(g, CX, GY, 1.22, lerp(1, .5, k), look=(0, 1), brauen=2, t=t); R = 92 * (1 - .75 * k)
    if k < .97: sonne(g, CX + z, my - 10 + 40 * k, R, t, mund=(13, 15), look=(0, -.8)); [g.line([(CX + z + q * R * .8, my - 30), (CX + q * 190, my - 60 - 70 * (1 - k))], 13) for q in (-1, 1)]

# ---------- im Bauch ----------
def bauch(g, t, z=0.):
    for i in range(5): a = .5 + .5 * math.sin(t * 2.2 + i); g.oval(CX, 760, 470 + i * 60, 400 + i * 62 + 10 * a, None, 12 if i == 0 else 7, 255 if i == 0 else 120, 1 - i * .17)
def dark(g, t, d, w):                                      # innen: du, Handylicht, alles schwimmt herum
    g.halo = (CX, 860, 620, 40); g.cam(lerp(1.16, 1.0, ss(t / d)), CX, CY + 20, 1.5 * math.sin(t * .9)); bauch(g, t); u = lambda i: 16 * math.sin(t * 1.6 + i * 1.7)
    sneaker(g, 250, 640 + u(0), .72, -18 + u(1)); tasche(g, 800, 640 + u(2), .62, 12 + u(3)); birne(g, 540, 500 + u(4), .85, 14 + u(5), 0, t); g.push(330, 480 + u(6), -10, .8); g.box(0, 0, 130, 140, 14, 246, 0); g.text("SAT", 0, 18, 54, 0); g.pop()
    g.push(760, 470 + u(1), 8, .8); g.box(0, 0, 230, 110, 34, 60, 8); g.text("next time", 0, 16, 44); g.pop()
    ps = c01(1 - (t / d)); g.glow(620, 880, 330, 255, .5); g.line([(250, 1090), (400, 1106, 560, 1096), (700, 1086, 830, 1090)], 12, 200); g.line([(360, 1040), (560, 1052), (680, 950), (770, 1066), (812, 1066)], 21, corner=18); g.circ(310, 1000, 68, 0, 15); [g.oval(318 + q * 22, 992, 7, 5, 255, 0) for q in (-1, 1)]; g.line([(300, 1030), (322, 1022, 342, 1030)], 7); g.line([(400, 1042), (500, 960), (560, 920)], 17, corner=14); g.push(584, 890, 18); g.box(0, 0, 74, 128, 14, 250, 0); g.pop()
def crap(g, t, d, w):                                      # Gesicht ganz nah, eigene Regenwolke
    j = W_(w, 2, d, .5); g.halo = (CX, 700, 700, 34); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); bauch(g, t); f = fig(g, CX, GY + 130, 1.6, look=(.1, .5), brow=3, mouth=-1.2, blink=.7, hl=(-60, 150), hr=(60, 150), shadow=False, tilt=6); traenen(g, f, 1.5, t, 2) if t > j else None
    x, y = f['head'][0], f['head'][1] - 270; g.push(x, y + 8 * math.sin(t * 3), 0, 1.1); [g.circ(X, Y, R, 90, 0) for X, Y, R in ((-130, 20, 70), (-40, -26, 92), (80, -16, 84), (150, 24, 62))]; g.box(10, 48, 380, 80, 40, 90, 0); g.pop(); r = np.random.RandomState(4)
    for i in range(16): X, p, v = r.uniform(-180, 200), r.uniform(0, 1), r.uniform(1.6, 2.2); q = (p + t * v) % 1; g.line([(x + X, y + 110 + 90 * q), (x + X - 8, y + 140 + 90 * q)], 6, 220)

# ---------- warten ----------
def schild(g, x, txt1, txt2, y=560, s=1.): g.line([(x, GY), (x, y)], 17); g.push(x, y, 0, s); g.box(0, -60, 420, 200, 22, 250, 0); g.text(txt1, 0, -84, 50, 0); g.text(txt2, 0, -4, 74, 0); g.pop()
def lazy(g, t, d, w):                                      # Stempel LAZY wird von der Stirn gerissen
    j = W_(w, 2, d, .5); T = t - j; g.halo = (CX, 700, 780, 56); g.cam(lerp(1.0, 1.14, ss(t / d)) + .05 * math.exp(-6 * abs(T)), CX, CY); g.ground(); k = out3(c01(T / .4)) if T > 0 else 0; f = greif(g, CX, GY, 1.6, (CX + 190 + 300 * k, 470 - 120 * k), look=(.2, -.4) if T < 0 else (.7, -.4), brow=2 if T < 0 else 0, mouth=-.8 if T < 0 else 1., hl=(-70, 140), br=1); x, y = f['head'][0], f['head'][1] - 60; g.push(lerp(x, 790, k), lerp(y, 330, k), -4 + 40 * k); g.box(0, 0, 320, 130, 12, 250, 0); g.text("LAZY", 0, 38, 104, 0); g.line([(-140, 0), (140, 0)], 14, 0, k=c01(T / .15)) if T > 0 else None; g.pop(); funken(g, x, y, T, 230, 12)
def waiting(g, t, d, w):                                   # Haltestelle, Spinnweben
    g.halo = (600, 700, 760, 48); g.cam(lerp(1.0, 1.08, ss(t / d)), CX, CY + 20); g.ground(); g.line([(180, GY), (180, 480), (900, 480)], 15); g.line([(860, 480), (860, GY)], 15); g.box(530, 470, 800, 40, 16, 14, 13); g.line([(330, GY - 170), (760, GY - 170)], 17); [g.line([(x, GY - 170), (x, GY)], 12) for x in (360, 730)]; a = c01(t / d * 1.4); g.push(); g.al = a; netz(g, 188, 494, 190, 1, 1); netz(g, 852, 494, 150, -1, 1); g.al = 1; g.pop()
    fig(g, 540, GY - 170, 1.25, sit=True, crouch=222, fl=(-40, 170), fr=(50, 170), look=(.7 * math.sin(t * 2.4), 0), brow=1, mouth=-.2, hl=(-46, 130), hr=(46, 130), shadow=False); clock(g, 720, 640, 74, t * 3)
def sign(g, t, d, w):                                      # Bus namens MOTIVATION: verspaetet
    j = W_(w, 2, d, .5); T = t - j; g.halo = (CX, 620, 780, 56); g.cam(lerp(1.12, 1.0, out3(t / d)), CX, CY - 40); g.box(CX, 620, 900, 520, 24, 10, 16); g.text("NEXT ARRIVAL", CX, 470, 72, 170); g.line([(140, 510), (940, 510)], 6, 130); g.text("MOTIVATION", CX, 640, 124); b = int(t * 5) % 2 or T > 0
    g.push(CX, 780, 0, back(c01(T / .15)) if T > 0 else 1); g.text("DELAYED" if T > 0 else ". . .", 0, 24, 118, 255 if b else 90) if T <= 0 else (g.box(0, -16, 600, 150, 16, 250, 0), g.text("DELAYED", 0, 26, 118, 0)); g.pop(); [g.line([(x, 880), (x, 1180)], 18) for x in (300, 780)]; g.ground()
def before(g, t, d, w):                                    # Startlinie: Platz neben dir ist leer
    j = W_(w, 3, d, .4); T = t - j; g.halo = (CX, 760, 780, 50); g.cam(lerp(1.0, 1.08, ss(t / d)), CX, CY + 20); g.ground(); g.line([(CX, 380), (CX, GY)], 6, 90, dash=(26, 22)); fig(g, 280, GY, 1.35, look=(.9, .1), brow=2, mouth=-.5, hl=(-50, 130), hr=(66, 40 + 10 * math.sin(t * 9)), br=1); q = .5 + .5 * math.sin(t * 5); g.circ(790, 720, 100, None, 9, 255, .35 + .4 * q, dash=(24, 20)); [g.line([(790 + 128 * math.cos(a), 720 + 128 * math.sin(a)), (790 + 164 * math.cos(a), 720 + 164 * math.sin(a))], 8, 255, .35 + .4 * q) for a in np.arange(0, 6.2, .6283)]; g.text("?", 790, 760, 120, 255, .5 + .4 * q)
    x = lerp(620, 1000, (t * .7) % 1); g.circ(x, GY - 30, 32, None, 7); [g.line([(x, GY - 30), (x + 30 * math.cos(a + t * 8), GY - 30 + 30 * math.sin(a + t * 8))], 5) for a in np.arange(0, 6.2, 1.05)]
    if T > 0: g.push(770, 450, 5, back(c01(T / .15))); g.box(0, 0, 440, 130, 20, 250, 0); g.text("NO-SHOW", 0, 26, 74, 0); g.pop()
def after(g, t, d, w):                                     # du laeufst schon, die Laune hetzt hinterher
    g.halo = (CX, 760, 800, 64); g.cam(lerp(1.0, 1.08, ss(t / d)), CX, CY + 20); g.ground(); [g.line([((x - t * 620) % 1400 - 160, GY + 34), ((x - t * 620) % 1400 - 40, GY + 34)], 9, 160) for x in range(0, 1400, 200)]; fig(g, 780, GY, 1.3, walk=t * 5, look=(.6, 0), brow=0, mouth=.4, lean=8); x = lerp(-120, 390, out3(t / d)); laune(g, x, GY, 1.15, t, mund=(14, 15), look=(.8, 0)); [g.circ(x - 100 - 50 * ((t * 2 + i / 3) % 1), GY - 250 - 60 * ((t * 2 + i / 3) % 1), 9, 240, 0, a=1 - (t * 2 + i / 3) % 1) for i in range(3)]
    k = back(c01((t - W_(w, 3, d, .4)) / .15)); g.push(560, 400, -4, max(.01, k)); g.box(0, 0, 470, 150, 24, 250, 0); g.text("+10 MIN", 0, 40, 106, 0); g.pop()
def late(g, t, d, w):                                      # stuetzt sich ab, Kaffee in der Hand
    g.halo = (CX, 780, 780, 64); b = math.exp(-7 * t); g.cam(lerp(1.04, 1.14, ss(t / d)) + .06 * b, CX, CY + 30); g.ground(); z = abs(math.sin(t * 6)); y = 850 + 14 * z; sonne(g, CX, y, 190, t * .4, mund=(13, 9 + 6 * z), look=(.2, .1), blink=.7); [g.line([(CX + q * 70, y + 180), (CX + q * 84, GY - 60), (CX + q * 76, GY), (CX + q * 130, GY)], 19, corner=12) for q in (-1, 1)]
    g.line([(CX - 180, y + 40), (CX - 260, y + 130), (CX - 300, y + 40)], 19, corner=14); g.push(CX - 300, y, -6); g.fill([(-46, -76), (46, -76), (34, 60), (-34, 60)], 250, corner=6); g.box(0, -86, 108, 26, 8, 150, 0); g.pop(); g.line([(CX + 180, y + 40), (CX + 270, y - 10), (CX + 300 + 10 * math.sin(t * 14), y - 110)], 19, corner=14)
    k = back(c01((t + .06) / .14)); bubble(g, CX + 40, 400, 700, 170, k, tail=(-40, 170)); g.text("sorry, traffic", CX + 40, 424, 86, a=c01(k)); [g.circ(CX + q * 230, 640 + 200 * ((t * 1.3 + (q > 0) * .5) % 1), 13, 240, 0, a=1 - (t * 1.3 + (q > 0) * .5) % 1) for q in (-1, 1)]

# ---------- raus ----------
def burst(g, t, d, w):                                     # Faust durch die Lehne, du springst raus
    j = W_(w, 2, d, .45); T = t - j; b = math.exp(-5 * T) if T > 0 else 0; g.halo = (CX, 660, 860, 60 + 26 * b); g.cam(lerp(1.0, 1.06, t / d) + .1 * b, CX, CY + 10, 3 * b * math.sin(t * 48)); g.ground(); z = 8 * math.sin(t * 60) if T < 0 else 0
    if T < 0: monster(g, CX + z, GY, 1.3, .05 + .12 * abs(math.sin(t * 22)), look=(z * .1, -.4), brauen=-1, t=t)
    else:
        k = out3(c01(T / .3)); monster(g, lerp(CX, 330, k), GY, lerp(1.3, .84, k), 1, look=(1, -.6), brauen=-1.2, t=t); u = c01(T / max(.3, d - j)); fig(g, lerp(CX, 800, out3(u)), GY - 40 - 260 * math.sin(math.pi * (.25 + .62 * u)), 1.35, look=(.2, 0), brow=0, mouth=(17, 16), hl=(-130, -120), hr=(130, -120), bl=-1, br=1, fl=-90, fr=90, flu=50, fru=50, shadow=False, lean=8); r = np.random.RandomState(2)
        for i in range(16): vx, vy = r.uniform(-900, 900), r.uniform(-1300, -500); x, y = CX + vx * T, 700 + vy * T + 1500 * T * T; g.push(x, y, 400 * T + i * 30); g.box(0, 0, 60, 34, 14, 230, 0); g.pop()
        funken(g, CX, 740, T, 480, 20)
def lift(g, t, d, w):                                      # winzige Hantel, zittert, trotzdem
    z = math.sin(t * 42) * 9; g.halo = (CX, 640, 800, 58); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY + 20); g.ground(); h = -180 + 8 * math.sin(t * 9); f = fig(g, CX, GY, 1.4, look=(0, -.5), brow=3, mouth=(15, 8 + abs(z) * .5), hl=(-84, h + z), hr=(84, h - z), bl=-1, br=1, fl=-70, fr=70, crouch=20 + abs(z)); a, b = f['hl'], f['hr']; g.line([(a[0] - 190, a[1] + z * 2), a, b, (b[0] + 190, b[1] - z * 2)], 17); [g.box(p[0] + q * o, p[1] + q * -2 * z * .8, 34, hh, 12, 250, 0) for p, q in ((a, -1), (b, 1)) for o, hh in ((130, 190), (174, 130))]; [g.circ(f['head'][0] + q * (80 + 60 * ((t * 2 + i * .5) % 1)), f['head'][1] - 30 + 90 * ((t * 2 + i * .5) % 1), 9, 240, 0) for q in (-1, 1) for i in range(2)]
    g.push(800, 960, 7, back(c01((t - .1) / .15)) + .01); g.box(0, 0, 250, 104, 16, 0, 9); g.text("REP 1", 0, 24, 66); g.pop()
def party(g, t, d, w):                                     # grauenhaftes Hemd, alle feiern
    j = W_(w, 6, d, .65); z = abs(math.sin(t * 8)); g.halo = (CX, 640, 840, 64); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); g.push(0, -110); g.circ(CX, 330, 84, 230, 0); g.line([(CX, 60), (CX, 246)], 8); [g.line([(CX - 80, 330 + q), (CX + 80, 330 + q)], 5, 90) for q in (-40, 0, 40)]; [g.line([(CX + q, 254), (CX + q, 406)], 5, 90) for q in (-40, 0, 40)]; g.pop(); [g.beam(CX, 220, 20, CX + 700 * math.sin(t * 1.5 + i * 1.6), GY, 240, .2) for i in range(4)]
    for i, (x, h) in enumerate(((140, 'pony'), (940, 'cap'))): fig(g, x, GY - 30 * abs(math.sin(t * 8 + i)), 1.05, hair=h, look=(.5 - i, 0), brow=1, mouth=1.8, hl=(-90, -90 + 60 * z), hr=(90, -30 - 60 * z), bl=-1, br=1, shadow=False)
    s = 1.3; f = fig(g, CX, GY - 16 * z, s, wear='shirt', look=(0, .1), brow=1, mouth=1.8, hl=(-120, -60 - 40 * z), hr=(120, -100 + 40 * z), bl=-1, br=1); hx, hy = f['hip']
    for i, (x, y) in enumerate(((-44, -170), (44, -140), (-40, -60), (46, -34), (4, -104), (-6, 10))): g.push(hx + x, hy + y, 20 * i, .8); [g.oval(17 * math.cos(a), 17 * math.sin(a), 13, 13, 60, 0) for a in np.arange(0, 6.2, 1.257)]; g.circ(0, 0, 9, 250, 0); g.pop()
def hi(g, t, d, w):                                        # Knie schlottern, "h-h-hi" wackelt
    j = W_(w, 1, d, .25); z = math.sin(t * 46); g.halo = (CX, 700, 780, 58); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); f = fig(g, 260 + 3 * z, GY, 1.35, look=(.8, 0), brow=2.5, mouth=(11, 8 + 3 * z), hl=(-60, 120 + 5 * z), hr=(104 + 8 * z, -60), br=1, fl=-36 + 7 * z, fr=36 + 7 * z, crouch=12); k = c01((t - W_(w, 4, d, .5) - .3) / .3); fig(g, 830, GY, 1.3, flip=True, hair='bun', look=(.7, 0), brow=1, mouth=.4 + 1.6 * k, hl=(-50, 140), hr=(lerp(56, 100, k), lerp(140, -70 + 16 * math.sin(t * 14), k)), br=1 if k > .5 else -1)
    if t > j - .05: q = back(c01((t - j + .05) / .15)); g.push(500, 310 + 4 * z, 3 * z, max(.01, q)); bubble(g, 0, 0, 440, 170, 1, tail=(-130, 170)); [g.text(c, -120 + i * 60, 30 + 9 * math.sin(t * 40 + i * 2), 92) for i, c in enumerate("h-h-hi")]; g.pop()
    if k > 0: herz(g, 560, 660 - 60 * k, 40 * back(k))
def start(g, t, d, w):                                     # Treppe baut sich erst unter dem Fuss
    k = t / d * 4.6; X = lambda i: 110 + i * 190; Y = lambda i: GY - 10 - i * 118; g.halo = (CX, 640, 800, 58); g.cam(1.03, CX, CY + 10); n = int(k); u = ss(c01((k - n) * 1.5))
    for i in range(6): e = back(c01((k - i + .75) / .5)) if k > i - .75 else 0; g.box(X(i), Y(i) + 40 + 160 * (1 - e), 180, 60, 12, 246 if i <= k else 60, 0, a=c01(e)) if e > 0 else None
    p = min(4.6, n + u); x = lerp(X(n), X(min(5, n + 1)), u); y = lerp(Y(n), Y(min(5, n + 1)), u) - 50 * math.sin(math.pi * u); fig(g, x, y + 8, .98, look=(.7, -.4), brow=2, mouth=(9, 9), hl=(-100, 10 - 30 * math.sin(t * 12)), hr=(100, 10 + 30 * math.sin(t * 12)), bl=-1, br=1, fl=-26 - 30 * math.sin(math.pi * u), fr=26 + 30 * math.sin(math.pi * u), fru=60 * math.sin(math.pi * u), shadow=False); [g.text("?", qx, qy + 14 * math.sin(t * 4 + qx), qs, 190) for qx, qy, qs in ((400, 340, 130), (230, 520, 90), (620, 270, 80))]

# ---------- da ist es ----------
def look(g, t, d, w):                                      # die Laune holt dich ein und springt dir auf die Schultern
    k = c01(t / (d * .7)); g.halo = (CX, 660, 820, 70); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 10); g.ground(); f = fig(g, 600, GY, 1.4, look=(-.7, -.4) if k < 1 else (0, -.8), brow=2 if k < 1 else 1, mouth=.4 if k < 1 else (15, 15), hl=(-60, 130) if k < 1 else (-110, -120), hr=(60, 130) if k < 1 else (110, -120), bl=1 if k < 1 else -1, br=-1 if k < 1 else 1); hx, hy = f['head']; x = lerp(-60, hx, k); y = lerp(GY, hy - 60, in2(k)) - 330 * math.sin(math.pi * k) ** 1.5; laune(g, x, y, lerp(1.0, .9, k), t, ph=t * 5 if k < .9 else 0, mund=1.8); funken(g, hx, hy - 220, t - d * .7, 260, 14)
def laugh(g, t, d, w):                                     # mit Freunden, Bauch halten vor Lachen
    z = abs(math.sin(t * 11)); g.halo = (CX, 660, 860, 76); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); sonne(g, CX, 270 + 14 * z, 78, t, mund=2)
    for i, (x, h) in enumerate(((190, 'pony'), (890, 'cap'))): fig(g, x, GY, 1.2, flip=i == 1, hair=h, look=(.6, .1), brow=1, mouth=(15, 9 + 8 * z), lean=12 * z, hl=(-46, 90), hr=(170, -20), br=1, blink=.3)
    fig(g, CX, GY, 1.4, look=(0, -.3), brow=1, mouth=(20, 11 + 10 * z), blink=.15, lean=-10 + 12 * z, hl=(-24, 100), hr=(24, 110), bl=1, br=-1); [g.push(x, y - 60 * ((t + o) % 1), r) or g.text("HA", 0, 0, 76, 255, a=1 - (t + o) % 1) or g.pop() for x, y, r, o in ((300, 470, -12, 0), (790, 480, 12, .5), (130, 540, -8, .3), (950, 550, 9, .8))]
def luck(g, t, d, w):                                      # Kleeblatt wird weggeschnippt
    j = W_(w, 2, d, .5); T = t - j; k = out3(c01(T / .4)) if T > 0 else 0; g.halo = (CX, 700, 780, 54); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); f = fig(g, 340, GY, 1.4, look=(.8, -.1), brow=-1 if T > 0 else 1, mouth=.6, hl=(-60, 140), hr=(120, -40) if T < 0 else (165, -50), br=1); x, y = lerp(660, 1300, k), 690 - 260 * k; g.push(x, y, 500 * k, 1.5); g.line([(0, 0), (10, 90, 40, 150)], 13); [g.push(0, 0, a) or herz(g, 0, -66, 48) or g.pop() for a in (0, 90, 180, 270)]; g.pop(); funken(g, 600, 700, T, 200, 12)
    if T > 0: g.push(700, 420, -5, back(c01(T / .15))); g.box(0, 0, 510, 140, 20, 250, 0); g.text("NOT LUCK", 0, 30, 82, 0); g.pop()
def up(g, t, d, w):                                        # vom Sitzen in den Stand, Kamera steigt mit
    k = back(c01((t - .06) / .3), 1.2); g.halo = (CX, 620, 860, 60 + 20 * c01(k)); g.cam(1.08, CX, lerp(CY + 170, CY, c01(t / .35))); g.ground(); g.beam(CX, -40, 260, CX, GY, 760, .34 * c01(k)); fig(g, CX, GY, 1.7, look=(0, -.2 * k), brow=0, mouth=1.6 * k, crouch=lerp(150, 0, k), lean=lerp(26, 0, k), hl=(lerp(-60, -70, k), lerp(60, 70, k)), hr=(lerp(90, 70, k), lerp(60, 70, k)), fl=-60, fr=60); [g.line([(CX + q * 260, 980 - 260 * ((t * 1.6 + i / 3) % 1)), (CX + q * 260, 900 - 260 * ((t * 1.6 + i / 3) % 1))], 12, 230, 1 - (t * 1.6 + i / 3) % 1) for q in (-1, 1) for i in range(3)]

# ---------- Schluss ----------
def hungry(g, t, d, w):                                    # Couch klopft auf das Polster, sabbert
    j = W_(w, 4, d, .5); z = math.sin(t * 10); g.halo = (CX, 760, 800, 58); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY + 40); g.ground(); mx, my = monster(g, CX, GY, 1.2, .3 + .2 * abs(math.sin(t * 5)), look=(.9 * math.sin(t * 2.2), 0), brauen=1, t=t, zunge=.55 + .25 * z); [g.circ(CX + q * 190, my + 60 + 260 * ((t * 1.1 + o) % 1), 15, 240, 0, a=1 - ((t * 1.1 + o) % 1) ** 3) for q, o in ((-1, 0), (1, .5))]
    if t > j: k = back(c01((t - j) / .15)); g.push(790, 300, 6, max(.01, k)); g.box(0, 0, 400, 140, 22, 250, 0); g.text("GRRRR", 0 + 4 * z, 36, 104, 0); g.pop()
def starve(g, t, d, w):                                    # duenne Couch, du gehst durch die helle Tuer
    k = c01(t / d); g.halo = (800, 700, 820, 70); g.cam(lerp(1.0, 1.06, ss(k)), CX, CY + 20); g.ground(); tuerr(g, 850, GY, 300, 780, 1.); monster(g, 270, GY, .82, .25 + .1 * abs(math.sin(t * 7)), look=(.9, .1), brauen=-1.4, t=t, duenn=lerp(.3, 1, ss(t / (d * .6)))); fig(g, lerp(560, 850, k), GY, 1.12, walk=t * 3.2, look=(.6, -.1), brow=0, mouth=1.6, v=255 if k < .55 else int(lerp(255, 20, c01((k - .55) / .2))), hr=(70, -90 + 20 * math.sin(t * 14)), shadow=False)

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {"dark": .15, "crap": .12}
WISCH = {"shoes", "chat", "saturday", "after", "party", "start"}
RUHIG = {"dark", "crap", "waiting"}
