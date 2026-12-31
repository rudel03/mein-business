"""Ton-Mix ohne Musik, ruhig: je Einstellung höchstens ein bis zwei leise Geräusche, die zeigen, was im Bild passiert. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
s=open(__file__.replace("053-party-pony","034-eiswuerfel-pinguine")).read()
exec(s[:s.index('bed("raum",0')])   # Werkzeuge load/put/bed/w/e aus Folge 034
bed("raum",0,T,-34)
# Schnarchen vom Pony: nur leises, tiefes Brummen
def schnarch(a,laut=.03):
    n=np.arange(int(.9*48000))/48000; h=np.sin(np.pi*n/.9)**2; b=np.sin(2*np.pi*(70+12*h)*n)*(.55+.45*np.sign(np.sin(2*np.pi*24*n)))*h; i=int(a*48000); fx[i:i+len(b)]+=(b*laut).astype(fx.dtype)[:max(0,len(fx)-i)]
for a in (.35,3.0,5.6,9.2,17.2): schnarch(a)
put("plopp",e(0)+.02,-20); put("plopp",w(2,"und")+.05,-20)
put("klopf",e(3)+.05,-17,.3); put("klopf",e(3)+.35,-17,.3); put("plopp",w(3,"mit")-.05,-25)
put("kasse",w(4,"200"),-18)
for k in range(5): put("schritt",e(5)+.1+k*.38,-29,.3)
put("klopf",e(6)+.02,-20,.3); put("plopp",w(6,"pizza"),-21)
for k in range(6): put("plopp",w(7,"denn")-.1+k*.22,-27)
put("kasse",w(7,"jede")+.1,-16)
put("schritt",w(8,"den")-.1,-28,.8)
put("motor",e(9)-.15,-26,1.3,1.6); put("schritt",w(9,"und"),-27,.9)
put("plopp",e(10)+.05,-20); put("klopf",e(11)+.1,-22,.3); put("schritt",w(11,"mama"),-27,.8)
put("plopp",w(13,"das"),-22); put("plopp",w(14,"das")-.1,-18)
en_=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.45*np.clip(en_/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
