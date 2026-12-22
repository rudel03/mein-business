"""pe002 – Der Satz, der dich arrogant macht. Jede Funktion gibt den Zustand einer Einstellung zurück; PLAN = (Beat, Wort im Beat, Einstellung)."""
import math
from faden import *
from faden import _mix
PLAN = [('hook', 0, 'satz'), ('hook', 5, 'krone_waechst'), ('hook', 10, 'warnung'), ('inside', 0, 'hinein'), ('inside', 3, 'richter'), ('inside', 10, 'leer'), ('inside', 16, 'gereicht'), ('proof', 0, 'lupe_sucht'), ('proof', 5, 'findet'),
        ('lab', 0, 'labor'), ('lab', 3, 'gleicher_satz'), ('lab', 12, 'noch_mehr'), ('lazy', 0, 'schnecke_kriecht'), ('lazy', 10, 'half_nicht'), ('lazy', 14, 'weniger_gemocht'), ('shield', 0, 'schild'), ('shield', 6, 'pfeil'), ('shield', 11, 'auf_dich'),
        ('fix', 0, 'begegnung'), ('fix', 10, 'sag_weniger'), ('fix', 12, 'streichen'), ('marathon', 0, 'lauf'), ('marathon', 4, 'traene'), ('marathon', 9, 'frei'), ('marathon', 13, 'frag_sie'), ('wise', 0, 'ansagen'), ('wise', 6, 'licht'), ('loop', 0, 'welche'), ('loop', 6, 'kommentar')]
TON = dict(satz=[('saite', .1, .07)], krone_waechst=[('tief', 'w3', .2)], warnung=[('riss', 'w6', .1)], hinein=[('tief', 0, .2)], richter=[('glas', .2, .06)], leer=[('hauch', .3, .08)], gereicht=[('tief', 'w3', .2)], lupe_sucht=[('saite', .1, .06)], findet=[('glas', 'w5', .1)],
           noch_mehr=[('tief', 'w5', .2)], half_nicht=[('riss', .15, .1)], weniger_gemocht=[('herzschlag', .1, .2), ('herzschlag', 1.3, .12)], schild=[('glas', .1, .07)], pfeil=[('saite', 'w2', .12)], auf_dich=[('hauch', 0, .1), ('riss', 'w4', .14)], begegnung=[('saite', .1, .06)],
           sag_weniger=[('glas', .4, .09)], streichen=[('hauch', .3, .12)], lauf=[('herzschlag', .1, .16), ('herzschlag', .9, .16)], traene=[('glas', 'w1', .07)], frei=[('glas', .1, .1)], frag_sie=[('saite', .1, .08)], ansagen=[('tief', .1, .12)], licht=[('glas', .2, .11)], welche=[('saite', .1, .07)], kommentar=[('glas', .1, .1)])
DU, SIE = (40, 800, .70, 1), (1040, 800, -.70, 1); GROSS = (985, 330, -1.62, 1); G = (560, 700)
KR = (DU[0] + .70 * 290, 745)  # Platz der Krone über DU
def paar(**k): return dict(du=DU, sie=SIE, **k)
def gross(**k): return dict(sie=GROSS, bg='tief', **k)
def zwischen(S, h=34, n=7): a, b = mund(DU), mund(SIE); return teil(welle((b[0] - a[0]) / 2 - 6, h, S.t, n, .7), (a[0] + b[0]) / 2, a[1])
def krone(s, x=KR[0], y=KR[1], w=-7): return teil(KRONE, x, y - 62 * s, s, w)

def satz(S): return paar(fig=zwischen(S, 20 + 60 * S.m), z=(1.12 + .02 * S.t, 540, 960))
def krone_waechst(S): k = weich(S.t, .3, 1.5); return paar(fig=krone(1.0 + 1.15 * k, KR[0] + 40 * k), f=_mix(GOLD, ROT, k), bg='glut' if S.t > .1 else 'nacht', z=(1.02, 420, 800), breite=7) | dict(sie=(1040 + 60 * k, 800, -.70, 1 - .35 * k))
def warnung(S): return paar(fig=von(mund(DU), teil(WARN, 540, 540, 1.75 + .05 * math.sin(S.T * 6))), f=ROT, bg='glut', z=(1.04 + .015 * S.t, 540, 740))
def hinein(S): return gross(fig=teil(spirale(210, 5, -S.t * 1.2, 8), *G), z=(1 + .07 * S.t, *G))
def richter(S): return gross(fig=teil(waage(5 * math.sin(S.T * 1.6)), G[0], G[1], 1.7), z=(1.06 + .02 * S.t, *G), vor=lambda c, a: schein(c, *G, 330, GOLD, .16 * a))
def leer(S): return gross(fig=teil(kreis(150 + 4 * math.sin(S.T * 2)), *G), f=BLAU, z=(1.02, *G))
def gereicht(S):
    k = weich(S.t, .35, .7); w = 5 - 23 * k; a = math.radians(w); x, y = G[0] - 105 * math.cos(a) * 1.7, G[1] + (-70 - 105 * math.sin(a)) * 1.7; return dict(sie=GROSS, bg='glut', f=_mix(GOLD, ROT, k), fig=teil(waage(w), G[0], G[1], 1.7), z=(1.1, *G), vor=lambda c, b: linie(c, teil(KRONE, x, y + 118 - 340 * (1 - k), .5), ROT, b * min(1, S.t * 3), 4))
def lupe_sucht(S): return gross(fig=teil(lupe(), G[0] + 120 * math.sin(S.t * 2.1), G[1] + 60 * math.cos(S.t * 1.7), 1.7), z=(1.04, *G), vor=lambda c, a: [linie(c, teil(FRAGE, G[0] + x, G[1] + y, .3, w), BLAU, .5 * a, 3) for x, y, w in ((-190, -130, -10), (180, 150, 12), (190, -170, 8), (-150, 170, -14))])
def findet(S): k = weich(S.t, .5, 1); return dict(sie=GROSS, bg='glut', f=_mix(GOLD, ROT, k), fig=teil(AUGE, G[0], G[1], 1.9) + teil(kreis(62), G[0], G[1], 1.7) + teil(KRONE, G[0], G[1] + 4, .62), z=(1.08 + .04 * S.t, *G))
def labor(S): return dict(fig=teil(KOLBEN, 540, 690, 2.9), z=(1 + .03 * S.t, 540, 720), breite=8, vor=lambda c, a: [linie(c, teil(kreis(8 + 9 * (i % 3)), 540 + 90 * math.sin(i * 2.4 + S.T), 930 - 330 * u), HELL, .7 * a * math.sin(math.pi * u), 3) for i, u in [(i, (S.t * .4 + i / 7) % 1) for i in range(7)]])
OBEN, UNTEN = (70, 330, .42, 1), (70, 860, .42, 1)
def gleicher_satz(S):
    """Zweimal derselbe Satz: oben mit Warnung davor, unten ohne."""
    k = weich(S.t, S.w(4) - .1, .5); a, b = mund(OBEN), mund(UNTEN); f = teil(welle(300, 34, S.t, 7, .5), a[0] + 330, a[1]) + teil(welle(300, 34, S.t, 7, .5), b[0] + 330, b[1])
    def koepfe(c, al):
        for s in (OBEN, UNTEN): c.save(); c.clipRect(skia.Rect.MakeLTRB(-60, s[1] - 60, 1140, s[1] + 400)); person(c, 'du', s, al); c.restore()
    return dict(fig=f, hinten=koepfe, z=(1, 540, 720), vor=lambda c, al: linie(c, teil(WARN, 640, 360, .85 * (.7 + .3 * k)), ROT, al * k, 6))
def noch_mehr(S): k = weich(S.t, S.w(4), 1.0); return dict(du=(70, 760, .78, 1), sie=(1150, 830, -.6, .7), fig=teil(KRONE, 300 + 30 * k, 690 - 105 * k, 1.1 + 1.6 * k, -6), f=ROT, bg='glut', z=(1.0 + .02 * S.t, 480, 760), breite=8)
def schnecke_kriecht(S): return dict(fig=teil(schnecke(), 600 - 46 * S.t, 760 + 5 * math.sin(S.T * 5), 2.3), z=(1.0, 540, 760), breite=7, bg='nacht', hinten=lambda c, a: linie(c, [np.array([(-60, 958), (1140, 958)], float)], BLAU, .5 * a, 3))
def half_nicht(S): return dict(fig=[np.array([(330, 480), (750, 900)], float), np.array([(750, 480), (330, 900)], float)], f=ROT, bg='glut', z=(1.05, 540, 700), breite=10)
def weniger_gemocht(S): k = weich(S.t, .4, 1.6); x, y = hirn(SIE); return paar(fig=teil(HERZ, x - 5, y + 25 * k, 1.35 - .95 * k, 24 * k), f=_mix(GOLD, BLAU, k), bg='tief', z=(1.08, 740, 860), breite=6 - 2 * k)
def schild(S): return dict(du=(-60, 760, .82, 1), fig=teil(SCHILD, 730, 830, 2.5 + .04 * math.sin(S.T * 2)), z=(1.0 + .02 * S.t, 540, 780), breite=8, bg='gold', vor=lambda c, a: schein(c, 730, 830, 330, GOLD, .22 * a))
def pfeil(S): return dict(du=(-60, 760, .82, 1), fig=teil(PFEIL, 760 + 10 * math.sin(S.T * 9), 830, 1.5), f=_mix(GOLD, ROT, weich(S.t, .3, .5)), bg='glut', z=(1.03, 560, 780), breite=9)
def auf_dich(S):
    x, y = hirn((-60, 760, .82, 1)); k = weich(S.t, .3, .9); u = np.linspace(0, 1, 160); a = np.array([900., 1150.]); m = np.array([1120., 330.]); e = np.array([x + 260 - 60 * k, y - 30]); m2 = np.array([620., 360.]); z = ((1 - u) ** 3)[:, None] * a + (3 * (1 - u) ** 2 * u)[:, None] * m + (3 * (1 - u) * u * u)[:, None] * m2 + (u ** 3)[:, None] * e; d = z[-1] - z[-6]; w = math.atan2(d[1], d[0]); sp = lambda v: e - 110 * np.array([math.cos(w + v), math.sin(w + v)])
    return dict(du=(-60, 760, .82, 1), fig=[z, np.array([sp(.5), e, sp(-.5)])], f=ROT, bg='glut', z=(1.03 + .03 * k, 460, 780), breite=9)
def begegnung(S): k = weich(S.t, 0, 1.6); return dict(du=(40 - 50 * (1 - k), 800, .70, 1), sie=(1040 + 50 * (1 - k), 800, -.70, 1), fig=teil(knaeuel(170, 5, S.t * 1.5), 540, 540), z=(1.0 + .015 * S.t, 540, 760))
def sag_weniger(S): return paar(fig=zwischen(S, 5, 2), z=(1.14, 540, 940), breite=7)
def streichen(S):
    k = weich(S.t, .35, 1.0); x = zw(110, 970, k)
    def text(c, a): c.save(); c.clipRect(skia.Rect.MakeLTRB(x, 0, 1200, 1300)); wort(c, 540, 400, "I don't want to", 122, HELL, a); wort(c, 540, 530, 'sound arrogant,', 122, HELL, a); c.restore(); wort(c, 540, 690, 'but', 150, _mix(HELL, GOLD, k), a)
    return paar(fig=[np.array([(x, 280), (x, 570)], float)], vor=text, z=(1.0, 540, 760), breite=9)
def lauf(S):
    k = weich(S.t, 0, 1.6); u = np.linspace(0, 1, 260); weg = lambda u: np.column_stack([540 + (330 * (1 - u) ** 1.2 + 26) * np.sin(u * 12 + .4), 1180 - 720 * u ** .75]); z = weg(u * max(.03, k)); f = weg(np.array([1.]))[0]
    return dict(fig=[z], bg='gold', z=(1.0 + .05 * S.t, 540, 760), breite=9, vor=lambda c, a: (linie(c, [np.array([f, f - [0, 150], f + [88, -118], f + [0, -86]])], HELL, a, 5), schein(c, float(z[-1][0]), float(z[-1][1]), 120, HELL, .8 * a)))
def traene(S): s = (-120, 330, 1.45, 1); x, y = ort(s, 440, 300); return dict(du=s, fig=teil(TRAENE, x, y + 90 + 60 * weich(S.t, .3, 1.4), .85), f=BLAU, bg='tief', z=(1.02 + .03 * S.t, 480, 760), breite=7, vor=lambda c, a: linie(c, teil('M-60 0 C-30 34 30 34 60 0', x, y - 50, 1.3), HELL, .8 * a, 5))
def frei(S):
    k = weich(S.t, .1, 1.2); w = [2 * math.pi * i / 16 for i in range(16)]; return dict(du=(200, 760, .8, 1), fig=[np.array([(410 + math.cos(v) * 330, 930 + math.sin(v) * 330), (410 + math.cos(v) * (330 + 120 * k + 14 * math.sin(S.T * 4 + i)), 930 + math.sin(v) * (330 + 120 * k + 14 * math.sin(S.T * 4 + i)))]) for i, v in enumerate(w)], bg='gold', z=(1.0, 480, 800), breite=7, hinten=lambda c, a: schein(c, 410, 930, 560, GOLD, .4 * a))
def frag_sie(S): x, y = hirn(SIE); return paar(fig=von(mund(DU), teil(FRAGE, 540, 520, 1.9, 4 * math.sin(S.T * 2))), z=(1.06, 580, 760), vor=lambda c, a: schein(c, x, y, 220, GOLD, .35 * a * weich(S.t, .5, .8)))
def ansagen(S):
    def ringe(c, a): [linie(c, [np.column_stack([mund(DU)[0] + 330 + np.cos(w := np.linspace(-.6, .6, 30)) * r, mund(DU)[1] - 60 + np.sin(w) * r])], ROT, a * (1 - r / 420) * .8, 4) for r in [(S.t * 200 + i * 110) % 330 + 60 for i in range(3)]]
    x, y = mund(DU); return dict(du=DU, fig=[np.array([(x + 14, y - 20), (x + 110, y - 40), (x + 300, y - 170), (x + 300, y + 60), (x + 110, y + 10), (x + 14, y - 5), (x + 14, y - 20)])], f=ROT, bg='glut', vor=ringe, z=(1.02, 520, 860), breite=7)
def licht(S):
    x, y = hirn((230, 800, .80, 1)); seite = [(-60, 980, .42, .9), (130, 1060, .36, .8), (1140, 980, -.42, .9), (960, 1060, -.36, .8)]
    return dict(du=(230, 800, .80, 1), fig=teil(FLAMME, x, y + 8 * math.sin(S.T * 3), 1.15 + .04 * math.sin(S.T * 7)), bg='gold', z=(1.0 + .025 * S.t, 480, 860), breite=7, vor=lambda c, a: (schein(c, x, y, 420, GOLD, .45 * a), [person(c, 'sie' if i % 2 else 'du', (*s[:3], s[3] * a)) for i, s in enumerate(seite)]))
def welche(S): return paar(fig=von(mund(DU), teil(WARN, 540, 540, 1.75)), z=(1.04, 540, 740), vor=lambda c, a: [linie(c, teil(FRAGE, x, y, .6, w), HELL, .8 * a * weich(S.t, .3 + .2 * i, .4), 4) for i, (x, y, w) in enumerate(((250, 480, -12), (840, 480, 12)))])
def kommentar(S): return paar(fig=teil(BLASE, 540, 560, 2.3 + .04 * math.sin(S.T * 3)), z=(1.0, 540, 760), breite=7, bg='gold')
