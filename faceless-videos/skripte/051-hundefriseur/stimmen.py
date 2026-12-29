"""Stimmen direkt über ElevenLabs (Schlüssel setzt der Proxy ein) und schneiden. Aufruf im Arbeitsordner:
stimmen.py --neu [Zeilennummern]   nimmt auf -> stimmen/r00.mp3 …   |   stimmen.py <tempo>   schneidet -> t00.wav … + lines.json"""
import sys,json,subprocess,os
from concurrent.futures import ThreadPoolExecutor
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+"/../../pipeline")
V=dict(E="aTTiK3YzK3dXETpuDE2h",D="VBhW9TV6mNHCxbcqSl17",C="8tJgFGd1nr7H5KLTvjjt",F="vPFocGjG5CEBbSByU2UY",K="tZPwJezAhAZUGGBZDmR0",O="2u6kiLUHZQyWv9FSjahn",N="gDQfVolj9RbmXgumLcOq")   # Ben, Basti Boom, Captain Comedy (Papa), Klara, Simon Deep (Opa/Maulwurf)
T=[('E', 'Du rasierst deinem schlafenden Opa den Kopf. Weil Mamas Pudel nackt ist!', '[amused] [shocked] ', 0.25),
('E', 'Und gleich kommt Mama vom Friseur. Scheiße!', '[panicked] ', 0.3),
('E', 'Also klebst du Opas Haare auf den Hund. Aber die reichen nur für Kopf und Arsch!', '[amused] ', 0.3),
('E', 'Da ruft eine Frau über den Zaun:', '[curious] ', 0.12),
('N', 'Sieht der verdammt schick aus! Mach das auch bei meinem!', '[delighted] [excited] ', 0.25),
('E', 'Und sie zahlt dir 70 Euro!', '[excited] ', 0.3),
('E', 'Bald sitzen zehn Köter in eurem Garten. Alle mit derselben Scheißfrisur.', '[proud] [amused] ', 0.35),
('E', 'Dann wacht Opa auf. Er fasst sich an die Glatze. Und guckt auf die Hunde.', '[suspenseful] [nervous] ', 0.3),
('K', 'Welcher von euch Kötern hat meine verdammten Haare?!', '[furious] [shouting] ', 0.3),
('E', 'Und da kommt Mama vom Friseur. Mit genau derselben Frisur!', '[amused] [shocked] ', 0)]
if "--neu" in sys.argv:
    nr=[int(a) for a in sys.argv[2:]] or range(len(T))
    def go(i):
        s,x,r,_=T[i]; f=f"{H}/stimmen/r{i:02d}.mp3"
        c=subprocess.run(["curl","-sS","-m","50","-o",f,"-w","%{http_code}","-X","POST","-H","Content-Type: application/json","--data-binary",json.dumps(dict(text=r+x.replace("900 Euro","neunhundert Euro").replace("70 Euro","siebzig Euro").replace("1994","neunzehnhundertvierundneunzig").replace("…"," …"),model_id="eleven_v3")),f"https://api.elevenlabs.io/v1/text-to-speech/{V[s]}?output_format=mp3_44100_128"],capture_output=True,text=True).stdout; return i,c
    with ThreadPoolExecutor(4) as p: print(*p.map(go,nr)); sys.exit()
def dehne(f,x,w,L):   # kurze Atempause vor einem Wort einfügen, damit das Bild Zeit für den Weg hat
    import wave,numpy as np
    q=wave.open(f); a=np.frombuffer(q.readframes(q.getnframes()),np.int16); q.close(); W=x.split(); w=[list(b) for b in w]
    for wort,n,sek in L:
        k=[i for i,b in enumerate(W) if b.lower().strip('„“.,!?')==wort][n-1]; m=int((w[k-1][1]+w[k][0])/2*48000); a=np.concatenate([a[:m],np.zeros(int(sek*48000),np.int16),a[m:]])
        for j in range(k,len(w)): w[j][0]+=sek; w[j][1]+=sek
    q=wave.open(f,'wb'); q.setnchannels(1); q.setsampwidth(2); q.setframerate(48000); q.writeframes(a.tobytes()); q.close(); return w,len(a)/48000
DEHNE={9:[('mit',1,.35)]}
from faster_whisper import WhisperModel
from render_blocks import word_times,dur,load16k
TEMPO=float(sys.argv[1]) if len(sys.argv)>1 else 1.0
m=WhisperModel("small",compute_type="int8",cpu_threads=4); t=.05; L=[]
tr="silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
for i,(s,x,r,pause) in enumerate(T):
    f=f"t{i:02d}.wav"; subprocess.run(["ffmpeg","-y","-v","error","-i",f"{H}/stimmen/r{i:02d}.mp3","-af",f"silenceremove=stop_periods=-1:stop_duration=0.32:stop_threshold=-40dB:stop_silence=0.24,atempo={TEMPO},{tr},loudnorm=I=-16:TP=-1.5,aresample=48000","-ac","1",f],check=True)
    dd=dur(f); w=word_times(m,f,x); w,dd=dehne(f,x,w,DEHNE[i]) if i in DEHNE else (w,dd); print(i,s,round(t,2),round(dd,2)," ".join(k.text for k in m.transcribe(load16k(f),language="de")[0]))
    L.append(dict(i=i,s=s,text=x,start=t,dur=dd,words=[[a,round(t+b[0],3),round(t+b[1],3)] for a,b in zip(x.split(),w)])); t+=dd+pause
print("gesamt",round(t,2)); json.dump(L,open("lines.json","w"),ensure_ascii=False,indent=1)
