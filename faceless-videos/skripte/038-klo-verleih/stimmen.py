"""Stimmen schneiden: E/D aus vidIQ-Dialog (stimmen/raw.mp3), K/O aus Higgsfield (stimmen/h*.mp3). Aufruf im Arbeitsordner: stimmen.py <tempo>"""
import sys,json,subprocess,os
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+"/../../pipeline")
from faster_whisper import WhisperModel
from render_blocks import word_times,dur,load16k
T=[("E","Fremde Leute scheißen. Und du kassierst!",0),
("K","Ey! Ich war noch nicht fertig!","h1"),
("E","Du vermietest Klos. Neu kostet eins bis zu 2000 Euro!",1),
("E","Aber Baustellen brauchen ein Klo. Das ist Gesetz! Also zahlen sie dir 100 Euro. Jeden Monat.",2),
("E","Und Festivals zahlen das für ein einziges Wochenende!",3),
("E","Fünfzig Klos, 5000 Euro. Warum macht das nicht jeder?",4),
("E","Weil einer die ganze Scheiße absaugen muss. Und zwar du!",5),
("D","Boah! Was habt ihr gegessen?",6),
("E","Doch in Klo sieben gehen zwölf Leute rein. Und keiner kommt raus!",7),
("E","Da drin ist ein verficktes Hotel!",8),
("O","Endlich, der Klomann! Zimmer sieben ist verstopft!","h8"),
("E","Also ziehst du. Und ziehst. Und…",9),
("K","Nicht schon wieder!","h10"),
("E","Alles wird runtergespült! Direkt in eine riesige Schüssel.",10),
("D","Warum wird’s hier so dunkel?",11),
("E","Weil sich da oben einer hinsetzt! Und das ist…",12),
("E","Halt! Wer? Schreib’s drunter und folg uns, sonst kippen wir dein Klo um!",13)]
if "--text" in sys.argv: print(json.dumps([dict(speakerName=s,text=x.replace("…"," …")) for s,x,q in T if isinstance(q,int)],ensure_ascii=False),sum(len(x) for s,x,q in T if isinstance(q,int))); sys.exit()
PROBE=not os.path.exists(H+"/stimmen/raw.mp3")   # ohne Erzähler-Aufnahme: stille Platzhalter mit geschätzter Länge
Z=json.load(open(H+"/stimmen/zeiten.json")) if not PROBE else [(0,.065*len(x)) for s,x,q in T if isinstance(q,int)]
TEMPO=float(sys.argv[1]) if len(sys.argv)>1 else 1.08
P={0:.12,1:.2,2:.22,3:.2,4:.2,5:.22,6:.2,7:.25,8:.25,9:.2,10:.18,11:.42,12:.15,13:.2,14:.2,15:.38}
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
