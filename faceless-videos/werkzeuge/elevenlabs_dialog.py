"""Stimmen direkt über ElevenLabs (Text-to-Dialogue, eleven_v3) statt über vidIQ.
Aufruf: python3 skripte/<folge>/stimmen.py --text | python3 werkzeuge/elevenlabs_dialog.py skripte/<folge>/stimmen [E=<voice_id> D=<voice_id> ...]
Eingabe: JSON-Liste [{"speakerName","text"}, …] (Text dahinter wird ignoriert). Ausgabe: raw.mp3 + zeiten.json ([[start, dauer], …] je Zeile).
Standard: E = Ben, D = Basti Boom (Business Bruder, Wahl des Inhabers 25.12.2026; bis Folge 041 Otto FTNCalFNG5bRnkkaP5Ug). Kosten: 1 Credit je Zeichen. Schlüssel: Network Secret der Umgebung für api.elevenlabs.io,
der Proxy setzt ihn selbst ein -> nie einen Schlüssel in Code oder Dateien schreiben."""
import base64, json, os, subprocess, sys, tempfile
V = dict(E="aTTiK3YzK3dXETpuDE2h", D="VBhW9TV6mNHCxbcqSl17"); V.update(a.split("=", 1) for a in sys.argv[2:] if "=" in a)
def pausen(mp3, Z):
    """Die Zeilengrenzen der API laufen bis zu 1 s vor (gemessen 25.12.2026) -> auf die längste Sprechpause in der Nähe legen."""
    r = subprocess.run(["ffmpeg", "-i", mp3, "-af", "silencedetect=n=-38dB:d=0.12", "-f", "null", "-"], capture_output=True, text=True).stderr
    a = [float(x.split()[0]) for x in r.split("silence_start: ")[1:]]; b = [float(x.split()[0]) for x in r.split("silence_end: ")[1:]]
    g, ende = [0.0], float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp3]))
    for s, _ in Z[1:]:
        k = [(y - x - .15 * abs((x + y) / 2 - s), (x + y) / 2) for x, y in zip(a, b) if s - .4 < (x + y) / 2 < s + 1.3 and (x + y) / 2 > g[-1] + .4]
        g.append(max(k)[1] if k else s)
    return [[round(x, 3), round(y - x, 3)] for x, y in zip(g, g[1:] + [ende])]
if sys.argv[1] == "--pausen":   # vorhandene Aufnahme nachträglich korrigieren
    z = sys.argv[2] + "/zeiten.json"; json.dump(pausen(sys.argv[2] + "/raw.mp3", json.load(open(z))), open(z, "w")); sys.exit()
ziel = sys.argv[1]; T = json.JSONDecoder().raw_decode(sys.stdin.read().strip())[0]
# je Anfrage höchstens rund 1.800 Zeichen, damit lange Folgen nicht am Zeichenlimit scheitern
teile, n = [[]], 0
for z in T:
    if teile[-1] and n + len(z["text"]) > 1800: teile.append([]); n = 0
    teile[-1].append(z); n += len(z["text"])
os.makedirs(ziel, exist_ok=True); Z, t0, tmp = [], 0.0, tempfile.mkdtemp()
for k, teil in enumerate(teile):
    req, mp3 = f"{tmp}/req.json", f"{tmp}/{k}.mp3"
    json.dump(dict(model_id="eleven_v3", inputs=[dict(voice_id=V[z["speakerName"]], text=z["text"]) for z in teil]), open(req, "w"))
    r = subprocess.run(["curl", "-sS", "-m", "170", "-X", "POST", "-H", "Content-Type: application/json", "--data-binary", "@" + req,
        "https://api.elevenlabs.io/v1/text-to-dialogue/with-timestamps?output_format=mp3_44100_128"], capture_output=True, text=True)
    d = json.loads(r.stdout or "{}")
    if "audio_base64" not in d: sys.exit("Fehler: " + (r.stdout or r.stderr)[:500])
    open(mp3, "wb").write(base64.b64decode(d["audio_base64"]))
    S = {}
    for s in d["voice_segments"]:
        a, b = S.get(s["dialogue_input_index"], (9e9, 0)); S[s["dialogue_input_index"]] = (min(a, s["start_time_seconds"]), max(b, s["end_time_seconds"]))
    if len(S) != len(teil): sys.exit(f"Fehler: {len(S)} statt {len(teil)} Zeilen zurückbekommen")
    Z += [[round(t0 + S[i][0], 3), round(S[i][1] - S[i][0], 3)] for i in range(len(teil))]
    t0 += float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp3]))
ein = [x for k in range(len(teile)) for x in ("-i", f"{tmp}/{k}.mp3")]
subprocess.run(["ffmpeg", "-y", "-v", "error", *ein, "-filter_complex", "".join(f"[{k}:a]" for k in range(len(teile))) + f"concat=n={len(teile)}:v=0:a=1", "-b:a", "128k", ziel + "/raw.mp3"], check=True)
Z = pausen(ziel + "/raw.mp3", Z)
eng = [i for i, (z, d) in enumerate(zip(T, Z)) if d[1] < .035 * len(z["text"])]
if eng: print("ACHTUNG: Zeilengrenzen verrutscht bei Zeile", eng, "-> zeiten.json nach Whisper-Wortzeiten von raw.mp3 setzen")
json.dump(Z, open(ziel + "/zeiten.json", "w")); print(len(Z), "Zeilen,", round(t0, 1), "s,", sum(len(z["text"]) for z in T), "Zeichen")
