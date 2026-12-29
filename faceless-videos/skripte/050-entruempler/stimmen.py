"""Stimmen direkt über ElevenLabs (Schlüssel setzt der Proxy ein) und schneiden. Aufruf im Arbeitsordner:
stimmen.py --neu [Zeilennummern]   nimmt auf -> stimmen/r00.mp3 …   |   stimmen.py <tempo>   schneidet -> t00.wav … + lines.json"""
import sys,json,subprocess,os
from concurrent.futures import ThreadPoolExecutor
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+"/../../pipeline")
V=dict(E="aTTiK3YzK3dXETpuDE2h",D="VBhW9TV6mNHCxbcqSl17",C="8tJgFGd1nr7H5KLTvjjt",F="vPFocGjG5CEBbSByU2UY",K="tZPwJezAhAZUGGBZDmR0",O="2u6kiLUHZQyWv9FSjahn")   # Ben, Basti Boom, Captain Comedy (Papa), Klara, Simon Deep (Opa/Maulwurf)
T=[('E', 'Diese Oma gibt dir 900 Euro. Damit du sie ausraubst!', '[amused] [shocked] ', 0.2),
('O', 'Nimm alles mit! Den ganzen Scheiß!', '[shouting] [delighted] ', 0.35),
('E', 'Kein Witz! Oma will ihren Krempel seit dreißig Jahren loswerden. Also landet alles auf deinem Laster.', '[excited] [amused] ', 0.4),
('E', 'Und ihre hässliche Lampe verkaufst du auf dem Flohmarkt. Noch mal 80 Euro!', '[amused] [excited] ', 0.2),
('F', 'Finger weg, du Arsch! Das ist meine Lampe!', '[shouting] [angry] ', 0.45),
('E', 'Das hat der Nachbar gesehen:', '[curious] ', 0.12),
('K', 'Mach das auch bei mir!', '[shouting] [excited] ', 0.4),
('E', 'Bei dem stehen vierzig kaputte Fernseher im Wohnzimmer. Vierzig!', '[shocked] [amused] ', 0.35),
('K', 'Die heb ich auf! Falls mal einer kaputtgeht!', '[proud] ', 0.5),
('E', 'Alle vierzig kommen auf den Laster. Und zum ersten Mal seit Jahren sieht er sein Sofa. Er heult vor Glück!', '[excited] [touched] ', 0.6),
('E', 'Eine Tür weiter, da wohnt Sandra. In ihrem Keller steht noch der ganze Scheiß von ihrem Ex. Und mittendrin sitzt der Ex!', '[curious] [shocked] ', 0.35),
('F', 'Kevin?! Du wohnst noch hier?!', '[shocked] [shouting] ', 0.25),
('C', 'Ich dachte, wir machen nur eine Pause!', '[sad] [whiny] ', 0.55),
('F', 'Das war vor drei Jahren, du Idiot!', '[angry] [shouting] ', 0.45),
('E', 'Den trägst du natürlich auch raus. Und den Stuhl gleich mit!', '[deadpan] ', 0.6),
('E', 'Am Freitag hast du 4500 Euro in der Tasche. Und der Laster ist so voll, dass der Ex ganz oben sitzt.', '[excited] [amused] ', 0.6),
('E', 'Nur Oma steht in ihrer leeren Wohnung. Und guckt ein bisschen traurig.', '[calm] [sad] ', 0.35),
('O', 'Und wo setz ich mich jetzt hin?', '[sad] ', 0.4),
('D', 'Ach Oma! Nimm dir einfach, was du brauchst!', '[warm] [generous] ', 0.5),
('E', 'Diesen Satz wirst du noch bereuen.', '[ominous] [quietly] ', 0.7),
('E', 'Denn abends kommst du heim. Und deine Wohnung ist leer! Kein Bett. Kein Kühlschrank. Nicht mal das verfickte Klo ist noch da!', '[calm] [shocked] ', 0.45),
('E', 'Und Oma trägt gerade dein Sofa raus.', '[stunned] ', 0.35),
('D', 'Oma! Das ist meine Wohnung!', '[shouting] [desperate] ', 0.35),
('O', 'Du hast gesagt: Nimm dir, was du brauchst! Und ich brauch verdammt viel!', '[innocent] [cheerful] ', 0.6),
('E', 'Aber draußen steht schon ihr eigener Laster. Und am Steuer sitzt der Ex!', '[shocked] ', 0.35),
('C', 'Sie hat mich eingestellt!', '[proud] [excited] ', 0.5),
('E', 'Oma hat jetzt nämlich selbst eine Firma. Und Oma ist verdammt schnell.', '[amused] [ominous] ', 0.55),
('E', 'Am nächsten Morgen ist die ganze Straße leer. Die Autos sind weg. Die Bäume sind weg. Und Oma rollt gerade den Zebrastreifen auf!', '[calm] [shocked] ', 0.6),
('E', 'In der Nacht wirst du wach. Irgendwas quietscht da draußen. Du guckst hoch. Da steht Oma auf einer riesigen Leiter. Und schraubt gerade den Mond ab!', '[quietly] [suspenseful] [shocked] ', 0.45),
('O', 'Was denn? Meine Lampe hast du ja verkauft!', '[innocent] [cheerful] ', 0)]
if "--neu" in sys.argv:
    nr=[int(a) for a in sys.argv[2:]] or range(len(T))
    def go(i):
        s,x,r,_=T[i]; f=f"{H}/stimmen/r{i:02d}.mp3"
        c=subprocess.run(["curl","-sS","-m","50","-o",f,"-w","%{http_code}","-X","POST","-H","Content-Type: application/json","--data-binary",json.dumps(dict(text=r+x.replace("900 Euro","neunhundert Euro").replace("80 Euro","achtzig Euro").replace("4500 Euro","viertausendfünfhundert Euro").replace("1994","neunzehnhundertvierundneunzig").replace("…"," …"),model_id="eleven_v3")),f"https://api.elevenlabs.io/v1/text-to-speech/{V[s]}?output_format=mp3_44100_128"],capture_output=True,text=True).stdout; return i,c
    with ThreadPoolExecutor(3) as p: print(*p.map(go,nr)); sys.exit()
def dehne(f,x,w,L):   # kurze Atempause vor einem Wort einfügen, damit das Bild Zeit für den Weg hat
    import wave,numpy as np
    q=wave.open(f); a=np.frombuffer(q.readframes(q.getnframes()),np.int16); q.close(); W=x.split(); w=[list(b) for b in w]
    for wort,n,sek in L:
        k=[i for i,b in enumerate(W) if b.lower().strip('„“.,!?')==wort][n-1]; m=int((w[k-1][1]+w[k][0])/2*48000); a=np.concatenate([a[:m],np.zeros(int(sek*48000),np.int16),a[m:]])
        for j in range(k,len(w)): w[j][0]+=sek; w[j][1]+=sek
    q=wave.open(f,'wb'); q.setnchannels(1); q.setsampwidth(2); q.setframerate(48000); q.writeframes(a.tobytes()); q.close(); return w,len(a)/48000
DEHNE={}
from faster_whisper import WhisperModel
import hashlib
from render_blocks import word_times,dur,load16k
TEMPO=float(sys.argv[1]) if len(sys.argv)>1 else 1.0
CF='cache.json'; CA=json.load(open(CF)) if os.path.exists(CF) else {}   # nur geänderte Zeilen neu erkennen
m=WhisperModel("small",compute_type="int8",cpu_threads=4); t=.05; L=[]
tr="silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
for i,(s,x,r,pause) in enumerate(T):
    f=f"t{i:02d}.wav"; subprocess.run(["ffmpeg","-y","-v","error","-i",f"{H}/stimmen/r{i:02d}.mp3","-af",f"silenceremove=stop_periods=-1:stop_duration=0.32:stop_threshold=-40dB:stop_silence=0.24,atempo={TEMPO},{tr},loudnorm=I=-16:TP=-1.5,aresample=48000","-ac","1",f],check=True)
    k_=hashlib.md5(open(f"{H}/stimmen/r{i:02d}.mp3","rb").read()+x.encode()+str(TEMPO).encode()).hexdigest(); dd=dur(f)
    if k_ not in CA: CA[k_]=[[list(map(float,b)) for b in word_times(m,f,x)]," ".join(q.text for q in m.transcribe(load16k(f),language="de")[0])]; json.dump(CA,open(CF,"w"))
    w=CA[k_][0]; w,dd=dehne(f,x,w,DEHNE[i]) if i in DEHNE else (w,dd); print(i,s,round(t,2),round(dd,2),CA[k_][1])
    L.append(dict(i=i,s=s,text=x,start=t,dur=dd,words=[[a,round(t+b[0],3),round(t+b[1],3)] for a,b in zip(x.split(),w)])); t+=dd+pause
print("gesamt",round(t,2)); json.dump(L,open("lines.json","w"),ensure_ascii=False,indent=1)
