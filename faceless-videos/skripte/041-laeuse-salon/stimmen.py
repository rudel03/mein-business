"""Stimmen schneiden: E/D aus ElevenLabs-Dialog (stimmen/raw.mp3), Nebenrollen als ElevenLabs-Einzeldateien (stimmen/h*.mp3). Aufruf im Arbeitsordner: stimmen.py <tempo>"""
import sys,json,subprocess,os
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+"/../../pipeline")
from faster_whisper import WhisperModel
from render_blocks import word_times,dur,load16k
T=[("E","Auf diesem Kopf wohnen 200 Scheißviecher. Und du kassierst dafür 79 Euro!",0),
("E","Sowas gibt’s wirklich: einen Läuse-Salon!",1),
("E","Ein Zettel aus der Kita und zack, alle Mütter rennen zu dir!",2),
("M","Machen Sie die weg! Sofort!","h3"),
("E","Du föhnst den Kopf heiß und kämmst alles raus. Lange Haare sogar 119!",3),
("E","Und das Geile: Läuse kommen nie allein. 20 Köpfe, 1580 Euro!",4),
("D","Ich liebe Kindergeburtstage!",5),
("E","Aber eine Laus haut ab und zieht heimlich unter deine Mütze.",6),
("E","Am nächsten Morgen juckt’s. Du nimmst die Mütze ab und da oben steht eine verfickte Stadt! Mit Hochhäusern. Und Stau.",7),
("B","Willkommen in Lausanne!","h9"),
("D","Runter von meinem Kopf!",8),
("B","Nö! Wir haben abgestimmt. Du bist jetzt unser Planet!","h11"),
("E","Ab heute zahlst du Miete für deinen eigenen Kopf!",9),
("E","Sonst drückt er den roten Knopf. Und das Kabel geht direkt in dein Ohr.",10),
("D","Was macht der Knopf?!",11),
("B","Drei! Zwei!","h15"),
("E","Stopp! Was passiert bei null? Schreib’s drunter und folg uns. Na, juckt’s dich auch schon?",12)]
if "--text" in sys.argv: print(json.dumps([dict(speakerName=s,text=x.replace("…"," …")) for s,x,q in T if isinstance(q,int)],ensure_ascii=False),sum(len(x) for s,x,q in T if isinstance(q,int))); sys.exit()
EINZEL=os.path.exists(H+"/stimmen/e00.mp3")   # Erzähler + Du als Einzeldateien (Higgsfield) statt vidIQ-Dialog
PROBE=not EINZEL and not os.path.exists(H+"/stimmen/raw.mp3")   # ohne Erzähler-Aufnahme: stille Platzhalter mit geschätzter Länge
Z=json.load(open(H+"/stimmen/zeiten.json")) if not PROBE and not EINZEL else [(0,.0605*len(x)) for s,x,q in T if isinstance(q,int)]
TEMPO=float(sys.argv[1]) if len(sys.argv)>1 else 1.08
P={0:.12,1:.1,2:.08,3:.12,4:.12,5:.12,6:.15,7:.2,8:.1,9:.1,10:.1,11:.12,12:.1,13:.12,14:.1,15:.05}
m=WhisperModel("small",compute_type="int8",cpu_threads=4); t=0; L=[]
tr="silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
for i,(s,x,q) in enumerate(T):
    f=f"t{i:02d}.wav"; src=["-i",f"{H}/stimmen/e{i:02d}.mp3"] if isinstance(q,int) and EINZEL else ["-ss",str(Z[q][0]),"-t",str(Z[q][1]),"-i",H+"/stimmen/raw.mp3"] if isinstance(q,int) else ["-i",f"{H}/stimmen/{q}.mp3"]
    base=f"silenceremove=stop_periods=-1:stop_duration=0.23:stop_threshold=-40dB:stop_silence=0.16,atempo={TEMPO},{tr},aresample=48000"
    if isinstance(q,int) and PROBE:
        dd=Z[q][1]; subprocess.run(["ffmpeg","-y","-v","error","-f","lavfi","-i","anullsrc=r=48000:cl=mono","-t",str(dd),f],check=True); ws=x.split(); n=sum(len(k)+1 for k in ws); c=0; w=[]
        for k in ws: w.append((k,dd*c/n,dd*(c+len(k))/n)); c+=len(k)+1
        L.append(dict(i=i,s=s,text=x,start=t,dur=dd,words=[[k,round(t+a,3),round(t+b,3)] for k,a,b in w])); t+=dd+P.get(i,.12); continue
    if s=="B": base=f"asetrate=48000*1.16,aresample=48000,atempo=1/1.16,"+base   # Laus: höhere Stimme
    if s=="F": # Chor: drei Tonhöhen übereinander
        base+=",asplit=3[a][b][c];"+";".join(f"[{n}]asetrate={int(48000*p)},aresample=48000,atempo={1/p:.4f},adelay={d},volume={v}[{n}2]" for n,p,d,v in [("a",1.18,0,1),("b",1.36,28,.55),("c",1.04,45,.4)])+";[a2][b2][c2]amix=3:normalize=0"
    subprocess.run(["ffmpeg","-y","-v","error",*src,"-filter_complex",f"[0:a]{base},loudnorm=I=-16:TP=-1.5,aresample=48000[o]","-map","[o]","-ac","1",f],check=True)
    dd=dur(f); w=word_times(m,f,x); print(i,s,round(t,2),round(dd,2)," ".join(k.text for k in m.transcribe(load16k(f),language="de")[0]))
    L.append(dict(i=i,s=s,text=x,start=t,dur=dd,words=[[a,round(t+b[0],3),round(t+b[1],3)] for a,b in zip(x.split(),w)])); t+=dd+P.get(i,.12)
print("gesamt",t); json.dump(L,open("lines.json","w"),ensure_ascii=False,indent=1)
