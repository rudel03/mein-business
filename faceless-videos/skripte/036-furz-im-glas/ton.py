"""Ton-Mix ohne Musik: Stimmen + Effekte. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
s=open(__file__.replace("036-furz-im-glas","034-eiswuerfel-pinguine")).read()
exec(s[:s.index('bed("raum",0')])   # Werkzeuge load/put/bed/w/e aus Folge 034
rng=np.random.default_rng(3)
K=[(0,.25),(.6,1.15),(1.6,2.0),(2.5,3.05),(3.5,4.25),(4.7,5.55),(6.1,7.05),(7.6,8.7)]   # einzelne Pupser in furzk.wav
def cut(n,a,b): x=load(n)[int(a*SR):int(b*SR)].copy(); f=min(len(x)//4,1200); x[-f:]*=np.linspace(1,0,f); return x/max(1e-6,np.abs(x).max())
def pups(i,t,db,rate=1): put(cut("furzk",*K[i%8]),t,db,None,rate)
bed("raum",e(1),e(12),-36); bed("wind",e(12),e(14),-24); bed("wind",w(15,"mitten"),w(15,"die"),-24)
Z=w(0,"fürze")-.1
put(cut("furzl",0,Z+.4),0,-8); put("whoosh",Z,-14,.5); put("plopp",Z+.5,-8); put("boom",Z+.72,-12)          # Hook
for a in [w(0,"30"),w(0,"wer"),e(1),e(2),e(3),e(4),e(5),w(5,"zehn"),w(5,"300"),e(6),e(8),e(9),e(10),e(11),e(12),w(12,"weltraum")-.35,e(13),e(14),w(15,"mitten"),e(16),w(16,"schreib"),w(16,"sonst")]: put("whoosh",a-.12,-18,.6)
for a in [w(0,"30"),w(2,"stärksten"),w(5,"zehn"),w(9,"taschengeld"),w(14,"mama"),w(16,"wer")]: put("pop",a,-14)
put("kasse",w(0,"30"),-13); put("kasse",w(5,"300"),-10); put("jubel",w(5,"300"),-19,1.4); put("aus",w(0,"sowas")-.3,-17,1)
F=w(3,"fliegt")-.35; put("plopp",e(3)+.3,-8); put(cut("furzl",1.5,4.2),e(3)+.35,-10); put("boom",F,-8); put("pfeife",F,-13,1.2)
put("jubel",e(4),-15,2); put("jubel",e(4)+.3,-20,1.6)
for i in range(5): put("klopf",e(5)+.05+i*.15,-19,.15,1.5)
pups(3,w(5,"bohnen")+.35,-10); d=(w(5,"300")-w(5,"zehn"))*.75
for i in range(10): put("plopp",w(5,"zehn")+i*d/10,-17,.25,1+i*.06)
put("klirr",w(6,"wackeln")-.25,-9,2.2); put("klirr",e(7),-16,1.6); put("boom",e(7)+.02,-13); put("scratch",e(8),-17)
for i in range(7): put("plopp",e(9)+i*.06,-14,.3,1+i*.08)
for j,(i,a) in enumerate([(0,e(9)+.5),(2,w(9,"wir",2)-.12),(1,L[9]["start"]+L[9]["dur"]-.05),(3,L[11]["start"]+L[11]["dur"]-.25)]): pups(i,a,-13,1.5)
put("aus",e(10)+1.0,-17,.8); put("boom",e(11),-10)
A=e(12)+.3; put("rakete",A-1.1,-11); put(cut("furzl",0,5.2),A,-9,None,.8); put("mauer",A,-14,1.5); put("boom",A,-6); put("boom",w(12,"weltraum")-.35,-10); put(cut("furzl",1,3.4),e(13),-17,None,.75)
for a in [.0,.29,.58]: put("klopf",e(15)+a,-6,.28)
put("knarz",w(15,"geht")-.1,-9,2.4); put("boom",w(15,"steht"),-7); put("stopp",L[15]["start"]+L[15]["dur"]-.02,-8)
put("boom",w(16,"wer"),-10); put("plopp",w(16,"sonst"),-9); pups(4,L[16]["start"]+L[16]["dur"]-.05,-7,1.25)
en=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.4*np.clip(en/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
