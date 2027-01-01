"""Leucht-2D: weiss leuchtende Strichfiguren auf Schwarz (Produktionsstandard Motivation).
Zeichnet mit Skia, Glow mit OpenCV. Welt = Pixel 1080x1920, y nach unten. Alles reine Funktionen der Zeit."""
import math, numpy as np, cv2, skia

W, H = 1080, 1920
CX, CY = 540, 760          # Bildmitte der Handlung (unten stehen die Untertitel)
GY = 1180                  # Boden
FD = "/usr/share/fonts/opentype/inter/"
TF = {k: skia.Typeface.MakeFromFile(FD + f) for k, f in
      dict(black="Inter-Black.otf", xb="Inter-ExtraBold.otf", bold="Inter-Bold.otf").items()}

# ---------- Zeit ----------
def c01(x): return 0. if x < 0 else 1. if x > 1 else x
def lerp(a, b, k): return a + (b - a) * k
def ss(x): x = c01(x); return x * x * (3 - 2 * x)
def out3(x): x = c01(x); return 1 - (1 - x) ** 3
def in2(x): x = c01(x); return x * x
def back(x, o=1.7): x = c01(x) - 1; return x * x * ((o + 1) * x + o) + 1
def seg(t, a, b, f=ss): return f((t - a) / max(1e-4, b - a))
def spring(t, f=2.2, z=3.2):
    """0->1 mit Nachschwingen"""
    return 0. if t <= 0 else 1 - math.exp(-z * t) * math.cos(2 * math.pi * f * t)
def swing(t, amp, f=1.1, z=0.9): return amp * math.exp(-z * max(0, t)) * math.cos(2 * math.pi * f * t)
def wob(t, f=0.35, s=0.): return math.sin(2 * math.pi * f * t + s) * .6 + math.sin(2 * math.pi * f * 1.73 * t + s * 2.1) * .4
def mix(a, b, k): return tuple(lerp(x, y, k) for x, y in zip(a, b))
def rot(x, y, a): c, s = math.cos(a), math.sin(a); return x * c - y * s, x * s + y * c

_r = np.random.RandomState(7)
DUST = np.c_[_r.uniform(-300, W + 300, 150), _r.uniform(-200, H + 200, 150), _r.uniform(.25, 1, 150), _r.uniform(0, 6.3, 150)]

def col(v, a=1.): v = int(max(0, min(255, v))); return skia.Color(v, v, v, int(255 * c01(a)))

class G:
    def __init__(s):
        s.arr = np.zeros((H, W, 4), np.uint8)
        s.surf = skia.Surface(s.arr)
        s.c = s.surf.getCanvas(); s.al = 1.; s.z = 1
    # -- Rahmen
    def begin(s, T):
        s.c.resetMatrix(); s.c.clear(skia.ColorBLACK); s.T = T; s.al = 1.; s.dust = 1.; s.halo = None; s.gain = 1.; s.dim = 0.
    def cam(s, z=1., x=CX, y=CY, r=0.):
        s.c.resetMatrix(); s.z = z
        p = skia.Paint(AntiAlias=True)
        # Tiefe: sanfter Lichthof + Staub mit Parallaxe
        hx, hy, hr, hv = s.halo or (CX, CY, 760, 26)
        p.setShader(skia.GradientShader.MakeRadial((hx, hy), hr, [col(hv), col(hv * .35), col(0)], [0, .5, 1])); s.c.drawPaint(p); p = skia.Paint(AntiAlias=True)
        for dx, dy, dz, ph in DUST:
            k = .25 + .6 * dz
            X = CX + (dx - CX - (x - CX) * k + 14 * math.sin(s.T * .3 + ph)) * (1 + (z - 1) * k)
            Y = CY + (((dy - s.T * 16 * dz) % (H + 400)) - 200 - CY - (y - CY) * k) * (1 + (z - 1) * k)
            p.setColor(col(255, s.dust * (.10 + .34 * dz * (.6 + .4 * math.sin(s.T * 1.3 + ph)))))
            s.c.drawCircle(X, Y, 1.1 + 2.1 * dz, p)
        s.c.translate(CX, CY); s.c.scale(z, z); s.c.rotate(r); s.c.translate(-x, -y)
    def push(s, x=0, y=0, r=0, sx=1, sy=None):
        s.c.save(); s.c.translate(x, y); s.c.rotate(r); s.c.scale(sx, sx if sy is None else sy)
    def pop(s): s.c.restore()
    # -- Grundformen
    def _p(s, v, a, w=None, dash=None, corner=0):
        p = skia.Paint(AntiAlias=True, Color=col(v, a * s.al))
        if w is not None:
            p.setStyle(skia.Paint.kStroke_Style); p.setStrokeWidth(w); p.setStrokeCap(skia.Paint.kRound_Cap); p.setStrokeJoin(skia.Paint.kRound_Join)
        e = skia.CornerPathEffect.Make(corner) if corner else None
        if dash:
            d = skia.DashPathEffect.Make(list(dash[:2]), dash[2] if len(dash) > 2 else 0)
            e = skia.PathEffect.MakeCompose(d, e) if e else d
        if e: p.setPathEffect(e)
        return p
    def path(s, pts, close=False):
        q = skia.Path(); q.moveTo(*pts[0])
        for a in pts[1:]:
            if len(a) == 2: q.lineTo(*a)
            elif len(a) == 4: q.quadTo(*a)
            else: q.cubicTo(*a)
        if close: q.close()
        return q
    def line(s, pts, w=10, v=255, a=1, dash=None, corner=0, k=1., close=False):
        if k <= 0 or a <= 0: return
        q = s.path(pts, close); p = s._p(v, a, w, dash, corner)
        if k < 1:
            m = skia.PathMeasure(q, False); r = skia.Path(); m.getSegment(0, m.getLength() * k, r, True); q = r
        s.c.drawPath(q, p)
    def fill(s, pts, v=0, a=1, w=0, lv=255, corner=0, dash=None):
        q = s.path(pts, True)
        if v is not None: s.c.drawPath(q, s._p(v, a, corner=corner))
        if w: s.c.drawPath(q, s._p(lv, a, w, dash, corner))
    def circ(s, x, y, r, v=None, w=9, lv=255, a=1, dash=None):
        if v is not None: s.c.drawCircle(x, y, r, s._p(v, a))
        if w: s.c.drawCircle(x, y, r, s._p(lv, a, w, dash))
    def oval(s, x, y, rx, ry, v=None, w=9, lv=255, a=1, dash=None):
        R = skia.Rect.MakeLTRB(x - rx, y - ry, x + rx, y + ry)
        if v is not None: s.c.drawOval(R, s._p(v, a))
        if w: s.c.drawOval(R, s._p(lv, a, w, dash))
    def box(s, x, y, w, h, r=10, v=0, lw=8, lv=255, a=1, dash=None):
        """x,y = Mitte"""
        R = skia.Rect.MakeXYWH(x - w / 2, y - h / 2, w, h)
        if v is not None: s.c.drawRoundRect(R, r, r, s._p(v, a))
        if lw: s.c.drawRoundRect(R, r, r, s._p(lv, a, lw, dash))
    def arc(s, x, y, r, a0, sw, w=9, v=255, a=1):
        s.c.drawArc(skia.Rect.MakeLTRB(x - r, y - r, x + r, y + r), a0, sw, False, s._p(v, a, w))
    def glow(s, x, y, r, v=255, a=.3, sy=1.):
        p = skia.Paint(AntiAlias=True); a *= s.al
        p.setShader(skia.GradientShader.MakeRadial((0, 0), r, [col(v, a), col(v, a * .3), col(v, 0)], [0, .4, 1]))
        s.c.save(); s.c.translate(x, y); s.c.scale(1, sy); s.c.drawCircle(0, 0, r, p); s.c.restore()
    def beam(s, x0, y0, w0, x1, y1, w1, a=.16):
        p = skia.Paint(AntiAlias=True)
        p.setShader(skia.GradientShader.MakeLinear([(x0, y0), (x1, y1)], [col(255, a * s.al), col(255, 0)]))
        s.c.drawPath(s.path([(x0 - w0 / 2, y0), (x0 + w0 / 2, y0), (x1 + w1 / 2, y1), (x1 - w1 / 2, y1)], True), p)
    def ground(s, y=GY, x0=-500, x1=1580, a=.45, w=5):
        p = skia.Paint(AntiAlias=True, StrokeWidth=w)
        p.setShader(skia.GradientShader.MakeLinear([(x0, y), (x1, y)], [col(255, 0), col(255, a * s.al), col(255, a * s.al), col(255, 0)], [0, .35, .65, 1]))
        s.c.drawLine(x0, y, x1, y, p)
    def shadow(s, x, w, y=GY, a=.22): s.glow(x, y + 4, w, 255, a, .1)
    # -- Schrift
    def tw(s, txt, size, f="black"): return skia.Font(TF[f], size).measureText(txt)
    def text(s, txt, x, y, size, v=255, a=1, f="black", al="c", sk=0):
        ft = skia.Font(TF[f], size); ft.setSubpixel(True); ft.setSkewX(sk)
        if al == "c": x -= ft.measureText(txt) / 2
        s.c.drawString(txt, x, y, ft, s._p(v, a))
    def pill(s, txt, x, y, k=1., size=40, inv=True, r=0):
        """kleines abgerundetes Etikett, k = 0..1 Auftauchen"""
        if k <= 0: return
        w = s.tw(txt, size, "xb") + size * 1.2; q = back(k)
        s.push(x, y, r, q)
        s.box(0, 0, w, size * 1.75, size * .87, 255 if inv else 0, 0 if inv else 5)
        s.text(txt, 0, size * .36, size, 0 if inv else 255, f="xb"); s.pop()
    # -- Ausgabe
    def finish(s, fx=None):
        img = s.arr[:, :, :3].astype(np.float32)          # grau: Kanaele gleich
        one = img[:, :, 1]
        sm = cv2.resize(one, (W // 4, H // 4), interpolation=cv2.INTER_AREA)
        g1 = cv2.GaussianBlur(sm, (0, 0), 3.2); g2 = cv2.GaussianBlur(cv2.resize(sm, (W // 8, H // 8), interpolation=cv2.INTER_AREA), (0, 0), 9)
        gl = cv2.resize(g1, (W, H), interpolation=cv2.INTER_LINEAR) * .34 + cv2.resize(g2, (W, H), interpolation=cv2.INTER_LINEAR) * .30
        o = one + gl * (1 - one / 255 * .8)
        return o * VIG

_y, _x = np.mgrid[0:H, 0:W].astype(np.float32)
VIG = 1 - .38 * np.clip((((_x - 540) / 900) ** 2 + ((_y - 860) / 1350) ** 2) - .25, 0, 1)

# ---------- Figur ----------
def ik(ax, ay, bx, by, l1, l2, bend):
    dx, dy = bx - ax, by - ay; d = math.hypot(dx, dy) or 1e-3; m = l1 + l2 - .5
    if d > m: bx, by = ax + dx / d * m, ay + dy / d * m; dx, dy = bx - ax, by - ay; d = m
    k = max(-1, min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))); a = math.atan2(dy, dx) + bend * math.acos(k)
    return (ax + l1 * math.cos(a), ay + l1 * math.sin(a)), (bx, by)

POSE = dict(lean=0, tilt=0, hx=0, hy=0, hl=(-52, 175), hr=(52, 175), fl=-46, fr=46, flu=0, fru=0, crouch=0, bl=1, br=-1, kl=1, kr=-1)

def fig(g, x, y=GY, s=1.25, flip=False, wear=None, dash=None, a=1, eyes=True, look=(0, 0), blink=None, brow=0, mouth=None,
        hair=None, hat=0, v=255, tag=None, sit=False, walk=None, noise=1., shadow=True, armsback=False, **kw):
    """Strichfigur. Haende relativ zur Schulter (x rechts, y unten), Fuesse relativ zu x. Rueckgabe: Weltpunkte."""
    P = {**POSE, **kw}; T = g.T; lw = 15
    br = math.sin(T * 2.1 + x * .01) * 2.2 * noise
    if shadow and not sit: g.shadow(x, 150 * s, y, .16 * a)
    oa = g.al; g.al *= a
    g.push(x, y, 0, -s if flip else s, s)
    fl, fr, flu, fru, hl, hr, cr = P['fl'], P['fr'], P['flu'], P['fru'], P['hl'], P['hr'], P['crouch']
    lean = P['lean']
    if walk is not None:                              # walk = Phase in Schritten
        ph = walk * math.pi; A = 78
        fl, fr = A * math.sin(ph), -A * math.sin(ph); flu, fru = max(0, math.cos(ph)) * 46, max(0, -math.cos(ph)) * 46
        cr += 6 + 9 * abs(math.sin(ph))
        if 'hl' not in kw: hl = (-70 * math.sin(ph) + 6, 158)
        if 'hr' not in kw: hr = (70 * math.sin(ph) + 6, 158)
        P['kl'] = P['kr'] = -1; P['bl'] = P['br'] = 1; lean += 4
    hip = (0, -222 + cr)
    L = math.radians(lean); sh = rot(0, -178 - br, L); sh = (hip[0] + sh[0], hip[1] + sh[1])
    nk = rot(0, -30, L + math.radians(P['tilt'] * .4)); hd = rot(0, -62, L + math.radians(P['tilt'])); hd = (sh[0] + nk[0] + hd[0] + P['hx'], sh[1] + nk[1] + hd[1] + P['hy'] - br)
    # sitzend: Fuesse frei als (x, y) relativ zur Huefte, sonst nur x am Boden
    FL, FR = ((hip[0] + fl[0], hip[1] + fl[1]), (hip[0] + fr[0], hip[1] + fr[1])) if sit else ((fl, -8 - flu), (fr, -8 - fru))
    kL, fL = ik(*hip, *FL, 112, 112, P['kl']); kR, fR = ik(*hip, *FR, 112, 112, P['kr'])
    sw = (8 if (walk is not None or sit) else 30) if wear in ('shirt', 'hoodie') else 14 if wear else 0      # Schulterbreite
    sL, sR = (sh[0] - sw, sh[1] + 4), (sh[0] + sw, sh[1] + 4)
    eL, hL = ik(*sL, sh[0] + hl[0], sh[1] + hl[1] - br, 98, 96, P['bl']); eR, hR = ik(*sR, sh[0] + hr[0], sh[1] + hr[1] - br, 98, 96, P['br'])
    LN = dict(w=lw, v=v, dash=dash)
    for k_, f_, sg in ((kL, fL, -1), (kR, fR, 1)):
        foot = 24 * (1 if (walk is not None or sit) else sg)
        g.line([hip, k_, f_, (f_[0] + foot, f_[1] + 2)], corner=16, **LN)
    def arm(e, h, sh):
        if wear in ('shirt', 'hoodie'):
            fv, lv = (246, 70) if wear == 'shirt' else (74, 150)
            g.line([sh, e, h], corner=26, **LN)
            k = .84 if wear == 'hoodie' else .8
            m = (lerp(e[0], h[0], k), lerp(e[1], h[1], k))
            g.line([(sh[0], sh[1] + 8), e, m], w=48, v=lv, corner=26); g.line([(sh[0], sh[1] + 8), e, m], w=40, v=fv, corner=26)
        else: g.line([sh, e, h], corner=26, **LN)
        if not dash: g.circ(h[0], h[1], 11, v, 0)
    if armsback: arm(eL, hL, sL); arm(eR, hR, sR)
    # Rumpf / Kleidung
    if wear:
        g.push(hip[0], hip[1], lean)
        if wear == 'hoodie':
            if hair != 'x': g.fill([(-62, -168), (-40, -236, 0, -238), (40, -236, 62, -168)], 60, w=6, lv=150)
            g.fill([(-52, -176), (0, -196, 52, -176), (62, -60), (54, 26), (-54, 26), (-62, -60)], 74, w=7, lv=150, corner=16)
            g.line([(-34, -30), (-24, -62), (24, -62), (34, -30)], 5, 150); g.line([(-12, -170), (-14, -128)], 5, 190); g.line([(12, -170), (15, -120)], 5, 190)
            g.line([(-52, 12), (52, 12)], 4, 130)
        elif wear == 'shirt':
            g.fill([(-54, -174), (0, -190, 54, -174), (56, -50), (60, 30), (-60, 30), (-56, -50)], 246, corner=10)
            g.line([(0, -150), (0, 28)], 4, 120)
            for i in range(4): g.circ(0, -120 + i * 42, 5, 40, 0)
            g.line([(-34, -180), (0, -148), (34, -180)], 9, 60); 
        elif wear == 'dress':
            g.fill([(-34, -172), (0, -186, 34, -172), (38, -90), (74, 62), (-74, 62), (-38, -90)], 0, w=9, lv=v, corner=14)
            for i in range(3): g.circ(-26 + i * 26, 20 - (i % 2) * 22, 5, 200, 0)
        g.pop()
    else: g.line([hip, (lerp(hip[0], sh[0], .5) + P['lean'] * .15, lerp(hip[1], sh[1], .5)), sh], corner=20, **LN)
    if not armsback: arm(eL, hL, sL); arm(eR, hR, sR)
    if tag is not None and wear == 'shirt':
        g.push(hip[0], hip[1], lean); price_tag(g, 46, -40, .42, tag); g.pop()
    # Kopf
    liegt = abs(lean) > 30 and not wear                  # liegend: Hals direkt zur Schulter ziehen, sonst klafft eine Luecke
    if liegt: q = math.atan2(sh[1] - hd[1], sh[0] - hd[0]); g.line([(hd[0] + 56 * math.cos(q), hd[1] + 56 * math.sin(q)), sh], lw, v)
    g.push(hd[0], hd[1], lean * .5 + P['tilt'])
    if not dash and wear != 'hoodie' and not liegt: g.line([(0, 56), (0, 92)], lw, v)
    if hair == 'bun': g.circ(6, -72, 26, 0, 11, v)
    g.circ(0, 0, 56, None if dash else 0, 12, v, dash=dash)
    if hair == 'kid':
        for q in (-1, 0, 1): g.line([(q * 12, -56), (q * 20, -78, q * 26, -84)], 8, v)
    if hair == 'pony': g.line([(-44, -36), (-96, -50, -92, 30)], 14, v)
    if hair == 'cap': g.fill([(-54, -14), (-50, -70, 0, -66), (50, -70, 54, -14)], v)
    if hat > 0:
        g.push(0, -52, 8, hat); g.fill([(-34, 4), (0, -84), (34, 4)], 0, w=8); g.line([(-22, -22), (16, -44)], 6); g.circ(0, -88, 9, 255, 0); g.pop()
    if eyes and not dash:
        bk = blink if blink is not None else (1 if (T * .31 + x * .0007) % 1 > .035 else .1)
        ex, ey = look[0] * 17, look[1] * 14 - 2
        for q in (-1, 1):
            if hair == 'bun': g.circ(ex + q * 21, ey + 2, 17, None, 5, v)
            g.oval(ex + q * 19, ey, 6.2, 10.5 * bk + 1.2, v, 0)
            if brow > 0: g.line([(ex + q * 31, ey - 24), (ex + q * 21, ey - 35 - brow * 2, ex + q * 10, ey - 29)], 6, v)
            elif brow: g.line([(ex + q * 30, ey - 25 - abs(brow) * 3 * (1 if brow < 0 else -.4)), (ex + q * 11, ey - 25 + brow * 6)], 6, v)
        if mouth is not None:
            if isinstance(mouth, tuple): g.oval(ex, ey + 27, mouth[0], mouth[1], 0, 6, v)
            else: g.line([(ex - 14, ey + 27 - mouth * 4), (ex, ey + 27 + mouth * 12, ex + 14, ey + 27 - mouth * 4)], 6, v)
    g.pop(); g.pop(); g.al = oa
    fx = -s if flip else s
    W_ = lambda p: (x + p[0] * fx, y + p[1] * s)
    return dict(hl=W_(hL), hr=W_(hR), head=W_(hd), sh=W_(sh), hip=W_(hip))

# ---------- Requisiten ----------
def price_tag(g, x, y, s=1., ang=0., txt="$60", string=70, a=1.):
    g.push(x, y, ang, s)
    g.line([(0, 0), (-7, string * .5, 0, string + 26)], 5, 255 if s < .9 else 220, a)
    g.fill([(-46, string + 34), (-20, string + 4), (20, string + 4), (46, string + 34), (46, string + 172), (-46, string + 172)], 12, a, 9, corner=8)
    g.circ(0, string + 28, 8, 0, 5, a=a)
    g.text(txt, 0, string + 104, 38, a=a); 
    for i, w in enumerate((3, 6, 3, 8, 3, 5, 9, 3)): g.line([(-28 + i * 8, string + 126), (-28 + i * 8, string + 154)], w * .6, 230, a)
    g.pop()

def shirt(g, x, y, s=1., r=0., tag=None, v=246, hanger=True, a=1., wind=0., dash=None):
    """Hemd am Buegel, (x,y) = Haken"""
    g.push(x, y, r, s); oa = g.al; g.al *= a
    if hanger:
        g.line([(0, 44), (0, 20), (26, 12, 22, -10), (16, -30, -8, -24), ], 8, 220)
        g.line([(-104, 98), (0, 44), (104, 98)], 9, 190)
    w = wind
    B = [(-40, 72), (-104, 98), (-168 + w * .3, 262), (-120 + w * .3, 286), (-88, 190), (-92 + w, 400), (0 + w, 410, 92 + w, 400), (88, 190), (120 + w * .3, 286), (168 + w * .3, 262), (104, 98), (40, 72)]
    if dash: g.fill(B, None, w=8, corner=10, dash=dash)
    else:
        g.fill(B, v, corner=10)
        k = 40 if v > 120 else 150
        g.line([(-40, 74), (0, 122), (40, 74)], 9, k); g.line([(0, 122), (w, 402)], 4, 130 if v > 120 else 90)
        for i in range(5): g.circ(w * (i / 6), 150 + i * 52, 6, k, 0)
        g.line([(-88, 118), (-90, 190)], 4, 160 if v > 120 else 60); g.line([(88, 118), (90, 190)], 4, 160 if v > 120 else 60)
    if tag is not None: price_tag(g, 144 + w * .3, 268, .62, tag)
    g.al = oa; g.pop()

def clock(g, x, y, r, h, a=1):
    g.circ(x, y, r, 0, 10, a=a)
    for i in range(12):
        q = i * math.pi / 6; g.line([(x + math.sin(q) * r * .82, y - math.cos(q) * r * .82), (x + math.sin(q) * r * .9, y - math.cos(q) * r * .9)], 5, 200, a)
    for q, l, w in ((h / 12, .5, 11), (h, .76, 7)): q *= 2 * math.pi; g.line([(x, y), (x + math.sin(q) * r * l, y - math.cos(q) * r * l)], w, 255, a)

def plate(g, x, y, r, glint=None, sy=1., a=1., pattern=True):
    g.push(x, y, 0, 1, sy); g.circ(0, 0, r, 8, r * .045 + 3, a=a); g.circ(0, 0, r * .62, None, r * .02 + 2, 200, a=a)
    if pattern:
        for i in range(16):
            q = i * math.pi / 8; X, Y = math.cos(q) * r * .81, math.sin(q) * r * .81
            g.circ(X, Y, r * .05, None, r * .012 + 1.5, 215, a=a)
            q += math.pi / 16; g.circ(math.cos(q) * r * .81, math.sin(q) * r * .81, r * .018, 215, 0, a=a)
    if glint is not None:
        g.c.save(); p = skia.Path(); p.addCircle(0, 0, r); g.c.clipPath(p, doAntiAlias=True); X = lerp(-1.6, 1.6, glint) * r
        g.line([(X - r * .3, r), (X + r * .3, -r)], r * .22, 255, .5 * a); g.line([(X - r * .3 + r * .24, r), (X + r * .3 + r * .24, -r)], r * .06, 255, .5 * a); g.c.restore()
    g.pop()

def star(g, x, y, r, a=1, v=255):
    if r > .5: g.fill([(x, y - r), (x, y, x + r, y), (x, y, x, y + r), (x, y, x - r, y), (x, y, x, y - r)], v, a)

def bubble(g, x, y, w, h, k, tail=(0, 0), lw=8):
    if k <= 0: return
    q = back(k); g.push(x, y, 0, q); g.box(0, 0, w, h, 44, 0, lw)
    g.line([(-26 + tail[0] * .1, h / 2), (tail[0], tail[1]), (26 + tail[0] * .1, h / 2)], lw); g.line([(-22 + tail[0] * .1, h / 2), (22 + tail[0] * .1, h / 2)], lw + 4, 0); g.pop()

def chair(g, x, y=GY, s=1., flip=False, v=255, a=1):
    g.push(x, y, 0, -s if flip else s, s); g.line([(-60, -330), (-60, 0)], 11, v, a); g.line([(-60, -160), (70, -160)], 12, v, a); g.line([(70, -160), (74, 0)], 11, v, a)
    g.line([(-60, -310), (-60, -310)], 11, v, a); g.line([(-60, -240), (-60, -320)], 20, v, a); g.pop()

def table(g, x, y=GY, w=460, h=210, v=255, a=1):
    g.line([(x - w / 2 + 40, y - h), (x - w / 2 + 26, y)], 11, v, a); g.line([(x + w / 2 - 40, y - h), (x + w / 2 - 26, y)], 11, v, a); g.line([(x - w / 2, y - h), (x + w / 2, y - h)], 15, v, a)

def confetti(g, x, y, t, n=46, seed=3, pw=1.):
    if t <= 0: return
    r = np.random.RandomState(seed)
    for i in range(n):
        vx, vy, w, ph = r.uniform(-520, 520) * pw, r.uniform(-1150, -420) * pw, r.uniform(8, 18), r.uniform(0, 6)
        X = x + vx * (1 - math.exp(-1.6 * t)) / 1.6; Y = y + vy * (1 - math.exp(-1.6 * t)) / 1.6 + 330 * t * t * .8
        g.push(X, Y, math.degrees(ph + t * 5), 1, math.cos(t * 9 + ph)); g.box(0, 0, w, w * 1.7, 2, r.choice([255, 200, 140]), 0, a=c01(2.4 - t)); g.pop()

def box3(g, x, y, w, h, label=None, tape=True, v=10):
    g.box(x, y - h / 2, w, h, 6, v, 9)
    if tape: g.line([(x, y - h), (x, y - h * .62)], 22, 150)
    if label: g.text(label, x, y - h * .2, h * .17, 220, f="xb")

def milk(g, x, y, s=1., r=0):
    g.push(x, y, r, s); g.fill([(-52, 0), (-52, -150), (0, -206), (52, -150), (52, 0)], 6, w=10, corner=6); g.box(0, -214, 62, 26, 5, 6, 9)
    g.line([(-52, -150), (52, -150)], 8); g.text("MILK", 0, -62, 38); g.pop()
