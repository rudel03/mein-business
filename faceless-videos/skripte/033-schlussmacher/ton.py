"""Ton-Mix ohne Musik: Stimmen + Effekte. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
import re
s=open(__file__.replace("033-schlussmacher","034-eiswuerfel-pinguine")).read()
exec(s[:s.index('bed("raum",0')])   # Werkzeuge load/put/bed/w/e aus Folge 034
rng=np.random.default_rng(3); t=lambda d:np.arange(int(d*SR))/SR
bed("raum",e(7),e(11),-34); bed("wind",e(14),T,-26)
for a in [w(0,"50"),w(0,"wie"),e(1),w(1,"also"),e(3),w(3,"kriegst"),w(5,"mach"),e(6),w(6,"300"),e(7),e(8),e(11),e(13),e(14),w(14,"er",2),w(14,"und"),w(15,"schreib"),w(15,"sonst")]: put("whoosh",a-.12,-17,.6)
h=w(0,"schluss"); put("glas",h-.03,-9); put("boom",h,-9)
x=0
while x<h-.15: put("boom",x,-15,.25,1.3); x+=.55      # Herzschlag
for a in [w(0,"50"),w(2,"aus"),w(9,"hä"),w(10,"dein"),w(14,"neue")]: put("pop",a,-13)
put("tel",w(1,"ruft")-.1,-15,.7)
for a in [w(3,"klingelst")-.05,w(7,"klingelt")-.15]: put("klingel",a,-6)
put("scratch",w(3,"kriegst")-.02,-16); put("jubel",e(5),-19,1.3); put("jubel",w(6,"300"),-19,1.8)
for a in [w(5,"50"),w(6,"300")]: put("kasse",a,-12)
a0=max(0,w(6,"sechs")-.1-e(6)); dd=max(.12,(w(6,"300")-.05-e(6)-a0-.1)/6)
for i in range(6): put("glas",e(6)+a0+i*dd+.12,-17,.3,1+i*.09)
put("boom",w(8,"dir"),-10); put("boom",w(10,"haus"),-10)
k=w(11,"steht")-.1; put("mauer",k,-9,1.4); put("crack",k,-10); put("boom",k+.35,-6)
x=w(11,"haut")
while x<e(13)-.1: put("stampf",x,-9); x+=.349      # Hausschritte
x=e(14)+.1
while x<w(14,"er")-.1: put("stampf",x,-13); x+=.349
put("boom",w(14,"er"),-3); put("mauer",w(14,"er"),-11,1.2); put("plopp",w(14,"unterhose"),-8); put("jubel",w(14,"unterhose"),-23,1)
put("boom",w(14,"und"),-7); put("stopp",L[14]["start"]+L[14]["dur"]-.02,-8)
x=w(15,"sonst")
while x<T-.3: put("stampf",x,-12); x+=.349
en=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.35*np.clip(en/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
