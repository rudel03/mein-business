"""me025 - Closing Time (Zeitdruck-Einstieg, ruhig erzaehlt, PRODUKTIONSREGELN §00). Szenen: f(g, t, d, w) mit w(i) = Startzeit des i-ten Wortes ab Schnitt."""
import math, numpy as np
from leucht import *
from four_percent import herz
from shower_idea import W_
from the_plant import du

SKRIPT = [
 (1, "This is the *last* week | you can do this.", [("shop", 0)]),
 (1, "This *year.*", []),
 (1, "Because the *year* | is a store.", [("store", 0)]),
 (1, "And it *closes* | on Thursday.", []),
 (1, "So you *run* in.", [("runin", 0)]),
 (1, "Most shelves | are *empty.*", [("empty", 0)]),
 (1, "But one shelf | still has | *your* name on it.", [("yours", 0)]),
 (1, "The *shoes* | you never ran in.", [("shoes", 0)]),
 (1, "The *trip* | you never booked.", [("trip", 0)]),
 (1, "The *friend* | you never called.", [("friend", 0)]),
 (1, "You want to | grab it *all.*", [("grab", 0)]),
 (1, "But everything | *falls.*", []),
 (1, "So the cashier says: | Just *one.*", [("cashier", 0)]),
 (1, "You look | at the *phone.* | That's the | *scary* one.", [("scary", 0)]),
 (1, "So you *take* it.", [("take", 0)]),
 (1, "It *rings.*", [("rings", 0)]),
 (1, "And she | picks *up.*", [("picks", 0)]),
 (1, "I thought | you *forgot* me.", []),
 (1, "*Eleven* minutes. | That's all it took.", [("eleven", 0)]),
 (1, "Then the store | *closes.*", [("closes", 0)]),
 (1, "And you're standing | *outside,* | with the *one* thing | you almost | left in there.", [("outside", 0)]),
]

def ruhig(g, t, d, v=56, z=.05, x=CX, hx=CX): g.halo = (hx, 720, 820, v); g.cam(1 + z * ss(t / d), x, CY + 10)
def laden(g, x, zu, b=500, h=740):
    """Laden namens 2026, zu = 0..1 wie weit der Rollladen unten ist"""
    y0 = GY - h; g.box(x, GY - h / 2, b, h, 6, 44, 13); [g.line([(x - b * .36, GY - q), (x + b * .36, GY - q)], 7, 105) for q in (150, 300, 450, 600) if q < h * (1 - zu) - 30]; g.fill([(x - b / 2, GY), (x + b / 2, GY), (x + b / 2 + 90, GY + 40), (x - b / 2 - 90, GY + 40)], 255, .18 * (1 - zu)); g.glow(x, GY - h / 2, 460, 255, .26 * (1 - zu))
    r = h * zu
    if r > 4:
        g.box(x, y0 + r / 2, b - 12, r, 2, 26, 8); [g.line([(x - b / 2 + 14, y0 + q), (x + b / 2 - 14, y0 + q)], 5, 120) for q in range(36, int(r) - 6, 36)]; g.line([(x - b / 2 + 4, y0 + r), (x + b / 2 - 4, y0 + r)], 17, 255); g.box(x, y0 + r - 16, 74, 16, 6, 255, 0)
    g.box(x, y0 - 62, b + 50, 120, 12, 0, 11); g.text("2026", x, y0 - 28, 96)
def schuh(g, x, y, s=1.): g.push(x, y, 0, s); g.fill([(-80, 0), (-80, -74), (-34, -74), (-14, -46), (50, -34, 82, 0)], 245, corner=10); g.line([(-84, 2), (84, 2)], 14, 150); [g.line([(-26 + i * 20, -52 + i * 9), (-8 + i * 20, -64 + i * 9)], 6, 40) for i in range(3)]; g.pop()
def koffer(g, x, y, s=1.): g.push(x, y, 0, s); g.line([(-28, -118), (-28, -146), (28, -146), (28, -118)], 11, corner=8); g.box(0, -60, 176, 120, 16, 245, 0); [g.line([(q, -116), (q, -4)], 8, 130) for q in (-50, 50)]; g.pop()
def telefon(g, x, y, s=1., r=0, an=1., herzchen=True):
    an > 0 and g.glow(x, y - 70 * s, 190 * s, 255, .3 * an); g.push(x, y, r, s); g.box(0, -78, 92, 156, 16, 10, 9); g.box(0, -82, 70, 112, 5, 235, 0); g.circ(0, -98, 17, 20, 0); g.fill([(-28, -42), (-24, -76, 0, -76), (24, -76, 28, -42)], 20); g.pop()
def regal(g, x, y, b=560): g.box(x, y + 9, b, 18, 4, 255, 0); [g.line([(x + q * (b / 2 - 40), y + 16), (x + q * (b / 2 - 40), y + 56)], 9, 170) for q in (-1, 1)]
def name(g, x, y, k=1.): k > 0 and (g.push(x, y, -2, back(c01(k))), g.box(0, 0, 220, 82, 12, 250, 0), g.text("YOU", 0, 22, 62, 0), g.pop())
def kassierer(g, x, s=1.35, **k): return fig(g, x, GY, s, True, hair='bun', **k)
def freundin(g, x, s=1.35, **k): return fig(g, x, GY, s, True, hair='pony', **k)
def ohr(g, f, q=1): x, y = f['head']; telefon(g, x + q * 92, y + 62, .72, 6 * q, 0)

def shop(g, t, d, w):                                      # Rollladen faehrt schon runter, du rennst los
    ruhig(g, t, d, 60, .06); laden(g, 720, lerp(.14, .3, t / d)); g.ground(); x = lerp(150, 330, ss(t / d)); f = du(g, x, GY, 1.4, walk=t * 3.4, look=(.9, -.1), brow=3, mouth=(14, 13), lean=13, hr=(150, 20), hl=(-90, 90)); [g.line([(x - 130 - i * 26, 660 + i * 110), (x - 80 - i * 26, 660 + i * 110)], 8, 130) for i in range(3)]
def store(g, t, d, w):                                     # der Laden von vorn, Schild: closes Thursday
    j = W_(w, 7, d, .5); ruhig(g, t, d, 58); laden(g, CX, lerp(.24, .34, t / d), 600, 760); g.ground(); du(g, 125, GY, .95, look=(.8, -.6), brow=3, mouth=(9, 8), hl=(-50, 150), hr=(50, 150))
    k = c01((t - j) / .16); k > 0 and (g.push(CX + 40, 960, -3, back(k)), g.box(0, 0, 420, 156, 14, 0, 11), g.text("CLOSES", 0, -14, 54, 200), g.text("THURSDAY", 0, 52, 66), g.pop())
def runin(g, t, d, w):                                     # geduckt unter dem Rollladen durch
    k = ss(t / d); ruhig(g, t, d, 60); laden(g, 640, .37, 620, 760); g.ground(); du(g, lerp(190, 620, k), GY, .78, walk=t * 3.6, look=(.9, 0), brow=3, mouth=(11, 9), lean=26, hr=(130, 40))
def empty(g, t, d, w):
    ruhig(g, t, d, 48); g.ground(); [regal(g, 710, y, 520) for y in (470, 710, 950)]; [g.line([(x, y - 8), (x + 34, y - 8)], 7, 110) for x, y in ((560, 470), (800, 710), (640, 950))]; du(g, 240, GY, 1.35, look=(.5 + .4 * math.sin(t * 3), .3 * math.sin(t * 2)), brow=3, mouth=-1.1, hl=(-60, 140), hr=(60, 140))
def yours(g, t, d, w):                                     # das eine volle Regal mit deinem Namen
    j = W_(w, 6, d, .55); ruhig(g, t, d, 62); g.beam(690, 0, 180, 690, GY, 760, .24); g.ground(); regal(g, 690, 790, 600); schuh(g, 500, 780, 1.0); koffer(g, 695, 784, 1.0); telefon(g, 880, 784, 1.0, 0, .5); name(g, 690, 880, (t - j) / .16); du(g, 190, GY, 1.3, look=(.9, -.2), brow=2, mouth=(9, 8), hl=(-50, 150), hr=(90, 40), br=-1)
def _ding(g, t, d, was, traum):                            # Gegenstand gross links, darueber was daraus haette werden sollen
    ruhig(g, t, d, 60, .07); g.beam(CX, 0, 180, CX, 1100, 760, .22); regal(g, CX, 1010, 760); was(); traum()
def shoes(g, t, d, w): _ding(g, t, d, lambda: (schuh(g, 420, 990, 2.1), schuh(g, 640, 998, 2.1)), lambda: (g.line([(760, 830), (850, 770)], 5, 190), g.line([(760, 830), (760, 900)], 5, 190), g.push(890, 850, 8), g.box(0, 0, 190, 100, 10, 0, 8), g.text("NEW", 0, 22, 62), g.pop()))
def trip(g, t, d, w): _ding(g, t, d, lambda: koffer(g, 500, 1000, 3.0), lambda: (g.line([(640, 640), (840, 690)], 5, 190), g.push(905, 740, 6), g.box(0, 0, 250, 110, 10, 0, 8), g.text("SOMEDAY", 0, 17, 46), g.pop()))
def friend(g, t, d, w):
    ruhig(g, t, d, 60, .07); g.beam(CX, 0, 180, CX, 1100, 760, .22); regal(g, CX, 1010, 760); telefon(g, 440, 1002, 3.2, 0, .6); g.push(800, 800, 5); g.box(0, 0, 330, 130, 24, 0, 8); g.text("draft: hey", 0, 16, 52, 230); g.pop()
def grab(g, t, d, w):                                      # alles auf einmal, dann faellt alles
    j = W_(w, 9, d, .7); T = t - j; ruhig(g, t, d, 58); g.ground(); z = 6 * math.sin(t * 9); f = du(g, CX, GY, 1.45, look=(0, .5), brow=3, mouth=(15, 6) if T < 0 else (13, 14), hl=(-120, 70 + z) if T < 0 else (-140, -20), hr=(120, 70 - z) if T < 0 else (140, -20), bl=-1, br=1, tilt=z if T < 0 else 0); q = max(0, T); F = lambda y, b: min(b, y + 1500 * q * q)
    koffer(g, CX - 10 - 200 * c01(q * 2.4), F(850 - z, GY), 1.25); schuh(g, 370 - 205 * c01(q * 2.4), F(740 + z, GY - 6), 1.1); telefon(g, 710 + 130 * c01(q * 2.4), F(760 - z, GY), 1.1, 0, 0)
def cashier(g, t, d, w):                                   # die Kassiererin hebt einen Finger
    j = W_(w, 4, d, .5); k = ss((t - j + .25) / .3); ruhig(g, t, d, 58); g.ground(); f = kassierer(g, 790, 1.35, look=(.7, 0), brow=1, mouth=.9, hl=(-60, 130), hr=(lerp(60, 104, k), lerp(130, -96, k)), br=1); X, Y = f['hr']; k > .6 and g.line([(X, Y), (X, Y - 58)], 14); table(g, 720, GY, 480, 300); g.box(890, GY - 356, 150, 96, 10, 235, 0); g.box(890, GY - 372, 104, 34, 4, 30, 0); du(g, 240, GY, 1.35, look=(.8, 0), brow=3, mouth=(9, 6), hl=(-52, 150), hr=(52, 150)); q = c01((t - j) / .16); q > 0 and (g.push(560, 330, 0, back(q)), bubble(g, 0, 0, 370, 122, 1, tail=(110, 112)), g.text("Just one.", 0, 22, 62), g.pop())
def scary(g, t, d, w):                                     # du vor dem Regal, das Handy leuchtet
    j = W_(w, 5, d, .5); u = t > j; z = 2.5 * math.sin(t * 30) if u else 0; ruhig(g, t, d, 56); g.ground(); regal(g, 710, 800, 520); schuh(g, 555, 790, .85); koffer(g, 720, 794, .85); telefon(g, 885, 794, 1.15, 0, .9 + .3 * math.sin(t * 5)); du(g, 240 + z, GY, 1.4, look=(.95, .1), brow=3, mouth=(14, 5) if u else -.4, hl=(-40, 60) if u else (-52, 150), hr=(40, 60) if u else (52, 150), bl=1, br=-1)
def take(g, t, d, w):
    k = ss((t - d * .25) / (d * .45)); ruhig(g, t, d, 58); g.ground(); regal(g, 760, 800, 480); schuh(g, 640, 790, .85); koffer(g, 850, 794, .85); X, Y = lerp(505, 420, k), lerp(790, 730, k); du(g, 270, GY, 1.4, look=(.8, 0), brow=2, mouth=.6, hl=(-52, 150), hr=((X - 270) / 1.4 - 24, (Y - 60 - 620) / 1.4), br=-1); telefon(g, X, Y, 1.15, 0, .9)
def rings(g, t, d, w):                                     # du mit Handy am Ohr, wartest
    ruhig(g, t, d, 54); g.ground(); f = du(g, 400, GY, 1.6, look=(.4, -.4), brow=3, mouth=(9, 5), hl=(-40, 70), hr=(92, -74), bl=1, br=1); ohr(g, f, 1); [g.arc(f['head'][0] + 130, f['head'][1] - 10, 60 + 46 * i, -42, 84, 10, 255, .25 + .75 * (int(t * 4) % 3 == i)) for i in range(3)]
def picks(g, t, d, w):                                     # geteiltes Bild: ihr beide am Telefon
    j = W_(w, 4, d, .35); T = t - j; ruhig(g, t, d, 58); g.line([(CX, 260), (CX, GY - 20)], 6, 110, dash=(18, 18)); g.ground(); f = du(g, 270, GY, 1.3, look=(.5, 0), brow=2, mouth=(9, 8) if T < .9 else 1.5, hl=(-50, 140), hr=(92, -70), br=1); ohr(g, f, 1); h = freundin(g, 810, 1.3, look=(.5, 0), brow=2, mouth=1.5, hl=(-50, 140), hr=(92, -70), br=1); ohr(g, h, -1); k = c01(T / .16); k > 0 and (g.push(745, 300, 0, back(k)), bubble(g, 0, 0, 480, 170, 1, tail=(40, 160)), g.text("I thought you", 0, -14, 52), g.text("forgot me.", 0, 48, 52), g.pop())
def eleven(g, t, d, w):                                    # ihr lacht beide, 11 Minuten auf der Uhr
    z = abs(math.sin(t * 7)); ruhig(g, t, d, 62); g.line([(CX, 520), (CX, GY - 20)], 6, 110, dash=(18, 18)); g.ground(); f = du(g, 270, GY, 1.3, look=(.4, -.2), blink=.1, brow=1, mouth=(18, 9 + 7 * z), hl=(-80, 90), hr=(92, -70), br=1, lean=-4 * z); ohr(g, f, 1); h = freundin(g, 810, 1.3, look=(.4, -.2), blink=.1, brow=1, mouth=(18, 9 + 7 * (1 - z)), hl=(-80, 90), hr=(92, -70), br=1, lean=-4 * (1 - z)); ohr(g, h, -1); g.box(CX, 330, 340, 140, 24, 250, 0); g.text("11 min", CX, 358, 86, 0)
def closes(g, t, d, w):                                    # Rollladen geht ganz zu
    j = W_(w, 3, d, .5); k = lerp(.55, .8, c01(t / j)) if t < j else lerp(.8, 1, out3((t - j) / .25)); ruhig(g, t, d, 54); laden(g, CX, k, 600, 760); g.ground()
def outside(g, t, d, w):                                   # draussen, Handy am Herzen
    k = ss((t - .3 * d) / .6); g.halo = (420, 700, 860, 58 + 14 * k); g.cam(1 + .05 * ss(t / d), 520, CY + 10); laden(g, 785, 1., 360, 640); g.ground(); f = du(g, 340, GY, 1.55, look=(.2, lerp(.6, .1, k)), brow=1, mouth=lerp(.4, 2.1, k), hl=(-40, 74), hr=(44, 74), bl=1, br=-1); telefon(g, 343, 830, 1.15, 0, .9); t > d * .55 and herz(g, 505, 450 - 14 * math.sin(t * 3), 42 * back(c01((t - d * .55) / .25)))

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {"store": .12, "empty": .14, "shoes": .12, "grab": .12, "rings": .14, "closes": .16, "outside": .12}
WISCH = set()
RUHIG = set(SZENEN)
