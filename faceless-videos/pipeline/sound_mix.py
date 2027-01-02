"""Soundebene für make_video.py (Feld "sound" in video.json).

"sound": {
  "whoosh": "sound/whoosh.mp3",   # auf jedem Schnitt (Einstellungswechsel)
  "pop": "sound/pop.mp3",         # auf gelben Untertitel-Wörtern (Zahlen/Highlights), max. 1 pro 0,6 s
  "kaching": "sound/kaching.mp3", # auf der Zahl nach "Macht" (Ergebnis der Rechnung) + Wörter in "kaching_words"
  "music": "sound/music.mp3",     # Beat, geloopt, unter der Stimme abgesenkt (Ducking)
  "ambience": "sound/atmo.mp3",   # Hintergrund-Atmo zum Thema
  "boom": "sound/boom.mp3",       # tiefer Einschlag auf dem Plotwist ("boom_beats", Standard vorletzte Zeile)
  "tick": "sound/tick.mp3",       # Rätsel: Ticken während jeder Denkpause ("pause"-Beat mit Countdown)
  "ding": "sound/ding.mp3",       # Rätsel: "Zeit um" am Ende des Countdowns
  "wrong": "sound/wrong.mp3", "wrong_words": ["falsch"],   # Buzzer auf Wörtern
  "right": "sound/right.mp3", "right_words": ["richtig"],  # Richtig-Klang auf Wörtern
  "db": {"whoosh": -12, "pop": -10, "kaching": -7, "music": -18, "ambience": -22}  # relativ zur Stimme
}
Die Sounddateien stammen aus dem Epidemic-Sound-Katalog (über Higgsfield), Lizenz je Video.
Sie werden nicht committet; die Katalog-IDs stehen in "sound_ids".
"""
import os, re, subprocess
import numpy as np

SR = 48000
DB = {"tick": -14, "ding": -8, "wrong": -9, "right": -8, "boom": -6, "whoosh": -12, "pop": -10, "kaching": -7, "music": -18, "ambience": -22}


def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()


def rms(x):
    return float(np.sqrt(np.mean(x ** 2)) + 1e-9)


def trim_silence(x, thr=0.01):
    idx = np.where(np.abs(x).max(axis=1) > thr)[0]
    return x[idx[0]:] if len(idx) else x


def place(buf, clip, t, gain):
    i = max(0, int(t * SR)); j = min(len(buf), i + len(clip))
    if j > i:
        buf[i:j] += clip[: j - i] * gain


def loop_to(x, n, start=0.0):
    x = x[int(start * SR):] if len(x) > int(start * SR) + SR else x
    out, xf = x.copy(), int(1.5 * SR)  # zu kurz -> mit 1,5 s Überblendung wiederholen
    while len(out) < n and len(x) > 2 * xf:
        ramp = np.linspace(0, 1, xf)[:, None]
        out[-xf:] = out[-xf:] * (1 - ramp) + x[:xf] * ramp
        out = np.concatenate([out, x[xf:]])
    return np.tile(out, (int(np.ceil(n / len(out))), 1))[:n]


def build(cfg, P, tmp, total, cut_times, words, narr, beat_starts=(), countdowns=()):
    db = {**DB, **cfg.get("db", {})}
    voice = load(narr)
    v_rms, v_peak = rms(voice[np.abs(voice).max(axis=1) > 0.02]), float(np.abs(voice).max())
    n = int((total + 0.5) * SR)
    sfx, bed = np.zeros((n, 2), np.float32), np.zeros((n, 2), np.float32)

    def clip(key):
        c = trim_silence(load(P(cfg[key])))
        return c / (float(np.abs(c).max()) + 1e-9) * v_peak * 10 ** (db[key] / 20)

    kaching_t = []
    if cfg.get("kaching"):
        extra = {w.lower() for w in cfg.get("kaching_words", [])}
        for i, (t, w, _) in enumerate(words):
            prev = words[i - 1][1].lower().strip(",.:") if i else ""
            if (prev == "macht" and re.search(r"\d", w)) or w.lower().strip(",.:!?") in extra:
                kaching_t.append(t)
        k = clip("kaching")
        for t in kaching_t:
            place(sfx, k, t - 0.03, 1.0)
    if cfg.get("boom"):  # tiefer Einschlag auf dem Plotwist (Standard: vorletzte Zeile)
        bm = clip("boom")
        for bi in cfg.get("boom_beats", [len(beat_starts) - 1]):
            if 1 <= bi <= len(beat_starts):
                place(sfx, bm, beat_starts[bi - 1] - 0.05, 1.0)
    if cfg.get("tick"):  # Ticken über die ganze Denkpause (Datei geloopt), sauber ein-/ausgeblendet
        tk = clip("tick")
        for s0, cd in countdowns:
            seg = loop_to(tk, int(cd * SR)); f = int(0.05 * SR)
            seg[:f] *= np.linspace(0, 1, f)[:, None]; seg[-f:] *= np.linspace(1, 0, f)[:, None]
            place(sfx, seg, s0, 1.0)
    if cfg.get("ding"):
        dg = clip("ding")
        for s0, cd in countdowns:
            place(sfx, dg, s0 + cd - 0.02, 1.0)
    for key in ("wrong", "right"):  # Buzzer / Richtig-Klang auf bestimmten Wörtern
        if cfg.get(key):
            c, ws = clip(key), {w.lower() for w in cfg.get(key + "_words", [])}
            for t, w, _ in words:
                if w.lower().strip(",.:!?") in ws:
                    place(sfx, c, t - 0.03, 1.0)
    if cfg.get("whoosh"):
        wh = clip("whoosh")  # auf den lautesten Moment zuschneiden (≈ 0,35 s davor, 0,45 s danach), Spitze genau auf den Schnitt
        env = np.convolve(np.abs(wh).max(axis=1), np.ones(480) / 480, mode="same"); pk = int(np.argmax(env))
        a, b = max(0, pk - int(0.35 * SR)), min(len(wh), pk + int(0.45 * SR)); wh = wh[a:b].copy()
        f = min(len(wh) // 3, int(0.12 * SR)); wh[:f] *= np.linspace(0, 1, f)[:, None]; wh[-f:] *= np.linspace(1, 0, f)[:, None]
        for t in cut_times[1:]:
            place(sfx, wh, t - (pk - a) / SR, 1.0)
    if cfg.get("pop"):
        p, last = clip("pop"), -9
        for t, w, hl in words:
            if hl and t - last >= 0.6 and all(abs(t - k) > 0.5 for k in kaching_t):
                place(sfx, p, t - 0.02, 1.0); last = t
    for key in ("music", "ambience"):
        if cfg.get(key):
            x = load(P(cfg[key]))
            x = loop_to(x, n, cfg.get(key + "_start", 0.0))
            bed += x / rms(x) * v_rms * 10 ** (db[key] / 20)
    fade = int(1.5 * SR)
    bed[-fade:] *= np.linspace(1, 0, fade)[:, None]

    paths = {}
    for name, buf in (("sfx", sfx), ("bed", bed)):
        paths[name] = os.path.join(tmp, f"{name}.f32")
        buf.astype(np.float32).tofile(paths[name])
    out = os.path.join(tmp, "sound_mix.wav")
    raw = ["-f", "f32le", "-ar", str(SR), "-ac", "2", "-i"]
    subprocess.run(["ffmpeg", "-y", "-v", "error", *raw, paths["bed"], "-i", narr, *raw, paths["sfx"], "-filter_complex",
                    "[1:a]aformat=sample_rates=48000:channel_layouts=stereo[sc];"
                    "[0:a][sc]sidechaincompress=threshold=0.02:ratio=4:attack=30:release=350:makeup=1[d];"
                    "[d][2:a]amix=inputs=2:normalize=0[o]", "-map", "[o]", out], check=True)
    print(f"Sounds: {len(cut_times) - 1} Whoosh, {len(kaching_t)} Kasse, Beat/Atmo: "
          f"{'ja' if cfg.get('music') else 'nein'}/{'ja' if cfg.get('ambience') else 'nein'}")
    return out
