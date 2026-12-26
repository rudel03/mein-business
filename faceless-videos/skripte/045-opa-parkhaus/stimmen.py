"""Stimmen direkt über ElevenLabs (Schlüssel setzt der Proxy ein) und schneiden. Aufruf im Arbeitsordner:
stimmen.py --neu [Zeilennummern]   nimmt auf -> stimmen/r00.mp3 …   |   stimmen.py <tempo>   schneidet -> t00.wav … + lines.json"""
import sys,json,subprocess,os
from concurrent.futures import ThreadPoolExecutor
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+"/../../pipeline")
V=dict(E="aTTiK3YzK3dXETpuDE2h",D="VBhW9TV6mNHCxbcqSl17",C="8tJgFGd1nr7H5KLTvjjt",F="vPFocGjG5CEBbSByU2UY",K="tZPwJezAhAZUGGBZDmR0")   # Ben, Basti Boom, Captain Comedy (Papa), Klara, Simon Deep (Opa/Maulwurf)
T=[('E', 'Du vermietest deinen Opa. Als Parkhaus!', '[excited] [amused] ', 0.2),
('E', 'Am Stadion findet kein Arsch einen Parkplatz. Außer in Papas Einfahrt: 20 Euro pro Auto!', '[mischievously] ', 0.2),
('E', 'Zwei Autos, und die Einfahrt ist voll. Also parkst du den Nächsten auf Mamas Blumen.', '[storytelling] ', 0.18),
('E', 'Aber es kommen immer mehr. Also hält Opa die Scheißkarren einfach hoch.', '[excited] ', 0.22),
('E', 'Zwölf Autos sind 240 Euro. Aber Opa kriegt langsam Rücken!', '[amazed] [amused] ', 0.25),
('E', 'Aber dann kommt Papa. Und er sieht nur noch Autos.', '[storytelling] [nervous] ', 0.15),
('C', 'Wo ist meine verdammte Einfahrt?', '[furious] [shouting] ', 0.18),
('D', 'Unter Opa. Macht 20 Euro!', '[cheeky] [excited] ', 0.3),
('E', 'Aber Papa ist nicht sauer. Er klaut nur deine Idee.', '[amused] ', 0.22),
('E', 'So geht Business, Bruder: Jetzt vermietet Papa dich. Als Fahrradständer!', '[laughing] [amused] ', 0.2),
('K', 'Hey! Rücken gerade, Junge!', '[strict] [amused] [slowly] ', 0)]
if "--neu" in sys.argv:
    nr=[int(a) for a in sys.argv[2:]] or range(len(T))
    def go(i):
        s,x,r,_=T[i]; f=f"{H}/stimmen/r{i:02d}.mp3"
        c=subprocess.run(["curl","-sS","-m","50","-o",f,"-w","%{http_code}","-X","POST","-H","Content-Type: application/json","--data-binary",json.dumps(dict(text=r+x.replace("20 Euro","zwanzig Euro").replace("240","zweihundertvierzig").replace("…"," …"),model_id="eleven_v3")),f"https://api.elevenlabs.io/v1/text-to-speech/{V[s]}?output_format=mp3_44100_128"],capture_output=True,text=True).stdout; return i,c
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
