"""me036 - Saturday Train (ruhig erzaehlt, §00). Der Samstag ist ein Zug, du stehst in Socken am Bahnsteig."""
import math, numpy as np
from leucht import *
from shower_idea import W_
from the_plant import du
from closing_time import schuh
from last_today import sag, sofadu, handy
from good_mood import nachbar

SKRIPT = [
 (1, "Your Saturday leaves | in *ten* seconds.", [("hook", 0)]),
 (1, "And you're still | in your *socks.*", []),
 (1, "Your friends | saved you a *seat.*", [("seat", 0)]),
 (1, "*Five* more minutes, | you say.", [("five", 0)]),
 (1, "But Saturday | doesn't *wait.*", []),
 (1, "Now it's | *evening.*", [("evening", 0)]),
 (1, "And one last | *wagon* comes.", [("wagon", 0)]),
 (1, "It's only | one *hour* long.", []),
 (1, "One *friend.*", [("treat", 0)]),
 (1, "One hot | *chocolate.*", []),
 (1, "This time, | you jump *on.*", [("jump", 0)]),
 (1, "Next Saturday, | your shoes wait | by the *door.*", [("door", 0)]),
]
def ruhig(g, t, d, v=56, z=.05, x=CX, hx=CX): g.halo = (hx, 720, 820, v); g.cam(1 + z * ss(t / d), x, CY + 10)
def mond(g, x, y, r): g.fill([(x - r * .3, y - r * .95), (x - r * 1.55, y, x - r * .3, y + r * .95), (x + r * .75, y + r * .75), (x - r * .75, y + r * .1, x - r * .3, y - r * .95)], 248)   # Sichel ohne dunkle Scheibe
def gleis(g, t=0, v=150): g.line([(-80, GY - 2), (1160, GY - 2)], 9, 235); [g.line([(x, GY + 14), (x - 14, GY + 40)], 7, v) for x in range(-40, 1160, 90)]
def wagen(g, x, b, txt=None, t=0, lok=False, fahrt=0., h=420, leute=(), vx=1):
    """Wagen, x = Mitte, Boden auf GY; leute = Fensterfiguren"""
    y = GY - 60; g.box(x, y - h / 2, b, h, 30, 14, 12); n = max(1, int(b // 190)); R = [-b / 2 + b * (i + .5) / n for i in range(n)]
    for i, r in enumerate(R):
        g.box(x + r, y - h * .66, 140, 150, 14, 46, 9)
        if i < len(leute) and leute[i]:
            X, Y = x + r, y - h * .66 + 22; g.circ(X, Y, 42, 0, 9); [g.oval(X + q * 14, Y - 4, 5, 8, 255, 0) for q in (-1, 1)]; g.line([(X - 13, Y + 14), (X, Y + 27, X + 13, Y + 14)], 6)
    if txt: g.text(txt, x, y - h * .18, min(84, b / max(3, len(txt)) * 1.35))
    for r in (-b * .32, b * .32):
        g.circ(x + r, GY - 46, 44, 0, 11); a = fahrt * 5; g.line([(x + r - 34 * math.cos(a), GY - 46 - 34 * math.sin(a)), (x + r + 34 * math.cos(a), GY - 46 + 34 * math.sin(a))], 7)
    if lok: g.fill([(x + vx * b / 2, y - h + 20), (x + vx * (b / 2 + 120), y - 150), (x + vx * (b / 2 + 120), y), (x + vx * b / 2, y)], 14, w=12, corner=20); g.glow(x + vx * (b / 2 + 120), y - 90, 190, 255, .5); g.circ(x + vx * (b / 2 + 96), y - 90, 20, 255, 0)
def rauch(g, x, y, t, n=4):
    for i in range(n): k = (t * .6 + i / n) % 1; g.circ(x - 130 * k, y - 170 * k, 16 + 40 * k, 210, 0, a=.5 * (1 - k))
def socken(g, x, s): [(g.line([(x + q * 30 * s, GY - 8), (x + q * 54 * s, GY - 6)], 24 * s, 170), g.line([(x + q * 30 * s, GY - 52 * s), (x + q * 30 * s, GY - 10)], 22 * s, 170), g.line([(x + q * 30 * s - 11 * s, GY - 40 * s), (x + q * 30 * s + 11 * s, GY - 40 * s)], 5 * s, 0)) for q in (-1, 1)]
def tafel(g, x, y, z, s=1.): g.push(x, y, 0, s); g.box(0, 0, 400, 170, 18, 8, 10); g.text("SATURDAY", 0, -22, 50); g.text(z, 0, 58, 76); g.pop()

def hook(g, t, d, w):                                      # Bild 0: Zug SATURDAY am Bahnsteig, Countdown, du in Socken
    J = W_(w, 9, d, .7); ruhig(g, t, d, 66, .06); tafel(g, 720, 320, f"0:{max(4, 10 - int(t * 1.4)):02d}", 1.); gleis(g); wagen(g, 790, 640, "SATURDAY", t, h=440, leute=(2, 1, 2)); rauch(g, 930, GY - 520, t); k = .5 + .5 * math.sin(t * 8)
    du(g, 250, GY, 1.4, look=(.8, -.2) if t < J else (.1, 1), brow=3, mouth=(14, 12), hl=(-60, 130 - 10 * k), hr=(70, 120 - 10 * k)); socken(g, 250, 1.4)
def seat(g, t, d, w):                                      # im Wagen: freier Platz neben zwei Freunden, Tasche wird weggenommen
    ruhig(g, t, d, 60, .06); g.box(CX, 660, 960, 900, 40, 8, 12); g.box(300, 480, 280, 230, 20, 46, 9); g.box(790, 480, 280, 230, 20, 46, 9); g.line([(70, GY - 80), (1010, GY - 80)], 9)
    for x, h, m in ((235, 'cap', 1), (845, 'bun', -1)): fig(g, x, GY - 300 + 222 * 1.15, 1.15, flip=m < 0, hair=h, sit=True, fl=(70, 118), fr=(40, 118), look=(.8, 0), mouth=2., brow=1, hl=(-40, 130), hr=(120, 60 + 16 * math.sin(t * 6)), br=-1, shadow=False)
    [g.box(x, GY - 250, 230, 60, 18, 40, 9) for x in (235, 845)]; g.glow(CX, GY - 330, 240, 255, .4); g.box(CX, GY - 250, 260, 60, 18, 250, 9); g.box(CX, GY - 400, 190, 110, 16, 250, 0); g.text("YOU", CX, GY - 378, 64, 0)
def five(g, t, d, w):                                      # du winkst ab, der Zug faehrt los
    J = W_(w, 5, d, .5); k = in2((t - J) / max(.4, d - J)); ruhig(g, t, d, 56); gleis(g); wagen(g, 790 + 820 * k, 640, "SATURDAY", t, h=440, fahrt=6 * k, leute=(2, 1, 2)); rauch(g, 930 + 820 * k, GY - 520, t)
    f = du(g, 250, GY, 1.4, look=(.7, -.1) if t < J else (.9, 0), brow=1 if t < J else 3, mouth=.8 if t < J else (17, 15), hl=(-60, 130), hr=(120, -40 + 10 * math.sin(t * 7)) if t < J else (150, -10), br=-1); socken(g, 250, 1.4); t < J and handy(g, f); sag(g, 420, 330, 540, "5 more minutes.", (t - .1) / .2 if t < J else 0, (-110, 130), 56)
def evening(g, t, d, w):                                   # derselbe Bahnsteig: Sonne runter, Mond hoch, Tafel GONE
    k = ss(t / max(.5, d * .75)); ruhig(g, t, d, lerp(60, 36, k), .03); q = (1 - k); g.circ(560, 330 + 420 * k, 62, int(250 * q + 20), 0, a=q); g.glow(560, 330 + 420 * k, 300, 255, .5 * q); g.al = k; mond(g, 560, 330 + 260 * (1 - k), 50); g.al = 1.; tafel(g, 820, 320, "GONE", .9); gleis(g); f = du(g, 250, GY, 1.4, look=(.7, -.4), brow=3, mouth=-1., hl=(-60, 130), hr=(60, 130)); socken(g, 250, 1.4)
def wagon(g, t, d, w):                                     # kleiner letzter Wagen
    k = out3(t / 1.1); J = W_(w, 5, d, .55); ruhig(g, t, d, 58, .06); mond(g, 560, 330, 50); gleis(g); x = lerp(1300, 760, k); wagen(g, x, 300, "1 HOUR", t, h=340, fahrt=-5 * k, leute=(2,)); g.push(x, GY - 440, 0, 1); g.text("LAST ONE", 0, -10, 54, 255, c01((t - .6) / .3)); g.pop(); du(g, 260, GY, 1.4, look=(.8, .1), brow=3 if t < J else 1, mouth=(13, 11) if t < J else 1.6, hl=(-60, 130), hr=(60, 130)); socken(g, 260, 1.4)
def treat(g, t, d, w):                                     # im Wagen: ein Freund, zwei Tassen
    J = W_(w, 2, d, .4); ruhig(g, t, d, 64, .06); g.box(CX, 660, 960, 900, 40, 8, 12); g.box(CX, 440, 420, 250, 20, 20, 9); mond(g, 560, 430, 44); g.line([(70, GY - 80), (1010, GY - 80)], 9); nachbar_s = fig(g, 800, GY - 300 + 222 * 1.3, 1.3, flip=True, hair='cap', sit=True, fl=(60, 118), fr=(30, 118), look=(.8, 0), mouth=2.2, brow=1, hl=(-40, 130), hr=(90, 60 - 90 * abs(math.sin(t * 3)) * (t < J)), br=-1, shadow=False); g.box(820, GY - 240, 240, 60, 18, 40, 9); k = back(c01((t - J) / .3)) if t > J else 0
    g.box(CX - 50, GY - 270, 360, 22, 8, 250, 0); g.line([(CX - 50, GY - 260), (CX - 50, GY - 84)], 12)
    for x in ((CX - 130, CX + 30)):
        if k > 0: g.push(x, GY - 282, 0, k); g.fill([(-52, -110), (52, -110), (40, 0), (-40, 0)], 250, corner=8); g.arc(56, -62, 28, -90, 180, 11); [g.line([(q * 24, -130 - 8 * math.sin(t * 5 + q)), (q * 24 + 16, -160, q * 24, -195 - 8 * math.sin(t * 5 + q))], 8, 200) for q in (-1, 1)]; g.pop()
def jump(g, t, d, w):                                      # Sprung auf den Wagen, er faehrt mit dir und dem Freund los
    J = W_(w, 3, d, .5); k = c01((t - J + .3) / .5); m = 150 * in2((t - J - .2) / max(.4, d - J - .2)); ruhig(g, t, d, 74, .03); mond(g, 420, 300, 46); gleis(g); X = 740 + m; g.glow(X, GY - 260, 420, 255, .25); wagen(g, X, 460, None, t, h=400, fahrt=m / 60); g.text("1 HOUR", X, GY - 830, 62)
    g.box(X - 110, GY - 260, 180, 400, 14, 60, 10); g.box(X + 110, GY - 320, 150, 170, 14, 60, 9); g.circ(X + 110, GY - 300, 46, 0, 9); g.fill([(X + 66, GY - 312), (X + 66, GY - 356, X + 110, GY - 354), (X + 154, GY - 356, X + 154, GY - 312)], 250); [g.oval(X + 110 + q * 15, GY - 294, 5, 8, 255, 0) for q in (-1, 1)]; g.line([(X + 95, GY - 276), (X + 110, GY - 260, X + 125, GY - 276)], 6)
    x = lerp(230, X - 110, ss(k)); y = GY - 66 * ss(k) - 190 * math.sin(math.pi * k); luft = 0 < k < 1; du(g, x, y, 1.2, look=(.8, 0), brow=1, mouth=2.3, hl=(-110, -70) if k > 0 else (-60, 110), hr=(120, -80) if k > 0 else (70, 90), bl=1, br=-1, fl=-46 if luft else -34, fr=60 if luft else 34, shadow=k <= 0)
    for q in (-1, 1): g.push(x + q * (48 if luft else 34) * 1.2, y, 0, .5); schuh(g, 16, 0); g.pop()
def door(g, t, d, w):                                      # Schuhe stehen an der Tuer bereit, Zettel SATURDAY, du grinst im Bett
    ruhig(g, t, d, 74, .08, 480); g.ground(); g.glow(700, GY - 120, 420, 255, .35); g.box(740, GY - 380, 340, 760, 12, 14, 11); g.circ(610, GY - 350, 15, 250, 0); g.box(750, GY - 560, 260, 110, 10, 250, 0); g.text("SATURDAY", 750, GY - 546, 40, 0); h = 12 * abs(math.sin(t * 6)); [(g.push(x, GY - h * (i == int(t * 2) % 2), 0, 1.25), schuh(g, 0, 0), g.pop()) for i, x in enumerate((640, 850))]; du(g, 250, GY, 1.4, look=(.8, .7), brow=1, mouth=2.2, hl=(-60, 120), hr=(110, 10), br=-1); socken(g, 250, 1.4)

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {k: .14 for k in SZENEN if k != "hook"}
WISCH = set()
RUHIG = set(SZENEN)
