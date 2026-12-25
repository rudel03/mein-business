"""Stimmen schneiden: E/D aus ElevenLabs-Dialog (stimmen/raw.mp3), Nebenrollen als ElevenLabs-Einzeldateien (stimmen/h*.mp3). Aufruf im Arbeitsordner: stimmen.py <tempo>"""
import sys,json,subprocess,os
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+"/../../pipeline")
from faster_whisper import WhisperModel
from render_blocks import word_times,dur,load16k
T=[("E","Scheiße, die Leute fressen Opas Hornhaut! Und du bist schuld!","k0"),   # v2; Zeile 0 in raw.mp3 ist der alte Einstieg
("K","Warte! Das war erst der linke!","k1"),
("E","Den Job gibt’s wirklich: Du fährst zu den Leuten nach Hause und machst ihre Füße!",1),
("E","Du hobelst die Hornhaut runter, bis es schneit!",2),
("E","Sechs Kunden am Tag, 210 Euro!",3),
("E","Und das Geile: Jeder Mensch hat zwei davon!",4),
("D","Her mit den Scheißfüßen!",5),
("E","Abends schleppst du einen ganzen Eimer Hornhaut heim.",6),
("E","Da kommt der Koch von nebenan.",7),
("C","Oh! Parmesan!","k9"),
("D","Halt! Das ist kein verfickter Käse!",8),
("E","Zu spät. Liegt schon auf den Nudeln.",9),
("E","Und die Gäste rasten komplett aus!",10),
("E","Drei Sterne! Die Schlange geht bis zur Autobahn!",11),
("F","Himmlisch! Von welchem Tier ist dieser Käse?","k14"),
("D","Ach du Scheiße. Äh, also, der ist von…",12)]
G={0:"[excited] Scheiße, der Käsefuß klebt dir im Gesicht! Und du kriegst 35 Euro dafür!",5:"[excited] [shouting] Her mit den Scheißfüßen!",8:"[panicked] [shouting] HALT! Das ist kein verfickter Käse!",12:"[scared] Ach du Scheiße. [nervous] Äh... also... der ist von..."}   # Regie
if "--text" in sys.argv: print(json.dumps([dict(speakerName=s,text=G.get(q,x).replace("…"," …")) for s,x,q in T if isinstance(q,int)],ensure_ascii=False),sum(len(x) for s,x,q in T if isinstance(q,int))); sys.exit()
EINZEL=os.path.exists(H+"/stimmen/e00.mp3")   # Erzähler + Du als Einzeldateien (Higgsfield) statt vidIQ-Dialog
PROBE=not EINZEL and not os.path.exists(H+"/stimmen/raw.mp3")   # ohne Erzähler-Aufnahme: stille Platzhalter mit geschätzter Länge
Z=json.load(open(H+"/stimmen/zeiten.json")) if not PROBE and not EINZEL else [(0,.0605*len(x)) for s,x,q in T if isinstance(q,int)]
TEMPO=float(sys.argv[1]) if len(sys.argv)>1 else 1.08
P={0:.04,1:.14,2:.1,3:.1,4:.1,5:.08,6:.12,7:.1,8:.06,9:.06,10:.1,11:.12,12:.1,13:.14,14:.12}
m=WhisperModel("small",compute_type="int8",cpu_threads=4); t=0; L=[]
tr="silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
for i,(s,x,q) in enumerate(T):
    f=f"t{i:02d}.wav"; src=["-i",f"{H}/stimmen/e{i:02d}.mp3"] if isinstance(q,int) and EINZEL else ["-ss",str(Z[q][0]),"-t",str(Z[q][1]),"-i",H+"/stimmen/raw.mp3"] if isinstance(q,int) else ["-i",f"{H}/stimmen/{q}.mp3"]
    base=f"silenceremove=stop_periods=-1:stop_duration=0.23:stop_threshold=-40dB:stop_silence=0.16,atempo={TEMPO},{tr},aresample=48000"
    if isinstance(q,int) and PROBE:
        dd=Z[q][1]; subprocess.run(["ffmpeg","-y","-v","error","-f","lavfi","-i","anullsrc=r=48000:cl=mono","-t",str(dd),f],check=True); ws=x.split(); n=sum(len(k)+1 for k in ws); c=0; w=[]
        for k in ws: w.append((k,dd*c/n,dd*(c+len(k))/n)); c+=len(k)+1
        L.append(dict(i=i,s=s,text=x,start=t,dur=dd,words=[[k,round(t+a,3),round(t+b,3)] for k,a,b in w])); t+=dd+P.get(i,.12); continue
    subprocess.run(["ffmpeg","-y","-v","error",*src,"-filter_complex",f"[0:a]{base},loudnorm=I=-16:TP=-1.5,aresample=48000[o]","-map","[o]","-ac","1",f],check=True)
    dd=dur(f); w=word_times(m,f,x); print(i,s,round(t,2),round(dd,2)," ".join(k.text for k in m.transcribe(load16k(f),language="de")[0]))
    L.append(dict(i=i,s=s,text=x,start=t,dur=dd,words=[[a,round(t+b[0],3),round(t+b[1],3)] for a,b in zip(x.split(),w)])); t+=dd+P.get(i,.12)
print("gesamt",t); json.dump(L,open("lines.json","w"),ensure_ascii=False,indent=1)
