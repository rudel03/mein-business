"""Nebenrollen direkt über ElevenLabs (Schlüssel setzt der Proxy ein) -> stimmen/h*.mp3. Mutter = Klara, Läuse-Bürgermeister = Captain Comedy (in stimmen.py höher gestimmt)."""
import json,os,sys,subprocess
from concurrent.futures import ThreadPoolExecutor
H=os.path.dirname(os.path.abspath(__file__)); K="vPFocGjG5CEBbSByU2UY"; C="8tJgFGd1nr7H5KLTvjjt"
J=[("h3",K,"[panicked] Machen Sie die weg! [shouting] SOFORT!"),("h9",C,"[excited] Willkommen in Laus-Anne!"),("h11",C,"[mischievously] Nö! Wir haben abgestimmt. [excited] Du bist jetzt UNSER Planet!"),("h15",C,"[mischievously] Drei! [excited] Zwei!")]
def go(j):
    n,v,x=j; r=subprocess.run(["curl","-sS","-m","50","-o",f"{H}/stimmen/{n}.mp3","-w","%{http_code}","-X","POST","-H","Content-Type: application/json","--data-binary",json.dumps(dict(text=x,model_id="eleven_v3")),f"https://api.elevenlabs.io/v1/text-to-speech/{v}?output_format=mp3_44100_128"],capture_output=True,text=True); return n,r.stdout
with ThreadPoolExecutor(4) as p: print(*p.map(go,[j for j in J if len(sys.argv)<2 or j[0] in sys.argv]))
