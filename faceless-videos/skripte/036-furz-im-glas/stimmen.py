"""Stimmen schneiden: E/D aus vidIQ-Dialog (stimmen/raw.mp3), S/F aus Higgsfield (stimmen/h*.mp3). Aufruf im Arbeitsordner: stimmen.py <tempo>"""
import sys,json,subprocess,os
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+"/../../pipeline")
from faster_whisper import WhisperModel
from render_blocks import word_times,dur,load16k
T=[("E","Du verkaufst deine Fürze im Glas. 30 Euro das Stück. Wer zur Hölle kauft sowas?",0),
("E","Frau Schneider. Sie will ihre Schwiegermutter loswerden.",1),
("S","Einmal den stärksten, bitte!","h0"),
("E","Deckel auf. Und Schwiegermama fliegt!",2),
("S","Halleluja! Morgen nehm ich zehn!","h1"),
("E","Jetzt gibt’s nur noch Bohnen. Zehn Gläser am Tag. 300 Euro!",3),
("E","Doch nachts wackeln die Gläser.",4),
("F","Papa? Papa!","h2"),
("D","Hä? Wer war das?",5),
("F","Na wir! Deine Fürze! Wir wollen Taschengeld!","h3"),
("D","Nix da! Ab ins Glas!",6),
("F","Na warte, Papa!","h4"),
("E","Und deine verfickten Fürze heben das ganze Haus in den Weltraum!",7),
("D","Stopp! Ich will runter!",8),
("F","Geht nicht! Gleich kommt Mama!","h5"),
("E","Da klopft es. Mitten im Weltall. Die Tür geht auf, und da steht…",9),
("E","Halt! Wer ist die Mama? Schreib’s drunter und folg uns, sonst sagt dein nächster Furz auch Papa!",10)]
Z=[(0,6),(6,3.48),(9.48,2.92),(12.4,4.72),(17.12,2.24),(19.36,1.44),(20.8,2.16),(22.96,4),(26.96,1.68),(28.64,4.853),(33.493,5.787)]
TEMPO=float(sys.argv[1]) if len(sys.argv)>1 else 1.08
P={1:.2,2:.16,4:.2,5:.25,6:.32,7:.3,9:.2,11:.3,14:.4,15:.38}
m=WhisperModel("small",compute_type="int8",cpu_threads=4); t=0; L=[]
tr="silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
for i,(s,x,q) in enumerate(T):
    f=f"t{i:02d}.wav"; src=["-ss",str(Z[q][0]),"-t",str(Z[q][1]),"-i",H+"/stimmen/raw.mp3"] if isinstance(q,int) else ["-i",f"{H}/stimmen/{q}.mp3"]
    base=f"silenceremove=stop_periods=-1:stop_duration=0.23:stop_threshold=-40dB:stop_silence=0.16,atempo={TEMPO},{tr},aresample=48000"
    if s=="F": # Chor: drei Tonhöhen übereinander
        base+=",asplit=3[a][b][c];"+";".join(f"[{n}]asetrate={int(48000*p)},aresample=48000,atempo={1/p:.4f},adelay={d},volume={v}[{n}2]" for n,p,d,v in [("a",1.18,0,1),("b",1.36,28,.55),("c",1.04,45,.4)])+";[a2][b2][c2]amix=3:normalize=0"
    subprocess.run(["ffmpeg","-y","-v","error",*src,"-filter_complex",f"[0:a]{base},loudnorm=I=-16:TP=-1.5,aresample=48000[o]","-map","[o]","-ac","1",f],check=True)
    dd=dur(f); w=word_times(m,f,x); print(i,s,round(t,2),round(dd,2)," ".join(k.text for k in m.transcribe(load16k(f),language="de")[0]))
    L.append(dict(i=i,s=s,text=x,start=t,dur=dd,words=[[a,round(t+b[0],3),round(t+b[1],3)] for a,b in zip(x.split(),w)])); t+=dd+P.get(i,.12)
print("gesamt",t); json.dump(L,open("lines.json","w"),ensure_ascii=False,indent=1)
