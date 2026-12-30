"""Stimmen direkt über ElevenLabs (Schlüssel setzt der Proxy ein) und schneiden. Aufruf im Arbeitsordner:
stimmen.py --neu [Zeilennummern]   nimmt auf -> stimmen/r00.mp3 …   |   stimmen.py <tempo>   schneidet -> t00.wav … + lines.json"""
import sys,json,subprocess,os
from concurrent.futures import ThreadPoolExecutor
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+"/../../pipeline")
V=dict(E="aTTiK3YzK3dXETpuDE2h",D="VBhW9TV6mNHCxbcqSl17",C="8tJgFGd1nr7H5KLTvjjt",F="vPFocGjG5CEBbSByU2UY",K="tZPwJezAhAZUGGBZDmR0",N="gDQfVolj9RbmXgumLcOq",O="p2Wol3C7j3rHbfOrbL18")   # Ben, Basti Boom, Captain Comedy (Papa), Klara, Simon Deep (Opa/Maulwurf), O = Lisa (Oma, vom Inhaber gewählt 30.12.2026)
T=[('E', 'Deine Nachbarin sperrt ihren Mann in deine Garage. Und zahlt dir dafür 90 Euro im Monat!', '[shocked] [amused] ', 0.3),
('E', 'Du willst den armen Kerl befreien. Aber der sitzt da mit Bier und Fernseher.', '[nervous] [amused] ', 0.2),
('K', 'Tor zu, verdammt! Hier drin ist endlich Ruhe!', '[furious] [shouting] ', 0.35),
('E', 'Das spricht sich rum. Am nächsten Tag stehen vier Frauen in der Einfahrt. Jede mit ihrem Alten auf der Sackkarre!', '[curious] [excited] ', 0.35),
('E', 'Aber in deine Garage passt nur einer. Also baust du sechs Boxen davor. Jede bringt dir 90 Euro. Jeden scheiß Monat!', '[proud] [excited] ', 0.35),
('E', 'Nach einer Woche haben die Kerle einen Grill, einen Kicker und ein Fass Bier. Und keiner will mehr raus!', '[amused] [excited] ', 0.35),
('E', 'Sogar Papa wohnt jetzt in Box fünf. Aber Mama darf das auf keinen Fall wissen!', '[amused] [whispers] ', 0.4),
('E', 'Und dann dröhnt laute Musik aus Box sechs. Dabei hast du da gar keinen Mann drin!', '[curious] [suspenseful] ', 0.3),
('E', 'Du ziehst langsam das Tor hoch.', '[suspenseful] [slowly] ', 0.35),
('F', 'Tor zu! Papa denkt, ich bin beim Yoga!', '[shouting] [angry] ', 0.3),
('C', 'Mach die Musik leiser, verdammt! Ich versteck mich hier vor meiner Frau!', '[furious] [shouting] ', 0)]
if "--neu" in sys.argv:
    nr=[int(a) for a in sys.argv[2:]] or range(len(T))
    def go(i):
        s,x,r,_=T[i]; f=f"{H}/stimmen/r{i:02d}.mp3"
        c=subprocess.run(["curl","-sS","-m","50","-o",f,"-w","%{http_code}","-X","POST","-H","Content-Type: application/json","--data-binary",json.dumps(dict(text=r+x.replace("90 Euro","neunzig Euro").replace("…"," …"),model_id="eleven_v3")),f"https://api.elevenlabs.io/v1/text-to-speech/{V[s]}?output_format=mp3_44100_128"],capture_output=True,text=True).stdout; return i,c
    with ThreadPoolExecutor(4) as p: print(*p.map(go,nr)); sys.exit()
def dehne(f,x,w,L):   # kurze Atempause vor einem Wort einfügen, damit das Bild Zeit für den Weg hat
    import wave,numpy as np
    q=wave.open(f); a=np.frombuffer(q.readframes(q.getnframes()),np.int16); q.close(); W=x.split(); w=[list(b) for b in w]
    for wort,n,sek in L:
        k=[i for i,b in enumerate(W) if b.lower().strip('„“.,!?')==wort][n-1]; m=int((w[k-1][1]+w[k][0])/2*48000); a=np.concatenate([a[:m],np.zeros(int(sek*48000),np.int16),a[m:]])
        for j in range(k,len(w)): w[j][0]+=sek; w[j][1]+=sek
    q=wave.open(f,'wb'); q.setnchannels(1); q.setsampwidth(2); q.setframerate(48000); q.writeframes(a.tobytes()); q.close(); return w,len(a)/48000
DEHNE={}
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
