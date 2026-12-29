"""me029 - Your Yes (FOMO, PRODUKTIONSREGELN §00). Dein Ja geht ohne dich los und schickt dir Bilder. Dein Ja = du mit weissem YES-Shirt."""
import math, numpy as np
from leucht import *
from shower_idea import W_
from the_plant import du
from payday_funeral import tuerr, mond
from good_human import sofa
from last_today import sofadu, sag, nacht

SKRIPT = [
 (1, "Your *yes* | just left | without you.", [("leave", 0)]),
 (1, "It wanted | to go out *tonight.*", [("wanted", 0)]),
 (1, "But you said: | Maybe *next* time.", []),
 (1, "So it went *alone.*", [("alone", 0)]),
 (1, "Now it's sending | you *pictures.*", [("phone", 0)]),
 (1, "Your yes, | winning at *bowling.*", [("bowling", 0)]),
 (1, "Your yes, | petting | a stranger's *dog.*", [("dog", 0)]),
 (1, "Your yes, | *laughing* with people | you've never met.", [("laugh", 0)]),
 (1, "And you? | You're watching | a screen *load.*", [("load", 0)]),
 (1, "So you write: | Is it too *late?*", [("write", 0)]),
 (1, "It sends one | *last* picture.", []),
 (1, "It's the | *karaoke* list.", [("liste", 0)]),
 (1, "*Your* name | is next.", []),
 (1, "So you run out | in your *slippers.*", [("slippers", 0)]),
 (1, "You grab | the *microphone.*", [("mic", 0)]),
 (1, "You *sing.*", [("sing", 0)]),
 (1, "It's *terrible.*", []),
 (1, "And *nobody* | wants you to stop.", [("crowd", 0)]),
 (1, "On the way home, | your yes | takes your *hand.*", [("home", 0)]),
 (1, "Next time, it says, | leave *with* me.", []),
]

def ruhig(g, t, d, v=56, z=.05, x=CX, hx=CX): g.halo = (hx, 720, 820, v); g.cam(1 + z * ss(t / d), x, CY + 10)
def ja(g, x, y=GY, s=1.3, **k):                            # dein Ja: du mit YES-Shirt
    f = du(g, x, y, s, **k); (hx, hy), (sx, sy) = f['hip'], f['sh']; r = math.degrees(math.atan2(sx - hx, hy - sy)); L = math.hypot(sx - hx, sy - hy) / s
    g.push(hx, hy, r, s); g.fill([(-48, -L - 4), (48, -L - 4), (54, 14), (-54, 14)], 250, corner=14); g.text("YES", 0, -L * .5 + 8, 47, 0); g.pop(); return f
def phon(g, x, y, s=1., r=0): g.push(x, y, r, s); g.box(0, 0, 44, 76, 8, 250, 0); g.glow(0, 0, 130, 255, .25); g.pop()
def mikro(g, x, y, r=0, s=1.): g.push(x, y, r, s); g.fill([(-13, -34), (13, -34), (8, 44), (-8, 44)], 235, corner=4); g.circ(0, -56, 28, 150, 7); g.line([(-22, -38), (22, -38)], 9, 255); [g.line([(-24, -56 + q), (24, -56 + q)], 4, 30) for q in (-9, 6)]; [g.line([(q, -78), (q, -42)], 4, 30) for q in (-9, 9)]; g.pop()
def foto(g, t, d, txt=None):                               # grosses Foto, das dein Ja schickt; Boden bei 1010
    k = back(c01(t / .2)); g.halo = (CX, 640, 820, 46); g.cam(1 + .035 * ss(t / d), CX, 640); g.push(CX, 650, -1.5, .9 + .1 * k); g.box(0, 0, 900, 900, 14, 250, 0); g.box(0, -40, 830, 770, 6, 14, 0); g.pop(); g.line([(140, 958), (940, 958)], 5, 130)
def tele(g, x=805, y=640):                                 # grosses Handy rechts
    g.glow(x, y, 420, 255, .22); g.box(x, y, 390, 760, 48, 10, 13); g.box(x, y - 340, 110, 16, 8, 160, 0)

def leave(g, t, d, w):                                     # Bild 0: dein Ja steht in der Tuer und winkt, du bleibst sitzen
    ruhig(g, t, d, 62, .06); tuerr(g, 925, GY, 220, 760, .5); g.ground(); sofadu(g, 290, look=(.9, -.1), brow=3, mouth=(12, 12), hl=(-30, 80), hr=(130, -10 + 8 * math.sin(t * 6)), br=-1)
    ja(g, 685, GY, 1.35, flip=True, look=(.7, 0), brow=1, mouth=2.2, hl=(-60, 130), hr=(104, -110 + 18 * math.sin(t * 7)), br=1)
def wanted(g, t, d, w):                                    # es huepft vor dem Sofa, du winkst ab
    J = W_(w, 11, d, .62); N = W_(w, 7, d, .5); h = 46 * abs(math.sin(t * 5)) if t < N else 0; ruhig(g, t, d, 58); g.ground(); f = sofadu(g, 300, look=(.8, 0) if t > N else (.1, .5), brow=1, mouth=(10, 5 + 5 * abs(math.sin(t * 9))) if N < t < J + .3 else -.3, hl=(-20, 76), hr=(110, -30) if t > N else (40, 80), bl=1, br=1); phon(g, f['hl'][0], f['hl'][1] - 26)
    ja(g, 800, GY - h, 1.3, flip=True, look=(.7, 0), brow=2, mouth=(13, 11) if t < N else -1.2, hl=(-110, -90) if t < N else (-46, 150), hr=(110, -100) if t < N else (46, 150), bl=-1, br=1, shadow=h < 5)
    t < N and sag(g, 760, 290, 340, "Tonight!", (t - .25) / .16, (40, 130), 66); sag(g, 410, 400, 560, "Maybe next time.", (t - W_(w, 9, d, .55)) / .16, (-60, 130), 54)
def alone(g, t, d, w): ruhig(g, t, d, 58); nacht(g, t, 120); g.ground(); ja(g, 520, GY, 1.4, walk=t * 2, look=(.5, 0), brow=2, mouth=1.4)
def phone(g, t, d, w):                                     # auf deinem Handy kommen Bilder an
    ruhig(g, t, d, 56); g.ground(); f = sofadu(g, 300, look=(.7, -.2), brow=2, mouth=(9, 8), hl=(-20, 80), hr=(100, 20), br=-1); phon(g, f['hr'][0], f['hr'][1] - 24); tele(g)
    for i, q in enumerate((.12, .42, .72)):
        k = c01((t - d * q) / .18)
        if k > 0: g.push(805, 400 + i * 225, 0, back(k)); g.box(0, 0, 326, 196, 18, 240, 0); g.box(0, 0, 294, 164, 8, 24, 0); [lambda: (g.circ(0, -30, 26, None, 8), g.line([(0, -4), (0, 60)], 8), g.line([(0, 20), (-44, -20)], 8), g.line([(0, 20), (44, -20)], 8)), lambda: (g.oval(-10, 20, 50, 26, 245, 0), g.circ(50, -10, 28, 245, 0)), lambda: [(g.circ(x, -14, 28, None, 8), g.arc(x, -12, 13, 20, 140, 6)) for x in (-84, 0, 84)]][i](); g.pop()
def bowling(g, t, d, w):                                   # Strike
    j = W_(w, 4, d, .55); k = c01((t - j) / .5); foto(g, t, d); f = ja(g, 340, 958, 1.13, look=(.7, 0), brow=2, mouth=(15, 13) if k else .6, hl=(-100, -110) if k else (-50, 140), hr=(100, -120) if k else (100, 90), bl=-1, br=1)
    x = lerp(470, 740, c01(t / j)); t < j + .1 and g.circ(x, 920, 38, 235, 0)
    for i, px in enumerate((690, 745, 800, 855)): u = ss(k); g.push(px + (i - 1.9) * 16 * u, 958 - 150 * math.sin(math.pi * u) * (.6 + .2 * i) - 24 * u, (70 + 25 * i) * u * (1 if i > 1 else -1)); g.fill([(-20, 0), (-30, -50, -13, -88), (-20, -124, 0, -128), (20, -124, 13, -88), (30, -50, 20, 0)], 250, corner=6); g.line([(-13, -90), (13, -90)], 7, 60); g.pop()
    q = c01((t - j) / .2); q > 0 and (g.push(700, 420, -5, back(q)), g.text("STRIKE", 0, 0, 92), g.pop())
def dog(g, t, d, w):                                       # fremder Hund, Schwanz wedelt
    foto(g, t, d); z = math.sin(t * 12); y = 958; x = 640
    [g.line([(x + a, y - 110), (x + a, y - 4)], 24, 250) for a in (-10, 26, 150, 186)]; g.line([(x + 10, y - 130), (x + 170, y - 130)], 92, 250); g.line([(x + 210, y - 150), (x + 262, y - 200, x + 270 + 26 * z, y - 262)], 20, 250)
    hx, hy = x - 34, y - 236 + 3 * z; g.circ(hx, hy, 66, 250, 0); g.oval(hx - 48, hy + 20, 40, 28, 250, 0); g.oval(hx - 78, hy + 10, 13, 10, 0, 0); g.oval(hx - 20, hy - 12, 7, 11, 0, 0); g.fill([(hx + 10, hy - 56), (hx + 70, hy - 50, hx + 62, hy + 36), (hx + 20, hy + 10)], 90, corner=14); g.line([(hx - 64, hy + 36), (hx - 40, hy + 46, hx - 18, hy + 32)], 6, 0); g.oval(hx - 48, hy + 58, 12, 18, 170, 0)
    ja(g, 410, y, 1.13, look=(.7, .5), brow=1, mouth=2.2, lean=14, hl=(-50, 140), hr=(126, 122 + 8 * math.sin(t * 6)), br=-1)
def laugh(g, t, d, w):                                     # drei lachen Traenen
    foto(g, t, d); z = math.sin(t * 9); fig(g, 250, 958, 1.04, hair='bun', look=(.7, 0), brow=1, blink=.1, mouth=(15, 13), lean=4 + 3 * z, hl=(-60, 120), hr=(20, 90), br=1); fig(g, 830, 958, 1.04, True, hair='cap', look=(.7, 0), brow=1, blink=.1, mouth=(15, 13), lean=4 - 3 * z, hl=(-60, 120), hr=(96, -30), br=1); ja(g, 540, 958, 1.13, brow=1, blink=.1, look=(0, -.2), mouth=(17, 14), tilt=4 * z, hl=(-80, 90), hr=(80, 90))
def load(g, t, d, w):                                      # du vor dem Ladekringel
    ruhig(g, t, d, 48); g.ground(); sofadu(g, 290, look=(.8, -.1), brow=2, mouth=-.6, hl=(-40, 100), hr=(40, 100)); x, y = 800, 720; g.glow(x, y, 380, 255, .22); g.box(x, y, 420, 290, 14, 14, 13); g.line([(x, y + 150), (x, GY - 120)], 14, 200); g.box(x, GY - 60, 380, 120, 8, 16, 10)
    for i in range(10): a = i * math.pi / 5; p = ((t * 9 - i) % 10) / 10; g.circ(x + 68 * math.cos(a), y + 68 * math.sin(a), 12, int(245 - 205 * p), 0)
def write(g, t, d, w):                                     # deine Nachricht, dann kommt ein letztes Bild
    J = W_(w, 7, d, .6); ruhig(g, t, d, 56); g.ground(); f = sofadu(g, 300, look=(.7, -.2), brow=3, mouth=(9, 6) if t > J else -.3, hl=(-20, 80), hr=(100, 20), br=-1); phon(g, f['hr'][0], f['hr'][1] - 24); tele(g)
    k = c01((t - .25) / .18); k > 0 and (g.push(810, 440, 0, back(k)), g.box(0, 0, 330, 170, 34, 245, 0), g.text("Is it", 0, -10, 62, 0), g.text("too late?", 0, 54, 62, 0), g.pop())
    q = c01((t - J) / .2); q > 0 and (g.push(800, 780, 0, back(q)), g.box(0, 0, 330, 330, 22, 240, 0), g.box(0, 0, 294, 294, 8, 24, 0), mikro(g, 0, 20, 20, 2.1), g.pop())
def liste(g, t, d, w):                                     # Karaoke-Liste, du bist dran
    J = W_(w, 4, d, .5); foto(g, t, d); g.text("KARAOKE", CX, 360, 118); g.line([(210, 400), (870, 400)], 8)
    for i, n in enumerate(("Mia", "Sam")): y = 510 + i * 120; g.text(n, 330, y, 84, 130); g.line([(250, y - 28), (410, y - 28)], 9, 200); g.line([(740, y - 34), (765, y - 6), (815, y - 62)], 12, 130)
    k = c01((t - J) / .2); y = 765; k > 0 and (g.box(CX, y - 28, 740 * back(k), 150, 20, 250, 0), g.glow(CX, y - 28, 520, 255, .3 * k)); g.text("YOU", 360, y + 8, 104, 0 if k > .5 else 250); k > .5 and g.text("NEXT", 740, y + 2, 78, 0)
def slippers(g, t, d, w):                                  # du rennst in Hasen-Hausschuhen
    s = 1.45; W = t * 3.2; ruhig(g, t, d, 60); nacht(g, t, 260); g.ground(); x = 520; du(g, x, GY, s, walk=W, look=(.6, 0), brow=3, mouth=(15, 12), lean=10, hr=(130, 0), hl=(-90, 80)); ph = W * math.pi
    for q in (1, -1): X, Y = x + (78 * math.sin(ph) * q + 16) * s, GY - (12 + max(0, q * math.cos(ph)) * 46) * s; g.oval(X, Y, 62, 32, 250, 0); [g.oval(X - 34 + i * 26, Y - 44, 10, 28, 250, 0) for i in (0, 1)]; g.circ(X + 30, Y - 8, 6, 0, 0); g.circ(X + 58, Y, 9, 90, 0)
def buehne(g, a=.2): g.beam(CX, 0, 130, CX, GY, 760, a); g.box(CX, GY + 14, 1000, 40, 6, 60, 9)
def schuhe(g, x, s): [(g.oval(x + q * 54 * s, GY - 14, 48, 26, 250, 0), [g.oval(x + q * 54 * s - q * 26 + i * 18 * -q, GY - 46, 8, 22, 250, 0) for i in (0, 1)], g.circ(x + q * 54 * s + q * 24, GY - 20, 5, 0, 0)) for q in (-1, 1)]
def mic(g, t, d, w):                                       # dein Ja reicht dir das Mikro
    J = W_(w, 3, d, .55); k = ss((t - J + .25) / .3); ruhig(g, t, d, 60); buehne(g); f = ja(g, 790, GY, 1.4, flip=True, look=(.7, 0), brow=2, mouth=2, hl=(-52, 140), hr=(130, 10) if k < 1 else (60, 130), br=-1); h = du(g, 300, GY, 1.4, look=(.7, 0), brow=3, mouth=(10, 8) if k < 1 else 1.4, hl=(-52, 140), hr=(lerp(60, 150, k), lerp(130, 10, k)) if k < 1 else (96, -30), br=-1 if k < 1 else 1); schuhe(g, 300, 1.4); X, Y = f['hr'] if k < 1 else h['hr']; mikro(g, X, Y - 10)
def sing(g, t, d, w):                                      # du singst schief, das Glas springt
    J = W_(w, 3, d, .55); q = t > J; z = math.sin(t * 8); g.halo = (CX, 720, 820, 64); g.cam(1.04 + .06 * ss(t / d), CX, CY + 10); buehne(g, .24); f = du(g, 400, GY, 1.55, brow=3, blink=.1, look=(.1, -.3), mouth=(20, 17 + 4 * z), tilt=-6, hl=(-110, -40 + 20 * z), hr=(72, -34), bl=-1, br=1); schuhe(g, 400, 1.55); mikro(g, f['hr'][0] - 4, f['hr'][1] - 10, -20, 1.1)
    for i in range(4): p = (t * .55 + i / 4) % 1; X, Y = 590 + 330 * p, 560 - 180 * p + 46 * math.sin(p * 9 + i); g.push(X, Y, 28 * math.sin(p * 12 + i), 1.2); g.oval(-12, 24, 17, 12, 235, 0, a=1 - p * .6); g.line([(3, 24), (3, -34), (30, -20)], 8, 235, 1 - p * .6); g.pop()
    g.box(840, GY - 110, 180, 220, 8, 12, 10); g.push(840, GY - 222, 0, 1.3); g.fill([(-34, -110), (34, -110), (26, 0), (-26, 0)], 40, w=8, corner=6); q and g.line([(-20, -108), (4, -76), (-10, -50), (14, -20), (4, 0)], 8, 255); g.pop()
def crowd(g, t, d, w):                                     # alle feiern dich
    ruhig(g, t, d, 62); g.beam(CX, 0, 130, CX, 650, 520, .22); g.box(CX, 650 + (GY - 650) / 2, 860, GY - 650, 8, 34, 9); z = math.sin(t * 8); f = du(g, 455, 650, .84, brow=3, blink=.1, look=(0, -.2), mouth=(17, 14 + 3 * z), hl=(-110, -90), hr=(66, -30), bl=-1, br=1); mikro(g, f['hr'][0], f['hr'][1] - 8, -15, .7); ja(g, 650, 650, .84, flip=True, brow=2, look=(.5, 0), mouth=(13, 10), hl=(-100, -100 + 20 * z), hr=(100, -100 - 20 * z), bl=-1, br=1)
    g.ground(); [fig(g, x, GY + 40, .85, hair=h, eyes=False, hl=(-80, -100 - 24 * math.sin(t * 8 + i * 1.7)), hr=(80, -100 + 24 * math.sin(t * 8 + i * 1.7)), bl=-1, br=1) for i, (x, h) in enumerate(((150, 'bun'), (410, 'cap'), (670, 'pony'), (930, None)))]
def home(g, t, d, w):                                      # Hand in Hand nach Hause
    J = W_(w, 9, d, .55); k = ss((t - W_(w, 7, d, .42)) / .4); ruhig(g, t, d, 60); nacht(g, t, 80); g.ground(); W = t * 1.5; a = lerp(60, 138, k); b = lerp(140, 84, k)
    ja(g, 720, GY, 1.4, flip=False, walk=W, look=(-.7, 0), brow=2, mouth=(11, 4 + 6 * abs(math.sin(t * 9))) if J < t < d - .6 else 2, hl=(-a, b), hr=(54, 140)); du(g, 330, GY, 1.4, walk=W + 1, look=(.7, 0), brow=2, mouth=2, hl=(-54, 140), hr=(a, b)); sag(g, 715, 320, 500, "Leave with me.", (t - W_(w, 13, d, .75)) / .16, (10, 120), 60)

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {"wanted": .14, "alone": .14, "phone": .14, "load": .14, "write": .14, "slippers": .12, "mic": .14, "crowd": .12, "home": .14}
WISCH = set()
RUHIG = set(SZENEN)
