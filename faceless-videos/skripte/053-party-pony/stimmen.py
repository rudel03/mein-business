"""Stimmen direkt über ElevenLabs (Schlüssel setzt der Proxy ein) und schneiden. Aufruf im Arbeitsordner:
stimmen.py --neu [Zeilennummern]   nimmt auf -> stimmen/r00.mp3 …   |   stimmen.py <tempo>   schneidet -> t00.wav … + lines.json"""
import sys,json,subprocess,os
from concurrent.futures import ThreadPoolExecutor
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+"/../../pipeline")
V=dict(E="aTTiK3YzK3dXETpuDE2h",D="VBhW9TV6mNHCxbcqSl17",C="8tJgFGd1nr7H5KLTvjjt",F="vPFocGjG5CEBbSByU2UY",K="tZPwJezAhAZUGGBZDmR0",N="gDQfVolj9RbmXgumLcOq",O="p2Wol3C7j3rHbfOrbL18")   # Ben, Basti Boom, Captain Comedy (Papa), Klara, Simon Deep (Opa/Maulwurf), O = Lisa (Oma, vom Inhaber gewählt 30.12.2026)
T=[('E', 'Auf deinem Sofa schläft ein Pony. Und Mama kommt in einer Stunde!', '[shocked] [speaking fast] ', .12),
('D', 'Scheiße! Wer hat das Pony eingeladen?!', '[shocked] [shouting] ', .12),
('E', 'Gestern war deine Party. Jetzt liegt überall Müll. Und im Klo steckt ein Schuh!', '[amused] [speaking fast] ', .12),
('E', 'Da klingelt es. Oma steht vor der Tür. Mit Eimer und Besen!', '[excited] [speaking fast] ', .12),
('O', 'Ich putz dir das weg! Für 200 Euro!', '[proud] [excited] ', .12),
('E', 'Oma putzt wie verrückt. Sie putzt sogar das Pony. Mit der Klobürste!', '[amused] [speaking fast] ', .12),
('K', 'Hey! Könnt ihr auch zu mir kommen? Bei mir klebt eine Pizza an der Decke!', '[desperate] [shouting] [speaking fast] ', .12),
('E', 'Klar! Für 200 Euro! Denn das ganze Haus hat gestern gefeiert. Also putzt ihr alle Wohnungen. Jede bringt euch 200 Euro. Das ist ja verdammt leicht!', '[proud] [excited] [speaking fast] ', .12),
('E', 'Aber dann hält unten ein Taxi. Mama ist da! Und das Pony muss weg!', '[shocked] [speaking fast] ', .12),
('D', 'Oma! Gib mir deine Brille!', '[panicked] [shouting] ', .12),
('E', 'Schnell! Du verkleidest das Pony als Oma!', '[excited] [speaking fast] ', .25),
('E', 'Die Tür geht auf. Mama guckt aufs Sofa.', '[suspenseful] [speaking fast] ', .15),
('F', 'Hallo Oma! Hast du neue Zähne?', '[cheerful] ', .2),
('E', 'Du sagst nichts. Das Pony sagt auch nichts.', '[whispers] [nervous] ', .25),
('F', 'Egal! Habt ihr mein Pony gesehen? Ich hab es auf der Party verloren!', '[cheerful] [speaking fast] ', .3),
('C', 'Nö!', '[deadpan] ', 0)]
if "--neu" in sys.argv:
    nr=[int(a) for a in sys.argv[2:]] or range(len(T))
    def go(i):
        s,x,r,_=T[i]; f=f"{H}/stimmen/r{i:02d}.mp3"
        c=subprocess.run(["curl","-sS","-m","50","-o",f,"-w","%{http_code}","-X","POST","-H","Content-Type: application/json","--data-binary",json.dumps(dict(text=r+x.replace("200 Euro","zweihundert Euro").replace("…"," …"),model_id="eleven_v3")),f"https://api.elevenlabs.io/v1/text-to-speech/{V[s]}?output_format=mp3_44100_128"],capture_output=True,text=True).stdout; return i,c
    with ThreadPoolExecutor(4) as p: print(*p.map(go,nr)); sys.exit()
def dehne(f,x,w,L):   # kurze Atempause vor einem Wort einfügen, damit das Bild Zeit für den Weg hat
    import wave,numpy as np
    q=wave.open(f); a=np.frombuffer(q.readframes(q.getnframes()),np.int16); q.close(); W=x.split(); w=[list(b) for b in w]
    for wort,n,sek in L:
        k=[i for i,b in enumerate(W) if b.lower().strip('„“.,!?')==wort][n-1]; m=int((w[k-1][1]+w[k][0])/2*48000); a=np.concatenate([a[:m],np.zeros(int(sek*48000),np.int16),a[m:]])
        for j in range(k,len(w)): w[j][0]+=sek; w[j][1]+=sek
    q=wave.open(f,'wb'); q.setnchannels(1); q.setsampwidth(2); q.setframerate(48000); q.writeframes(a.tobytes()); q.close(); return w,len(a)/48000
DEHNE={}
from straff import straff
from faster_whisper import WhisperModel
from render_blocks import word_times,dur,load16k
TEMPO=float(sys.argv[1]) if len(sys.argv)>1 else 1.0
m=WhisperModel("small",compute_type="int8",cpu_threads=4); t=.05; L=[]
for i,(s,x,r,pause) in enumerate(T):
    f=f"t{i:02d}.wav"; straff(f"{H}/stimmen/r{i:02d}.mp3",f,.12,TEMPO*(1.08 if s in "OFKD" else 1))   # §00c: Pausen 0,12 s, Figuren etwas weniger gestreckt
    dd=dur(f); w=word_times(m,f,x); w,dd=dehne(f,x,w,DEHNE[i]) if i in DEHNE else (w,dd); print(i,s,round(t,2),round(dd,2)," ".join(k.text for k in m.transcribe(load16k(f),language="de")[0]))
    L.append(dict(i=i,s=s,text=x,start=t,dur=dd,words=[[a,round(t+b[0],3),round(t+b[1],3)] for a,b in zip(x.split(),w)])); t+=dd+pause
print("gesamt",round(t,2)); json.dump(L,open("lines.json","w"),ensure_ascii=False,indent=1)
