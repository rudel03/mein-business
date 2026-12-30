"""Ton-Mix ohne Musik, ruhig: je Einstellung höchstens ein bis zwei leise Geräusche, die zeigen, was im Bild passiert. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
s=open(__file__.replace("052-lagerraum","034-eiswuerfel-pinguine")).read()
exec(s[:s.index('bed("raum",0')])   # Werkzeuge load/put/bed/w/e aus Folge 034
bed("raum",0,T,-34)
v0=len(L)-11; z=lambda k:k+v0   # Einstieg C hat eine Zeile mehr
put("schritt",e(0)+.1,-28,.9); put("kasse",w(0,"90")-.05,-19)
put("motor",w(z(1),"aber")-.2,-29,.7,1.6); put("plopp",w(z(1),"bier")-.05,-23)
for k in range(8): put("plopp",w(z(3),"nächsten")+.35+k*.1,-27)
for k in range(5): put("klopf",e(z(4))+.15+k*.3,-25,.3)
put("kasse",w(z(4),"jede"),-17)
put("plopp",w(z(5),"grill")-.25,-20); put("plopp",w(z(5),"kicker")-.25,-20); put("plopp",w(z(5),"fass")-.25,-20)
put("schritt",e(z(6))+.05,-25,.9); put("motor",w(z(6),"mama")-.4,-30,.4,1.6)
put("motor",e(z(8))+.05,-28,2.0,1.4); put("plopp",e(z(9))+.05,-21); put("plopp",e(z(10))-.05,-17)
# gedämpfte Tanzmusik-Andeutung aus Box 10: nur ein dumpfes Bumm-Bumm, keine Melodie
t0,t1=e(z(7)),e(z(10))
for k in range(int((t1-t0)/.48)):
    n=np.arange(int(.2*48000))/48000; b=np.sin(2*np.pi*(52+60*np.exp(-n*30))*n)*np.exp(-n*16); a=int((t0+k*.48)*48000); laut=.05 if t0+k*.48<e(z(8)) else .075; fx[a:a+len(b)]+=(b*laut).astype(fx.dtype)[:max(0,len(fx)-a)]
en_=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.45*np.clip(en_/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
