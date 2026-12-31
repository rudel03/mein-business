"""Filmmusik in kurzen Einzelstücken über ElevenLabs Music. Aufruf: python3 -I pipeline/filmmusik.py stuecke.json zielordner 1,2
stuecke.json: {"grund":"Instrumental film score cue ... No vocals. ","stuecke":{"a_wohnzimmer":[19,"Beschreibung (englisch)"], ...}} (Sekunden, 3-600)
Gelernt 31.12.2026: EIN langes Stück klingt gleichförmig und hält sich nicht an Wendepunkte. Einzelstücke mit eigener Klangfarbe bestellen, Tonart und Tempo vorgeben,
im Text sagen, wie es beginnt und endet („stops dead“). Kein gemeinsames Leitinstrument im Grundtext, sonst klingen alle Stücke gleich.
Kosten gemessen: rund 820 Zeichen je Minute Musik, die Abbuchung erscheint verzögert. Creator-Abo: 62 Minuten im Monat, höchstens 2 Aufträge gleichzeitig.
Keine Künstler-, Song- oder Labelnamen in den Text (Nutzungsbedingungen 2.1). Schlüssel kommt über den Proxy."""
import json,os,sys,time,urllib.error,urllib.request
from concurrent.futures import ThreadPoolExecutor
Q=json.load(open(sys.argv[1])); Z=sys.argv[2]; os.makedirs(Z,exist_ok=True)
def mach(j):
    n,k=j; f=f'{Z}/{n}_{k}.mp3'
    if os.path.exists(f): return f,'schon da'
    d,t=Q["stuecke"][n]; b={"prompt":Q["grund"]+t,"music_length_ms":int(d*1000),"model_id":"music_v2_5","force_instrumental":True}; x='?'
    for v in range(3):
        try: x=urllib.request.urlopen(urllib.request.Request("https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128",json.dumps(b).encode(),{"Content-Type":"application/json"}),timeout=150).read(); open(f,'wb').write(x); return f,len(x)
        except urllib.error.HTTPError as e: x=(e.code,e.read().decode()[:300]); time.sleep(4)
    return f,x
with ThreadPoolExecutor(2) as ex: [print(*r) for r in ex.map(mach,[(n,k) for k in sys.argv[3].split(',') for n in Q["stuecke"]])]
