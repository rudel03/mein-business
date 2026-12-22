"""pe001 – Die Nachfrage. Jede Funktion gibt den Zustand einer Einstellung zurück; PLAN = (Beat, Wort im Beat, Einstellung)."""
import math
from faden import *
from faden import _mix
PLAN = [('hook', 0, 'ruf'), ('hook', 5, 'moegen'), ('hook', 10, 'riss'), ('me', 0, 'ich'), ('me', 4, 'umwickelt'), ('mind', 0, 'hinein'), ('mind', 6, 'tuer_zu'), ('mind', 10, 'lauscher'), ('mind', 18, 'neugier'),
        ('lab', 0, 'paare'), ('lab', 7, 'viele'), ('lab', 11, 'kaum'), ('result', 0, 'gemocht'), ('result', 6, 'ahnungslos'), ('follow', 0, 'eine_frage'), ('follow', 7, 'haken'), ('follow', 9, 'letztes_wort'), ('follow', 13, 'tiefer'),
        ('deeper', 0, 'nachfrage'), ('deeper', 6, 'tuer_auf'), ('limit', 0, 'alle'), ('limit', 5, 'uhr_laeuft'), ('limit', 9, 'weniger'), ('answer', 0, 'faellt'), ('answer', 8, 'kreis_zu'), ('loop', 0, 'ruf_ende'), ('loop', 6, 'du_dran'), ('loop', 10, 'kommentar')]
TON = dict(ruf=[('glas', .1, .10)], riss=[('riss', 'w4', .16)], umwickelt=[('tief', .2, .16)], hinein=[('tief', 0, .2)], tuer_zu=[('glas', .1, .07)], neugier=[('herzschlag', .1, .2), ('herzschlag', 1.1, .2)], viele=[('saite', 'w0', .07), ('saite', 'w2', .07)],
           gemocht=[('herzschlag', .2, .2), ('glas', 'w3', .07)], haken=[('saite', .1, .11)], letztes_wort=[('glas', 'w2', .08)], tiefer=[('tief', .3, .2)], nachfrage=[('saite', .1, .07)], tuer_auf=[('glas', 'w2', .13), ('tief', 'w2', .16)], uhr_laeuft=[('saite', .1, .06)],
           weniger=[('riss', 'w4', .09)], faellt=[('tief', 'w5', .16)], kreis_zu=[('glas', .5, .10)], ruf_ende=[('glas', .1, .07)], kommentar=[('glas', .1, .10)])
DU, SIE = (40, 800, .70, 1), (1040, 800, -.70, 1); GROSS = (985, 330, -1.62, 1); G = (560, 700)  # G = Mitte des großen Kopfes
def paar(**k): return dict(du=DU, sie=SIE, **k)

def ruf(S): k = 1 + .04 * S.m; return paar(fig=von(mund(SIE), teil(BERG, 540, 560, 1.75 * k, 0, -1), 140), z=(1.0 + .02 * S.t, 540, 760))
def moegen(S): p = 1 + .05 * math.exp(-((S.t * 1.3) % 1) * 5); return paar(fig=von(mund(SIE), teil(HERZ, 540, 560, 1.5 * p), 140), z=(1.10, 600, 760), bg='gold')
def riss(S): return paar(fig=von(mund(DU), teil(knaeuel(150, 5, S.t * 3), 540, 570)), f=ROT, bg='glut', z=(1.04 + .02 * S.t, 540, 720))
def ich(S): return paar(fig=von(mund(DU), teil(BERG, 380, 560, 1.75)), z=(1.10, 400, 760)) | dict(sie=(1090, 800, -.70, .55))
def umwickelt(S): x, y = hirn((130, 640, .95, 1)); return dict(du=(130, 640, .95, 1), sie=(1190, 880, -.55, .35), fig=teil(spirale(330 + 8 * math.sin(S.T * 2), 6, S.t * 1.4, 60), x, y), f=ROT, bg='glut', z=(1.05, 440, 800))
def hinein(S): return dict(sie=GROSS, fig=teil(spirale(210, 5, -S.t * 1.2, 8), *G), bg='tief', z=(1.0 + .07 * S.t, *G))
def _hof(a0): return lambda c, a: schein(c, *G, 330, GOLD, a0 * a)
def tuer_zu(S): return dict(sie=GROSS, fig=teil(tuer(0), G[0], G[1], 1.55), bg='tief', z=(1.06 + .03 * S.t, *G), vor=_hof(.18))
def lauscher(S): return dict(sie=GROSS, fig=teil(OHR, G[0], G[1], 1.6 + .04 * math.sin(S.T * 5)), bg='tief', z=(1.14, *G), vor=lambda c, a: [linie(c, teil([np.column_stack([np.cos(w := np.linspace(-.7, .7, 30)) * -r, np.sin(w) * r])], G[0] - 60, G[1]), HELL, a * (1 - r / 330) * .8, 3) for r in [(S.t * 120 + i * 80) % 240 + 110 for i in range(3)]])
def neugier(S): return dict(sie=GROSS, fig=teil(FRAGE, G[0], G[1], 1.7, 4 * math.sin(S.T * 2)), bg='tief', z=(1.08 + .05 * S.t, *G), vor=_hof(.3))

KREIS = [(540 + 390 * math.cos(a), 660 + 400 * math.sin(a), a) for a in [2 * math.pi * i / 12 - math.pi / 2 for i in range(12)]]
def koepfe(c, a, s=.2):
    for i, (x, y, w) in enumerate(KREIS): f = 1 if x < 540 else -1; c.save(); q = skia.Path(); q.addCircle(x, y, 82); c.clipPath(q, doAntiAlias=True); person(c, 'du' if i % 2 else 'sie', (x - f * 50, y - 52, f * s, a)); c.restore(); linie(c, teil(kreis(82), x, y), BLAU, .45 * a, 2.5)
def paare(S):
    o = [np.array(KREIS[i * 5 % 12][:2]) for i in range(13)]; z = [np.vstack([a + (b - a) * (90 / np.hypot(*(b - a))), b - (b - a) * (90 / np.hypot(*(b - a)))]) for a, b in zip(o, o[1:])]; return dict(fig=z, hinten=koepfe, z=(1.0 + .015 * S.t, 540, 700), breite=4.5)
def viele(S):
    def mehr(c, a): [linie(c, teil(FRAGE, x, y + 14 * math.sin(S.T * 2 + i), g, w), GOLD, a * weich(S.t, .12 * i, .4) * .8, 4) for i, (x, y, g, w) in enumerate(((290, 420, .8, -14), (790, 430, .75, 12), (420, 700, .55, -8), (690, 690, .6, 10), (180, 640, .5, -18), (900, 650, .5, 16)))]
    return paar(fig=von(mund(DU), teil(FRAGE, 540, 480, 1.4)), vor=mehr, z=(1.02 + .02 * S.t, 540, 720))
def kaum(S): a, b = mund(DU), mund(SIE); return paar(fig=[np.column_stack([np.linspace(a[0], b[0], 80), a[1] + 6 * np.sin(np.linspace(0, 9, 80) + S.t)])], bg='tief', f=BLAU, z=(1.12, 540, 900))
def gemocht(S):
    k = weich(S.t, .1, .9); x, y = hirn(SIE); return paar(fig=teil(HERZ, x - 5, y, .8 + .45 * k + .05 * math.sin(S.T * 6)), bg='gold', z=(1.05 + .05 * k, 760, 860), vor=lambda c, a: (schein(c, x, y, 300, GOLD, .35 * a * k), [linie(c, teil(FRAGE, zw(mund(DU)[0], x - 90, u), zw(mund(DU)[1], y + 60, u) - 330 * u * (1 - u), .32), GOLD, a * math.sin(math.pi * u), 4) for u in [(S.t * .55 + i / 4) % 1 for i in range(4)]]))
def ahnungslos(S): x, y = hirn(DU); return paar(fig=teil(LID, x + 10, y, 1.05), bg='tief', z=(1.16, 300, 900), vor=lambda c, a: schein(c, x, y, 200, BLAU, .2 * a))
def eine_frage(S): return dict(fig=teil(FRAGE, 540, 690, 3.2 + .06 * S.t, 3 * math.sin(S.T * 1.4)), z=(1, 540, 760), breite=8, vor=lambda c, a: schein(c, 540, 680, 480, GOLD, .2 * a))
def haken(S): return dict(fig=teil(HAKEN, 600, 690 + 14 * math.sin(S.T * 2), 3.1), z=(1.03, 540, 760), breite=8, bg='gold', hinten=lambda c, a: linie(c, [np.array([(600, -80), (600, 330)], float)], HELL, .6 * a, 3))
def letztes_wort(S):
    k = weich(S.t, .5, .6); s = SIE; return dict(du=(-140, 800, .70, .8), sie=s, fig=von(mund((-140, 800, .7, 1)), teil('M-330 60 C-120 92 120 88 300 52 C380 30 370 -110 250 -128 C60 -150 -170 -150 -290 -118 C-390 -90 -380 40 -250 62', 520, 600)), z=(1.04, 540, 720), vor=lambda c, a: wort(c, 520, 610, 'climbing', 170, GOLD, a * weich(S.t, .15, .5), -2))
def tiefer(S):
    def ringe(c, a): [linie(c, [np.asarray(z) * [1, .36] + [540, 420 + 560 * (1 - u)] for z in kreis(60 + 330 * u)], GOLD, a * math.sin(math.pi * u) * .55, 3) for u in [((1 - S.t * .28) + i / 6) % 1 for i in range(6)]]
    k = np.linspace(0, 1, 420); w = k * 11 * math.pi + S.t * 1.6; r = 400 * (1 - k) ** 1.0 + 14; return dict(fig=[np.column_stack([540 + np.cos(w) * r, 430 + 620 * k + np.sin(w) * r * .33])], bg='tief', z=(1 + .1 * S.t, 540, 860), vor=lambda c, a: schein(c, 540, 1060, 190, HELL, .5 * a))
def nachfrage(S):
    return paar(fig=von(mund(DU), teil(BERG, 540, 540, 1.9)), z=(1.04 + .02 * S.t, 540, 760), vor=lambda c, a: (linie(c, teil(FRAGE, 860, 380, .8, 8), HELL, a * weich(S.t, .9, .5), 4), schein(c, 560, 300, 150, GOLD, .4 * a)))
def tuer_auf(S):
    k = weich(S.t, .15, 1.2); x, y = G
    def licht(c, a):
        schein(c, x, y, 620 * k + 1, HELL, .55 * a * k); p = skia.Path(); p.addPoly([skia.Point(x - 90, y + 160), skia.Point(x + 95, y + 160), skia.Point(x + 95 + 330 * k, y + 760), skia.Point(x - 90 - 330 * k, y + 760)], True); c.drawPath(p, skia.Paint(AntiAlias=True, Shader=skia.GradientShader.MakeLinear([skia.Point(0, y + 160), skia.Point(0, y + 700)], [F(HELL, .4 * a * k), F(GOLD, 0)]), MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 18)))
        p = skia.Path(); [p.addPoly([skia.Point(float(u), float(v)) for u, v in teil(tuer(0), x, y, 1.55)[0]], True)]; c.drawPath(p, skia.Paint(AntiAlias=True, Color=F(HELL, .75 * a * k), MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 7)))
    return dict(sie=GROSS, fig=teil(tuer(k), x, y, 1.55), bg='gold', z=(1.04 + .06 * S.t, *G), hinten=None, vor=licht)
def _stern(S, laenge=1., tropf=0.):
    aus = []
    for x, y, w in KREIS: r = 300 * laenge; u = np.linspace(0, 1, 24); aus.append(np.column_stack([540 + np.cos(w) * (95 + (r - 95) * u), 660 + np.sin(w) * (95 + (r - 95) * u) + tropf * u * u * 190]))
    return aus
def _mitte(c, a): koepfe(c, a); c.save(); q = skia.Path(); q.addCircle(540, 660, 92); c.clipPath(q, doAntiAlias=True); person(c, 'du', (482, 598, .235, a)); c.restore(); linie(c, teil(kreis(92), 540, 660), GOLD, a, 4)
def alle(S): return dict(fig=_stern(S, .6 + .4 * weich(S.t, .3, .8)), hinten=_mitte, z=(1.02, 540, 700))
def uhr_laeuft(S): return dict(fig=teil(uhr(S.t * 300), 540, 670, 3.0), z=(1.0 + .03 * S.t, 540, 700), breite=7, bg='tief')
def weniger(S): k = weich(S.t, .9, 1.2); return dict(fig=_stern(S, 1 - .25 * k, k), hinten=lambda c, a: (_mitte(c, a)), f=_mix(GOLD, BLAU, k), bg='tief', z=(1.05, 540, 700), breite=6 - 2.5 * k)
def faellt(S):
    k = weich(S.t, .9, 1.1); a = np.array(mund(DU)); u = np.linspace(0, 1, 120); e = np.array([zw(700, 640, k), zw(a[1] - 40, 1420, k)]); z = np.column_stack([a[0] + (e[0] - a[0]) * u, a[1] + (e[1] - a[1]) * u ** (1 + 1.6 * k) - 170 * np.sin(u * math.pi) * (1 - .7 * k)]); return dict(du=DU, sie=(690, 800, .70, .8), fig=[z], bg='tief', f=_mix(GOLD, BLAU, .6 * k), z=(1.0, 540, 800))
def kreis_zu(S): return dict(du=(250, 700, .85, 1), fig=teil(kreis(380, 90 + S.t * 8), 480, 960), bg='gold', z=(1.0 + .02 * S.t, 500, 800), vor=lambda c, a: schein(c, *hirn((250, 700, .85, 1)), 260, GOLD, .28 * a), breite=7)
def ruf_ende(S): return ruf(S)
def du_dran(S): return dict(du=DU, sie=SIE, fig=von(mund(DU), teil(FRAGE, 540, 520, 2.2, 3 * math.sin(S.T * 2))), z=(1.05, 540, 760), bg='gold')
def kommentar(S): return dict(du=DU, sie=SIE, fig=teil(BLASE, 540, 560, 2.3 + .04 * math.sin(S.T * 3)), z=(1.0, 540, 760), breite=7)
