"""Stimmen schneiden: E/D aus vidIQ-Dialog (stimmen/raw.mp3), Nebenrollen aus Higgsfield (stimmen/h*.mp3). Aufruf im Arbeitsordner: stimmen.py <tempo>"""
import sys,json,subprocess,os
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+"/../../pipeline")
from faster_whisper import WhisperModel
from render_blocks import word_times,dur,load16k
T=[("E","Diese Oma zahlt dir 117 Euro. Fürs Prügeln!",0),
("O","Stirb, du Mistding!","h1"),
("E","Kein Witz. Das ist ein Wutraum. Und das ist ein richtig geiles Geschäft!",1),
("E","Du stellst alte Fernseher, Teller und Waschmaschinen in eine Halle. Die Leute kriegen einen Helm und einen Vorschlaghammer. Und dann: alles kaputt!",2),
("E","Dafür zahlen sie ab 117 Euro! Für Schrott, den sonst keiner mehr haben will.",3),
("E","Und wer bucht sowas? Ein Betreiber sagt: Siebzig Prozent sind Frauen! Krankenschwestern nach der Nachtschicht. Oder Erzieherinnen.",4),
("W","Nie wieder Blockflöte!","h6"),
("E","Und frisch Getrennte! Die bringen sogar ein Foto vom Ex mit.",5),
("V","Das ist für Mallorca, Kevin!","h8"),
("E","Auch Firmen kommen! Da verprügelt die ganze Abteilung zusammen den Drucker.",6),
("K","Friss Papier, du Arschloch!","h10"),
("E","Das nennen die dann Teambuilding!",7),
("E","Das Beste: Danach sind alle richtig glücklich. Und erzählen es ihren Freundinnen. Die buchen dann auch!",8),
("E","Zehn Buchungen am Wochenende, 1170 Euro! Und du stehst daneben und feuerst sie an.",9),
("D","Ich verdiene Geld mit Scheidungen!",10),
("E","Dann kommt Oma Krause. Sie will den Raum ganz für sich allein.",11),
("D","Warum sind Sie denn so wütend?",12),
("O","Frag nicht! Gib mir den großen Hammer!","h13"),
("E","Nach zwei Minuten ist alles kaputt. Nach fünf Minuten fehlt eine Wand.",13),
("O","Ich bin noch nicht fertig!","h16"),
("E","Sie rennt raus auf die Straße. Zack, der Supermarkt! Zack, das Rathaus! Zack, das Finanzamt!",14),
("M","Na endlich!","h18"),
("E","Die Polizei kommt. Aber Oma schnappt sich den Streifenwagen. Und benutzt ihn als Hammer!",15),
("S","Hey! Der ist geleast!","h20"),
("E","Am Abend ist die ganze Stadt weg. Und Oma ist immer noch sauer!",16),
("E","Also haut sie einmal richtig auf den Boden. Und die verfickte Erde bricht in zwei Hälften!",17),
("E","Jetzt schwebt ihr auf einem kleinen Stück Wiese durchs Weltall. Nur noch Oma. Und du.",18),
("D","Oma, was hab ich denn getan?",19),
("O","Das weißt du ganz genau!","h26"),
("E","Sie zieht ein zerknittertes Foto aus der Tasche. Und hält es dir direkt vor die Nase.",20),
("D","Oh nein. Das haben Sie gesehen?!",21),
("E","Auf dem Foto bist du! Und du machst gerade…",22),
("E","Halt! Was hast du Oma angetan? Schreib’s drunter und folg uns. Sonst steht sie morgen vor deiner Tür!",23)]
if "--text" in sys.argv: print(json.dumps([dict(speakerName=s,text=x.replace("…"," …")) for s,x,q in T if isinstance(q,int)],ensure_ascii=False),sum(len(x) for s,x,q in T if isinstance(q,int))); sys.exit()
EINZEL=os.path.exists(H+"/stimmen/e00.mp3")   # Erzähler + Du als Einzeldateien (Higgsfield) statt vidIQ-Dialog
PROBE=not EINZEL and not os.path.exists(H+"/stimmen/raw.mp3")   # ohne Erzähler-Aufnahme: stille Platzhalter mit geschätzter Länge
Z=json.load(open(H+"/stimmen/zeiten.json")) if not PROBE and not EINZEL else [(0,.0605*len(x)) for s,x,q in T if isinstance(q,int)]
TEMPO=float(sys.argv[1]) if len(sys.argv)>1 else 1.08
P={0:0.12,1:0.25,2:0.22,3:0.22,4:0.22,5:0.12,6:0.28,7:0.15,8:0.25,9:0.15,10:0.2,11:0.28,12:0.22,13:0.2,14:0.4,15:0.25,16:0.25,17:0.3,18:0.25,19:0.25,20:0.15,21:0.3,22:0.15,23:0.35,24:0.25,25:0.6,26:0.3,27:0.25,28:0.3,29:0.25,30:0.25,31:0.3}
m=WhisperModel("small",compute_type="int8",cpu_threads=4); t=0; L=[]
tr="silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
for i,(s,x,q) in enumerate(T):
    f=f"t{i:02d}.wav"; src=["-i",f"{H}/stimmen/e{i:02d}.mp3"] if isinstance(q,int) and EINZEL else ["-ss",str(Z[q][0]),"-t",str(Z[q][1]),"-i",H+"/stimmen/raw.mp3"] if isinstance(q,int) else ["-i",f"{H}/stimmen/{q}.mp3"]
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
