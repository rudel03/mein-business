#!/usr/bin/env python3
"""Prüft FERTIGE Shorts jedes Kanals gegen PRODUKTIONSREGELN.md (§5–§7). Kostet keine Credits.
Aufruf:  python3 pipeline/shorts_check.py <ausgabe-ordner> <video.mp4> [weitere.mp4 …]
Ausgabe: Ampel je Video + <name>_check.jpg (Bilder bei 0,0 / 0,5 / 1,0 s und die letzte Sekunde) + <name>_check.json.
Das Programm findet Verdachtsstellen. Ob Bild 0 das Problem zeigt, entscheidet nur das Auge."""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np
AUFRUF = re.compile(r"\b(comments?|follow|subscribe|like (this|and)|save this|tell me|let me know|drop (it|your)|kommentar\w*|kommentier\w*|schreib\S*\s.{0,25}(drunter|runter|rein|unten|kommentar)|folgt?\b(?= uns| mir| für)|abonnier\w*)", re.I)
DU = re.compile(r"\b(you|your|you're|you've|yourself|du|dir|dich|dein\w*)\b", re.I)
B, H, FPS = 90, 160, 10

def probe(f):
    d = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", f], capture_output=True, text=True, check=True).stdout)
    return float(d["format"]["duration"])

def bewegung(f):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-an", "-vf", f"fps={FPS},scale={B}:{H},format=gray", "-f", "rawvideo", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(r, np.uint8).reshape(-1, H, B).astype(np.float32)
    x = x[:, : int(H * .66)]                       # ohne Untertitel-Zone, sonst zählt der Text als Bewegung
    d = np.abs(np.diff(x, axis=0))
    return d.mean((1, 2)), (d > 12).mean((1, 2))    # mittlere Änderung, Anteil deutlich geänderter Fläche

def stellen(ruhig, mind):
    aus, s = [], None
    for i, r in enumerate(list(ruhig) + [False]):
        if r and s is None: s = i
        if not r and s is not None:
            if (i - s) / FPS >= mind: aus.append((round(s / FPS, 1), round(i / FPS, 1)))
            s = None
    return aus

def text(f):
    from faster_whisper import WhisperModel
    a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
    seg, i = WhisperModel("base", compute_type="int8", cpu_threads=2).transcribe(a, beam_size=1, word_timestamps=True)
    w = [x for s in seg for x in s.words]; saetze, k = [], []
    for x in w:
        k.append(x)
        if re.search(r"[.!?…]$", x.word.strip()): saetze.append((k[0].start, k[-1].end, "".join(y.word for y in k).strip())); k = []
    if k: saetze.append((k[0].start, k[-1].end, "".join(y.word for y in k).strip()))
    return saetze, i.language

def start_wucht(f):
    """Anteil der Bildfläche (ohne Untertitel), der zwischen 0,0 und 0,5 s deutlich anders wird. PRODUKTIONSREGELN §0."""
    r = subprocess.run(["ffmpeg", "-v", "error", "-t", "0.75", "-i", f, "-vf", "fps=10,scale=108:192,crop=108:130:0:10", "-pix_fmt", "gray", "-f", "rawvideo", "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(r, np.uint8).reshape(-1, 130, 108).astype(float); return float((abs(a[5] - a[0]) > 25).mean() * 100)

def pruefe(f, aus):
    n = Path(f).stem; D = probe(f); m, fl = bewegung(f); S, sp = text(f); z = []
    ampel = lambda ok, t, warn=False: z.append(("✅ " if ok else "⚠️ " if warn else "❌ ") + t)
    ampel(D < 58.05, f"Länge {D:.1f} s" + (" (Richtwert 40–50 s)" if D > 50 else ""), False)
    r = start_wucht(f); ampel(r >= 25, f"Wucht am Anfang: {r:.0f} % des Bildes ändern sich in der ersten halben Sekunde (Pflicht ab 25 %; Klo-Verleih 53, Hundehaufen 13)")
    erst = " ".join(s[2] for s in S if s[0] < 3.2) or (S[0][2] if S else "")
    ampel(bool(DU.search(erst)), f"Zuschauer im ersten Satz: „{erst}“", True)
    st = stellen(m < .35, 1.0); ampel(not st, "Kein Stillstand ab 1 s" if not st else "Kaum Bewegung: " + ", ".join(f"{a}–{b} s" for a, b in st))
    schnitt = np.where(fl > .38)[0]; t = [0.0]
    for i in schnitt:
        if (i + 1) / FPS - t[-1] >= .4: t.append((i + 1) / FPS)
    t.append(D); lang = max(zip(np.diff(t), t)); ampel(lang[0] <= 6, f"Etwa {len(t)-2} harte Bildwechsel, längste Einstellung {lang[0]:.1f} s ab {lang[1]:.1f} s (Kamerafahrten zählen nicht)", True)
    # Sekunde 3-10: dort verlieren unsere Videos die meisten Zuschauer (wissen/eigene-zahlen-2026-12-25.md)
    fr = [(min(b, 10) - max(x, 3), x, b) for x, b in zip(t, t[1:]) if b > 3 and x < 10]; fl_ = max(fr)
    ampel(fl_[0] <= 2.5, f"Sekunde 3–10: längste Einstellung {fl_[0]:.1f} s ({fl_[1]:.1f}–{fl_[2]:.1f} s, Ziel höchstens 2,5 s)", True)
    ende = [s for s in S if s[0] > D * .7]; cta = [s for s in ende if AUFRUF.search(s[2])]
    if cta:                                        # die Frage direkt davor gehört zum Aufruf
        i = S.index(cta[0])
        while i and S[i - 1][2].endswith("?") and S[i - 1][0] > D * .7: i -= 1; cta.insert(0, S[i])
    ampel(not cta, "Kein Aufruf am Ende" if not cta else f"Aufruf bei {cta[0][0]:.1f} s, {D-cta[0][0]:.1f} s = {(D-cta[0][0])/D*100:.0f} % des Videos: „{' '.join(s[2] for s in cta)}“")
    if S: ampel(D - S[-1][1] < 1.2, f"Nach dem letzten Wort noch {D-S[-1][1]:.1f} s", True); z.append(f"   Letzter Satz: „{S[-1][2]}“")
    zeiten = [0, .5, 1, max(0, D - 1), max(0, D - .35)]
    for k, x in enumerate(zeiten): subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", f"{x:.2f}", "-i", f, "-frames:v", "1", "-vf", "scale=270:-2", f"{aus}/_{n}_{k}.jpg"], check=True)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"{aus}/_{n}_%d.jpg", "-vf", "tile=5x1", "-frames:v", "1", f"{aus}/{n}_check.jpg"], check=True)
    for k in range(5): Path(f"{aus}/_{n}_{k}.jpg").unlink(missing_ok=True)
    json.dump(dict(video=n, dauer=D, sprache=sp, saetze=S, stillstand=st, bewegung=[round(float(x), 2) for x in m], ergebnis=z), open(f"{aus}/{n}_check.json", "w"), ensure_ascii=False, indent=1)
    print(f"\n== {n}\n" + "\n".join(z))

if __name__ == "__main__":
    if len(sys.argv) < 3: sys.exit(__doc__)
    Path(sys.argv[1]).mkdir(parents=True, exist_ok=True)
    for f in sys.argv[2:]: pruefe(f, sys.argv[1])
