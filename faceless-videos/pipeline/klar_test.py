"""Klarheits-Test (Gemini schaut das fertige Video, kostenlos, rund 1 Minute). Aufruf: python3 -I pipeline/klar_test.py <video.mp4> [altes_video.mp4 …]
Testzuschauer sehen das Video einmal, einmal ohne Ton und erzählen nach, was passiert. Gefragt wird, wo sie den Faden verlieren und ob es sie überreizt. Kein Maß für Aufrufe, nur für Verständlichkeit.
Englische Kanäle: --en (sonst wird den Testzuschauern ein „deutsches Kurzvideo“ angekündigt). Mehr Antworten je Durchgang: --n 6 (Standard 2, schwankt dann um rund 2 Punkte)."""
import base64,json,os,re,subprocess,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from concurrent.futures import ThreadPoolExecutor,wait
from hook_test import frage
ART="englische Rätsel-Kurzvideo (du verstehst Englisch gut; Frage, Countdown und Lösung gehören zum Format)" if "--en" in sys.argv else "deutsche Kurzvideo"
N=int(sys.argv[sys.argv.index("--n")+1]) if "--n" in sys.argv else 2
def klein(f,ton): return base64.b64encode(subprocess.run(["ffmpeg","-v","error","-i",f,"-vf","scale=360:-2,fps=10","-c:v","libx264","-crf","30","-preset","veryfast",*(["-c:a","aac","-b:a","48k"] if ton else ["-an"]),"-movflags","frag_keyframe+empty_moov","-f","mp4","-"],capture_output=True,check=True).stdout).decode()
def lauf(j):
    f,ton,nr,b=j
    a=frage([{"type":"text","text":f"Du siehst dieses {ART} genau EINMAL auf dem Handy, nebenbei auf dem Sofa{'' if ton else ', OHNE TON'}. Urteile streng und ehrlich als normaler Zuschauer, nicht als Fachmann. Kraftausdrücke gehören zum Kanal. Antworte NUR mit JSON: {{\"anfang\":\"was passiert in den ersten 3 Sekunden, höchstens 15 Wörter\",\"geschichte\":\"was passiert der Reihe nach, höchstens 60 Wörter\",\"faden_verloren\":[{{\"sekunde\":Zahl,\"warum\":\"höchstens 12 Wörter\"}}],\"klar\":0-10,\"ueberreizt\":0-10 (0 = ruhig, 10 = viel zu viel los),\"undeutlich\":\"welches Ding im Bild war schwer zu erkennen, sonst leer\"}}"},{"type":"image_url","image_url":{"url":"data:video/mp4;base64,"+b}}],nr)
    try: return f,ton,json.loads(re.search(r"\{.*\}",a,re.S).group(0))
    except Exception: print("unbrauchbar:",a[:150],file=sys.stderr); return f,ton,None
if __name__=="__main__":
    V=[a for a in sys.argv[1:] if a.endswith('.mp4')]; J=[(f,ton,n,b) for f in V for ton in (True,False) for b in [klein(f,ton)] for n in range(N)]
    p=ThreadPoolExecutor(6); F=[p.submit(lauf,j) for j in J]; wait(F,timeout=100); R=[f.result() for f in F if f.done()]   # Gemini ist manchmal langsam: nach 100 s mit den vorhandenen Antworten auswerten
    if len(R)<len(J): print(f"nur {len(R)} von {len(J)} Antworten, bei wenigen Antworten später wiederholen")
    for f in V:
        for ton in (True,False):
            r=[d for g,t,d in R if g==f and t==ton and d]
            if not r: print("keine Antwort:",f); continue
            m=lambda k:sum(float(d.get(k,0)) for d in r)/len(r)
            print(f"\n== {os.path.basename(f)} · {'mit' if ton else 'ohne'} Ton · klar {m('klar'):.1f} · überreizt {m('ueberreizt'):.1f} · Faden verloren {sum(len(d.get('faden_verloren') or []) for d in r)/len(r):.1f}×")
            print("  Anfang: "+" | ".join(d["anfang"] for d in r)); print("  Geschichte: "+r[0]["geschichte"])
            for d in r:
                for q in d.get('faden_verloren') or []: print(f"  ⚠️ {q.get('sekunde')} s: {q.get('warum')}")
            print("  undeutlich: "+" | ".join(d["undeutlich"] for d in r if d["undeutlich"]))
    sys.stdout.flush(); os._exit(0)
