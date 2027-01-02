"""Stimmen direkt über ElevenLabs (Schlüssel setzt der Proxy ein) und schneiden. Aufruf im Arbeitsordner:
stimmen.py --neu [Zeilennummern]   nimmt auf -> stimmen/r00.mp3 …   |   stimmen.py <tempo>   schneidet -> t00.wav … + lines.json"""
import sys,json,subprocess,os
from concurrent.futures import ThreadPoolExecutor
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+"/../../pipeline")
V=dict(E="aTTiK3YzK3dXETpuDE2h",D="VBhW9TV6mNHCxbcqSl17",C="8tJgFGd1nr7H5KLTvjjt",F="vPFocGjG5CEBbSByU2UY",K="tZPwJezAhAZUGGBZDmR0",O="2u6kiLUHZQyWv9FSjahn")   # Ben, Basti Boom, Captain Comedy (Papa), Klara, Simon Deep (Opa/Maulwurf)
T=[('E', 'Du hast „Papa stinkt“ an die Garage gesprüht. Aber Papa saß davor!', '[shocked] [amused] ', 0.22),
('E', 'Zum Glück pennt er noch. Also holst du schnell den Hochdruckreiniger!', '[whispers] [nervous] ', 0.22),
('E', 'Zack, die Scheiße ist weg! Aber jetzt steht „Papa stinkt“ da in Sauber. Weil die Wand drumherum so verdammt dreckig ist!', '[excited] [amazed] ', 0.22),
('E', 'Also putzt du die ganze Garage. Das sieht der Nachbar. „Mach das auch bei mir!“ Und er zahlt dir 200 Euro!', '[excited] ', 0.4),
('E', 'Jeder will den Scheiß loswerden!', '[excited] ', 0.45),
('E', 'Und eines Morgens steht an jeder Wand: „Papa stinkt“!', '[shocked] ', 0.22),
('E', 'Du warst es nicht. Aber im Gebüsch sitzt Mama mit der Sprühdose.', '[mischievously] ', 0.4),
('F', "Was denn? Ich sag's ihm seit zwanzig Jahren!", '[annoyed] [matter-of-fact] ', 0)]
if "--neu" in sys.argv:
    nr=[int(a) for a in sys.argv[2:]] or range(len(T))
    def go(i):
        s,x,r,_=T[i]; f=f"{H}/stimmen/r{i:02d}.mp3"
        c=subprocess.run(["curl","-sS","-m","50","-o",f,"-w","%{http_code}","-X","POST","-H","Content-Type: application/json","--data-binary",json.dumps(dict(text=r+x.replace("100 Euro","hundert Euro").replace("200 Euro","zweihundert Euro").replace("…"," …"),model_id="eleven_v3")),f"https://api.elevenlabs.io/v1/text-to-speech/{V[s]}?output_format=mp3_44100_128"],capture_output=True,text=True).stdout; return i,c
    with ThreadPoolExecutor(4) as p: print(*p.map(go,nr)); sys.exit()
def dehne(f,x,w,L):   # kurze Atempause vor einem Wort einfügen, damit das Bild Zeit für den Weg hat
    import wave,numpy as np
    q=wave.open(f); a=np.frombuffer(q.readframes(q.getnframes()),np.int16); q.close(); W=x.split(); w=[list(b) for b in w]
    for wort,n,sek in L:
        k=[i for i,b in enumerate(W) if b.lower().strip('„“.,!?')==wort][n-1]; m=int((w[k-1][1]+w[k][0])/2*48000); a=np.concatenate([a[:m],np.zeros(int(sek*48000),np.int16),a[m:]])
        for j in range(k,len(w)): w[j][0]+=sek; w[j][1]+=sek
    q=wave.open(f,'wb'); q.setnchannels(1); q.setsampwidth(2); q.setframerate(48000); q.writeframes(a.tobytes()); q.close(); return w,len(a)/48000
AB={4:'atrim=start=2.2,asetpts=PTS-STARTPTS,'}   # Satz 5: „Dann ruft der Bäcker an. Dann die Schule.“ weggeschnitten (28.12.)
DEHNE={3:[('mach',1,.35),('und',1,.8)]}
from faster_whisper import WhisperModel
from render_blocks import word_times,dur,load16k
TEMPO=float(sys.argv[1]) if len(sys.argv)>1 else 1.0
m=WhisperModel("small",compute_type="int8",cpu_threads=4); t=.05; L=[]
tr="silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
for i,(s,x,r,pause) in enumerate(T):
    f=f"t{i:02d}.wav"; subprocess.run(["ffmpeg","-y","-v","error","-i",f"{H}/stimmen/r{i:02d}.mp3","-af",f"{AB.get(i,'')}silenceremove=stop_periods=-1:stop_duration=0.32:stop_threshold=-40dB:stop_silence=0.24,atempo={TEMPO},{tr},loudnorm=I=-16:TP=-1.5,aresample=48000","-ac","1",f],check=True)
    dd=dur(f); w=word_times(m,f,x); w,dd=dehne(f,x,w,DEHNE[i]) if i in DEHNE else (w,dd); print(i,s,round(t,2),round(dd,2)," ".join(k.text for k in m.transcribe(load16k(f),language="de")[0]))
    L.append(dict(i=i,s=s,text=x,start=t,dur=dd,words=[[a,round(t+b[0],3),round(t+b[1],3)] for a,b in zip(x.split(),w)])); t+=dd+pause
print("gesamt",round(t,2)); json.dump(L,open("lines.json","w"),ensure_ascii=False,indent=1)
