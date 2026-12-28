"""Ton-Mix ohne Musik, ruhig: je Einstellung höchstens ein bis zwei leise Geräusche, die zeigen, was im Bild passiert. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
s=open(__file__.replace("047-graffiti","034-eiswuerfel-pinguine")).read()
exec(s[:s.index('bed("raum",0')])   # Werkzeuge load/put/bed/w/e aus Folge 034
bed("raum",0,T,-34)
put("knurr",e(1)+.2,-27,1.0); put("schiebe",w(1,"also")+.1,-22,1.2)
put("saug",w(2,"zack")-.05,-22,w(2,"aber")-w(2,"zack"),.9); put("splash",w(2,"zack"),-20,.9); put("glas",w(2,"aber")+.3,-27,.8)
put("saug",e(3)+.05,-23,w(3,"das")-e(3)-.1,.9); put("glas",w(3,"das"),-27,.7); put("kasse",w(3,"200"),-17)
put("tel",e(4)+.05,-22,.7); put("tel",w(4,"dann",2),-22,.7,1.1); put("jubel",w(4,"jeder"),-24,1.4)
put("boom",w(5,"„papa")-.1,-18,.9)
put("plopp",e(6)+.05,-22); put("schnee",w(6,"aber")+.1,-20,.6); put("plopp",w(6,"mama")-.05,-14)
put("klopf",e(7)-.2,-24,.3)
en_=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.45*np.clip(en_/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
