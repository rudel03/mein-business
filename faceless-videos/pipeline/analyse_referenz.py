"""Referenzvideo zerlegen, damit Claude den Stil sehen und nachbauen kann.

Aufruf:  python3 -I pipeline/analyse_referenz.py <video> <ausgabe-ordner>
Ergebnis im Ausgabe-Ordner:
  analyse.md        – Zahlen: Länge, Schnitte/Minute, Ø Einstellungsdauer, Sprechtempo, Pausen, Hook (erste 3 s), Lautheit
  analyse.json      – dieselben Daten maschinenlesbar + Wort-Zeitstempel
  schnitte_NN.jpg   – Kontaktbogen: ein Bild pro erkannter Einstellung (mit Zeitstempel)
  raster_NN.jpg     – Kontaktbogen: jede Sekunde ein Bild (für Bewegung, Untertitel-Position, Übergänge)
  hook_NN.jpg       – die ersten 3 Sekunden in 6 Bildern (Hook ist am wichtigsten)
Das Video selbst wird nur gelesen, nie ausgeführt.
"""
import json, os, re, subprocess, sys
import numpy as np


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def probe(path):
    r = run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type,width,height,r_frame_rate",
             "-of", "json", path])
    d = json.loads(r.stdout)
    v = next((s for s in d["streams"] if s["codec_type"] == "video"), {})
    num, den = (v.get("r_frame_rate", "30/1").split("/") + ["1"])[:2]
    return dict(dauer=float(d["format"]["duration"]), breite=v.get("width"), hoehe=v.get("height"),
                fps=round(float(num) / float(den or 1), 2), ton=any(s["codec_type"] == "audio" for s in d["streams"]))


def schnitte(path, schwelle=0.32):
    r = run(["ffmpeg", "-hide_banner", "-i", path, "-vf", f"select='gt(scene,{schwelle})',showinfo", "-an", "-f", "null", "-"])
    return [float(m) for m in re.findall(r"pts_time:([0-9.]+)", r.stderr)]


def bilder(path, zeiten, out, prefix, beschriftung=True, spalten=4, breite=270):
    tmp = os.path.join(out, "_frames"); os.makedirs(tmp, exist_ok=True)
    dateien = []
    for i, t in enumerate(zeiten):
        f = os.path.join(tmp, f"{prefix}_{i:03d}.jpg")
        vf = f"scale={breite}:-2"
        if beschriftung:
            vf += f",drawtext=text='{t:.1f}s':x=8:y=8:fontsize=22:fontcolor=yellow:box=1:boxcolor=black@0.6"
        run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.3f}", "-i", path, "-frames:v", "1", "-vf", vf, f])
        if os.path.exists(f): dateien.append(f)
    bogen = []
    for b, start in enumerate(range(0, len(dateien), spalten * 3)):
        teil = dateien[start:start + spalten * 3]
        if not teil: break
        o = os.path.join(out, f"{prefix}_{b + 1:02d}.jpg")
        inputs = sum([["-i", f] for f in teil], [])
        n = len(teil); cols = min(spalten, n); rows = (n + cols - 1) // cols
        # xstack-Layout: Spalte*Breite, Zeile*Höhe (alle Bilder gleich groß)
        layout = "|".join(f"{'+'.join(['w0'] * (i % cols)) or '0'}_{'+'.join(['h0'] * (i // cols)) or '0'}" for i in range(n))
        if n == 1: run(["ffmpeg", "-v", "error", "-y", "-i", teil[0], o])
        else: run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", f"xstack=inputs={n}:layout={layout}:fill=black", o])
        bogen.append(o)
    for f in dateien: os.remove(f)
    os.rmdir(tmp)
    return bogen


def transkript(path):
    from faster_whisper import WhisperModel
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout
    audio = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    if len(audio) < 16000: return [], ""
    wm = WhisperModel("small", device="cpu", compute_type="int8")
    segs, info = wm.transcribe(audio, word_timestamps=True)
    worte = [dict(w=w.word.strip(), s=round(w.start, 2), e=round(w.end, 2)) for s in segs for w in s.words]
    return worte, info.language


def lautheit(path):
    r = run(["ffmpeg", "-hide_banner", "-i", path, "-af", "ebur128", "-f", "null", "-"])
    m = re.findall(r"I:\s+(-?[0-9.]+) LUFS", r.stderr)
    return float(m[-1]) if m else None


def main(video, out):
    os.makedirs(out, exist_ok=True)
    info = probe(video)
    D = info["dauer"]
    cuts = schnitte(video)
    shots = [0.0] + cuts
    laengen = [b - a for a, b in zip(shots, shots[1:] + [D])]
    mitten = [a + l / 2 for a, l in zip(shots, laengen)]
    worte, sprache = transkript(video) if info["ton"] else ([], "")
    text = " ".join(w["w"] for w in worte)
    sprech = sum(w["e"] - w["s"] for w in worte)
    pausen = [round(b["s"] - a["e"], 2) for a, b in zip(worte, worte[1:]) if b["s"] - a["e"] > 0.35]
    hook = " ".join(w["w"] for w in worte if w["s"] < 3.0)
    daten = dict(datei=os.path.basename(video), **info,
                 schnitte=len(cuts), schnitte_pro_minute=round(len(cuts) / D * 60, 1),
                 einstellung_mittel_s=round(sum(laengen) / len(laengen), 2), einstellung_min_s=round(min(laengen), 2),
                 einstellung_max_s=round(max(laengen), 2), schnitt_zeiten=[round(c, 2) for c in cuts],
                 sprache=sprache, woerter=len(worte), woerter_pro_minute=round(len(worte) / D * 60) if worte else 0,
                 sprechanteil=round(sprech / D, 2) if worte else 0, lange_pausen=pausen, hook_erste_3s=hook,
                 lautheit_lufs=lautheit(video) if info["ton"] else None, transkript=text, wort_zeiten=worte)
    json.dump(daten, open(os.path.join(out, "analyse.json"), "w"), ensure_ascii=False, indent=1)
    b1 = bilder(video, mitten, out, "schnitte")
    b2 = bilder(video, [t + 0.5 for t in range(int(D))], out, "raster")
    b3 = bilder(video, [i * 0.5 for i in range(6)], out, "hook", spalten=6)
    with open(os.path.join(out, "analyse.md"), "w") as f:
        f.write(f"# Analyse: {daten['datei']}\n\n")
        f.write(f"- Länge **{D:.1f} s**, {info['breite']}×{info['hoehe']}, {info['fps']} fps, Ton: {'ja' if info['ton'] else 'nein'}\n")
        f.write(f"- Schnitte: **{len(cuts)}** ({daten['schnitte_pro_minute']}/min), Einstellung Ø **{daten['einstellung_mittel_s']} s** (min {daten['einstellung_min_s']}, max {daten['einstellung_max_s']})\n")
        f.write(f"- Sprache: {sprache or '–'}, **{daten['woerter_pro_minute']} Wörter/min**, Sprechanteil {int(daten['sprechanteil'] * 100)} %, lange Pausen (>0,35 s): {len(pausen)}\n")
        f.write(f"- Lautheit: {daten['lautheit_lufs']} LUFS\n- Hook (erste 3 s): „{hook}“\n\n## Transkript\n{text}\n\n")
        f.write("## Bilder\n" + "\n".join(f"- {os.path.basename(x)}" for x in b3 + b1 + b2) + "\n")
    print(open(os.path.join(out, "analyse.md")).read())


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
