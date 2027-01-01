"""me030 - Your Own Little Cloud (ruhig erzaehlt, PRODUKTIONSREGELN §00). Schlechte Laune ist eine Wolke ueber dir; du fuetterst sie, bis du jemanden findest, der Regen braucht."""
import math, numpy as np
from leucht import *
from shower_idea import W_
from the_plant import du
from last_night_you import bett, imbett, kissen
from good_human import tasse, stadt
from payday_funeral import tuerr, mond
from not_here import sitz

SKRIPT = [
 (1, "You woke up | under your own | little *cloud.*", [("wake", 0)]),
 (1, "Nothing happened. | It was just *there.*", [("there", 0)]),
 (1, "But then | you *fed* it.", [("feed", 0)]),
 (1, "You complained | about the *coffee.*", [("coffee", 0)]),
 (1, "It *grew.*", []),
 (1, "You complained | about the *bus.*", [("bus", 0)]),
 (1, "It *grew.*", []),
 (1, "You read | the *comments.*", [("comments", 0)]),
 (1, "Now it has *thunder.*", []),
 (1, "So *nobody* | sits next to you.", [("bench", 0)]),
 (1, "You try to *run.*", [("run", 0)]),
 (1, "But it's *faster* | than you.", []),
 (1, "Then you see | your *neighbor.*", [("neighbor", 0)]),
 (1, "Her flowers | are *thirsty.*", []),
 (1, "And her can | is *empty.*", []),
 (1, "So you stand | next to her *flowers.*", [("stand", 0)]),
 (1, "And you just *rain.*", []),
 (1, "She *laughs.*", [("laugh", 0)]),
 (1, "Then *you* laugh.", []),
 (1, "And your cloud | gets *smaller.*", []),
 (1, "By dinner, | it fits in a *cup.*", [("cup", 0)]),
 (1, "It might come back | *tomorrow.*", [("tomorrow", 0)]),
 (1, "But now you know | who *needs* the rain.", [("again", 0)]),
]

def ruhig(g, t, d, v=56, z=.05, x=CX, hx=CX): g.halo = (hx, 720, 820, v); g.cam(1 + z * ss(t / d), x, CY + 10)
def wolke(g, x, y, s=1., t=0, v=235, mund=-.6, boese=0., regen=0, blitz=0., look=0):   # Wolke mit Gesicht; regen = y, bis wohin es regnet
    y += 6 * math.sin(t * 1.8)
    if regen:
        r = np.random.RandomState(3); L = regen - y - 40 * s
        for i in range(int(12 * s) + 5): X = x + r.uniform(-135, 135) * s; p = (r.uniform() + t * (900 / max(L, 200)) * r.uniform(.8, 1.1)) % 1; Y = y + 50 * s + L * p; Y < regen - 34 and g.line([(X, Y), (X - 4, Y + 32)], 7, 215, .85)
    g.push(x, y, 0, s); [g.circ(a, b, c, v, 0) for a, b, c in ((-95, 10, 56), (-45, -36, 66), (34, -48, 76), (100, 4, 62))]; g.box(0, 26, 260, 82, 40, v, 0)
    [g.oval(q * 26 + look * 12, 2, 8, 13, 0, 0) for q in (-1, 1)]; boese and [g.line([(q * 48 + look * 12, -32), (q * 14 + look * 12, -18)], 9, 0) for q in (-1, 1)]
    if isinstance(mund, tuple): g.oval(look * 12, 34, mund[0], mund[1], 0, 0)
    else: g.line([(-18 + look * 12, 34 - mund * 5), (look * 12, 34 + mund * 14, 18 + look * 12, 34 - mund * 5)], 8, 0)
    g.pop()
    if blitz > 0: x += 130 * s; g.fill([(x - 10 * s, y + 66 * s), (x - 66 * s, y + 190 * s), (x - 18 * s, y + 178 * s), (x - 54 * s, y + 300 * s), (x + 46 * s, y + 150 * s), (x, y + 158 * s), (x + 36 * s, y + 66 * s)], 255, a=blitz)
def blumen(g, x, k=0.):                                    # Beet: k 0 = welk, 1 = aufgerichtet
    g.box(x, GY - 34, 400, 68, 10, 16, 10)
    for i, h in enumerate((190, 240, 180)): X = x - 125 + i * 125; q = lerp(1, 0, k); tx, ty = X + 66 * q, GY - 68 - h * (1 - .42 * q); g.line([(X, GY - 68), (X + 4 * q, GY - 68 - h * 1.05, tx, ty)], 10, 220); g.line([(X, GY - 120), (X + 30, GY - 140 + 26 * q)], 9, 200); v = int(lerp(150, 250, k)); [g.circ(tx + 25 * math.cos(a), ty + 25 * math.sin(a), 16, v, 0) for a in np.arange(6) * math.pi / 3]; g.circ(tx, ty, 13, 0, 0)
def kanne(g, x, y, r=0, s=1.): g.push(x, y, r, s); g.line([(-40, -8), (-104, -70)], 14, 235); g.line([(-124, -56), (-88, -92)], 13, 235); g.box(0, 0, 100, 96, 10, 40, 10); g.line([(46, -34), (100, -20, 48, 34)], 11, 235); g.pop()
def oma(g, x, s=1.25, **k): return fig(g, x, GY, s, True, hair='bun', **k)
def tisch(g, x=CX, b=620): table(g, x, GY, b, 250)

def wake(g, t, d, w):                                      # Bild 0: du im Bett, es regnet dir ins Gesicht
    ruhig(g, t, d, 62, .06); g.ground(); kissen(g, 300, 900, -70); f = imbett(g, 400, 1.3, du, look=(.1, -.7), brow=3, mouth=(11, 8), hl=(-30, 100), hr=(70, 96)); bett(g, 620, 1., 1.25); wolke(g, f['head'][0], 370, 1.25, t, regen=f['head'][1] - 90, mund=.5)
def there(g, t, d, w): ruhig(g, t, d, 56); g.ground(); k = W_(w, 2, d, .45); f = du(g, CX, GY, 1.4, look=(0, -.8), brow=2, mouth=-.2, hl=(-110, 10) if t > k else (-50, 140), hr=(110, 10) if t > k else (50, 140), bl=1, br=-1); wolke(g, CX, 270, .9, t, regen=f['head'][1] - 90, mund=.6)
def feed(g, t, d, w):                                      # du fuetterst sie mit dem Loeffel
    ruhig(g, t, d, 60); g.ground(); f = du(g, 330, GY, 1.4, look=(.7, -.5), brow=2, mouth=.2, hl=(-30, 60), hr=(140, -70), br=1); X, Y = f['hr']; g.line([(X - 10, Y + 24), (X + 92, Y - 60)], 13); g.oval(X + 108, Y - 74, 32, 20, 240, 0); wolke(g, X + 290, Y - 130, 1.25, t, mund=(26, 12 + 10 * abs(math.sin(t * 6))), look=-1); X, Y = f['hl']; g.fill([(X - 70, Y - 20), (X + 70, Y - 20), (X + 40, Y + 40), (X - 40, Y + 40)], 235, corner=16)
def motz(t): return (14, 4 + 8 * abs(math.sin(t * 9)))
def coffee(g, t, d, w):                                    # Kaffee schuld, Wolke waechst
    J = W_(w, 6, d, .75); k = back(c01((t - J) / .4)) if t > J else 0; ruhig(g, t, d, 56); g.ground(); f = du(g, 330, GY, 1.2, look=(.7, .3), brow=-2, mouth=motz(t) if t < J else -1.2, hl=(-60, 100), hr=(130, 20), br=-1); tisch(g, 760, 480); tasse(g, 720, GY - 256, 1.5, t); wolke(g, 350, 330, .95 + .35 * k, t, int(235 - 20 * k), regen=f['head'][1] - 90, mund=.8)
def bus(g, t, d, w):                                       # der Bus faehrt weg
    J = W_(w, 6, d, .75); k = back(c01((t - J) / .4)) if t > J else 0; ruhig(g, t, d, 56); x = 820 + 330 * in2(t / d); g.box(x, GY - 210, 520, 330, 26, 14, 12); [g.box(x - 170 + i * 115, GY - 270, 88, 110, 8, 90, 7) for i in range(4)]; [g.circ(x + q, GY - 34, 40, 10, 12) for q in (-150, 150)]; g.ground(); f = du(g, 330, GY, 1.2, look=(.8, 0), brow=-2, mouth=motz(t) if t < J else -1.2, hl=(-60, 100), hr=(120, -80 + 20 * math.sin(t * 9)), br=1); wolke(g, 350, 330 - 10 * k, 1.3 + .25 * k, t, int(215 - 30 * k), regen=f['head'][1] - 90, mund=1.)
def comments(g, t, d, w):                                  # Kommentare, dann Donner
    J = W_(w, 7, d, .8); q = t - J; b = max(0, 1 - q / .7) if q > 0 else 0; ruhig(g, t, d, 56); g.ground(); f = du(g, 300, GY, 1.2, look=(.3, .7) if q < 0 else (.1, -.7), brow=-2 if q < 0 else 3, mouth=-1.3 if q < 0 else (13, 11), hl=(-60, 120), hr=(90, 40), br=-1); X, Y = f['hr']; g.box(X, Y - 26, 50, 84, 9, 250, 0); g.glow(X, Y - 26, 130, 255, .25)
    for i, s in enumerate(("Boo.", "Wrong.", "Ugh.")): k = c01((t - .15 - i * .35) / .16); k > 0 and (g.push(850, 610 + i * 150, 0, back(k)), g.box(0, 0, 300, 112, 30, 0, 9), g.text(s, 0, 24, 66), g.pop())
    wolke(g, 340, 315, 1.55 + .15 * c01(q / .3), t, 150, boese=1, regen=f['head'][1] - 90, blitz=min(1, b * 2), look=.3)
def bench(g, t, d, w):                                     # alle ruecken weg
    ruhig(g, t, d, 50); g.ground(); g.line([(60, GY - 180), (1020, GY - 180)], 24, 235); [g.line([(x, GY - 170), (x, GY)], 14, 200) for x in (110, 970)]; Y = GY - 194 + 222 * 1.2; S = dict(sit=True, fl=(76, 136), fr=(104, 136), shadow=False); k = ss((t - .3) / 1.1)
    f = du(g, 260, Y, 1.2, look=(.8, 0), brow=2, mouth=-1.2, hl=(20, 100), hr=(60, 100), **S); fig(g, lerp(600, 725, k), Y, 1.15, True, hair='pony', look=(.6, -.3), brow=2, mouth=(8, 6), hl=(20, 100), hr=(70, 40), br=-1, **S); fig(g, lerp(840, 925, k), Y, 1.15, True, hair='cap', look=(.6, -.3), brow=2, mouth=-.6, hl=(20, 100), hr=(60, 100), **S); wolke(g, 330, 330, 1.7, t, 150, boese=1, regen=f['head'][1] - 90, look=.6)
def run(g, t, d, w):                                       # du rennst, die Wolke ueberholt und wartet vorne
    J = W_(w, 6, d, .5); k = ss((t - J + .5) / .7); g.halo = (CX, 720, 820, 58); g.cam(1.02, CX, CY + 10); [g.box((x - t * 260) % 1500 - 200, GY - h / 2, 220, h, 6, 8, 7, 70) for x, h in ((100, 360), (420, 500), (760, 420), (1120, 540))]; g.ground(); du(g, 420, GY, 1.35, walk=t * 3.2, look=(.6, -.3 * k), brow=3, mouth=(15, 12), lean=12, hr=(130, 0), hl=(-90, 80)); wolke(g, lerp(290, 740, k), 315 - 40 * math.sin(math.pi * k), 1.55, t, 150, boese=1, mund=lerp(-.6, 1.4, k), look=lerp(1, -1, k), regen=GY if k > .95 else 560)
def neighbor(g, t, d, w):                                  # Nachbarin, welke Blumen, leere Kanne
    J = W_(w, 9, d, .72); k = ss((t - J) / .3); ruhig(g, t, d, 58); g.ground(); blumen(g, 330); f = oma(g, 790, 1.35, look=(.6, .5), brow=2, mouth=-1, hl=(-50, 140), hr=(120, lerp(60, -10, k)), br=-1); X, Y = f['hr']; kanne(g, X - 30, Y + 50, -58 * k, 1.1)
    if k >= 1: p = ((t - J) * 1.1) % 1; g.circ(X - 160, lerp(Y + 60, 1000, p * p), 9, 240, 0)
def stand(g, t, d, w):                                     # du stellst dich dazu und regnest
    J = W_(w, 11, d, .65); k = ss((t - J) / (d - J)); a = ss(t / (J * .6)); ruhig(g, t, d, 60); g.ground(); x = lerp(60, 200, a); blumen(g, 500, k); f = du(g, x, GY, 1.2, look=(.7, .2), brow=2, mouth=-.2 if t < J else .8, hl=(-50, 140), hr=(50, 140), **(dict(walk=t * 2) if a < 1 else {})); oma(g, 900, 1.25, look=(.6, 0), brow=3, mouth=(10, 9), hl=(-50, 140), hr=(50, 140)); wolke(g, lerp(x + 60, 470, ss((t - J + .4) / .5)), 312, 1.6, t, int(lerp(150, 200, k)), boese=k < .4, mund=lerp(-.6, .8, k), regen=(GY - 330) if t > J else f['head'][1] - 90, look=.6)
def laugh(g, t, d, w):                                     # sie lacht, du lachst, die Wolke schrumpft
    J = W_(w, 3, d, .3); K = W_(w, 8, d, .75); k = ss((t - K + .3) / .8); z = math.sin(t * 9); ruhig(g, t, d, 62); g.ground(); blumen(g, 520, 1.); u = t > J; du(g, 200, GY, 1.3, look=(.7, 0), brow=1 if u else 2, blink=.1 if u else None, mouth=(16, 13) if u else .6, lean=3 * z * u, hl=(-60, 110), hr=(70, 100)); oma(g, 880, 1.25, look=(.6, 0), brow=1, blink=.1, mouth=(16, 13), lean=3 * z, hl=(-60, 110), hr=(40, 90)); wolke(g, 500, 340, lerp(1.6, .7, k), t, int(lerp(200, 245, k)), mund=1.2, regen=(GY - 330) if k < .3 else 0)
def cup(g, t, d, w):                                       # Abend: die Wolke sitzt in der Tasse
    ruhig(g, t, d, 60, .08); clock(g, 520, 300, 88, 19); g.ground(); du(g, 270, GY, 1.3, look=(.8, .2), brow=2, mouth=1.8, hl=(-50, 130), hr=(110, 60), br=-1); tisch(g, 730, 560); g.push(740, GY - 258, 0, 2.6); g.line([(36, -66), (72, -66, 70, -40), (68, -18, 34, -20)], 10); g.pop(); wolke(g, 740, GY - 510, .72, t, 245, mund=1.); g.push(740, GY - 258, 0, 2.6); g.fill([(-42, -84), (42, -84), (36, 0), (-36, 0)], 40, w=6, corner=8); g.pop()
def tomorrow(g, t, d, w):                                  # Nacht: du schlaefst, die Wolke steigt aus der Tasse
    k = ss(t / d); ruhig(g, t, d, 46); g.box(250, 400, 270, 300, 8, 16, 11); mond(g, 250, 390, 56); g.ground(); f = imbett(g, 330, 1.2, du, look=(0, .2), blink=.05, brow=0, mouth=.8, hl=(-10, 100), hr=(80, 96)); bett(g, 540, 1., 1.15); g.box(925, GY - 110, 170, 220, 8, 14, 10); wolke(g, lerp(920, 860, k), lerp(GY - 340, 560, k), lerp(.55, .75, k), t, 240, mund=.8, look=-1); g.push(920, GY - 222, 0, 1.3); g.fill([(-42, -84), (42, -84), (36, 0), (-36, 0)], 40, w=8, corner=8); g.pop()
def again(g, t, d, w):                                     # am Morgen gehst du mit der Wolke direkt zu ihr
    k = ss(t / (d * .55)); z = math.sin(t * 7); ruhig(g, t, d, 64); g.ground(); x = lerp(80, 290, k); blumen(g, 600, 1.); du(g, x, GY, 1.3, look=(.7, 0), brow=2, mouth=2.2, hl=(-50, 140), **(dict(walk=t * 2) if k < 1 else dict(hr=(110, -100 + 16 * z), br=1))); oma(g, 920, 1.25, look=(.7, 0), brow=1, mouth=2.2, hl=(-46, 140), hr=(100, -100 - 16 * z), br=1); wolke(g, lerp(x + 40, 560, ss((t - d * .4) / .6)), 340, 1.0, t, 245, mund=1.4, look=.5, regen=(GY - 330) if t > d * .5 else 0)

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {"there": .14, "coffee": .14, "bus": .14, "comments": .14, "bench": .14, "run": .12, "neighbor": .14, "stand": .14, "cup": .14, "tomorrow": .14, "again": .14}
WISCH = set()
RUHIG = set(SZENEN)
