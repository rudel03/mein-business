"""Stimmen schneiden: E/D aus vidIQ-Dialog (stimmen/raw.mp3), M/V aus Higgsfield (stimmen/h*.mp3). Aufruf im Arbeitsordner: stimmen.py <tempo>"""
import sys,json,subprocess,os
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+"/../../pipeline")
from faster_whisper import WhisperModel
from render_blocks import word_times,dur,load16k
T=[("E","Du popelst fremden Leuten in der Nase. 20 Euro pro Loch! Wer bezahlt sowas?",0),
("E","Herr Müller. Seine Finger sind zu dick.",1),
("M","Links klemmt was! Schon seit Ostern!","h2"),
("E","Raus kommt eine Socke. Ein Handy. Und ein verficktes Huhn!",2),
("M","Ach, da ist Berta!","h4"),
("E","Fünf Nasen. Zehn Löcher. 200 Euro am Tag!",3),
("E","Doch abends packt dich in der Nase eine Hand!",4),
("D","Hä? Wer zieht da?",5),
("M","Hihi! Das kitzelt!","h8"),
("V","Endlich, die Ablösung! Ich popel hier drin seit zwanzig Jahren!","h9"),
("D","Wie komm ich raus?",6),
("V","Gar nicht! Außer, er niest.","h11"),
("M","Ha… ha… Hatschi!","h12"),
("V","Tschüss! Grüß meine Frau!","h13"),
("E","Du fliegst über die Stadt und landest auf einem weichen Berg.",7),
("D","Warum hat der Berg zwei Löcher?",8),
("E","Weil das eine scheiß Nase ist! Und die gehört…",9),
("E","Halt! Wem? Schreib’s drunter und folg uns, sonst popeln wir bei dir!",10)]
if "--text" in sys.argv: print(json.dumps([dict(speakerName=s,text=x.replace("…"," …")) for s,x,q in T if isinstance(q,int)],ensure_ascii=False),sum(len(x) for s,x,q in T if isinstance(q,int))); sys.exit()
PROBE=not os.path.exists(H+"/stimmen/raw.mp3")   # ohne Erzähler-Aufnahme: stille Platzhalter mit geschätzter Länge
Z=json.load(open(H+"/stimmen/zeiten.json")) if not PROBE else [(0,.065*len(x)) for s,x,q in T if isinstance(q,int)]
TEMPO=float(sys.argv[1]) if len(sys.argv)>1 else 1.08
P={0:.16,1:.18,3:.2,4:.2,5:.25,7:.2,8:.3,9:.2,10:.25,11:.3,12:.05,13:.15,14:.25,15:.2,16:.38}
m=WhisperModel("small",compute_type="int8",cpu_threads=4); t=0; L=[]
tr="silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
for i,(s,x,q) in enumerate(T):
    f=f"t{i:02d}.wav"; src=["-ss",str(Z[q][0]),"-t",str(Z[q][1]),"-i",H+"/stimmen/raw.mp3"] if isinstance(q,int) else ["-i",f"{H}/stimmen/{q}.mp3"]
    base=f"silenceremove=stop_periods=-1:stop_duration=0.23:stop_threshold=-40dB:stop_silence=0.16,atempo={TEMPO},{tr},aresample=48000"
    if isinstance(q,int) and PROBE:
        dd=Z[q][1]; subprocess.run(["ffmpeg","-y","-v","error","-f","lavfi","-i","anullsrc=r=48000:cl=mono","-t",str(dd),f],check=True); ws=x.split(); n=sum(len(k)+1 for k in ws); c=0; w=[]
        for k in ws: w.append((k,dd*c/n,dd*(c+len(k))/n)); c+=len(k)+1
        L.append(dict(i=i,s=s,text=x,start=t,dur=dd,words=[[k,round(t+a,3),round(t+b,3)] for k,a,b in w])); t+=dd+P.get(i,.12); continue
    if s=="F": # Chor: drei Tonhöhen übereinander
        base+=",asplit=3[a][b][c];"+";".join(f"[{n}]asetrate={int(48000*p)},aresample=48000,atempo={1/p:.4f},adelay={d},volume={v}[{n}2]" for n,p,d,v in [("a",1.18,0,1),("b",1.36,28,.55),("c",1.04,45,.4)])+";[a2][b2][c2]amix=3:normalize=0"
    subprocess.run(["ffmpeg","-y","-v","error",*src,"-filter_complex",f"[0:a]{base},loudnorm=I=-16:TP=-1.5,aresample=48000[o]","-map","[o]","-ac","1",f],check=True)
    dd=dur(f); w=word_times(m,f,x); print(i,s,round(t,2),round(dd,2)," ".join(k.text for k in m.transcribe(load16k(f),language="de")[0]))
    L.append(dict(i=i,s=s,text=x,start=t,dur=dd,words=[[a,round(t+b[0],3),round(t+b[1],3)] for a,b in zip(x.split(),w)])); t+=dd+P.get(i,.12)
print("gesamt",t); json.dump(L,open("lines.json","w"),ensure_ascii=False,indent=1)
