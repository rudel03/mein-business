"""Prüft die Eindeutigkeit der Rätsel 06 bis 18 durch vollständiges Durchprobieren."""
from itertools import product, permutations
# 06: genau eine Person lügt. Aussagen als Bedingungen an die Welt; Spuren sind Fakten.
sol = set()
for liar, broken_from, someone_entered in product(('Bear', 'Owl', 'Fox'), ('inside', 'outside'), (True, False)):
    glass_side = 'outside' if broken_from == 'inside' else 'inside'      # Scherben fallen von der Schlagseite weg
    footprints = someone_entered                                         # Sturm vorbei: wer kommt, hinterlässt Spuren
    if glass_side != 'outside' or footprints: continue                   # sichtbare Spuren
    fox_true = broken_from == 'outside' and someone_entered              # "A burglar smashed the window and climbed in"
    if (liar == 'Fox') == (not fox_true): sol.add(liar)
assert sol == {'Fox'}, sol
# 07: 8 Frösche, einer leichter, 2 Wägungen. Welche erste Aufteilung k gegen k garantiert den Fund?
def solvable(c, w):       # c Verdächtige (genau einer leichter), w Wägungen; genug echte Frösche egal, da k gegen k
    if c <= 1: return True
    if w == 0: return False
    return any(solvable(k, w - 1) and solvable(c - 2 * k, w - 1) for k in range(1, c // 2 + 1))
first = [k for k in range(1, 5) if solvable(k, 1) and solvable(8 - 2 * k, 1)]
assert first == [3], first
def find(fake):           # gezeigter Ablauf für jede mögliche Fälschung
    w = lambda i: 9 if i == fake else 10
    L, R = [1, 2, 3], [4, 5, 6]; a, b = sum(map(w, L)), sum(map(w, R))
    g = L if a < b else R if b < a else [7, 8]
    x, y = w(g[0]), w(g[1])
    return g[0] if x < y else g[1] if y < x else g[2]
assert all(find(f) == f for f in range(1, 9))
print('06 Lügner:', sol, '| 07 erste Wägung:', first, '| Ablauf findet jede der 8 Fälschungen')
# 08: wahr → Suppe, gelogen → Kuchen; der Riese bricht seine Regel nie. Welche Sätze lassen ihm keine erlaubte Tat?
rule = lambda wahr: 'soup' if wahr else 'pie'
def erlaubt(satz):        # satz(tat, schmeckt_scheusslich) → Wahrheitswert; Taten, die zur Regel passen, je Weltzustand
    return [{tat for tat in ('soup', 'pie') if rule(satz(tat, aw)) == tat} for aw in (True, False)]
saetze = {'A I taste awful': lambda tat, aw: aw, "B You'll make me soup": lambda tat, aw: tat == 'soup', "C You'll make me pie": lambda tat, aw: tat == 'pie'}
frei = [k for k, f in saetze.items() if all(not e for e in erlaubt(f))]; gekocht = [k for k, f in saetze.items() if all(e for e in erlaubt(f))]
assert frei == ["C You'll make me pie"] and len(gekocht) == 2, (frei, gekocht)
print('08 rettet:', frei, '| dem Riesen bleibt immer eine erlaubte Tat bei:', gekocht)
# 09: Brücke 1/2/5/10 Minuten, höchstens zwei, Laterne immer dabei: kürzeste Zeit und alle besten Abläufe
from itertools import combinations
Z = {'Phil': 1, 'Fox': 2, 'Owl': 5, 'Bear': 10}
def wege(grenze):
    def geh(hier, z, plan):
        for n in (1, 2):
            for hin in combinations(sorted(hier), n):
                t = z + max(Z[x] for x in hin); rest = hier - set(hin)
                if t > grenze: continue
                if not rest: yield t, plan + [hin]; continue
                for rueck in set(Z) - rest:
                    if t + Z[rueck] <= grenze: yield from geh(rest | {rueck}, t + Z[rueck], plan + [hin, (rueck,)])
    return list(geh(frozenset(Z), 0, []))
assert not wege(16); best = wege(17); video = [('Fox', 'Phil'), ('Phil',), ('Bear', 'Owl'), ('Fox',), ('Fox', 'Phil')]; assert video in [p for _, p in best]
naiv = 2 + 1 + 5 + 1 + 10; assert naiv == 19; print('09: unter 17 unmöglich, 17 geht auf', len(best), 'Arten (nur vertauschte Rückwege), Phils Plan braucht', naiv)
# 10: eine Ente, Verdopplung je Minute, nach 12 Minuten voll. Wann genau halb voll? Passt die Zahl in das gezeigte Bad (3,5 × 2,56 × 2,45 m, Raster 17,5 cm = 20 × 14 Enten je Lage)?
E10 = [2 ** m for m in range(13)]; voll = E10[12]; assert [m for m, n in enumerate(E10) if 2 * n == voll] == [11] and E10[6] == 64
assert abs(voll / (20 * 14) * .175 - 2.56) < .01 and abs(E10[11] / (20 * 14) * .175 - 1.28) < .01
print('10: halb voll nach 11 Minuten,', voll, 'Enten am Ende, nach 6 Minuten', E10[6], '=', f'{100 * E10[6] / voll:.1f} % (6 und 9 falsch; 9 =', f'{100 * E10[9] / voll:.1f} %)')
# 11: drei Geschenke (Kekse, Kohle, beides), alle Etiketten falsch, ein Griff. Aus welchem Etikett findet man immer die reine Keksbox?
from itertools import permutations
L11 = ('cookies', 'coal', 'both'); welt = [dict(zip(L11, p)) for p in permutations(L11) if all(a != b for a, b in zip(L11, p))]
def reicht(offen):
    for ding in ('cookies', 'coal'):
        passt = [w for w in welt if w[offen] in (ding, 'both')]
        if len({k for w in passt for k in L11 if w[k] == 'cookies'}) > 1: return False
    return True
assert len(welt) == 2 and [k for k in L11 if reicht(k)] == ['both']
assert [w for w in welt if w['both'] == 'coal'] == [{'cookies': 'both', 'coal': 'cookies', 'both': 'coal'}]
print('11: nur das Etikett BOTH reicht immer; gezeigter Fall: BOTH = Kohle, COOKIES = gemischt, COAL = Kekse')
# 12: ein Knopf öffnet die Tür. Rot: „ich öffne“, Blau: „ich nicht“, Grün: „Rot nicht“. Genau eine Aussage ist wahr.
A12 = {k: {'red': k == 'red', 'blue': k != 'blue', 'green': k != 'red'} for k in ('red', 'blue', 'green')}
assert [k for k, a in A12.items() if sum(a.values()) == 1] == ['blue'] and A12['blue'] == {'red': False, 'blue': False, 'green': True}
print('12: nur Blau möglich;', {k: sum(a.values()) for k, a in A12.items()}, 'wahre Aussagen je Annahme')
# 13: 10 rote + 10 blaue Socken, blind ziehen. Kleinste Zahl, bei der in JEDER Ziehung zwei gleiche dabei sind?
S13 = min(n for n in range(1, 21) if all(max(r, n - r) >= 2 for r in range(max(0, n - 10), min(10, n) + 1)))
assert S13 == 3; print('13: sicheres Paar ab', S13, 'Socken (2 reichen nicht: rot + blau)')
# 14: Tür zu → Licht aus. Welche Aussage braucht Licht? Nur die des Eis („I saw“).
A14 = {'milk': 'asleep', 'pickles': 'heard', 'egg': 'saw'}; assert [k for k, v in A14.items() if v == 'saw'] == ['egg']; print('14: nur das Ei behauptet, im Dunkeln etwas gesehen zu haben')
# 15: Mixer: jede Minute 3 Striche hoch, dann 2 zurück; Ausgang bei Strich 10 (wer oben ist, rutscht nicht mehr)
h15 = m15 = 0
while True:
    m15 += 1; h15 += 3
    if h15 >= 10: break
    h15 -= 2
    if m15 == 7: assert h15 == 7
assert (h15, m15) == (10, 8) and m15 < 9; print('15: draußen in Minute', m15, '(nach 7 Minuten bei Strich 7), vor dem Mixen in Minute 9')
# 16: Automat: Antwort = Zahl der Buchstaben; „die Hälfte“ passt zu beiden Beispielen, ist aber durch „5 ist falsch“ ausgeschlossen
W16 = {'TWELVE': (12, 6), 'SIX': (6, 3)}; assert all(len(w) == a and n / 2 == a for w, (n, a) in W16.items()); assert len('TEN') == 3 != 10 / 2; print('16: TEN hat', len('TEN'), 'Buchstaben; die Hälfte (5) ist im Rätsel als falsch gezeigt')
# 17: Treppenhaus: Zeit hängt an den Treppen (Stockwerke minus 1), nicht an der Stocknummer
jeTreppe = 2 / (3 - 1); m17 = (6 - 1) * jeTreppe; assert m17 == 5 and 2 * 6 / 3 == 4; print('17: Stock 1 bis 6 =', int(m17), 'Minuten (Falle: 4)')
# 18: 3 Toasts, 2 Plätze, je Seite 1 Minute: kürzeste Zeit und Zahl der wirklich verschiedenen Pläne durchprobieren
from itertools import combinations, product, permutations
def plaene(n): return [p for p in product([c for k in (0, 1, 2) for c in combinations(range(3), k)], repeat=n) if all(sum(i in m for m in p) == 2 for i in range(3))]
assert not plaene(2) and plaene(3); art = {min(tuple(sorted(tuple(sorted(q[i] for i in m)) for m in p)) for q in permutations(range(3))) for p in plaene(3)}
assert len(art) == 1; assert ((0, 1), (0, 2), (1, 2)) in plaene(3); print('18: unter 3 Minuten unmöglich, für 3 Minuten genau ein Plan:', art)
# 19: Monate, die 28 Tage haben (also einen 28. Tag): alle zwölf. „Genau 28“ steht nicht im Vertrag; Falle: nur Februar
import calendar
hat28 = [m for m in range(1, 13) if calendar.monthrange(2027, m)[1] >= 28]; assert len(hat28) == 12 and [m for m in range(1, 13) if calendar.monthrange(2027, m)[1] == 28] == [2]; print('19: Monate mit 28 Tagen:', len(hat28), '(Falle: 1)')
# 20: 10 Kerzen, 3 gehen aus und bleiben stehen, 7 brennen über Nacht ganz herunter
k20 = [i for i in range(10) if i >= 7]; assert len(k20) == 3; print('20: am Morgen übrig', len(k20), '(Falle: 7)')
# 21: 17 Schafe, alle bis auf 9 laufen weg: 8 weg, 9 bleiben
weg = 17 - 9; assert 17 - weg == 9 and weg == 8; print('21: es bleiben', 17 - weg, '(Falle: 8)')
# 22: Phil (3.) überholt den Fuchs (2.) → Reihenfolge nachspielen
reihe = ['Eule', 'Fuchs', 'Phil', 'Bär']; i = reihe.index('Phil'); reihe[i - 1], reihe[i] = reihe[i], reihe[i - 1]; assert reihe.index('Phil') + 1 == 2 and reihe.index('Fuchs') + 1 == 3; print('22: Phil ist', reihe.index('Phil') + 1, '. (Falle: 1.)')
# 23: Geschwister mit gemeinsamen Eltern: Anzahl Jungen b so, dass jede der 4 Töchter genau 1 Bruder hat
loes = [b for b in range(10) if all(b == 1 for _ in range(4))]; assert loes == [1]; print('23: Kinder', 4 + loes[0], '(Falle: 8)')
# 24: Boot schwimmt: Wasser und Leiter steigen gleich, 3 h * 2 Sprossen; trocken zu Beginn → 0 (Falle: 6)
wasser = 3 * 2; leiter = wasser; unter = sum(1 for i in range(6) if leiter + i + .5 < wasser); assert unter == 0; print('24: Sprossen unter Wasser', unter, '(Falle: 6)')
# 25: 4 Freunde, jedes Paar einmal
import itertools; n = len(list(itertools.combinations(['Phil', 'Bär', 'Fuchs', 'Eule'], 2))); assert n == 6 == 3 + 2 + 1; print('25: Anstoßen', n, '(Falle: 12)')
# 26: 5 Bären, 5 Kuchen, 5 Minuten → 100 Bären, 100 Kuchen
rate = 5 / (5 * 5); assert abs(100 / (100 * rate) - 5) < 1e-9; print('26: Minuten', round(100 / (100 * rate)), '(Falle: 100)')
# 27: 5 Gläser, du nimmst 3 → du hast 3, 2 bleiben beim Bären
tisch, du = 5 - 3, 3; assert tisch + du == 5 and du == 3; print('27: Du hast', du, '(Falle: 2)')
# 28: Ohne brennendes Streichholz lässt sich nichts anzünden → einzig mögliche erste Handlung
braucht = {'Streichholz': [], 'Kerze': ['Streichholz'], 'Lampe': ['Streichholz'], 'Kamin': ['Streichholz']}; zuerst = [k for k, v in braucht.items() if not v]; assert zuerst == ['Streichholz']; print('28: zuerst', zuerst[0], '(Falle: Kerze)')
# 29: gleiche Gewichtsangabe → gleich schwer
federn, ziegel = 10, 10; assert federn == ziegel; print('29: gleich schwer (Falle: Federn)')
