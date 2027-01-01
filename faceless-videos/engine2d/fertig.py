"""Stimme -> fertiges Video (unter 60 s).
python3 engine2d/fertig.py <szene> <stimme.wav> <ausgabe-ordner> <name> [--kurz 57] [--lang 64]
Erkennt Wortzeiten (faster-whisper), gleicht sie mit dem SKRIPT ab, schneidet fuer die Kurzfassung ganze Saetze heraus,
kuerzt lange Pausen, passt das Tempo an, rendert und legt NUR die Stimme darunter (keine Musik)."""
import sys, os, re, json, subprocess, difflib, importlib, numpy as np
sys.path[:0] = [os.path.dirname(os.path.abspath(__file__)), os.path.join(os.path.dirname(os.path.abspath(__file__)), 'szenen')]
import plan as PL
SR = 48000; HIER = os.path.dirname(os.path.abspath(__file__))

def lade(p, sr=SR): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
ZAHL = "zero one two three four five six seven eight nine ten".split()
def zahlwort(n):
    """730 -> ['seven','hundred','and','thirty'], 49 -> ['fortynine'], 100 -> ['hundred']"""
    T = "x ten twenty thirty forty fifty sixty seventy eighty ninety".split(); T2 = "eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
    if n < 11: return [ZAHL[n]]
    if n < 20: return [T2[n - 11]]
    if n < 100: return [T[n // 10] + (ZAHL[n % 10] if n % 10 else "")]
    if n >= 1000: return [ZAHL[n // 1000], "thousand"] + (zahlwort(n % 1000) if n % 1000 else [])
    return ([ZAHL[n // 100]] if n >= 200 else []) + ["hundred"] + (["and"] + zahlwort(n % 100) if n % 100 else [])
def zahlen(ws):
    """'4%' -> four percent, '2' -> two, '730' -> seven hundred and thirty (Dauer nach Buchstaben verteilt)"""
    r = []
    for w, a, b in ws:
        if w.strip().strip('.,?!') == '%': r.append(('percent', a, b)); continue
        if w.strip().strip('.?!') == ',000': r.append(('thousand', a, b)); continue
        z = re.sub(r"[^0-9%]", "", w)
        if z.rstrip('%').isdigit() and int(z.rstrip('%')) < 10000:
            n = zahlwort(int(z.rstrip('%'))) + (['percent'] if '%' in z else []); g = sum(map(len, n)); t = a
            for q in n: e = t + (b - a) * len(q) / g; r.append((q, t, e)); t = e
        else: r.append((PL.rein(w), a, b))
    q = []                                              # Whisper-Eigenheiten: 'p','m' -> pm, 'u' -> you, 'couchu' -> couch you
    for w, a, b in r:
        if w == 'm' and q and q[-1][0] == 'p': q[-1] = ('pm', q[-1][1], b)
        elif w == 'u': q.append(('you', a, b))
        elif len(w) > 3 and w.endswith('chu'): m = a + (b - a) * .65; q += [(w[:-1], a, m), ('you', m, b)]
        else: q.append((w, a, b))
    return q
def abgleich(name, wav):
    from faster_whisper import WhisperModel
    M = importlib.import_module(name); soll = [PL.rein(w) for s in M.SKRIPT for w in PL.woerter(s[1])]
    seg, _ = WhisperModel("small", device="cpu", compute_type="int8").transcribe(lade(wav, 16000), language="en", word_timestamps=True)
    ist = zahlen([(w.word, w.start, w.end) for s in seg for w in s.words]); Z = [None] * len(soll)
    for a, b, n in difflib.SequenceMatcher(None, soll, [x[0] for x in ist], autojunk=False).get_matching_blocks():
        for i in range(n): Z[a + i] = ist[b + i][1:]
    fehl = [i for i, z in enumerate(Z) if z is None]; print("nicht wortgenau erkannt:", [(i, soll[i]) for i in fehl])
    if len(fehl) > len(soll) * .08: sys.exit("Zu viele Abweichungen zwischen Stimme und Skript - Aufnahme anhoeren: " + " ".join(x[0] for x in ist))
    for i in fehl:                                     # Luecken gleichmaessig fuellen
        a = Z[i - 1][1] if i else 0; j = next((k for k in range(i, len(Z)) if Z[k]), None); b = Z[j][0] if j is not None else a + .3; n = (j - i) if j is not None else 1; Z[i] = (a, a + (b - a) / n)
    # Whisper setzt Wortanfaenge nach Pausen oft in die Stille -> auf den hoerbaren Einsatz schieben
    x = lade(wav, 16000); h = 160; e = np.sqrt([np.mean(x[i:i + 320] ** 2) for i in range(0, len(x) - 320, h)]); lim = np.percentile(e, 90) * .12
    for i, (a, b) in enumerate(Z):
        k = int(a * 100); m = int(b * 100) - 6
        while k < min(m, len(e) - 1) and e[k:k + 3].max() < lim: k += 1
        q = k; still = 0                               # Pause mitten im "Wort" -> es beginnt erst danach
        while q < min(m, len(e)):
            still = still + 1 if e[q] < lim else 0; q += 1
            if still >= 20: 
                while q < min(m, len(e)) and e[q] < lim: q += 1
                k = q; still = 0
        if k / 100 > a + .03: Z[i] = (k / 100, b)
    return M, Z

def schnitt(M, x, Z, kurz, ziel, maxp=.42, ende=.55):
    """Stuecke (Saetze) behalten, Pausen > maxp kuerzen, auf Ziellaenge bringen"""
    n = 0; keep = []
    for f, txt, _ in M.SKRIPT:
        k = len(PL.woerter(txt)); keep += [(i, i == n) for i in range(n, n + k)] if (f or not kurz) else []; n += k
    out, NZ, T = [np.zeros(int(.1 * SR), np.float32)], [], .1; fd = int(.006 * SR)
    def stueck(a, b):
        nonlocal T
        s = x[int(a * SR):int(b * SR)].copy()
        if len(s) > 2 * fd: s[:fd] *= np.linspace(0, 1, fd); s[-fd:] *= np.linspace(1, 0, fd)
        out.append(s); T += len(s) / SR
    i = 0
    while i < len(keep):
        j = i
        while j + 1 < len(keep) and keep[j + 1][0] == keep[j][0] + 1 and Z[keep[j + 1][0]][0] - Z[keep[j][0]][1] <= maxp: j += 1
        a0 = Z[keep[i][0]][0]; b0 = Z[keep[j][0]][1]
        vor = min(.07, max(0, a0 - (Z[keep[i][0] - 1][1] if keep[i][0] else 0)) / 2); nach = min(.16, (Z[keep[j][0] + 1][0] - b0) / 2 if keep[j][0] + 1 < len(Z) else .3)
        s0 = T; stueck(a0 - vor, b0 + nach)
        NZ += [(s0 + Z[keep[q][0]][0] - a0 + vor, s0 + Z[keep[q][0]][1] - a0 + vor) for q in range(i, j + 1)]
        if j + 1 < len(keep): p = max(0, maxp * .8 - vor - nach); out.append(np.zeros(int(p * SR), np.float32)); T += int(p * SR) / SR
        i = j + 1
    v = (NZ[-1][1]) / (ziel - ende); return np.concatenate(out), [(a / v, b / v) for a, b in NZ], v

if __name__ == '__main__':
    name, wav, od, nm = sys.argv[1:5]; A = sys.argv; os.makedirs(od, exist_ok=True); g = lambda k, d: float(A[A.index(k) + 1]) if k in A else d
    M, Z = abgleich(name, wav); x = lade(wav)
    # Regel seit 22.12.2026: alle Videos unter 60 s. Lange Fassung nur noch mit --lang <sek> auf ausdruecklichen Wunsch.
    for art, ziel in ([("lang", g("--lang", 64.))] if "--lang" in A else []) + ([("kurz", g("--kurz", 57.))] if "--kurz" in A or "--lang" not in A else []):
        y, NZ, v = schnitt(M, x, Z, art == "kurz", ziel); print(art, f"Tempo x{v:.2f}")
        if not .85 <= v <= 1.45: print("  !! Tempo ausserhalb des natuerlichen Bereichs - Text anpassen")
        P = PL.bau(name, art == "kurz", NZ); b = os.path.join(od, f"{nm}-{art}"); json.dump(P, open(b + ".json", "w"))
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"atempo={v:.5f},highpass=f=70,loudnorm=I=-14:TP=-1.2:LRA=9", "-ar", str(SR), b + ".wav"], input=y.tobytes(), check=True)
        if "--nur-ton" in A: continue
        subprocess.run([sys.executable, os.path.join(HIER, "render.py"), b + ".json", b + "_stumm.mp4"], check=True)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", b + "_stumm.mp4", "-i", b + ".wav", "-c:v", "copy", "-af", "apad", "-c:a", "aac", "-b:a", "192k", "-t", str(P["dauer"]), "-movflags", "+faststart", b + ".mp4"], check=True); os.remove(b + "_stumm.mp4")
