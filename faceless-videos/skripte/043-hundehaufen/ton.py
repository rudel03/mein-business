"""Ton-Mix ohne Musik: Stimmen + Effekte. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
s=open(__file__.replace("043-hundehaufen","034-eiswuerfel-pinguine")).read()
exec(s[:s.index('bed("raum",0')])   # Werkzeuge load/put/bed/w/e aus Folge 034
def cut(n,a,b): x=load(n)[int(a*SR):int(b*SR)].copy(); f=min(len(x)//4,1200); x[-f:]*=np.linspace(1,0,f); return x/max(1e-6,np.abs(x).max())
FZ=[cut("furzk",0,.9),cut("furzl",0,1.6)]; RW=cut("riese",0,2.2); rng=np.random.default_rng(7)
en=lambda i:L[i]["start"]+L[i]["dur"]
def wuff(a,db,p=1): put("wuff",a,db,.8,p)
bed("fliegen",0,w(0,"und"),-24); bed("wind",0,e(3),-36); bed("fliegen",e(1),e(2),-26); bed("wind",w(3,"200"),e(8),-36); bed("fliegen",w(6,"so"),w(7,"köter"),-25); bed("wind",e(8),T,-28)
for a in [w(0,"und"),w(0,"kassierst"),e(1),w(1,"da"),e(2),w(2,"du"),e(3),w(3,"200"),e(4),w(4,"hunde"),e(5),e(6),w(6,"so"),e(7),w(7,"köter"),e(8),e(9),w(9,"ich"),e(10),w(10,"neeein")]: put("whoosh",a-.12,-20,.6)
put("matsch",.0,-6); put("boom",.0,-10); put(FZ[0],.55,-12,.8,1.3); wuff(1.15,-18,1.15)
put("schiebe",w(0,"und"),-16,.5,1.6); put("matsch",w(0,"dafür"),-15,.4,1.5); put("kasse",w(0,"25"),-8); put("kasse",w(0,"25")+.28,-12,None,1.12); wuff(w(0,"kassierst"),-20,1.1)
put(FZ[1],e(1)+.05,-9,1.4,1.1); put("gummi",e(1)+.1,-18,.9,1.3)
z=e(2)-(w(1,"da")-.06)
for i,q in enumerate([.35,.62,.86]): put("plopp",w(1,"da")-.06+q*z,-5,None,.75+i*.12); put("matsch",w(1,"da")-.05+q*z,-9,.6,1.1+i*.12)
put("motor",e(2),-15,1.1,1.1); put("horn",e(2)+.38,-16,.3,1.1)
z=(e(3)-(w(2,"du")-.06))/3
for i in range(3): put("schiebe",w(2,"du")-.04+i*z,-13,.35,1.9); put("matsch",w(2,"du")-.06+i*z+z*.7,-10,.5,1.3+i*.1)
for i in range(8): put("plopp",e(3)+.02+i*.09,-13,None,.8+i*.08); put("matsch",e(3)+.28+i*.09,-20,.2,1.6)
for i in range(3): put("kasse",w(3,"200")+i*.24,-7-i*3,None,1+i*.12)
put("knarz",e(4)+.3,-20,.8,1.3); put(FZ[0],w(4,"geile"),-17,.7,1.5)
q=w(4,"scheißen")
for i,(a,p) in enumerate(zip([0,.16,.32,.48,.64],[1,1.2,.85,1.4,1.1])): put("plopp",q+a,-5,None,.7+i*.13); put("matsch",q+a+.02,-12,.4,p); put(FZ[i%2],q+a-.1,-17,.3,p*1.3)
wuff(q+.75,-15,1.2); put("jubel",e(5),-17,2.0); 
for i in range(5): put("pop",e(5)+.1+i*.35,-19,None,1+i*.08)
wuff(e(5)+.8,-17,1.0)
for i in range(4): put("schritt",e(6)+.05+i*.27,-13,.2,1)
put("boom",w(6,"so"),-5); put("planke",w(6,"so")+.33,-10,.6); put("scratch",w(6,"so")-.08,-13)
put("matsch",e(7)+.1,-17,.6,.7); put("stampf",w(7,"köter"),-9); put("boom",w(7,"köter"),-13)
put("beben",e(8)+.05,-14,1.2); put("fall",e(8)+.1,-20,.5) if "fall" else 0; put("boom",e(8)+.6,-1); put("stampf",e(8)+.6,-3,None,.6); put("riesenwuff",e(8)+.72,-9,1.0)
put(RW,e(9)-.05,-22,1.6); put("knarz",w(9,"ich"),-13,1.0,.7); put(FZ[1],w(9,"ich")+.35,-10,1.4,.5)
put("beben",e(10),-19,1.4); put("pfeife",w(10,"neeein")-.1,-9,1.0); put("panik",w(10,"neeein"),-22,.9,1.3); put("boom",T-.1,-6)
en_=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.45*np.clip(en_/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
