"""me022 - The Plant. Szenen: f(g, t, d, w) mit w(i) = Startzeit des i-ten Wortes ab Schnitt (relativ)."""
import math, numpy as np
from leucht import *
from four_percent import funken, greif, herz
from shower_idea import W_
from payday_funeral import gesicht, tuerr, traenen
from last_night_you import bett, imbett, kissen, fenster

SKRIPT = [
 (1, "Your friends | *replaced* you. | With a *plant.*", [("replaced", 0), ("withplant", 4)]),
 (1, "And *honestly?* | The plant | *shows up.*", [("shows", 0)]),
 (1, "You said: *maybe.* | Then you said: | *tired.*", [("maybe", 0), ("tired", 3)]),
 (1, "Then you sent | a *thumbs up* | and stayed in | your *pajamas.*", [("thumb", 0), ("pajama", 6)]),
 (1, "And for ten minutes, | it felt *amazing.*", [("amazing", 0)]),
 (1, "*No* pants. | *No* people.", [("nopants", 0), ("nopeople", 2)]),
 (1, "Then you saw | the *photos.*", [("photos", 0)]),
 (1, "Everybody *laughing.* | And a damn *fern* | wearing *your* hat.", [("laughing", 0), ("fern", 2)]),
 (1, "So now you think | they don't *need* you.", [("need", 0)]),
 (1, "But look *closer.*", [("closer", 0)]),
 (1, "Why would anybody | put *your* hat | on a *plant?*", [("why", 0)]),
 (1, "They weren't | *replacing* you.", [("notrep", 0)]),
 (1, "They were saving | your *seat.*", [("seat", 0)]),
 (1, "So go *tired.* | Go *awkward.* | Go for *one* hour.", [("gotired", 0), ("awkward", 3), ("hour", 5)]),
 (1, "You don't have to | be *fun.*", [("fun", 0)]),
 (1, "You just have to | *beat* a plant.", [("beat", 0)]),
 (1, "So *knock.*", [("knock", 0)]),
 (1, "And give the fern | its *night off.*", [("nightoff", 0)]),
]

# ---------- Bausteine ----------
def hut(g, x, y, s=1., r=0):
    """deine Muetze: helle Kappe mit Schirm und Stern; (x, y) = Mitte Unterkante"""
    g.push(x, y, r, s); g.fill([(-62, 0), (-62, -76, 0, -78), (62, -76, 62, 0)], 252); g.fill([(40, -16), (120, -14, 128, 6), (60, 4), (30, 0)], 252, corner=6); g.line([(-60, 0), (62, 0)], 8, 120); star(g, 0, -34, 26, v=0); g.pop()
def farn(g, x, y=GY, s=1., t=0., kappe=True, wild=1., look=(0, 0), blink=1., lean=0., maske=False, wuchs=1.):
    """Topffarn mit regungslosem Gesicht; (x, y) = Topfboden Mitte. Rueckgabe: Kopfpunkt der Kappe (Welt)"""
    g.push(x, y, lean, s)
    for i, a in enumerate((-78, -56, -34, -13, 13, 34, 56, 78)):
        L = (250 + (i % 3) * 26) * wuchs; a = math.radians(a + 4 * wild * math.sin(t * 5 + i * 1.3)); q = 1 if a > 0 else -1; ex, ey = L * math.sin(a) * 1.02, -180 - L * math.cos(a) * .92 + 74 * abs(math.sin(a)); mx, my = L * .5 * math.sin(a), -180 - L * .82 * math.cos(a) - 24
        g.line([(0, -170), (mx, my, ex, ey)], 9)
        for k in np.linspace(.22, .96, 8):
            X = 2 * (1 - k) * k * mx + k * k * ex; Y = (1 - k) ** 2 * -170 + 2 * (1 - k) * k * my + k * k * ey; dx = 2 * (1 - k) * mx + 2 * k * (ex - mx); dy = 2 * (1 - k) * (my + 170) + 2 * k * (ey - my); n = math.hypot(dx, dy) or 1; dx, dy = dx / n, dy / n; l = 38 * (1.15 - k * .75)
            for e in (-1, 1): g.line([(X, Y), (X + (dx * .5 - dy * e) * l, Y + (dy * .5 + dx * e) * l)], 9, 215)
    g.fill([(-104, -180), (104, -180), (78, 0), (-78, 0)], 250, corner=8); g.box(0, -178, 236, 44, 10, 250, 0); g.line([(-112, -154), (112, -154)], 6, 120)
    if maske: g.box(0, -96, 150, 46, 22, 40, 0); g.line([(-90, -104), (90, -104)], 7, 40); g.line([(-20, -42), (0, -34, 20, -42)], 7, 0)
    else: [g.oval(q * 32 + look[0] * 12, -98 + look[1] * 8, 9, 14 * blink + 1.5, 0, 0) for q in (-1, 1)]; g.line([(-20 + look[0] * 12, -58), (20 + look[0] * 12, -58)], 8, 0)
    if kappe: hut(g, 0, -300 * wuchs - 20, 1.35, -7 + 3 * wild * math.sin(t * 5))
    g.pop()
def du(g, x, y=GY, s=1.3, **k): return fig(g, x, y, s, hair='kid', **k)
def pyjama(g, f, s, flip=1):                                               # gestreiftes Oberteil ueber dem Rumpf
    (hx, hy), (sx, sy) = f['hip'], f['sh']; W0 = 46 * s
    P = [(sx - W0, sy - 2), (sx + W0, sy - 2), (hx + W0 * 1.1, hy + 26 * s), (hx - W0 * 1.1, hy + 26 * s)]; g.fill(P, 60, w=8 * s, corner=16 * s)
    for i in range(1, 6): q = i / 6; X, Y = lerp(sx, hx, q), lerp(sy, hy + 26 * s, q); g.line([(X - W0 * .92, Y), (X + W0 * .92, Y)], 9 * s, 215)
def schild(g, x, y, txt, size=70, r=0, k=1., b=None):
    if k > 0: g.push(x, y, r, k); g.box(0, 0, b or g.tw(txt, size) + size * 1.1, size * 1.75, 18, 250, 0); g.text(txt, 0, size * .36, size, 0); g.pop()
def freund(g, i, x, y=GY, s=1.2, **k): return fig(g, x, y, s, hair=('pony', 'cap', 'bun')[i] if i != 1 else None, wear=(None, 'hoodie', None)[i], **k)
def polaroid(g, x, y, s, r, inhalt=None):
    g.push(x, y, r, s); g.box(0, 0, 560, 640, 14, 250, 0); g.box(0, -40, 490, 480, 6, 14, 0)
    if inhalt: g.c.save(); g.c.clipPath(g.path([(-245, -280), (245, -280), (245, 200), (-245, 200)], True), doAntiAlias=True); inhalt(); g.c.restore()
    g.pop()
def runde(g, t, s=.66, lach=1.):                                           # Gruppenbild im Rahmen (0,0 = Bildmitte)
    z = abs(math.sin(t * 9)); [freund(g, i, x, 215 - 8 * z * lach, s, look=(.4 * q, .1), brow=1, mouth=2.4, hl=(-90, -60), hr=(90, -60), bl=-1, br=1, shadow=False, blink=.35) for i, x, q in ((0, -165, 1), (2, 165, -1))]; farn(g, 0, 215, s * 1.18, t, lean=0)
def tisch(g, x, y, b, h=230): g.line([(x - b * .36, y - h), (x - b * .4, y)], 13); g.line([(x + b * .36, y - h), (x + b * .4, y)], 13); g.box(x, y - h, b, 34, 12, 250, 0)
def becher(g, x, y, s=1.): g.push(x, y, 0, s); g.fill([(-30, 0), (-36, -90), (36, -90), (30, 0)], 60, w=8); g.pop()

# ---------- 1 Hook ----------
def replaced(g, t, d, w):                                  # sie knutschen einen Farn, du klebst schreiend an der Scheibe
    z = math.sin(t * 9); y = math.sin(t * 34); g.halo = (400, 660, 820, 70); g.cam(lerp(1.0, 1.05, ss(t / d)), CX + 40 * ss(t / d), CY + 10, .4 * y); g.ground(); farn(g, 360, GY, 1.25, t, lean=3 * z)
    freund(g, 0, 130, GY - 10 * abs(z), 1.12, look=(.8, 0), brow=1, mouth=2, hl=(90, -10), hr=(150, 40), bl=-1, br=1, lean=5 + 2 * z, blink=.25); freund(g, 2, 590, GY - 10 * abs(z), 1.12, flip=True, look=(.8, 0), brow=1, mouth=2, hl=(90, -10), hr=(150, 40), bl=-1, br=1, lean=5 - 2 * z, blink=.25)
    g.box(900, 640, 300, 660, 10, 10, 18); x, yy = 900, 560 + 3 * y; g.line([(x, yy + 110), (x, 960)], 22); g.circ(x, yy, 118, 0, 19); [g.line([(x + q * 14, yy - 116), (x + q * 26, yy - 146)], 9) for q in (-1, 0, 1)]
    [g.oval(x - 14 + q * 40, yy - 18, 17, 27, 255, 0) for q in (-1, 1)]; [g.line([(x - 14 + q * 66, yy - 58), (x - 14 + q * 24, yy - 82)], 10) for q in (-1, 1)]; g.oval(x - 12, yy + 56, 34, 40 + 5 * y, 255, 0)
    for q in (-1, 1): X, Y = x + q * 104, 800 + 4 * y; g.line([(x, 780), (x + q * 80, 900), (X, Y)], 17, corner=16); g.circ(X, Y, 25, 255, 0); [g.line([(X, Y), (X + 44 * math.sin(math.radians(a)), Y - 44 * math.cos(math.radians(a)))], 13) for a in (-38, -13, 13, 38)]
    g.line([(790, 960), (1010, 960)], 9, 150); [herz(g, 360 + q * 170, 330 - 120 * ((t * .9 + o) % 1), 34, 1 - (t * .9 + o) % 1) for q, o in ((-1, 0), (1, .5))]
def withplant(g, t, d, w):                                 # der Farn, ganz gross, mit deinem Namensschild
    k = back(c01((t - .22) / .18)); g.halo = (CX, 700, 820, 68); g.cam(lerp(1.06, 1.18, ss(t / d)), CX, CY + 60); g.ground(); farn(g, CX, GY, 1.95, t, wild=.7, blink=.1 if .55 < t < .65 else 1); schild(g, 800, 1110, "YOU 2.0", 54, -6, k)
def shows(g, t, d, w):                                     # Farn steht puenktlich mit Pizza vor der Tuer
    j = W_(w, 4, d, .7); T = t - j; k = c01(t / .45); hop = 60 * abs(math.sin(math.pi * k * 3)) * (1 - k * .3) if k < 1 else 0; g.halo = (700, 700, 820, 62); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); tuerr(g, 800, GY, 330, 760, 1.); freund(g, 0, 830, GY, 1.2, flip=True, look=(.7, .5), brow=1, mouth=2, hl=(-60, 130), hr=(130, -60 + 16 * math.sin(t * 14)), br=1)
    x = lerp(-120, 350, k); farn(g, x, GY - hop, 1.12, t, lean=6 * math.sin(k * 9) * (1 - k), look=(1, 0)); clock(g, 230, 380, 110, 19 / 12 * 12)
    if T > 0: schild(g, 400, 580, "7:00. ON TIME.", 50, -4, back(c01(T / .16)))
def maybe(g, t, d, w):                                     # Kette vor der Tuer, ein Auge
    k = back(c01((t - W_(w, 2, d, .6)) / .16)); g.halo = (CX, 700, 780, 48); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 10); g.ground(); g.box(700, 740, 520, 880, 8, 20, 15); g.box(480, 740, 110, 880, 4, 0, 8); x = 500 + 6 * math.sin(t * 5); g.oval(x - 26, 560, 13, 22, 255, 0); g.oval(x + 14, 560, 13, 22, 255, 0); g.line([(x - 50, 514), (x + 30, 522)], 9); g.line([(x - 24, 616), (x + 14, 616)], 9)
    g.line([(420, 700), (480, 730 + 5 * math.sin(t * 9), 560, 696)], 13, 235, dash=(16, 14)); g.circ(900, 780, 24, 250, 0); fig(g, 190, GY, 1.15, hair='pony', look=(.8, -.2), brow=2, mouth=.8, hl=(-50, 140), hr=(110, 0), br=1)
    g.push(560, 330, -3, max(.01, k)); bubble(g, 0, 0, 440, 160, 1, tail=(-40, 140)); g.text("maybe", 0, 30, 96); g.pop()
def tired(g, t, d, w):                                     # du als Pfuetze ueber der Sofalehne, haelst Schild hoch
    k = back(c01((t - W_(w, 3, d, .6)) / .16)); z = math.sin(t * 4); g.halo = (CX, 820, 760, 50); g.cam(lerp(1.02, 1.12, ss(t / d)), CX, CY + 60); g.ground(); g.fill([(150, GY - 20), (170, GY - 150, 320, GY - 170), (520, GY - 200, 720, GY - 160), (900, GY - 150, 930, GY - 20), (960, GY, 900, GY), (180, GY), (120, GY, 150, GY - 20)], 250, corner=10); x, y = 330, GY - 150 + 5 * z; g.oval(x, y, 125, 82, 0, 16); [g.line([(x - 30 + i * 30, y - 78), (x - 44 + i * 40, y - 108)], 9) for i in range(3)]
    [g.line([(x - 50 + q * 60 - 20, y - 14), (x - 50 + q * 60 + 20, y - 8)], 9) for q in (0, 1)]; g.oval(x - 10, y + 32, 22, 12 + 4 * z, 255, 0); g.line([(720, GY - 140), (760, 860), (720, 700)], 22, corner=20); schild(g, 700, 600, "TIRED", 124, -6 + 3 * z, max(.01, k)); [g.text("z", 420 - i * 34, 860 - i * 84 + 10 * z, 54 + i * 20, 200) for i in range(3)]
def thumb(g, t, d, w):                                     # riesiger Daumen kracht auf den Tisch der anderen
    j = W_(w, 4, d, .55); k = in2(c01((t - j + .22) / .22)); T = t - j; b = math.exp(-5 * T) if T > 0 else 0; z = b * math.sin(t * 55); g.halo = (CX, 640, 820, 60 + 20 * b); g.cam(1.0 + .06 * t / d + .08 * b, CX, CY + 10, 2.5 * z); g.ground(); f = c01(T / .1)
    [freund(g, i, x, GY, 1.15, flip=x > 540, look=(.4, -.9 if T < 0 else -.4), brow=3, mouth=(10, 9) if T < 0 else (15, 16), hl=(-60, 120) if T < 0 else (-120, -80), hr=(60, 120) if T < 0 else (120, -80), bl=-1 if T > 0 else 1, br=1 if T > 0 else -1) for i, x in ((0, 150), (2, 930))]; tisch(g, CX, GY, 520, 230 - 110 * f)
    y = lerp(-200, GY - 330, k) + (0 if T < 0 else 0); g.push(CX, y, 0, 2.1, 2.1 * (1 - .12 * b)); g.box(10, 20, 220, 170, 50, 252, 0); g.line([(-46, -30), (-58, -110, -44, -170)], 64, 252); [g.line([(30, -26 + i * 40), (118, -26 + i * 40)], 8, 60) for i in range(3)]; g.box(-138, 24, 54, 160, 10, 150, 0); g.pop(); funken(g, CX, GY - 130, T, 480, 18, w=12)
def pajama(g, t, d, w):                                    # Pyjama an, drei Schloesser zu
    g.halo = (CX, 740, 780, 58); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 20); g.ground(); tuerr(g, 830, GY, 330, 780); n = int(c01(t / (d * .75)) * 3.99)
    for i in range(3): y = 560 + i * 150; g.box(715, y, 110, 76, 12, 250 if i < n else 30, 8); g.line([(690, y - 34), (690, y - 76, 715, y - 78), (740, y - 76, 740, y - 34 - (0 if i < n else 24))], 11); funken(g, 715, y, t - (i + 1) * d * .19, 110, 8)
    f = du(g, 360, GY, 1.5, look=(.8, 0), brow=1, mouth=1.8, hl=(-70, 110), hr=(170, lerp(-60, 60, (n % 3) / 2)), br=1); pyjama(g, f, 1.5); g.line([(f['sh'][0] + 40, f['sh'][1] + 14), (f['hr'][0], f['hr'][1])], 17) ; [g.fill([(360 + q * 70 - 50, GY + 4), (360 + q * 70 - 54, GY - 50, 360 + q * 70, GY - 50), (360 + q * 70 + 54, GY - 50, 360 + q * 70 + 58, GY + 4)], 250) or [g.line([(360 + q * 70 + e * 16, GY - 44), (360 + q * 70 + e * 26, GY - 96)], 17, 250) for e in (-1, 1)] or [g.circ(360 + q * 70 + e * 15, GY - 22, 5, 0, 0) for e in (-1, 1)] for q in (-1, 1)]
def amazing(g, t, d, w):                                   # Party allein auf dem Bett, Popcorn
    z = abs(math.sin(t * 7)); g.halo = (CX, 640, 860, 74); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 10, 1.5 * math.sin(t * 7)); g.ground(); [g.beam(CX + 500 * math.sin(t * 1.3 + i * 2.1), 0, 40, CX + 200 * math.sin(t * 2 + i * 2), GY, 300, .2) for i in range(3)]; bett(g, 530, decke=0, s=1.15); f = du(g, 540, GY - 195 - 130 * z, 1.25, look=(0, -.2), brow=1, mouth=2.4, hl=(-130, -90), hr=(130, -110), bl=-1, br=1, fl=-70, fr=70, flu=40 * z, fru=40 * z, shadow=False, lean=5 * math.sin(t * 7)); pyjama(g, f, 1.25); r = np.random.RandomState(6)
    for i in range(26): p, v, X = r.uniform(0, 1), r.uniform(.7, 1.2), r.uniform(90, 990); q = (p + t * v * .6) % 1; Y = 1050 - 850 * 4 * q * (1 - q) * r.uniform(.6, 1); [g.circ(X + a, Y + b, 13, 245, 0) for a, b in ((-9, 0), (9, 2), (0, -11))]
    g.push(880, 420, 8, back(c01((t - .15) / .2)) + .001); g.box(0, 0, 250, 110, 18, 0, 9); g.text(f"{min(10, 1 + int(t / d * 11))}:00", 0, 28, 78); g.pop()
def nopants(g, t, d, w):                                   # Hose fliegt davon
    k = out3(t / (d * .8)); g.halo = (CX, 700, 800, 60); g.cam(lerp(1.02, 1.1, t / d), CX, CY + 10); g.ground(); f = du(g, 400, GY, 1.5, look=(.6, -.7), brow=1, mouth=2, hl=(-110, 30), hr=(120, -130), br=1, fl=-60, fr=60); pyjama(g, f, 1.5); hx, hy = f['hip']; g.fill([(hx - 74, hy + 20), (hx + 74, hy + 20), (hx + 100, hy + 128), (hx + 16, hy + 134), (hx, hy + 84), (hx - 16, hy + 134), (hx - 100, hy + 128)], 235, corner=8); [herz(g, hx + x, hy + y, 13) if 0 else g.circ(hx + x, hy + y, 9, 60, 0) for x, y in ((-52, 60), (54, 62), (-60, 104), (62, 106), (0, 50))]
    g.push(lerp(560, 850, k), lerp(760, 400, k), 300 * k + 40 * t, 1.35); g.fill([(-60, -110), (60, -110), (84, 110), (20, 114), (0, -30), (-20, 114), (-84, 110)], 70, w=10, corner=8); [g.line([(-62 - i * 4, -70 + i * 44), (62 + i * 4, -70 + i * 44)], 8, 200, .8) for i in range(2)]; g.pop()
def nopeople(g, t, d, w):                                  # winziger Planet, nur du und ein Steppenlaeufer
    k = ss(t / d); a = t * .5; g.halo = (CX, 700, 780, 40); g.cam(lerp(1.35, .98, out3(t / d)), CX, CY); r = np.random.RandomState(8); [star(g, r.uniform(40, 1040), r.uniform(180, 1150), r.uniform(6, 15) * (.7 + .3 * math.sin(t * 5 + i))) for i in range(26)]; g.circ(CX, 980, 190, 40, 14); [g.circ(CX + 190 * .6 * math.cos(a + i * 2), 980 + 190 * .6 * math.sin(a + i * 2), 24, None, 7, 150) for i in range(3)]
    f = du(g, CX, 796, .78, look=(0, 0), brow=1, mouth=lerp(1.8, -.8, k), hl=(-100, lerp(-110, 130, k)), hr=(100, lerp(-110, 130, k)), bl=-1, br=1, shadow=False); pyjama(g, f, .78); b = -2.6 + 1.9 * t / d; X, Y = CX + 232 * math.cos(b), 980 + 232 * math.sin(b); g.circ(X, Y, 34, None, 6, 210); [g.line([(X, Y), (X + 32 * math.cos(q + t * 8), Y + 32 * math.sin(q + t * 8))], 5, 210) for q in np.arange(0, 6.2, 1.05)]
# ---------- die Fotos ----------
def photos(g, t, d, w):                                    # Handylicht, Kinnlade faellt
    j = W_(w, 4, d, .6); T = t - j; k = ss(T / .2) if T > 0 else 0; g.halo = (CX, 760, 700, 34); g.cam(lerp(1.0, 1.16, ss(t / d)), CX, CY - 10); g.glow(CX, 960, 520, 255, .55); x, y, R = CX, 600, 200; g.line([(x, y + R), (x, 1250)], 28); g.circ(x, y, R, 0, 23); [g.line([(x + q * 30, y - R), (x + q * 60, y - R - 60)], 14) for q in (-1, 0, 1)]
    [g.oval(x + q * 66, y + 6, 24, lerp(24, 48, k), 255, 0) for q in (-1, 1)]; [g.line([(x + q * 104, y - 62 - 26 * k), (x + q * 40, y - 74 - 44 * k)], 14) for q in (-1, 1)]; g.oval(x, y + 108, lerp(26, 46, k), lerp(9, 60, k), 255, 0)
    g.line([(x, 960), (330, 1150), (430, 1030)], 26, corner=20); g.line([(x, 960), (750, 1150), (650, 1030)], 26, corner=20); g.box(CX, 1010, 210, 300, 30, 0, 14); g.box(CX, 1010, 160, 250, 12, 60, 0); g.line([(CX - 40, 890), (CX + 40, 890)], 9)
def laughing(g, t, d, w):                                  # Polaroid, alle lachen
    k = back(c01((t + .08) / .2)); g.halo = (CX, 660, 800, 60); g.cam(lerp(1.0, 1.08, ss(t / d)), CX, CY - 10); polaroid(g, 360, 560, .72, -16, None); polaroid(g, 760, 600, .72, 13, None); polaroid(g, CX, 680, 1.38 * k, -3 + 1.5 * math.sin(t * 5), lambda: runde(g, t))
def fern(g, t, d, w):                                      # Schnellzoom auf den Farn mit deiner Muetze
    j = W_(w, 5, d, .6); T = t - j; g.halo = (CX, 640, 820, 66); g.cam(lerp(1.0, 1.24, out3(t / (d * .5))), CX, CY - 40, -2); g.box(CX, 720, 1300, 1500, 4, 14, 0); farn(g, CX, GY + 20, 2.05, t, wild=1.4, look=(0, 0)); 
    if T > 0: b = back(c01(T / .16)); schild(g, 800, 320, "MINE!", 74, 7, b)
def need(g, t, d, w):                                      # du wirst durchsichtig, sie gehen vorbei
    k = ss(t / d); g.halo = (CX, 740, 760, 40); g.cam(lerp(1.0, 1.08, k), CX, CY + 30); g.ground(); f = du(g, CX, GY - 20 + 222 * 1.35, 1.35, sit=True, fl=(-70, 14), fr=(70, 14), look=(0, .7), brow=2, mouth=-1.2, tilt=6, hl=(-64, 150), hr=(64, 150), shadow=False, a=lerp(1, .2, k)); traenen(g, f, 1.3, t, 2) if t > d * .45 else None; [g.line([(f['head'][0] - 78, f['head'][1]), (f['head'][0] - 78, f['head'][1])], .1, 0)]
    for i in range(3): x = -260 + i * 250 + t / d * 1180; freund(g, i, x, GY + 20, 1.05, walk=t * 3 + i * .5, look=(.6, 0), brow=1, mouth=1.8, shadow=False) if not 330 < x < 330 else None
def closer(g, t, d, w):                                    # Lupe faehrt ueber das Foto
    k = ss(t / (d * .75)); g.halo = (CX, 660, 800, 58); g.cam(lerp(1.0, 1.14, k), CX, CY - 40); polaroid(g, CX, 680, 1.38, -3, lambda: runde(g, t, lach=.3)); x, y = lerp(900, CX + 4, k), lerp(980, 560, k); g.line([(x + 130, y + 130), (x + 280, y + 300)], 46, 0); g.line([(x + 130, y + 130), (x + 280, y + 300)], 32); g.c.save(); p = g.path([(x, y)]); p.addCircle(x, y, 180); g.c.clipPath(p, doAntiAlias=True); g.circ(x, y, 182, 26, 0); hut(g, CX - (x - CX) * .4, 600 - (y - 560) * .4, 2.2, -8); g.c.restore(); g.circ(x, y, 182, None, 26); g.arc(x, y, 146, 200, 50, 11, 255, .8)
def why(g, t, d, w):                                       # Freundin setzt dem Farn ganz sanft die Muetze auf
    k = ss(t / (d * .7)); g.halo = (560, 680, 820, 62); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY + 10); g.ground(); farn(g, 680, GY, 1.25, t, kappe=False, wild=.5, look=(-.8, -.8)); X, Y = lerp(560, 676, k), lerp(420, GY - 325 * 1.25, k) - 60 * math.sin(math.pi * k); greif(g, 400, GY, 1.4, (X - 70, Y + 6), look=(.8, -.1), brow=1, mouth=1.3, hl=(-50, 140), br=1, hair='pony', lean=5); hut(g, X, Y, 1.7, -7 + 12 * (1 - k)); T = t - d * .7; herz(g, 860, 420 - 40 * c01(T / .4), 50 * back(c01(T / .18))) if T > 0 else None
    [g.text("?", x, y + 12 * math.sin(t * 5 + x), z, 200) for x, y, z in ((170, 420, 130), (930, 620, 90))]
def notrep(g, t, d, w):                                    # Aufkleber REPLACED wird abgerissen
    j = W_(w, 2, d, .5); T = t - j; k = out3(c01(T / .45)) if T > 0 else 0; g.halo = (CX, 640, 820, 60); g.cam(lerp(1.02, 1.12, ss(t / d)) + .05 * math.exp(-6 * abs(T)), CX, CY - 60); g.box(CX, 640, 760, 560, 26, 12, 16); du(g, CX, 905, .82, look=(0, -.1), brow=1 if T > 0 else 2, mouth=1.8 if T > 0 else -.8, hl=(-70, 110), hr=(70, 110), shadow=False)
    for q in (-1, 1): g.push(CX + q * (180 * 0 + 460 * k), 640 + 380 * k * k, -9 + q * 55 * k); g.c.save(); g.c.clipPath(g.path([(q * -14, -120), (q * 22, -40), (q * -16, 40), (q * 14, 120), (q * 420, 120), (q * 420, -120)], True), doAntiAlias=True); g.box(0, 0, 720, 170, 14, 250, 0); g.text("REPLACED", 0, 46, 124, 0); g.c.restore(); g.pop()
    funken(g, CX, 640, T, 420, 16)
def seat(g, t, d, w):                                      # Farn beiseite: RESERVIERT, fuer dich
    j = W_(w, 4, d, .6); k = ss((t - j + .3) / .4); g.halo = (CX, 760, 840, 68); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY + 40); g.beam(CX, 0, 160, CX, GY, 520, .3 * k); g.ground(); [freund(g, i, x, GY, 1.2, flip=x > 540, look=(.7, .4), brow=1, mouth=1.7, hl=(-50, 130), hr=(120, 30), br=1) for i, x in ((0, 200), (2, 880))]
    g.box(CX, GY - 210, 300, 40, 14, 250, 0); [g.line([(CX + q * 100, GY - 200), (CX + q * 130, GY)], 16) for q in (-1, 1)]; g.line([(CX - 118, GY - 100), (CX + 118, GY - 100)], 11); farn(g, CX, GY - 232 - 240 * k, .92, t, wild=.5 + k, look=(0, .8))
    if k > .2: g.push(CX, GY - 300, 0, back(c01((k - .2) / .6))); g.fill([(-170, 66), (-150, -66), (150, -66), (170, 66)], 0, w=11); g.text("SAVED", 0, 2, 74); g.text("FOR YOU", 0, 50, 46); g.pop()
# ---------- geh hin ----------
def gotired(g, t, d, w):                                   # Kissen klebt noch am Kopf, trotzdem unterwegs
    g.halo = (CX, 720, 800, 58); g.cam(lerp(1.0, 1.08, ss(t / d)), CX, CY + 20); g.ground(); fenster(g, 880, 420, 200, 240); f = du(g, lerp(330, 600, t / d), GY, 1.45, walk=t * 2.8, look=(.5, .2), blink=.35, brow=2, mouth=(10, 8), lean=10); g.push(f['head'][0] - 74, f['head'][1] - 6, 74); g.box(0, 0, 200, 92, 42, 235, 0); g.pop(); [g.text("z", f['head'][0] - 150 - i * 50, f['head'][1] - 90 - i * 60, 50 + i * 16, 200) for i in range(2)]; [g.line([((x - t * 560) % 1400 - 160, GY + 32), ((x - t * 560) % 1400 - 50, GY + 32)], 8, 150) for x in range(0, 1400, 230)]
def awkward(g, t, d, w):                                   # Handschlag trifft Faustgruss trifft Umarmung
    z = math.sin(t * 13); q = int(t / .28) % 3; g.halo = (CX, 680, 800, 60); g.cam(lerp(1.02, 1.12, ss(t / d)), CX, CY + 10); g.ground(); A = ((130, 10), (110, -130), (150, -40))[q]; B = ((110, -130), (150, -40), (130, 10))[q]; du(g, 330, GY, 1.45, look=(.8, 0), brow=2.5, mouth=(15, 6), hl=(-60, 120) if q < 2 else (130, -90), hr=A, bl=1 if q < 2 else -1, br=1, lean=4 * z); freund(g, 2, 770, GY, 1.45, flip=True, look=(.8, 0), brow=2.5, mouth=(15, 6), hl=(-60, 120) if q != 1 else (130, -90), hr=B, bl=1 if q != 1 else -1, br=1, lean=-4 * z); g.text("uhh", 330, 280 + 6 * z, 74); g.text("umm", 770, 280 - 6 * z, 74); [g.circ(x + 90, 480 + 120 * ((t * 1.4 + o) % 1), 11, 240, 0, a=1 - (t * 1.4 + o) % 1) for x, o in ((330, 0), (590, .5))]
def hour(g, t, d, w):                                      # eine Stunde wegtanzen
    k = ss(t / d); z = abs(math.sin(t * 8)); g.halo = (CX, 640, 840, 66); g.cam(lerp(1.0, 1.08, k), CX, CY + 10); g.ground(); g.fill([(CX, 480)] + [(CX + 250 * math.sin(a), 480 - 250 * math.cos(a)) for a in np.linspace(0, max(.05, 6.2 * k), 30)], 90); clock(g, CX, 480, 260, 8 + k); g.circ(CX, 480, 18, 255, 0); du(g, CX, GY - 20 * z, 1.0, look=(0, -.2), brow=1, mouth=1.9, hl=(-100, -70 + 50 * z), hr=(100, -20 - 50 * z), bl=-1, br=1); [freund(g, i, x, GY - 20 * abs(math.sin(t * 8 + i + 1)), .95, flip=x > 540, look=(.5, 0), brow=1, mouth=1.9, hl=(-90, -60), hr=(90, -90), bl=-1, br=1) for i, x in ((0, 180), (2, 900))]
def fun(g, t, d, w):                                       # Clownsnase und Jonglierbaelle fallen lassen
    j = W_(w, 5, d, .7); T = t - j; u = max(0, T); g.halo = (CX, 680, 800, 58); g.cam(lerp(1.0, 1.1, ss(t / d)), CX, CY + 10); g.ground(); z = math.sin(t * 9); f = du(g, CX, GY, 1.5, look=(0, -.5) if T < 0 else (0, .2), brow=3 if T < 0 else 0, mouth=(15, 6) if T < 0 else .9, hl=(-110, 10 + 20 * z) if T < 0 else (-60, 160), hr=(110, 10 - 20 * z) if T < 0 else (60, 160), bl=1, br=-1); hx, hy = f['head']
    for i in range(5):
        a = min(t, j) * 6 + i * 1.257; x, y = hx + 270 * math.cos(a), hy + 10 - 190 * abs(math.sin(a / 2 + .4)) * 1. ; y = min(GY - 34, y + 1900 * u * u); g.circ(x + (x - CX) * u * .4, y, 34, 250, 0)
    yn = min(GY - 24, hy + 14 + 1700 * u * u); g.circ(hx + (0 if T < 0 else 60 * c01(u * 2)), yn, 25, 170, 5, 0)
    if T < 0: g.push(hx, hy - 78, 8 * z); g.fill([(-52, 0), (0, -130), (52, 0)], 20, w=10); g.circ(0, -138, 17, 255, 0); g.pop()
    else: g.push(hx - 190 * c01(u * 2.4), min(GY - 10, hy - 78 + 1500 * u * u), -110 * c01(u * 3)); g.fill([(-52, 0), (0, -130), (52, 0)], 20, w=10); g.circ(0, -138, 17, 255, 0); g.pop()
def beat(g, t, d, w):                                      # Armdruecken gegen den Farn
    j = W_(w, 4, d, .6); T = t - j; b = math.exp(-5 * T) if T > 0 else 0; z = math.sin(t * 40) * (1 if T < 0 else 0); k = out3(c01(T / .12)) if T > 0 else 0; g.halo = (CX, 700, 840, 64 + 20 * b); g.cam(lerp(1.0, 1.1, ss(t / d)) + .07 * b, CX, CY + 20, 2 * b * math.sin(t * 50)); g.ground(); a = math.radians(8 + 3 * z + 74 * k); PX, PY = 540, GY - 310; X, Y = PX + 200 * math.sin(a), PY - 200 * math.cos(a)
    farn(g, 780, GY, 1.2, t, wild=.4 + 3 * k, look=(-1, 0), lean=9 * k); f = du(g, 250, GY, 1.4, look=(.8, 0), brow=3 if T < 0 else 1, mouth=(15, 8 + 3 * z) if T < 0 else 2.2, lean=10, hl=(-40, 130), hr=(60, 120), br=1); tisch(g, 540, GY, 420, 290); g.line([f['sh'], (450, PY), (X, Y)], 21, corner=16); g.line([(760, GY - 250), (650, PY + 10, X + 6, Y)], 13); [g.line([(X + 20 + i * 34, Y + 14 + i * 26), (X + 60 + i * 34, Y - 10 + i * 22)], 9, 215) for i in range(3)] if k < .5 else None; g.circ(X, Y, 30, 255, 0); funken(g, X, Y, T, 340, 16)
    if T > .05: schild(g, 370, 330, "YOU WIN", 84, -6, back(c01((T - .05) / .16)))
def knock(g, t, d, w):                                     # klopf klopf, Tuer auf, Licht
    j = W_(w, 1, d, .35); T = t - j - .28; k = ss(T / .22); q = abs(math.sin((t - j) * 22)) if j - .1 < t < j + .28 else 0; g.halo = (700, 700, 840, 54 + 30 * k); g.cam(lerp(1.0, 1.1, ss(t / d)) + .02 * q, CX, CY + 20); g.ground(); tuerr(g, 740, GY, 400, 860, k); 
    if k > .3: [freund(g, i, x, GY - 6, .98, flip=i == 2, look=(-.5 if i < 2 else .5, 0), brow=1, mouth=(14, 13), hl=(-70, -110 + 20 * math.sin(t * 14)), hr=(70, -110 - 20 * math.sin(t * 14)), bl=-1, br=1, v=0, shadow=False, a=c01((k - .3) * 2)) for i, x in ((0, 690), (2, 850))]
    f = du(g, 280, GY, 1.4, look=(.8, 0), brow=2 if k < .5 else 1, mouth=.5 if k < .5 else 2, hl=(-50, 140), hr=(170 + 26 * q, -40) if k < .4 else (110, -100 + 16 * math.sin(t * 14)), br=1); [g.line([(560, 700 + o), (610, 690 + o * 1.6)], 10, 255, q) for o in (-60, -10, 40)]
def nightoff(g, t, d, w):                                  # der Farn in deinem Bett: Maske, Popcorn, Daumen hoch
    k = back(c01((t - W_(w, 5, d, .6)) / .18)); z = math.sin(t * 3); g.halo = (480, 760, 800, 58); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY + 30); g.ground(); fenster(g, 860, 430, 240, 290); g.circ(890, 390, 38, 250, 0); g.line([(860, 285), (860, 575)], 8); g.line([(740, 430), (980, 430)], 8); farn(g, 340, GY - 190, 1.15, t, kappe=False, wild=.35, maske=True, lean=-9); bett(g, 430, s=1.12)
    g.push(640, 880 + 4 * z, 4); g.fill([(-62, -70), (62, -70), (46, 70), (-46, 70)], 250); [g.line([(-34 + i * 34, -66), (-26 + i * 26, 66)], 9, 90) for i in range(3)]; [g.circ(-46 + i * 23, -82 - 12 * (i % 2), 19, 245, 3, 120) for i in range(5)]; g.pop(); [g.text("z", 500 + i * 56, 560 - i * 70 + 10 * z, 56 + 18 * i, 220) for i in range(3)]
    g.push(810, 700, 5, max(.01, k)); bubble(g, 0, 0, 290, 130, 1, tail=(-70, 125)); g.text("tired", 0, 24, 72); g.pop()

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {"need": .14, "nightoff": .12}
WISCH = {"shows", "pajama", "hour", "why"}
RUHIG = {"need", "nopeople", "nightoff"}
