"""Stimmen direkt über ElevenLabs (Schlüssel setzt der Proxy ein) und schneiden. Aufruf im Arbeitsordner:
stimmen.py --neu [Zeilennummern]   nimmt auf -> stimmen/r00.mp3 …   |   stimmen.py <tempo>   schneidet -> t00.wav … + lines.json"""
import sys,json,subprocess,os
from concurrent.futures import ThreadPoolExecutor
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+"/../../pipeline")
V=dict(E="aTTiK3YzK3dXETpuDE2h",D="VBhW9TV6mNHCxbcqSl17",C="8tJgFGd1nr7H5KLTvjjt",F="vPFocGjG5CEBbSByU2UY",K="tZPwJezAhAZUGGBZDmR0")   # Ben, Basti Boom, Captain Comedy, Klara, Simon Deep
T=[("E","Das sieht aus wie Parmesan. Aber du raspelst gerade Opas Fuß!","[amused] [excited] ",.22),
("E","Das ist Opa. Seine Hornhaut ist dick wie ein Schnitzel.","[amused] ",.25),
("E","Den Job gibt’s wirklich: Fußpflege bei den Leuten zu Hause.","[friendly] ",.22),
("E","Der linke Fuß ist fertig. Und alles landet in einem Eimer.","[friendly] ",.25),
("E","35 Euro pro Kunde, sechs am Tag: Das sind 210 Euro.","[excited] ",.28),
("E","Aber abends ist der Eimer voll. Und du stellst ihn kurz vor einem Restaurant ab.","[storytelling] ",.22),
("E","Dem Koch ist gerade der Parmesan ausgegangen.","[amused] ",.2),
("C","Oh! Parmesan!","[amazed] [delighted] ",.15),
("D","Halt! Das ist kein verfickter Käse!","[panicked] [shouting] ",.18),
("E","Zu spät. Er streut den Scheiß schon auf die Nudeln.","[amused] ",.22),
("E","Und die Frau an Tisch eins probiert.","[curious] ",.45),
("F","Himmlisch! Von welchem Tier ist dieser Käse?","[delighted] ",.22),
("D","Ach du Scheiße. Äh, also, der ist von…","[scared] [nervous] ",.08),
("K","Von mir! Der rechte ist noch frisch!","[proud] [laughing] ",0)]
if "--neu" in sys.argv:
    nr=[int(a) for a in sys.argv[2:]] or range(len(T))
    def go(i):
        s,x,r,_=T[i]; f=f"{H}/stimmen/r{i:02d}.mp3"
        c=subprocess.run(["curl","-sS","-m","50","-o",f,"-w","%{http_code}","-X","POST","-H","Content-Type: application/json","--data-binary",json.dumps(dict(text=r+x.replace("35","fünfunddreißig").replace("210","zweihundertzehn").replace("…"," …"),model_id="eleven_v3")),f"https://api.elevenlabs.io/v1/text-to-speech/{V[s]}?output_format=mp3_44100_128"],capture_output=True,text=True).stdout; return i,c
    with ThreadPoolExecutor(4) as p: print(*p.map(go,nr)); sys.exit()
from faster_whisper import WhisperModel
from render_blocks import word_times,dur,load16k
TEMPO=float(sys.argv[1]) if len(sys.argv)>1 else 1.0
m=WhisperModel("small",compute_type="int8",cpu_threads=4); t=.05; L=[]
tr="silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
for i,(s,x,r,pause) in enumerate(T):
    f=f"t{i:02d}.wav"; subprocess.run(["ffmpeg","-y","-v","error","-i",f"{H}/stimmen/r{i:02d}.mp3","-af",f"silenceremove=stop_periods=-1:stop_duration=0.32:stop_threshold=-40dB:stop_silence=0.24,atempo={TEMPO},{tr},loudnorm=I=-16:TP=-1.5,aresample=48000","-ac","1",f],check=True)
    dd=dur(f); w=word_times(m,f,x); print(i,s,round(t,2),round(dd,2)," ".join(k.text for k in m.transcribe(load16k(f),language="de")[0]))
    L.append(dict(i=i,s=s,text=x,start=t,dur=dd,words=[[a,round(t+b[0],3),round(t+b[1],3)] for a,b in zip(x.split(),w)])); t+=dd+pause
print("gesamt",round(t,2)); json.dump(L,open("lines.json","w"),ensure_ascii=False,indent=1)
