"""me037 - Piano (ruhig erzaehlt, §00). Der aufgeschobene Anruf ist ein Klavier, das du ueberall hinschleppst."""
import math, numpy as np
from leucht import *
from shower_idea import W_
from the_plant import du
from payday_funeral import tuerr
from saturday_train import mond
from last_today import sag, handy
from good_mood import nachbar

SKRIPT = [
 (1, "You're dragging | a *piano.*", [("hook", 0)]),
 (1, "You take it | to *work.*", [("work", 0)]),
 (1, "You take it | to *bed.*", [("bed", 0)]),
 (1, "It's *not* | a piano.", [("reveal", 0)]),
 (1, "It's a | *phone* call.", []),
 (1, "You've put it off | for *three* weeks.", []),
 (1, "Every day, | it gets *heavier.*", [("heavier", 0)]),
 (1, "So you *stop.*", [("call", 0)]),
 (1, "And you *call.*", []),
 (1, "It takes | *two* minutes.", []),
 (1, "And the piano | is *gone.*", [("gone", 0)]),
 (1, "The call | was never *heavy.*", [("ende", 0)]),
 (1, "*Carrying* it was.", []),
]
def ruhig(g, t, d, v=56, z=.05, x=CX, hx=CX): g.halo = (hx, 720, 820, v); g.cam(1 + z * ss(t / d), x, CY + 10)
def klavier(g, x, y=GY, s=1., v=24, zettel=None, r=0., a=1.):
    """aufrechtes Klavier, y = Boden, von vorn"""
    oa = g.al; g.al *= a; g.push(x, y, r, s); g.box(0, -262, 420, 400, 14, v, 11); g.box(0, -478, 456, 36, 10, v + 20, 10); g.box(0, -235, 470, 30, 8, v + 20, 9); g.box(0, -196, 440, 54, 4, 250, 0)
    for i in range(1, 14): g.line([(-220 + i * 31.4, -222), (-220 + i * 31.4, -170)], 4, 0)
    for i in range(13):
        if i % 7 not in (2, 6): g.line([(-220 + (i + 1) * 31.4, -222), (-220 + (i + 1) * 31.4, -192)], 15, 0)
    [g.line([(q * 195, -168), (q * 195, -44)], 16) for q in (-1, 1)]; [g.circ(q * 180, -20, 19, 0, 10) for q in (-1, 1)]; [g.line([(q * 24, -40), (q * 24, -62)], 12, 200) for q in (-1, 1)]
    if zettel: g.box(0, -372, 300, 120, 8, 250, 0); g.text(zettel, 0, -350, 66, 0)
    g.pop(); g.al = oa
def seil(g, x0, y0, x1, y1): g.line([(x0, y0), ((x0 + x1) / 2, (y0 + y1) / 2 + 14, x1, y1)], 9, 210)

def hook(g, t, d, w):                                      # Bild 0: du ziehst ein Klavier am Seil
    z = ss((math.sin(t * 5) + 1) / 2); dx = 30 * t; ruhig(g, t, d, 66, .05); g.ground(); klavier(g, 300 + dx, GY, 1.05, r=.5 * math.sin(t * 10)); f = du(g, 690 + dx, GY, 1.35, look=(.6, .2), brow=-2, mouth=(17, 6), lean=22 + 6 * z, hl=(-70, 50), hr=(-40, 70), fl=-60 + 24 * z, fr=40 + 24 * z, bl=1, br=1); X, Y = f['hl']; seil(g, X, Y, 548 + dx, GY - 290); [g.line([(f['head'][0] + 84 + 14 * i, f['head'][1] - 40 + 40 * i + 20 * ((t * 2) % 1)), (f['head'][0] + 92 + 14 * i, f['head'][1] - 14 + 40 * i + 20 * ((t * 2) % 1))], 8, 220) for i in range(2)]
def work(g, t, d, w):                                      # Fahrstuhl/Buero: Kollege klemmt daneben
    ruhig(g, t, d, 58); g.ground(); g.box(CX, GY - 440, 980, 880, 16, 10, 12); g.box(CX, GY - 820, 240, 76, 12, 0, 8); g.text("OFFICE", CX, GY - 803, 48); klavier(g, 660, GY, 1.0); f = du(g, 240, GY, 1.3, look=(-.2, -.6), brow=0, mouth=.1, hl=(-50, 140), hr=(110, 70), br=-1); seil(g, *f['hr'], 455, GY - 300); nachbar(g, 950, .95, look=(.9, -.2), brow=3, mouth=(11, 9), hl=(-20, 130), hr=(20, 120))
def bed(g, t, d, w):                                       # im Bett, das Klavier liegt auf dir
    ruhig(g, t, d, 44, .06); mond(g, 880, 330, 60); g.ground(); g.box(CX, GY - 130, 900, 120, 26, 26, 11); g.line([(100, GY - 420), (100, GY)], 18); g.line([(980, GY - 250), (980, GY)], 18); g.box(210, GY - 215, 200, 66, 26, 235, 0); a = 1 + .02 * math.sin(t * 2.4); X, Y = 225, GY - 285; g.circ(X, Y, 74, 0, 15); [g.line([(X - 62 + 4, Y - 46 + q * 18), (X - 108, Y - 66 + q * 26)], 9) for q in (0, 1)]; [g.oval(X + q * 24 + 6, Y - 6, 9, 15 if t % 2.4 > .12 else 2, 255, 0) for q in (-1, 1)]; g.line([(X - 16, Y + 36), (X + 4, Y + 26, X + 24, Y + 36)], 8); g.fill([(300, GY - 190), (310, GY - 262 * a), (940, GY - 262 * a), (960, GY - 190)], 46, w=10, corner=30); klavier(g, 640, GY - 256 * a, .9, r=-2 + .6 * math.sin(t * 2.4))
def reveal(g, t, d, w):                                    # Klavier bekommt den Zettel CALL und drei Kalenderwochen
    A, B = W_(w, 6, d, .35), W_(w, 12, d, .7); ruhig(g, t, d, 62, .07); g.ground(); k = back(c01((t - A) / .25)) if t > A else 0; klavier(g, 640, GY, 1.3); du(g, 190, GY, 1.2, look=(.8, 0), brow=3 if t < B else 0, mouth=(12, 10) if t < B else -.8, hl=(-50, 140), hr=(50, 140))
    if k > 0: g.glow(640, GY - 480, 300, 255, .25); g.push(640, GY - 470, -3, k); g.box(0, 0, 440, 160, 12, 250, 0); g.text("CALL DENTIST", 0, 20, 56, 0); g.pop()
    for i in range(3):
        q = c01((t - B + .2 - i * .18) / .2)
        if q > 0: g.push(440 + i * 200, 350, 0, back(q)); g.box(0, 0, 160, 150, 12, 0, 9); g.line([(-76, -40), (76, -40)], 8); g.text("WEEK", 0, -50, 30); g.text(str(i + 1), 0, 48, 84); g.pop()
def heavier(g, t, d, w):                                   # es waechst, du wirst kleiner
    k = ss((t - .3) / max(.6, d * .6)); ruhig(g, t, d, 50, .03); g.ground(); klavier(g, lerp(300, 360, k), GY, lerp(1.0, 1.7, k), r=.5 * math.sin(t * 10)); s = lerp(1.25, .95, k); f = du(g, lerp(740, 860, k), GY, s, look=(.3, .6), brow=-2, mouth=(17, 6), lean=26 + 4 * math.sin(t * 5), hl=(-70, 50), hr=(-40, 70), fl=-60, fr=54, bl=1, br=1); seil(g, *f['hl'], lerp(535, 760, k), GY - lerp(300, 400, k))
def call(g, t, d, w):                                      # stehen bleiben, Seil faellt, Anruf; Klavier schrumpft waehrend der 2 Minuten
    A, B = W_(w, 3, d, .35), W_(w, 6, d, .65); k = ss((t - B + .1) / max(.5, d - B)); ruhig(g, t, d, 64, .06); g.ground(); klavier(g, 330, GY, lerp(1.25, .55, k)); f = du(g, 800, GY, 1.45, flip=True, look=(.2, .1), brow=1 if t > A else 3, mouth=.2 if t < A else (12, 5 + 7 * abs(math.sin(t * 8))) if t < B else 1.6, hl=(-60, 130), hr=(60, 130) if t < A - .1 else (62, -40), br=1); t > A - .1 and handy(g, f)
    if t > B: g.text(f"{int(2 * k)}:{int(120 * k) % 60:02d}", 400, 400, 130)
    elif t < A: seil(g, 690, GY - 8, 560, GY - 8)
def gone(g, t, d, w):                                      # puff, leer, du streckst dich
    k = c01(t / .5); ruhig(g, t, d, 76, .06); g.ground(); k < 1 and klavier(g, 330, GY, .55 * (1 - in2(k)) + .02, a=1 - k); [star(g, 330 + math.cos(a) * 210 * out3(t / .6), GY - 140 + math.sin(a) * 170 * out3(t / .6), 30 * (1 - c01((t - .2) / .8))) for a in np.linspace(0, 2 * math.pi, 9)[:-1]]; u = ss((t - .4) / .5); du(g, 700, GY - 26 * abs(math.sin(t * 5)) * u, 1.45, look=(-.5, 0), brow=1, mouth=2.2, hl=(-60 - 50 * u, 130 - 230 * u), hr=(60 + 50 * u, 130 - 230 * u), bl=1, br=-1)
def ende(g, t, d, w):                                      # leicht wie eine Feder: du gehst, das Handy huepft auf der Hand
    J = W_(w, 6, d, .6); ruhig(g, t, d, 78, .05); g.ground(); tuerr(g, 900, GY, 220, 700); x = lerp(290, 640, ss(t / d)); f = du(g, x, GY - 16 * abs(math.sin(t * 6)), 1.45, look=(.7, -.2), brow=1, mouth=2.2, walk=t * 3.4, hl=(-120, -60)); h = 46 * abs(math.sin(t * 5)); X, Y = f['hl']; g.glow(X, Y - 60 - h, 170, 255, .4); g.push(X, Y - 62 - h, 10 * math.sin(t * 5)); g.box(0, 0, 62, 104, 12, 250, 0); g.pop()

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {k: .14 for k in SZENEN if k != "hook"}
WISCH = set()
RUHIG = set(SZENEN)
