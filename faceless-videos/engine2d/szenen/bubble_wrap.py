"""me024 - Bubble Wrap (ruhig erzaehlt, PRODUKTIONSREGELN §00). Szenen: f(g, t, d, w) mit w(i) = Startzeit des i-ten Wortes ab Schnitt."""
import math, numpy as np
from leucht import *
from four_percent import funken, herz
from shower_idea import W_
from the_plant import du

SKRIPT = [
 (1, "You wrapped *yourself* | in *bubble* wrap.", [("wrap", 0)]),
 (1, "Because somebody | *laughed* at you | once.", [("laughed", 0)]),
 (1, "And it *works.*", [("works", 0)]),
 (1, "Nothing *hurts* | anymore.", []),
 (1, "But nobody can | *hug* you, either.", [("hug", 0)]),
 (1, "And you don't *fit* | through the door | to the *party.*", [("door", 0)]),
 (1, "So you stay | *outside.*", [("outside", 0)]),
 (1, "Very safe. | Very *alone.*", []),
 (1, "Then a *kid* | walks up, | and pops *one* bubble.", [("kid", 0)]),
 (1, "And *damn,* | that feels good.", [("good", 0)]),
 (1, "So you say *hi* | to someone. | *Pop.*", [("hi", 0)]),
 (1, "You *dance,* | badly. | *Pop.*", [("dance", 0)]),
 (1, "You say: | I *missed* you. | *Pop.*", [("missed", 0)]),
 (1, "Until there's *nothing* | left to hide in.", [("free", 0)]),
 (1, "And yes, | somebody *laughs.*", [("laughs", 0)]),
 (1, "But this time, | *you* laugh too.", [("too", 0)]),
]

def ruhig(g, t, d, v=56, z=.05, x=CX, hx=CX): g.halo = (hx, 720, 820, v); g.cam(1 + z * ss(t / d), x, CY + 10)
DICKE = {3: (178, 170), 2: (138, 166), 1: (96, 158)}                       # Lagen Folie: 3 = alles, 0 = nichts mehr
def folie(g, x, s, n=3, t=0., weg=None):
    """Luftpolsterfolie um den Rumpf; weg = (dx, dy) einer geplatzten Blase. Rueckgabe: Mitte"""
    rx, ry = DICKE[n]; y = GY - 262 * s; g.push(x, y, 0, s); g.oval(0, 0, rx, ry, 26, 8, 235); R = 21; dy = R * 1.78
    for j in range(-6, 7):
        for i in range(-6, 7):
            X, Y = (i + .5 * (j % 2)) * R * 2.05, j * dy
            if (X / (rx - 20)) ** 2 + (Y / (ry - 18)) ** 2 > 1: continue
            if weg and abs(X - weg[0]) < R and abs(Y - weg[1]) < R: g.circ(X, Y, 9, None, 4, 120); continue
            g.circ(X, Y, R - 3, 92, 3, 190); g.arc(X, Y, R - 9, 190, 75, 5, 255)
    g.pop(); return x, y
def wir(g, x, s=1.4, n=3, t=0., weg=None, **k):                            # du in Folie: Figur, Folie, Haende davor
    if not n: return du(g, x, GY, s, **k)
    H_ = {-1: k.pop('hl'), 1: k.pop('hr')}; f = du(g, x, GY, s, hl=(-10, 120), hr=(10, 120), **k); folie(g, x, s, n, t, weg); rx = DICKE[n][0]
    for e, (hx, hy) in H_.items(): X, Y = x + e * max(abs(hx), rx * .9 + 58) * s, GY - (400 - hy) * s; g.line([(x + e * rx * .88 * s, GY - 330 * s), (X, Y)], 15 * s); g.circ(X, Y, 13 * s, 255, 0)
    return f
def pop_(g, x, y, T, s=1.):                                                # eine Blase platzt, ruhig: kleiner Stern + POP
    if T < 0: return
    k = out3(T / .25); a = c01((.9 - T) / .3)
    [g.line([(x + math.cos(q) * lerp(20, 50, k) * s, y + math.sin(q) * lerp(20, 50, k) * s), (x + math.cos(q) * lerp(30, 92, k) * s, y + math.sin(q) * lerp(30, 92, k) * s)], 9 * s, 255, a) for q in [i * math.pi / 4 + .3 for i in range(8)]]
def freund(g, x, s=1.35, flip=False, **k): return fig(g, x, GY, s, flip, **k)
def tuer(g, x, b=250, h=640):                                              # offene Haustuer mit Party dahinter
    g.fill([(x - b / 2, GY), (x + b / 2, GY), (x + b / 2 + 90, GY + 40), (x - b / 2 - 150, GY + 40)], 255, .16); g.glow(x, GY - h / 2, 430, 255, .3); g.box(x, GY - h / 2, b, h, 6, 235, 14)
def lampions(g, t, y=215):
    g.line([(-40, y - 60), (CX, y + 40, 1120, y - 60)], 5, 150)
    for i in range(6): X = 90 + i * 180; Y = y - 60 + 50 * (1 - ((X - CX) / 580) ** 2); g.circ(X, Y + 34, 24, 225 if (i + int(t * 1.5)) % 2 else 120, 0)
def haus(g, x, b=520, h=900): g.box(x, GY - h / 2, b, h, 6, 8, 10, 150)

# ---------- 1 du wickelst dich ein ----------
def wrap(g, t, d, w):                                      # die Rolle faehrt um dich herum, Lage fuer Lage
    ruhig(g, t, d, 64); g.ground(); k = t / d; n = 2 if k < .4 else 3; ph = t * 3.4; X = 520 + 300 * math.cos(ph) ; vorn = math.sin(ph) > 0
    def rolle(): g.box(X, 830, 96, 250, 20, 150, 9); [g.circ(X + a * 26, 750 + b * 40, 14, 95, 3, 230) for a in (-1, 0, 1) for b in range(5)]
    if not vorn: rolle()
    wir(g, 520, 1.5, n, t, look=(.4 * math.cos(ph), .4), brow=2, mouth=.5, hl=(-150, 20), hr=(150, 20))
    if vorn: g.fill([(X, 730), (520 - 100, 740), (520 - 100, 930), (X, 940)], 40, .8, 5, 200); rolle()
def laughed(g, t, d, w):                                   # Rueckblick waere ein Sprung: es ist ein Foto in deinem Kopf
    j = W_(w, 2, d, .35); z = abs(math.sin(t * 9)); ruhig(g, t, d, 50); g.ground(); wir(g, 250, 1.0, 3, t, look=(.6, -.5), brow=3, mouth=-1.2, hl=(-130, 90), hr=(130, 90)); k = back(c01((t - .1) / .3))
    [g.circ(x, y, r, 0, 7) for x, y, r in ((345, 600, 13), (400, 550, 20))]; g.push(690, 500, 0, k + .001); g.box(0, 0, 600, 470, 110, 0, 9); g.pop()
    if k > .8:
        g.push(690, 0, 0, 1); oy = 715; g.push(-170, oy, 0, .8); fig(g, 0, 0, .95, look=(0, .7), brow=3, mouth=-1.6, hl=(-30, 170), hr=(30, 170), shadow=False); g.pop(); g.push(120, oy, 0, .8); fig(g, 0, 0, .95, True, hair='cap', look=(.6, 0), blink=.1, brow=1, mouth=(18, 12 + 8 * z), hl=(-40, 120), hr=(130, -10), br=-1, shadow=False); g.pop(); g.pop(); g.text("HA HA", 662, 340 - 8 * z, 48) if t > j else None
def works(g, t, d, w):                                     # ein Ball prallt ab, du bleibst gelassen
    j = W_(w, 2, d, .25); T = t - j; ruhig(g, t, d, 58); g.ground(); J = W_(w, 3, d, .5); wir(g, 420, 1.5, 3, t, look=(.7, 0), brow=1, mouth=1.6, hl=(-150, 60), hr=(150, 60))
    X, Y = (lerp(1180, 730, c01(t / j)), 700) if T < 0 else (730 + 420 * T, 700 - 520 * T + 900 * T * T); g.circ(X, min(Y, GY - 46), 46, 0, 11); g.arc(X, min(Y, GY - 46), 30, 200 + t * 200, 80, 7)
    if t > J: g.text("SAFE", 830, 420, 76, 230, c01((t - J) / .2))
def hug(g, t, d, w):                                       # Freundin will dich umarmen, Arme zu kurz
    k = ss(t / d * 1.6); z = 10 * math.sin(t * 6); ruhig(g, t, d, 54); g.ground(); wir(g, 372, 1.4, 3, t, look=(.8, 0), brow=3, mouth=-.6, hl=(-140, 60), hr=(140, -30)); freund(g, lerp(980, 840, k), 1.4, True, hair='bun', look=(.7, 0), brow=2, mouth=(9, 8), hl=(150, -20 + z), hr=(160, 50 - z), bl=1, br=-1, lean=8)
def door(g, t, d, w):                                      # du steckst in der Tuer fest, drinnen Party
    k = ss(t / (d * .3)); z = 7 * math.sin(t * 16) if .3 * d < t < .75 * d else 0; ruhig(g, t, d, 56, hx=760); haus(g, 790, 520, 940); tuer(g, 800, 270, 700); g.ground()
    g.box(790, 330, 330, 92, 12, 0, 8); g.text("PARTY", 790, 356, 70); wir(g, lerp(270, 560, k) + z, 1.4, 3, t, look=(.8, 0), brow=3, mouth=(16, 6), hl=(-140, 70), hr=(170, 0), lean=5)
def outside(g, t, d, w):                                   # allein vor dem Fenster, drinnen lachen sie
    J = W_(w, 7, d, .75); ruhig(g, t, d, 44, .06); g.box(760, 610, 480, 430, 10, 215, 14); [(g.circ(x, 610 + 14 * math.sin(t * 5 + i), 46, 20, 0), g.line([(x, 660), (x, 815)], 26, 20), g.line([(x - 60, 610 + 20 * math.sin(t * 5 + i)), (x, 710), (x + 60, 610 - 20 * math.sin(t * 5 + i))], 16, 20)) for i, x in enumerate((640, 770, 895))]; g.line([(760, 395), (760, 825)], 8, 60); g.ground(); wir(g, 300, 1.15, 3, t, look=(.7, -.2) if t < J else (0, .7), brow=2, mouth=-1.2 if t > J else -.4, hl=(-130, 100), hr=(130, 100))
def kid(g, t, d, w):                                       # Kind kommt, drueckt genau eine Blase
    j = W_(w, 8, d, .82); k = ss(t / (j * .6)); u = ss((t - j * .6) / (j * .4)); ruhig(g, t, d, 58); g.ground(); s = 1.45; weg = (129, 0) if t > j else None; wir(g, 370, s, 3, t, weg, look=(.6, .6), brow=1 if t < j else 3, mouth=.2 if t < j else (9, 9), hl=(-150, 60), hr=(130, -40)); zx, zy = 370 + 129 * s, GY - 262 * s
    x = lerp(1040, 790, k); S = 1.0; sh = (x, GY - 400 * S); W3 = dict(walk=t * 3) if k < 1 else {}; fig(g, x, GY, S, True, hair='kid', look=(.7, -.3), brow=1, mouth=1.8, **W3, hl=(-40, 130), hr=(lerp(40, (x - zx) / S - 10, u), lerp(130, (zy - sh[1]) / S, u)), br=-1); pop_(g, zx, zy, t - j)
def good(g, t, d, w):                                      # erstes Laecheln, tiefer Atemzug
    k = ss((t - .15) / .5); g.halo = (420, 640, 840, 58 + 14 * k); g.cam(1.12 + .05 * ss(t / d), 470, CY - 20); g.ground(); wir(g, 440, 1.5, 3, t, (129, 0), look=(.2, -.3 * k), blink=lerp(1, .1, k), brow=1, mouth=lerp(0, 2.3, k), hl=(-150, 40), hr=(150, 40)); fig(g, 830, GY, 1.0, True, hair='kid', look=(.7, -.4), brow=1, mouth=2.2, hl=(-60, 100), hr=(60, 100))
def hi(g, t, d, w):
    j = W_(w, 6, d, .8); h = W_(w, 3, d, .35); n = 3 if t < j else 2; z = 20 * math.sin(t * 8); ruhig(g, t, d, 58); lampions(g, t); g.ground(); wir(g, 330, 1.4, n, t, (129, 0) if n == 3 else None, look=(.8, 0), brow=2 if t < j else 1, mouth=(9, 6) if t < j else 2, hl=(-140, 60), hr=(120, -80 + z)); freund(g, 800, 1.4, True, hair='bun', look=(.7, 0), brow=1, mouth=1.9, hl=(-50, 140), hr=(110, -90 - z) if t > h + .4 else (50, 140), br=1)
    k = c01((t - h) / .16); k > 0 and (g.push(470, 300, 0, back(k)), bubble(g, 0, 0, 190, 118, 1, tail=(-50, 110)), g.text("hi!", 0, 24, 72), g.pop()); pop_(g, 330 + 190, 800, t - j, 1.2)
def dance(g, t, d, w):                                     # schlecht, aber du tanzt
    j = W_(w, 3, d, .75); n = 2 if t < j else 1; q = math.sin(t * 6); ruhig(g, t, d, 60); lampions(g, t); g.ground(); wir(g, 540 + 10 * q, 1.5, n, t, look=(.5 * q, 0), brow=1, mouth=2 if t > j else (13, 7), hl=(-150, 20 - 110 * q), hr=(150, 20 + 110 * q), tilt=8 * q, fl=-60, fr=60, flu=max(0, 50 * q), fru=max(0, -50 * q)); [fig(g, x, GY, 1.05, x > 540, hair=h, look=(.6, 0), brow=1, mouth=1.6, hl=(-60, 60 + 20 * q), hr=(60, 60 - 20 * q)) for x, h in ((170, 'pony'), (915, 'cap'))]; pop_(g, 540 + 170, 780, t - j, 1.2)
def missed(g, t, d, w):                                    # leiser Moment mit der Freundin
    j = W_(w, 5, d, .8); h = W_(w, 2, d, .35); n = 1 if t < j else 0; ruhig(g, t, d, 54, .07); g.ground(); wir(g, 340, 1.45, n, t, look=(.8, 0), brow=2, mouth=.8 if t < j else 1.8, hl=(-70, 140), hr=(110, 60), br=-1); freund(g, 770, 1.45, True, hair='bun', look=(.7, 0), brow=2, mouth=1.2 if t < j else 2, hl=(-50, 140), hr=(110, 60) if t > h else (50, 140), br=-1)
    k = c01((t - h) / .16); k > 0 and (g.push(450, 285, 0, back(k)), bubble(g, 0, 0, 470, 118, 1, tail=(-70, 118)), g.text("I missed you", 0, 22, 62), g.pop()); pop_(g, 340 + 140, 800, t - j, 1.2)
def free(g, t, d, w):                                      # Folie liegt am Boden, du stehst frei da
    k = ss(t / d); g.halo = (CX, 700, 860, 70); g.cam(1 + .06 * k, CX, CY + 10); g.beam(CX, 0, 160, CX, GY, 760, .22); g.ground()
    [(g.oval(x, GY - 6, 130, 26, 26, 6, 200), [g.circ(x - 90 + i * 36, GY - 10 + 5 * (i % 2), 13, 80, 3, 170) for i in range(6)]) for x in (250, 830)]
    du(g, CX, GY, 1.6, look=(0, lerp(.6, -.1, ss(t / d * 2))), brow=1, mouth=lerp(.2, 1.7, k), hl=(-lerp(52, 130, k), lerp(170, 90, k)), hr=(lerp(52, 130, k), lerp(170, 90, k)))
def laughs(g, t, d, w):                                    # Spiegelbild von damals: derselbe Typ lacht
    j = W_(w, 3, d, .5); z = abs(math.sin(t * 9)); ruhig(g, t, d, 56); lampions(g, t); g.ground(); lach = t > j - .1; du(g, 300, GY, 1.45, look=(.8, 0), brow=3, mouth=(9, 8), hl=(-52, 160), hr=(52, 160)); freund(g, 780, 1.45, True, hair='cap', look=(.7, 0), blink=.1 if lach else 1, brow=1, mouth=(20, 12 + 8 * z) if lach else 1, hl=(-60, 100), hr=(150, 0) if lach else (50, 150), br=-1); lach and g.text("HA HA", 790, 345 - 10 * z, 84)
def too(g, t, d, w):                                       # und du lachst mit
    j = W_(w, 3, d, .4); k = ss((t - j + .15) / .3); z = abs(math.sin(t * 9)); g.halo = (CX, 680, 880, 60 + 18 * k); g.cam(1 + .07 * ss(t / d), CX, CY + 10); lampions(g, t); g.ground(); du(g, 350, GY, 1.45, look=(.5, -.2 * k), blink=lerp(1, .1, k), brow=1, mouth=(20, 12 + 8 * z) if k > .5 else 1, hl=(-80, 110), hr=(lerp(52, 60, k), lerp(160, 90, k)), br=-1, lean=-6 * k * z); freund(g, 740, 1.45, True, hair='cap', look=(.5, -.2), blink=.1, brow=1, mouth=(20, 12 + 8 * (1 - z)), hl=(-80, 110), hr=(60, 90), br=-1, lean=-6 * (1 - z)); k > .5 and [g.text("HA", x, y - 10 * math.sin(t * 6 + x), 78, 235) for x, y in ((545, 480), (930, 470), (150, 470))]

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {"laughed": .14, "outside": .16, "hi": .16, "free": .16}
WISCH = set()
RUHIG = set(SZENEN)
