"""Ton-Mix ohne Musik, ruhig: je Einstellung höchstens ein bis zwei leise Geräusche, die zeigen, was im Bild passiert. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
s=open(__file__.replace("049-katzenklappe","034-eiswuerfel-pinguine")).read()
exec(s[:s.index('bed("raum",0')])   # Werkzeuge load/put/bed/w/e aus Folge 034
bed("raum",0,T,-34)
for q in (.7,1.75,2.8): put("slurp",q,-25,.5)
put("klapp" if False else "tuer",w(1,"zugeknallt")-.05,-13,.8); put("knarz",w(1,"mit"),-23,.8)
put("knarz",e(2)+.1,-21,.7); put("gummi",w(2,"klemmt")-.1,-20,.8); put("klingel",w(2,"also"),-24,.8)
put("pop",w(2,"tür")-.05,-17); put("knarz",w(2,"tür")+.1,-22,.7); put("kasse",w(2,"100"),-17)
put("whoosh",w(3,"den")-.05,-20,.5); put("stampf",w(3,"auch"),-20,.5)
for a,n in (("frau",1),("pizzaboten",1)): put("pop",w(4,a)-.1,-18); put("knarz",w(4,a)+.05,-24,.6)
put("klopf",w(4,"ausgesperrt")-.2,-19,.6)
put("knarz",e(5)+.5,-22,.6); put("tuer",w(5,"knallt")-.02,-12,.8)
put("plopp",e(6)+.8,-20)
put("tklapp",e(7)-.5,-16,.8); put("plopp",e(7)-.35,-15); put("slurp",w(7,"er"),-26,.5)
en_=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.45*np.clip(en_/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
