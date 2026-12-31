"""me034 - Good Mood (ruhig erzaehlt, §00). Gute Laune ist ein Milchkarton mit Ablaufdatum: wer sie aufspart, dem wird sie sauer."""
import math, numpy as np
from leucht import *
from shower_idea import W_
from the_plant import du
from payday_funeral import tuerr
from last_today import sag

SKRIPT = [
 (1, "Your good mood | expires *tonight.*", [("hook", 0)]),
 (1, "You keep it | in the *fridge.*", [("fridge", 0)]),
 (1, "For a *special* | occasion.", []),
 (1, "Your neighbor | says *hi.*", [("neighbor", 0)]),
 (1, "Not special | *enough.*", []),
 (1, "Your favorite | *song* comes on.", [("song", 0)]),
 (1, "Not special | *enough.*", []),
 (1, "At midnight, | you finally *pour* it.", [("pour", 0)]),
 (1, "It's *sour.*", []),
 (1, "So the next day, | you open it | at *breakfast.*", [("breakfast", 0)]),
 (1, "You pour some | for your *neighbor.*", [("share", 0)]),
 (1, "You *dance* | in the kitchen.", [("dance", 0)]),
 (1, "And the carton | is still *full.*", [("full", 0)]),
 (1, "A good mood only | runs *out* | if you *save* it.", [("ende", 0)]),
]
def ruhig(g, t, d, v=56, z=.05, x=CX, hx=CX): g.halo = (hx, 720, 820, v); g.cam(1 + z * ss(t / d), x, CY + 10)
def karton(g, x, y, s=1., r=0, mund=1.2, look=(0, 0), brow=0, datum=None, v=248, t=0, glanz=.25):
    """Milchkarton GOOD MOOD mit Gesicht, y = Unterkante"""
    glanz and g.glow(x, y - 190 * s, 330 * s, 255, glanz); g.push(x, y, r, s)
    g.fill([(-105, 0), (-105, -290), (-62, -372), (62, -372), (105, -290), (105, 0)], v, corner=8); g.box(0, -388, 136, 36, 8, v, 6, 0); g.line([(-105, -290), (105, -290)], 6, 90)
    g.text("GOOD", 0, -222, 60, 0); g.text("MOOD", 0, -168, 60, 0); dx, dy = look[0] * 9, look[1] * 7; b = .12 if ((t + 1.) % 2.9) < .12 else 1
    [g.oval(i * 30 + dx, -122 + dy, 9, 14 * b, 0, 0) for i in (-1, 1)]
    if brow: [g.line([(i * 48 + dx, -148 + brow * 3), (i * 20 + dx, -148 - brow * 3)], 7, 0) for i in (-1, 1)]
    if isinstance(mund, tuple): g.oval(dx, -82 + dy, mund[0], mund[1], 0, 0)
    else: g.line([(-22 + dx, -84 - mund * 5 + dy), (dx, -84 + mund * 14 + dy, 22 + dx, -84 - mund * 5 + dy)], 7, 0)
    if datum: g.box(0, -28, 186, 38, 8, 0, 0); g.text(datum, 0, -21, 20, 255)
    g.pop()
def glas(g, x, y, voll=1., v=250, s=1.): g.push(x, y, 0, s); voll > 0 and g.fill([(-38, -6), (-38 - 10 * voll, -112 * voll), (38 + 10 * voll, -112 * voll), (38, -6)], v); g.line([(-50, -130), (-40, 0), (40, 0), (50, -130)], 9, 255); g.pop()
def kuehl(g, x, offen=1.):
    g.box(x, GY - 390, 400, 780, 24, 26 if offen else 14, 11)
    if offen: g.glow(x, GY - 400, 620, 255, .35); [g.line([(x - 186, y), (x + 186, y)], 8, 120) for y in (GY - 230, GY - 640)]; g.fill([(x + 200, GY - 780), (x + 330, GY - 740), (x + 330, GY - 20), (x + 200, GY)], 22, w=10)
    else: g.line([(x - 200, GY - 500), (x + 200, GY - 500)], 9); g.line([(x - 160, GY - 460), (x - 160, GY - 320)], 12); g.line([(x - 160, GY - 640), (x - 160, GY - 550)], 12)
def strahl(g, x0, y0, x1, y1, k, v=250):
    if k > 0: g.line([(x0, y0), (lerp(x0, x1, .8), y0 + 10, x1, lerp(y0, y1, k))], 20, v)
def noten(g, x, y, t, n=3):
    for i in range(n):
        k = (t * .5 + i / n) % 1; X, Y = x + 130 * (i - 1) * (.5 + k) + 14 * math.sin(t * 3 + i), y - 240 * k; g.push(X, Y, 10 * math.sin(t * 4 + i), .8); a = min(1, 3 * (1 - k)); g.oval(0, 0, 26, 19, 250, 0, a=a); g.line([(23, -4), (23, -96), (62, -76)], 9, 250, a); g.pop()
def nachbar(g, x, s=1.25, flip=True, **k): return fig(g, x, GY, s, flip=flip, hair='cap', **k)

def hook(g, t, d, w):                                      # Bild 0: riesiger Karton, Datum heute, er schaut erschrocken
    ruhig(g, t, d, 70, .07); g.ground(); J = W_(w, 3, d, .5); karton(g, 660, GY, 1.75, 1.2 * math.sin(t * 9) * (t > J), mund=(16, 14), look=(-.9, .2), brow=2, datum="EXPIRES TONIGHT", t=t, glanz=.35); du(g, 230, GY, 1.3, look=(.8, -.4), brow=3, mouth=(13, 11), hl=(-60, 130), hr=(90, 20 - 30 * ss(t / .5)), br=-1)
def fridge(g, t, d, w):                                    # du stellst sie in den Kuehlschrank
    k = ss(t / .6); J = W_(w, 6, d, .6); ruhig(g, t, d, 50); g.ground(); kuehl(g, 720); karton(g, 720, GY - 234, .92, look=(-.8, .2), mund=1. if t < J else -.8, t=t, glanz=.2); g.line([(534, GY - 230), (906, GY - 230)], 8, 120); du(g, 260, GY, 1.35, look=(.8, .1), brow=1, mouth=1.4, hl=(-50, 140), hr=(lerp(150, 100, k), lerp(-10, 60, k)), br=-1)
def neighbor(g, t, d, w):                                  # Nachbar winkt, du haeltst den Karton hinter dir
    J = W_(w, 4, d, .55); ruhig(g, t, d); g.ground(); tuerr(g, 860, GY, 260, 720); nachbar(g, 850, 1.2, look=(.7, 0), mouth=2., brow=1, hl=(-50, 140), hr=(128, -70 + 36 * math.sin(t * 9)), br=-1); f = du(g, 400, GY, 1.35, look=(.8, 0) if t < J else (-.5, .5), brow=0 if t < J else -1, mouth=.3 if t < J else -.6, hl=(-110, 90), hr=(50, 140) if t < J else (110, 10), bl=1, br=-1); karton(g, f['hl'][0] - 50, f['hl'][1] + 150, .72, look=(.9, -.3), mund=1. if t < J else -1., t=t); sag(g, 560, 300, 380, "Not yet.", (t - J) / .2, (-110, 130), 62)
def song(g, t, d, w):                                      # Radio spielt, Karton moechte tanzen
    J = W_(w, 5, d, .6); ruhig(g, t, d); g.ground(); table(g, 780, w=330, h=300); g.box(780, GY - 380, 260, 150, 20, 14, 10); [g.circ(780 + q * 72, GY - 372, 42 + 3 * math.sin(t * 14), None, 8) for q in (-1, 1)]; noten(g, 780, GY - 500, t); f = du(g, 330, GY, 1.35, look=(.7, 0) if t < J else (-.6, .5), brow=0 if t < J else -1, mouth=.5 if t < J else -.6, hl=(-110, 90), hr=(50, 140) if t < J else (110, 10), bl=1, br=-1); karton(g, f['hl'][0] - 20, f['hl'][1] + 150, .72, 7 * math.sin(t * 7) * (t < J), look=(.9, -.3), mund=1.8 if t < J else -1., t=t); sag(g, 420, 300, 380, "Not yet.", (t - J) / .2, (-60, 130), 62)
def pour(g, t, d, w):                                      # Mitternacht, grauer dicker Klumpen
    A, B = W_(w, 4, d, .5), W_(w, 6, d, .72); ruhig(g, t, d, 48); clock(g, 830, 330, 120, 0); g.ground(); table(g, 640, w=560, h=300); k = ss((t - A + .15) / .4); f = du(g, 230, GY, 1.35, look=(.8, .4), brow=1 if t < B else 3, mouth=.6 if t < B else (17, 14), hl=(-50, 140), hr=(120, -30), br=-1, hx=0 if t < B else -14)
    glas(g, 660, GY - 306, ss((t - A) / .7) * .9, 120, 1.25); 0 < k and t < A + 1.1 and strahl(g, 560, GY - 610, 660, GY - 320, ss((t - A) / .25), 120); karton(g, 430, GY - 470 if k > 0 else GY - 470, .8, 68 * k, look=(.5, 0), mund=-1.2, brow=2, v=170, t=t, glanz=.08)
    if t > B: [g.line([(610 + i * 50, GY - 490 - 20 * math.sin(t * 5 + i)), (630 + i * 50, GY - 530, 610 + i * 50, GY - 575 - 20 * math.sin(t * 5 + i))], 9, 170) for i in range(3)]
def breakfast(g, t, d, w):                                 # Morgen: Fenster, Karton strahlt, Glas voll
    A = W_(w, 6, d, .55); k = ss((t - A + .3) / .4); ruhig(g, t, d, 74, .06); g.glow(800, 380, 420, 255, .4); g.box(800, 380, 300, 330, 12, 30, 11); g.circ(800, 420, 80, 250, 0); g.line([(800, 215), (800, 545)], 8, 160); g.line([(650, 380), (950, 380)], 8, 160); g.ground(); table(g, 640, w=560, h=300); du(g, 230, GY, 1.35, look=(.8, .2), brow=1, mouth=2., hl=(-50, 140), hr=(120, -30), br=-1); glas(g, 660, GY - 306, ss((t - A) / .6) * .95, 250, 1.25); k > 0 and t < A + .8 and strahl(g, 560, GY - 610, 660, GY - 320, ss((t - A) / .25)); karton(g, 430, GY - 470, .8, 68 * k, look=(0, 0), mund=1.8, t=t)
def share(g, t, d, w):                                     # zwei Glaeser, Nachbar strahlt
    k = ss((t - .5) / .5); ruhig(g, t, d, 70); g.ground(); tuerr(g, 860, GY, 290, 720); f = du(g, 270, GY, 1.35, look=(.8, 0), brow=1, mouth=2., hl=(-80, 90), hr=(140, 40), bl=1, br=-1); n = nachbar(g, 830, 1.25, look=(.8, 0), brow=1, mouth=2.2, hl=(-60, 130), hr=(130, 40 - 20 * k), br=-1); X, Y = n['hr']; glas(g, X - 12, Y + 30, .9, 250, .95); X, Y = f['hr']; glas(g, X + 12, Y + 30, .9, 250, .95); karton(g, 150, GY, .8, look=(.8, -.4), mund=1.9, t=t)
def dance(g, t, d, w):                                     # Kuechentanz, Karton tanzt mit
    z = math.sin(t * 8); ruhig(g, t, d, 76); g.ground(); kuehl(g, 890, 0); noten(g, 470, 420, t); du(g, 330 + 16 * z, GY - 16 * abs(z), 1.4, look=(.3, 0), brow=1, mouth=2.4, lean=6 * z, hl=(-110, -100 + 60 * z), hr=(110, -100 - 60 * z), bl=1, br=-1, fl=-40, fr=40); karton(g, 570, GY - 22 * abs(math.cos(t * 8)), .85, -8 * z, mund=2., t=t)
def full(g, t, d, w):                                      # Blick auf den Karton: randvoll, laeuft ueber
    ruhig(g, t, d, 80, .08); g.ground(); karton(g, CX, GY, 2., mund=1.9, look=(0, -.3), t=t, glanz=.45); du(g, 180, GY, .95, look=(.6, -.6), mouth=2., brow=1, hl=(-60, 120), hr=(80, -90), br=-1)
    for i in range(9): k = (t * .7 + i / 9) % 1; a = -math.pi * (.15 + .7 * i / 8); star(g, CX + math.cos(a) * (240 + 260 * k), GY - 640 + math.sin(a) * (120 + 220 * k), 26 * math.sin(math.pi * k))
def ende(g, t, d, w):                                      # Tuer auf, beide gehen mit dem Karton los
    A = W_(w, 7, d, .6); ruhig(g, t, d, 78); g.ground(); kuehl(g, 850, 1.); k = ss(t / d); du(g, lerp(560, 420, k), GY, 1.35, flip=True, look=(.6, 0), mouth=2., brow=1, walk=t * 3); karton(g, lerp(330, 190, k), GY - 14 * abs(math.sin(t * 9)), .85, 4 * math.sin(t * 9), mund=1.9, look=(-.4, 0), t=t)

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {k: .14 for k in SZENEN if k != "hook"}
WISCH = set()
RUHIG = set(SZENEN)
