"""Ton-Mix ohne Musik, ruhig: je Einstellung höchstens ein bis zwei leise Geräusche, die zeigen, was im Bild passiert. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
s=open(__file__.replace("051-hundefriseur","034-eiswuerfel-pinguine")).read()
exec(s[:s.index('bed("raum",0')])   # Werkzeuge load/put/bed/w/e aus Folge 034
bed("raum",0,T,-34)
put("plopp",e(0)+.35,-17); put("wuff",w(0,"jetzt")-.1,-26,.6)
put("klopf",e(1)+.1,-29,.3)
put("glitsch",w(2,"klebst"),-24,.8); put("schnee",w(2,"aber")+.1,-22,.6); put("plopp",w(2,"kopf")-.1,-21); put("plopp",w(2,"arsch!")-.05,-19)
put("plopp",e(3)+.1,-23)
put("kasse",w(5,"70"),-17)
put("wuff",w(6,"köter"),-25,.8)
put("schritt",e(7)+.1,-26,.9); put("plopp",w(7,"nimmt")+.45,-18)
en_=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.45*np.clip(en_/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
