#!/usr/bin/env python3
"""Komplettes Faceless-Short ohne Higgsfield: Text -> Piper-Stimme -> 3D-Szenen (Three.js) -> Ein-Wort-Untertitel.

Aufruf:  python3 -I make_video.py video.json
{
  "scene": "costco",                      # engine/scenes/<scene>.js
  "voice": {"model": "de_DE-thorsten-high", "speed": 0.8, "tempo": 1.0},  # Piper length_scale / atempo für fertige Dateien
  # pro Beat optional: "audio": "datei.mp3" (fertige Stimme) oder "say": "Text für die Stimme" (Zahlen ausgeschrieben)
  "beats": [                               # eine Sprecherzeile pro Einstellung
    {"shot": "approach", "text": "Stell dir vor ...",
     "labels": [{"word": "Eintritt", "text": "EINTRITT?!", "dur": 2.0, "color": "red", "x": 540, "y": 560}]}
  ],
  "highlight": ["Costco", "Milliarden"],
  "source": "Zahlen: Costco, Geschäftsjahr 2026", "source_beats": [5, 6],
  "out": "final.mp4"
}
Voraussetzungen: piper-tts + Stimmen in /root/piper, faster-whisper, Node + Playwright (global), three in engine/node_modules.
"""
import json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from render_blocks import word_times, ts, esc, norm, dur, COLORS, FONT, W, H  # noqa: E402

ENGINE = os.path.join(os.path.dirname(HERE), "engine")
PIPER_DIR = os.environ.get("PIPER_VOICES", "/root/piper")
GAP = 0.06  # Pause zwischen Zeilen (s)


def tts(text, model, speed, out):
    subprocess.run(["piper", "-m", os.path.join(PIPER_DIR, model + ".onnx"), "--length-scale", str(speed),
                    "--sentence-silence", "0.12", "-f", out], input=text, text=True, check=True, capture_output=True)
    # Stille am Anfang/Ende abschneiden, damit das Tempo hoch bleibt
    trimmed = out.replace(".wav", "_t.wav")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", out, "-af",
                    "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
                    "silenceremove=start_periods=1:start_threshold=-45dB,areverse", trimmed], check=True)
    os.replace(trimmed, out)


def build_events(allw, total, hl, red, cfg):
    """Kinetic Typography wie in den Motivations-Referenzen: oben, fette Schmalschrift, ein Satz baut sich Wort für Wort auf
    (neues Wort poppt), Zahlen/Highlights gelb, Reizwörter neon-pink, alles mit weichem Leuchten. Neue Karte bei Satzende
    oder wenn mehr als 3 Zeilen."""
    WRAP, MAXL = cfg.get("build_wrap", 15), 3
    cards, cur = [], []
    def lines_of(ws):
        ls, line = [], ""
        for w in ws:
            if line and len(line) + 1 + len(w) > WRAP:
                ls.append(line); line = w
            else:
                line = (line + " " + w).strip()
        return ls + ([line] if line else [])
    for i, (t, w, bi) in enumerate(allw):
        if cur and len(lines_of([x[1] for x in cur] + [w])) > MAXL:
            cards.append(cur); cur = []
        cur.append((t, w, bi))
        nxt = allw[i + 1] if i + 1 < len(allw) else None
        if re.search(r"[.!?:]$", w) or nxt is None or nxt[2] != bi:
            cards.append(cur); cur = []
    if cur:
        cards.append(cur)
    def colw(w):
        c = re.sub(r"[,.:;!?]+$", "", w)
        if norm(w) in red:
            return "&H006F2DFF&", "&H006F2DFF&"
        if norm(w) in hl or re.search(r"\d", w):
            return "&H0000D4FF&", "&H0000D4FF&"
        return "&H00FFFFFF&", "&H00FFFFFF&"
    ev = []
    for ci, card in enumerate(cards):
        end = cards[ci + 1][0][0] if ci + 1 < len(cards) else total
        for k, (t, w, bi) in enumerate(card):
            t1 = card[k + 1][0] if k + 1 < len(card) else end
            if t1 - t < 0.02:
                continue
            words = [x[1] for x in card[: k + 1]]
            parts, line, n = [], "", 0
            for j, ww in enumerate(words):
                disp = esc(ww.upper())  # Satzzeichen bleiben (Rechtschreibprüfung: Kommas Pflicht)
                c, g = colw(ww)
                tok = f"{{\\c{c}\\3c{g}}}" + (f"{{\\fscx70\\fscy70\\t(0,110,\\fscx100\\fscy100)}}" if j == k else "") + disp + ("{\\fscx100\\fscy100}" if j == k else "")
                plain = ww
                if line and n + 1 + len(plain) > WRAP:
                    parts.append(line); line, n = tok, len(plain)
                else:
                    line = (line + " " + tok) if line else tok; n += len(plain) + (1 if n else 0)
            parts.append(line)
            txt = "\\N".join(parts)
            # Leuchten (weicher, farbiger Rand) unter dem scharfen Text
            ev.append(f"Dialogue: 4,{ts(t)},{ts(t1)},Build,,0,0,0,,{{\\bord9\\blur14\\alpha&H70&}}{txt}")
            sharp = re.sub(r"\\3c&H[0-9A-F]+&", "", txt)
            ev.append(f"Dialogue: 5,{ts(t)},{ts(t1)},Build,,0,0,0,,{{\\bord2\\3c&H000000&}}{sharp}")
    return ev


def main(cfg_path):
    base = os.path.dirname(os.path.abspath(cfg_path))
    P = lambda x: os.path.join(base, x)
    cfg = json.load(open(cfg_path, encoding="utf-8"))
    tmp = P("_tmp"); os.makedirs(tmp, exist_ok=True)
    v = cfg.get("voice", {})
    model, speed = v.get("model", "de_DE-thorsten-high"), v.get("speed", 0.8)

    # 1) Stimme
    def voice_fx():
        tempo, semis, tight = v.get("tempo", 1.0), v.get("pitch", 0), v.get("tight", False)
        fx = (f"rubberband=tempo={tempo}:pitch={2 ** (semis / 12):.4f}:formant=preserved:pitchq=quality"
              if semis else f"atempo={tempo}")
        if tight:  # lange Sprechpausen begrenzen: True = hart (0,09 s, alt), Zahl = sanfte Obergrenze in s (z. B. 0.25)
            keep = 0.09 if tight is True else float(tight)
            fx = (f"silenceremove=stop_periods=-1:stop_duration={keep + 0.05:.2f}:stop_threshold=-42dB:"
                  f"stop_silence={keep:.2f}," + fx)
        return fx + (",silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
                     "silenceremove=start_periods=1:start_threshold=-45dB,areverse")

    os.environ["VIDEO_LANG"] = cfg.get("lang", "de")  # Sprache für Whisper (de/en)
    gap = float(v.get("gap", GAP))  # feste Pause zwischen Zeilen (Rätsel 18.12.: gleichmäßiges Tempo statt mal 0,06 s, mal 0,7 s)
    beats, t = [], 0.0
    if cfg.get("audio_full"):
        # GANZER Text in EINEM Stück gesprochen (natürlicher Fluss) -> per Whisper an den Beat-Grenzen schneiden
        from faster_whisper import WhisperModel
        wm0 = WhisperModel("small", device="cpu", compute_type="int8")
        full = os.path.join(tmp, "full.wav")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", P(cfg["audio_full"]), "-af", voice_fx(), "-ar", "44100", full], check=True)
        all_words, owner = [], []
        for i, b in enumerate(cfg["beats"]):
            ws = b["text"].split(); all_words += ws; owner += [i] * len(ws)
        times = word_times(wm0, full, " ".join(all_words))
        firsts = [owner.index(i) for i in range(len(cfg["beats"]))]
        total_full = dur(full)
        cuts = [0.0]
        for k in firsts[1:]:
            prev_end, nxt_start = times[k - 1][1], times[k][0]
            cuts.append(max(cuts[-1] + 0.3, (prev_end + nxt_start) / 2))
        cuts.append(total_full)
        for i, b in enumerate(cfg["beats"], 1):
            wav = os.path.join(tmp, f"beat{i}.wav")
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", full, "-ss", f"{cuts[i-1]:.3f}", "-to", f"{cuts[i]:.3f}",
                            "-ar", "44100", wav], check=True)
            d = cuts[i] - cuts[i - 1]
            idx = [j for j, o in enumerate(owner) if o == i - 1]
            # Wortzeiten pro Zeile neu erkennen (genauer als im langen Gesamtstück, wo Whisper Wörter verlieren kann; m006 17.12.2026)
            loc = word_times(wm0, wav, b["text"])
            wt = [cuts[i - 1] + s0 for s0, _ in loc] if len(loc) == len(idx) else [times[j][0] for j in idx]
            beats.append({**b, "wav": wav, "start": t, "dur": d, "wt": wt})
            t += d
    else:
        for i, b in enumerate(cfg["beats"], 1):
            wav = os.path.join(tmp, f"beat{i}.wav")
            if b.get("pause"):  # Denkpause/Countdown ohne Stimme (Rätsel-Kanal): Stille von "pause" Sekunden
                subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono",
                                "-t", f"{b['pause']:.3f}", wav], check=True)
                beats.append({**b, "text": b.get("text", ""), "wav": wav, "start": t, "dur": float(b["pause"])})
                t += float(b["pause"])
                continue
            if b.get("audio"):  # fertige Sprachdatei pro Zeile (z. B. ElevenLabs über Higgsfield)
                src = b["audio"] if os.path.isabs(b["audio"]) else P(b["audio"])
                subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", src, "-af", voice_fx(), "-ar", "44100", wav], check=True)
            else:
                tts(b.get("say", b["text"]), model, speed, wav)
            d = dur(wav) + (b.get("gap", gap) if i < len(cfg["beats"]) else 0)
            beats.append({**b, "wav": wav, "start": t, "dur": d})
            t += d
    total = t + 0.4
    beats[-1]["dur"] += 0.4
    print(f"Sprecher: {total:.1f} s, {len(beats)} Zeilen")

    # 1b) Wortzeiten je Zeile (für Szenen: ctx.at('wort') und für Untertitel/Sounds)
    from faster_whisper import WhisperModel
    wm = WhisperModel("small", device="cpu", compute_type="int8")
    for b in beats:
        if not b.get("pause") and b.get("text"):
            b["times"] = word_times(wm, b["wav"], b["text"])
            b["wt"] = [b["start"] + s0 for s0, _ in b["times"]]

    # 2) 3D-Aufnahme
    shots = []
    for b in beats:  # "shot" darf auch eine Liste sein -> Zeile wird gleichmäßig auf mehrere Einstellungen verteilt
        names = b["shot"] if isinstance(b["shot"], list) else [b["shot"]]
        if b.get("cut_at") and b.get("wt"):  # Schnitt genau vor einem Wort (statt gleichmäßig), z. B. "cut_at": ["du?"]
            ws, j0, starts = b["text"].split(), 0, [b["start"]]
            for cw in b["cut_at"]:
                j0 = cw if isinstance(cw, int) else next(j for j in range(j0 + 1, len(ws)) if norm(ws[j]) == norm(cw))  # Zahl = Wort-Index (bei doppelten Wörtern)
                starts.append(max(starts[-1] + 0.3, b["wt"][j0] - 0.12))
            starts.append(b["start"] + b["dur"])
            for k, n in enumerate(names):
                shots.append({"name": n, "start": starts[k], "dur": starts[k + 1] - starts[k]})
            continue
        for k, n in enumerate(names):
            shots.append({"name": n, "start": b["start"] + b["dur"] * k / len(names), "dur": b["dur"] / len(names)})
    allwt = [(w, at) for b in beats if b.get("wt") for w, at in zip(b["text"].split(), b["wt"])]
    for sh in shots:  # Wörter mit Zeit relativ zur Einstellung -> Szenen können Objekte genau aufs Wort einblenden (ctx.at)
        sh["words"] = [[w, round(at - sh["start"], 3)] for w, at in allwt if sh["start"] - 0.05 <= at < sh["start"] + sh["dur"]]
    plan = {"scene": cfg["scene"], "W": W, "H": H, "fps": 30, "shots": shots}
    plan_path = os.path.join(tmp, "plan.json")
    silent = os.path.join(tmp, "silent.mp4")
    scene_file = os.path.join(ENGINE, "scenes", cfg["scene"] + ".js")
    same = (os.path.exists(silent) and os.path.exists(plan_path) and json.load(open(plan_path)) == plan
            and os.path.getmtime(silent) > max(os.path.getmtime(f) for f in [scene_file] + [os.path.join(ENGINE, x) for x in os.listdir(ENGINE) if x.endswith((".js", ".html"))] + [os.path.join(ENGINE, "scenes", x) for x in os.listdir(os.path.join(ENGINE, "scenes")) if x.startswith("_")] if os.path.exists(f)))
    if same:  # abgebrochene Aufnahme (zu kurz) nie wiederverwenden
        try:
            sil_dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", silent], text=True).strip())
            same = sil_dur >= sum(x["dur"] for x in shots) - 0.5
        except Exception:
            same = False
    if os.environ.get("PLAN_ONLY"):  # nur Plan schreiben (für Standbild-Vorschau mit render3d.mjs --stills)
        json.dump(plan, open(plan_path, "w")); print("Plan:", plan_path); return
    if same:
        print("3D-Aufnahme unverändert -> wird wiederverwendet")
    else:
        json.dump(plan, open(plan_path, "w"))
        env = {**os.environ, "NODE_PATH": subprocess.check_output(["npm", "root", "-g"], text=True).strip()}
        subprocess.run(["node", os.path.join(ENGINE, "render3d.mjs"), plan_path, silent], check=True, env=env)

    # 3) Tonspur
    narr = os.path.join(tmp, "narration.wav")
    lst = os.path.join(tmp, "list.txt")
    with open(lst, "w") as f:
        for b in beats:
            padded = b["wav"].replace(".wav", "_p.wav")
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", b["wav"], "-af", f"apad,atrim=0:{b['dur']:.3f}",
                            "-ar", "48000", "-ac", "2", padded], check=True)
            f.write(f"file '{padded}'\n")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, narr], check=True)

    # 4) Untertitel (1 Wort) + Etiketten
    hl = {norm(w) for w in cfg.get("highlight", [])}
    ev = []
    wt = []  # (Zeit, Wort, hervorgehoben) für die Soundeffekte
    countdowns = []  # (Start, Sekunden) für Tick-Sound + "Zeit um"-Ding
    build = cfg.get("caption_style") == "build"  # Kinetic Typography oben (Motivation): Satz baut sich Wort für Wort auf
    red = {norm(w) for w in cfg.get("highlight_red", [])}
    allw = []  # (Start, Wort, Beat-Nr.) für den build-Modus
    for bi, b in enumerate(beats, 1):
        if b.get("pause"):
            n = int(round(b["pause"])); s0 = b["start"]
            if b.get("countdown", True):
                countdowns.append((s0, n))
                for k in range(n):  # großer Countdown-Kreis in der Bildmitte, Zahl poppt jede Sekunde
                    num, a, e = n - k, s0 + k, s0 + k + 1
                    col = "&H003C3CFF&" if num <= 3 else "&H0000D8FF&"
                    cy = b.get("countdown_y", 1180)
                    ev.append(f"Dialogue: 4,{ts(a)},{ts(e)},Ring,,0,0,0,,{{\\an5\\pos(540,{cy})\\3c{col}\\fscx85\\fscy85\\t(0,120,\\fscx100\\fscy100)\\p1}}"
                              "m 150 0 b 233 0 300 67 300 150 b 300 233 233 300 150 300 b 67 300 0 233 0 150 b 0 67 67 0 150 0{\\p0}")  # Koordinaten ≥ 0, sonst verschiebt libass den Kreis
                    ev.append(f"Dialogue: 5,{ts(a)},{ts(e)},Count,,0,0,0,,{{\\an5\\pos(540,{cy})\\c{col}\\fscx70\\fscy70\\t(0,140,\\fscx100\\fscy100)}}{num}")
            if b.get("overlay"):  # Rätselfrage groß während der Denkpause
                ev.append(f"Dialogue: 3,{ts(s0)},{ts(s0 + b['dur'])},Pill,,0,0,0,,"
                          f"{{\\pos(540,{b.get('overlay_y', 760)})\\fs84\\fscx60\\fscy60\\t(0,120,\\fscx100\\fscy100)}}{esc(b['overlay'])}")
            continue
        words = b["text"].split()
        times = b["times"]
        for li, tl in enumerate(b.get("tiles", [])):  # Hook-Kacheln oben links (Referenz Rätsel 01): schwarze Schrift auf weißen Kästen, Schlüsselwort gelb
            txt, hlt = (tl, False) if isinstance(tl, str) else (tl["text"], tl.get("hl", False))
            a = b["start"] + (times[min(len(times) - 1, tl.get("at", 0))][0] if isinstance(tl, dict) and "at" in tl else li * 0.18)
            e = b["start"] + b.get("tiles_dur", b["dur"])
            box = "&H0000D4FF&" if hlt else "&H00FFFFFF&"
            ev.append(f"Dialogue: 6,{ts(a)},{ts(e)},Tile,,0,0,0,,{{\\an7\\pos(70,{150 + li * 118})\\3c{box}\\fscx70\\fscy70\\t(0,110,\\fscx100\\fscy100)}}{esc(txt.upper())}")
        for i, (w, (s, e)) in enumerate(zip(words, times)):
            st = b["start"] + s
            en = b["start"] + (times[i + 1][0] if i + 1 < len(times) else e + 0.15)
            en = min(en, st + 1.0)
            disp = esc(re.sub(r"[,.:;]+$", "", w).upper())
            col = "&H0000D8FF&" if norm(w) in hl or re.search(r"\d", w) else "&H00FFFFFF&"
            sc = min(100, int(100 * 12 / max(12, len(disp))))  # lange Wörter verkleinern
            wt.append((st, w, col != "&H00FFFFFF&"))
            allw.append((st, w, bi))
            if build or cfg.get("captions", True) is False:
                continue
            ev.append(f"Dialogue: 0,{ts(st)},{ts(en)},Word,,0,0,0,,{{\\c{col}\\fscx{int(sc*0.8)}\\fscy{int(sc*0.8)}\\t(0,80,\\fscx{sc}\\fscy{sc})}}{disp}")
        for lab in b.get("labels", []):
            idx = next((i for i, w in enumerate(words) if norm(w) == norm(lab["word"])), 0)
            s0 = b["start"] + times[idx][0]
            boxc, txtc = COLORS.get(lab.get("color", "yellow"), COLORS["yellow"])
            ev.append(f"Dialogue: 1,{ts(s0)},{ts(s0 + lab.get('dur', 2.0))},Pill,,0,0,0,,"
                      f"{{\\pos({lab.get('x', W // 2)},{lab.get('y', 560)})\\3c{boxc}\\c{txtc}\\fscx60\\fscy60\\t(0,120,\\fscx100\\fscy100)}}{esc(lab['text'])}")
        if cfg.get("source") and bi in cfg.get("source_beats", []):
            ev.append(f"Dialogue: 2,{ts(b['start'])},{ts(b['start'] + b['dur'])},Src,,0,0,0,,{esc(cfg['source'])}")
    if build:
        ev += build_events(allw, total, hl, red, cfg)
    if cfg.get("series"):  # Serien-Zeile oben links (wie bei hochwertigen Erklär-Kanälen)
        ev.append(f"Dialogue: 3,{ts(0)},{ts(total)},Head,,0,0,0,,{{\\c&H001F8AFF&}}●{{\\c&HFFFFFF&}}  {esc(cfg['series'].upper())}")
    ass = os.path.join(tmp, "subs.ass")
    with open(ass, "w", encoding="utf-8") as f:
        f.write(f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Word,{FONT},110,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,-1,0,0,0,100,100,1,0,1,9,4,2,40,40,{cfg.get('caption_margin', 540)},1
Style: Build,{cfg.get('build_font', 'Anton')},{cfg.get('build_size', 118)},&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,1,0,1,3,0,8,60,60,{cfg.get('build_margin', 210)},1
Style: Pill,{FONT},54,&H00101010,&H00FFFFFF,&H0000D8FF,&H00000000,-1,0,0,0,100,100,1,0,3,16,0,5,40,40,0,1
Style: Ring,{FONT},20,&H78000000,&H00FFFFFF,&H0000D8FF,&H00000000,0,0,0,0,100,100,0,0,1,14,0,5,0,0,0,1
Style: Count,{FONT},230,&H0000D8FF,&H00FFFFFF,&H00000000,&H00000000,-1,0,0,0,100,100,0,0,1,10,0,5,0,0,0,1
Style: Tile,Anton,92,&H00111111,&H00FFFFFF,&H00FFFFFF,&H00000000,0,0,0,0,100,100,1,0,3,18,0,7,40,40,0,1
Style: Head,Inter Display SemiBold,34,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,3,0,1,0,2,7,60,60,150,1
Style: Src,Inter Display SemiBold,30,&H00FFFFFF,&H00FFFFFF,&H00000000,&H78000000,0,0,0,0,100,100,0,0,1,2,1,2,40,40,70,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
""" + "\n".join(ev) + "\n")

    # 4b) Sounds (optional, Feld "sound" in video.json): Whoosh an Schnitten, Pop auf gelben Wörtern,
    # Kasse auf dem Ergebnis ("Macht …"), Beat + Hintergrund-Atmo, unter der Stimme abgesenkt.
    afilter, ainputs = "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]", []
    if cfg.get("sound"):
        import sound_mix
        mix = sound_mix.build(cfg["sound"], P, tmp, total, [s_["start"] for s_ in shots], wt, narr, [b["start"] for b in beats], countdowns)
        ainputs = ["-i", mix]
        afilter = "[1:a][2:a]amix=inputs=2:normalize=0[m];[m]loudnorm=I=-14:TP=-1.5:LRA=11[a]"

    # 5) Zusammensetzen
    out = P(cfg.get("out", "final.mp4"))
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", silent, "-i", narr, *ainputs, "-filter_complex",
                    f"[0:v]ass='{ass}':fontsdir='{os.path.join(ENGINE, 'fonts')}'[v];{afilter}", "-map", "[v]", "-map", "[a]",
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-c:a", "aac", "-b:a", "192k",
                    "-shortest", "-movflags", "+faststart", out], check=True)
    print(f"fertig: {out} ({dur(out):.1f} s)")


if __name__ == "__main__":
    main(sys.argv[1])
