import sys,json,subprocess,re,os
sys.path.insert(0,"/home/user/mein-business/faceless-videos/pipeline")
import numpy as np
from faster_whisper import WhisperModel
from render_blocks import word_times,dur,load16k
T=[("E","Du machst für fremde Leute Schluss. Für 50 Euro pro gebrochenem Herz. Ist das schon Körperverletzung?"),
("J","Sag ihr, ich bin tot! Nee! Sag ihr, ich bin Pilot!"),
("E","Jonas hat Schiss. Also klingelst du bei Lea. Kriegst du jetzt eine rein?"),
("A","Endlich! Hier sind 50 Euro. Mach morgen mit meinem scheiß Chef Schluss!"),
("E","Sechs Trennungen am Tag. Macht 300 Euro. Minus 60 für Sprit und Blumen. Bleiben?"),
("D","240 Euro. Für einmal klingeln."),
("E","Vor Steuern. Richtig geiles Geschäft! Bis es abends bei dir selber klingelt."),
("K","Guten Abend. Ich soll mit dir Schluss machen."),
("D","Ich hab doch gar keine Freundin!"),
("K","Nee. Deine Wohnung."),
("E","Und das verfickte Haus steht auf und geht! Dann verlässt dich dein Auto. Dann deine Haare. Und dann die Schwerkraft!"),
("D","Die Schwerkraft?!"),
("K","Sie braucht Abstand."),
("E","Du fliegst bis zum Mond. Und sogar der guckt schon so scheiß komisch."),
("M","Junge. Wir müssen reden. Ich weiß, wer das alles bezahlt hat. Es war …"),
("E","Halt! Wer macht mit dir Schluss? Schreib deinen Verdacht drunter und folg uns, sonst klingelt’s auch bei dir.")]
D=[6.08,3.76,4.08,4.88,5.6,3.28,4.64,2.48,1.84,1.76,7.04,1.52,1.36,4,5.613,5.747]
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
    t+=dd+(0.3 if i in(6,9,12) else 0.4 if i==14 else 0.12)
print("gesamt",t); json.dump(L,open("lines.json","w"),ensure_ascii=False,indent=1)
