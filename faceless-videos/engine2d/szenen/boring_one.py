"""me033 - The Boring One (Probefolge neues Format "Rennen"): ein Bild, zwei Leute, ein Ziel, ein Tageszaehler. Farbe je Seite."""
import math, numpy as np
from leucht import *
from shower_idea import W_
from last_today import sag
from waiting_room import web

SKRIPT = [
 (1, "Which one | are *you?*", [("race", 0)]),
 (1, "He goes | *all* in.", []),
 (1, "She does | *five* minutes a day.", []),
 (1, "Day *two.*", []),
 (1, "He's *way* ahead.", []),
 (1, "Day *three.*", []),
 (1, "Everything *hurts.*", []),
 (1, "Day *nine.*", []),
 (1, "He'll start again | on *Monday.*", []),
 (1, "She's *still* doing | five minutes.", []),
 (1, "Day *forty-four.*", []),
 (1, "*Wait.*", []),
 (1, "Day *forty-five.*", []),
 (1, "Oh *no.*", []),
 (1, "Day *one* hundred.", []),
 (1, "He's still waiting | for *Monday.*", []),
 (1, "Be the | *boring* one.", []),
]
B, XL, XR, S = 1130, 225, 855, .68                      # Boden, Turm links/rechts, Figurengroesse
def hoch(n): return 520 * (max(0, n) / 100) ** .75      # Hoehe von n Steinen (unten groesser, damit Tag 1 sichtbar ist)
def tage(t, d, w):
    W = lambda i: W_(w, i, d, i / 54)
    K = [(0, 1), (W(14), 1), (W(14) + .15, 2), (W(19), 2), (W(19) + .15, 3), (W(22) + .5, 3), (W(23) + .2, 9), (W(29) + .3, 9), (W(35) - .05, 44), (W(38), 44), (W(38) + .2, 45), (W(41) + .35, 45), (W(43) + .2, 100), (999, 100)]
    return float(np.interp(t, [a for a, _ in K], [b for _, b in K]))
def er(t, d, w):
    W = lambda i: W_(w, i, d, i / 54)
    return float(np.interp(t, [0, 1.6, W(14), W(14) + .7, W(19), W(19) + .5], [22, 30, 30, 40, 40, 44]))
def turm(g, x, n, v):
    b = 190; h = hoch(n); g.box(x, B - h / 2, b, h, 5, 26, 7, v)
    for i in range(1, int(n) + 1):
        y = B - hoch(i)
        if i < 4 or i % 4 == 0: g.line([(x - b / 2, y), (x + b / 2, y)], 4, v, .75)
    return B - h
def race(g, t, d, w):
    W = lambda i: W_(w, i, d, i / 54); D = tage(t, d, w); E = er(t, d, w); q = ss((t - W(35)) / .5) * (1 - ss((t - W(41) - .3) / .5)); ende = t > W(50) - .1
    g.halo = (CX, 480, 860, 60); g.cam(1 + .035 * ss(t / d), CX, CY)
    for i in range(18): z = .5 + .5 * ((i * 37) % 10) / 10; sx = (i * 173 + 40 * math.sin(t * .9 + i)) % 1080; sy = (i * 211 + t * 210 * z) % 1130; g.circ(sx, sy, 4 + 5 * z, 235, 0, a=.55 * ss((t - W(23)) / .8) * (1 - ss((t - W(41)) / 1.2)) * c01((1130 - sy) / 90))   # Winter: die Zeit vergeht
    # Ziel: Tuer im Licht, oben in der Mitte
    y0 = B - hoch(100); g.glow(CX, y0 - 150, 420, 255, .5 + .04 * math.sin(t * 3)); g.box(CX, y0 - 145, 150, 290, 8, 250, 9); g.fill([(CX - 75, y0 - 290), (CX - 128, y0 - 262), (CX - 128, y0 + 6), (CX - 75, y0)], 20, w=8); g.box(CX, y0 + 12, 330, 24, 8, 60, 7)
    g.ground(B); a, b = turm(g, XL, E, 235), turm(g, XR, D, 235)
    # ER: Vollgas -> kaputt -> wartet auf Montag
    if t < W(19) + .3:
        f = 17 if t < 1.7 or W(14) < t < W(16) else 4; k = math.sin(t * f); fig(g, XL, a, S, look=(.3, .5) if t < W(16) else (1, .7), brow=-2, mouth=(15, 9) if t < W(16) else 2., hair='kid', hl=(-90, -60 + 110 * k), hr=(90, -60 - 110 * k), bl=1, br=-1, shadow=False)
        for i in range(3): r = (t * 2.2 + i / 3) % 1; g.push(XL + (-150, 150, -130)[i] * (1 - r), a - 390 + r * 390, 90 * r); g.box(0, 0, 62, 20, 4, 235, 0, a=(1 - r * .4) * (t < 1.7 or W(14) < t < W(16))); g.pop()
    elif t < W(23): fig(g, XL, a, S, look=(0, .8), brow=3, mouth=(14, 12 + 4 * math.sin(t * 9)), hair='kid', lean=24, hl=(0, 150), hr=(44, 152), bl=1, br=-1, crouch=18, shadow=False); [g.line([(XL + x, a - 396 - 16 * ((t * 2 + x) % 1)), (XL + x * 1.15, a - 424 - 16 * ((t * 2 + x) % 1))], 7, 235) for x in (-10, 60, 110)]
    else:
        hin = D >= 43 and t > W(35) - .2; u = c01((D - 44) / 8); lk = (1, .1) if hin and D < 44.5 else (1, -.5) if hin and D < 60 else (.8, -1) if D > 60 else (0, .7)
        fig(g, XL, a + 222 * S + 6, S, sit=True, fl=(34 + 20 * math.sin(t * 3.2), 118), fr=(-34 + 20 * math.sin(t * 3.2 + 2), 118), kl=-1, kr=1, look=lk, brow=3 if hin else 0, mouth=(12, 12) if hin and D < 60 else -.5, hair='kid', hl=(-60, 150), hr=(50, 120), tilt=5 * math.sin(t * 1.7), shadow=False)
        sag(g, XL - 25, a - 345, 280, "Monday.", (t - W(25)) / .2 if t < W(30) else (t - W(47)) / .2 if t > W(47) else 0, (30, 104), 56)
        if D > 80: g.al = c01((D - 80) / 10); web(g, XL + 95, a, 80, 90, 180); g.al = 1.
    if q > 0: y = B - hoch(44); g.line([(XL + 95, y), (XR - 95, y)], 8, 255, q, dash=(22, 20))
    # SIE: jeden Tag ein Stein
    lauf = ss((t - W(50) + .1) / 1.1); x = lerp(XR, CX + 6, lauf); hop = abs(math.sin(math.pi * D)) * 10 * (W(29) < t < W(35) or W(41) < t < W(44)) + 34 * sum(math.sin(math.pi * c01((t - W(i) + .05) / .3)) for i in (8, 14, 19, 38))
    auge = (-1, .0) if W(35) - .1 < t < W(41) + .3 else (-1, -.7) if t < W(8) or W(16) < t < W(19) else (-.3, .3)
    if ende and lauf < 1: fig(g, x, b, S * lerp(1, .7, lauf), flip=True, look=(.8, 0), mouth=2, brow=1, hair='bun', walk=t * 4, shadow=False)
    else:
        n = ende; f = fig(g, x, b - hop, S, look=auge if not n else (-.6, .3), brow=1, mouth=1.2 if t < W(44) else 2.2, hair='bun', hl=(-60, 120) if not n else (-120, -110 + 18 * math.sin(t * 9)), hr=(62 + 14 * math.sin(t * 4), 120 - 34 * abs(math.sin(t * 3.4))), bl=1, br=-1, v=255 if not n else 0, shadow=False) if not n else fig(g, x, b, S * .7, eyes=False, hair='bun', v=0, hl=(-110, -120 + 22 * math.sin(t * 9)), hr=(56, 160), shadow=False)
        if not n: X, Y = f['hr']; g.box(X, Y + 8, 58, 18, 4, 250, 0)
    # Zaehler
    g.c.resetMatrix(); p = 1 + .10 * sum(math.sin(math.pi * c01((t - W(i)) / .25)) for i in (14, 19, 23, 35, 38, 43)); g.push(CX, 205, 0, p); g.text(f"DAY {int(D + .01)}", 0, 0, 118); g.pop()
    al = 1.
    for X, n, z in ((XL, "ALL IN", E), (XR, "5 MIN A DAY", D)): g.text(n, X, B + 48, 36, 235, al); hoch(z) > 95 and (g.box(X, B - 44, 130, 68, 14, 8, 0), g.text(str(int(z + .01)), X, B - 22, 62, 255, al))

def FARBE(T, P):
    s = P['shots'][0]; w = s['w']; k = ss((T - w[41]) / 1.5)
    return [(140, 800, 330, 620, (120, 165, 255), .95), (930, 800, 330, 620, (255, 176, 70), .95), (540, 420, 210 + 160 * k, 260 + 160 * k, (255, 205, 110), .9), (540, 170, 420, 95, (255, 255, 255), 1.)]

SZENEN = {"race": race}
WEICH = {}
WISCH = set()
RUHIG = set(SZENEN)
