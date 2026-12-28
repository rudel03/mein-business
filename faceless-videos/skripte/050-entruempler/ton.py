"""Ton-Mix ohne Musik, ruhig: je Einstellung höchstens ein bis zwei leise Geräusche, die zeigen, was im Bild passiert. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
s=open(__file__.replace("050-entruempler","034-eiswuerfel-pinguine")).read()
exec(s[:s.index('bed("raum",0')])   # Werkzeuge load/put/bed/w/e aus Folge 034
bed("raum",0,T,-34)
put("schritt",e(0)+.3,-27,1.6)
put("scratch",e(1)-.05,-24,.4); put("moebel",w(1,"laster!")-.15,-23,.8)
put("schritt",e(2)+.1,-26,1.2); put("knarz",w(2,"oma"),-27,.5)
put("kasse",w(4,"900"),-17)
put("tuer",e(5)+.05,-24,.8)
put("glitsch",e(7)+.25,-23,.8)
put("moebel",e(8)+.3,-25,.5); put("moebel",e(8)+1.05,-25,.5)
put("tuer",e(9)-.05,-26,.8); put("schritt",w(9,"oma"),-25,1.3)
en_=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.45*np.clip(en_/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
