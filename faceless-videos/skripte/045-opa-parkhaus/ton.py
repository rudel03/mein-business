"""Ton-Mix ohne Musik, ruhig: je Einstellung höchstens ein bis zwei leise Geräusche, die zeigen, was im Bild passiert. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
s=open(__file__.replace("045-opa-parkhaus","034-eiswuerfel-pinguine")).read()
exec(s[:s.index('bed("raum",0')])   # Werkzeuge load/put/bed/w/e aus Folge 034
bed("wind",0,T,-40); bed("festival",e(1),w(1,"außer"),-33)
for q in (.28,.85,1.45): put("stampf",q,-17,.4)
put("plopp",w(1,"außer")+.1,-18); put("kasse",w(1,"20")+.1,-19)
put("auto",e(2),-27,.9); put("matsch",w(2,"also")+.35,-19,.5)
put("horn",e(3)+.25,-25,.5)
for i in range(2): put("stampf",w(3,"also")+.59+i*.9,-17,.4)
put("knarz",e(4)+.2,-26,.5)
put("kasse",w(4,"240"),-17); put("knarz",w(4,"aber")+.15,-20,.9)
put("auto",e(5),-26,1.2)
put("kasse",w(7,"macht")+.2,-19)
put("plopp",w(8,"er")+.1,-19); put("blech",w(8,"er")+.75,-25,.25,1.6)
put("blech",w(9,"jetzt")+.5,-23,.25,1.5); put("blech",w(9,"als"),-22,.25,1.6)
put("knarz",e(10)+.9,-22,.6)
en_=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.45*np.clip(en_/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
