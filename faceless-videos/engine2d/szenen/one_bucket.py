"""me017 - One Bucket Apart (lange Fassung, > 2 min). Szenen: f(g, t, d, w), w(i) = Start des i-ten Wortes ab Schnitt.
Leitbild: Eimer-Du traegt immer Kappe, Sofa-Du nie."""
import math, numpy as np, skia
from leucht import *
from four_percent import handy, funken, greif, herz
from second_job import muenze, laptop, schein, sofa, liegt
from shower_idea import W_

SKRIPT = [
 (1, "At *six* PM tonight, | you *split* | in *two.*", [("split", 0)]),
 (1, "Same *face.* | Same *rent.* | Same *forty-one* bucks | in the bank.", [("face", 0), ("rent", 2), ("fortyone", 4)]),
 (1, "*One* of you | hits the *couch.* | The *other* one | buys a *bucket.*", [("couch", 0), ("bucket", 7)]),
 (1, "A *bucket?* | Yeah. | And a *squeegee.* | *Nineteen* bucks.", [("squeegee", 0)]),
 (1, "Not a *course.* | Not a *logo.* | A *bucket.*", [("course", 0)]),
 (1, "*Day* one. | Bucket you | knocks on | *twenty* doors.", [("doors", 0)]),
 (1, "*Nineteen* | say *no.* | One of them | has a *dog.*", [("nos", 0), ("dog", 3)]),
 (1, "Couch you | is on *season* two.", [("season", 0)]),
 (1, "And *honestly?* | Couch you | is having | a *better* day.", [("better", 0)]),
 (1, "Nobody tells you | *that* part. | At first, | the *lazy* one *wins.*", [("part", 0), ("wins", 5)]),
 (1, "But door *twenty* | is a *grandma.* | *Forty* bucks. | And a *cookie.*", [("grandma", 0), ("cookie", 6)]),
 (1, "That's *more* | than an hour | at your *real* job. | It took you | *thirty* minutes.", [("halfhour", 0)]),
 (1, "Day *seven.* | Your arms *hurt.* | You smell | like *soap.* | You fell | in a *bush.*", [("arms", 0), ("soap", 5), ("bush", 9)]),
 (1, "And your friends | think it's | *hilarious.*", [("friends", 0)]),
 (1, "Couch you sends | a *laughing* emoji, | too.", [("emoji", 0)]),
 (1, "Day *fourteen.* | You *mess* up | a window. | You do it *again.* | For *free.*", [("smudge", 0), ("again", 6)]),
 (1, "That customer | calls you *back.* | You do a | *happy* dance | in her *driveway.*", [("dance", 0)]),
 (1, "Day *thirty.* | Couch you saved | exactly *zero.* | Bucket you made | *six* hundred bucks.", [("zero", 0), ("sixhundred", 7)]),
 (1, "Not *rich.* | But now you know | something *dangerous.*", [("notrich", 0), ("dangerous", 2)]),
 (1, "You can *make* money. | Without *asking* | anybody.", [("make", 0)]),
 (1, "Day *ninety.* | It's *raining.* | You want to *quit.* | *Bad.*", [("rain", 0), ("quit", 4)]),
 (1, "And the *couch* | is right *there.* | It's so | damn *warm.*", [("there", 0), ("warm", 6)]),
 (1, "Nobody's *watching.* | Nobody would *know.*", [("nobody", 0)]),
 (1, "*This* is it. | This is where | the two of you | *really* split.", [("fork", 0)]),
 (1, "Not at six PM. | *Here.* | On the day | it *sucks.*", [("here", 0)]),
 (1, "You pick up | the *bucket.*", [("pickup", 0)]),
 (1, "One more *house.* | Then one | more *street.*", [("street", 0)]),
 (1, "Day *two* hundred. | You've got | *thirty* regulars. | They call *you* now.", [("regulars", 0), ("call", 7)]),
 (1, "You *hire* | your first guy. | It's the *friend* | who *laughed.*", [("hire", 0), ("laughed", 5)]),
 (1, "Day *three* hundred | and *sixty-five.*", [("year", 0)]),
 (1, "Couch you | finally opens | the *curtains.*", [("curtains", 0)]),
 (1, "There's a *van* | outside. | With your *name* | on it.", [("van", 0), ("name", 4)]),
 (1, "Couch you | looks at you | and says: | \"Must be *nice.* | You got so *lucky.\"*", [("looks", 0), ("lucky", 7)]),
 (1, "*Lucky.*", [("lucky2", 0)]),
 (1, "*Twenty* doors. | A *bush.* | And a *dog.*", [("recap", 0)]),
 (1, "Same *face.* | Same *rent.* | *One* bucket | *apart.*", [("same2", 0), ("apart", 4)]),
 (1, "It doesn't | have to be | *windows.* | Cut *hair.* | Fix *phones.* | Walk the | damn *dog.*", [("windows", 0), ("hair", 6), ("phones", 8), ("walkdog", 10)]),
 (1, "Somebody out there | is *tired* | of doing it.", [("tired", 0)]),
 (1, "Could it *flop?* | Sure. | The bucket was | *nineteen* bucks.", [("flop", 0)]),
 (1, "The *couch* | costs you | the *whole* year.", [("costs", 0)]),
 (1, "So. | It's *almost* six.", [("almost", 0)]),
 (1, "Which *one* | of you | is getting *up?*", [("up", 0)]),
]

# ---------- Bausteine ----------
def eimer(g, x, y, s=1., r=0, griff=1., schaum=True, tag=None):
    """Eimer, (x, y) = Boden Mitte; Griff oben bei y - 250 s"""
    g.push(x, y, r, s)
    if griff > 0: g.line([(-88, -150), (-84, -150 - 134 * griff, 84, -150 - 134 * griff, 88, -150)], 9)
    g.fill([(-92, -150), (92, -150), (66, 0), (-66, 0)], 14, w=12, corner=8); g.line([(-84, -106), (84, -106)], 6, 170)
    if schaum:
        for i, (a, b, c) in enumerate(((-58, -158, 26), (-16, -170, 34), (32, -160, 30), (68, -154, 18))): g.circ(a, b + 3 * math.sin(g.T * 3 + i), c, 245, 0)
    if tag: g.text(tag, 0, -36, 50)
    g.pop()
def abzieher(g, x, y, s=1., r=0): g.push(x, y, r, s); g.line([(0, 0), (0, 150)], 15); g.line([(-84, 0), (84, 0)], 24); g.line([(-84, -16), (84, -16)], 8, 150); g.pop()
def tuer(g, x, y, s=1., nein=0., offen=0.):
    """(x, y) = Boden Mitte, 220 x 460"""
    g.push(x, y, 0, s); g.box(0, -230, 220, 460, 6, 250 * offen if offen else 6, 12)
    if not offen: g.box(0, -330, 130, 140, 6, None, 6, 140); g.box(0, -130, 130, 150, 6, None, 6, 140); g.circ(80, -220, 11, 255, 0)
    if nein > 0: g.push(0, -250, -8, back(nein)); g.box(0, 0, 210, 120, 14, 250, 0); g.text("NO", 0, 38, 108, 0); g.pop()
    g.pop()
def kal(g, x, y, tag, s=1., r=0, k=1.):
    """Kalenderblatt DAY n"""
    if k <= .02: return
    g.push(x, y, r, s * back(c01(k))); g.box(0, 0, 250, 240, 18, 250, 0); g.box(0, -88, 250, 64, 14, 20, 9); g.text("DAY", 0, -70, 50); n = str(tag); g.text(n, 0, 76, 136 if len(n) < 3 else 112, 0); [g.line([(q * 96, -140), (q * 96, -104)], 12) for q in (-1, 1)]; g.pop()
def faul(g, x, y, s, t, decke=False, **k):
    """Sofa-Du: Sofa + liegende Figur, (x, y) = Boden Mitte"""
    g.push(x, y, 0, s); sofa(g, 0, 0, 1.15); liegt(g, -70, 150, t, **k); g.pop()
def du(g, x, y=GY, s=1.2, **k): return fig(g, x, y, s, hair='cap', **k)
def traegt(g, x, y, s, **k):
    f = du(g, x, y, s, **k); q = f['hr']; eimer(g, q[0], q[1] + 236 * .62 * s, .62 * s, 4 * math.sin(g.T * 5)); return f
def hund(g, x, y, s=1., ph=0., flip=False, maul=.5):
    """Hund, (x, y) = Boden unter dem Bauch, schaut nach rechts"""
    g.push(x, y, 0, -s if flip else s, s); a = 34 * math.sin(ph)
    for q, z in ((-74, a), (-50, -a), (52, a), (76, -a)): g.line([(q, -90), (q + z, -6)], 13)
    g.line([(-78, -104), (78, -104)], 42, corner=10); g.line([(-92, -110), (-128, -150 + 16 * math.sin(g.T * 16)), (-134, -178 + 24 * math.sin(g.T * 16))], 13, corner=16); g.line([(76, -110), (112, -166)], 26)
    g.fill([(84, -216), (146, -216), (206, -186), (200, -166), (140, -166), (92, -160)], 255, corner=10); g.fill([(136, -158), (196, -150 + 26 * maul), (186, -136 + 26 * maul), (120, -146)], 255, corner=6); g.fill([(90, -206), (70, -150), (104, -168)], 60, w=6); g.circ(144, -194, 7, 0, 0); g.circ(203, -184, 9, 0, 5); g.pop()
def busch(g, x, y, s=1.):
    g.push(x, y - 24 * s, 0, s); [g.circ(a, b, r, 20, 11) for a, b, r in ((-150, -60, 80), (150, -60, 80), (-80, -130, 90), (80, -130, 90), (0, -170, 90))]; g.box(0, -60, 380, 116, 40, 20, 0); [g.line([(a, b), (a + 14, b - 22)], 7, 170) for a, b in ((-120, -70), (-50, -120), (40, -150), (110, -90), (0, -50), (70, -50), (-70, -40))]; g.pop()
def haus(g, x, y, s=1., an=0.):
    g.push(x, y, 0, s); g.box(0, -90, 190, 180, 4, 10, 10); g.fill([(-122, -176), (0, -276), (122, -176)], 10, w=11, corner=6); g.box(-44, -110, 56, 56, 4, 250 * an, 7); g.box(44, -110, 56, 56, 4, 250 * an, 7); g.box(0, -34, 44, 68, 4, 0, 7); 
    if an > .5: g.glow(0, -110, 130, 255, .4)
    g.pop()
def fenster(g, x, y, b, h, v=12): g.box(x, y, b, h, 8, v, 14)
def regen(g, t, n=46, a=.6):
    r = np.random.RandomState(9)
    for i in range(n): X, ph, v = r.uniform(-60, 1200), r.uniform(0, 1), r.uniform(1.5, 2.2); q = (ph + t * v) % 1; Y = 120 + 1080 * q; g.line([(X - 40 * q, Y), (X - 44 * q - 4, Y + 46)], 5, 210, a)
def seife(g, x, y, t, n=9, b=200, h=420):
    for i in range(n): q = (t * .55 + i * .381) % 1; g.circ(x + b * math.sin(i * 2.4) + 16 * math.sin(t * 3 + i), y - h * q, 10 + 5 * (i % 4), None, 5, 235, 1 - q)
def paar(g, t, **k):
    """zweimal dasselbe Gesicht"""
    fig(g, 300, GY, 1.35, look=(.5, 0), **k); du(g, 780, GY, 1.35, flip=True, look=(.5, 0), **k)
def uhr(g, x, y, r, m): clock(g, x, y, r, m)
def teiler(g, a=.8): g.line([(CX, 250), (CX, GY + 10)], 8, 200, a, dash=(26, 22))
def kreuz(g, x, y, r, k): g.line([(x - r, y - r), (x + r, y + r)], 26, 255, k=c01(k * 2)); g.line([(x + r, y - r), (x - r, y + r)], 26, 255, k=c01(k * 2 - 1))

# ---------- 1: du teilst dich ----------
def split(g, t, d, w):
    j = W_(w, 4, d, .6); T = t - j; k = seg(t, j - .05, j + .3, out3); b = math.exp(-6 * T) if T > 0 else 0; z = (1 - k) * math.sin(t * 34); g.halo = (CX, 660, 780, 56 + 60 * b); g.cam(lerp(1.06, 1.14, t / d) + .06 * b, CX, CY + 20, 2 * b * math.sin(t * 50)); g.ground()
    uhr(g, CX, 330, 104, 6); st = lerp(20, 27, c01(t / j)); X = 235 * k
    fig(g, CX - X, GY, 1.3, lean=-lerp(st, 0, k) + z, look=(.7 - 1.0 * k, .1), brow=2, mouth=(13, 11), hl=(-110, -40 + 10 * math.sin(t * 17)) if k < .6 else (-60, 160), hr=(20, 150) if k < .6 else (60, 160), bl=-1)
    du(g, CX + X, GY, 1.3, lean=lerp(st, 0, k) + z, look=(-.7 + 1.0 * k, .1), brow=2, mouth=(13, 11), hr=(110, -40 + 10 * math.sin(t * 15)) if k < .6 else (60, 160), hl=(-20, 150) if k < .6 else (-60, 160), br=1)
    if k < 1: g.line([(CX + (14 if i % 2 else -14) * (1 + .5 * math.sin(t * 40 + i)), 470 + i * 52) for i in range(9)], 9, 255, 1 - k)
    if T > 0: g.line([(CX + (20 if i % 2 else -20), 470 + i * 90) for i in range(9)], 12, 255, c01(1.2 - T)); funken(g, CX, 800, T, 420, 20)
def face(g, t, d, w):
    g.halo = (CX, 700, 760, 50); g.cam(lerp(1.0, 1.08, t / d), CX, 720)
    for q in (-1, 1):
        x = CX + q * 250; g.line([(x, 880), (x, 1240)], 30); g.circ(x, 700, 190, 0, 26); hut = q > 0; e = -q * 26; b = 1 if (t * .8) % 1 > .12 else .1
        if hut: g.fill([(x - 186, 660), (x - 170, 460, x, 470), (x + 170, 460, x + 186, 660)], 255)
        for z in (-1, 1): g.oval(x + e + z * 58, 716 - (16 if not hut else 0), 19, 32 * b, 255, 0)
        g.line([(x + e - 46, 790), (x + e, 822, x + e + 46, 790)], 15)
    k = seg(t, .15, .35, back); g.push(CX, 700, 0, max(.01, k)); g.box(0, 0, 96, 100, 20, 0, 0); g.line([(-32, -18), (32, -18)], 18); g.line([(-32, 22), (32, 22)], 18); g.pop()
def rent(g, t, d, w):
    g.halo = (CX, 700, 760, 44); g.cam(lerp(1.0, 1.07, t / d), CX, CY + 30); g.ground()
    for q, F in ((-1, fig), (1, du)):
        x = CX + q * 250; F(g, x, GY, 1.3, look=(0, .8), brow=2, mouth=-.8, hl=(-58, 70), hr=(58, 70), bl=1, br=-1); k = seg(t, .02, .22, back); g.push(x, 800, 3 * q + 2 * wob(t, 1.2), max(.01, k)); g.box(0, 0, 200, 230, 8, 250, 0); g.text("RENT", 0, -44, 62, 0); g.text("DUE", 0, 24, 62, 0); g.line([(-66, 70), (66, 70)], 9, 90); g.pop()
def fortyone(g, t, d, w):
    j = W_(w, 1, d, .35); T = t - j; g.halo = (CX, 520, 760, 50); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 10); g.ground(); g.box(CX, 520, 620, 400, 30, 8, 16); g.text("YOUR BALANCE", CX, 420, 54, 190, f="xb"); k = seg(t, .05, j + .05, out3); g.text(f"${lerp(900, 41, k):.2f}" if k < 1 else "$41.00", CX, 590, 150)
    for q, F in ((-1, fig), (1, du)): F(g, CX + q * 330, GY, 1.0, flip=q > 0, look=(.5, -.6), brow=2, mouth=(10, 9) if T > 0 else 0, hl=(-50, 160), hr=(50, 160))
    if T > .15: q = (T - .15) * 1.2; mx, my = CX + 180 * math.sin(q * 4), 330 - 90 * q; z = 24 * abs(math.sin(t * 24)) + 6; g.oval(mx - z * .7, my, z, 18, 220, 0); g.oval(mx + z * .7, my, z, 18, 220, 0)
def couch(g, t, d, w):
    j = W_(w, 5, d, .7); k = seg(t, j - .3, j, in2); T = t - j; b = 24 * swing(T, 1, 3, 5) if T > 0 else 0; g.halo = (CX, 760, 760, 42); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 40); g.ground()
    if k < 1: sofa(g, 640, GY, 1.0); q = c01(t / max(.1, j - .3)); fig(g, lerp(120, 330, q) + 220 * k, GY - 330 * math.sin(math.pi * k * .6), 1.15, lean=-60 * k, walk=t * 3.4 if k == 0 else None, look=(.6, .2), mouth=1.5, shadow=k == 0)
    else: g.push(0, b); faul(g, 560, GY, 1.0, t, mouth=1.2, blink=.4); g.pop(); funken(g, 540, 900, T, 340, 14); [g.fill([(380 + i * 70 + 90 * T, 700 - 260 * T + 420 * T * T), (400 + i * 70 + 90 * T, 720 - 260 * T + 420 * T * T), (384 + i * 70 + 90 * T, 736 - 260 * T + 420 * T * T)], 230, 1 - c01(T)) for i in range(5)]
def bucket(g, t, d, w):                                    # Eimer wie ein heiliges Schwert
    j = W_(w, 5, d, .6); k = seg(t, .1, j, out3); g.halo = (CX, 520, 760, 50 + 30 * k); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 20); g.ground(); g.beam(CX, 60, 180, CX, GY, 760, .45 * k); f = du(g, CX, GY, 1.3, look=(0, -.8), brow=2, mouth=1.6, hl=(-60, lerp(80, -168, k)), hr=(60, lerp(80, -168, k)), bl=-1, br=1); y = (f['hl'][1] + f['hr'][1]) / 2; eimer(g, CX, y + 20, 1.05, 3 * wob(t)); 
    for i in range(8): a = i * .785 + t * .7; star(g, CX + 330 * math.cos(a), y - 70 + 230 * math.sin(a), 34 * max(0, math.sin(t * 6 + i * 2)))
def squeegee(g, t, d, w):
    a, b, c = 0, W_(w, 5, d, .5), W_(w, 6, d, .72); g.halo = (CX, 700, 760, 46); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); k = seg(t, 0, .22, back); eimer(g, 310, GY - 10, 1.7 * max(.01, k), 3 * wob(t)); q = seg(t, b - .06, b + .16, back); 
    if q > 0: abzieher(g, 770, 740, 2.0 * max(.01, q), 14 + 6 * wob(t, .8))
    T = t - c
    if T > 0: g.push(CX, 440, -5, back(c01(T / .2))); g.box(0, 0, 420, 200, 22, 250, 0); g.text("$19", 0, 62, 176, 0); g.pop(); funken(g, CX, 440, T, 330, 16)
def course(g, t, d, w):
    a, b, c = W_(w, 2, d, .22), W_(w, 5, d, .55), W_(w, 7, d, .82); g.halo = (CX, 700, 760, 44); g.cam(lerp(1.0, 1.06, t / d), CX, CY + 20); g.ground()
    if t < c - .1:
        g.push(290, 700); g.box(0, 0, 370, 300, 20, 10, 13); g.text("COURSE", 0, -40, 74); g.text("$1,999", 0, 60, 80); g.pop(); kreuz(g, 290, 700, 150, c01((t - a) / .3))
        if t > b - .45: g.push(800, 700, 0, back(c01((t - b + .45) / .2))); g.circ(0, 0, 160, 10, 13); g.fill([(0, -96), (28, -28), (96, 0), (28, 28), (0, 96), (-28, 28), (-96, 0), (-28, -28)], 250); g.pop(); kreuz(g, 800, 700, 130, c01((t - b) / .3))
    else: T = t - c + .1; k = in2(c01(T / .14)); g.push(0, 9 * swing(T - .14, 1, 5, 6) if T > .14 else 0); eimer(g, CX, lerp(500, GY, k), 2.5); g.pop(); funken(g, CX, GY - 40, T - .14, 480, 18)

# ---------- Tag 1 ----------
def doors(g, t, d, w):
    g.halo = (CX, 700, 760, 44); g.cam(lerp(1.0, 1.05, t / d), CX, CY + 20); g.ground(); X = t * 520
    for i in range(int(X // 330) - 1, int(X // 330) + 5): x = 330 * i - X + 200; tuer(g, x, GY, 1.05); g.text(str(max(1, i + 1)), x, GY - 520, 60, 200) if i >= 0 else None
    h = 12 * math.sin(t * 38); f = du(g, 470, GY, 1.15, walk=t * 3.4, look=(.7, 0), brow=1, mouth=1, hr=(96 + h, -10), hl=(-60, 130)); x, y = f['hr']; [g.line([(x + 24, y - 24 + 24 * q), (x + 52, y - 40 + 40 * q)], 9) for q in (0, 1, 2)]; q = f['hl']; eimer(g, q[0], q[1] + 150, .66, 8 * math.sin(t * 10))
    kal(g, 180, 330, 1, .95, -4, t / .2)
def nos(g, t, d, w):
    g.halo = (CX, 680, 780, 44); g.cam(lerp(1.0, 1.05, t / d), CX, CY - 20); m = 19 * c01(t / (d * .8))
    for i in range(20): x, y = 172 + (i % 5) * 184, 480 + (i // 5) * 232; tuer(g, x, y, .46, c01((m - i) * 1.4) if i < 19 else 0)
    if m >= 19: g.box(908, 1068, 150, 250, 14, None, 12, 255, .5 + .5 * math.sin(t * 16))
def dog(g, t, d, w):
    j = W_(w, 5, d, .5); g.halo = (CX, 760, 760, 46); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 40, 1.4 * math.sin(t * 9)); g.ground()
    for i in range(6): x = (i * 260 - t * 1300) % 1500 - 200; g.line([(x, GY + 26), (x + 120, GY + 26)], 8, 150); g.line([(x, 420 + i * 90), (x + 90, 420 + i * 90)], 6, 110)
    du(g, 730, GY - 20 * abs(math.sin(t * 13)), 1.2, walk=t * 6, lean=16, look=(-.8, .2), brow=2, mouth=(17, 17), hl=(-90, -110 + 30 * math.sin(t * 14)), hr=(100, -100 - 30 * math.sin(t * 14)), bl=-1, br=1); q = t * 300; eimer(g, 940, 420 + 30 * math.sin(t * 9), .7, q % 360 * .2 - 40)
    hund(g, 300 + 60 * c01(t / d), GY - 26 * abs(math.sin(t * 11)), 1.45, t * 22, maul=.4 + .6 * abs(math.sin(t * 15)))
def fernseher(g, x, y, s, txt): g.push(x, y, 0, s); g.glow(0, 0, 420, 255, .3); g.box(0, 0, 430, 270, 20, 236, 14, 255); g.text(txt, 0, 30, 92, 0); g.line([(0, 140), (0, 190)], 14); g.line([(-90, 192), (90, 192)], 14); g.pop()
def season(g, t, d, w):
    g.halo = (CX, 640, 760, 44); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); j = W_(w, 5, d, .6); fernseher(g, CX, 440, 1.15, "S1 E10" if t < j - .1 else "S2 E1"); faul(g, 540, GY, .92, t, mouth=1.4)
def better(g, t, d, w):
    g.halo = (CX, 700, 780, 46); g.cam(lerp(1.0, 1.05, t / d), CX, CY + 20); g.ground(); teiler(g); faul(g, 265, GY, .56, t, mouth=1.5); 
    for i in range(3): q = (t * .8 + i / 3) % 1; herz(g, 200 + 70 * i, 800 - 240 * q, 26 * (1 - q * .4), 1 - q)
    g.box(265, 400, 330, 110, 55, 250, 0); g.text("snacks", 265, 422, 70, 0)
    f = du(g, 800, GY, 1.2, look=(-.4, .6), brow=2, mouth=-1.2, hl=(-44, 165), hr=(50, 165), lean=4); x, y = f['hip']; g.fill([(x - 40, y + 10), (x - 4, y + 4), (x - 24, y + 60)], 250); g.push(x + 40, y - 330 + 120, 0); g.pop(); eimer(g, 985, GY, .55, 0, schaum=False); g.box(800, 400, 330, 110, 55, None, 9); g.text("dog bite", 800, 422, 66)
def part(g, t, d, w):                                      # Schild wird umgedreht: Kleingedrucktes
    g.halo = (CX, 660, 740, 46); g.cam(lerp(1.0, 1.2, ss(t / d)), CX, lerp(CY, 800, ss(t / d))); g.box(CX, 690, 640, 800, 16, 246, 0); g.text("SUCCESS", CX, 440, 118, 0); g.text("start today!", CX, 530, 64, 60, f="bold"); [g.line([(300, 620 + i * 60), (780 - 90 * (i % 2), 620 + i * 60)], 12, 170) for i in range(3)]; g.text("*day one sucks", CX, 880, 52, 0, f="xb")
    x, y = CX + 40 * math.cos(t * 2.4), 860 + 14 * math.sin(t * 2.4); g.circ(x, y, 250, None, 20, 0); g.circ(x, y, 250, None, 12, 255); g.line([(x + 180, y + 180), (x + 330, y + 330)], 44, 255)
def wins(g, t, d, w):                                      # Siegerpodest mit Sofa
    j = W_(w, 5, d, .7); T = t - j; g.halo = (400, 620, 760, 54); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); g.box(370, 1030, 540, 300, 8, 12, 13); g.text("1", 370, 1090, 190); g.box(830, 1110, 330, 140, 8, 12, 13); g.text("2", 830, 1155, 120); faul(g, 370, 880, .68, t, mouth=1.5); du(g, 830, 1040, .95, look=(-.8, -.2), brow=-2, mouth=-1, hl=(-50, 90), hr=(50, 90), bl=1, br=-1, shadow=False)
    if T > 0: confetti(g, 370, 640, T + .1, 50); 
    k = back(c01(t / .3)); g.push(370, 480, 3 * wob(t), k); g.fill([(-80, -70), (80, -70), (60, 40), (-60, 40)], 250, corner=20); g.arc(-84, -26, 34, 90, 180, 11); g.arc(84, -26, 34, -90, 180, 11); g.line([(0, 40), (0, 80)], 22); g.line([(-54, 88), (54, 88)], 20); g.pop()
def grandma(g, t, d, w):
    j = W_(w, 2, d, .3); m = W_(w, 6, d, 1.2); g.halo = (700, 640, 780, 58); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 20); g.ground(); k = seg(t, j - .15, j + .1); tuer(g, 740, GY, 1.5, offen=max(.02, k) if k > 0 else 0); g.box(740, 440, 130, 90, 10, 250, 0); g.text("20", 740, 468, 76, 0)
    if k > .4: f = fig(g, 740, GY, 1.0, hair='bun', v=0, look=(-.6, 0), mouth=1.4, shadow=False, hl=(-110, 20), hr=(44, 130), bl=1); x, y = f['hl']; g.line([(f['hr'][0], f['hr'][1]), (f['hr'][0] + 10, GY)], 11, 0)
    du(g, 270, GY, 1.25, look=(.7, -.1), brow=2, mouth=(12, 11) if k < .5 else 1.5, hl=(-54, 150), hr=(96, 30), br=-1); eimer(g, 130, GY, .7)
    if k > .6: q = back(c01((t - j - .2) / .25)); schein(g, 510, 830, -8 + 3 * wob(t, 1), .62 * max(.02, q), "40")
def cookie(g, t, d, w):
    j = W_(w, 2, d, .55); g.halo = (CX, 700, 760, 60); g.cam(lerp(1.0, 1.12, t / d), CX, CY + 20); g.beam(CX, 60, 160, CX, GY, 800, .4); r = 290 * max(.02, seg(t, 0, .25, back)); g.push(CX, 720, 8 * wob(t, .5), r / 290); g.circ(0, 0, 290, 215, 14); [g.circ(a, b, c, 20, 0) for a, b, c in ((-120, -110, 40), (60, -150, 34), (150, 10, 42), (-20, 10, 46), (-160, 70, 34), (50, 150, 40), (-60, 170, 28))]; q = c01((t - j - .15) / .1)
    if q > 0: [g.circ(230 + 30 * a, -230 + 70 * a, 78, 0, 0) for a in (0, 1)]; g.circ(150, -290, 60, 0, 0)
    g.pop(); [star(g, CX + 400 * math.cos(a), 720 + 370 * math.sin(a), 40 * max(0, math.sin(t * 7 + a * 3))) for a in (.4, 1.6, 2.7, 3.9, 5.1)]

def halfhour(g, t, d, w):                                  # Buero gegen Eimer
    j = W_(w, 11, d, .7); g.halo = (CX, 680, 780, 48); g.cam(lerp(1.0, 1.06, t / d), CX, CY + 20); g.ground(); teiler(g); k = seg(t, .05, .35)
    g.push(270, 640); clock(g, 0, 0, 170, 0); p = skia.Paint(AntiAlias=True, Color=col(255, .45)); g.c.drawArc(skia.Rect.MakeLTRB(-150, -150, 150, 150), -90, 360 * k, True, p); g.pop(); g.text("real job", 270, 420, 66); g.box(270, 900, 260, 120, 16, None, 11); g.text("1 hour", 270, 922, 64); fig(g, 270, GY, .36, look=(0, .6), mouth=-1, shadow=False)
    if t > j - .5: q = seg(t, j - .4, j); g.push(810, 640); clock(g, 0, 0, 170, 6); g.c.drawArc(skia.Rect.MakeLTRB(-150, -150, 150, 150), -90, 180 * q, True, p); g.pop(); g.text("bucket", 810, 420, 66); g.push(810, 900, -4, back(q)); g.box(0, 0, 260, 120, 16, 250, 0); g.text("30 min", 0, 22, 64, 0); g.pop(); du(g, 810, GY, .36, mouth=1.6, hl=(-90, -110), hr=(90, -110), bl=-1, br=1, shadow=False)

# ---------- Tag 7 ----------
def arms(g, t, d, w):                                      # Arme wie Spaghetti
    g.halo = (CX, 700, 760, 42); g.cam(lerp(1.0, 1.07, t / d), CX, CY + 20); g.ground(); f = du(g, 600, GY, 1.3, look=(0, .7), brow=2, mouth=(15, 9), hl=(-20, 30), hr=(20, 30), a=1); x, y = f['sh']
    for q in (-1, 1): z = 12 * math.sin(t * 8 + q); g.line([(x, y + 6), (x + q * 120, y + 120), (x + q * 70 + z, y + 260), (x + q * 170 - z, GY - 40), (x + q * 250, GY - 8)], 20, corner=70); g.circ(x + q * 250, GY - 10, 15, 255, 0)
    [g.line([(x + q * 150, y + 40 + 30 * i), (x + q * (196 + 12 * math.sin(t * 20)), y + 24 + 30 * i)], 9) for q in (-1, 1) for i in range(3)]; kal(g, 200, 380, 7, 1.0, -4, t / .2)
def soap(g, t, d, w):
    g.halo = (CX, 700, 760, 50); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 20); g.ground(); f = du(g, CX, GY, 1.35, look=(.5, .5), brow=2, mouth=0, tilt=12, hl=(-60, 150), hr=(70, -40), br=1, bl=1); seife(g, CX, GY, t, 22, 330, 800); [g.circ(CX + a, f['sh'][1] + b, r, 245, 0) for a, b, r in ((-24, 60, 30), (18, 84, 36), (-8, 116, 32), (30, 30, 22))]
def bush(g, t, d, w):
    j = W_(w, 4, d, .6); k = seg(t, .02, j, in2); T = t - j; g.halo = (CX, 760, 760, 46); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20, 1.5 * math.exp(-6 * max(0, T)) * math.sin(t * 40) * (T > 0)); g.ground(); a = -8 - 46 * k; g.push(330, GY, a); [g.line([(q, 0), (q, -760)], 12, 220) for q in (-60, 60)]; [g.line([(-60, -80 - i * 100), (60, -80 - i * 100)], 9, 220) for i in range(7)]; g.pop()
    if k < 1: x, y = lerp(400, 720, k), lerp(560, 1000, k); g.push(x, y, 170 * k); fig(g, 0, 300, 1.0, hair='cap', mouth=(16, 16), brow=2, hl=(-120, -80), hr=(120, -80), bl=-1, br=1, shadow=False); g.pop()
    else:
        for q in (-1, 1): z = 14 * math.sin(t * 13 + q); g.line([(740 + q * 20, 960), (740 + q * 60 + z, 840), (740 + q * 50 - z, 730), (740 + q * 50 - z + 40, 724)], 19, corner=14)
        [g.push(740 + (i - 3) * 70 * (1 + 2 * T), 900 - 420 * T * (1 + .2 * (i % 3)) + 700 * T * T, 200 * T + i * 40, 1 - c01(T / 1.4)) or g.fill([(-16, 0), (0, -14, 16, 0), (0, 14, -16, 0)], 240) or g.pop() for i in range(7)]
    busch(g, 740, GY, 1.25)
def friends(g, t, d, w):
    j = W_(w, 5, d, .55); g.halo = (CX, 680, 780, 50); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground()
    for i, (x, h) in enumerate(((250, 'pony'), (530, None), (810, 'bun'))): b = 14 * abs(math.sin(t * 13 + i)); f = fig(g, x, GY, 1.2, hair=h, lean=-6 - 8 * abs(math.sin(t * 6.5 + i)), look=(.6, .2), blink=.15, mouth=(18, 13 + 6 * math.sin(t * 15 + i)), hl=(-20, 60), hr=(104, 10) if i != 1 else (90, -60), br=1 if i == 1 else -1, crouch=b)
    r = np.random.RandomState(4)
    for i in range(7): q = (t * .9 + i / 7) % 1; g.text("HA", 150 + i * 130 + 30 * math.sin(i * 3), 620 - 330 * q, 74 + 12 * (i % 3), 255, 1 - q)

def emoji(g, t, d, w):
    j = W_(w, 4, d, .45); g.halo = (CX, 700, 780, 48); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); faul(g, 480, GY, .84, t, mouth=1.6, blink=.2); k = back(c01((t - j + .1) / .2)) if t > j - .1 else 0
    if k > 0:
        g.push(700, 520, 10 * math.sin(t * 14), k); g.circ(0, 0, 200, 250, 0)
        for q in (-1, 1): g.line([(q * 120, -30), (q * 76, -76), (q * 32, -30)], 20, 0, corner=16); g.fill([(q * 150, -20), (q * 205, 50, q * 160, 76), (q * 110, 60, q * 150, -20)], 130)
        g.fill([(-110, 20), (110, 20), (100, 150, 0, 150), (-100, 150, -110, 20)], 0); g.pop()
def smudge(g, t, d, w):                                    # Scheibe voller Schlieren
    j = W_(w, 3, d, .55); g.halo = (640, 640, 760, 46); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); fenster(g, 710, 660, 500, 620, 20); k = c01(t / max(.1, j))
    for i in range(6): g.line([(500 + 30 * (i % 2), 430 + i * 84), (700, 390 + i * 84 + 60 * (i % 2), 920, 450 + i * 84)], 30, 200, .7, k=c01(k * 6 - i))
    du(g, 280, GY, 1.1, look=(.8, -.2), brow=2, mouth=(13, 11) if t > j else 0, hl=(-40, -80) if t > j else (-60, 150), hr=(40, -80) if t > j else (60, 150), bl=-1, br=1); kal(g, 190, 340, 14, .95, -4, t / .2)
def again(g, t, d, w):                                     # noch mal, kostenlos
    j = W_(w, 5, d, .7); k = seg(t, .02, max(.2, j - .1)); g.halo = (640, 640, 760, 54); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); fenster(g, 710, 660, 500, 620, 20); x = lerp(500, 930, k)
    g.c.save(); g.c.clipRect(skia.Rect.MakeLTRB(x, 360, 954, 962), skia.ClipOp.kIntersect, True); [g.line([(500 + 30 * (i % 2), 430 + i * 84), (700, 390 + i * 84 + 60 * (i % 2), 920, 450 + i * 84)], 30, 200, .7) for i in range(6)]; g.c.restore()
    yy = 660 + 150 * math.sin(t * 11); g.line([(x, yy - 100), (x, yy + 100)], 26); f = greif(g, min(x - 170, 330), GY, 1.25, (x - 14, yy), look=(.8, -.1), brow=-2, mouth=.4, hl=(-50, 150), hair='cap'); g.line([f['hr'], (x, yy)], 13); T = t - j; [star(g, 620 + 130 * i, 480 + 120 * (i % 2), 46 * abs(math.sin(t * 6 + i))) for i in range(3)] if k >= 1 else None
    if T > 0: g.push(710, 780, -8, back(c01(T / .2))); g.box(0, 0, 340, 150, 16, 250, 0); g.text("FREE", 0, 46, 124, 0); g.pop()
def dance(g, t, d, w):
    j = W_(w, 4, d, .4); g.halo = (CX, 700, 780, 56); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); haus(g, 850, GY, 1.9, 1)
    if t < j - .1: f = du(g, 340, GY, 1.3, look=(.4, -.2), brow=2, mouth=(12, 11), hl=(-60, 150), hr=(62, -52), br=1, bl=1); handy(g, f['hr'][0], f['hr'][1] - 20, 1.4, 8); [g.arc(f['hr'][0], f['hr'][1] - 20, 70 + 34 * i, -60, 90, 9, 255, .8 - .2 * i) for i in range(3)]
    else:
        q = math.sin(t * 11); z = abs(math.cos(t * 11)); du(g, 360 + 30 * q, GY - 50 * z, 1.3, lean=12 * q, tilt=-10 * q, look=(0, 0), blink=.3, mouth=(17, 14), hl=(-130, -70 - 70 * q), hr=(130, -70 + 70 * q), bl=1, br=-1, flu=max(0, q) * 90, fru=max(0, -q) * 90)
        for i in range(4): u = (t * .7 + i / 4) % 1; x, y = 130 + 160 * i, 560 - 260 * u; g.circ(x, y, 17, 255, 0, a=1 - u); g.line([(x + 15, y), (x + 15, y - 70), (x + 42, y - 52)], 8, 255, 1 - u)
        eimer(g, 590, GY, .8)

# ---------- Tag 30 ----------
def glas(g, x, y, s, txt): g.push(x, y, 0, s); g.box(0, -170, 300, 340, 44, None, 14); g.box(0, -352, 240, 36, 10, 250, 0); g.pop()
def zero(g, t, d, w):
    j = W_(w, 6, d, .75); T = t - j; g.halo = (CX, 700, 760, 40); g.cam(lerp(1.0, 1.07, t / d), CX, CY + 20); g.ground(); faul(g, 390, GY, .68, t, mouth=0, blink=.5); glas(g, 850, GY, .98, ""); kal(g, 210, 400, 30, 1.0, -4, t / .2)
    q = t * 2.2; g.line([(850 + 60 * math.sin(q), 1090 + 20 * math.cos(q * 1.7)), (858 + 60 * math.sin(q), 1092 + 20 * math.cos(q * 1.7))], 16)
    if T > 0: g.push(850, 700, -5, back(c01(T / .2))); g.box(0, 0, 270, 160, 18, 250, 0); g.text("$0", 0, 54, 150, 0); g.pop()
def sixhundred(g, t, d, w):
    j = W_(w, 3, d, .55); T = t - j; n = int(12 * c01(t / j)) if j > 0 else 12; g.halo = (640, 760, 780, 58); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 20); g.ground(); du(g, 230, GY, 1.2, look=(.8, 0), brow=2, mouth=1.8, hl=(-90, -110), hr=(96, -110), bl=-1, br=1); r = np.random.RandomState(2); g.push(680, GY, 0, 1.5); g.c.save(); g.c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(-143, -335, 286, 330), 40, 40), True)
    for i in range(n): schein(g, r.uniform(-50, 50), -34 - i * 23, r.uniform(-20, 20), .62, "50")
    g.c.restore(); g.pop(); glas(g, 680, GY, 1.5, "")
    if T > 0: g.push(680, 520, -5, back(c01(T / .2))); g.box(0, 0, 500, 190, 22, 250, 0); g.text("$600", 0, 58, 160, 0); g.pop(); funken(g, 680, 520, T, 340, 16)
def notrich(g, t, d, w):                                   # Papierkrone
    g.halo = (CX, 700, 720, 44); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); f = fig(g, CX, GY, 1.4, look=(0, -.8), brow=2, mouth=.2, hl=(-80, 60), hr=(80, 60), bl=1, br=-1); x, y = f['head']; g.push(x, y - 74, 14 + 4 * wob(t, 1)); g.fill([(-74, 0), (-84, -84), (-38, -44), (0, -100), (38, -44), (84, -84), (74, 0)], 0, w=11); g.text("paper", 0, -10, 32); g.pop()
def dangerous(g, t, d, w):                                 # Gesicht: Licht geht an
    j = W_(w, 5, d, .7); k = seg(t, j - .1, j + .15); g.halo = (CX, 680, 780, 34 + 60 * k); g.cam(lerp(1.0, 1.22, ss(t / d)), CX, 700); g.circ(CX, 700, 310, 0, 26); g.fill([(CX - 304, 640), (CX - 280, 350, CX, 362), (CX + 280, 350, CX + 304, 640)], 255)
    for q in (-1, 1):
        g.oval(CX + q * 100, 740, 34, lerp(22, 52, k), 255, 0); g.line([(CX + q * 170, 640 - 10 * k), (CX + q * 60, 640 + 30 * k)], 18, 255 if False else 0)
        if k > .5: g.text("$", CX + q * 100, 762, 62, 0)
    g.line([(CX - 80, 860), (CX, 860 + 60 * k, CX + 110, 850 - 30 * k)], 19)
def make(g, t, d, w):                                      # Fenster wischen legt Geld frei
    j = W_(w, 3, d, .4); k = seg(t, .1, d * .75); g.halo = (650, 640, 760, 50); g.cam(lerp(1.0, 1.06, t / d), CX, CY + 20); g.ground(); X, Y, B, H_ = 690, 640, 520, 600; fenster(g, X, Y, B, H_, 60); x = lerp(X - B / 2 + 40, X + B / 2 - 40, k)
    g.c.save(); g.c.clipRect(skia.Rect.MakeLTRB(X - B / 2 + 7, Y - H_ / 2 + 7, x, Y + H_ / 2 - 7), skia.ClipOp.kIntersect, True); g.box(X, Y, B, H_, 8, 4, 0); g.glow(X, Y, 360, 255, .5); g.text("$", X, Y + 170, 480); g.c.restore(); [g.circ(lerp(X - 200, X + 210, (i * .37) % 1), Y - 230 + (i * 83) % 460, 9, 170, 0) for i in range(16) if lerp(X - 200, X + 210, (i * .37) % 1) > x + 20]
    yy = Y + 130 * math.sin(t * 7); g.line([(x, yy - 110), (x, yy + 110)], 26); f = greif(g, min(x - 170, 480), GY, 1.25, (x - 14, yy), look=(.8, -.2), brow=-1, mouth=1.4, hl=(-50, 150), hair='cap'); g.line([f['hr'], (x, yy)], 13); eimer(g, 110, GY, .7)

# ---------- Tag 90 ----------
def pfuetze(g, x, y, t): [g.oval(x, y + 12, 60 + 130 * ((t * .9 + i / 2) % 1), 9 + 14 * ((t * .9 + i / 2) % 1), None, 5, 200, 1 - (t * .9 + i / 2) % 1) for i in range(2)]
def rain(g, t, d, w):                                      # Eimer als Helm
    g.halo = (CX, 640, 760, 34); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); regen(g, t); g.ground(); f = du(g, 600, GY, 1.3, look=(0, .5), brow=2, mouth=-1.2, hl=(-60, 165), hr=(60, 165), lean=3, crouch=12); x, y = f['head']; g.push(x, y - 20, 176); eimer(g, 0, 60, .95, 0, griff=0, schaum=False); g.pop(); pfuetze(g, 600, GY, t); g.fill([(120, 300), (90, 220, 190, 210), (220, 130, 320, 190), (420, 170, 400, 270), (400, 320, 330, 310), (120, 310)], 60, w=0) if False else None; kal(g, 205, 420, 90, 1.05, -4, t / .2)
def quit(g, t, d, w):
    j = W_(w, 4, d, .7); T = t - j; g.halo = (CX, 760, 720, 34); g.cam(lerp(1.0, 1.14, ss(t / d)), CX, CY + 70); regen(g, t); g.ground(); du(g, 440, GY + 10, 1.2, sit=True, crouch=150, fl=(110, 62), fr=(150, 62), kl=-1, kr=-1, lean=16, look=(.3, .9), brow=2, mouth=-1.4, hl=(80, 90), hr=(110, 80), bl=-1, br=-1); eimer(g, 800, GY, 1.1, 0, schaum=False); 
    for i in range(3): q = (t * 2 + i / 3) % 1; g.circ(800 + (i - 1) * 40, lerp(860, 1010, q), 7, 240, 0)
    if T > 0: g.push(800, 700, -8, back(c01(T / .2))); g.box(0, 0, 330, 140, 16, 250, 0); g.text("QUIT?", 0, 38, 106, 0); g.pop()
def there(g, t, d, w):                                     # Sofa leuchtet durch den Regen
    k = seg(t, .1, .6); g.halo = (760, 760, 760, 40 + 60 * k); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 30); regen(g, t, 24, .4); g.ground(); g.beam(730, 60, 260, 730, GY, 860, .5 * k); sofa(g, 730, GY, .86); [star(g, 730 + 350 * math.cos(a), 880 + 230 * math.sin(a), 34 * max(0, math.sin(t * 6 + a * 3))) for a in (.2, 3.4, 4.2, 5.0, 5.9)]; du(g, 190, GY, 1.2, look=(.8, .2), brow=2, mouth=(11, 9), hl=(-50, 165), hr=(50, 165)); pfuetze(g, 190, GY, t)
def warm(g, t, d, w):                                      # Decke, Kakao, Katze
    g.halo = (CX, 760, 780, 70); g.cam(lerp(1.05, 1.18, ss(t / d)), CX, CY + 80); g.ground(); sofa(g, CX, GY, 1.3); g.fill([(260, 900), (400, 850, 560, 890), (640, 920, 700, 880), (720, 1120), (560, 1090, 420, 1130), (330, 1110, 250, 1130)], 120, w=10, corner=16); [g.line([(300 + i * 90, 900), (310 + i * 90, 1100)], 6, 200) for i in range(5)]
    g.box(860, 960, 120, 110, 16, 245, 0); g.arc(922, 960, 30, -90, 180, 11); [g.line([(840 + i * 40, 880), (820 + i * 40 + 12 * math.sin(t * 4 + i), 830), (850 + i * 40, 780 - 10 * math.sin(t * 3))], 8, 220, .8, corner=20) for i in range(2)]; g.push(CX, 700 + 6 * math.sin(t * 3)); g.text("come here...", 0, 0, 86, 255, c01(t / .3), f="bold"); g.pop()
def nobody(g, t, d, w):                                    # allein unter der Laterne
    g.halo = (CX, 700, 600, 24); g.cam(lerp(1.25, 1.0, ss(t / d)), CX, CY + 40); regen(g, t, 40, .45); g.ground(); [haus(g, x, GY, s, 0) for x, s in ((110, 1.0), (980, 1.0))]; g.line([(360, GY), (360, 420), (470, 420)], 15, 220, corner=40); g.fill([(440, 420), (520, 420), (540, 460), (420, 460)], 250); g.beam(480, 460, 90, 560, GY, 560, .5); du(g, 570, GY, .8, look=(.8 * math.sin(t * 2.6), 0), brow=2, mouth=-.5, hl=(-44, 165), hr=(44, 165)); eimer(g, 680, GY, .46, schaum=False)
def fork(g, t, d, w):                                      # das Teilen vom Anfang - diesmal echt
    j = W_(w, 10, d, .8); k = seg(t, .1, j); T = t - j; b = math.exp(-6 * T) if T > 0 else 0; g.halo = (CX, 660, 780, 44 + 60 * b); g.cam(lerp(1.0, 1.12, ss(t / d)) + .05 * b, CX, CY + 30); regen(g, t, 30, .4); g.ground(); sofa(g, 130, GY, .62); eimer(g, 960, GY, .95); s = 26 * k + 2 * math.sin(t * 30) * k; q = seg(t, j - .03, j + .2, out3)
    fig(g, CX - 120 * q, GY, 1.3, lean=-s, look=(-.8, .3), brow=2, mouth=.8, hl=(-150, 40), hr=(10, 150), bl=1, a=1); du(g, CX + 120 * q, GY, 1.3, lean=s, look=(.8, .3), brow=-3, mouth=-.3, hr=(150, 40), hl=(-10, 150), br=-1)
    g.line([(CX + (14 if i % 2 else -14) * (1 + .5 * math.sin(t * 40 + i)), 420 + i * 60) for i in range(8)], 9, 255, k); funken(g, CX, 760, T, 420, 20)
def here(g, t, d, w):                                      # 6 PM weg, Tag 90 knallt hin
    j = W_(w, 4, d, .42); T = t - j; b = math.exp(-6 * T) if T > 0 else 0; g.halo = (CX, 680, 780, 44 + 50 * b); g.cam(lerp(1.0, 1.08, t / d) + .06 * b, CX, CY - 40, 2 * b * math.sin(t * 45))
    if T < 0: uhr(g, CX, 700, 280, 6); kreuz(g, CX, 700, 230, c01((t - .25) / .35))
    else:
        regen(g, t, 30, .4); kal(g, CX, 720, 90, 2.3, -4, 1); q = back(c01((T - .1) / .2)) if T > .1 else 0
        if q > 0: g.push(CX + 250, 1010, -8, q); g.box(0, 0, 330, 130, 16, 0, 12); g.text("HERE", 0, 40, 110); g.pop()
        funken(g, CX, 720, T, 520, 22)
def pickup(g, t, d, w):                                    # Hand greift den Henkel
    j = W_(w, 2, d, .55); k = seg(t, .02, j, out3); T = t - j; h = 190 * seg(T, 0, .5, out3); g.halo = (CX, 760, 780, 50 + 24 * (T > 0)); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 40); regen(g, t, 44, .6); g.ground(); y = GY - h; eimer(g, CX, y, 2.0, 4 * swing(T, 1, 2, 2) if T > 0 else 0); hy = lerp(300, y - 520, k); g.line([(CX + 40, -100), (CX + 10, hy - 40)], 64); g.line([(CX + 40, -100), (CX + 10, hy - 40)], 40, 0); g.circ(CX, hy, 58, 0, 17); [g.line([(CX - 40 + i * 26, hy + 10), (CX - 40 + i * 26, hy + 56)], 20) for i in range(4)]; funken(g, CX, GY, T, 420, 14)
def street(g, t, d, w):                                    # Haeuser gehen an
    g.halo = (CX, 700, 780, 50); X = 1250 * ss(t / d) + 60 * t; g.cam(1.03, CX, CY + 40); g.ground(); n = 0
    for i in range(12): x = 200 + i * 290 - X; haus(g, x, GY, 1.25, c01((480 - x) / 60)) if -200 < x < 1300 else None
    traegt(g, 480, GY + 6, 1.05, walk=t * 4.4, look=(.8, 0), brow=-2, mouth=1.1, hr=(40, 130)); seife(g, 400, GY - 80, t, 8, 160, 380)

# ---------- Tag 200 ----------
def regulars(g, t, d, w):
    j = W_(w, 5, d, .7); g.halo = (CX, 760, 780, 50); g.cam(lerp(1.06, 1.0, t / d), CX, CY); kal(g, 230, 330, 200, .95, -4, t / .2); n = 30 * c01((t - .2) / max(.3, j - .2)); g.text(str(int(n)), 700, 410, 230)
    for i in range(30): haus(g, 130 + (i % 6) * 164, 660 + (i // 6) * 136, .5, c01(n - i))
def call(g, t, d, w):
    g.halo = (CX, 700, 780, 60); g.cam(lerp(1.0, 1.1, t / d), CX, CY, 3 * math.sin(t * 50) * (math.sin(t * 9) > -.2)); g.box(CX, 720, 430, 780, 60, 6, 18); g.text("INCOMING", CX, 470, 58, 200, f="xb"); g.circ(CX, 640, 100, None, 13); g.circ(CX, 612, 34, 255, 0); g.fill([(CX - 62, 706), (CX - 50, 654, CX, 654), (CX + 50, 654, CX + 62, 706)], 255); g.circ(CX, 640, 26, None, 0); g.text("mrs. miller", CX, 830, 62, f="bold"); g.circ(CX - 100, 970, 56, None, 11); g.circ(CX + 100, 970, 56, 250, 0); g.line([(CX - 122, 948), (CX - 78, 992)], 12); g.line([(CX - 78, 948), (CX - 122, 992)], 12); g.line([(CX + 74, 972), (CX + 94, 992), (CX + 128, 950)], 13, 0)
    for q in (-1, 1): [g.arc(CX + q * 230, 720, 70 + 60 * i + 14 * math.sin(t * 12), -35 if q > 0 else 145, 70, 12, 255, .9 - .25 * i) for i in range(3)]
def hire(g, t, d, w):                                      # Eimer wird uebergeben
    k = seg(t, .15, d * .6); g.halo = (CX, 700, 780, 54); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); X = lerp(440, 620, k); y = 860; greif(g, 260, GY, 1.3, (min(X - 10, 480), y), look=(.8, 0), brow=1, mouth=1.5, hl=(-60, 150), hair='cap'); greif(g, 830, GY, 1.3, (max(X + 10, 610), y), flip=True, look=(.8, .2), brow=2, mouth=.6, hl=(-60, 150)); eimer(g, X, y + 240, .95, 5 * wob(t, 1))
def laughed(g, t, d, w):                                   # Rueckblende, dann kleinlaut
    j = W_(w, 4, d, .6) - .25; g.halo = (CX, 700, 740, 48); g.cam(lerp(1.0, 1.12, ss(t / d)), CX, CY + 20); g.ground()
    if t < j: fig(g, CX, GY, 1.45, lean=-12 * abs(math.sin(t * 8)), blink=.15, mouth=(19, 17), look=(.5, 0), hl=(-20, 60), hr=(110, 10)); [g.text("HA", 200 + i * 320 + 20 * math.sin(t * 9), 560 - 60 * i + 30 * math.sin(t * 12 + i), 110) for i in (0, 2)]
    else: T = t - j; f = du(g, CX, GY, 1.45, look=(.7, .7), brow=2, mouth=.1, hl=(-40, 150), hr=(54, 150)); q = f['hr']; eimer(g, q[0] + 10, q[1] + 180, .72, 0); [g.text("ha", 200 + i * 320, min(GY - 6, 600 + 900 * T * T), 90, 130) for i in (0, 2)]; x, y = f['head']; z = c01(T / .5); g.fill([(x - 104, y - 40 + 40 * z), (x - 84, y - 6 + 40 * z, x - 104, y + 8 + 40 * z), (x - 124, y - 6 + 40 * z, x - 104, y - 40 + 40 * z)], 245)
def year(g, t, d, w):
    j = W_(w, 5, d, .7); k = c01(t / j); T = t - j; n = int(lerp(200, 365, k)); g.halo = (CX, 700, 780, 56); g.cam(lerp(1.0, 1.1, t / d), CX, CY - 20)
    for i in range(6): q = (t * 1.6 + i / 6) % 1; g.push(CX + (-1) ** i * 520 * q, 700 + 260 * q * q - 200 * q, (-1) ** i * 90 * q, 1.4 * (1 - .4 * q)) or g.box(0, 0, 250, 240, 14, 150, 0, a=(1 - q) * (T < .1)) or g.pop()
    kal(g, CX, 720, n, 2.4 + (.2 * math.exp(-6 * T) if T > 0 else 0), 0, 1); funken(g, CX, 720, T, 560, 24)
def curtains(g, t, d, w):                                  # Vorhang auf, Licht rein
    j = W_(w, 5, d, .7); k = seg(t, j - .3, j + .15); g.halo = (CX, 640, 780, 30 + 70 * k); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 10); g.ground(); g.box(CX, 730, 700, 900, 8, 250 * k, 16); g.line([(120, 270), (960, 270)], 18)
    for q in (-1, 1): a = CX + q * lerp(4, 250, k); b = CX + q * 390; g.fill([(a, 280), (b, 280), (b, GY), (a, GY)], 34, w=11); [g.line([(lerp(a, b, z), 290), (lerp(a, b, z), GY - 12)], 7, 130) for z in (.25, .5, .75)]
    f = fig(g, CX, GY, 1.15, eyes=False, hl=(-lerp(20, 170, k), -60), hr=(lerp(20, 170, k), -60), bl=1, br=-1, v=255 * (1 - k)); x, y = f['head']; [g.line([(x + a, y - 56), (x + a * 1.6, y - 92 - 10 * (i % 2))], 9, 255 * (1 - k)) for i, a in enumerate((-36, -14, 12, 36))]
def van(g, t, d, w):
    j = W_(w, 2, d, .45); k = seg(t, 0, .4, out3); g.halo = (CX, 760, 780, 58); X = lerp(1500, CX, k); g.cam(lerp(1.0, 1.05, t / d), CX, CY + 30); g.ground(); transporter(g, X, GY, 1.0, "", 0, t if k < 1 else 0); [g.line([(X + 480 + i * 60, 900 + i * 60), (X + 620 + i * 60, 900 + i * 60)], 9, 200, 1 - k) for i in range(4)]
def transporter(g, x, y, s, txt, k, rad_):
    g.push(x, y, 0, s); g.fill([(-430, -70), (-430, -190), (-330, -230), (-250, -420), (430, -420), (430, -70)], 12, w=15, corner=26); g.fill([(-310, -230), (-240, -376), (-130, -376), (-130, -230)], 200, corner=8); g.line([(-100, -400), (-100, -90)], 8, 180); eimer(g, 250, -424, .7, 0); abzieher(g, 60, -446, .9, 80); g.circ(-412, -150, 16, 255, 0)
    for q in (-270, 270): g.circ(q, -56, 74, 0, 17); g.circ(q, -56, 24, 255, 0); [g.line([(q, -56), (q + 56 * math.cos(a + rad_ * -14), -56 + 56 * math.sin(a + rad_ * -14))], 7, 180) for a in (0, 2.1, 4.2)]
    if txt: g.push(170, -230, 0, back(c01(k))); g.text(txt, 0, 60, 170); g.pop()
    g.pop()
def name(g, t, d, w):
    j = W_(w, 2, d, .4); T = t - j; g.halo = (CX, 700, 780, 64); g.cam(lerp(1.2, 1.32, t / d), 640, 930); g.ground(); transporter(g, CX, GY, 1.0, "YOU", c01((T + .08) / .2), 0); funken(g, 710, 930, T, 300, 16); [star(g, 710 + 280 * math.cos(a), 930 + 170 * math.sin(a), 30 * max(0, math.sin(t * 8 + a * 3))) for a in (.5, 2.2, 3.6, 5.4)]
def looks(g, t, d, w):                                     # beide Gesichter, Scheibe dazwischen
    g.halo = (CX, 700, 780, 52); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 10); g.ground(); g.box(270, 700, 480, 780, 8, 26, 14); g.line([(150, 380), (90, 470)], 9, 170); g.line([(200, 380), (90, 540)], 9, 170); f = fig(g, 270, GY - 90, 1.15, look=(.8, 0), brow=2, mouth=0, hl=(-50, 150), hr=(50, 150), shadow=False); x, y = f['head']; [g.line([(x + a, y - 60), (x + a * 1.6, y - 96)], 9) for a in (-36, -12, 14, 36)]; g.line([(x - 24, y + 40), (x - 20, y + 52)], 6); traegt(g, 780, GY, 1.3, flip=True, look=(.8, 0), brow=1, mouth=1.3, hl=(-60, 150), hr=(64, 120))
def lucky(g, t, d, w):
    j = W_(w, 3, d, .45); looks(g, t, d, w); a = t < j; bubble(g, 560, 310, 700, 190, back(c01((t if a else t - j + .08) / .2)), (-190, 160)); g.text("must be nice" if a else "so lucky", 560, 336, 92)
def lucky2(g, t, d, w):                                    # Augenzucken
    g.halo = (CX, 680, 760, 46); g.cam(lerp(1.05, 1.3, ss(t / d)), CX, 720); g.circ(CX, 700, 310, 0, 26); g.fill([(CX - 304, 640), (CX - 280, 350, CX, 362), (CX + 280, 350, CX + 304, 640)], 255); z = 1 if math.sin(t * 40) > 0 else .35
    g.oval(CX - 100, 740, 32, 44, 255, 0); g.oval(CX + 100, 740, 32, 44 * z, 255, 0); g.line([(CX - 80, 870), (CX + 80, 870)], 19); g.line([(CX + 160, 664), (CX + 60, 676)], 14, 170)
def recap(g, t, d, w):
    a, b = W_(w, 3, d, .4), W_(w, 6, d, .72); g.halo = (CX, 700, 760, 44); g.cam(lerp(1.0, 1.06, t / d), CX, CY + 20); g.ground()
    if t < a - .05: [tuer(g, 220 + i * 320, GY, 1.25, c01((t - i * .1) / .12)) for i in range(3)]
    elif t < b - .05: T = t - a + .05; [g.line([(CX + q * 20, 900), (CX + q * 80 + 16 * math.sin(t * 14), 700), (CX + q * 60, 520), (CX + q * 60 + 50, 512)], 24, corner=16) for q in (-1, 1)]; busch(g, CX, GY, 1.9)
    else: hund(g, 480, GY - 16 * abs(math.sin(t * 13)), 2.7, t * 20, maul=.4 + .6 * abs(math.sin(t * 15)))
def same2(g, t, d, w):
    g.halo = (CX, 700, 780, 46); g.cam(lerp(1.0, 1.06, t / d), CX, CY + 20); g.ground(); teiler(g); faul(g, 265, GY, .56, t, mouth=0, blink=.4); du(g, 810, GY, 1.2, look=(-.5, 0), brow=1, mouth=1.4, hl=(-84, 60), hr=(84, 60), bl=1, br=-1); j = W_(w, 2, d, .5)
    for x in (265, 810): g.push(x, 330, 0, back(c01((t if t < j else t - j + .05) / .2))); g.box(0, 0, 320, 120, 16, 250, 0); g.text("same face" if t < j else "same rent", 0, 20, 58, 0); g.pop()
def apart(g, t, d, w):
    j = W_(w, 1, d, .3); k = seg(t, 0, .25, in2); T = t - .25; g.halo = (CX, 760, 780, 60); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 40); g.ground(); g.beam(CX, 60, 160, CX, GY, 560, .5); b = lerp(120, 230, seg(t, j, d * .9)); fig(g, CX - b - 130, GY, 1.2, look=(.8, .4), brow=2, mouth=-.6, hl=(-44, 165), hr=(44, 165)); du(g, CX + b + 130, GY, 1.2, flip=True, look=(.8, .4), brow=1, mouth=1.4, hl=(-60, 150), hr=(50, 160)); eimer(g, CX, lerp(300, GY, k), 1.35); funken(g, CX, GY - 20, T, 260, 12)

# ---------- du auch ----------
def windows(g, t, d, w):
    j = W_(w, 5, d, .7); g.halo = (CX, 660, 760, 48); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 10); [fenster(g, 330 + (i % 2) * 420, 470 + (i // 2) * 420, 360, 360, 30) for i in range(4)]; [g.line([(230 + (i % 2) * 420, 420 + (i // 2) * 420), (330 + (i % 2) * 420, 320 + (i // 2) * 420)], 10, 170) for i in range(4)]; q = t * 2.6; abzieher(g, CX + 260 * math.sin(q), 640 + 180 * math.cos(q * .7), 1.7 if t < j else .001, 20 * math.cos(q)); kreuz(g, CX, 680, 330, c01((t - j) / .3))
def hair(g, t, d, w):
    g.halo = (CX, 700, 760, 50); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); a = 18 * abs(math.sin(t * 16)); g.circ(420, 760, 190, 0, 22); [g.line([(420 + 180 * math.cos(q), 760 + 180 * math.sin(q)), (420 + 250 * math.cos(q), 760 + 250 * math.sin(q) - 20)], 20) for q in np.arange(-2.9, -.2, .3)]; [g.oval(420 + q * 60, 770, 20, 32, 255, 0) for q in (-1, 1)]; g.line([(370, 850), (420, 880, 470, 850)], 15); g.fill([(250, 930), (590, 930), (680, GY), (160, GY)], 20, w=14)
    g.push(700, 520, -28); [(g.push(0, 0, s * a), g.line([(0, 0), (-240, s * -6)], 24), g.line([(0, 0), (130, s * 60)], 16), g.circ(176, s * 82, 52, None, 16), g.pop()) for s in (-1, 1)]; g.circ(0, 0, 14, 0, 7); g.pop(); [g.line([(420 + (i - 3) * 50, 560 + ((t * 700 + i * 90) % 560)), (436 + (i - 3) * 50, 590 + ((t * 700 + i * 90) % 560))], 9, 220) for i in range(6)]
def phones(g, t, d, w):
    g.halo = (CX, 700, 760, 52); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 10); k = seg(t, d * .35, d * .75); g.push(CX - 40, 720, -6); g.box(0, 0, 400, 740, 56, 8, 20); g.line([(-160, -260), (-40, -120), (-90, 0), (60, 90), (20, 240), (120, 330)], 12, 255, 1 - k); g.line([(-40, -120), (130, -200)], 10, 255, 1 - k); g.line([(60, 90), (170, 40)], 10, 255, 1 - k); g.circ(0, 0, 110, None, 16, a=k); g.line([(-50, 4), (-10, 44), (60, -40)], 20, 255, k); g.pop(); g.push(820, 860 + 20 * math.sin(t * 20), 36); g.line([(-10, -200), (-10, -30)], 16); g.box(-10, 60, 70, 190, 22, 250, 0); g.pop()
def walkdog(g, t, d, w):
    g.halo = (CX, 760, 760, 50); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 40); g.ground(); [g.line([((i * 260 - t * 700) % 1400 - 150, GY + 26), ((i * 260 - t * 700) % 1400 - 40, GY + 26)], 8, 150) for i in range(5)]; f = du(g, 270, GY, 1.2, walk=t * 5, lean=-14, look=(.8, .1), brow=2, mouth=(14, 11), hr=(130, 30), hl=(-90, 20)); hund(g, 760, GY - 12 * abs(math.sin(t * 12)), 1.4, t * 20, maul=.6); x, y = f['hr']; g.line([(x, y), ((x + 860) / 2, y + 60, 890, GY - 200)], 9, 220)
def tired(g, t, d, w):                                     # Berg an Arbeit, Geld in der Hand
    j = W_(w, 4, d, .55); g.halo = (CX, 700, 760, 42); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 20); g.ground(); r = np.random.RandomState(6)
    for i, n in enumerate(("lawn", "dishes", "car", "taxes", "dog", "windows")): z = i // 2; g.push(690 + (i % 2) * 190 - 0 + r.uniform(-14, 14), GY - 66 - z * 134, r.uniform(-5, 5)); g.box(0, 0, 186, 126, 10, 14, 11); g.text(n, 0, 14, 38); g.pop()
    f = fig(g, 300, GY, 1.3, hair='pony', look=(.4, .5), blink=.35, brow=2, mouth=-1.2, lean=6, hl=(-60, 150), hr=(96, 20) if t > j else (50, 160)); x, y = f['hr']; schein(g, x + 60, y - 40, -12 + 4 * wob(t, 1.4), .52, "20") if t > j else None
def flop(g, t, d, w):
    a, j = W_(w, 2, d, .35), W_(w, 7, d, .75); k = seg(t, a - .15, a + .12, in2); T = t - j; g.halo = (CX, 760, 760, 44); g.cam(lerp(1.0, 1.08, t / d), CX, CY + 40); g.ground(); sh = seg(t, a, a + .2); du(g, 270, GY, 1.25, look=(.7, .5), brow=2, mouth=.2, hl=(-lerp(50, 104, sh), lerp(160, 20, sh)), hr=(lerp(50, 104, sh), lerp(160, 20, sh)), bl=1, br=-1); g.oval(780, GY + 6, 220 * k, 18 * k, 200, 0); g.push(590, GY, 0); g.push(66 * 1.4 * (k > 0), 0, 82 * k); eimer(g, -66 * 1.4 * (k > 0), 0, 1.4, 0, schaum=k < .5); g.pop(); g.pop()
    if T > 0: g.push(720, 620, -5, back(c01(T / .2))); g.box(0, 0, 330, 170, 18, 250, 0); g.text("-$19", 0, 48, 132, 0); g.pop()
def costs(g, t, d, w):
    j = W_(w, 5, d, .6); T = t - j; b = math.exp(-6 * T) if T > 0 else 0; g.halo = (CX, 760, 780, 44); g.cam(lerp(1.0, 1.1, t / d) + .05 * b, CX, CY + 40); g.ground(); faul(g, 500, GY, 1.0, t, mouth=0, blink=.4); k = seg(t, j - .15, j + .05, in2)
    if k > 0: g.push(720, lerp(200, 500, k), 6 + 6 * swing(T, 1, 1.5, 2)); g.line([(0, -140), (0, -400)], 8, 200); g.fill([(-210, -70), (-110, -150), (110, -150), (210, -70), (210, 150), (-210, 150)], 250, corner=16); g.circ(0, -104, 15, 0, 0); g.text("1 YEAR", 0, 70, 106, 0); g.pop()
def almost(g, t, d, w):
    j = W_(w, 3, d, .7); g.halo = (CX, 700, 780, 54); g.cam(lerp(1.0, 1.24, ss(t / d)), CX, 700); r = 340; x, y = CX, 700; g.circ(x, y, r, 0, 24)
    for i in range(12): q = i * math.pi / 6; g.line([(x + math.sin(q) * r * .8, y - math.cos(q) * r * .8), (x + math.sin(q) * r * .9, y - math.cos(q) * r * .9)], 12, 220)
    s = math.floor(t * 4) / 4; m = math.radians(-9 + 3 * c01(t / d)); hh = math.radians(179); g.line([(x, y), (x + math.sin(hh) * 180, y - math.cos(hh) * 180)], 26); g.line([(x, y), (x + math.sin(m) * 262, y - math.cos(m) * 262)], 17); q = math.radians(300 + s * 24); g.line([(x, y), (x + math.sin(q) * 280, y - math.cos(q) * 280)], 7, 200); g.circ(x, y, 20, 255, 0)
def up(g, t, d, w):                                        # einer bleibt als Schatten liegen, einer steht auf
    j = W_(w, 5, d, .5); k = seg(t, j - .25, j + .25); T = t - j; g.halo = (CX + 120 * k, 680, 780, 40 + 50 * k); g.cam(lerp(1.0, 1.08, ss(t / d)), CX, CY + 30); g.ground(); uhr(g, 210, 380, 110, 6); al = g.al; g.al = 1; faul(g, 400, GY, .82, t, mouth=0, blink=.4); g.al = al
    if k > 0: g.beam(840, 60, 160, 840, GY, 560, .5 * k); a = c01(k * 2); du(g, lerp(480, 840, k), GY - 150 * math.sin(math.pi * k), 1.3, lean=lerp(-34, 0, k), look=(.4, -.1), brow=-2, mouth=1.2, a=a, hl=(-60, 150), hr=(70, 110), shadow=k > .9); 
    if k >= 1: eimer(g, 925, GY, .66); funken(g, 840, 760, T - .3, 360, 18)

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w') and v.__module__ == __name__}
WEICH = {"dangerous": .15, "warm": .2, "same2": .15}
WISCH = {"smudge", "bucket", "doors", "season", "bush", "sixhundred", "street", "van", "hair", "phones", "walkdog"}
RUHIG = {"lucky", "lucky2", "almost"}
