"""Blindtest für Einstiege: Welche Einstiege halten den Daumen an? Gemini spielt Testzuschauer im Shorts-Feed (kostenlos).
Aufruf:  python3 -I pipeline/hook_test.py <video-oder-bildstreifen.jpg> "<gesprochener erster Satz>" [<video> "<Satz>" ...]
Jeder Einstieg tritt einzeln gegen drei eigene Videos mit bekannter Bleibequote an (pipeline/hook_massstab/). Je Einstieg werden 5 Bilder (0 / 0,4 / 0,8 / 1,2 / 1,7 s) gezeigt, Reihenfolge jedes Mal gemischt, ohne Namen und Zahlen.
Ergebnis: mittlere geschätzte Bleibequote je Einstieg und mittlerer Platz. Nur der VERGLEICH zählt, nicht die Prozentzahl selbst."""
import base64,json,random,re,subprocess,sys,time,urllib.request
from concurrent.futures import ThreadPoolExecutor
MODELLE=["gemini-flash-latest","gemini-flash-lite-latest"]; RESERVE=["gemini-3-flash-preview"]   # Reserve nur, wenn beide leer sind. Kostenlos am Tag: flash 20, flash-lite 500 Anfragen, für ALLE Kanäle zusammen (ein Einstieg = 12)
LEUTE=["17, Schüler, wischt extrem schnell","24, scrollt abends müde auf dem Sofa","33, Handwerker, genervt von Werbung und Kinderkram","28, liebt schwarzen Humor","41, zwei Kinder, wischt fast alles weg","20, Studentin, schaut nur, was sie sofort neugierig macht"]
def streifen(p):
    if p.lower().endswith((".jpg",".png")): return open(p,"rb").read()
    return subprocess.run(["ffmpeg","-v","error","-t","1.9","-i",p,"-vf",r"select='eq(n\,0)+eq(n\,12)+eq(n\,24)+eq(n\,36)+eq(n\,51)',scale=270:-1,tile=5x1","-fps_mode","passthrough","-frames:v","1","-f","image2pipe","-c:v","mjpeg","-q:v","4","-"],capture_output=True,check=True).stdout
LEER=set()   # Modelle, deren Tageskontingent aufgebraucht ist (gemini-flash-latest: nur 20 Anfragen am Tag, 26.12.2026)
def frage(inhalt,nr):
    for v in range(6):
        M=[m for m in MODELLE if m not in LEER] or [m for m in RESERVE if m not in LEER]
        if not M: return "FEHLER Tageskontingent aller Modelle leer"
        modell=M[(nr+v)%len(M)]; body={"model":modell,"messages":[{"role":"user","content":inhalt}],"temperature":.9}
        r=urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",data=json.dumps(body).encode(),headers={"Content-Type":"application/json","Authorization":"Bearer proxy"})
        try: return json.loads(urllib.request.urlopen(r,timeout=90).read())["choices"][0]["message"]["content"]
        except Exception as ex:
            fehler=ex
            if getattr(ex,"code",0)==429 and b"per day" in ex.read(): LEER.add(modell); continue
            time.sleep(4+5*v)
    return "FEHLER "+str(fehler)
def lauf(nr,E):
    o=list(range(len(E))); random.Random(nr).shuffle(o); inhalt=[{"type":"text","text":f"Du bist diese Person: {LEUTE[nr%len(LEUTE)]}. Du wischst durch YouTube Shorts (deutsch). Du siehst die ersten 1,7 Sekunden von {len(E)} Videos, je 5 Bilder von links nach rechts, dazu den ersten gesprochenen Satz. Sei ehrlich und hart: Die meisten Videos wischst du weg."}]
    for k,i in enumerate(o): inhalt+=[{"type":"text","text":f"Video {chr(65+k)}, gesprochen: „{E[i][1]}“"},{"type":"image_url","image_url":{"url":"data:image/jpeg;base64,"+base64.b64encode(E[i][0]).decode()}}]
    inhalt.append({"type":"text","text":'Antworte NUR mit JSON: {"A":{"bleibt":0-100,"warum":"höchstens 12 Wörter"},...}. "bleibt" = Wahrscheinlichkeit in Prozent, dass du nach 2 Sekunden NICHT weitergewischt hast. Nutze die ganze Spanne, keine zwei gleichen Werte.'})
    a=frage(inhalt,nr); m=re.search(r"\{.*\}",a,re.S)
    try: d=json.loads(re.sub(r",\s*}","}",m.group(0))); return {o[k]:(float(d[chr(65+k)]["bleibt"]),d[chr(65+k)]["warum"]) for k in range(len(o))}
    except Exception: print("Lauf",nr,"unbrauchbar:",a[:120],file=sys.stderr); return None
MASSSTAB=[("oma","Du vermietest deine Oma. Im Automaten!",60.8),("klo","Fremde Leute scheißen. Und du kassierst!",65.7),("haufen","Du steckst in Hundescheiße! Und dafür kassierst du 25 Euro!",36.4),("opa","Du vermietest deinen Opa. Als Parkhaus!",42.4)]   # echte Bleibequoten aus YouTube Studio
if __name__=="__main__":
    H=__file__.rsplit("/",1)[0]+"/hook_massstab/"; A=sys.argv[1:]; N=12; M=[(open(H+n+".jpg","rb").read(),x) for n,x,q in MASSSTAB]
    K=[(streifen(A[i]),A[i+1]) for i in range(0,len(A),2)]   # je Durchlauf EIN Kandidat gegen die bekannten Videos
    with ThreadPoolExecutor(8) as p: R=list(p.map(lambda j:lauf(j[1]+100*j[0],[K[j[0]]]+M),[(k,n) for k in range(len(K)) for n in range(N)]))
    ref=[[] for _ in range(len(M)+1)]; print("Regel: Kandidat muss im Schnitt VOR Hundehaufen (36 %) und Opa-Parkhaus (42 %) liegen und mindestens gleichauf mit Oma/Klo (61/66 %).")
    for k in range(len(K)):
        r=[x for x in R[k*N:(k+1)*N] if x]
        if not r: print("keine Antwort für",A[2*k]); continue
        w=[sum(x[i][0] for x in r)/len(r) for i in range(len(M)+1)]; gut=(w[1]+w[2])/2; sieg=sum(x[0][0]>(x[1][0]+x[2][0])/2 for x in r)
        for i in range(1,len(M)+1): ref[i].append(w[i])
        print(f"\n{'✅' if w[0]>=gut-3 and w[0]>max(w[3:]) else '❌'} {A[2*k].split('/')[-1]} · „{K[k][1]}“\n   bleibt {w[0]:.0f} · Oma {w[1]:.0f} · Klo {w[2]:.0f} · Haufen {w[3]:.0f} · Opa {w[4]:.0f} · schlägt Oma/Klo in {sieg} von {len(r)} Durchläufen\n   "+" | ".join(x[0][1] for x in r[:6]))
