import sys,json,subprocess,re,os
sys.path.insert(0,"/home/user/mein-business/faceless-videos/pipeline")
import numpy as np
from faster_whisper import WhisperModel
from render_blocks import word_times,dur,load16k
T=[("E","Du verkaufst einem verzweifelten Mann gefrorenes Wasser. Für 250 Euro. Ist das schon Abzocke?"),
("W","Nimm mein Geld! Nimm meine scheiß Uhr!"),
("E","Silvester, 21 Uhr. Die Bude ist voll und die Eismaschine verreckt."),
("W","Ich hab noch drei Würfel! Für 40 verfickte Cocktails!"),
("E","Also ruft er dich an. Du hast 100 Kilo Eis im Tiefkühler. Und ganz hinten klopft was."),
("D","Das ist nur der scheiß Kompressor."),
("E","Egal. Eingekauft für 150, geliefert für 250. Minus 40 für Sprit und Kühlung. Bleiben?"),
("D","60 Euro."),("W","60? Dafür steh ich nicht mal auf!"),
("D","Eine Bar nicht. Aber fünf Bars auf einer Tour?"),
("E","300 Euro! Vor Steuern. An einem verfickten Abend! Und im Laderaum klopft’s schon wieder."),
("W","Sag mal, wo kaufst du das Eis eigentlich so scheiß billig?"),("D","Frag nicht."),
("E","23 Uhr 59. Alle zählen runter. Drei! Zwei! Da platzt der letzte Eissack."),
("P","Schönes Eis habt ihr da. Wär doch schade, wenn’s einer vermisst."),
("E","Ein Pinguin. Im Anzug. Hinter ihm noch 400. Und dann kracht ein verfickter Eisberg durch die Wand!"),
("W","Ist das die Titanic?!"),("D","Ja. Und die hat Vorfahrt."),
("P","Junge. Du hast den Südpol verkauft. Und jetzt schuldest du uns …"),
("E","Stopp! Was wollen die Pinguine von dir? Schreib’s drunter und folg uns, bevor’s bei dir klopft.")]
D=[7.12,2.653,4.867,3.76,5.76,2.08,6.8,1.04,3.2,3.36,6.32,3.52,1.52,7.44,4.653,7.027,1.68,2.24,5.12,5.36]
TEMPO=float(sys.argv[1]) if len(sys.argv)>1 else 1.1
m=WhisperModel("small",compute_type="int8",cpu_threads=4)
t=0;raw=0;L=[]
tr="silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
for i,((s,x),d) in enumerate(zip(T,D)):
    f=f"t{i:02d}.wav"
    subprocess.run(["ffmpeg","-y","-v","error","-ss",str(raw),"-t",str(d),"-i","raw.mp3","-af",f"silenceremove=stop_periods=-1:stop_duration=0.23:stop_threshold=-40dB:stop_silence=0.16,atempo={TEMPO},{tr},loudnorm=I=-16:TP=-1.5,aresample=48000","-ac","1",f],check=True)
    raw+=d; dd=dur(f); 
    w=word_times(m,f,x.replace(" …","…"))
    sg=" ".join(q.text for q in m.transcribe(load16k(f),language="de")[0])
    print(i,s,round(t,2),round(dd,2),sg)
    L.append(dict(i=i,s=s,text=x.replace(" …","…"),start=t,dur=dd,words=[[a,round(t+b[0],3),round(t+b[1],3)] for a,b in zip(x.replace(" …","…").split(),w)]))
    t+=dd+(0.28 if i in(5,12,17) else 0.45 if i==18 else 0.12)
print("gesamt",t); json.dump(L,open("lines.json","w"),ensure_ascii=False,indent=1)
