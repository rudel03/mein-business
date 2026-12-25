"""Stimmen schneiden: E/D aus ElevenLabs-Dialog (stimmen/raw.mp3), Nebenrollen als ElevenLabs-Einzeldateien (stimmen/h*.mp3). Aufruf im Arbeitsordner: stimmen.py <tempo>"""
import sys,json,subprocess,os
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+"/../../pipeline")
from faster_whisper import WhisperModel
from render_blocks import word_times,dur,load16k
# h2 = bessere Aufnahme derselben Erzähler-Zeile (raw.mp3 enthält an Stelle 1 die undeutliche)
T=[("E","Scheiße, in deinem Abfluss wohnt was! Zieh’s raus, und du kassierst 150 Euro!",0),
("H","Tür zu! Ich dusche!","h1"),
("E","Den Job gibt’s wirklich: Rohrreiniger! Vier verstopfte Duschen am Tag, 600 Euro!","h2"),
("E","Und das Geile: Haare wachsen immer nach!",2),
("D","Boah, scheiße, ist das ekelhaft! Ich liebe es!",3),
("E","Doch in der fünften Dusche zieht einer zurück!",4),
("D","Äh, hallo?",5),
("E","Und schwupp, steckst du selbst im verfickten Rohr!",6),
("E","Oben setzt das Monster deine Mütze auf und klaut dir den Job.",7),
("H","Guten Tag! In Ihrem Abfluss wohnt was!","h9"),
("D","Verfickte Scheiße, nicht ziehen! Ich bin’s doch!",8),
("H","Das sagen sie alle!","h11")]
G={3:"[disgusted] Boah, scheiße, ist das ekelhaft! [laughs] Ich LIEBE es!",5:"[confused] Äh... hallo?!",8:"[panicked] [shouting] Verfickte Scheiße, NICHT ziehen! Ich bin’s doch!"}   # Regie für das Du
if "--text" in sys.argv: print(json.dumps([dict(speakerName=s,text=G.get(q,x).replace("…"," …")) for s,x,q in T if isinstance(q,int)],ensure_ascii=False),sum(len(x) for s,x,q in T if isinstance(q,int))); sys.exit()
EINZEL=os.path.exists(H+"/stimmen/e00.mp3")   # Erzähler + Du als Einzeldateien (Higgsfield) statt vidIQ-Dialog
PROBE=not EINZEL and not os.path.exists(H+"/stimmen/raw.mp3")   # ohne Erzähler-Aufnahme: stille Platzhalter mit geschätzter Länge
Z=json.load(open(H+"/stimmen/zeiten.json")) if not PROBE and not EINZEL else [(0,.0605*len(x)) for s,x,q in T if isinstance(q,int)]
TEMPO=float(sys.argv[1]) if len(sys.argv)>1 else 1.08
P={0:.06,1:.12,2:.1,3:.08,4:.12,5:.08,6:.1,7:.1,8:.12,9:.1,10:.06}
m=WhisperModel("small",compute_type="int8",cpu_threads=4); t=0; L=[]
tr="silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
for i,(s,x,q) in enumerate(T):
    f=f"t{i:02d}.wav"; src=["-i",f"{H}/stimmen/e{i:02d}.mp3"] if isinstance(q,int) and EINZEL else ["-ss",str(Z[q][0]),"-t",str(Z[q][1]),"-i",H+"/stimmen/raw.mp3"] if isinstance(q,int) else ["-i",f"{H}/stimmen/{q}.mp3"]
    base=f"silenceremove=stop_periods=-1:stop_duration=0.23:stop_threshold=-40dB:stop_silence=0.16,atempo={TEMPO},{tr},aresample=48000"
    if isinstance(q,int) and PROBE:
        dd=Z[q][1]; subprocess.run(["ffmpeg","-y","-v","error","-f","lavfi","-i","anullsrc=r=48000:cl=mono","-t",str(dd),f],check=True); ws=x.split(); n=sum(len(k)+1 for k in ws); c=0; w=[]
        for k in ws: w.append((k,dd*c/n,dd*(c+len(k))/n)); c+=len(k)+1
        L.append(dict(i=i,s=s,text=x,start=t,dur=dd,words=[[k,round(t+a,3),round(t+b,3)] for k,a,b in w])); t+=dd+P.get(i,.12); continue
    if s=="H": base="asetrate=44100*.86,aresample=48000,atempo=1/.86,"+base   # Haarmonster: tiefere Stimme
    subprocess.run(["ffmpeg","-y","-v","error",*src,"-filter_complex",f"[0:a]{base},loudnorm=I=-16:TP=-1.5,aresample=48000[o]","-map","[o]","-ac","1",f],check=True)
    dd=dur(f); w=word_times(m,f,x); print(i,s,round(t,2),round(dd,2)," ".join(k.text for k in m.transcribe(load16k(f),language="de")[0]))
    L.append(dict(i=i,s=s,text=x,start=t,dur=dd,words=[[a,round(t+b[0],3),round(t+b[1],3)] for a,b in zip(x.split(),w)])); t+=dd+P.get(i,.12)
print("gesamt",t); json.dump(L,open("lines.json","w"),ensure_ascii=False,indent=1)
