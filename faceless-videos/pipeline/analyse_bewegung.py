"""Bewegung, Schnitt und Tempo eines Videos über JEDES Bild messen (nicht nur Stichproben).

Aufruf:  python3 -I pipeline/analyse_bewegung.py <video> <ausgabe-ordner>
Misst mit optischem Fluss (OpenCV Farnebäck) zwischen allen aufeinanderfolgenden Bildern:
  - Kamerabewegung je Einstellung: statisch / Schwenk / Neigung / Zoom rein-raus / Drehung / Fahrt / Handkamera
  - Bewegungsintensität pro Sekunde (Tempo-Kurve) und „Energie“ je Einstellung
  - Art jedes Übergangs: harter Schnitt / Blende (über Schwarz/Weiß) / Wischer (Bewegungsunschärfe) / Zoom-Kick danach
  - Rhythmus: Einstellungslängen-Verlauf, Beschleunigung zum Ende
Ton: Musik-Tempo (BPM), Schnitte auf dem Beat, Lautstärke-Verlauf, Sprechtempo je 5 s (aus analyse.json, falls vorhanden)
Ergebnis: bewegung.json, bewegung.md, tempo_kurve.png
"""
import json, os, subprocess, sys
import numpy as np
import cv2

W = 180  # Analysebreite (reicht für Kamerabewegung, schnell)


def frames(path):
    info = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,r_frame_rate",
                           "-of", "csv=p=0", path], capture_output=True, text=True).stdout.strip().split(",")
    w, h = int(info[0]), int(info[1]); num, den = info[2].split("/"); fps = float(num) / float(den)
    H = int(round(h * W / w / 2) * 2)
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", path, "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "gray", "-"],
                         stdout=subprocess.PIPE)
    n = W * H
    while True:
        b = p.stdout.read(n)
        if len(b) < n: break
        yield np.frombuffer(b, np.uint8).reshape(H, W)
    return fps


def messen(path):
    probe = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", path],
                           capture_output=True, text=True).stdout.strip().split("/")
    fps = float(probe[0]) / float(probe[1] if len(probe) > 1 else 1)
    rows, prev = [], None
    for i, f in enumerate(frames(path)):
        lum = float(f.mean())
        if prev is None:
            rows.append(dict(t=0, lum=lum, diff=0, mag=0, dx=0, dy=0, zoom=0, rot=0)); prev = f; continue
        diff = float(np.abs(f.astype(np.int16) - prev.astype(np.int16)).mean())
        flow = cv2.calcOpticalFlowFarneback(prev, f, None, 0.5, 3, 15, 3, 5, 1.2, 0)
        H, Wd = f.shape; ys, xs = np.mgrid[0:H, 0:Wd]; cx, cy = (Wd - 1) / 2, (H - 1) / 2
        rx, ry = xs - cx, ys - cy; r = np.sqrt(rx ** 2 + ry ** 2) + 1e-6
        fx, fy = flow[..., 0], flow[..., 1]
        dx, dy = float(fx.mean()), float(fy.mean())
        ex, ey = fx - dx, fy - dy                                   # ohne Schwenk
        zoom = float(((ex * rx + ey * ry) / r).mean())               # radial: + = rein, - = raus
        rot = float(((ex * -ry + ey * rx) / r).mean())               # tangential
        mag = float(np.sqrt(fx ** 2 + fy ** 2).mean())
        rows.append(dict(t=round(i / fps, 3), lum=lum, diff=diff, mag=mag, dx=dx, dy=dy, zoom=zoom, rot=rot))
        prev = f
    return fps, rows


def schnitte_finden(rows, fps):
    d = np.array([r["diff"] for r in rows]); med = np.median(d[1:]) + 1e-6
    cuts = [i for i in range(1, len(d)) if d[i] > max(18, 6 * med) and (i < 2 or d[i] > 2.5 * d[i - 1])]
    out = []
    for c in cuts:
        if not out or c - out[-1] > fps * 0.25: out.append(c)
    return out


def uebergang(rows, c, fps):
    k = int(fps * 0.3); a = rows[max(0, c - k):c]; b = rows[c:c + k]
    lum = [r["lum"] for r in a + b]
    if min(lum) < 12: return "Blende über Schwarz"
    if max(lum) > 240: return "Blende über Weiß"
    blur = np.mean([r["mag"] for r in a[-3:]] + [r["mag"] for r in b[:3]]) if a and b else 0
    if blur > 6: return "Wischer (Bewegungsunschärfe)"
    z = [r["zoom"] for r in b[:int(fps * 0.4)]]
    if z and abs(np.mean(z)) > 0.35: return "harter Schnitt + Zoom-Kick"
    return "harter Schnitt"


def kamera(seg):
    if len(seg) < 3: return "zu kurz", 0
    dx = np.array([r["dx"] for r in seg]); dy = np.array([r["dy"] for r in seg]); z = np.array([r["zoom"] for r in seg])
    rot = np.array([r["rot"] for r in seg]); mag = np.array([r["mag"] for r in seg])
    jitter = float(np.std(np.diff(dx)) + np.std(np.diff(dy)))
    m = dict(Schwenk=abs(dx.mean()), Neigung=abs(dy.mean()), Zoom=abs(z.mean()) * 2.2, Drehung=abs(rot.mean()) * 2.2)
    art, wert = max(m.items(), key=lambda kv: kv[1])
    energie = float(mag.mean())
    if energie < 0.15: return "statisch", energie
    namen = []
    if wert > 0.12:
        if art == "Schwenk": namen.append("Schwenk " + ("nach links" if dx.mean() > 0 else "nach rechts"))
        elif art == "Neigung": namen.append("Neigung " + ("nach oben" if dy.mean() > 0 else "nach unten"))
        elif art == "Zoom": namen.append("Zoom/Fahrt " + ("rein" if z.mean() > 0 else "raus"))
        else: namen.append("Drehung/Orbit")
        zweit = sorted(m.items(), key=lambda kv: -kv[1])[1]
        if zweit[1] > 0.6 * wert: namen.append("+ " + zweit[0])
    else:
        namen.append("Bewegung im Bild, Kamera ruhig")
    if jitter > 0.35: namen.append("(Handkamera-Wackeln)")
    return " ".join(namen), energie


def ton(path, cut_times, D):
    import librosa
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "s16le", "-ac", "1", "-ar", "22050", "-"], capture_output=True).stdout
    y = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    if len(y) < 22050: return {}
    tempo, beats = librosa.beat.beat_track(y=y, sr=22050)
    bt = librosa.frames_to_time(beats, sr=22050)
    rms = librosa.feature.rms(y=y)[0]; rt = librosa.times_like(rms, sr=22050)
    auf_beat = sum(1 for c in cut_times if len(bt) and np.min(np.abs(bt - c)) < 0.1)
    lautheit_s = [float(20 * np.log10(rms[(rt >= s) & (rt < s + 1)].mean() + 1e-6)) for s in range(int(D))]
    return dict(bpm=round(float(np.atleast_1d(tempo)[0])), beats=len(bt), schnitte_auf_beat=auf_beat,
                anteil_auf_beat=round(auf_beat / max(1, len(cut_times)), 2), lautheit_db_pro_s=[round(x, 1) for x in lautheit_s])


def main(video, out):
    os.makedirs(out, exist_ok=True)
    fps, rows = messen(video)
    D = rows[-1]["t"]
    cuts = schnitte_finden(rows, fps)
    grenzen = [0] + cuts + [len(rows)]
    shots = []
    for a, b in zip(grenzen, grenzen[1:]):
        seg = rows[a + 1:b]; art, en = kamera(seg)
        shots.append(dict(start=round(rows[a]["t"], 2), dauer=round((b - a) / fps, 2), kamera=art, energie=round(en, 2)))
    trans = [dict(t=round(rows[c]["t"], 2), art=uebergang(rows, c, fps)) for c in cuts]
    pro_s = [round(float(np.mean([r["mag"] for r in rows if s <= r["t"] < s + 1] or [0])), 2) for s in range(int(D) + 1)]
    t = ton(video, [x["t"] for x in trans], D)
    # Sprechtempo je 5 s, falls analyse.json da ist
    sprech = []
    aj = os.path.join(out, "analyse.json")
    if os.path.exists(aj):
        worte = json.load(open(aj)).get("wort_zeiten", [])
        sprech = [round(sum(1 for w in worte if s <= w["s"] < s + 5) * 12) for s in range(0, int(D), 5)]
    lens = [s["dauer"] for s in shots]; h = len(lens) // 2
    rhythmus = "wird schneller" if h and np.mean(lens[h:]) < 0.75 * np.mean(lens[:h]) else ("wird langsamer" if h and np.mean(lens[h:]) > 1.33 * np.mean(lens[:h]) else "gleichmäßig")
    daten = dict(fps=fps, dauer=D, schnitte=len(cuts), uebergaenge=trans, einstellungen=shots, bewegung_pro_s=pro_s,
                 rhythmus=rhythmus, ton=t, sprechtempo_wpm_je_5s=sprech)
    json.dump(daten, open(os.path.join(out, "bewegung.json"), "w"), ensure_ascii=False, indent=1)
    # Grafik
    import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
    fig, ax = plt.subplots(3 if t else 2, 1, figsize=(12, 7 if t else 5), sharex=True)
    ax[0].plot(range(len(pro_s)), pro_s, color="#e67e22"); ax[0].set_ylabel("Bewegung")
    for c in trans: ax[0].axvline(c["t"], color="#555", lw=0.6, ls="--")
    ax[0].set_title("Tempo-Kurve: Bewegung im Bild pro Sekunde, gestrichelt = Schnitt")
    if sprech: ax[1].bar([i * 5 + 2.5 for i in range(len(sprech))], sprech, width=4, color="#3498db"); ax[1].set_ylabel("Wörter/min")
    if t: ax[-1].plot(range(len(t["lautheit_db_pro_s"])), t["lautheit_db_pro_s"], color="#2ecc71"); ax[-1].set_ylabel("Lautheit dB")
    ax[-1].set_xlabel("Sekunde"); plt.tight_layout(); plt.savefig(os.path.join(out, "tempo_kurve.png"), dpi=90)
    from collections import Counter
    with open(os.path.join(out, "bewegung.md"), "w") as f:
        f.write(f"# Bewegung, Schnitt & Tempo ({D:.1f} s, {fps:.0f} fps, jedes Bild gemessen)\n\n")
        f.write(f"- **{len(cuts)} Schnitte**, Rhythmus: **{rhythmus}**, Ø Einstellung {np.mean(lens):.2f} s\n")
        f.write(f"- Übergänge: {dict(Counter(x['art'] for x in trans))}\n")
        f.write(f"- Kamera: {dict(Counter(s['kamera'].split(' (')[0] for s in shots))}\n")
        if t: f.write(f"- Musik-Tempo ≈ **{t['bpm']} BPM**, Schnitte auf dem Beat: {t['schnitte_auf_beat']}/{len(cuts)} ({int(t['anteil_auf_beat'] * 100)} %)\n")
        if sprech: f.write(f"- Sprechtempo je 5 s (Wörter/min): {sprech}\n")
        f.write("\n## Einstellungen\n| Start | Dauer | Kamera | Energie |\n|---|---|---|---|\n")
        for s in shots: f.write(f"| {s['start']} s | {s['dauer']} s | {s['kamera']} | {s['energie']} |\n")
        f.write("\n## Übergänge\n" + "\n".join(f"- {x['t']} s: {x['art']}" for x in trans) + "\n")
    print(open(os.path.join(out, "bewegung.md")).read())


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
