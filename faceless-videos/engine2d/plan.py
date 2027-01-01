"""Baut den Plan aus SKRIPT + Wortzeiten. zeiten=None -> geschaetzte Zeiten (Vorschau ohne Stimme)."""
import sys, os, json, re, importlib
sys.path[:0] = [os.path.dirname(os.path.abspath(__file__)), os.path.join(os.path.dirname(os.path.abspath(__file__)), 'szenen')]

def saetze(M, kurz): return [s for s in M.SKRIPT if s[0] or not kurz]
def woerter(txt): return [w for w in txt.split() if w != '|']
def rein(w): return re.sub(r"[^a-z0-9']", "", w.lower())

def bau(name, kurz=False, zeiten=None, ende=.55, ziel=None):
    M = importlib.import_module(name); SS = saetze(M, kurz); Z = []; T = .1
    if zeiten is None:
        for s in SS:
            for w in woerter(s[1]): dt = .13 + .042 * len(rein(w)); Z.append((T, T + dt)); T += dt + (.32 if re.search(r'[.?!]', w) else 0)
        if ziel: k = (ziel - ende) / Z[-1][1]; Z = [(a * k, b * k) for a, b in Z]
    else: Z = zeiten
    dauer = Z[-1][1] + ende; shots, gr = [], []; n = 0
    for _, txt, sh in SS:
        ws = woerter(txt); 
        for nm, k in sh: shots.append(dict(name=nm, i=n + k))
        i = n
        for teil in txt.split('|'):
            g = [dict(txt=re.sub(r'[*"]', '', w).rstrip('.,').upper(), key='*' in w, t=Z[i + q][0]) for q, w in enumerate(teil.split())]; i += len(g)
            gr.append(dict(t0=g[0]['t'] - .03, w=g, gross=1.5 if len(g) == 1 and g[0]['key'] else 1., e=Z[i - 1][1]))
        n += len(ws)
    for a, b in zip(gr, gr[1:] + [None]): a['t1'] = min(b['t0'], a['e'] + .7) if b else dauer
    for q, s in enumerate(shots):
        s['t0'] = 0. if q == 0 else round((Z[s['i']][0] - .06) * 30) / 30
    for q, s in enumerate(shots):
        s['t1'] = shots[q + 1]['t0'] if q + 1 < len(shots) else dauer; e = shots[q + 1]['i'] if q + 1 < len(shots) else len(Z); s['w'] = [Z[k][0] - s['t0'] for k in range(s['i'], e)]
    return dict(szene=name, dauer=round(dauer * 30) / 30, shots=shots, gruppen=gr)

if __name__ == '__main__':
    P = bau(sys.argv[1], '--kurz' in sys.argv, ziel=float(sys.argv[sys.argv.index('--ziel') + 1]) if '--ziel' in sys.argv else None); json.dump(P, open(sys.argv[2], 'w')); print(P['dauer'], len(P['shots']), "Einstellungen")
