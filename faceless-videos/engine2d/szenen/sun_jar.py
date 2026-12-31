"""me035 - Sun Jar (ruhig erzaehlt, §00). Du sparst die letzte Stunde Tageslicht im Einmachglas auf, und sie wird dunkler."""
import math, numpy as np, skia
from leucht import *
from shower_idea import W_
from the_plant import du
from payday_funeral import tuerr
from last_today import sag, sofadu, handy

SKRIPT = [
 (1, "You have *one* hour | of daylight left.", [("hook", 0)]),
 (1, "And you're *saving* it | for later.", []),
 (1, "After this *video,* | you say.", [("video", 0)]),
 (1, "The jar | gets *darker.*", []),
 (1, "After one more *snack,* | you say.", [("snack", 0)]),
 (1, "The jar | gets *darker.*", []),
 (1, "Then you finally | open the *lid.*", [("lid", 0)]),
 (1, "*Nothing* | comes out.", []),
 (1, "Daylight | doesn't *keep.*", []),
 (1, "But there's a little | left *outside.*", [("outside", 0)]),
 (1, "So you *run.*", [("run", 0)]),
 (1, "*Ten* minutes.", []),
 (1, "Cold *air.*", [("air", 0)]),
 (1, "Red *cheeks.*", []),
 (1, "And tomorrow, | the jar stays *empty.*", [("empty", 0)]),
]
def ruhig(g, t, d, v=56, z=.05, x=CX, hx=CX): g.halo = (hx, 720, 820, v); g.cam(1 + z * ss(t / d), x, CY + 10)
def sonne(g, x, y, r, k=1., mund=1., look=(0, 0), t=0):
    """k = Helligkeit 0..1, Gesicht dunkel"""
    v = int(lerp(46, 252, k)); g.glow(x, y, r * 4.2, 255, .55 * k)
    for i in range(10): a = i * math.pi / 5 + t * .25; g.line([(x + math.cos(a) * r * 1.2, y + math.sin(a) * r * 1.2), (x + math.cos(a) * r * (1.28 + .22 * k), y + math.sin(a) * r * (1.28 + .22 * k))], r * .13, v)
    g.circ(x, y, r, v, 0); dx, dy = look[0] * r * .14, look[1] * r * .12; b = .12 if ((t + 1.) % 3.) < .12 else 1; c = 0 if k > .25 else 150
    [g.oval(x + i * r * .3 + dx, y - r * .14 + dy, r * .085, r * .15 * b, c, 0) for i in (-1, 1)]; g.line([(x - r * .24 + dx, y + r * .3 - mund * r * .06 + dy), (x + dx, y + r * .3 + mund * r * .17 + dy, x + r * .24 + dx, y + r * .3 - mund * r * .06 + dy)], r * .08, c)
def glas(g, x, y, s=1., k=1., deckel=0., mund=1., look=(0, 0), t=0, leer=False):
    """Einmachglas, y = Unterkante; deckel = Abstand des Deckels nach oben"""
    if not leer: sonne(g, x, y - 165 * s, 82 * s, k, mund, look, t)
    g.push(x, y, 0, s); g.box(0, -170, 300, 330, 54, None, 13); g.line([(-112, -262), (-112, -120)], 9, 255, .35); g.box(0, -352, 236, 26, 8, None, 9); g.push(0, -386 - deckel, deckel * .08); g.box(0, 0, 262, 46, 10, 235, 0); [g.line([(i * 40, -14), (i * 40, 14)], 5, 120) for i in range(-2, 3)]; g.pop(); g.pop()
def fenster(g, x, y, k): g.box(x, y, 270, 310, 12, int(12 + 70 * k), 11); g.glow(x, y, 330, 255, .3 * k); g.line([(x, y - 155), (x, y + 155)], 8, 170); g.line([(x - 135, y), (x + 135, y)], 8, 170)

def hook(g, t, d, w):                                      # Bild 0: du drueckst den Deckel auf die Sonne im Glas
    J = W_(w, 8, d, .55); q = 1 - ss((t - J + .1) / .5); ruhig(g, t, d, 66, .07); g.ground(); z = 8 * math.sin(t * 6) * q; glas(g, 640, GY, 1.55, 1., 70 * q + z, mund=-.6 if t > J else .2, look=(-.4, -.8), t=t); du(g, 250, GY, 1.45, look=(.8, -.1), brow=1, mouth=1.2 if t > J else (13, 9), lean=8, hl=(20, 100), hr=(150, -75 - 60 * q), br=-1)
def video(g, t, d, w):                                     # Sofa, Handy, Glas daneben wird dunkler
    J = W_(w, 5, d, .55); k = 1 - .45 * ss((t - J) / .8); ruhig(g, t, d, 56); fenster(g, 220, 420, .6 * k); g.ground(); f = sofadu(g, 380, look=(.4, .7), mouth=.8, hl=(20, 90), hr=(100, 60), br=-1); handy(g, f); glas(g, 850, GY, .95, k, 0, mund=.4 if t < J else -.8, look=(-.8, -.2), t=t); sag(g, 640, 300, 520, "After this video.", (t - .15) / .2 if t < J + .3 else 0, (-130, 150), 54)
def snack(g, t, d, w):                                     # Snack, noch dunkler
    J = W_(w, 6, d, .55); k = .55 - .43 * ss((t - J) / .8); ruhig(g, t, d, 48); fenster(g, 220, 420, .35 * k); g.ground(); m = abs(math.sin(t * 7)); f = sofadu(g, 380, look=(.2, .4), mouth=(15, 4 + 9 * m), hl=(20, 90), hr=(66, -24 + 40 * m), br=-1); X, Y = f['hr']; g.fill([(X - 22, Y - 14), (X + 26, Y - 26), (X + 12, Y + 22)], 250, corner=4); g.fill([(500, GY - 300), (620, GY - 300), (606, GY - 170), (514, GY - 170)], 235, corner=6); g.text("CHIPS", 560, GY - 222, 36, 0); glas(g, 850, GY, .95, k, 0, mund=-1., look=(-.8, .2), t=t); sag(g, 640, 300, 500, "One more snack.", (t - .15) / .2 if t < J + .3 else 0, (-130, 150), 54)
def lid(g, t, d, w):                                       # Deckel auf, dunkel, nichts kommt
    A = W_(w, 3, d, .3); B = W_(w, 6, d, .5); k = ss((t - A) / .5); u = ss((t - B) / .5); ruhig(g, t, d, 40, .06); g.ground(); glas(g, 640, GY, 1.55, .06, 110 * k, mund=-1., look=(0, -.8), t=t, leer=t > B + .3); f = du(g, 250, GY, 1.45, look=(.8, -.1 + .4 * u), brow=2 if t < B else 3, mouth=.6 if t < B else -1., lean=6 + 6 * u, hl=(20, 110), hr=(150, -80 - 60 * k), br=-1)
    if t > B: [g.circ(640 + 46 * math.sin(t * 2 + i * 2), GY - 330 - 150 * ((t * .5 + i / 5) % 1), 6, 130, 0, a=.8) for i in range(5)]
def draussen(g, x, t):                                     # offene Tuer mit Huegel und tiefer Sonne
    g.glow(x, 760, 620, 255, .3); g.box(x, GY - 380, 420, 760, 10, 26, 12); g.c.save(); g.c.clipRect(skia.Rect.MakeLTRB(x - 204, GY - 754, x + 204, GY - 6)); sonne(g, x, GY - 330, 92, 1., 1.4, (-.5, .2), t); g.fill([(x - 220, GY - 224), (x, GY - 294, x + 220, GY - 224), (x + 220, GY), (x - 220, GY)], 14, w=10); g.c.restore()
def outside(g, t, d, w):                                   # draussen steht die Sonne tief
    ruhig(g, t, d, 62, .07); g.ground(); draussen(g, 720, t); du(g, 250, GY, 1.4, look=(.9, 0), brow=3, mouth=(13, 11), hl=(-60, 130), hr=(60, 130))
def run(g, t, d, w):                                       # du rennst der Sonne entgegen
    ruhig(g, t, d, 72, .04); sonne(g, 830, 560, 110, 1., 1.6, (-.8, .2), t); g.ground(); o = (t * 520) % 420
    for i in range(-1, 4): X = i * 420 - o + 200; g.line([(X, GY), (X, GY - 190)], 14, 120); g.circ(X, GY - 260, 92, 14, 9, 120)
    du(g, lerp(300, 420, ss(t / d)), GY, 1.4, look=(.9, -.2), brow=1, mouth=2.2, walk=t * 5.5, lean=12); g.text(f"{int(clamp10(t, d))}:00", CX, 300, 120)
def clamp10(t, d): return min(10, 1 + 10 * t / (d * .8))
def air(g, t, d, w):                                       # nah: Atemwolke, dann Wangen
    J = W_(w, 2, d, .5); ruhig(g, t, d, 80, .06); g.ground(); g.glow(850, 380, 500, 255, .4); f = du(g, 470, GY, 1.75, look=(.5, -.2), brow=1, mouth=(16, 13) if t < J else 2.4, hl=(-60, 130), hr=(60, 130)); X, Y = f['head']
    for i in range(3): k = (t * .7 + i / 3) % 1; g.circ(X + 130 + 220 * k, Y + 40 - 40 * k, 20 + 42 * k, 200, 0, a=.5 * (1 - k))
    if t > J - .05: a = c01((t - J) / .3); [g.oval(X + q * 50 + 6, Y + 34, 23, 15, 185, 0, a=a) for q in (-1, 1)]
def empty(g, t, d, w):                                     # leeres Glas, Tuer offen, du bist schon draussen
    ruhig(g, t, d, 78, .07); g.ground(); draussen(g, 760, t); du(g, 660, GY, 1.0, look=(-.7, 0), brow=1, mouth=2.2, hl=(-110, -60 + 40 * math.sin(t * 8)), hr=(60, 120), bl=1); glas(g, 270, GY, 1.05, 0, 0, leer=True, t=t)

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {k: .14 for k in SZENEN if k != "hook"}
WISCH = set()
RUHIG = set(SZENEN)
