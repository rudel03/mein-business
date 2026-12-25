"""Endkontrolle (Pflicht vor jedem Postiz-Upload): Sprache, Rechtschreibung, Animation, Format-Regeln.

Aufruf:  python3 -I pipeline/qa_check.py skripte/<nr>-<thema>/video.json [--ohne-gemini]
Braucht ein fertig gerendertes Video (make_video.py) – nutzt _tmp/plan.json, _tmp/narration.wav, _tmp/subs.ass.

Prüft:
 1. Format-Regeln: Ich-/Du-Perspektive (DU machst das Geschäft), KEIN Aufruf am Ende (PRODUKTIONSREGELN §7), Länge unter 58 s.
 2. Rechtschreibung + Grammatik (Gemini): Sprechtext, Untertitel, alle Etiketten im Bild (Szenen-Datei), Post-Text.
 3. Sprache: Whisper hört die fertige Stimme und vergleicht Wort für Wort mit dem Skript (verschluckt, falsch, Akzent).
 4. Animation automatisch: schwarze Bilder, eingefrorene Bilder.
 5. Animation per Auge: Kontaktbogen mit 4 Bildern je Einstellung (qa_kontaktbogen.jpg) – MUSS angesehen werden.
 6. Animation + Logik (Gemini schaut das Video): fliegende/teleportierende/verschwindende Objekte, Clipping,
    Kamera in Objekten, abgeschnittene Etiketten, Bild passt nicht zum Gesagten.
Ergebnis: skripte/<nr>-<thema>/qa_bericht.md (+ Kontaktbogen). Ohne ✅ in allen Punkten nicht posten.
"""
import base64, difflib, glob, json, os, re, subprocess, sys, urllib.error, urllib.request

HIER = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HIER)
URL = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions"
MODELLE = ["gemini-pro-latest", "gemini-flash-latest", "gemini-3-flash-preview", "gemini-flash-lite-latest"]
SLANG = "verfickt, verfickte, scheiß, geil, nen, 'ne, gibt's, läuft's, Digga, Kohle, Karre, safe, krass, Alter"


def gemini(inhalt, timeout=600):
    for m in MODELLE:
        body = {"model": m, "messages": [{"role": "user", "content": inhalt}]}
        req = urllib.request.Request(URL, data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "Authorization": "Bearer proxy-injected"})
        for versuch in range(3):
            try:
                with urllib.request.urlopen(req, timeout=timeout) as r:
                    return m, json.load(r)["choices"][0]["message"]["content"]
            except urllib.error.HTTPError as e:
                txt = e.read().decode(errors="ignore")
                if e.code == 429 and "per day" not in txt and m != "gemini-pro-latest":
                    import time; time.sleep(20 * (versuch + 1)); continue
                break
            except Exception:
                break
    return None, None


# ---------- 1. Format-Regeln ----------
DRITTE = re.compile(r"\b(dieser typ|der typ|dieser kerl|diese frau|er verdient|er kassiert|er macht|er darf|sein geld|seine kohle|der chef)\b", re.I)
DU_UNTERNEHMER = re.compile(r"\b(du verdienst|du kassierst|du nimmst|deine kunden|dein geschäft|du machst|du brauchst|du kaufst|du stellst|du fährst|dein umsatz|du verlangst|deine firma|du startest)\b", re.I)
CTA = re.compile(r"\b(comments?|follow|save this|subscribe|tell me|kommentar\w*|kommentier\w*|schreib\S*\s.{0,25}(drunter|runter|rein|unten|kommentar)|folgt? (uns|mir|für)|abonnier\w*|teil das|schick das)\b", re.I)


def format_regeln(beats, dauer, kanal=None):
    out = []; von, bis = (kanal or {}).get("laenge_s", [60, 75]); geschaeft = (kanal or {}).get("id", "geschaeftsmodelle") == "geschaeftsmodelle"
    dritte = [(i + 1, m.group(0)) for i, b in enumerate(beats) for m in DRITTE.finditer(b["text"])]
    du = sum(1 for b in beats if DU_UNTERNEHMER.search(b["text"]))
    if not geschaeft:
        pass  # Unternehmer-Perspektive gilt nur für Geschäftsmodelle
    elif dritte or du < 3:
        out.append(f"❌ Perspektive: Zuschauer muss das Geschäft SELBST machen („Du kaufst…, du kassierst…“). Dritte Person gefunden: {dritte or '–'}; Unternehmer-Du-Zeilen: {du} (mind. 3)")
    else:
        out.append(f"✅ Perspektive: Du = Unternehmer ({du} Zeilen)")
    letzte = " ".join(b["text"] for b in beats[-3:])
    out.append("❌ Aufruf am Ende gefunden: streichen, Frage in die Beschreibung (PRODUKTIONSREGELN §7)" if CTA.search(letzte) else "✅ Kein Aufruf am Ende")
    out.append(("✅" if dauer <= 58 else "❌") + f" Länge {dauer:.1f} s (höchstens 58 s, Richtwert 40–50 s)")
    return out


# ---------- 2. Rechtschreibung ----------
def bild_texte(scene):
    src = open(os.path.join(ROOT, "engine", "scenes", scene + ".js"), encoding="utf-8").read()
    t = re.findall(r"tag\(ctx, scene, '[^']+', '([^']+)'", src)
    t += re.findall(r"W\.tag\(['`]([^'`]+)['`]", src)
    t += re.findall(r"(?:signBoard|sign|schild|blase|label|paper)\(['`]([^'`]{3,})['`]", src)
    return sorted(set(t))


def post_text(cfg_path):
    nr = os.path.basename(os.path.dirname(cfg_path)).split("-")[0]
    for f in glob.glob(os.path.join(ROOT, "kanaele", "*", "posts-*.md")):
        s = open(f, encoding="utf-8").read(); m = re.search(rf"## {nr} .*?(?=\n## |\n---|\Z)", s, re.S)
        if m: return m.group(0)
    return ""


def subs_text(tmp):
    p = os.path.join(tmp, "subs.ass")
    if not os.path.exists(p):  # Knet-Look: Untertitel zeichnet knete.html direkt aus plan.json
        return " ".join(w[0] for l in json.load(open(os.path.join(tmp, "plan.json"), encoding="utf-8"))["lines"] for w in l["words"])
    lines = [l for l in open(p, encoding="utf-8") if l.startswith("Dialogue:")]
    clean = lambda l: re.sub(r"\{[^}]*\}", "", l.split(",", 9)[-1]).replace("\\N", " ").strip()
    build = [clean(l) for l in lines if l.startswith("Dialogue: 5,") and ",Build," in l]
    if build:  # caption_style build: jeder Satz steht in vielen Aufbau-Stufen -> nur die vollständige letzte Stufe je Karte
        return " ".join(t for i, t in enumerate(build) if i + 1 == len(build) or not build[i + 1].startswith(t))
    return " ".join(clean(l) for l in lines)


def rechtschreibung(beats, scene, cfg_path, tmp):
    labels = [l["text"] for b in beats for l in b.get("labels", [])]
    teile = {"Sprechtext": "\n".join(f"{i+1}. {b['text']}" for i, b in enumerate(beats)),
             "Etiketten im Bild (3D, Großbuchstaben gewollt)": "\n".join(bild_texte(scene) + labels),
             "Untertitel (so im Video)": subs_text(tmp)[:4000],
             "Post-Text": post_text(cfg_path)}
    if os.environ.get("VIDEO_LANG", "de") == "en":
        prompt = ("You are a proofreader for English short videos. Find EVERY spelling, grammar, punctuation and number error "
                  "(typos, wrong singular/plural, number in text ≠ number in label, unnatural or non-native phrasing). Casual spoken English "
                  "and contractions are INTENDED. On-screen labels are intentionally in capitals. Answer as a Markdown list: "
                  "'area – wrong → right – reason'. If everything is correct, answer exactly: KEINE FEHLER.\n\n"
                  + "\n\n".join(f"### {k}\n{v}" for k, v in teile.items() if v))
        return gemini(prompt, 300)
    prompt = ("Du bist Korrektor für deutsche Kurzvideos. Finde JEDEN Rechtschreib-, Grammatik-, Zeichensetzungs- und "
              "Zahlenfehler (falscher Singular/Plural wie „1 AUTOS“, fehlende Umlaute, Tippfehler, falsche Großschreibung, "
              "Zahl im Text ≠ Zahl im Etikett, Euro-Beträge uneinheitlich). Umgangssprache ist GEWOLLT und kein Fehler: "
              f"{SLANG}. Etiketten sind absichtlich in Großbuchstaben. Antworte als Markdown-Liste: "
              "„Bereich – falsch → richtig – Grund“. Wenn alles korrekt ist, antworte genau: KEINE FEHLER.\n\n"
              + "\n\n".join(f"### {k}\n{v}" for k, v in teile.items() if v))
    m, txt = gemini(prompt, 300)
    return m, txt


# ---------- 3. Sprache ----------
def norm(w): return re.sub(r"[^a-zäöüß0-9]", "", w.lower().replace("’", "").replace("'", ""))


ZAHLWORT = {"null": "0", "eins": "1", "ein": "1", "eine": "1", "zwei": "2", "drei": "3", "vier": "4", "fünf": "5", "sechs": "6", "sieben": "7", "acht": "8", "neun": "9",
            "zehn": "10", "elf": "11", "zwölf": "12", "zwanzig": "20", "dreißig": "30", "vierzig": "40", "fünfzig": "50", "sechzig": "60", "hundert": "100", "tausend": "1000"}


def zahl(t):
    return "".join(ZAHLWORT.get(w, w) for w in t.split()).replace("ie", "i")


def sprache(beats, tmp):
    import numpy as np
    from faster_whisper import WhisperModel
    wav = os.path.join(tmp, "narration.wav")
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", wav, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
    audio = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    wm = WhisperModel("small", device="cpu", compute_type="int8")
    segs, _ = wm.transcribe(audio, language=os.environ.get("VIDEO_LANG", "de"), word_timestamps=True)
    ws = [w for s in segs for w in s.words]
    soll = [norm(w) for b in beats for w in re.sub(r"(\d)\.(\d)", r"\1\2", b["text"]).split() if norm(w)]
    ist = [norm(w.word) for w in ws if norm(w.word)]; zeit = [w.start for w in ws if norm(w.word)]
    sm = difflib.SequenceMatcher(None, soll, ist, autojunk=False); out = []
    for op, a1, a2, b1, b2 in sm.get_opcodes():
        if op == "equal": continue
        s, h = " ".join(soll[a1:a2]), " ".join(ist[b1:b2])
        if zahl(s) == zahl(h) or re.fullmatch(r"[0-9 ]+", h): continue  # Zusammenschreibung / Zahlen in Ziffern sind kein Sprachfehler
        if {s, h} <= {"ne", "eine", "nen", "einen", "n", "ein"}: continue
        t = zeit[b1] if b1 < len(zeit) else (zeit[-1] if zeit else 0)
        out.append(f"{t:5.1f} s – soll „{s}“ · gehört „{h}“")
    unsicher = [f"{w.start:5.1f} s „{w.word.strip()}“ ({w.probability:.2f})" for w in ws if w.probability < 0.4]
    return sm.ratio(), out, unsicher


# ---------- 4./5. Animation ----------
def schwarz_einfrieren(video):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", video, "-vf", "blackdetect=d=0.15:pix_th=0.06,freezedetect=n=0.002:d=1.2", "-an", "-f", "null", "-"], capture_output=True, text=True).stderr
    black = re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", r)
    freeze = re.findall(r"freeze_start: ([\d.]+)", r)
    return black, freeze


def kontaktbogen(video, plan, ziel):
    d = ziel + "_frames"; os.makedirs(d, exist_ok=True)
    for f in glob.glob(os.path.join(d, "*.jpg")): os.remove(f)
    bilder = []
    for si, s in enumerate(plan["shots"]):
        for fi, f in enumerate((0.08, 0.38, 0.66, 0.94)):
            t = s["start"] + s["dur"] * f; p = os.path.join(d, f"{si:02d}_{fi}.jpg")
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", video, "-frames:v", "1", "-vf", "scale=216:384", p], check=True); bilder.append(p)
    n = len(bilder); spalten = 8
    lay = "|".join(f"{(i % spalten) * 216}_{(i // spalten) * 384}" for i in range(n))
    inp = sum([["-i", b] for b in bilder], [])
    subprocess.run(["ffmpeg", "-v", "error", "-y", *inp, "-filter_complex", "".join(f"[{i}:v]" for i in range(n)) + f"xstack=inputs={n}:layout={lay}:fill=black", ziel], check=True)
    for b in bilder: os.remove(b)
    os.rmdir(d)


def animation_gemini(video, beats, stil="3D-animiertes Kurzvideo (Low-Poly, Comedy)"):
    klein = video + ".qa_klein.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video, "-vf", "scale=480:-2", "-r", "30", "-c:v", "libx264", "-crf", "28", "-preset", "veryfast", "-c:a", "aac", "-b:a", "96k", klein], check=True)
    b64 = base64.b64encode(open(klein, "rb").read()).decode(); os.remove(klein)
    frage = (f"Du bist strenger Qualitätsprüfer für ein {stil}. Sieh dir das GANZE Video an "
             "und liste JEDEN Animations- und Logikfehler mit Zeitstempel (mm:ss): Objekte, die fliegen/schweben, durch andere "
             "Objekte gehen, plötzlich auftauchen oder verschwinden (Teleport), Autos/Figuren, die sich unphysikalisch bewegen, "
             "Kamera in einem Objekt/hinter einer Wand, schwarze oder leere Bilder, abgeschnittene oder verdeckte Etiketten, "
             "Etikett-Text mit Fehlern, Bild passt nicht zum Gesagten, Figuren mit kaputten Posen. Gesprochener Text zur Orientierung:\n"
             + "\n".join(f"{i+1}. {b['text']}" for i, b in enumerate(beats))
             + "\nAntworte als Markdown-Liste „mm:ss – Fehler – Vorschlag“. Nur echte Fehler, nichts erfinden. Wenn keiner: KEINE FEHLER.")
    return gemini([{"type": "text", "text": frage}, {"type": "image_url", "image_url": {"url": "data:video/mp4;base64," + b64}}], 900)


def main():
    cfg_path = os.path.abspath(sys.argv[1]); base = os.path.dirname(cfg_path); cfg = json.load(open(cfg_path)); os.environ["VIDEO_LANG"] = cfg.get("lang", "de")
    kj = os.path.join(ROOT, "kanaele", cfg.get("kanal") or "geschaeftsmodelle", "kanal.json"); kanal = json.load(open(kj, encoding="utf-8")) if os.path.exists(kj) else {}
    stil = kanal.get("look", {}).get("qa_stil", "3D-animiertes Kurzvideo (Low-Poly, Comedy)")
    beats = cfg.get("beats") or [l for l in cfg["lines"] if not l.get("weg")]; tmp = os.path.join(base, "_tmp"); video = os.path.normpath(os.path.join(base, cfg["out"]))
    plan = json.load(open(os.path.join(tmp, "plan.json"))); plan.setdefault("shots", [{"start": l["start"], "dur": l["dur"]} for l in plan.get("lines", [])]); mit_gemini = "--ohne-gemini" not in sys.argv
    dauer = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video], capture_output=True, text=True).stdout)
    rep = [f"# Endkontrolle {os.path.basename(base)}", f"Video: `{os.path.relpath(video, ROOT)}`", ""]
    rep += ["## 1. Format-Regeln", *[f"- {z}" for z in format_regeln(beats, dauer, kanal)], ""]
    if mit_gemini:
        m, txt = rechtschreibung(beats, cfg["scene"], cfg_path, tmp)
        rep += [f"## 2. Rechtschreibung + Grammatik ({m or 'Gemini nicht erreichbar'})", (txt or "⚠️ nicht geprüft – selbst gegenlesen!").strip(), ""]
    ratio, diffs, unsicher = sprache(beats, tmp)
    rep += [f"## 3. Sprache (Whisper, Übereinstimmung {ratio:.0%})", *(f"- {d}" for d in diffs[:40]), "- ✅ keine Abweichung" if not diffs else "",
            "Unsichere Wörter (Akzent/Betonung prüfen): " + (", ".join(unsicher[:25]) or "keine"), ""]
    black, freeze = schwarz_einfrieren(video)
    rep += ["## 4. Animation automatisch", f"- Schwarze Bilder: {black or '✅ keine'}", f"- Eingefroren (> 1,2 s): {freeze or '✅ keine'}", ""]
    kb = os.path.join(base, "qa_kontaktbogen.jpg"); kontaktbogen(video, plan, kb)
    rep += ["## 5. Kontaktbogen (4 Bilder je Einstellung, Zeilen = 2 Einstellungen)", f"`{os.path.relpath(kb, ROOT)}` – **ansehen** (Read) und jede Einstellung abhaken: Bewegung physikalisch? Etiketten ganz im Bild? Passt zum Satz?", ""]
    if mit_gemini:
        m, txt = animation_gemini(video, beats, stil)
        rep += [f"## 6. Animation + Logik ({m or 'Gemini nicht erreichbar'})", (txt or "⚠️ nicht geprüft – Video selbst ansehen!").strip(), ""]
    ziel = os.path.join(base, "qa_bericht.md"); open(ziel, "w", encoding="utf-8").write("\n".join(rep))
    print("\n".join(rep)); print(f"\n→ {os.path.relpath(ziel, ROOT)}")


if __name__ == "__main__":
    main()
