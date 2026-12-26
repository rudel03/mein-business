"""Stimmen in fertigen KI-Clips gegen feste ElevenLabs-Stimmen tauschen (Speech-to-Speech), Lippen bleiben synchron.
Aufruf: python3 werkzeuge/stimmtausch.py <clip.mp4> <plan.json> <aus.wav>
plan.json: [{"von": 1.2, "bis": 3.4, "stimme": "<voice_id>", "db": 0, "filter": ""}, ...] (Sekunden im Clip)
  statt "stimme" auch "datei": "<aufnahme.mp3>" (für Figuren ohne sichtbare Lippen oder wenn die Umwandlung undeutlich klingt)
Ablauf: je Abschnitt tauschen, dann auf das Geräuschbett legen (keine Trennung von Sprache und Geräusch).
Das Bett = Original, in den Sprech-Abschnitten stark abgesenkt. Schlüssel setzt der Proxy ein."""
import json, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
clip, plan, aus = sys.argv[1], json.load(open(sys.argv[2])), sys.argv[3]; T = tempfile.mkdtemp()
ff = lambda *a: subprocess.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
def api(pfad, ziel, *form):
    subprocess.run(["curl", "-sSf", "-m", "150", "--retry", "4", "--retry-delay", "3", "--retry-all-errors", "-X", "POST", *[x for f in form for x in ("-F", f)], "-o", ziel, "https://api.elevenlabs.io/v1/" + pfad], check=True)
ff("-i", clip, "-vn", "-ac", "2", "-ar", "44100", f"{T}/o.wav")
def tausch(k):
    i, z = k
    if "datei" in z: return ff("-i", z["datei"], f"{T}/n{i}.mp3")   # fertige Aufnahme statt Umwandlung
    d = z["bis"] - z["von"]
    ff("-ss", str(z["von"]), "-t", str(d), "-i", f"{T}/o.wav", f"{T}/s{i}.wav")
    api(f"speech-to-speech/{z['stimme']}?output_format=mp3_44100_128", f"{T}/n{i}.mp3", f"audio=@{T}/s{i}.wav", "model_id=eleven_multilingual_sts_v2", "remove_background_noise=true", 'voice_settings={"stability":0.4,"similarity_boost":0.85}')
with ThreadPoolExecutor(2) as e: list(e.map(tausch, enumerate(plan)))
leise = "+".join(f"between(t,{z['von']},{z['bis']})" for z in plan) or "0"
F = [f"[0:a]volume='if({leise},0.06,1)':eval=frame[bett]"]
for i, z in enumerate(plan):
    F.append(f"[{i+1}:a]aformat=channel_layouts=stereo,loudnorm=I=-17:TP=-2,aresample=44100,{z.get('filter') + ',' if z.get('filter') else ''}volume={z.get('db', 0)}dB,adelay={int(z['von']*1000)}:all=1[v{i}]")
F.append("[bett]" + "".join(f"[v{i}]" for i in range(len(plan))) + f"amix=inputs={len(plan)+1}:duration=first:normalize=0[a]")
ff("-i", f"{T}/o.wav", *[x for i in range(len(plan)) for x in ("-i", f"{T}/n{i}.mp3")], "-filter_complex", ";".join(F), "-map", "[a]", aus); print("fertig", aus)
