"""me023 - Good Human (ruhig erzaehlt, PRODUKTIONSREGELN §00). Szenen: f(g, t, d, w) mit w(i) = Startzeit des i-ten Wortes ab Schnitt."""
import math, numpy as np
from leucht import *
from four_percent import funken, greif, herz
from shower_idea import W_
from payday_funeral import tuerr
from the_plant import du, schild

SKRIPT = [
 (1, "Your dog just | put *you* | on a *leash.*", [("leash", 0)]),
 (1, "He's seen | how you *live.*", [("live", 0)]),
 (1, "*He* gets fresh water | every day.", [("water", 0)]),
 (1, "*You* get your | *fifth* coffee.", [("coffee", 0)]),
 (1, "So he *takes* | the coffee, | and makes you | drink *water.*", [("takes", 0), ("drink", 5)]),
 (1, "Then he drags you | *outside.*", [("drags", 0)]),
 (1, "It's *raining.* | He doesn't care.", [("rain", 0)]),
 (1, "He says *hi* | to everyone.", [("hi", 0)]),
 (1, "So now | *you* have to.", [("youhi", 0)]),
 (1, "Turns out, | your neighbor | is called *Paul.*", [("paul", 0)]),
 (1, "Four years, | and you *never* asked.", []),
 (1, "Then your dog | finds a *stick.*", [("stick", 0)]),
 (1, "*Best* day | of his life.", []),
 (1, "So you *throw* it.", [("throw", 0)]),
 (1, "And you *run.*", [("run", 0)]),
 (1, "And you *laugh* | out loud, | like an *idiot.*", [("laugh", 0)]),
 (1, "Back *home,* | you look in | the *mirror* | and start with | the usual:", [("mirror", 0)]),
 (1, "Ugh, | look at *you.*", []),
 (1, "He *growls.*", [("growl", 0)]),
 (1, "Okay, okay. | Who's a good *human?*", [("good", 0)]),
]

def hund(g, x, y=GY, s=1.1, flip=False, maul=0, zunge=False, wed=0., boese=False, zu=False, kopf=0, **k):
    """dein Hund, aufrecht: weisser Kopf mit Schlappohren und Schnauze, Bauch, Schwanz. maul 0 zu/laechelt, 1 offen"""
    q = -1 if flip else 1; f = fig(g, x, y, s, flip, eyes=False, hair=None, **k); (sx, sy), (hx, hy) = f['sh'], f['hip']
    g.line([(hx - q * 14 * s, hy + 4), (hx - q * 90 * s, hy + 20 * s, hx - q * (110 + 26 * wed) * s, hy - (70 - 14 * abs(wed)) * s)], 20 * s, 250)
    g.line([(sx, sy + 8 * s), (hx, hy - 8 * s)], 74 * s, 250)
    for p in ('hl', 'hr'): X, Y = f[p]; g.circ(X, Y, 19 * s, 250, 0)
    # Arme ueber dem Bauch noch einmal sichtbar machen
    for p in ('hl', 'hr'): X, Y = f[p]; g.line([(sx, sy + 24 * s), ((sx + X) / 2, max(sy, Y) - 10 * s if Y > sy else (sy + Y) / 2 + 20 * s), (X, Y)], 21 * s, 250, corner=20)
    X, Y = f['head']; g.push(X, Y, q * kopf, q * s, s)
    g.oval(0, 0, 70, 62, 250, 0); g.fill([(-34, -52), (-104, -56, -98, 34), (-92, 66, -66, 34), (-52, 4, -26, -22)], 105, w=6, lv=250)
    g.oval(52, 20, 48, 33, 250, 6, 150); g.oval(88, 6, 15, 11, 0, 0)
    for ex in (2, 38):
        if zu: g.line([(ex - 9, -18), (ex, -26, ex + 9, -18)], 6, 0)
        else: g.oval(ex, -20, 7.5, 11, 0, 0); g.circ(ex + 3, -24, 2.6, 255, 0)
        if boese: g.line([(ex - 13, -44 if ex < 20 else -32), (ex + 13, -32 if ex < 20 else -44)], 8, 0)
    if boese: g.fill([(28, 34), (92, 26), (88, 52), (34, 56)], 0, corner=5); [g.fill([(36 + i * 14, 33), (48 + i * 14, 32), (42 + i * 14, 48)], 250) for i in range(4)]
    elif maul: g.fill([(30, 32), (60, 40, 88, 28), (78, 66, 54, 64), (36, 60, 30, 32)], 0); zunge and g.oval(60, 60, 12, 20, 150, 4, 0)
    else: g.line([(34, 32), (56, 48, 86, 30)], 6, 0); zunge and g.oval(62, 54, 11, 19, 150, 4, 0)
    g.pop(); return f
def leine(g, f, h, haengt=60):                                            # Halsband an dir + Leine zur Pfote
    (x, y) = f['sh']; y -= 22; g.line([(x - 26, y), (x + 26, y)], 17, 170); g.circ(x, y + 12, 8, 255, 0); X, Y = h['hr'] if isinstance(h, dict) else h; g.line([(x, y + 14), ((x + X) / 2, max(y, Y) + haengt, X, Y)], 9, 215)
def napf(g, x, y, s=1., voll=True):
    g.push(x, y, 0, s); voll and g.oval(0, -58, 92, 20, 150, 6, 255); g.fill([(-98, -58), (98, -58), (124, 0), (-124, 0)], 235, corner=8); g.text("DOG", 0, -14, 40, 0); g.pop()
def tasse(g, x, y, s=1., t=None, r=0):
    g.push(x, y, r, s); g.line([(36, -66), (72, -66, 70, -40), (68, -18, 34, -20)], 10); g.fill([(-40, -84), (40, -84), (34, 0), (-34, 0)], 250, corner=8); g.oval(0, -84, 40, 9, 60, 4, 250)
    if t is not None: [g.line([(-14 + i * 28, -108), (-26 + i * 28 + 8 * math.sin(t * 3 + i), -130, -14 + i * 28, -152)], 6, 150) for i in range(2)]
    g.pop()
def regen(g, t, n=46, a=.55):
    r = np.random.RandomState(4)
    for i in range(n): X, v, o = r.uniform(-40, 1120), r.uniform(900, 1300), r.uniform(0, 1300); Y = (o + t * v) % 1300 - 80; g.line([(X, Y), (X - 7, Y + 44)], 5, 190, a) if Y < GY - 30 else None
def stock(g, x, y, L=300, r=0): g.push(x, y, r); g.line([(-L / 2, 0), (0, -8), (L / 2, 4)], 20, 250); g.line([(L * .16, -4), (L * .26, -48)], 13, 250); g.line([(-L * .2, 0), (-L * .29, 38)], 13, 250); g.pop()
def sofa(g, x, s=1.): g.push(x, GY, 0, s); g.box(0, -190, 470, 210, 34, 30, 11); g.box(0, -80, 520, 110, 26, 40, 11); g.box(-250, -120, 74, 210, 28, 40, 11); g.box(250, -120, 74, 210, 28, 40, 11); g.pop()
def stadt(g, v=60):                                                       # ruhige Haeuser hinten
    for x, b, h in ((110, 230, 520), (370, 200, 400), (930, 260, 560)): g.box(x, GY - h / 2, b, h, 6, 8, 7, v); [g.box(x + q * b * .23, GY - h + 90 + i * 120, 44, 56, 4, None, 5, v) for q in (-1, 1) for i in range(int((h - 120) // 120))]
def ruhig(g, t, d, v=54, z=.05, x=CX, hx=CX): g.halo = (hx, 720, 820, v); g.cam(1 + z * ss(t / d), x, CY + 10)
def kater(g, x, s=1.35, **k): f = du(g, x, GY, s, **k); return f

# ---------- drinnen ----------
def leash(g, t, d, w):                                     # der Hund steht an der Tuer und haelt DICH an der Leine
    ruhig(g, t, d, 62); g.ground(); z = math.sin(t * 7); p = max(0, math.sin(t * 4.2))      # Hund zieht, du stolperst hinterher
    f = du(g, 300 + 10 * p, GY, 1.45, look=(.9, 0), brow=3, mouth=(13, 13), hl=(-120, -40 - 20 * p), hr=(20, 150), bl=1, br=-1, lean=13 + 4 * p, tilt=-6, fl=-90, fr=30)
    h = hund(g, 790 + 12 * p, GY, 1.3, wed=z, maul=1, hl=(-130, 40), hr=(60, 110), bl=1, br=-1, lean=8, kopf=-6 + 3 * z)
    (x, y), (X, Y) = f['sh'], h['hl']; g.line([(x + 14, y - 24), (X, Y)], 14, 235); g.line([(x - 32, y - 34), (x + 38, y - 18)], 30, 255); g.line([(x - 28, y - 33), (x + 34, y - 19)], 16, 110); g.circ(X + 4, Y + 34, 30, None, 12, 235); g.circ(X, Y, 27, 250, 0)
def live(g, t, d, w):                                      # er schaut sich dein Wohnzimmer an und schuettelt den Kopf
    ruhig(g, t, d, 52); g.ground(); sofa(g, 330, 1.05); du(g, 400, GY - 150 + 222 * 1.15, 1.15, sit=True, fl=(120, 20), fr=(150, 140), look=(.7, -.2), blink=.45, mouth=-.3, hl=(-50, 120), hr=(50, 110), lean=-14, shadow=False); [g.box(200 + 8 * (i % 2), GY - 170 - i * 34, 170, 30, 5, 235, 5, 60) for i in range(5)]
    for x, r in ((560, -20), (120, 12)): g.push(x, GY - 18, r); g.line([(-34, 0), (10, 0), (16, -40)], 24, 190, corner=8); g.pop()
    hund(g, 800, GY, 1.4, flip=True, boese=False, kopf=9 * math.sin(t * 5), hl=(-76, 66), hr=(76, 66), bl=-1, br=1, wed=0)
def water(g, t, d, w):                                     # frisches Wasser, Hund trinkt zufrieden
    ruhig(g, t, d, 62); g.ground(); hund(g, 330, GY, 1.4, zu=True, zunge=True, wed=math.sin(t * 9), lean=14, kopf=8, hl=(40, 130), hr=(110, 110), br=-1); napf(g, 740, GY, 1.75); [star(g, 740 + q * 150, 860 - 40 * q * q + 10 * math.sin(t * 4 + q), 22 + 8 * math.sin(t * 5 + q * 2)) for q in (-1, 0, 1)]
def coffee(g, t, d, w):                                    # fuenf Tassen vor dir
    ruhig(g, t, d, 50); g.ground(); z = 3 * math.sin(t * 38); f = du(g, 540 + z * .5, GY, 1.45, look=(0, .3), brow=3, mouth=(15, 5), hl=(-90, 90), hr=(60, 6), br=-1); table(g, 540, GY, 860, 250); n = 4
    for i in range(4): X = (180, 340, 690, 850)[i]; tasse(g, X, GY - 258, 1.0); g.text(str(i + 1), X, GY - 280, 44, 0)
    tasse(g, f['hr'][0] + 24, f['hr'][1] + 40, 1.15, t); g.text("5", f['hr'][0] + 24, f['hr'][1] + 14, 50, 0)
def takes(g, t, d, w):                                     # Hund nimmt dir die Tasse weg
    k = ss((t - d * .3) / (d * .45)); ruhig(g, t, d, 56); g.ground(); X, Y = lerp(430, 610, k), lerp(760, 640, k)
    f = du(g, 250, GY, 1.4, look=(.8, 0), brow=3, mouth=(11, 9) if k > .3 else .6, hl=(-60, 130), hr=(125, 105) if k < .1 else (130, 60), br=-1); hund(g, 760, GY, 1.35, flip=True, hl=(-60, 110), hr=((760 - X - 62) / 1.35, (Y - (GY - 1.35 * 400)) / 1.35), br=1, wed=.4 * math.sin(t * 6)); tasse(g, X, Y + 40, 1.2, t); g.text("5", X, Y + 12, 52, 0)
def drink(g, t, d, w):                                     # du trinkst aus dem Hundenapf, er klopft dir auf den Ruecken
    ruhig(g, t, d, 60); g.ground(); z = math.sin(t * 8); x, y = 560, GY - 238 + 5 * z; g.line([(140, GY - 8), (250, GY - 8), (262, GY - 200), (430, GY - 205)], 21, corner=22); g.line([(400, GY - 200), (418, GY - 10)], 21); g.line([(430, GY - 205), (x - 60, y + 6)], 21)
    g.circ(x, y, 80, 0, 17); [g.line([(x - 20 + q * 17, y - 78), (x - 28 + q * 28, y - 112)], 11) for q in (-1, 0, 1)]; [g.oval(x + 26 + q * 26, y + 4, 9, 15, 255, 0) for q in (-1, 1)]; [g.line([(x + 26 + q * 40, y - 28), (x + 26 + q * 14, y - 38)], 8) for q in (-1, 1)]; g.oval(x + 34, y + 50, 14, 14, 255, 0); napf(g, 650, GY, 1.25)
    hund(g, 915, GY, 1.3, flip=True, zu=True, wed=z, hl=(-50, 110), hr=(60, 100), br=1) ; [g.circ(x + 40 + i * 26, y + 90 - 34 * abs(math.sin(t * 6 + i)), 8, 230, 0) for i in range(3)]
def drags(g, t, d, w):                                     # raus zur Tuer, du stemmst dich dagegen
    k = ss(t / d); ruhig(g, t, d, 60, hx=800); g.ground(); tuerr(g, 850, GY, 330, 800, 1.); h = hund(g, lerp(560, 690, k), GY, 1.2, walk=t * 2, hr=(-120, 40), br=1, wed=math.sin(t * 9), maul=1); f = du(g, lerp(235, 320, k), GY, 1.4, look=(.8, 0), brow=3, mouth=(14, 12), lean=-20, fl=30, fr=96, hl=(-110, -10), hr=(-60, 70), bl=-1); x, y = f['sh']; g.line([(x - 26, y - 22), (x + 28, y - 22)], 19, 170); g.line([(x + 26, y - 16), h['hr']], 11, 235); g.circ(*h['hr'], 22, 250, 0)
# ---------- draussen ----------
def rain(g, t, d, w):
    ruhig(g, t, d, 48); stadt(g); g.ground(); regen(g, t); f = du(g, 310, GY, 1.4, look=(.4, .3), brow=2, mouth=-1.3, hl=(-46, 160), hr=(46, 160)); h = hund(g, 730, GY, 1.35, zu=True, zunge=True, maul=1, wed=math.sin(t * 10), hl=(-130, -60), hr=(130, -60), bl=-1, br=1, kopf=-10); x, y = f['sh']; g.line([(x - 26, y - 22), (x + 28, y - 22)], 19, 170)
    [g.line([(X, f['head'][1] + 80 + (t * 200 + i * 40) % 90), (X, f['head'][1] + 96 + (t * 200 + i * 40) % 90)], 7, 220) for i, X in enumerate((262, 360))]
def hi(g, t, d, w):                                        # Hund begruesst Leute
    ruhig(g, t, d, 54); stadt(g); g.ground(); regen(g, t, 22, .35); z = 26 * math.sin(t * 9); hund(g, 270, GY, 1.35, zunge=True, maul=1, wed=math.sin(t * 10), hl=(-60, 110), hr=(110, -110 + z), br=1); fig(g, 640, GY, 1.3, True, hair='bun', look=(.7, 0), brow=1, mouth=2, hl=(-60, 120), hr=(100, -100 - z), br=1); fig(g, 880, GY, 1.3, True, hair='pony', look=(.7, 0), brow=1, mouth=2, hl=(-60, 120), hr=(90, -100 + z), br=1)
    k = c01((t - W_(w, 2, d, .5)) / .16); k > 0 and (g.push(330, 330, 0, back(k)), bubble(g, 0, 0, 220, 130, 1, tail=(-10, 120)), g.text("HI!", 0, 26, 78), g.pop())
def youhi(g, t, d, w):                                     # jetzt du, sehr unbeholfen; Hund schiebt dich
    z = math.sin(t * 7); ruhig(g, t, d, 54); stadt(g); g.ground(); regen(g, t, 22, .35); hund(g, 190, GY, 1.2, wed=math.sin(t * 10), hl=(80, 40), hr=(120, 30), bl=-1, br=-1, lean=8); f = du(g, 470, GY, 1.4, look=(.8, 0), brow=3, mouth=(20, 6), hl=(-46, 150), hr=(80, -70 + 6 * z), br=1, lean=4); fig(g, 830, GY, 1.4, True, hair='cap', look=(.7, 0), brow=1, mouth=1.2, hl=(-50, 150), hr=(50, 150)); g.push(520, 285, 0, back(c01((t - .2) / .2)) + .001); bubble(g, 0, 0, 200, 120, 1, tail=(-10, 120)); g.text("hi?", 0, 24, 70); g.pop()
def paul(g, t, d, w):                                      # Handschlag, Schild PAUL, dann 4 Jahre Tuer an Tuer
    j = W_(w, 6, d, .4); T = t - j; J = W_(w, 7, d, .55)
    z = 14 * math.sin(t * 9); ruhig(g, t, d, 58); stadt(g); g.ground(); regen(g, t, 22, .35); f = du(g, 330, GY, 1.4, look=(.8, 0), brow=2 if t > J else 1, mouth=(11, 7) if t > J else 1.6, hl=(-50, 150), hr=(148, 40 + z), br=-1); fig(g, 750, GY, 1.4, True, hair='cap', look=(.7, 0), brow=1, mouth=2.2, hl=(-50, 150), hr=(152, 40 + z), br=-1); g.circ(540, 700 + z * 1.4, 24, 255, 0)
    schild(g, 760, 290, "PAUL", 84, -3, back(c01(T / .16))); t > J and schild(g, 320, 290, "4 YEARS", 56, 3, back(c01((t - J) / .16)))
def stick(g, t, d, w):                                     # der Stock als Pokal
    j = W_(w, 4, d, .35); T = t - j; k = ss((T + .2) / .35); ruhig(g, t, d, 60); g.beam(CX, 0, 160, CX, GY, 700, .34 * k); g.ground(); hund(g, CX - 20, GY, 1.4, zu=k > .5, maul=1, wed=math.sin(t * 11), hl=(lerp(-60, -84, k), lerp(150, -178, k)), hr=(lerp(60, 84, k), lerp(150, -178, k)), bl=-1, br=1, kopf=-8 * k); stock(g, CX - 10, lerp(GY - 20, 352, k), 460, 4 * math.sin(t * 5) * k)
    k > .9 and [star(g, CX + q * 330, 420 + 160 * (abs(q) < 1) + 12 * math.sin(t * 4 + q), 26 + 8 * math.sin(t * 6 + q * 2)) for q in (-1, 1)]
def throw(g, t, d, w):
    j = W_(w, 2, d, .4); T = t - j; k = c01(T / max(.3, d - j)); ruhig(g, t, d, 56); g.ground(); du(g, 300, GY, 1.4, look=(.8, -.3), brow=1, mouth=1.9, hl=(-100, 60), hr=(-110, -130) if T < 0 else (150, -70), br=-1 if T < 0 else 1, lean=-10 if T < 0 else 12); hund(g, 720, GY, 1.2, wed=math.sin(t * 11), maul=1, zunge=True, look=(0, 0), hl=(-60, 100), hr=(60, 100), kopf=-14)
    X, Y = (125, 440) if T < 0 else (lerp(480, 960, k), 440 - 330 * k * (1 - k) * 1.6); stock(g, X, Y, 210, -20 if T < 0 else 500 * k)
def run(g, t, d, w):                                       # ihr rennt nebeneinander
    ruhig(g, t, d, 58); g.ground(); hund(g, 700, GY, 1.3, walk=t * 4.2, zunge=True, maul=1, wed=math.sin(t * 12), lean=12); du(g, 330, GY, 1.45, walk=t * 4.2 + .5, look=(.8, 0), brow=1, mouth=2.4, lean=12); [g.line([((x - t * 780) % 1400 - 160, GY + 32), ((x - t * 780) % 1400 - 40, GY + 32)], 8, 150) for x in range(0, 1400, 230)]; [g.circ((x - t * 780) % 1400 - 100, 330 + 60 * (i % 2), 5, 120, 0) for i, x in enumerate(range(0, 1400, 280))]
def laugh(g, t, d, w):                                     # beide sitzen in der Pfuetze und lachen
    z = abs(math.sin(t * 9)); ruhig(g, t, d, 64); g.oval(CX, GY + 4, 440, 34, 60, 7, 200); f = du(g, 340, GY - 40 + 222 * 1.4 - 8 * z, 1.4, sit=True, fl=(-70, 20), fr=(110, 24), look=(.2, -.4), blink=.1, brow=1, mouth=(20, 12 + 9 * z), hl=(-90, 120), hr=(44, 60), br=-1, lean=-9 - 3 * z, shadow=False); h = hund(g, 750, GY - 40 + 222 * 1.3 - 8 * (1 - z), 1.3, flip=True, sit=True, fl=(-60, 20), fr=(100, 24), zu=True, maul=1, zunge=True, wed=math.sin(t * 11), hl=(-80, 120), hr=(60, 60), kopf=-12 - 4 * z, shadow=False)
    [g.text("HA", x, y - 16 * math.sin(t * 5 + x), s, 230) for x, y, s in ((180, 440, 74), (540, 340, 92), (900, 430, 74))]
# ---------- wieder daheim ----------
def spiegel(g, x, mund, brow, look=(-.6, 0), v=190): g.box(x, GY - 400, 370, 760, 26, 22, 14); f = du(g, x + 10, GY - 40, 1.25, flip=True, look=(.6, look[1]), brow=brow, mouth=mund, hl=(-50, 150), hr=(50, 150), shadow=False, v=v); return f
def mirror(g, t, d, w):
    J = W_(w, 12, d, .68)
    ruhig(g, t, d, 52); g.ground(); u = t > J; f = du(g, 330, GY, 1.4, look=(.8, 0), brow=2, mouth=-1.3 if u else -.4, hl=(-50, 150), hr=(130, 20) if u else (50, 150), br=1); r = spiegel(g, 800, -1.3 if u else -.4, 2)
    for F, q in ((f, 1), (r, -1)): [g.circ(F['hip'][0] + q * a, F['hip'][1] + b, c, 130, 0) for a, b, c in ((4, -60, 15), (-6, -20, 11), (6, -110, 10))]
    k = c01((t - J) / .16); k > 0 and (g.push(455, 290, 0, back(k)), bubble(g, 0, 0, 230, 130, 1, tail=(-50, 110)), g.text("ugh.", 0, 24, 74), g.pop())
def growl(g, t, d, w):                                     # er knurrt dich an
    z = 2.5 * math.sin(t * 46); g.halo = (CX, 700, 800, 50); g.cam(1.0 + .06 * ss(t / d), CX, CY + 10); g.push(460 + z, 700, 0, 3.0); f = None
    g.line([(-10, 60), (-20, 200)], 100, 250); g.oval(0, 0, 70, 62, 250, 0); g.fill([(-34, -52), (-104, -56, -98, 34), (-92, 66, -66, 34), (-52, 4, -26, -22)], 105, w=5, lv=250); g.oval(52, 20, 48, 33, 250, 4, 150); g.oval(88, 6, 15, 11, 0, 0)
    for ex in (2, 38): g.oval(ex, -18, 7.5, 9, 0, 0); g.circ(ex + 3, -21, 2.4, 255, 0); g.line([(ex - 14, -42 if ex < 20 else -30), (ex + 14, -30 if ex < 20 else -42)], 8, 0)
    g.fill([(26, 34), (92, 26), (88, 54), (32, 58)], 0, corner=5); [g.fill([(34 + i * 14, 33), (46 + i * 14, 32), (40 + i * 14, 48)], 250) for i in range(4)]; g.pop(); g.text("grrr", 850, 480 + 6 * math.sin(t * 7), 92, 230)
def good(g, t, d, w):                                      # du laechelst dich an, er wedelt
    J = W_(w, 2, d, .4); k = ss((t - J + .1) / .4); g.halo = (560, 700, 840, 56 + 14 * k); g.cam(1 + .07 * ss(t / d), CX, CY + 10); g.ground(); f = du(g, 400, GY, 1.4, look=(.8, 0), brow=1, mouth=lerp(0, 2.1, k), hl=(-60, 150), hr=(lerp(50, 60, k), lerp(150, 60, k)), br=-1); r = spiegel(g, 830, lerp(0, 2.1, k), 1, v=225); hund(g, 170, GY, 1.05, zu=k > .5, zunge=k > .5, maul=1 if k > .5 else 0, wed=math.sin(t * 12) * k, hl=(-50, 110), hr=(130, -20), br=1); [g.circ(F['hip'][0] + q * a, F['hip'][1] + b, c, 130, 0) for F, q in ((f, 1), (r, -1)) for a, b, c in ((4, -60, 15), (-6, -20, 11), (6, -110, 10))]; herz(g, 580, 440 - 20 * k, 44 * back(c01((t - J - .3) / .25))) if t > J + .3 else None

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {"live": .14, "drags": .12, "stick": .14, "mirror": .16, "good": .12}
WISCH = set()
RUHIG = set(SZENEN)
