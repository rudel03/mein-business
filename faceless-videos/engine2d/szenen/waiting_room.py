"""me028 - The Waiting Room (ruhig erzaehlt, PRODUKTIONSREGELN §00). Du wartest auf das Gefuehl, bereit zu sein."""
import math, numpy as np
from leucht import *
from shower_idea import W_
from the_plant import du
from payday_funeral import tuerr
from not_here import sitz

SKRIPT = [
 (1, "You've been waiting | so long, | a *spider* moved in.", [("spider", 0)]),
 (1, "You're waiting | to feel *ready.*", [("ready", 0)]),
 (1, "You even took | a number. | *Forty-seven.*", [("number", 0)]),
 (1, "Ready for the *gym.*", [("gym", 0)]),
 (1, "Ready for | the new *job.*", [("job", 0)]),
 (1, "Ready to | say *hi.*", [("hi", 0)]),
 (1, "But *nobody* | calls you.", [("nobody", 0)]),
 (1, "Then a guy | walks *in.*", [("guy", 0)]),
 (1, "He has *no* number.", []),
 (1, "And his knees | are *shaking.*", [("knees", 0)]),
 (1, "But he walks | straight | to the *door.*", [("walks", 0)]),
 (1, "And it *opens.*", []),
 (1, "So you yell: | How did you know | you're *ready?*", [("yell", 0)]),
 (1, "He says: | I'm *not.*", []),
 (1, "So you look | at the *counter.*", [("counter", 0)]),
 (1, "There's *nobody* there.", []),
 (1, "There never *was.*", []),
 (1, "So you *stand* up.", [("stand", 0)]),
 (1, "Now *your* knees | are shaking.", []),
 (1, "You *push* the door.", [("push_", 0)]),
 (1, "And inside, | *everybody's* knees | are shaking.", [("inside", 0)]),
]

def ruhig(g, t, d, v=56, z=.05, x=CX, hx=CX): g.halo = (hx, 720, 820, v); g.cam(1 + z * ss(t / d), x, CY + 10)
def spinne(g, x, y, s=1., wink=0, t=0):
    g.push(x, y, 0, s); [g.line([(q * 26, -6 + i * 12), (q * (64 + 6 * i), -34 + i * 22 - (46 * wink if q > 0 and i == 0 else 0)), (q * (82 - 4 * i), 16 + i * 20 - (110 * wink if q > 0 and i == 0 else 0))], 8, 235, corner=6) for q in (-1, 1) for i in range(4)]; g.circ(0, 6, 42, 0, 11); [g.oval(q * 14, -2, 8, 11, 255, 0) for q in (-1, 1)]; g.line([(-13, 20), (0, 30, 13, 20)], 6); g.pop()
def web(g, x, y, r, a0, a1, v=150):                        # Netzfaecher aus der Ecke x,y
    A = [math.radians(lerp(a0, a1, i / 4)) for i in range(5)]; [g.line([(x, y), (x + math.cos(a) * r, y + math.sin(a) * r)], 5, v) for a in A]; [g.line([(x + math.cos(a) * r * q, y + math.sin(a) * r * q) for a in A], 4, v) for q in (.3, .5, .7, .9)]
def schild(g, x, y, txt="READY", b=250): g.box(x, y, b, 92, 10, 0, 10); g.text(txt, x, y + 22, 58)
def zettel(g, x, y, txt="47", s=1., r=0): g.push(x, y, r, s); g.box(0, 0, 116, 84, 8, 250, 0); g.text(txt, 0, 22, 60, 0); g.pop()
def zit(t, a=1.): z = 9 * math.sin(t * 26) * a; return dict(fl=-46 + z, fr=46 - z)
def knie(g, x, s, t, a=1.):                                # Zitterstriche neben den Knien
    if a > 0:
        for q in (-1, 1): [g.line([(x + q * (92 + 22 * i) * s, GY - 150 * s), (x + q * (100 + 22 * i) * s, GY - 124 * s), (x + q * (92 + 22 * i) * s, GY - 98 * s)], 7, 230 - 70 * i, a * (.6 + .4 * math.sin(t * 13 + i))) for i in range(2)]
def typ(g, x, s=1.35, **k): return fig(g, x, GY, s, hair='cap', **k)
def warte(g, x=250, s=1.3, **k): return du(g, x + 20, **{**dict(hl=(26, 96), hr=(66, 96)), **k, **sitz(g, x, s)})
def tuer(g, x=850, auf=0.): tuerr(g, x, GY, 250, 640, auf); schild(g, x, GY - 720)

def spider(g, t, d, w):                                    # Bild 0: du im Spinnennetz, die Spinne winkt
    ruhig(g, t, d, 62, .07); web(g, 60, 240, 560, 4, 76, 170); g.ground(); f = warte(g, 400, 1.5, look=(.5, -.5), brow=2, mouth=-.8); X, Y = f['head']; [g.line([(X - 60, Y - 30 + i * 60), (90, 380 + i * 190)], 5, 170) for i in range(3)]; [g.line([(X + 60, Y + i * 40), (700, 900 + i * 60)], 5, 170) for i in range(2)]; y = 520 + 14 * math.sin(t * 2); g.line([(760, 0), (760, y - 50)], 6, 200); spinne(g, 760, y, 1.6, .6 + .4 * math.sin(t * 6))
def ready(g, t, d, w): ruhig(g, t, d, 56); tuer(g); g.ground(); warte(g, 260, 1.3, look=(.8, -.3), brow=2, mouth=-.2); web(g, 60, 420, 260, 0, 80, 110)
def schalter(g, alt=0):                                    # leerer Schalter mit Klingel, alt = Spinnweben
    g.box(740, 380, 420, 190, 14, 0, 11); g.text("NOW SERVING", 740, 344, 48, 200); g.text("0", 740, 444, 100); g.box(740, GY - 170, 500, 340, 10, 14, 13); g.line([(470, GY - 346), (1010, GY - 346)], 20); g.box(890, GY - 392, 110, 26, 6, 235, 0); g.fill([(845, GY - 404), (852, GY - 452, 890, GY - 456), (928, GY - 452, 935, GY - 404)], 245); alt and (web(g, 500, GY - 350, 210, -90, 0, 170), spinne(g, 690, GY - 400, .7))
def number(g, t, d, w): j = W_(w, 5, d, .5); ruhig(g, t, d, 60); g.ground(); schalter(g); f = warte(g, 150, 1.2, look=(.7, -.1), brow=1, mouth=1.3, hr=(130, -40), br=-1); X, Y = f['hr']; g.glow(X + 120, Y - 60, 260, 255, .25); zettel(g, X + 120, Y - 50, "47", 2.0 + .2 * math.exp(-((t - j) / .16) ** 2), 4)
def traum(g, t, d, was):                                   # Denkblase gross, darunter du auf dem Stuhl
    ruhig(g, t, d, 58); g.ground(); warte(g, 230, 1.05, look=(.6, -.6), brow=2, mouth=1.); [g.circ(x, y, r, 0, 9) for x, y, r in ((360, 690, 16), (424, 640, 26))]; g.box(680, 470, 560, 420, 120, 0, 11); was()
def gym(g, t, d, w): z = 40 * abs(math.sin(t * 4)); traum(g, t, d, lambda: (g.line([(500, 480 - z), (860, 480 - z)], 16), [g.box(x, 480 - z, 34, h, 8, 245, 0) for x, h in ((520, 180), (562, 130), (840, 180), (798, 130))]))
def job(g, t, d, w): traum(g, t, d, lambda: (g.line([(640, 400), (640, 366), (720, 366), (720, 400)], 13, corner=10), g.box(680, 490, 300, 190, 22, 245, 0), g.line([(532, 490), (828, 490)], 9, 60), g.box(680, 494, 44, 40, 6, 60, 0)))
def hi(g, t, d, w): traum(g, t, d, lambda: (bubble(g, 680, 450, 320, 190, 1, tail=(-110, 150)), g.text("hi", 680, 486, 120)))
def nobody(g, t, d, w): ruhig(g, t, d, 48); g.ground(); schalter(g); warte(g, 150, 1.2, look=(.9, -.2), brow=3, mouth=-1.1); web(g, 40, 480, 230, 0, 80, 110)
def guy(g, t, d, w):                                       # ein Typ kommt rein, leere Haende
    J = W_(w, 5, d, .5); k = ss(t / J); ruhig(g, t, d, 56); g.ground(); f = warte(g, 230, 1.25, look=(.8, 0), brow=3, mouth=(9, 9), hr=(110, 10), br=-1); X, Y = f['hr']; zettel(g, X + 40, Y - 30); typ(g, lerp(1000, 760, k), 1.4, flip=True, look=(.7, 0), brow=2, mouth=(9, 5), **(dict(walk=t * 2.2) if k < 1 else dict(hl=(-120, 10), hr=(120, 10), bl=1, br=-1)))
def knees(g, t, d, w): g.halo = (CX, 760, 820, 60); g.cam(1.16 + .1 * ss(t / d), CX, 800); g.ground(); typ(g, CX, 1.5, look=(0, .5), brow=3, mouth=(15, 5), hl=(-60, 120), hr=(60, 120), **zit(t)); knie(g, CX, 1.5, t)
def walks(g, t, d, w):                                     # er geht zur Tuer, sie geht auf
    J = W_(w, 8, d, .65); k = ss(t / J); ruhig(g, t, d, 56); tuer(g, 850, ss((t - J) / .4)); g.ground(); warte(g, 190, 1.15, look=(.9, 0), brow=3, mouth=(11, 11) if t > J else -.2); typ(g, lerp(410, 575, k), 1.3, look=(.6, 0), brow=3, mouth=(10, 5), **(dict(walk=t * 2.2) if k < 1 else dict(hl=(-50, 140), hr=(110, 0), br=-1, **zit(t)))); knie(g, lerp(410, 575, k), 1.3, t, k >= 1)
def yell(g, t, d, w):                                      # du rufst, er dreht sich um
    J = W_(w, 11, d, .72); ruhig(g, t, d, 58); tuer(g, 880, 1.); g.ground(); warte(g, 200, 1.25, look=(.9, 0), brow=3, mouth=(15, 8 + 6 * abs(math.sin(t * 9))) if t < J else (9, 9), hr=(110, -20), br=-1); typ(g, 575, 1.35, flip=True, look=(.8, 0), brow=2, mouth=.3 if t < J else 1.6, hl=(-100, 60) if t > J else (-50, 140), hr=(100, 60) if t > J else (50, 140), bl=1, br=-1, **zit(t)); knie(g, 575, 1.35, t); q = c01((t - J) / .16); q > 0 and (g.push(500, 330, 0, back(q)), bubble(g, 0, 0, 340, 130, 1, tail=(60, 120)), g.text("I'm not.", 0, 24, 70), g.pop())
def counter(g, t, d, w):                                   # derselbe Schalter: leer, du siehst vom Stuhl aus hin
    ruhig(g, t, d, 50); g.beam(740, 0, 130, 740, GY, 560, .16); g.ground(); schalter(g, 1); warte(g, 150, 1.2, look=(.9, 0), brow=3, mouth=(9, 9)); k = c01((t - W_(w, 7, d, .5)) / .18); k > 0 and (g.push(740, GY - 170, -2, back(k)), g.box(0, 0, 420, 210, 12, 250, 0), g.text("NO ONE", 0, -18, 84, 0), g.text("WORKS HERE", 0, 62, 58, 0), g.pop())
def stand(g, t, d, w):                                     # du stehst auf, Spinne winkt, Knie zittern
    J = W_(w, 4, d, .45); k = ss(t / (J * .8)); ruhig(g, t, d, 58, .08); g.line([(860, 0), (860, 470)], 6, 200); spinne(g, 860, 520, 1.3, .6 + .4 * math.sin(t * 7)); g.ground(); chair(g, 230, GY, 1.2); x = 520; warte(g, 230, 1.35, look=(.7, 0), brow=2, mouth=.2) if k < .5 else du(g, x, GY, 1.5, look=(.3, .4 if t > J else 0), brow=3, mouth=(14, 5) if t > J else .8, hl=(-56, 140), hr=(56, 140), **zit(t, t > J)); knie(g, x, 1.5, t, t > J)
def push_(g, t, d, w): ruhig(g, t, d, 60); tuer(g, 850, .9 * ss((t - d * .3) / (d * .5))); g.ground(); du(g, 480, GY, 1.4, look=(.8, 0), brow=3, mouth=(12, 5), hl=(100, 30), hr=(140, 40), bl=-1, br=-1, lean=9, **zit(t)); knie(g, 480, 1.4, t)
def inside(g, t, d, w):                                    # alle zittern und machen trotzdem
    g.halo = (CX, 720, 860, 66); g.cam(1 + .05 * ss(t / d), CX, CY + 10); g.ground(); z = 14 * abs(math.sin(t * 4)); s = 1.12
    f = fig(g, 170, GY, s, hair='pony', look=(.2, 0), brow=2, mouth=(12, 5), hl=(-70, -158 - z), hr=(70, -158 - z), bl=-1, br=1, **zit(t)); y = f['hl'][1]; g.line([(50, y), (290, y)], 13); [g.box(q, y, 24, 110, 6, 245, 0) for q in (62, 278)]
    f = typ(g, 420, s, look=(.7, 0), brow=2, mouth=(12, 6), hl=(-50, 130), hr=(56, 124), **zit(t + .1)); X, Y = f['hr']; g.box(X, Y + 44, 120, 78, 10, 245, 0); g.line([(X - 20, Y + 4), (X - 20, Y - 12), (X + 20, Y - 12), (X + 20, Y + 4)], 8)
    fig(g, 920, GY, s, True, hair='bun', look=(.7, 0), brow=2, mouth=1.8, hl=(-50, 130), hr=(110, -90 + 10 * math.sin(t * 7)), br=1, **zit(t + .2)); du(g, 670, GY, s, look=(.7, 0), brow=2, mouth=2.2, hl=(-50, 130), hr=(100, -100 - 10 * math.sin(t * 7)), br=1, **zit(t + .3)); [knie(g, x, .9, t + i, .8) for i, x in enumerate((170, 420, 670, 920))]; k = c01((t - .2) / .16); g.push(790, 360, 0, back(k)); bubble(g, 0, 0, 170, 110, 1, tail=(-70, 120)); g.text("hi", 0, 22, 68); g.pop()

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {"ready": .14, "gym": .12, "nobody": .14, "guy": .12, "counter": .14, "stand": .14, "inside": .14}
WISCH = set()
RUHIG = set(SZENEN)
