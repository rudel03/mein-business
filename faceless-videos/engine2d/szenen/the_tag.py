"""me012 - Cut the Tag. Szenen: f(g, t, d, w) mit w(i) = Startzeit des i-ten Wortes ab Schnitt (relativ)."""
import math, numpy as np
from leucht import *

# (in_kurz, Text mit | = Untertitel-Umbruch und *Wort* = Schluesselwort, [(Szene, ab Wort)])
SKRIPT = [
 (1, "There's a shirt | in your *closet* | with the *tag* still on.", [("closet", 0), ("tagcu", 6)]),
 (1, "You bought it | *eight* months ago.", [("bought", 0), ("months", 3)]),
 (1, "So who the *hell* | are you *saving* it for?", [("who", 0)]),
 (1, "\"Oh, it's for a | *special* occasion.\"", [("special", 0)]),
 (1, "*Bro.*", [("bro", 0)]),
 (1, "You had a *birthday.* | You wore the | gray *hoodie.*", [("bday", 0), ("bday2", 4)]),
 (0, "You had a *date.* | Gray *hoodie!*", [("date", 0), ("date2", 4)]),
 (1, "You take it *out.* | You hold it up | in the *mirror.* | And then you put it | right *back.*", [("takeout", 0), ("mirror1", 4), ("putback", 11)]),
 (1, "Because it was *never* | about the *shirt.*", [("never", 0)]),
 (1, "You're saving it | for *somebody.*", [("somebody", 0)]),
 (1, "The you who | *lost* the weight. | The you who | got the *job.* | The you who finally | has it all *together.*", [("ideal1", 0), ("ideal2", 6), ("ideal3", 12)]),
 (1, "And until they | *show* up, | the *real* you gets | the *leftovers.*", [("wait", 0), ("leftovers", 5)]),
 (1, "You know who else | did that? | Your *grandma.*", [("knowwho", 0), ("grandma", 6)]),
 (1, "The good *plates.* | Behind the *glass.* | \"Don't *touch* those. | They're for a | *special* day.\"", [("plates", 0), ("glass", 3), ("donttouch", 6)]),
 (1, "And you know when | those plates | *finally* came out?", [("keyturn", 0)]),
 (1, "When the family | was *packing* up | her *house.*", [("packing", 0)]),
 (1, "Still *perfect.* | Not one *scratch.* | Not one *dinner.*", [("perfect", 0), ("scratch", 2), ("dinner", 5)]),
 (0, "Listen. | I know *why* you do it. | It feels like you | haven't *earned* it yet.", [("listen", 0), ("earned", 7)]),
 (1, "But you don't | *earn* a Tuesday. | You just *get* one.", [("tuesday", 0), ("getone", 6)]),
 (1, "So tomorrow, | put it *on.* | To buy *milk.* | Be the most | *overdressed* idiot | in the *frozen* aisle.", [("puton", 0), ("milk", 5), ("aisle", 8)]),
 (1, "Because the person | you've been *saving* it for? | They're not *late.*", [("person", 0), ("late", 8)]),
 (1, "They're standing | right *there* | in the mirror.", [("mirror2", 0)]),
 (1, "*Cut* | the damn | *tag.*", [("cut", 0)]),
]
GANZ = {"bro", "cut"}      # hier ist die Schrift Teil des Bildes (eigene Umsetzung in der Szene)

def rail(g, y=330, a=1): g.line([(-300, y), (1400, y)], 12, 170, a)
def dark(g, x, y, s=1, r=0, v=30, wind=0): shirt(g, x, y, s, r, v=v, wind=wind)

# ---------- 1 Schrank ----------
def closet(g, t, d, w):
    o = seg(t, -.25, .5, out3); z = lerp(1.0, 1.5, seg(t, .1, d + .5, ss))
    g.halo = (CX, 600, 700, 14 + 40 * o); g.cam(z, CX, lerp(CY + 20, 660, ss(t / d)))
    g.box(CX, 720, 760, 960, 14, 4, 12); g.line([(180, 300), (900, 300)], 11, 170)
    g.beam(CX, 250, 160, CX, 1180, 620, .26 * o)
    for i, x in enumerate((236, 312, 392, 690, 770, 846)):
        dark(g, x, 300, .74, swing(t - .15, 7 * (1 if i < 3 else -1), 1.0, 1.1), 34 + 10 * (i % 2))
    a = swing(t - .25, 9, .85, .7)
    g.glow(CX, 520, 420, 255, .32 * o); shirt(g, CX, 300, 1.0, a, tag=-a * 2.6 + 9 * wob(t, .8))
    for s in (-1, 1):                                   # Tueren schwingen auf (Perspektive)
        x0 = CX + s * 380; k = math.cos(o * 1.95); x1 = x0 - s * 380 * k; dy = 90 * math.sin(o * 1.95)
        g.fill([(x0, 240), (x1, 240 - dy), (x1, 1200 + dy), (x0, 1200)], 8, w=11, corner=4)
        g.circ(lerp(x0, x1, .86), 720, 12, 255, 0)
        if abs(k) > .1: g.fill([(lerp(x0, x1, .16), 320 - dy * .1), (lerp(x0, x1, .74), 320 - dy * .7), (lerp(x0, x1, .74), 1120 + dy * .7), (lerp(x0, x1, .16), 1120 + dy * .1)], None, w=5, lv=120)
    for i in range(9):
        q = c01(t * .9 - i * .07); star(g, CX + 250 * math.sin(i * 2.4), 520 + 280 * math.cos(i * 1.9), 20 * math.sin(math.pi * q), .9)

def tagcu(g, t, d, w):
    a = swing(t, 26, .75, .75) + 3 * wob(t, .5)
    g.halo = (CX, 560, 700, 34); g.cam(lerp(1.16, 1.0, seg(t, 0, .35, out3)) + .07 * t / d, CX, CY - 10, -3)
    g.fill([(-100, -300), (420, -300), (560, 60, 610, 300), (420, 330, 210, 340), (120, 100, 60, -40)], 240)   # Aermel gross
    g.line([(250, 322), (420, 316, 590, 276)], 6, 120); g.line([(246, 296), (420, 288, 584, 250)], 5, 150)
    price_tag(g, 470, 306, 3.3, a, "$60")
    k = seg(t, w(8) if d > w(8) else d * .55, d, out3); g.push(470, 306, a); 
    g.pop()
    star(g, 700, 560, 46 * math.sin(math.pi * c01((t - .25) / .6))); star(g, 300, 980, 30 * math.sin(math.pi * c01((t - .5) / .6)))

# ---------- 2 Kauf + Monate ----------
def bought(g, t, d, w):
    x = lerp(250, 640, t / max(d, .5)); g.halo = (760, 640, 700, 34)
    g.cam(1.08, CX + 20, CY + 60); g.ground()
    for q in range(3):                                  # Schaufenster
        X = 120 + q * 420; g.box(X, 600, 340, 560, 8, 3, 7, 110)
        g.push(X, 380, 0, .5); shirt(g, 0, 0, 1, v=40); g.pop()
    g.text("STORE", CX, 270, 74, 150)
    ph = t * 3.6; hop = abs(math.sin(ph * math.pi)) * 16
    f = fig(g, x, GY - hop, 1.2, walk=ph, mouth=1, look=(.7, -.2), wear='hoodie', hr=(120, 40 - 20 * math.sin(ph * 3.14)), tilt=6)
    bx, by = f['hr']; r = 12 * math.sin(ph * math.pi)
    g.push(bx, by, r); g.line([(-26, 60), (-26, 0, 0, 0), (26, 0, 26, 60)], 7); g.box(0, 130, 150, 150, 6, 240, 0); g.text("NEW", 0, 145, 46, 10); g.pop()
    for i in range(4): star(g, bx + 110 * math.cos(i * 1.7 + 1), by + 90 + 110 * math.sin(i * 1.7), 24 * max(0, math.sin(t * 6 + i * 1.6)))

MON = ["APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
def months(g, t, d, w):
    g.halo = (CX, 640, 760, 30); g.cam(lerp(1.0, 1.12, t / d), CX, CY - 40, lerp(-2, 1, t / d))
    n = c01(t / (d * .72)) * 8; i = int(min(8, n)); f = n - i
    g.line([(CX - 120, 330), (CX, 250), (CX + 120, 330)], 7, 170)
    def page(m, x, y, r, a=1):
        g.push(x, y, r); g.box(0, 0, 520, 600, 26, 5, 11, a=a); g.box(0, -235, 520, 130, 26, 255, 0, a=a); g.text(f"MONTH {max(1, MON.index(m))}", 0, -214, 60, 0, a)
        g.text(m, 0, 60, 190, a=a)
        for q in range(14): g.box(-198 + (q % 7) * 66, 150 + (q // 7) * 62, 34, 34, 7, None, 4, 120, a=a)
        g.pop()
    page(MON[min(8, i + 1)], CX, 640, 0)
    if i < 8: page(MON[i], CX + 900 * f ** 2.2 * (1 if i % 2 else -1), 640 - 160 * f + 900 * f ** 3, 40 * f * (1 if i % 2 else -1))
    g.push(CX + 250, 850, 0, 1); g.glow(0, 90, 240, 255, .3); shirt(g, 0, 0, .56, 0, tag=0); g.pop()
    g.pill("STILL THERE", CX - 210, 1010, c01((t - d * .62) / .22), 38)

def who(g, t, d, w):
    g.halo = (CX, 560, 800, 30); q = seg(t, 0, d, ss); g.cam(lerp(.95, 1.28, q), lerp(560, 500, q), lerp(CY, 640, q), lerp(2.5, -1.5, q)); g.ground()
    k = seg(t, .05, .5, out3)
    g.glow(700, 640, 420, 255, .22)
    fig(g, 700, GY, 1.32, dash=(26, 24, -t * 40), a=k * (.75 + .25 * math.sin(t * 5)), hl=(-86, 150), hr=(86, 150))
    g.push(700, 610 + 8 * wob(t, .5)); shirt(g, 0, -20, 1.02, 3 * wob(t, .6), tag=10 * wob(t, .9), hanger=False); g.pop()
    j = w(3); g.push(700, 545, 8 * wob(t, .7), back(seg(t, j, j + .25, c01))); g.text("?", 0, -4, 96) if t > j else None; g.pop()
    p = seg(t, w(5) - .1, w(5) + .3, out3)
    fig(g, 250, GY, 1.2, wear='hoodie', look=(.9, -.3), brow=-2, mouth=-.6, hr=(lerp(60, 150, p), lerp(170, -30, p)), hl=(-30, 150), br=1, tilt=lerp(0, 9, p), lean=lerp(0, 5, p))

def special(g, t, d, w):
    g.halo = (CX, 700, 760, 30); g.cam(lerp(1.05, 1.18, t / d), CX, CY + 20); g.ground()
    m = math.sin(t * 11); s = math.sin(t * 5.2)
    f = fig(g, 290, GY, 1.35, wear='hoodie', tilt=10 * s, lean=4 * s, look=(.5, -.5), brow=2, mouth=(12, 6 + 7 * abs(m)), hl=(-96, 40 + 40 * s), hr=(104, 10 - 50 * s), bl=-1, br=1)
    bubble(g, 745, 400, 420, 270, c01(t / .25), (-250, 225))
    if t > .12:
        g.push(745, 400, 4 * wob(t, 1.2)); j = w(4)
        if t < j: 
            for i in range(3): g.circ(-60 + i * 60, 10 - 16 * max(0, math.sin(t * 9 - i * .9)), 15, 255, 0)
        else:
            q = back(seg(t, j, j + .28, c01)); g.push(0, 0, 0, q); g.fill([(-30, 0), (-120, -70), (-120, 70)], 255, corner=14); g.fill([(30, 0), (120, -70), (120, 70)], 255, corner=14); g.box(0, 0, 56, 56, 14, 255, 0)
            g.line([(-16, 30), (-46, 104)], 16); g.line([(16, 30), (46, 104)], 16); g.pop()
            for i in range(6): star(g, 190 * math.cos(i * 1.05 + t), 110 * math.sin(i * 1.05 + t), 20 * max(0, math.sin(t * 7 + i * 2)))
        g.pop()

def bro(g, t, d, w):
    g.halo = (CX, 700, 600, 44); g.cam(lerp(3.6, 3.75, t / d), CX, 700); y = 700
    bk = .06 if .42 < t < .54 else (1 if t < .15 else .62)
    g.fill([(300, 960), (380, 830, 460, 815), (620, 815, 700, 830, 780, 960), (780, 1200), (300, 1200)], 74, w=6, lv=150)
    g.push(CX, y + 4, 0, 1.5); g.circ(0, 0, 56, 0, 9)
    for q in (-1, 1):
        g.oval(q * 19, 0, 7, 10 * bk + 1, 255, 0); g.line([(q * 32, -20 - 4 * (q > 0) * seg(t, .3, .5) * 2), (q * 9, -18 - 5 * (q > 0) * seg(t, .3, .5))], 5)
    g.line([(-13, 28), (13, 28)], 5); g.pop()

# ---------- Hoodie-Gag ----------
def cake(g, x, y, t, s=1):
    g.push(x, y, 0, s); g.box(0, -60, 260, 120, 14, 8, 9); g.box(0, -150, 180, 80, 14, 8, 9)
    g.line([(-128, -92), (-96, -60, -64, -92), (-32, -60, 0, -92), (32, -60, 64, -92), (96, -60, 128, -92)], 7)
    for i in range(3):
        X = -50 + i * 50; g.line([(X, -194), (X, -240)], 9, 220); f = 1 + .2 * math.sin(t * 21 + i); g.glow(X, -262, 60, 255, .5); g.oval(X, -262, 9, 17 * f, 255, 0)
    g.pop()

def bday(g, t, d, w):
    g.halo = (CX, 760, 760, 40); g.cam(lerp(1.18, 1.0, seg(t, 0, .5, out3)), CX, CY + 20); g.ground()
    for i in range(9):
        X = -40 + i * 145; g.fill([(X, 300 + 26 * math.sin(i)), (X + 90, 300 + 26 * math.sin(i)), (X + 45, 390 + 26 * math.sin(i) + 6 * wob(t, .8, i))], 255 if i % 2 else 110)
    g.line([(-90, 290), (540, 350, 1200, 280)], 6, 180)
    j = abs(math.sin(t * 7)) * 26
    fig(g, 230, GY - j, 1.0, hat=1, mouth=1, hl=(-80, -110), hr=(80, -110), bl=-1, br=1, flip=True); fig(g, 850, GY - (26 - j), 1.0, hat=1, mouth=1, hl=(-80, -110), hr=(80, -110), bl=-1, br=1, hair='pony')
    fig(g, CX, GY - 30, 1.3, hat=1, mouth=(14, 12), wear='hoodie', hl=(-70, 110), hr=(70, 110), look=(0, .8))
    table(g, CX, GY, 520, 190); cake(g, CX, GY - 196, t, .95); confetti(g, CX, 760, t - .05)

def bday2(g, t, d, w):
    g.halo = (CX, 760, 760, 40); q = seg(t, 0, .4, out3); g.cam(lerp(1.0, 2.15, q), CX, lerp(CY, 730, q)); g.ground()
    f = fig(g, CX, GY - 30, 1.3, hat=1, mouth=0, wear='hoodie', hl=(-88, 120), hr=(88, 120), look=(0, lerp(0, .9, seg(t, .2, .4))), brow=1)
    confetti(g, CX, 760, t + 1.1)
    g.pill("AGAIN", CX, 905, c01((t - w(3) - .1) / .2), 30, r=-6)

def resto(g, t):
    for x in (-80, 1160): g.line([(x, 260), (x, 1180)], 6, 60)
    for i in range(3): g.line([(180 + i * 360, 200), (180 + i * 360, 330)], 5, 110); g.fill([(130 + i * 360, 380), (180 + i * 360, 320), (230 + i * 360, 380)], 20, w=6, lv=140); g.beam(180 + i * 360, 380, 90, 180 + i * 360, 900, 420, .10)
def date(g, t, d, w):
    g.halo = (CX, 760, 700, 34); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 30); g.ground(); resto(g, t)
    chair(g, 215, GY, 1.0); chair(g, 865, GY, 1.0, True)
    fig(g, 235, GY - 0 + 40, 1.15, sit=True, wear='hoodie', fl=(92, 200), fr=(104, 196), kl=-1, kr=-1, look=(.8, 0), mouth=.8, hl=(90, 120), hr=(104, 118), crouch=30)
    fig(g, 845, GY + 40, 1.15, sit=True, flip=True, hair='pony', wear='dress', fl=(92, 200), fr=(104, 196), kl=-1, kr=-1, look=(.8, 0), mouth=.9, hl=(90, 120), hr=(74, 40 + 6 * wob(t, 1)), crouch=30)
    table(g, CX, GY, 330, 270); g.line([(CX, GY - 278), (CX, GY - 350)], 12, 220); g.glow(CX, GY - 376, 110, 255, .5); g.oval(CX, GY - 378, 11, 21 + 3 * math.sin(t * 19), 255, 0)
    for s in (-1, 1): g.line([(CX + s * 90 - 22, GY - 360), (CX + s * 90, GY - 312, CX + s * 90 + 22, GY - 360)], 6); g.line([(CX + s * 90, GY - 334), (CX + s * 90, GY - 284)], 6)
def date2(g, t, d, w):
    q = seg(t, 0, .22, out3); g.halo = (400, 760, 700, 40); g.cam(lerp(1.1, 2.3, q), lerp(CX, 330, q), lerp(CY, 800, q), -4 * q); g.ground(); chair(g, 215, GY)
    fig(g, 235, GY + 40, 1.15, sit=True, wear='hoodie', fl=(92, 200), fr=(104, 196), kl=-1, kr=-1, look=(lerp(.8, 0, q), .5 * q), mouth=-.4, hl=(90, 120), hr=(104, 118), crouch=30, brow=1)
    table(g, CX, GY, 330, 270); g.pill("AGAIN??", 470, 640, c01((t - .3) / .18), 32, r=8)

# ---------- raus, Spiegel, zurueck ----------
def takeout(g, t, d, w):
    g.halo = (CX, 560, 760, 36); g.cam(lerp(1.25, 1.1, t / d), CX, 640); rail(g, 330)
    for i, x in enumerate((60, 170, 280, 800, 910, 1020)): dark(g, x, 330, .95, 3 * wob(t, .8, i), 34)
    k = seg(t, d * .35, d, out3); y = 330 - 40 * math.sin(k * 3.1) + 190 * k; s = lerp(.95, 1.35, k); g.glow(CX, y + 260, 420, 255, .3)
    hx, hy = CX + 8, y - 6
    shirt(g, CX, y, s, swing(t - d * .4, 8, 1.3, 1.5) if t > d * .4 else 0, tag=14 * wob(t, 1.1))
    p = seg(t, 0, d * .33, out3); X = lerp(1300, hx, p); Y = lerp(900, hy, p)
    g.line([(1240, 1240), (lerp(1300, 1010, p), lerp(1100, 800, p)), (X + 14, Y + 10)], 52, 150, corner=60); g.line([(1240, 1240), (lerp(1300, 1010, p), lerp(1100, 800, p)), (X + 14, Y + 10)], 42, 74, corner=60)
    g.circ(X, Y, 30, 255, 0); 
    for q in range(3): g.line([(X - 8 + q * 14, Y + 12), (X - 20 + q * 14, Y + 32)], 10, 0)

def mirr(g, x, y, w_, h, sh=0): 
    g.box(x, y, w_ + 34, h + 34, 60, 0, 13); g.box(x, y, w_, h, 48, 10, 5, 130); 
def mirror1(g, t, d, w):
    g.halo = (CX, 600, 760, 30); g.cam(lerp(1.0, 1.16, seg(t, 0, d)), lerp(CX - 40, CX + 40, t / d), CY + 10); g.ground()
    mirr(g, 760, 720, 380, 860)
    k = seg(t, w(3) - .15 if d > 1 else .1, w(3) + .25, out3); sad = seg(t, d * .72, d * .9)
    def me(x, fl, a):
        f = fig(g, x, GY, 1.22, flip=fl, wear='hoodie', look=(.8, .2 + .5 * sad), mouth=lerp(.7, -.7, sad), brow=-1.5 * sad, tilt=-6 + 14 * sad, hl=(lerp(-40, 60, k), lerp(170, 8, k)), hr=(lerp(60, 104, k), lerp(170, 8, k)), bl=1, br=1, a=a)
        X = (f['hl'][0] + f['hr'][0]) / 2; g.push(X, f['hl'][1] - 24 + 8 * sad, swing(t - .4, 6 * (-1 if fl else 1)), .72 * (-1 if fl else 1), .72); oa = g.al; g.al *= a; g.glow(0, 230, 300, 255, .25); shirt(g, 0, 0, 1, tag=12 * wob(t, .9)); g.al = oa; g.pop()
    g.c.save(); R = __import__('skia').RRect.MakeRectXY(__import__('skia').Rect.MakeXYWH(570, 290, 380, 860), 48, 48); g.c.clipRRect(R, True); me(850, True, .62)
    g.line([(560, 700), (760, 280)], 40, 255, .07); g.line([(640, 740), (860, 280)], 14, 255, .07); g.c.restore()
    me(290, False, 1)

def putback(g, t, d, w):
    g.halo = (CX, 600, 760, 30); sl = w(5) if d > .9 else d * .6; g.cam(lerp(1.05, 1.0, t / d) + .05 * math.exp(-14 * max(0, t - sl)) * (t > sl), CX, CY); 
    g.box(CX, 720, 760, 960, 14, 4, 12); g.line([(180, 300), (900, 300)], 11, 170)
    k = seg(t, 0, sl * .6, out3)
    for i, x in enumerate((236, 312, 392, 690, 770, 846)): dark(g, x, 300, .74, 4 * wob(t, .8, i), 34)
    shirt(g, lerp(980, CX, k), lerp(430, 300, k), lerp(1.3, .95, k), lerp(-16, 0, k), tag=-20 * (1 - k), v=lerp(246, 170, k))
    o = 1 - seg(t, sl * .55, sl, in2)
    for s in (-1, 1):
        x0 = CX + s * 380; q = math.cos(o * 1.95); x1 = x0 - s * 378 * q; dy = 90 * math.sin(o * 1.95)
        g.fill([(x0, 240), (x1, 240 - dy), (x1, 1200 + dy), (x0, 1200)], 8, w=11, corner=4); g.circ(lerp(x0, x1, .86), 720, 12, 255, 0)
        if abs(q) > .1: g.fill([(lerp(x0, x1, .16), 320 - dy * .1), (lerp(x0, x1, .74), 320 - dy * .7), (lerp(x0, x1, .74), 1120 + dy * .7), (lerp(x0, x1, .16), 1120 + dy * .1)], None, w=5, lv=120)
    if t > sl:
        q = t - sl
        for i in range(10): X = CX + (i - 4.5) * 90; g.glow(X + (i - 4.5) * 90 * out3(q * 1.5), 1200 - 30 * out3(q * 2), 70, 255, .18 * (1 - c01(q * 1.6)))
        g.line([(CX, 260), (CX, 1180)], 5, 255, .7 * (1 - c01(q * 1.5)))

# ---------- fuer wen? ----------
def never(g, t, d, w):
    g.halo = (CX, 600, 600, 18); j = w(6) if d > w(6) else d * .7; k = seg(t, j - .15, d, in2); g.cam(lerp(1.25, 1.05, t / d), CX, 700)
    g.beam(CX, 120, 90, CX, 1240, 640, .22 * (1 - k)); g.oval(CX, 1160, 260, 30, None, 4, 160, .5 * (1 - k))
    g.push(CX, 420, 3 * wob(t, .5)); shirt(g, 0, 0, 1.25, 0, a=1 - k, tag=10 * wob(t, .7)); g.pop()
    r = np.random.RandomState(5)
    for i in range(170):                                # Hemd zerfaellt zu Funken
        x, y = r.uniform(-130, 130), r.uniform(110, 510); q = seg(t, j - .15 + r.uniform(0, .25), d + .25, out3)
        if q > 0: g.circ(CX + x + (x * 2.4 + 90 * math.sin(i)) * q, 420 + y - 260 * q * r.uniform(.4, 1.4), 5.5 * (1 - q) + 1, 255, 0, a=1 - .7 * q)

def somebody(g, t, d, w):
    g.halo = (CX, 640, 520, 50); g.cam(lerp(1.0, 1.35, seg(t, 0, d)), CX, lerp(CY + 40, 740, t / d))
    k = seg(t, 0, .5, out3); g.glow(CX, 760, 560, 255, .35 * k)
    g.fill([(CX - 150 * k, 420), (CX + 150 * k, 420), (CX + 150 * k, 1080), (CX - 150 * k, 1080)], 215, .9 * k + .1)
    g.fill([(CX - 150 * k, 1080), (CX + 150 * k, 1080), (CX + 430 * k, 1500), (CX - 430 * k, 1500)], 255, .13)
    g.box(CX, 750, 330, 680, 6, None, 11)
    oa = g.al; g.push(CX, 1078); g.fill([(-34, 0), (-40, -330), (40, -330), (34, 0)], 0, a=k, corner=20); g.circ(0, -390, 50, 0, 0, a=k)
    g.line([(-34, -310), (-78, -160)], 20, 0, k); g.line([(34, -310), (78, -160)], 20, 0, k); g.pop()
    g.text("?", CX, 712, 74, 255, seg(t, w(4), w(4) + .2) if d > w(4) else 0)
    f = fig(g, 215, 1200, 1.0, look=(.9, -.6), wear='hoodie', tilt=8, shadow=False)

def ideal_me(g, x, y, s, t, **k): g.glow(x, y - 330 * s, 330 * s, 255, .20); return fig(g, x, y, s, dash=(24, 20, -t * 50), shadow=False, **k)
def ideal1(g, t, d, w):
    g.halo = (CX, 700, 720, 34); g.cam(lerp(1.02, 1.12, t / d), CX, CY + 40, -1.5); g.ground()
    g.box(CX + 130, GY - 22, 260, 44, 14, 8, 9); g.circ(CX + 130, GY - 24, 15, 255, 0)
    k = back(seg(t, .1, .45, c01)); a = lerp(80, -60, seg(t, w(3), w(3) + .5, out3))
    g.push(CX + 130, 420, 0, 1); g.arc(0, 0, 120, 180, 180, 10); 
    for i in range(7): q = math.radians(180 + i * 30); g.line([(100 * math.cos(q), 100 * math.sin(q)), (118 * math.cos(q), 118 * math.sin(q))], 6)
    q = math.radians(a - 90); g.line([(0, 0), (86 * math.cos(q), 86 * math.sin(q))], 9); g.circ(0, 0, 12, 255, 0); g.pop()
    ideal_me(g, CX + 130, GY - 46, 1.12, t, hl=(-74, 96), hr=(74, 96), bl=1, br=-1, a=k)
    fig(g, 190, GY, 1.0, wear='hoodie', look=(.9, -.4), mouth=-.4)
def ideal2(g, t, d, w):
    g.halo = (CX, 600, 720, 34); g.cam(lerp(1.12, 1.02, t / d), CX, CY + 40, 1.5); g.ground()
    for i in range(4): g.box(210 + i * 220, 560, 170, 420, 4, 4, 6, 110); g.line([(130 + i * 220, 700), (190 + i * 220, 560 + 40 * (i % 2)), (290 + i * 220, 700)], 5, 80)
    ideal_me(g, CX + 40, GY, 1.2, t, hl=(-84, 30), hr=(86, 20), bl=-1, br=1)
    g.box(CX + 40, GY - 130, 520, 260, 10, 5, 11); g.text("CEO", CX + 40, GY - 110, 80, 255, seg(t, w(5), w(5) + .15) if d > w(5) else 0)
    g.pill("HIRED", CX + 250, 540, c01((t - w(5)) / .2), 46, r=10)
def ideal3(g, t, d, w):
    g.halo = (CX, 560, 760, 46); z = seg(t, 0, d); g.cam(lerp(1.15, 1.0, z), CX, lerp(CY + 60, CY, z)); g.ground()
    for i, (x, h) in enumerate(((CX - 250, 130), (CX, 240), (CX + 250, 90))): g.box(x, GY - h / 2, 240, h, 6, 6, 9); g.text(str((2, 1, 3)[i]), x, GY - h / 2 + 30, 80)
    f = ideal_me(g, CX, GY - 246, 1.08, t, hl=(-120, -70), hr=(120, -70), bl=-1, br=1, fl=0, fru=70, fr=10, tilt=5 * wob(t, .6))
    j = w(5) if d > w(5) else d * .5
    for i in range(5):                                  # jongliert alles
        q = t * 3.2 + i * 1.257; X = CX + 210 * math.cos(q); Y = 470 - abs(math.sin(q)) * 190; g.push(X, Y, q * 60)
        [lambda: g.box(0, 0, 62, 50, 8, 0, 8), lambda: g.circ(0, 0, 28, 0, 8), lambda: star(g, 0, 0, 44), lambda: g.fill([(0, 26), (-34, -8, -18, -30), (0, -18), (18, -30, 34, -8, 0, 26)], 255), lambda: g.text("$", 0, 24, 66)][i](); g.pop()

def wait(g, t, d, w):
    g.halo = (CX, 700, 700, 26); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 40); g.ground()
    g.box(CX, GY - 120, 560, 18, 6, 0, 9); g.line([(300, GY - 112), (300, GY)], 11); g.line([(780, GY - 112), (780, GY)], 11)
    clock(g, CX, 440, 130, 2 + t * 6)
    fig(g, 400, GY + 62, 1.2, sit=True, wear='hoodie', fl=(60, 212 - 222 + 160), fr=(86, 150), kl=-1, kr=-1, hl=(56, 150), hr=(74, 146), look=(.9, .1 + .4 * math.sin(t * 2)), mouth=-.3, crouch=30, lean=6)
    fig(g, 670, GY + 62, 1.2, sit=True, dash=(20, 22, -t * 30), a=.45, fl=(60, 150), fr=(86, 150), kl=-1, kr=-1, hl=(56, 150), hr=(74, 146), crouch=30)

def leftovers(g, t, d, w):
    g.halo = (CX, 700, 700, 30); j = w(4) if d > w(4) else d * .6; k = seg(t, j - .25, j + .3); g.cam(lerp(1.0, 1.55, k), lerp(CX, 270, k), lerp(CY + 40, 890, k)); g.ground()
    table(g, CX, GY, 1000, 250)
    g.beam(790, 200, 120, 790, 960, 420, .28); ideal_me(g, 800, GY - 60, 1.12, t, hl=(-90, 90), hr=(90, 90)); 
    g.line([(660, 924), (940, 924)], 10); g.push(800, 918, 0, 1); q = seg(t, .1, .5, out3)
    g.line([(-70, -8), (-60, -64, 0, -68), (60, -64, 70, -8)], 9); g.push(0, -20 - 150 * q, 14 * q); g.fill([(-120, 0), (-116, -118, 0, -122), (116, -118, 120, 0)], 12, w=9); g.circ(0, -136, 13, 255, 0); g.pop(); g.pop()
    fig(g, 240, GY - 40, 1.0, wear='hoodie', look=(lerp(.9, .1, k), .4), mouth=-.8, brow=-1.5, hl=(-40, 110), hr=(50, 112), tilt=8 * k)
    g.box(255, 900, 170, 54, 10, 14, 8); g.line([(166, 872), (344, 872)], 9, 200); g.line([(200, 900), (230, 890), (262, 906), (300, 892)], 6, 170)
    g.pill("DAY 3", 262, 800, c01((t - j) / .2), 30, r=-5)

# ---------- Oma ----------
def cabinet(g, x, y, gl=1., open_=0., t=0, v=255):
    g.box(x, y, 620, 860, 16, 5, 12); g.fill([(x - 340, y - 430), (x, y - 540, x + 340, y - 430)], 5, w=12); g.box(x, y + 330, 620, 200, 10, 5, 9)
    g.line([(x, y + 235), (x, y + 425)], 7); g.circ(x - 30, y + 330, 10, 255, 0); g.circ(x + 30, y + 330, 10, 255, 0)
    for r in range(3):
        Y = y - 400 + 205 * (r + 1); g.line([(x - 290, Y), (x + 290, Y)], 8, 190)
        for i in range(3): plate(g, x - 190 + i * 190, Y - 84, 78, None if gl <= 0 else (gl * 1.6 - .2 * (r + i)) if 0 < gl * 1.6 - .2 * (r + i) < 1 else None)
    if not open_: g.line([(x, y - 420), (x, y + 225)], 8); g.box(x, y - 100, 600, 640, 8, None, 6, 150)

def knowwho(g, t, d, w):
    g.halo = (CX, 700, 520, 16); g.dust = .6; g.cam(lerp(1.0, 1.14, ss(t / d)), CX, CY)
    fig(g, 300, GY, 1.05, wear='hoodie', look=(.9, -.1), armsback=False, hl=(-20, 160), hr=(30, 160)); g.ground(a=.25)
    k = seg(t, .3, d, ss); g.push(760, 0); g.beam(0, 200, 80, 0, 1200, 420, .16 * k); g.pop(); fig(g, 760, GY, 1.0, hair='bun', wear='dress', a=.12 + .3 * k, eyes=False, hl=(-26, 120), hr=(26, 120), v=200)

def grandma(g, t, d, w):
    g.halo = (CX, 640, 620, 46); g.cam(lerp(1.5, 1.72, ss(t / max(d, .8))), CX, 660); q = seg(t, .05, .5)
    fig(g, CX, GY + 30, 1.4, hair='bun', wear='dress', look=(lerp(-1, 0, q), 0), tilt=lerp(-10, 3, q), mouth=1.1 * q, hl=(-14, 104), hr=(14, 104), brow=1)
    for i in range(5): star(g, CX + 230 * math.cos(i * 1.3 + 3.4), 560 + 170 * math.sin(i * 1.3 + 3.4), 14 * max(0, math.sin(t * 3 + i)))

def plates(g, t, d, w):
    g.halo = (CX, 640, 760, 36); g.cam(lerp(1.25, 1.02, ss(t / d)), CX, lerp(600, CY - 30, ss(t / d))); g.glow(CX, 600, 560, 255, .15); cabinet(g, CX, 720, t / max(d, .6) + .05)

def glass(g, t, d, w):                                   # Blick aus dem Schrank: Hand + Nase am Glas
    g.halo = (CX, 700, 700, 20); g.cam(lerp(1.05, 1.15, t / d), CX, CY + 20); k = seg(t, 0, .3, out3)
    f = fig(g, CX, 1330, 1.7, hair='kid', look=(0, .5), mouth=(14, 15), hl=(-120, 10), hr=(120, 10), bl=-1, br=1, brow=1.5, shadow=False)
    for h in (f['hl'], f['hr']): 
        g.circ(h[0], h[1], 34 * k, 255, 0)
        for i in range(5): q = math.radians(-160 + i * 35); g.line([h, (h[0] + 66 * k * math.cos(q), h[1] + 66 * k * math.sin(q))], 17)
    g.glow(CX, f['head'][1] + 60, 130, 255, .16 * abs(math.sin(t * 3)))
    for s, r in ((-1, 210), (1, 210)): plate(g, CX + s * 430, 1130, r, (t / d) if s < 0 else (t / d - .2))
    g.line([(-100, 1330), (1200, 1330)], 12, 200); g.line([(-60, 900), (460, 200)], 60, 255, .06); g.line([(80, 960), (640, 200)], 18, 255, .06)

def donttouch(g, t, d, w):
    g.halo = (CX, 700, 760, 34); j = w(3) if d > w(3) else d * .5; k = seg(t, j - .2, j + .4); g.cam(lerp(1.02, 1.3, k), lerp(CX, 640, k), lerp(CY + 20, 720, k)); g.ground()
    g.push(150, 740, 0, .62); cabinet(g, 0, 0, 0); g.pop()
    wg = math.sin(t * 13) * 26 * (1 - seg(t, j, j + .5)); s = seg(t, .05, .35, out3)
    fig(g, 385, GY, .78, hair='kid', look=(.8, -.7), mouth=-.6, brow=-2, hl=(lerp(-120, -20, s), lerp(-30, 120, s)), hr=(30, 140), tilt=6)
    fig(g, 720, GY, 1.25, flip=True, hair='bun', wear='dress', look=(.7, .6 - .7 * k), tilt=6 - 8 * k, mouth=(10, 5 + 5 * abs(math.sin(t * 12))), brow=2 * (1 - k), hl=(-60, 80), hr=(lerp(96 + wg, 60, k), lerp(-46 - abs(wg) * .3, 60, k)), br=1, bl=1)
    if k > 0:
        for i in range(4): star(g, 700 + 200 * math.cos(i * 1.5 + 3.6), 540 + 150 * math.sin(i * 1.5 + 3.6), 26 * k * max(0, math.sin(t * 5 + i * 1.4)))

def keyturn(g, t, d, w):
    g.halo = (CX, 700, 500, 26); g.dust = 1.; j = w(7) if d > w(7) else d * .7; q = seg(t, j - .75, j - .15); o = seg(t, j, d + .2, ss)
    g.cam(lerp(1.15, 1.3, t / d), CX, CY)
    g.fill([(CX + 6, 0), (1400, 0), (1400, 1700), (CX + 6, 1700)], 6, w=10); g.fill([(CX - 6, 0), (-400, 0), (-400, 1700), (CX - 6, 1700)], 6, w=10)
    if o > 0: g.fill([(CX - 6 - 300 * o, 0), (CX + 6, 0), (CX + 6, 1700), (CX - 6 - 300 * o, 1700)], 235); g.glow(CX - 100 * o, 700, 700, 255, .5 * o)
    X = CX - 110 - 290 * o; g.box(X, 720, 104, 210, 50, 10, 9); g.push(X, 700, 90 * q); g.circ(0, 0, 18, 0, 7); g.line([(0, 0), (0, 120)], 15); g.circ(0, 168, 48, 0, 14); g.line([(0, 118), (0, 118)], 26); g.pop()
    g.line([(X + 30, 1500), (X + 10, 1130), (X - 168 * math.sin(math.radians(90 * q)) , 700 + 200 * math.cos(math.radians(90 * q)) + 30)], 17, corner=80); g.circ(X - 168 * math.sin(math.radians(90 * q)), 700 + 190 * math.cos(math.radians(90 * q)) + 14, 25, 255, 0)

def packing(g, t, d, w):
    g.halo = (CX, 560, 700, 24); g.dust = 1.; g.cam(lerp(1.0, 1.16, ss(t / d)), lerp(CX - 50, CX + 50, ss(t / d)), CY + 20); g.ground()
    g.box(CX + 40, 520, 300, 360, 6, 10, 9); g.line([(CX + 40, 340), (CX + 40, 700)], 6, 170); g.line([(CX - 110, 520), (CX + 190, 520)], 6, 170); g.beam(CX + 40, 540, 280, CX - 110, 1200, 620, .20)
    for X, Y, W_ in ((900, 470, 170), (180, 450, 130)): g.box(X, Y, W_, W_ * 1.2, 4, 5, 4, 70)      # helle Stellen, wo Bilder hingen
    g.push(560, GY); g.fill([(-110, 0), (-120, -170), (-90, -190, -80, -170), (-80, -300), (-70, -350, 0, -350), (70, -350, 80, -300), (80, -170), (90, -190, 120, -170), (110, 0)], 6, w=10, corner=16); g.line([(-80, -110), (80, -110)], 8); g.pop()    # leerer Sessel
    box3(g, 170, GY, 220, 170, "KITCHEN"); box3(g, 190, GY - 176, 170, 130, "BOOKS"); box3(g, 960, GY, 240, 190, "FRAGILE")
    q = t * .9; x = lerp(860, 735, seg(t, 0, d)); f = fig(g, x, GY, 1.05, flip=True, walk=q, look=(.4, .7), mouth=-.5, hl=(76, 80), hr=(96, 80)); box3(g, (f['hl'][0] + f['hr'][0]) / 2 - 22, f['hl'][1] + 8, 150, 120)
    fig(g, 365, GY, 1.0, hair='pony', look=(.7, .5), mouth=-.6, tilt=10, hl=(40, 96), hr=(56, 90), lean=4); plate(g, 422, 846, 44)

def perfect(g, t, d, w):
    g.halo = (CX, 640, 620, 40); g.cam(lerp(1.05, 1.13, t / d), CX, CY); k = seg(t, 0, .5, out3)
    y = 680 - 20 * k
    for s in (-1, 1): g.fill([(CX + s * 20, 1010), (CX + s * lerp(120, 430, k), lerp(420, 700, k)), (CX + s * lerp(250, 520, k), lerp(560, 1010, k)), (CX + s * 260, 1120)], 40, w=6, lv=130, corner=10)   # Papier faltet auf
    plate(g, CX, y, 270, seg(t, .35, .95, lambda q: c01(q)) if t > .35 else None); 
    for s in (-1, 1): g.line([(CX + s * 640, 1420), (CX + s * 420, 1080), (CX + s * 262, 770)], 26, corner=70); g.circ(CX + s * 258, 762, 36, 255, 0)

def scratch(g, t, d, w):
    g.halo = (CX, 760, 700, 34); a = 20 * t; g.cam(lerp(1.0, 1.08, t / d), CX, CY); g.push(300, 1130, a); plate(g, 0, 0, 720); g.pop()
    q = c01((t - .15) / .7); X, Y = 300 + 580 * math.cos(-1.4 + 1.1 * q), 1130 + 580 * math.sin(-1.4 + 1.1 * q)    # Lupe
    g.push(X, Y); g.line([(106, 106), (230, 230)], 34, 200); g.circ(0, 0, 150, 6, 20); g.circ(0, 0, 110, None, 4, 90); star(g, -46, -46, 40 * math.sin(math.pi * c01(q * 1.6 - .3))); g.text("0", 0, 44, 120, 255, seg(t, .35, .5)); g.pop()

def dinner(g, t, d, w):
    g.halo = (CX, 600, 520, 22); g.dust = 1.2; g.cam(lerp(1.22, 1.0, ss(t / (d + .1))), CX, lerp(CY + 90, CY + 20, ss(t / d))); g.ground(a=.3)
    g.line([(CX, 60), (CX, 330)], 5, 130); g.fill([(CX - 90, 400), (CX - 40, 330), (CX + 40, 330), (CX + 90, 400)], 12, w=8); g.beam(CX, 402, 170, CX, 1180, 760, .28)
    for x, f in ((190, 0), (890, 1)): chair(g, x, GY, .95, bool(f), 170)
    table(g, CX, GY, 620, 250); g.oval(CX, GY - 262, 92, 16, 10, 8); g.oval(CX, GY - 264, 54, 8, None, 4, 190)
    for s in (-1, 1): g.line([(CX + s * 140, GY - 262), (CX + s * 200, GY - 262)], 7, 200)

# ---------- Mitgefuehl ----------
def listen(g, t, d, w):
    g.halo = (CX, 660, 640, 34); z = seg(t, w(1) - .2, d); g.cam(lerp(1.75, 1.12, z), lerp(500, CX, z), lerp(660, CY + 30, z)); g.ground()
    g.box(CX + 60, GY - 90, 760, 90, 24, 8, 10); g.line([(210, GY - 50), (210, GY)], 11); g.line([(960, GY - 50), (960, GY)], 11); g.line([(966, GY - 300), (966, GY - 60)], 13)
    g.box(860, 520, 210, 250, 4, 6, 7, 150); g.circ(890, 470, 24, 230, 0); g.beam(860, 640, 200, 700, 1150, 420, .1)
    fig(g, 500, GY + 90, 1.3, sit=True, wear='hoodie', fl=(56, 154), fr=(84, 154), kl=-1, kr=-1, hl=(58, 146), hr=(74, 140), look=(.15, .3), tilt=8, mouth=-.5, brow=-2, lean=8, crouch=30)

def earned(g, t, d, w):
    g.halo = (CX, 420, 620, 40); g.cam(lerp(1.12, .98, t / d), CX, lerp(CY + 60, CY, t / d))
    pts = [(120, GY)]
    for i in range(6): pts += [(120 + i * 150, GY - i * 118), (270 + i * 150, GY - i * 118)]
    g.line([(-200, GY)] + pts, 11); g.glow(840, 330, 330, 255, .35); shirt(g, 855, 210, .8, 4 * wob(t, .6), tag=12 * wob(t, .8))
    k = math.sin(t * 6) * 10; j = max(0, math.sin(t * 5)) * 22
    fig(g, 210, GY - j, .92, wear='hoodie', look=(.8, -.9), hl=(50, -140 - k), hr=(100, -150 + k), bl=1, br=1, tilt=12, mouth=-.5, brow=-2)

def tuesday(g, t, d, w):
    g.halo = (CX, 640, 760, 32); j = w(4) if d > w(4) else d * .5; g.cam(lerp(1.0, 1.12, t / d), CX, CY - 20, -2)
    g.box(CX, 660, 860, 640, 30, 5, 11); g.line([(110, 440), (970, 440)], 9)
    for i, n in enumerate("MTWTFSS"): g.text(n, 171 + i * 123, 410, 56, 200)
    for i in range(1, 7): g.line([(110 + i * 123, 440), (110 + i * 123, 980)], 4, 90)
    for i in (1, 2, 3): g.line([(110, 440 + i * 135), (970, 440 + i * 135)], 4, 90)
    k = seg(t, j - .1, j + .2, c01); g.glow(294, 640, 220, 255, .4 * k)
    if k > 0: g.push(294, 642, -4, back(k) * 1.0); g.box(0, 0, 150, 160, 18, 250, 0); g.text("TUE", 0, 22, 62, 0); g.pop()
    q = seg(t, .1, .35, c01); g.push(720, 700, 6 * wob(t, .8), back(q)); g.fill([(-86, -120), (86, -120), (80, 20, 0, 40), (-80, 20, -86, -120)], 14, w=11); g.arc(-90, -70, 44, 60, 210, 11); g.arc(90, -70, 44, -90, 210, 11); g.line([(0, 40), (0, 100)], 16); g.line([(-70, 106), (70, 106)], 18); g.pop()
    x = seg(t, j - .05, j + .2); g.line([(590, 550), (850, 860)], 26, 0, k=x); g.line([(590, 550), (850, 860)], 16, k=x); x = seg(t, j + .12, j + .35); g.line([(850, 550), (590, 860)], 26, 0, k=x); g.line([(850, 550), (590, 860)], 16, k=x)

def getone(g, t, d, w):
    g.halo = (CX, 420, 760, 60); g.cam(lerp(1.0, 1.1, t / d), CX, CY + 20); g.ground(); k = seg(t, 0, d * .62, in2)
    s = seg(t, 0, d); 
    for i in range(14): q = math.radians(-180 + i * 13.8); g.line([(CX + 300 * math.cos(q), GY + 300 * math.sin(q)), (CX + (380 + 60 * math.sin(t * 5 + i)) * math.cos(q), GY + (380 + 60 * math.sin(t * 5 + i)) * math.sin(q))], 8, 120, s)
    g.arc(CX, GY, 260, 180, 180, 8, 140, s)
    y = lerp(100, 640, k); c = t > d * .62; b = swing(t - d * .62, 16, 2.4, 4) if c else 0
    f = fig(g, CX, GY, 1.25, wear='hoodie', look=(0, lerp(-1, -.3, k)), mouth=1.1 if c else (10, 8), hl=(-74, lerp(-120, -168, k) + b), hr=(74, lerp(-120, -168, k) + b), bl=-1, br=1, crouch=max(0, b))
    y = min(y, f['hl'][1] - 88); g.glow(CX, y, 240, 255, .4); g.push(CX, y, 200 * (1 - k) * .1); g.box(0, 0, 180, 170, 22, 250, 0); g.text("TUE", 0, 26, 72, 0); g.pop()

# ---------- Anziehen + Supermarkt ----------
def puton(g, t, d, w):
    j = w(4) if d > w(4) else d * .6; g.halo = (CX, 700, 760, 34); k = seg(t, j - .35, j + .1, ss); z = back(seg(t, j - .1, j + .25, c01)) if t > j - .1 else 0
    g.cam(lerp(1.0, 1.35, z), CX, lerp(CY + 20, 740, z)); g.ground(); 
    if t < j - .05:
        q = seg(t, .1, j - .3); fig(g, CX, GY, 1.3, look=(0, -.8), hl=(-lerp(60, 70, q), lerp(150, -150, q)), hr=(lerp(60, 70, q), lerp(150, -150, q)), bl=-1, br=1, mouth=.6)
        y = lerp(40, 560, k); g.glow(CX, y + 200, 320, 255, .3); shirt(g, CX, y, lerp(.9, 1.05, k), 0, hanger=False, tag=14 * wob(t, 1))
    else:
        g.glow(CX, 760, 460, 255, .35 * math.exp(-2 * (t - j)) + .12)
        fig(g, CX, GY, 1.3, wear='shirt', look=(.2, 0), mouth=1.2, brow=1, hl=(-78, 84), hr=(78, 84), tag=swing(t - j, 40, 1.6, 1.2), tilt=swing(t - j, 8, 1.4, 2))
        for i in range(12): q = c01((t - j + .05) / .5); a = i * .5236; star(g, CX + (180 + 260 * out3(q)) * math.cos(a), 740 + (180 + 260 * out3(q)) * math.sin(a), 34 * math.sin(math.pi * q))

def milk_s(g, t, d, w):
    g.halo = (CX, 700, 760, 40); g.cam(1.1, CX, CY + 20); g.ground(); k = seg(t, 0, .22, in2); y = lerp(-200, GY, k); s = 1 + .16 * (swing(t - .22, 1, 3, 6) if t > .22 else 0)
    g.push(CX, y, 5 * (swing(t - .22, 1, 2, 4) if t > .22 else 0), 3.6 / s, 3.6 * s if t > .22 else 3.6); milk(g, 0, 0); g.pop()
    if t > .22:
        for i in range(8): g.glow(CX + (i - 3.5) * (110 + 260 * out3(t - .22)), GY, 90, 255, .2 * (1 - c01((t - .22) * 1.6)))
    g.pill("$4.19", CX + 330, 560, c01((t - .35) / .2), 44, r=9)

def aisle(g, t, d, w):
    x = lerp(120, 660, t / d); g.halo = (x, 700, 760, 40); g.cam(lerp(1.0, 1.12, t / d), lerp(CX - 60, CX + 70, t / d), CY + 40); g.ground()
    for i in range(6):                                   # Gefrierschraenke
        X = -130 + i * 270; g.box(X, 720, 250, 760, 8, 5, 8, 150); g.glow(X, 620, 260, 255, .10)
        for r in range(4):
            g.line([(X - 110, 540 + r * 150), (X + 110, 540 + r * 150)], 5, 110)
            for q in range(3): g.box(X - 70 + q * 70, 500 + r * 150, 50, 62, 6, 20 + 20 * ((q + r + i) % 3), 4, 110)
        g.line([(X + 96, 620), (X + 96, 820)], 8, 170)
    g.text("FROZEN", CX, 290, 84, 235)
    fig(g, 960, GY, 1.0, flip=True, wear='hoodie', look=(.9, 0), mouth=(9, 12), brow=1.5, hl=(-20, 160), hr=(40, 160)); fig(g, 60, GY, .95, wear='hoodie', hair='cap', look=(.9, 0), mouth=(9, 11), brow=1.5)
    ph = t * 2.5; f = fig(g, x, GY, 1.22, wear='shirt', walk=ph, look=(.3, -.5), mouth=1.2, hl=(86, 100), hr=(104, 98), tilt=-6 + 3 * math.sin(ph * 6.28), tag=26 * math.sin(ph * 3.14 - .8), noise=0)
    cx, cy = f['hr']; g.line([(cx, cy), (cx + 30, cy + 26), (cx + 56, GY - 84), (cx + 240, GY - 84), (cx + 270, cy + 30), (cx + 34, cy + 30)], 8, corner=6)
    for i in range(1, 4): g.line([(cx + 34 + i * 58, cy + 30), (cx + 56 + i * 46, GY - 84)], 4, 170)
    milk(g, cx + 140, GY - 88, .62, 3 * math.sin(t * 14)); g.line([(cx + 56, GY - 84), (cx + 50, GY - 38), (cx + 240, GY - 38)], 8); 
    for q in (70, 226): g.circ(cx + q, GY - 18, 17, 0, 8)
    for i in range(7): star(g, x + 200 * math.cos(i * .9 + 2.6), 640 + 220 * math.sin(i * .9 + 2.6), 26 * max(0, math.sin(t * 6 + i * 1.8)))

# ---------- Aufloesung ----------
def person(g, t, d, w):
    g.halo = (CX, 640, 700, 26); q = ss(t / d); g.cam(lerp(1.0, 1.42, q), CX, lerp(CY + 60, 640, q)); g.ground(a=.3)
    g.glow(CX, 640, 460, 255, .22 + .06 * math.sin(t * 3))
    f = ideal_me(g, CX, GY, 1.3, t, hl=(-78, 84), hr=(78, 84)); g.push(CX, 588); shirt(g, 0, 0, .98, 2 * wob(t, .5), hanger=False, dash=(18, 16, t * 40)); g.pop()
    g.text("?", CX, f['head'][1] + 34, 92, 255, 1)

def late(g, t, d, w):
    g.halo = (CX, 640, 700, 36); j = w(2) if d > w(2) else d * .5; k = seg(t, j - .05, j + .2, c01); g.cam(lerp(1.1, 1.2, t / d) + (.05 * math.exp(-9 * (t - j)) if t > j else 0), CX, 700)
    clock(g, CX, 690, 330, 11 + min(t, j) * 1.4)
    if k > 0:                                            # Riss + Zeiger bleiben stehen
        for q, l in ((-.6, 300), (.9, 260), (2.4, 280), (3.9, 310)): g.line([(CX, 690), (CX + l * .5 * math.cos(q + .15), 690 + l * .5 * math.sin(q + .15)), (CX + l * math.cos(q), 690 + l * math.sin(q))], 7, k=out3(k))
        for i in range(8): a = i * .785 + .3; q = c01((t - j) / .6); g.fill([(CX + (150 + 420 * q) * math.cos(a) - 18, 690 + (150 + 420 * q) * math.sin(a)), (CX + (150 + 420 * q) * math.cos(a) + 18, 690 + (150 + 420 * q) * math.sin(a) + 8), (CX + (150 + 420 * q) * math.cos(a), 690 + (150 + 420 * q) * math.sin(a) + 34)], 230, 1 - q)

def mirror2(g, t, d, w):
    import skia
    j = w(3) if d > w(3) else d * .5; k = seg(t, j - .1, j + .45); g.halo = (720, 660, 760, 26 + 34 * k); g.cam(lerp(1.0, 1.22, ss(t / d)), lerp(CX, 640, ss(t / d)), CY); g.ground()
    g.glow(760, 700, 560, 255, .34 * k); mirr(g, 760, 720, 400, 880)
    P = dict(tilt=-4, look=(.8, 0), hl=(-30, 150), hr=(lerp(40, 118, seg(t, .1, .7)), lerp(160, 20, seg(t, .1, .7))), br=1)
    g.c.save(); g.c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(560, 280, 400, 880), 48, 48), True)
    if k < 1: fig(g, 800, GY, 1.25, flip=True, dash=(24, 20, -t * 50), a=1 - k, **P)
    if k > 0: fig(g, 800, GY, 1.25, flip=True, wear='shirt', a=k, mouth=1.1 * k, brow=1, tag=-6 * wob(t, .8), **P)
    X = lerp(420, 1150, c01((t - j) / .8)); g.line([(X - 120, 1200), (X + 120, 240)], 60, 255, .22 * k); g.c.restore()
    fig(g, 270, GY, 1.25, wear='shirt', mouth=lerp(-.2, 1.1, k), brow=1, tag=6 * wob(t, .8), **P)
    for i in range(8): q = c01((t - j - i * .03) / .7); star(g, 760 + (200 + 130 * q) * math.cos(i * .785), 700 + (360 + 130 * q) * math.sin(i * .785), 30 * math.sin(math.pi * q))

def cut(g, t, d, w):
    j = w(3); a = max(0, j)                               # "tag" -> Schnitt
    g.halo = (CX, 560, 760, 44); z = seg(t, 0, j, ss); T = max(0, t - j)
    g.cam(lerp(1.0, 1.12, z) + (.09 * math.exp(-10 * T) if T else 0), CX, lerp(CY - 20, CY + 60 * min(1, T * 2), 1))
    g.fill([(-100, -300), (420, -300), (560, 60, 610, 300), (420, 330, 210, 340), (120, 100, 60, -40)], 240); g.line([(250, 322), (420, 316, 590, 276)], 6, 120); g.line([(246, 296), (420, 288, 584, 250)], 5, 150)
    an = 5 * wob(t, .7)
    if not T: price_tag(g, 470, 306, 3.0, an, "$60")
    else:
        g.line([(470, 306), (462, 350, 474 + swing(T, 14, 3, 3), 396)], 14, 255)
        y = 306 + 1500 * T * T; g.push(470 + 40 * T, y, an + 130 * T); g.push(0, 0, 0, 3.0); price_tag(g, 0, 0, 1, 0, "$60"); g.pop(); g.pop()
    o = 26 * (1 - seg(t, j - .1, j, in2)) * (seg(t, .05, .35, out3)) + swing(T, 8, 2, 5) * (T > 0); X = lerp(1250, 500, seg(t, 0, max(.2, j - .12), out3)) + 260 * seg(T, .25, .7)
    for s in (-1, 1): 
        g.push(X + 210, 416, s * o); g.fill([(0, -13 * s), (-250, 2 * s), (-250, 5 * s), (0, 15 * s)], 235, corner=3); g.line([(0, 0), (120, 34 * s)], 20); g.oval(182, 62 * s, 74, 46, None, 18); g.pop()
    g.circ(X + 210, 416, 12, 0, 6)
    if T:
        for i in range(12): q = c01(T / .45); b = i * .5236; r0 = 60 + 380 * out3(q); g.line([(470 + r0 * math.cos(b), 416 + r0 * math.sin(b)), (470 + (r0 + 90 * (1 - q)) * math.cos(b), 416 + (r0 + 90 * (1 - q)) * math.sin(b))], 10, 255, 1 - q)

SZENEN = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__code__', None) and v.__code__.co_varnames[:4] == ('g', 't', 'd', 'w')}
SZENEN['milk'] = milk_s
WEICH = {"knowwho": .35, "grandma": .2, "packing": .3, "perfect": .2, "dinner": .3, "listen": .3, "person": .25}   # Ueberblendung statt Hardcut
WISCH = {"bday", "date", "aisle", "tuesday", "takeout", "ideal2", "ideal3"}                          # Wisch mit Bewegungsunschaerfe
RUHIG = {"knowwho", "grandma", "plates", "glass", "keyturn", "packing", "perfect", "scratch", "dinner", "listen"}
