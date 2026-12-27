"""me026 - He Isn't Here (ruhig erzaehlt, PRODUKTIONSREGELN §00). Grau = nur in deinem Kopf. Szenen: f(g, t, d, w) mit w(i) = Startzeit des i-ten Wortes ab Schnitt."""
import math, numpy as np
from leucht import *
from shower_idea import W_
from the_plant import du
from payday_funeral import tuerr, mond
from last_night_you import bett, imbett, kissen, fenster

SKRIPT = [
 (1, "You're *losing* a fight | with someone | who isn't even *here.*", [("fight", 0)]),
 (1, "He said one | *stupid* thing.", [("said", 0)]),
 (1, "On Tuesday.", []),
 (1, "It took him | *four* seconds.", [("four", 0)]),
 (1, "But you took him | *home* with you.", [("home", 0)]),
 (1, "He sat | in your *car.*", [("car", 0)]),
 (1, "He sat | at your *dinner.*", [("dinner", 0)]),
 (1, "Now he's | in your *bed,* | stealing the blanket.", [("bed", 0)]),
 (1, "And at two a.m., | you finally find | the *perfect* comeback.", [("comeback", 0)]),
 (1, "You *win.* | Nobody claps.", [("win", 0)]),
 (1, "Because the *real* guy | is asleep.", [("asleep", 0)]),
 (1, "He doesn't | even *remember.*", []),
 (1, "So you tell him | to get *out.*", [("out", 0)]),
 (1, "He *won't.*", []),
 (1, "So *you* get out.", [("youout", 0)]),
 (1, "You *walk.*", [("walk", 0)]),
 (1, "You call | a *friend.*", [("call", 0)]),
 (1, "You *laugh* | about | something else.", [("laugh", 0)]),
 (1, "And when | you come home, | his chair is *empty.*", [("chair_", 0)]),
 (1, "He got *four* seconds | of your life.", [("end", 0)]),
 (1, "Don't give him | the *weekend.*", []),
]

def ruhig(g, t, d, v=56, z=.05, x=CX, hx=CX): g.halo = (hx, 720, 820, v); g.cam(1 + z * ss(t / d), x, CY + 10)
def er(g, x, s=1.35, echt=False, y=GY, **k):               # der Typ mit Kappe; grau = nur eingebildet
    return fig(g, x, y, s, hair='cap', v=255 if echt else 125, **k)
def bla(g, x, y, k, tail=(-60, 110), v=255): k > 0 and (g.push(x, y, 0, back(c01(k))), bubble(g, 0, 0, 230, 120, 1, tail=tail), g.text("blah", 0, 22, 68, v), g.pop())
def lampe(g, x, y=0): g.line([(x, -40), (x, 250)], 6, 150); g.fill([(x - 90, 320), (x - 44, 250), (x + 44, 250), (x + 90, 320)], 230); g.beam(x, 320, 150, x, GY - 260, 620, .16)
def sitz(g, x, s=1.2, flip=False): chair(g, x, GY, 1.15, flip); return dict(y=GY - 184 + 222 * s, s=s, flip=flip, sit=True, fl=(92, 134), fr=(114, 134), shadow=False)

def fight(g, t, d, w):                                     # du boxt gegen einen grauen Typen, der loest sich auf
    j = W_(w, 9, d, .85); p = math.sin(t * 5); ruhig(g, t, d, 60, .06); g.ground(); du(g, 310, GY, 1.45, look=(.9, 0), brow=3, mouth=(16, 9), hl=(88 + 60 * max(0, -p), 10), hr=(100 + 78 * max(0, p), -14), bl=1, br=1, lean=8 + 5 * max(0, p), fl=-70, fr=60); er(g, 800, 1.45, flip=True, a=lerp(1, .25, ss((t - j) / .3)), look=(.7, 0), blink=.6, mouth=1.9, hl=(-50, 100), hr=(46, 92), bl=1, br=-1)
def said(g, t, d, w):                                      # Rueckblende im Buero, er ist echt (weiss)
    j = W_(w, 4, d, .4); J = W_(w, 6, d, .7); ruhig(g, t, d, 58); g.ground(); er(g, 300, 1.4, True, look=(.8, 0), brow=1, mouth=(15, 6 + 6 * abs(math.sin(t * 11))) if t < J else 1.6, hl=(-50, 140), hr=(110, 20), br=-1); du(g, 790, GY, 1.4, flip=True, look=(.8, 0), brow=3, mouth=(10, 9) if t > j else .5, hl=(-50, 150), hr=(50, 150)); bla(g, 450, 320, (t - j + .3) / .16)
    k = c01((t - J) / .16); k > 0 and (g.push(800, 265, 3, back(k)), g.box(0, 0, 260, 120, 12, 250, 0), g.fill([(-130, -22), (-130, -60), (130, -60), (130, -22)], 90), g.text("TUE", 0, 46, 66, 0), g.pop())
def four(g, t, d, w):                                      # Stoppuhr
    j = W_(w, 3, d, .4); k = ss(t / max(.3, j + .2)); ruhig(g, t, d, 60, .07); x, y, r = CX, 700, 270; g.box(x, y - r - 40, 70, 70, 10, 235, 0); g.circ(x, y, r, 0, 18); [g.line([(x + math.sin(i * math.pi / 6) * r * .82, y - math.cos(i * math.pi / 6) * r * .82), (x + math.sin(i * math.pi / 6) * r * .91, y - math.cos(i * math.pi / 6) * r * .91)], 8, 190) for i in range(12)]; q = k * 24 * math.pi / 180; g.fill([(x, y), (x, y - r * .78), (x + math.sin(q) * r * .78, y - math.cos(q) * r * .78)], 160); g.line([(x, y), (x + math.sin(q) * r * .78, y - math.cos(q) * r * .78)], 12); g.circ(x, y, 18, 255, 0); g.text(f"{int(round(4 * k))} sec", x, y + 140, 92)
def home(g, t, d, w):                                      # du traegst ihn huckepack heim (jetzt grau)
    x = lerp(300, 460, ss(t / d)); ruhig(g, t, d, 56); tuerr(g, 860, GY, 260, 640, .6); g.ground(); b = 5 * abs(math.sin(t * 6)); er(g, x - 95, 1.05, y=GY - 190 + b, look=(.7, 0), brow=1, mouth=1.9, sit=True, fl=(120, 60), fr=(140, 90), hl=(90, 10), hr=(110, 30), bl=-1, br=-1, lean=14, shadow=False); du(g, x, GY + 0, 1.35, walk=t * 2.2, look=(.8, .2), brow=3, mouth=-1.3, lean=18, hl=(-60, 90), hr=(-30, 110))
def car(g, t, d, w):                                       # Auto von der Seite, er auf dem Beifahrersitz
    ruhig(g, t, d, 54); b = 4 * math.sin(t * 8); g.ground(); [g.line([((x - t * 620) % 1400 - 160, GY + 26), ((x - t * 620) % 1400 - 50, GY + 26)], 8, 150) for x in range(0, 1400, 230)]
    g.push(0, b); g.fill([(170, 1090), (170, 900), (270, 870), (370, 560), (770, 560), (880, 870), (970, 910), (970, 1090)], 14, w=13, corner=30); g.fill([(330, 850), (406, 606), (560, 606), (560, 850)], 40, w=8, lv=200, corner=8); g.fill([(590, 850), (590, 606), (740, 606), (820, 850)], 40, w=8, lv=200, corner=8); g.line([(575, 870), (575, 1080)], 7, 150)
    for x, dich in ((475, 0), (680, 1)):
        g.circ(x, 730, 60, 0, 13, 255 if dich else 140)
        if dich: [g.line([(x + q * 13, 671), (x + q * 22, 640)], 9) for q in (-1, 0, 1)]
        else: g.fill([(x - 58, 716), (x - 54, 660, x, 662), (x + 54, 660, x + 58, 716)], 140)
        for q in (-1, 1): g.oval(x + (16 if not dich else 14) + q * 20, 728, 7, 11, 255 if dich else 140, 0); dich and g.line([(x + 14 + q * 32, 702), (x + 14 + q * 10, 692)], 6)
        g.line([(x, 762 - (0 if dich else 8)), (x + 14, 754 if dich else 772, x + 28, 762 - (0 if dich else 8))], 7, 255 if dich else 140)
    g.pop(); [(g.circ(x, 1096, 76, 0, 14), g.circ(x, 1096, 26, 200, 0)) for x in (330, 810)]
def dinner(g, t, d, w):                                    # er isst deine Pommes
    ruhig(g, t, d, 56); lampe(g, CX); g.ground(); k = .5 + .5 * math.sin(t * 5); du(g, 210, look=(.8, .1), brow=3, mouth=-1.3, hl=(40, 110), hr=(90, 90), br=-1, **sitz(g, 190, 1.3)); er(g, 870, look=(.7, 0), brow=1, mouth=(12, 5 + 6 * k), hl=(40, 110), hr=(lerp(120, 60, k), lerp(70, -50, k)), br=-1, **sitz(g, 890, 1.3, True)); table(g, CX, GY, 480, 300); plate(g, 500, GY - 326, 100, sy=.3); [g.line([(470 + i * 16, GY - 334), (460 + i * 20, GY - 390 - 10 * (i % 2))], 11, 240) for i in range(5)]
def bettbild(g, t, zieh, wach=1., mund=-1.2, **k):         # du und er im selben Bett
    fenster(g, 820, 400, 240, 260); mond(g, 860, 370, 34); g.ground(); kissen(g, 270, GY - 205, -8)
    f = imbett(g, 340, 1.15, look=(.6, .1), brow=3, mouth=mund, f=du, **k); h = imbett(g, 610, 1.15, f=lambda g, x, y, s, **q: er(g, x, s, y=y, **q), look=(-.1, 0), blink=.1, mouth=1.8, hl=(-40, 120), hr=(70, 90)); return f, h
def bed(g, t, d, w):                                       # er zieht die Decke zu sich
    j = W_(w, 5, d, .5); k = ss((t - j + .1) / .5); ruhig(g, t, d, 48); z = 3 * math.sin(t * 24) * (k < .1); g.push(CX, 0); bett(g, 0, 0, 1.25); g.pop(); bettbild(g, t, k, hl=(-50, 100), hr=(60, 110)); x0 = lerp(270, 520, k); g.fill([(x0, GY - 60), (x0 - 10, GY - 260, x0 + 90, GY - 290), (740, GY - 330, 900, GY - 290), (965, GY - 250, 955, GY - 60)], 62, w=10, corner=24); [g.line([(x0 + 70 + i * (900 - x0) / 5, GY - 268), (x0 + 80 + i * (900 - x0) / 5, GY - 80)], 5, 130) for i in range(4)]
def comeback(g, t, d, w):                                  # 2 Uhr, du sitzt senkrecht im Bett
    j = W_(w, 9, d, .7); k = c01((t - j) / .18); ruhig(g, t, d, 50); g.box(790, 400, 330, 150, 20, 0, 11); g.text("2:00", 790, 436, 106); g.ground(); bett(g, CX, 0, 1.25); f = imbett(g, 380, 1.4, f=du, look=(.3, -.2), brow=2, mouth=(17, 17) if k else -.4, hl=(-60, 110), hr=(70, -150) if k else (60, 110), br=1); g.fill([(330, GY - 60), (320, GY - 260, 420, GY - 270), (700, GY - 290, 900, GY - 250), (965, GY - 230, 955, GY - 60)], 62, w=10, corner=24); X, Y = f['hr']
    k and (g.line([(X, Y), (X, Y - 52)], 14), [g.line([(X + math.cos(q) * 44, Y - 60 + math.sin(q) * 44), (X + math.cos(q) * 76, Y - 60 + math.sin(q) * 76)], 8, 230) for q in [-math.pi + i * math.pi / 5 for i in range(6)]])
def win(g, t, d, w):                                       # Pokal vor leeren Stuehlen
    J = W_(w, 2, d, .5); ruhig(g, t, d, 50); g.beam(300, 0, 140, 300, GY, 520, .26); g.ground(); f = du(g, 300, GY, 1.28, look=(.6, 0) if t > J else (0, -.2), brow=1 if t < J else 3, mouth=2.2 if t < J else (12, 4), hl=(-40, -190), hr=(40, -190), bl=-1, br=1); x, y = 300, 384; g.fill([(x - 62, y - 90), (x + 62, y - 90), (x + 46, y - 10, x + 12, y), (x + 12, y + 26), (x + 44, y + 40), (x - 44, y + 40), (x - 12, y + 26), (x - 12, y), (x - 46, y - 10, x - 62, y - 90)], 250); [g.arc(x + q * 62, y - 58, 26, 0, 360, 9) for q in (-1, 1)]; [chair(g, X, GY, .85, True, 170) for X in (640, 800, 960)]
def asleep(g, t, d, w):                                    # der Echte (weiss) schlaeft selig
    ruhig(g, t, d, 50); fenster(g, 800, 400, 240, 260); mond(g, 840, 370, 34); g.ground(); bett(g, CX, 0, 1.25); kissen(g, 270, GY - 250, -6); b = 5 * math.sin(t * 2.4); x, y = 285, GY - 300; g.circ(x, y, 76, 0, 16); g.fill([(x - 72, y - 18), (x - 68, y - 92, x, y - 90), (x + 68, y - 92, x + 72, y - 18)], 255); [g.line([(x + q * 26 - 13, y + 8), (x + q * 26, y + 18, x + q * 26 + 13, y + 8)], 7) for q in (-1, 1)]; g.line([(x - 16, y + 38), (x, y + 54, x + 16, y + 38)], 7); g.fill([(360, GY - 60), (350, GY - 250, 440, GY - 280 - b), (640, GY - 330 - 2 * b, 900, GY - 250), (965, GY - 230, 955, GY - 60)], 62, w=10, corner=24)
    for i in range(3): k = (t * .45 + i / 3) % 1; g.text("z", 390 + 120 * k, 790 - 260 * k, 50 + 50 * k, 235, c01(4 * k) * c01(3 * (1 - k)))
def out(g, t, d, w):                                       # du zeigst zur Tuer, er bleibt sitzen
    J = W_(w, 7, d, .65); ruhig(g, t, d, 56); g.ground(); tuerr(g, 170, GY, 200, 620, .5); du(g, 460, GY, 1.4, look=(.8, 0) if t > J else (.6, 0), brow=3, mouth=(17, 13) if t < J else -1, hl=(-150, -10), hr=(50, 140), bl=1); er(g, 850, look=(.7, 0) if t < J else (.2, -.3), blink=1 if t < J else .1, brow=1, mouth=1.4, hl=(-40, 70), hr=(40, 66), bl=1, br=-1, **sitz(g, 870, 1.3, True)); t > J and (g.push(810, 420, 0, back(c01((t - J) / .16))), bubble(g, 0, 0, 200, 116, 1, tail=(30, 110)), g.text("nah.", 0, 20, 64, 180), g.pop())
def youout(g, t, d, w):
    x = lerp(640, 470, ss(t / d)); ruhig(g, t, d, 60, hx=300); tuerr(g, 210, GY, 250, 720, 1.); g.ground(); er(g, 880, look=(.7, 0), brow=3, mouth=(9, 8), hl=(-40, 70), hr=(40, 66), bl=1, br=-1, **sitz(g, 900, 1.2, True)); du(g, x, GY, 1.4, flip=True, walk=t * 2.4, look=(.8, 0), brow=1, mouth=1.2)
def himmel(g, t, m=1): m and mond(g, 830, 330, 60); [star(g, x, y, 11 + 4 * math.sin(t * 2 + x)) for x, y in ((180, 300), (380, 240), (610, 380), (960, 520), (120, 520))]
def walk(g, t, d, w): ruhig(g, t, d, 56); himmel(g, t); [g.box((x - t * 90) % 1500 - 200, GY - h / 2, 220, h, 6, 8, 7, 70) for x, h in ((100, 360), (420, 520), (760, 420), (1120, 560))]; g.ground(); du(g, 480, GY, 1.5, walk=t * 2.3, look=(.5, -.3), brow=1, mouth=1.3)
def call(g, t, d, w):                                      # du rufst sie, sie winkt und kommt
    ruhig(g, t, d, 56); himmel(g, t, 0); g.ground(); k = ss(t / d); du(g, 280, GY, 1.45, look=(.8, 0), brow=1, mouth=(15, 13), hl=(-60, 130), hr=(110, -110 + 18 * math.sin(t * 9)), br=1); fig(g, lerp(930, 790, k), GY, 1.4, True, hair='bun', walk=t * 2.2, look=(.7, 0), brow=1, mouth=2, hr=(100, -100 - 18 * math.sin(t * 9))); q = c01((t - .1) / .16); q > 0 and (g.push(450, 280, 0, back(q)), bubble(g, 0, 0, 210, 120, 1, tail=(-60, 115)), g.text("hey!", 0, 22, 70), g.pop())
def laugh(g, t, d, w): z = abs(math.sin(t * 8)); ruhig(g, t, d, 64); g.ground(); du(g, 330, GY, 1.45, look=(.4, -.3), blink=.1, brow=1, mouth=(20, 11 + 9 * z), hl=(-80, 100), hr=(50, 80), br=-1, lean=-7 * z); fig(g, 725, GY, 1.45, True, hair='bun', look=(.4, -.3), blink=.1, brow=1, mouth=(20, 11 + 9 * (1 - z)), hl=(-80, 100), hr=(50, 80), br=-1, lean=-7 * (1 - z)); [g.text("HA", x, y - 10 * math.sin(t * 6 + x), 76, 235) for x, y in ((540, 400), (130, 470), (975, 440))]
def chair_(g, t, d, w):                                    # der leere Stuhl
    k = ss(t / (d * .5)); ruhig(g, t, d, 56); lampe(g, 760); g.ground(); chair(g, 780, GY, 1.3, True); du(g, lerp(150, 330, k), GY, 1.45, look=(.9, .2), brow=1, mouth=lerp(0, 1.8, ss((t - d * .55) / .4)), **(dict(walk=t * 2.2) if k < 1 else dict(hl=(-52, 160), hr=(52, 160))))
def end(g, t, d, w):                                       # du nimmst Platz, Fuesse hoch
    J = W_(w, 7, d, .5); k = ss((t - J + .1) / .4); g.halo = (CX, 700, 860, 58 + 14 * k); g.cam(1 + .07 * ss(t / d), CX, CY + 10); lampe(g, CX); g.ground(); chair(g, 420, GY, 1.4); chair(g, 800, GY, 1.0, True); du(g, 440, y=GY - 224 + 222 * 1.5, s=1.5, sit=True, fl=(196, 30), fr=(210, 44), shadow=False, look=(.3, -.2), blink=lerp(1, .1, k), brow=1, mouth=lerp(1, 2.3, k), hl=(-60, -96) if k > .5 else (-50, 110), hr=(66, -96) if k > .5 else (60, 110), bl=1 if k <= .5 else -1, br=-1 if k <= .5 else 1, lean=-10 * k)

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {"said": .14, "home": .14, "bed": .14, "asleep": .14, "walk": .14, "chair_": .16, "end": .14}
WISCH = set()
RUHIG = set(SZENEN)
