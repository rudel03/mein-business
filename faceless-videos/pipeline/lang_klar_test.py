"""Klarheits-Test für den ANFANG eines Langvideos. Aufruf: python3 -I pipeline/lang_klar_test.py film.mp4 "2:25 Minuten" [12]
klar_test.py hält einen abgeschnittenen Anfang für ein ganzes Kurzvideo und wertet ihn ab (31.12.2026: 5,0 statt 9,3). Hier weiß der Testzuschauer, dass es weitergeht.
Grenzen wie bei Kurzvideos: klar >= 8, überreizt <= 5. Kein Maß für Aufrufe."""
import base64,json,os,re,subprocess,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from concurrent.futures import ThreadPoolExecutor
import hook_test
hook_test.MODELLE=["gemini-3.1-flash-lite","gemini-3-flash-preview"]   # eigenes Tageskontingent, die „latest“-Modelle brauchen die Shorts
f,s=sys.argv[1:3]; ges=sys.argv[3] if len(sys.argv)>3 else '12'
b=base64.b64encode(subprocess.run(["ffmpeg","-v","error","-i",f,"-vf","scale=480:-2,fps=8","-c:v","libx264","-crf","30","-preset","veryfast","-c:a","aac","-b:a","48k","-movflags","frag_keyframe+empty_moov","-f","mp4","-"],capture_output=True,check=True).stdout).decode()
T=f'Du siehst auf dem Fernseher die ersten {s} eines deutschen YouTube-Videos, das insgesamt rund {ges} Minuten dauert (danach geht es weiter). Urteile streng und ehrlich als normaler Zuschauer ab 30, nicht als Fachmann. Antworte NUR mit JSON: {{"worum_geht_es":"ein Satz","klar":0-10,"ueberreizt":0-10,"faden_verloren":[{{"sekunde":Zahl,"warum":"kurz"}}],"weiterschauen":0-10,"stoert":"kurz oder leer"}}. klar = du konntest jederzeit folgen, ueberreizt = zu hektisch oder zu viel auf einmal.'
def lauf(n):
    try: return json.loads(re.search(r"\{.*\}",hook_test.frage([{"type":"text","text":T},{"type":"image_url","image_url":{"url":"data:video/mp4;base64,"+b}}],n),re.S).group(0))
    except Exception: return None
with ThreadPoolExecutor(4) as ex: R=[d for d in ex.map(lauf,range(4)) if d]
for k in ("klar","ueberreizt","weiterschauen"): print(k,[d[k] for d in R])
for d in R: print(" ",d["worum_geht_es"],"|",[(q["sekunde"],q["warum"]) for q in d["faden_verloren"]],"|",d["stoert"])
