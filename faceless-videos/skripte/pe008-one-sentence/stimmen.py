"""Stimme für pe008 direkt über ElevenLabs (eleven_v3, Alex, stability 0). Schlüssel setzt der Proxy ein.
  python3 skripte/pe008-one-sentence/stimmen.py          zeigt Text und Zeichenzahl, kostet nichts
  python3 skripte/pe008-one-sentence/stimmen.py --los    nimmt auf -> audio/voice.mp3 (1 Credit je Zeichen)"""
import json, os, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__)); L = [l["text"].strip('"') for l in json.load(open(H + "/video.json"))["lines"]]
REGIE = ["[confident]", "[calm]", "[flat]", "[deadpan]", "[warmly]", "[calm]", "[quietly]", "[softly]", "[firmly]", "[mischievously]", "[slowly]", "[curious]", "[playfully]", "[warmly]", "[amused]", "[confident]", "[calm]", "[warmly]", "[softly]"]
assert len(L) == len(REGIE)
text = " ".join(f"{r} {l}" for r, l in zip(REGIE, L)); print(text, len(text), "Zeichen", sep="\n")
if "--los" in sys.argv:
    ziel = H + "/audio/voice.mp3"; os.makedirs(H + "/audio", exist_ok=True)
    subprocess.run(["curl", "-sS", "--fail-with-body", "-m", "170", "-X", "POST", "-H", "Content-Type: application/json", "--data-binary", "@-", "-o", ziel,
        "https://api.elevenlabs.io/v1/text-to-speech/yl2ZDV1MzN4HbQJbMihG?output_format=mp3_44100_128"],
        input=json.dumps(dict(model_id="eleven_v3", text=text, voice_settings=dict(stability=0))).encode(), check=True)
