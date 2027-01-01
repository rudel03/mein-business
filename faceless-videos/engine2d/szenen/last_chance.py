"""me032 - Last Chance to Say It (ruhig erzaehlt, PRODUKTIONSREGELN §00). Eine nie abgeschickte Nachricht ist eine kleine Sprechblase mit Beinen, die seit Maerz in deinem Handy wartet."""
import math, numpy as np
from leucht import *
from shower_idea import W_
from the_plant import du
from payday_funeral import tuerr
from closing_time import schuh
from last_today import sag, sofadu
from waiting_room import web
from firework import blatt, turn

SKRIPT = [
 (1, "This is your | *last* chance | to say it this year.", [("hook", 0)]),
 (1, "You wrote it | in *March.*", [("march", 0)]),
 (1, "*Four* words, | for your brother.", []),
 (1, "But you never | hit *send.*", [("wait", 0)]),
 (1, "So it *waited* | in your phone.", []),
 (1, "In *June,* | you almost sent it.", [("june", 0)]),
 (1, "But you said: | Bad *timing.*", []),
 (1, "In *October,* | you read it again.", [("october", 0)]),
 (1, "And you moved | one *comma.*", []),
 (1, "Now the year has | a few *hours* left.", [("hours", 0)]),
 (1, "And your message | has its *shoes* on.", [("ready", 0)]),
 (1, "But what if | it's *weird?*", [("weird", 0)]),
 (1, "So your thumb | goes to *delete.*", [("delete", 0)]),
 (1, "Then you read it | one *last* time.", [("read", 0)]),
 (1, "I'm glad | you *exist.*", []),
 (1, "So you close | your eyes.", [("press", 0)]),
 (1, "And you | press *send.*", []),
 (1, "One minute. | *Nothing.*", [("nothing", 0)]),
 (1, "Then somebody | *knocks.*", [("knock", 0)]),
 (1, "It's a message | from your *brother.*", [("brother", 0)]),
 (1, "He wrote his | in *April.*", []),
]

def ruhig(g, t, d, v=56, z=.05, x=CX, hx=CX): g.halo = (hx, 720, 820, v); g.cam(1 + z * ss(t / d), x, CY + 10)
def bote(g, x, y=GY, s=1., t=0, flip=False, look=(0, 0), mund=.8, brow=0, wink=None, schuhe=False, v=250, txt=None, zu=False, hoch=False, walk=None, balken=False):
    """Die Nachricht: weisse Sprechblase mit Gesicht, Armen und Beinen; y = Boden"""
    q = -1 if flip else 1; hop = abs(math.sin(walk * math.pi)) * 14 if walk is not None else 0; g.push(x, y - hop, 0, s); A = 0 if walk is None else 34 * math.sin(walk * math.pi)
    for i, u in ((-1, A), (1, -A)):
        g.line([(i * 46, -112), (i * 48 + u, -6)], 14, v)
        if schuhe: g.push(i * 48 + u, 0, 0, .56 * q, .56); schuh(g, 14, 0); g.pop()
        else: g.line([(i * 48 + u, -7), (i * 48 + u + 26 * q, -7)], 14, v)
    ay = -330 if hoch else -150
    if not zu:
        if wink is None or hoch: g.line([(-136, -220), (-196, ay)], 14, v)
        g.line([(136, -220), (196, ay)], 14, v) if wink is None or hoch else g.line([(136, -220), (206, -300 + wink)], 14, v)
        if wink is not None and not hoch: g.line([(-136, -220), (-196, ay)], 14, v)
    g.box(0, -230, 300, 230, 46, v, 0); g.fill([(-90 * q, -124), (-24 * q, -124), (-112 * q, -72)], v, corner=6)
    if txt: [g.text(z, 0, -230 + (i - (len(txt) - 1) / 2) * 84 + 26, 70, 0) for i, z in enumerate(txt)]
    else:
        dx, dy = look[0] * 16 * 1, look[1] * 12; b = .12 if ((t + 1.) % 3.1) < .12 else 1
        [g.oval(i * 48 + dx, -262 + dy, 13, 20 * b, 0, 0) for i in (-1, 1)]
        if brow: [g.line([(i * 74 + dx, -300 + brow * 4), (i * 34 + dx, -300 - brow * 4)], 9, 0) for i in (-1, 1)]
        if isinstance(mund, tuple): g.oval(dx, -206 + dy, mund[0], mund[1], 0, 0)
        else: g.line([(-26 + dx, -210 - mund * 6 + dy), (dx, -210 + mund * 18 + dy, 26 + dx, -210 - mund * 6 + dy)], 9, 0)
        if balken: [g.box(-93 + i * 62, -160, 46, 18, 6, 90, 0) for i in range(4)]
    if zu: [g.line([(i * 136, -190), (i * 160, -290), (i * 46, -262)], 16, 120, corner=20) for i in (-1, 1)]
    g.pop()
def telefon(g, x, y, b=560, h=900): g.glow(x, y, 520, 255, .16); g.box(x, y, b, h, 56, 10, 14); g.box(x, y - h / 2 + 34, 130, 16, 8, 160, 0)
def knopf(g, x, y, txt, an=0., b=220): g.box(x, y, b, 104, 30, 250 if an > .5 else 10, 10); g.text(txt, x, y + 21, 56, 0 if an > .5 else 235)
def finger(g, x, y, s=1., r=0): g.push(x, y, r, s); g.fill([(-36, 8), (-36, -20, 0, -38), (36, -20, 36, 8), (60, 330), (-60, 330)], 24, w=12, corner=14); g.line([(-16, -10), (16, -10)], 7, 150); g.pop()
def handy(g, f, q='hr'): x, y = f[q]; g.box(x, y - 26, 50, 84, 9, 250, 0); g.glow(x, y - 26, 120, 255, .25)

def hook(g, t, d, w):                                      # Bild 0: die Nachricht zieht dich am Arm zur Tuer, Uhr fast um
    z = math.sin(t * 7); ruhig(g, t, d, 64, .06); g.ground(); clock(g, 540, 330, 125, 23.6 + t * .03); tuerr(g, 950, GY, 190, 640, .55); f = du(g, 250 + 6 * z, GY, 1.4, look=(.7, .3), brow=3, mouth=(14, 12), lean=-6 + 2 * z, hl=(-90, 90), hr=(150, 70), br=-1); X, Y = f['hr']; g.line([(560 + 8 * z, GY - 236), (X, Y)], 15, 250); bote(g, 690 + 10 * z, GY, .98, t, look=(-1, -.3), mund=(20, 16), brow=2, schuhe=True, wink=-20, zu=False)
def march(g, t, d, w):                                     # Maerz: du tippst, die Nachricht springt aus dem Handy
    k = back(c01((t - .7) / .4)) if t > .7 else 0; ruhig(g, t, d, 58); g.ground(); blatt(g, 830, 360, "MARCH", "12", t / .3); f = du(g, 280, GY, 1.4, look=(.7, .4), brow=1, mouth=1.6, hl=(20, 60), hr=(110, 30), br=-1); handy(g, f); k > 0 and bote(g, lerp(480, 730, c01(k)), GY, .95 * min(k, 1.1), t, look=(-.6, -.2), mund=1.2, hoch=t < W_(w, 5, d, .5), balken=True)
def innen(g, t, senden=0., loeschen=None, **k):
    telefon(g, CX, 680); bote(g, CX, 880, 1.0, t, **k); knopf(g, CX if loeschen is None else 680, 1020, "SEND", senden, 300 if loeschen is None else 200)
    if loeschen is not None: knopf(g, 410, 1020, "DELETE", loeschen, 270)
def wait(g, t, d, w):                                      # sie sitzt im Handy, der Knopf bleibt ungedrueckt
    J = W_(w, 8, d, .55); q = c01((t - J) / .5); ruhig(g, t, d, 54, .06); innen(g, t, look=(0, 1) if t < J else (.9 * math.sin(t * 1.6), -.4), mund=1. if t < J else -.5, balken=True); g.al *= q; web(g, 806, 262, 170, 90, 180); g.al = 1.
def june(g, t, d, w):                                      # Juni: der Daumen kommt und geht wieder
    J = W_(w, 6, d, .6); k = ss(t / (J * .7)) - ss((t - J) / .5); ruhig(g, t, d, 56, .03); innen(g, t, look=(0, 1), mund=(16, 14) if t < J else -1., brow=0, balken=True); k > 0 and finger(g, lerp(1260, 650, k), lerp(1090, 1040, k), .9, -58); blatt(g, 142, 330, "JUNE", "3", t / .3, .76); sag(g, 800, 400, 440, "Bad timing.", (t - W_(w, 9, d, .8)) / .2, (110, 150), 62)
def october(g, t, d, w):                                   # Oktober: du versetzt ein Komma
    J = W_(w, 9, d, .75); k = ss((t - J + .7) / .8); ruhig(g, t, d, 58); g.ground(); blatt(g, 850, 340, "OCTOBER", "9", t / .3); bote(g, 730, GY, 1.05, t, look=(-.8, -.2), mund=-.3, brow=0, balken=True); x, y = lerp(620, 800, k), GY - 470 - 40 * math.sin(math.pi * k)
    f = du(g, 270, GY, 1.4, look=(.8, 0), brow=-2, mouth=.1, hl=(-50, 140), hr=(lerp(120, 170, k), -10), br=-1); X, Y = f['hr']; g.line([(X, Y), (x - 20, y)], 9, 200); g.circ(x, y, 34, 250, 0); g.fill([(x + 34, y), (x + 34, y + 62, x - 30, y + 92), (x + 6, y + 48, x, y + 20)], 250)
def hours(g, t, d, w):                                     # die Uhr laeuft, du und die Nachricht schauen hoch
    ruhig(g, t, d, 60, .08, CX); g.ground(); clock(g, CX, 440, 230, 20 + 1.6 * ss(t / d)); g.text("DEC 31", CX, 760, 74); du(g, 230, GY, 1.0, look=(.6, -.9), brow=3, mouth=(11, 9), hl=(-50, 140), hr=(50, 140)); bote(g, 830, GY, .72, t, look=(-.6, -1), mund=(16, 13))
def ready(g, t, d, w):                                     # Schuhe an, bereit an der Tuer
    ruhig(g, t, d, 60, .06, 480); g.ground(); tuerr(g, 850, GY, 240, 700); bote(g, 430, GY, 1.35, t, look=(.7, -.1), mund=1.4, schuhe=True, wink=-10 + 16 * math.sin(t * 8))
def weird(g, t, d, w):                                     # Zweifel
    ruhig(g, t, d, 54); g.ground(); f = du(g, 300, GY, 1.4, look=(.6, .3), brow=3, mouth=-1, hl=(60, -40), hr=(110, 40), bl=1, br=-1); handy(g, f); sag(g, 560, 330, 330, "Weird?", (t - .2) / .2, (-140, 100), 66); bote(g, 770, GY, .95, t, look=(-.8, -.4), mund=-1.1, brow=2, schuhe=True)
def delete(g, t, d, w):                                    # der Daumen ueber DELETE, sie haelt sich die Augen zu
    k = ss((t - .1) / (d * .7)); ruhig(g, t, d, 50, .03); innen(g, t, 0, 0., zu=k > .45, mund=-1.2, brow=2, look=(-.6, 1), balken=False); finger(g, lerp(-160, 420, k), lerp(1090, 1040, k), .9, 58)
def read(g, t, d, w):                                      # die vier Worte, gross
    J = W_(w, 7, d, .45); K = W_(w, 9, d, .7); ruhig(g, t, d, 66, .08); g.glow(CX, 700, 560, 255, .22); g.ground(); T = [] if t < J else ["I'm glad"] if t < K else ["I'm glad", "you exist."]; bote(g, CX, GY - 20, 2.0, t, look=(0, -.2), mund=.6, txt=[] if not T else None)
    if T: g.box(CX, GY - 480, 560, 420, 60, 250, 0); g.text(T[0], CX, GY - 508, 104, 0); len(T) > 1 and g.text(T[1], CX, GY - 390, 104, 0)
def press(g, t, d, w):                                     # Augen zu, senden, sie rennt los
    J = W_(w, 7, d, .75); q = c01((t - J) / .15); k = in2((t - J - .1) / max(.3, d - J - .1)); ruhig(g, t, d, 60 + 14 * q); g.ground(); tuerr(g, 930, GY, 210, 680, .7); f = du(g, 230, GY, 1.35, look=(0, 0), blink=.05, brow=3, mouth=-.4 if t < J else 1.2, hl=(60, 40) if t < J - .3 else (92, 0), hr=(100, 10), br=-1); handy(g, f); X, Y = f['hr']; q > 0 and [g.line([(X + 60 * math.cos(a), Y - 26 + 60 * math.sin(a)), (X + 95 * math.cos(a), Y - 26 + 95 * math.sin(a))], 8, 255, 1 - c01((t - J) / .6)) for a in (-2.2, -1.57, -.9, -.2)]; bote(g, lerp(600, 900, k), GY, lerp(.9, .62, k), t, look=(-1, -.2) if t < J else (1, 0), mund=(16, 13) if t < J else 1.6, schuhe=True, hoch=t > J, walk=t * 4 if t > J else None)
def nothing(g, t, d, w):                                   # du wartest auf dem Sofa
    ruhig(g, t, d, 44, .07); g.ground(); clock(g, 780, 380, 110, 23.2); f = sofadu(g, 400, look=(.5, .6) if t < d * .7 else (0, -.3), brow=3, mouth=-.7, hl=(20, 90), hr=(110, 40), br=-1); handy(g, f)
def knock(g, t, d, w):                                     # es klopft
    J = W_(w, 2, d, .55); q = [c01((t - J - i * .28) / .22) for i in range(3)]; ruhig(g, t, d, 56); g.ground(); tuerr(g, 800, GY, 290, 720); du(g, 270, GY, 1.35, look=(.9, -.1), brow=3, mouth=(12, 11), hl=(-50, 140), hr=(50, 140))
    for i, u in enumerate(q): 0 < u < 1 and [g.arc(640, 730, 40 + 34 * j + 26 * u, 140, 80, 11, 255, (1 - u)) for j in range(2)]
def brother(g, t, d, w):                                   # seine Nachricht, verstaubt, seit April unterwegs
    J = W_(w, 9, d, .7); ruhig(g, t, d, 66, .07); tuerr(g, 930, GY, 210, 720, .7); g.ground(); du(g, 230, GY, 1.35, look=(.8, 0), brow=2, mouth=2. if t > J * .6 else (13, 12), hl=(-60, 60) if t > J else (-50, 140), hr=(60, 60) if t > J else (50, 140)); s = 1.15; bote(g, 660, GY, s, t, look=(-.7, -.3), mund=1.5, schuhe=True, v=205, wink=-20 + 16 * math.sin(t * 7)); web(g, 660 + 148 * s, GY - 343 * s, 130, 90, 180, 90); [g.circ(660 + x, GY - 420 - y - (t * 26 + x) % 60, 7, 150, 0, a=.7) for x, y in ((-120, 10), (-30, 34), (70, 16))]
    if t > J - .1: blatt(g, 650, 470, "APRIL", "2", (t - J + .1) / .3)

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {k: .14 for k in ("march", "wait", "june", "october", "hours", "ready", "weird", "delete", "read", "press", "nothing", "knock")}
WISCH = set()
RUHIG = set(SZENEN)
