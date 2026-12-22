"""Ton-Mix ohne Musik: Stimmen + Effekte. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
import re
s=open(__file__.replace("033-schlussmacher","034-eiswuerfel-pinguine")).read()
exec(s[:s.index('bed("raum",0')])   # Werkzeuge load/put/bed/w/e aus Folge 034
rng=np.random.default_rng(3); t=lambda d:np.arange(int(d*SR))/SR
bed("raum",e(7),e(10),-34); bed("wind",e(10),e(13),-27); bed("all",e(13),e(15),-22); bed("all",e(15),w(15,"schreib"),-24)
for a in [w(0,"für",2),w(0,"ist"),e(1),e(2),w(2,"also"),w(2,"kriegst"),w(3,"mach"),e(4),w(4,"macht"),e(6),w(6,"bis"),w(7,"ich"),w(10,"und",2),w(10,"dann",1),w(10,"dann",2),e(13),w(13,"und"),w(14,"ich"),w(15,"schreib")]: put("whoosh",a-.12,-17,.6)
h=w(0,"schluss"); put("glas",h-.03,-9); put("boom",h,-9)
x=0
while x<h-.15: put("boom",x,-15,.25,1.3); x+=.55      # Herzschlag
for a in [w(0,"50"),w(1,"tot"),w(2,"schiss"),w(3,"chef"),w(4,"60"),w(4,"blumen"),w(4,"bleiben"),w(9,"deine"),w(14,"bezahlt")]: put("pop",a,-13)
put("plopp",w(1,"pilot")-.2,-11); put("scratch",w(0,"ist")+.45,-17)
for a in [w(2,"klingelst")-.05,w(6,"klingelt")-.15,w(15,"klingelt")-.05]: put("klingel",a,-6)
put("scratch",w(2,"kriegst")-.02,-16); put("jubel",e(3),-19,1.3)
for a in [w(3,"50"),w(4,"300"),e(5)+.05]: put("kasse",a,-12)
a0=wt=w(4,"sechs")-.05; dd=max(.12,((w(4,"macht")-.05)-e(4)-.45)/6)
for i in range(6): put("glas",e(4)+i*dd+.16,-17,.3,1+i*.09)
put("jubel",w(6,"richtig"),-20,1.8); put("boom",e(7),-12); put("boom",w(9,"deine"),-10)
k=w(10,"steht")-.1; put("mauer",k,-9,1.4); put("crack",k,-10); put("boom",k+.35,-6)
g=w(10,"und",2)
for i in range(4): put("stampf",g+i*.27,-7)
put("motor",w(10,"dann",1)-.05,-12); put("plopp",w(10,"dann",2),-7); put("pfeife",w(10,"schwerkraft")-.15,-12,1.0)
put("aus",e(11)-.05,-17,1.0); put("pfeife",e(13)+.05,-17,1.17,.8)
put("boom",e(14),-8); put("boom",w(14,"es"),-7)
put("stopp",L[14]["start"]+L[14]["dur"]-.02,-8)
en=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.35*np.clip(en/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
