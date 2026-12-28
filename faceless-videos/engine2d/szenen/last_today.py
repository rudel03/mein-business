"""me027 - The Last Time You See Today (Zeitdruck, PRODUKTIONSREGELN §00). Der Tag ist eine Figur mit Sonnenkopf und Koffer, die Zahl auf dem Koffer = Stunden, die noch drin sind."""
import math, numpy as np
from leucht import *
from shower_idea import W_
from the_plant import du
from payday_funeral import tuerr, mond
from last_night_you import fenster
from good_human import sofa

SKRIPT = [
 (1, "This is the *last* time | you'll ever see *today.*", [("door", 0)]),
 (1, "*Today* came to your door | this morning, | with a suitcase | full of *hours.*", [("case", 0)]),
 (1, "But you said: | One *minute.*", [("minute", 0)]),
 (1, "So today sat down | and *waited.*", [("wait", 0)]),
 (1, "At noon, it asked: | Want to go *outside?*", [("noon", 0)]),
 (1, "You said: *Later.*", []),
 (1, "At five, | it made you | a *sunset.*", [("sunset", 0)]),
 (1, "You *missed* it.", []),
 (1, "Now it's *eleven* | at night.", [("leaving", 0)]),
 (1, "And today | is *leaving.*", []),
 (1, "But there's still | *one* hour | in the suitcase.", [("onehour", 0)]),
 (1, "So you grab | your *jacket.*", [("jacket", 0)]),
 (1, "You *run.*", [("run", 0)]),
 (1, "You share | some *fries.*", [("fries", 0)]),
 (1, "You *dance* | at a red light.", [("dance", 0)]),
 (1, "Then it's *midnight.*", [("midnight", 0)]),
 (1, "And today | *hugs* you goodbye.", []),
 (1, "My *sister* | comes tomorrow, | it says.", [("sister", 0)]),
 (1, "Open the door | *faster.*", []),
]

def ruhig(g, t, d, v=56, z=.05, x=CX, hx=CX): g.halo = (hx, 720, 820, v); g.cam(1 + z * ss(t / d), x, CY + 10)
def koffer(g, x, y, s=1., txt="16 h"): g.push(x, y, 0, s); g.line([(-26, -128), (-26, -156), (26, -156), (26, -128)], 11, corner=8); g.box(0, -66, 190, 124, 16, 245, 0); g.text(txt, 0, -44, 62, 0); g.pop()
def tag(g, x, s=1.3, hell=1., ohne=(3,), **k):                         # der Tag: Strahlen um den Kopf
    f = fig(g, x, k.pop('y', GY), s, **k); X, Y = f['head']; [g.line([(X + math.cos(q) * 78 * s, Y + math.sin(q) * 78 * s), (X + math.cos(q) * (100 + 8 * (i % 2)) * s, Y + math.sin(q) * (100 + 8 * (i % 2)) * s)], 11, int(110 + 145 * hell)) for i, q in enumerate(np.arange(12) * math.pi / 6) if i not in ohne]; g.glow(X, Y, 230 * s, 255, .3 * hell); return f
def sag(g, x, y, b, txt, k, tail, gr=56, v=255): k > 0 and (g.push(x, y, 0, back(c01(k))), bubble(g, 0, 0, b, 118, 1, tail=tail), g.text(txt, 0, 20, gr, v), g.pop())
def handy(g, f, q='hr'): x, y = f[q]; g.box(x, y - 26, 46, 78, 8, 250, 0); g.glow(x, y - 26, 120, 255, .25)
def sofadu(g, x, **k): sofa(g, x, 1.0); return du(g, x, y=GY - 150 + 222 * 1.2, s=1.2, sit=True, fl=(76, 104), fr=(104, 104), shadow=False, **k)
def uhr(g, x, y, h): clock(g, x, y, 88, h)

def door(g, t, d, w):                                      # Bild 0: Sonnenfigur mit Koffer vor deiner Tuer
    ruhig(g, t, d, 62, .06); tuerr(g, 820, GY, 300, 800, .8); g.ground(); f = tag(g, 330, 1.35, look=(.8, 0), brow=1, mouth=2, hl=(-70, 176), hr=(120, -110 + 16 * math.sin(t * 7)), br=1); koffer(g, f['hl'][0] - 20, f['hl'][1] + 200, 1.12)
    x = 830; g.box(x, GY - 400, 276, 786, 4, 16, 0); du(g, x, GY, 1.25, flip=True, look=(.8, 0), blink=.35, brow=2, mouth=(9, 7), hl=(-46, 150), hr=(46, 150))
def case(g, t, d, w):                                      # Koffer gross, voller Stunden
    j = W_(w, 7, d, .5); k = ss((t - j) / .5); ruhig(g, t, d, 62, .07); g.ground(); f = tag(g, 270, 1.3, look=(.7, .3), brow=1, mouth=2, hl=(-50, 140), hr=(110, 90), br=-1); g.glow(720, 860, 380, 255, .35 * k); g.push(720, GY, 0, 2.2); g.box(0, -62, 190, 124, 14, 245, 0); g.text("16 h", 0, -40, 62, 0); g.push(-95, -124, -62 * k); g.box(95, -8, 190, 22, 6, 200, 0); g.pop(); g.pop()
    [clock(g, 560 + i * 108, lerp(980, 640 - 60 * (i % 2), k) + 8 * math.sin(t * 3 + i), 42, 8 + i * 2, k) for i in range(4) if k > 0]
def minute(g, t, d, w):                                    # du am Handy, ein Finger hoch
    j = W_(w, 3, d, .5); ruhig(g, t, d, 56); g.ground(); f = sofadu(g, 380, look=(.1, .5), brow=1, mouth=-.3, hl=(-20, 76), hr=(110, -60) if t > j - .15 else (60, 90), bl=1, br=1); handy(g, f, 'hl'); X, Y = f['hr']; t > j - .05 and g.line([(X, Y), (X, Y - 46)], 13); h = tag(g, 870, 1.15, look=(.8, 0), flip=True, brow=1, mouth=1, hl=(-60, 170), hr=(40, 120)); koffer(g, h['hl'][0], h['hl'][1] + 166, .92); sag(g, 400, 420, 380, "One minute.", (t - j) / .16, (-20, 110))
def wait(g, t, d, w):                                      # der Tag setzt sich auf den Koffer
    ruhig(g, t, d, 50); uhr(g, 250, 420, 10); g.ground(); tag(g, 640, 1.25, .8, y=GY - 215 + 222 * 1.25, sit=True, fl=(76, 136), fr=(104, 136), shadow=False, look=(-.4 + .3 * math.sin(t * 2), .1), brow=2, mouth=.1, hl=(30, 96), hr=(66, 96)); koffer(g, 640, GY + 4, 1.7, "14 h")
def noon(g, t, d, w):
    j = W_(w, 4, d, .35); J = W_(w, 8, d, .7); ruhig(g, t, d, 56); uhr(g, 470, 330, 12); g.ground(); f = sofadu(g, 330, look=(-.1, .6), brow=1, mouth=-.3 if t < J else (9, 4), hl=(-20, 76), hr=(30, 80), bl=1, br=1); handy(g, f, 'hl'); h = tag(g, 850, 1.15, .75, flip=True, look=(.8, 0), brow=2, mouth=(10, 7) if t < J else -1, hl=(-60, 170), hr=(110, 0) if t < J else (50, 140), br=-1); koffer(g, h['hl'][0] - 10, h['hl'][1] + 166, .92, "12 h"); t < J and sag(g, 800, 410, 300, "Outside?", (t - j) / .16, (40, 100)); sag(g, 330, 500, 240, "Later.", (t - J) / .16, (0, 110))
def sunset(g, t, d, w):                                    # Sonnenuntergang im Fenster, du schaust aufs Handy
    J = W_(w, 8, d, .7); ruhig(g, t, d, 56, .06); x, y, b, h = 670, 510, 440, 400; g.box(x, y, b, h, 8, 22, 13); r = 110; k = lerp(0, 150, t / d); g.oval(x, y + 10 + k * .4, r, r, 250, 0); g.glow(x, y + 60, 330, 255, .45); g.box(x, y + 160, b - 14, 70, 2, 40, 0); g.line([(x - b / 2, y + 124), (x + b / 2, y + 124)], 8, 230); [g.line([(x - 90 + 22 * i, y + 148 + 24 * i), (x + 90 - 22 * i, y + 148 + 24 * i)], 7, 200) for i in range(3)]; g.box(x, y, b, h, 8, None, 13)
    uhr(g, 210, 270, 5); g.ground(); f = du(g, 230, GY, 1.2, look=(-.1, .8), brow=1, mouth=-.2, hl=(-10, 40), hr=(40, 60), bl=1, br=1, flip=True); handy(g, f); tag(g, 930, .8, .6, flip=True, look=(.8, 0) if t < J else (.2, .7), brow=2, mouth=1.6 if t < J else -1.4, hl=(-40, 130), hr=(120, -60) if t < J else (40, 140), br=1)
def leaving(g, t, d, w):                                   # 23 Uhr, der Tag geht zur Tuer
    J = W_(w, 6, d, .55); k = ss((t - J) / (d - J)); ruhig(g, t, d, 48); uhr(g, 470, 330, 11); tuerr(g, 860, GY, 240, 700, .5); g.ground(); f = du(g, 220, GY, 1.3, look=(.8, 0) if t > J else (0, .6), brow=3, mouth=(12, 12) if t > J else -.3, hl=(-50, 140), hr=(110, -20) if t > J else (40, 70), br=1); h = tag(g, lerp(530, 630, k), 1.15, .3, look=(.6, .3), brow=2, mouth=-1.2, hl=(-56, 170), hr=(50, 140), **(dict(walk=t * 1.8) if t > J else {})); koffer(g, h['hl'][0], h['hl'][1] + 166 if t < J else h['hl'][1] + 164, .92, "1 h")
def onehour(g, t, d, w):
    j = W_(w, 3, d, .4); ruhig(g, t, d, 62, .08); g.beam(CX, 0, 170, CX, GY, 700, .22); g.ground(); g.push(CX, GY, 0, 3.1); g.line([(-26, -128), (-26, -156), (26, -156), (26, -128)], 10, corner=8); g.box(0, -66, 190, 124, 14, 245, 0); g.text("1 h", 0, -40, 76 + 8 * math.exp(-((t - j) / .2) ** 2), 0); g.pop()
def jacke(g, f, s):
    (hx, hy), (sx, sy) = f['hip'], f['sh']; b = 42 * s; hy -= 36 * s; g.fill([(sx - b, sy - 4), (sx + b, sy - 4), (hx + b * 1.1, hy + 20 * s), (hx - b * 1.1, hy + 20 * s)], 70, w=8 * s, corner=16 * s); g.line([(sx, sy), (hx, hy + 18 * s)], 6, 230)
def jacket(g, t, d, w):
    j = W_(w, 4, d, .6); k = t > j; ruhig(g, t, d, 58); tuerr(g, 860, GY, 240, 700, .7); g.ground(); f = du(g, 340, GY, 1.4, look=(.7, 0), brow=2, mouth=1.8 if k else (11, 9), hl=(-92, 40) if k else (-60, 130), hr=(96, 30) if k else (80, -40), br=1); jacke(g, f, 1.4) if k else (g.line([(100, 520), (100, 560)], 12), g.push(108, 690, 4), g.fill([(-70, -120), (70, -120), (80, 110), (-80, 110)], 70, w=11, corner=20), g.line([(0, -118), (0, 108)], 7, 230), g.pop()); tag(g, 645, 1.05, .6, flip=True, look=(.8, 0), brow=2, mouth=2, hl=(-46, 130), hr=(46, 130))
def nacht(g, t, v=70): mond(g, 860, 320, 54); [star(g, x, y, 10 + 4 * math.sin(t * 2 + x)) for x, y in ((150, 300), (390, 240), (640, 330), (960, 500))]; [g.box((x - t * v) % 1500 - 200, GY - h / 2, 220, h, 6, 8, 7, 70) for x, h in ((100, 360), (420, 500), (760, 420), (1120, 540))]
def run(g, t, d, w): ruhig(g, t, d, 60); nacht(g, t, 260); g.ground(); f = du(g, 640, GY, 1.35, walk=t * 3.4, look=(.6, -.1), brow=2, mouth=(16, 13), lean=12, hr=(130, 0), hl=(-90, 80)); jacke(g, f, 1.35); tag(g, 300, 1.2, .9, walk=t * 3.4 + 1, look=(.8, 0), brow=2, mouth=(15, 12), lean=12, hr=(120, 10), hl=(-90, 80))
def fries(g, t, d, w):                                     # ihr teilt euch Pommes auf der Bank
    ruhig(g, t, d, 60); mond(g, 870, 300, 50); [star(g, x, y, 11) for x, y in ((150, 300), (390, 230), (640, 290))]; g.ground(); g.box(CX, GY - 176, 760, 26, 6, 235, 0); [g.line([(x, GY - 164), (x, GY)], 14, 200) for x in (230, 850)]; k = .5 + .5 * math.sin(t * 6); Y = GY - 190 + 222 * 1.25; f = du(g, 310, y=Y, s=1.25, sit=True, fl=(76, 136), fr=(104, 136), shadow=False, look=(.6, .1), brow=1, mouth=(12, 5 + 6 * k), hl=(-40, 110), hr=(lerp(44, 120, k), lerp(-40, 80, k)), br=-1); jacke(g, f, 1.25); tag(g, 770, 1.25, .9, y=Y, sit=True, flip=True, fl=(76, 136), fr=(104, 136), shadow=False, look=(.6, .1), brow=1, mouth=(12, 11 - 6 * k), hl=(-40, 110), hr=(lerp(120, 44, k), lerp(80, -40, k)), br=-1); [g.line([(505 + i * 14, 930), (492 + i * 19, 856 - 14 * (i % 2))], 11, 245) for i in range(6)]; g.fill([(484, 900), (596, 900), (578, 990), (502, 990)], 60, w=10)
def dance(g, t, d, w):                                     # rote Ampel, ihr tanzt
    z = math.sin(t * 7); ruhig(g, t, d, 62); g.line([(CX, 480), (CX, GY)], 16, 170); g.box(CX, 380, 130, 230, 26, 0, 11); g.circ(CX, 325, 42, 250, 0); g.glow(CX, 325, 170, 255, .5); g.circ(CX, 435, 42, 0, 7, 110); g.ground(); [g.line([(120 + i * 170, GY + 24), (220 + i * 170, GY + 24)], 12, 140) for i in range(6)]
    f = du(g, 270, GY, 1.35, look=(.3, -.2), brow=1, blink=.1, mouth=(17, 13), hl=(-120, -80 - 40 * z), hr=(120, -80 + 40 * z), bl=-1, br=1, tilt=7 * z, lean=7 * z); jacke(g, f, 1.35); tag(g, 810, 1.25, .9, look=(-.3, -.2), brow=1, blink=.1, mouth=(17, 13), hl=(-120, -80 + 40 * z), hr=(120, -80 - 40 * z), bl=-1, br=1, tilt=-7 * z, lean=-7 * z)
def midnight(g, t, d, w):                                  # Mitternacht, Umarmung
    J = W_(w, 3, d, .4); k = ss((t - J) / .5); ruhig(g, t, d, 60); uhr(g, CX, 235, 12); g.ground(); q = lerp(165, 104, k); f = du(g, CX - q, GY, 1.4, look=(.6, 0), blink=k > .6 or .1, brow=2, mouth=lerp(-.4, 1.8, k), lean=5 * k, hl=(-50, 140), hr=(lerp(50, 150, k), lerp(140, 50, k)), br=1); jacke(g, f, 1.4); tag(g, CX + q, 1.4, .5, (3, 5, 6, 7) if k > .3 else (3,), flip=True, look=(.6, 0), blink=k > .6 or .1, brow=2, mouth=1.6, lean=5 * k, hl=(-50, 140), hr=(lerp(50, 150, k), lerp(140, 80, k)), br=1)
def sister(g, t, d, w):                                    # Tag geht, dreht sich um
    J = W_(w, 6, d, .55); ruhig(g, t, d, 60, .07); tuerr(g, 880, GY, 240, 700, .5); g.ground(); f = du(g, 210, GY, 1.4, look=(.8, 0), brow=2, mouth=lerp(.4, 2.2, ss((t - J) / .5)), hl=(-52, 150), hr=(110, -110 + 14 * math.sin(t * 7)) if t > J else (52, 150), br=1); jacke(g, f, 1.4); h = tag(g, 635, 1.25, .7, flip=True, look=(.8, 0), blink=1 if t > J + .35 and t < J + .75 else .1, brow=1, mouth=(12, 5 + 5 * abs(math.sin(t * 9))) if t < d - .7 else 2.2, hl=(-60, 170), hr=(100, 0), br=-1); koffer(g, h['hl'][0], h['hl'][1] + 170, .9, "0 h"); t < J and sag(g, 560, 320, 470, "My sister's next.", (t - .1) / .16, (60, 120), 50); sag(g, 560, 320, 360, "Faster!", (t - J) / .16, (60, 120), 66)

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {"case": .12, "wait": .14, "noon": .14, "sunset": .14, "leaving": .14, "run": .12, "midnight": .14, "sister": .14}
WISCH = set()
RUHIG = set(SZENEN)
