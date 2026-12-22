import sys,json,subprocess,re,os
sys.path.insert(0,"/home/user/mein-business/faceless-videos/pipeline")
import numpy as np
from faster_whisper import WhisperModel
from render_blocks import word_times,dur,load16k
T=[("E","Du machst für andere Leute Schluss. 50 Euro pro Trennung. Wie fies ist das denn?"),
("E","Jonas traut sich nicht. Also ruft er dich an."),
("J","Sag meiner Freundin, es ist aus!"),
("E","Du klingelst bei seiner Freundin. Kriegst du jetzt eine rein?"),
("D","Jonas macht Schluss mit dir."),
("A","Endlich! Hier, 50 Euro. Mach morgen mit meinem scheiß Chef Schluss!"),
("E","Das spricht sich rum! Sechs Trennungen am Tag. 300 Euro! Nur fürs Klingeln."),
("E","Abends sitzt du zu Hause. Da klingelt es bei dir."),
("K","Hallo. Ich bin auch Schlussmacher. Und ich soll mit dir Schluss machen."),
("D","Hä? Ich hab doch gar keine Freundin!"),
("K","Nee. Dein Haus schickt mich."),
("E","Und dein verficktes Haus steht auf und haut ab!"),
("D","Bleib stehen! Wieso denn?!"),
("H","Ich hab jemand anderen kennengelernt."),
("E","Hinterm Hügel wartet der Neue. Er ist riesig. Er trägt deine Unterhose. Und er ist …"),
("E","Halt! Wer ist der Neue? Schreib’s drunter und folg uns, sonst haut dein Haus auch ab!")]
D=[5.28,3.44,2.16,3.12,1.84,4.8,5.76,2.88,3.92,2.48,1.92,2.88,2.16,2.4,5.851,4.949]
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
    t+=dd+(0.3 if i in(3,4,7,10,13) else 0.4 if i==14 else 0.12)
print("gesamt",t); json.dump(L,open("lines.json","w"),ensure_ascii=False,indent=1)
