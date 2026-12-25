"""Nebenrollen direkt über ElevenLabs (Schlüssel setzt der Proxy ein) -> stimmen/k*.mp3. k16 = Basti Boom, k17 = Ben (neuer Einstieg), Kunde/Opa = Simon Deep, Koch = Captain Comedy, Kritikerin = Klara."""
import json,os,sys,subprocess
from concurrent.futures import ThreadPoolExecutor
H=os.path.dirname(os.path.abspath(__file__))
J=[("k16","VBhW9TV6mNHCxbcqSl17","[panicked] [shouting] HALT, du Idiot! Das ist Opas HORNHAUT!"),("k17","aTTiK3YzK3dXETpuDE2h","[excited] Scheiße! [shouting] Und du bist schuld!"),("k1","tZPwJezAhAZUGGBZDmR0","[cheeky] Warte! [laughing] Das war erst der linke!"),("k9","8tJgFGd1nr7H5KLTvjjt","[amazed] Oh! [delighted] Parmesan!"),("k15","tZPwJezAhAZUGGBZDmR0","[proud] Von mir! [laughing] Der rechte ist noch frisch!"),("k14","vPFocGjG5CEBbSByU2UY","[delighted] Himmlisch! [curious] Von welchem Tier ist dieser Käse?")]
def go(j):
    n,v,x=j; r=subprocess.run(["curl","-sS","-m","50","-o",f"{H}/stimmen/{n}.mp3","-w","%{http_code}","-X","POST","-H","Content-Type: application/json","--data-binary",json.dumps(dict(text=x,model_id="eleven_v3")),f"https://api.elevenlabs.io/v1/text-to-speech/{v}?output_format=mp3_44100_128"],capture_output=True,text=True); return n,r.stdout
with ThreadPoolExecutor(4) as p: print(*p.map(go,[j for j in J if len(sys.argv)<2 or j[0] in sys.argv]))
