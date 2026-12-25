"""Hund und Riesenhund direkt über ElevenLabs (Schlüssel setzt der Proxy ein) -> stimmen/h*.mp3. Hund = Albert, Riesenhund = Simon Deep, in stimmen.py viel tiefer gestimmt."""
import json,os,sys,subprocess
from concurrent.futures import ThreadPoolExecutor
H=os.path.dirname(os.path.abspath(__file__)); A="f2yUVfK5jdm78zlpcZ8C"; R="tZPwJezAhAZUGGBZDmR0"
J=[("h1",A,"[straining] Waaarte! [cheeky] Da kommt noch was!"),("h9",R,"[embarrassed] Guck mal weg. [shy] Ich muss nochmal.")]
def go(j):
    n,v,x=j; r=subprocess.run(["curl","-sS","-m","50","-o",f"{H}/stimmen/{n}.mp3","-w","%{http_code}","-X","POST","-H","Content-Type: application/json","--data-binary",json.dumps(dict(text=x,model_id="eleven_v3")),f"https://api.elevenlabs.io/v1/text-to-speech/{v}?output_format=mp3_44100_128"],capture_output=True,text=True); return n,r.stdout
with ThreadPoolExecutor(4) as p: print(*p.map(go,[j for j in J if len(sys.argv)<2 or j[0] in sys.argv]))
