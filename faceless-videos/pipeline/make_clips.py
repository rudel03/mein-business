"""Video aus fertigen KI-Clips: fertige Stimme → Pausen kürzen → Wortzeiten → Clips je Satz zuschneiden → Untertitel → Soundeffekte → MP4.
Aufruf: python3 pipeline/make_clips.py skripte/<nr>/video.json [--zeiten]   (--zeiten: nur Schnittplan ausgeben)
Beat-Felder: shot (Clip-Name in _tmp/clips/<shot>.mp4), start (Sekunde im Clip, ab der er läuft), tempo (Abspielgeschwindigkeit),
blende (Sekunden Überblendung vom vorigen Clip in diesen, der vorige braucht so viel Reserve).
video.json: caption_stil "weiss" = 1–2 Wörter, weiß, ohne Gelb; bett = [[Name, ab Satzanfang|null, bis Satzanfang|null, dB]] leise Umgebungsgeräusche.
"""
import json, os, re, subprocess, sys
import numpy as np
from concurrent.futures import ThreadPoolExecutor
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "make_2d.py")).read()
exec(compile(src.split("v = cfg[\"voice\"]")[0].replace("__file__", repr(os.path.join(os.path.dirname(os.path.abspath(__file__)), "make_2d.py"))), "make_2d.py", "exec"))  # Stimme, Wortzeiten, Effekte wie im 2D-Weg
FPS, WI, HE = 24, 1080, 1920
v = cfg["voice"]; wav = os.path.join(T, "stimme.wav")
sh("ffmpeg", "-y", "-v", "error", "-i", os.path.join(B, cfg["audio_full"]), "-af", f"silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration={v['pause'] + .04}:stop_silence={v['pause']}:stop_threshold=-34dB,atempo={v['tempo']},loudnorm=I=-16:TP=-2,apad=pad_dur=0.8", "-ar", str(SR), wav)
st = pcm(wav); W = zeiten(wav); total = len(st) / SR
# Schnitte: kurz vor dem ersten Wort jedes Satzes, auf ganze Bilder gerundet
i, cuts = 0, []
for b in cfg["beats"]: cuts.append(0 if i == 0 else round((W[i][0] - .08) * FPS)); i += len(b["text"].split())
cuts.append(round(total * FPS))
for b, a, e in zip(cfg["beats"], cuts, cuts[1:]): print(f"{b['shot']:9} {a / FPS:6.2f}–{e / FPS:6.2f}  {(e - a) / FPS:5.2f} s  {b['text']}")
print(f"gesamt {total:.2f} s"); json.dump(W, open(os.path.join(T, "words.json"), "w"))
if "--zeiten" in sys.argv: sys.exit()


def blende(k): return round(cfg["beats"][k].get("blende", 0) * FPS) if 0 < k < len(cfg["beats"]) else 0


def teil(k):
    b = cfg["beats"][k]; n = cuts[k + 1] - cuts[k] + blende(k + 1); o = os.path.join(T, f"teil_{k:02}.mp4"); s = b.get("tempo", 1)
    vf = f"setpts=(PTS-STARTPTS)/{s},fps={FPS},scale={WI}:{HE}:force_original_aspect_ratio=increase:flags=lanczos,crop={WI}:{HE},setsar=1,format=yuv420p"
    sh("ffmpeg", "-y", "-v", "error", "-ss", str(b.get("start", 0)), "-i", os.path.join(T, "clips", b["shot"] + ".mp4"), "-an", "-vf", vf, "-frames:v", str(n), "-c:v", "libx264", "-preset", "veryfast", "-crf", "12", o)
    got = int(subprocess.run(["ffprobe", "-v", "error", "-count_packets", "-select_streams", "v", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", o], capture_output=True, text=True).stdout.strip().strip(","))
    assert got == n, f"Clip {b['shot']} zu kurz: {got} von {n} Bildern"
    return o


with ThreadPoolExecutor(3) as ex: teile = list(ex.map(teil, range(len(cfg["beats"]))))
fg, lab = [f"[{k}:v]fps={FPS},settb=AVTB,setpts=PTS-STARTPTS[c{k}]" for k in range(len(teile))], "[c0]"  # Clips aneinanderhängen: harter Schnitt oder Überblendung
for k in range(1, len(teile)):
    d = blende(k); fg.append(f"{lab}[c{k}]" + (f"xfade=transition=fade:duration={d / FPS}:offset={cuts[k] / FPS}" if d else "concat=n=2:v=1") + f",fps={FPS},settb=AVTB[v{k}]"); lab = f"[v{k}]"
# Untertitel: 1–3 Wörter, aktuelles Wort gelb
ts = lambda x: f"{int(x // 3600)}:{int(x // 60 % 60):02}:{x % 60:05.2f}"
grp, c, WEISS = [], [], cfg.get("caption_stil") == "weiss"
for j, w in enumerate(W):
    c.append(w); nx = W[j + 1] if j + 1 < len(W) else None
    if not nx or re.search(r"[.?!,:]$", w[2]) or len(c) >= (2 if WEISS else 3) or len(" ".join(q[2] for q in c + [nx])) > (12 if WEISS else 17): grp.append(c); c = []
ev = []
for gi, c in enumerate(grp):
    ende = min(grp[gi + 1][0][0], c[-1][1] + .35) if gi + 1 < len(grp) else c[-1][1] + .4
    for j, w in enumerate(c):
        a = 0 if gi == 0 and j == 0 else w[0]; e = c[j + 1][0] if j + 1 < len(c) else ende
        txt = " ".join((r"{\c&H2FD8FF&}" if q is w and not WEISS else r"{\c&HFFFFFF&}") + re.sub(r"[.,:]$", "", q[2]) for q in c)
        ev.append(f"Dialogue: 0,{ts(a)},{ts(e)},W,,0,0,0,,{txt}")
fonts = os.path.join(T, "fonts"); os.makedirs(fonts, exist_ok=True)
from fontTools.ttLib import TTFont  # pip install fonttools brotli
tf = TTFont(os.path.join(HIER, "..", "engine", "fonts", "Montserrat-900.woff2")); tf.flavor = None; tf.save(os.path.join(fonts, "Montserrat-900.ttf")); ass = os.path.join(T, "ut.ass")
open(ass, "w").write(f"[Script Info]\nPlayResX: {WI}\nPlayResY: {HE}\n[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,BackColour,Bold,Alignment,MarginL,MarginR,MarginV,BorderStyle,Outline,Shadow\nStyle: W,{cfg.get('font', 'Montserrat Thin Black')},{cfg.get('caption_size', 108)},&H00FFFFFF,&H00140A1E,&H80000000,0,2,60,60,{cfg.get('caption_margin', 420)},1,8,3\n[Events]\nFormat: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text\n" + "\n".join(ev) + "\n")
mix = np.zeros(len(st)); pk = np.abs(st).max()
def at(ph):
    a = [norm(x) for x in ph.split()]; w = [norm(x[2]) for x in W]
    return next(W[i][0] for i in range(len(w)) if w[i:i + len(a)] == a)
def laut(k):  # Datei aus sound/<name>.mp3 (Epidemic Sound) oder selbst erzeugter Effekt
    k, _, d = k.partition(":"); p = os.path.join(B, "sound", k + ".mp3")
    if not os.path.exists(p): return sfx(k)
    x = pcm(p); i = np.argmax(np.abs(x) > .02 * np.abs(x).max()); x = x[i:]; x = x[:int(float(d) * SR)] if d else x
    n = min(len(x), int(.15 * SR)); x[-n:] *= np.linspace(1, 0, n); return x / np.abs(x).max()
for k, ph, off, db in cfg.get("sfx", []):
    x = laut(k) * pk * 10 ** (db / 20); a = max(0, int((at(ph) + off) * SR)); n = min(len(x), len(mix) - a); mix[a:a + n] += x[:n]
for k, von, bis, db in cfg.get("bett", []):
    x = laut(k); a = int((at(von) if von else 0) * SR); e = int(at(bis) * SR) if bis else len(mix); x = np.resize(x, e - a); f = min(int(.5 * SR), len(x) // 2)
    x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); mix[a:e] += x * pk * 10 ** (db / 20)
(st + mix).astype(np.float32).tofile(os.path.join(T, "mix.f32"))
out = os.path.normpath(os.path.join(B, cfg["out"]))
sh("ffmpeg", "-y", "-v", "error", *[q for t in teile for q in ("-i", t)], "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", os.path.join(T, "mix.f32"), "-filter_complex", ";".join(fg + [f"{lab}ass={ass}:fontsdir={fonts}[out]"]), "-map", "[out]", "-map", f"{len(teile)}:a", "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", out)
print("fertig:", out)
