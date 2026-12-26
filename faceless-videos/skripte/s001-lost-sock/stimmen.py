"""Stimmen s001 „Lost Sock“ über ElevenLabs (eleven_v3), je Zeile eine Datei. Aufruf: python3 stimmen.py [zeilen-nr ...]
Schlüssel setzt der Proxy ein (Network Secret api.elevenlabs.io)."""
import json, os, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
V = dict(DEX="7fbQ7yJuEo56rYjrYaEh", ODETTE="lRGgBdmdfHYNiqPVpbiS", GARY="EaX6rnyDKjJx35tchi80", KID="VOGEEZj2Kly5dP9LrQy8", LINKS="4NJLA7OQNVkeKe4jVdHw")
Z = [("ODETTE", "[bored, deadpan] You climbed in there... for one sock?"),
     ("DEX", "[calm, deadpan] It's my good sock."),
     ("DEX", "[quiet, amazed] Huh. So this is where they all go."),
     ("DEX", "[polite, low] Excuse me. Have you seen this guy?"),
     ("DEX", "[soft, hopeful] Gary?"),
     ("GARY", "[nervous] Oh no. [sighs] Dex. I have a family now."),
     ("KID", "[curious] Daddy? Is that the foot?"),
     ("DEX", "[choked up, holding back tears] You look happy, Gary."),
     ("GARY", "[gently] Go home, big man."),
     ("ODETTE", "[bored, deadpan] So? Did you find it?"),
     ("DEX", "[quiet, broken] He's got kids now."),
     ("LINKS", "[shocked, hurt, slow] You told me... he was dead.")]
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), "stimmen")
def f(i):
    wer, t = Z[i]; r = tempfile.mktemp(); json.dump(dict(model_id="eleven_v3", text=t), open(r, "w")); p = f"{O}/{i+1:02d}_{wer.lower()}.mp3"
    subprocess.run(["curl", "-sSf", "-m", "90", "--retry", "4", "--retry-delay", "2", "--retry-all-errors", "-H", "Content-Type: application/json", "--data-binary", "@" + r, "-o", p,
        f"https://api.elevenlabs.io/v1/text-to-speech/{V[wer]}?output_format=mp3_44100_128"], check=True); return p
if __name__ == "__main__":
    n = [int(a) - 1 for a in sys.argv[1:]] or range(len(Z))
    with ThreadPoolExecutor(3) as e:
        for p in e.map(f, n): print(os.path.basename(p), subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p], text=True).strip())
