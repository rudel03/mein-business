import sys,json,subprocess,re,os
sys.path.insert(0,"/home/user/mein-business/faceless-videos/pipeline")
import numpy as np
from faster_whisper import WhisperModel
from render_blocks import word_times,dur,load16k
T=[("E","Du vermietest deine Oma. Im Automaten! 20 Euro die Stunde. Wie krank ist das denn?"),
("E","Familie Krause hat keine Oma. Also ziehen sie deine."),
("A","Einmal Oma, bitte! Mit Kuchen!"),
("E","Oma backt. Oma tröstet. Und Oma macht alle satt."),
("M","Kind, du bist viel zu dünn! Iss!"),
("E","Nach einer Woche ist Oma ausgebucht. Fünf Stunden am Tag. 100 Euro! Und du machst keinen verfickten Finger krumm."),
("E","Doch eines Morgens ist der Automat leer."),
("D","Oma? Wo bist du?"),
("M","Hinter dir, Schatz. Ich bin jetzt der Chef!"),
("D","Hä? Und wen vermietest du dann?"),
("M","Na, dich!"),
("E","Und zack, stopft dich deine eigene Oma in den scheiß Automaten!"),
("D","Oma! Lass mich raus! Was koste ich überhaupt?"),
("M","Fünfzig Cent. Du kannst ja nix."),
("E","Da bebt der Boden. Hundert Omas kommen! Und alle wollen einen Enkel."),
("H","Den nehm ich! Aber nur zum …"),
("E","Halt! Wofür mietet sie dich? Schreib’s drunter und folg uns, sonst vermietet deine Oma dich auch!")]
D=[6.48,3.52,2.4,4.32,2.72,7.92,2.56,1.92,2.48,2.72,1.04,4,3.44,2.32,4.72,2.24,6.08]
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
    t+=dd+(0.28 if i in(2,4,6,7,9,13) else 0.35 if i==15 else 0.12)
print("gesamt",t); json.dump(L,open("lines.json","w"),ensure_ascii=False,indent=1)
