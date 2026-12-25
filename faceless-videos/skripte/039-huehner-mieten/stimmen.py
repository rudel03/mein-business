"""Stimmen schneiden: E/D aus vidIQ-Dialog (stimmen/raw.mp3), Nebenrollen aus Higgsfield (stimmen/h*.mp3). Aufruf im Arbeitsordner: stimmen.py <tempo>"""
import sys,json,subprocess,os
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+"/../../pipeline")
from faster_whisper import WhisperModel
from render_blocks import word_times,dur,load16k
T=[("E","Du bist jetzt Zuhälter! Aber für Hühner.",0),
("A","Erst die Kohle, Süßer!","h1"),
("E","Kein Witz. Hühner vermieten gibt es wirklich. Und das Geschäft ist richtig geil!",1),
("E","Du bringst fünf Hühner vorbei. Mit Stall, Zaun und Futter. Zwei Wochen lang. Dafür kriegst du 150 Euro!",2),
("E","Und wer mietet sowas? Fast jeder! Familien zum Beispiel. Endlich legen die Kinder mal das Handy weg.",3),
("E","Oder Kindergärten. Da sehen die Kleinen zum ersten Mal, wo das Ei rauskommt.",4),
("J","Iiih! Aus dem Popo?!","h6"),
("E","Und Altenheime! Oma Krause streichelt jetzt jeden Tag ein Huhn. Die war seit Jahren nicht mehr so gut drauf!",5),
("O","Das Huhn hört mir wenigstens zu!","h8"),
("E","Das Beste: Nach zwei Wochen holst du die Hühner wieder ab. Und vermietest sie einfach nochmal. Und nochmal!",6),
("E","Zehn Kunden, 1500 Euro! Und an Ostern sind manche Vermieter komplett ausgebucht.",7),
("D","Ich bin der König der Hühner!",8),
("E","Dann willst du deine Hühner bei Oma Krause abholen. Aber im Garten ist kein einziges Huhn.",9),
("E","Im Stall sitzt Oma Krause! Auf Stroh. Und brütet.",10),
("O","Psst! Gleich schlüpft was!","h14"),
("D","Äh, Oma? Wo sind meine Hühner?",11),
("O","Na, im Haus! Die gucken Fernsehen.","h16"),
("E","Und tatsächlich: Auf dem Sofa sitzt Berta. Mit Popcorn und Fernbedienung.",12),
("A","Tür zu! Es zieht!","h18"),
("D","Berta! Ab in den Stall! Ich hab euch vermietet!",13),
("A","Falsch, Kleiner. Jetzt vermieten wir euch!","h20"),
("E","Die Hühner haben dein Geschäft geklaut! Familie Müller? Sitzt im Stall. Der ganze Kindergarten? Im Stall. Und der Bürgermeister legt gerade sein erstes Ei.",14),
("M","Es ist ein Junge!","h22"),
("E","Und dann holt Berta einen Vertrag raus. Da steht dein Name drauf.",15),
("A","Zwei Wochen. Mit Stall, Zaun und Futter!","h24"),
("D","Und wer zur Hölle hat mich gemietet?",16),
("H","Na ich, mein Hühnchen!","h26"),
("E","Der Fuchs! Er hat sich schon ein Lätzchen umgebunden.",17),
("H","Zwei Wochen? Ich brauch nur fünf Minuten!","h28"),
("E","Du hast solche Angst, dass es plötzlich drückt. Ganz unten. Und du presst. Und presst. Und…",18),
("D","Oh nein. Das kam aus MIR?!",19),
("E","Du hast ein Ei gelegt! So groß wie ein Auto. Sogar der Fuchs kriegt Schiss.",20),
("E","Und dann klopft es. Von innen!",21),
("H","Ach du Scheiße! Da ist jemand drin!","h33"),
("E","Das Ei bricht auf. Ganz langsam. Und da drin sitzt…",22),
("E","Halt! Wer? Schreib’s drunter und folg uns. Sonst vermieten wir dich an den Fuchs!",23)]
if "--text" in sys.argv: print(json.dumps([dict(speakerName=s,text=x.replace("…"," …")) for s,x,q in T if isinstance(q,int)],ensure_ascii=False),sum(len(x) for s,x,q in T if isinstance(q,int))); sys.exit()
PROBE=not os.path.exists(H+"/stimmen/raw.mp3")   # ohne Erzähler-Aufnahme: stille Platzhalter mit geschätzter Länge
Z=json.load(open(H+"/stimmen/zeiten.json")) if not PROBE else [(0,.065*len(x)) for s,x,q in T if isinstance(q,int)]
TEMPO=float(sys.argv[1]) if len(sys.argv)>1 else 1.08
P={0:.12,1:.25,2:.22,3:.22,4:.22,5:.12,6:.28,7:.18,8:.28,9:.22,10:.2,11:.4,12:.3,13:.2,14:.2,15:.15,16:.3,17:.2,18:.2,19:.2,20:.35,21:.18,22:.35,23:.2,24:.25,25:.35,26:.3,27:.2,28:.25,29:.6,30:.25,31:.3,32:.55,33:.25,34:.3}
m=WhisperModel("small",compute_type="int8",cpu_threads=4); t=0; L=[]
tr="silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
for i,(s,x,q) in enumerate(T):
    f=f"t{i:02d}.wav"; src=["-ss",str(Z[q][0]),"-t",str(Z[q][1]),"-i",H+"/stimmen/raw.mp3"] if isinstance(q,int) else ["-i",f"{H}/stimmen/{q}.mp3"]
    base=f"silenceremove=stop_periods=-1:stop_duration=0.23:stop_threshold=-40dB:stop_silence=0.16,atempo={TEMPO},{tr},aresample=48000"
    if isinstance(q,int) and PROBE:
        dd=Z[q][1]; subprocess.run(["ffmpeg","-y","-v","error","-f","lavfi","-i","anullsrc=r=48000:cl=mono","-t",str(dd),f],check=True); ws=x.split(); n=sum(len(k)+1 for k in ws); c=0; w=[]
        for k in ws: w.append((k,dd*c/n,dd*(c+len(k))/n)); c+=len(k)+1
        L.append(dict(i=i,s=s,text=x,start=t,dur=dd,words=[[k,round(t+a,3),round(t+b,3)] for k,a,b in w])); t+=dd+P.get(i,.12); continue
    if s=="F": # Chor: drei Tonhöhen übereinander
        base+=",asplit=3[a][b][c];"+";".join(f"[{n}]asetrate={int(48000*p)},aresample=48000,atempo={1/p:.4f},adelay={d},volume={v}[{n}2]" for n,p,d,v in [("a",1.18,0,1),("b",1.36,28,.55),("c",1.04,45,.4)])+";[a2][b2][c2]amix=3:normalize=0"
    subprocess.run(["ffmpeg","-y","-v","error",*src,"-filter_complex",f"[0:a]{base},loudnorm=I=-16:TP=-1.5,aresample=48000[o]","-map","[o]","-ac","1",f],check=True)
    dd=dur(f); w=word_times(m,f,x); print(i,s,round(t,2),round(dd,2)," ".join(k.text for k in m.transcribe(load16k(f),language="de")[0]))
    L.append(dict(i=i,s=s,text=x,start=t,dur=dd,words=[[a,round(t+b[0],3),round(t+b[1],3)] for a,b in zip(x.split(),w)])); t+=dd+P.get(i,.12)
print("gesamt",t); json.dump(L,open("lines.json","w"),ensure_ascii=False,indent=1)
