"""2D-Trickfilm-Video (engine2d): fertige Stimme → Pausen kürzen → Wortzeiten → Rendern → eigene Soundeffekte → MP4.
Aufruf: python3 pipeline/make_2d.py skripte/<nr>/video.json [--nur-ton]
Wörter kommen immer aus dem Skript (nicht aus Whisper), nur die Zeiten aus der Aufnahme. Soundeffekte werden hier selbst erzeugt (keine Lizenz nötig).
"""
import difflib, json, os, re, subprocess, sys
import numpy as np
SR = 48000; HIER = os.path.dirname(os.path.abspath(__file__)); norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
cfgp = os.path.abspath(sys.argv[1]); B = os.path.dirname(cfgp); cfg = json.load(open(cfgp)); T = os.path.join(B, "_tmp"); os.makedirs(T, exist_ok=True)
sh = lambda *a: subprocess.run(a, check=True)


def pcm(p, sr=SR):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"], capture_output=True, check=True).stdout, np.float32).copy()


def zeiten(wav):
    from faster_whisper import WhisperModel
    segs, _ = WhisperModel("small", device="cpu", compute_type="int8").transcribe(pcm(wav, 16000), language=cfg.get("lang", "de"), word_timestamps=True)
    got = [(w.start, w.end, w.word.strip()) for s in segs for w in s.words]
    soll = [w for b in cfg["beats"] for w in b["text"].split()]
    out = [None] * len(soll)
    for op, a0, a1, b0, b1 in difflib.SequenceMatcher(None, [norm(w) for w in soll], [norm(g[2]) for g in got], autojunk=False).get_opcodes():
        if op == "equal":
            for i in range(a1 - a0): out[a0 + i] = [got[b0 + i][0], got[b0 + i][1], soll[a0 + i]]
        elif op == "replace":  # abweichend erkannt → Zeitspanne gleichmäßig verteilen
            s, e = got[b0][0], got[b1 - 1][1]; n = a1 - a0; print("anders gehört:", soll[a0:a1], "→", [g[2] for g in got[b0:b1]])
            for i in range(n): out[a0 + i] = [s + (e - s) * i / n, s + (e - s) * (i + 1) / n, soll[a0 + i]]
        else: print("⚠ prüfen:", op, soll[a0:a1], [g[2] for g in got[b0:b1]])
    for i, o in enumerate(out):
        if o is None: p = out[i - 1][1] if i else 0; out[i] = [p, p + .1, soll[i]]
    return [[round(float(a), 3), round(float(b), 3), w] for a, b, w in out]


rng = np.random.default_rng(7); tt = lambda d: np.arange(int(d * SR)) / SR
def rausch(d, lo, hi):
    n = int(d * SR); f = np.fft.rfftfreq(n, 1 / SR); F = np.fft.rfft(rng.standard_normal(n)); F *= np.exp(-((np.log2(np.maximum(f, 1)) - np.log2((lo * hi) ** .5)) / (np.log2(hi / lo) / 2)) ** 2); return np.fft.irfft(F, n)
def ton(f, env): return np.sin(2 * np.pi * np.cumsum(f) / SR) * env
def sfx(k):
    if k == "whoosh": d = tt(.5); a = np.sin(np.pi * d / .5) ** 2; x = rausch(.5, 250, 900) * a * (1 - d / .5) + rausch(.5, 1200, 5000) * a * (d / .5) * .6
    elif k == "wind": d = tt(2.4); x = rausch(2.4, 300, 1400) * np.sin(np.pi * d / 2.4) ** .7 * (1 + .3 * np.sin(d * 19))
    elif k == "pop": d = tt(.12); x = ton(420 + 700 * (d / .12), np.exp(-d * 38))
    elif k == "pops":
        x = np.zeros(int(1.2 * SR))
        for i in range(7): d = tt(.12); y = ton((380 + 70 * i) * (1 + d * 7), np.exp(-d * 38)); a = int(i * .13 * SR); x[a:a + len(y)] += y
    elif k == "thud": d = tt(.35); x = ton(150 * np.exp(-d * 9) + 45, np.exp(-d * 13)) + rausch(.35, 100, 500) * np.exp(-d * 30) * .2
    elif k == "boom": d = tt(1.1); x = ton(120 * np.exp(-d * 6) + 38, np.exp(-d * 4)) + rausch(1.1, 300, 3500) * np.exp(-d * 14) * .35
    elif k == "snap": d = tt(.3); x = rausch(.3, 900, 6000) * np.exp(-d * 45) * .5 + ton(620 * np.exp(-d * 20) + 160, np.exp(-d * 22))
    elif k == "zap": d = tt(.55); x = np.sign(np.sin(2 * np.pi * np.cumsum(180 + 900 * np.exp(-d * 7) + 260 * np.sign(np.sin(d * 330))) / SR)) * np.exp(-d * 6); x = np.convolve(x, np.ones(14) / 14, "same")
    elif k == "boing": d = tt(.7); x = ton(230 + 120 * d + 95 * np.sin(2 * np.pi * 13 * d) * np.exp(-d * 4), np.exp(-d * 5))
    elif k == "down": d = tt(1.3); x = ton(420 * np.exp(-d * 1.0), np.sin(np.pi * d / 1.3) ** .6)
    elif k == "shine": d = tt(1.4); x = sum(ton(np.full(len(d), f), np.exp(-np.maximum(d - i * .08, 0) * 4) * (d >= i * .08)) for i, f in enumerate((1047, 1319, 1568, 2093)))
    x[-480:] *= np.linspace(1, 0, 480); return x / np.abs(x).max()


v = cfg["voice"]; wav = os.path.join(T, "stimme.wav")
sh("ffmpeg", "-y", "-v", "error", "-i", os.path.join(B, cfg["audio_full"]), "-af", f"silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration={v['pause'] + .04}:stop_silence={v['pause']}:stop_threshold=-34dB,atempo={v['tempo']},loudnorm=I=-16:TP=-2,apad=pad_dur=0.9", "-ar", str(SR), wav)
st = pcm(wav); W = zeiten(wav); total = len(st) / SR; json.dump({"scene": cfg["scene"], "fps": cfg.get("fps", 60), "total": round(total, 3), "words": W}, open(os.path.join(T, "plan.json"), "w"), ensure_ascii=False)
def at(ph):
    a = [norm(x) for x in ph.split()]; w = [norm(x[2]) for x in W]
    return next(W[i][0] for i in range(len(w)) if w[i:i + len(a)] == a)
mix = np.zeros(len(st)); pk = np.abs(st).max()
for k, ph, off, db in cfg.get("sfx", []):
    x = sfx(k) * pk * 10 ** (db / 20); a = max(0, int((at(ph) + off) * SR)); n = min(len(x), len(mix) - a); mix[a:a + n] += x[:n]
(st + mix).astype(np.float32).tofile(os.path.join(T, "mix.f32"))
stumm = os.path.join(T, "bild.mp4")
if "--nur-ton" not in sys.argv: sh("node", os.path.join(HIER, "..", "engine2d", "render2d.mjs"), os.path.join(T, "plan.json"), stumm)
out = os.path.normpath(os.path.join(B, cfg["out"]))
sh("ffmpeg", "-y", "-v", "error", "-i", stumm, "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", os.path.join(T, "mix.f32"), "-c:v", "copy", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", out)
print(f"fertig: {out} ({total:.1f} s)")
