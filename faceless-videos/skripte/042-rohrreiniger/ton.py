"""Ton-Mix ohne Musik: Stimmen + Effekte. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
s=open(__file__.replace("042-rohrreiniger","034-eiswuerfel-pinguine")).read()
exec(s[:s.index('bed("raum",0')])   # Werkzeuge load/put/bed/w/e aus Folge 034
def cut(n,a,b): x=load(n)[int(a*SR):int(b*SR)].copy(); f=min(len(x)//4,1200); x[-f:]*=np.linspace(1,0,f); return x/max(1e-6,np.abs(x).max())
KN=cut("knurr",.2,2.2); FL=cut("flush",0,3); PA=cut("panik",.3,3.2); rng=np.random.default_rng(5)
en=lambda i:L[i]["start"]+L[i]["dur"]
def blubb(a,b,db):
    q=a
    while q<b: put("plopp",q,db+rng.uniform(-4,0),.12,1.1+rng.uniform(0,.9)); q+=rng.uniform(.07,.17)
def tropf(a,b,db):
    q=a
    while q<b: put("plopp",q,db+rng.uniform(-3,0),.1,1.9+rng.uniform(0,.6)); q+=rng.uniform(.14,.3)
bed("raum",0,e(2),-36); bed("wind",e(2),w(2,"vier"),-34); bed("wind",w(2,"600"),e(3),-34); bed("raum",e(3),w(8,"klaut"),-36); bed("wind",w(8,"klaut"),e(9),-34); bed("raum",e(9),T,-36); bed("strudel",e(6),w(7,"steckst"),-27); bed("wind",w(7,"steckst"),e(8),-26)
for a in [w(0,"zieh"),w(0,"und"),e(1),w(1,"ich"),e(2),w(2,"rohr"),w(2,"vier"),w(2,"600"),e(3),e(4),w(4,"ich"),e(5),w(5,"zieht"),e(6),e(7),w(7,"steckst"),e(8),w(8,"klaut"),e(9),w(9,"in"),e(10),e(11)]: put("whoosh",a-.12,-20,.6)
put("splash",.0,-9,1.4); put("boom",.0,-9); put(PA,.05,-19,1.5); put(KN,.1,-17,1.6); blubb(.1,w(0,"zieh"),-17)
put("gummi",w(0,"zieh")+.1,-12,.9); put("knarz",w(0,"zieh")+.05,-17,.9,1.2); blubb(w(0,"zieh"),w(0,"und"),-19)
put("poempel",w(0,"und")-.1,-9,.6); put("kasse",w(0,"150"),-8); put("kasse",w(0,"150")+.28,-12,None,1.12); tropf(w(0,"und"),e(1),-21)
put("splash",e(1)-.02,-5,1.5); put("boom",e(1),-4); put("beben",e(1),-17,.9); put(KN,e(1)+.05,-13,1.0,.8); put("stampf",w(1,"ich"),-7); put("boom",w(1,"dusche"),-10); tropf(w(1,"ich"),e(2),-19)
put("motor",e(2),-15,1.1,1.1); put("horn",e(2)+.38,-16,.3,1.1); put("schiebe",w(2,"rohr")-.05,-14,1.0,1.8); put("pop",w(2,"rohr"),-13)
for i in range(4): put("plopp",w(2,"vier")-.02+i*.16,-7,None,.8+i*.14); put("stampf",w(2,"vier")+.08+i*.16,-14,.25,1.2); put(KN,w(2,"vier")+.12+i*.16,-24,.35,1.5+i*.12)
for i in range(3): put("kasse",w(2,"600")+i*.24,-7-i*3,None,1+i*.12)
for i in range(8): put("pop",w(3,"wachsen")-.05+i*.1,-15,None,.8+i*.13)
put("gummi",w(3,"wachsen"),-15,.9,1.5); put("plopp",w(3,"nach"),-11)
put("schnee" if 0 else "poempel",e(4)+.05,-13,.5,1.2); tropf(e(4),w(4,"ich"),-17); put("jubel",w(4,"ich"),-23,1.2); put("pop",w(4,"liebe"),-13); put("pop",w(4,"liebe")+.15,-15,None,1.3)
put("knarz",e(5)+.1,-18,1.0,1.1); blubb(e(5),w(5,"zieht"),-20); put("gummi",w(5,"zieht")-.1,-7,.8,.8); put("boom",w(5,"zieht")-.08,-6); put("splash",w(5,"zieht"),-12,.8); put("scratch",w(5,"zieht")-.1,-12)
put(KN,e(6)+.3,-18,1.0,.7); tropf(e(6),e(7),-20)
put(FL,e(7),-8,1.6); put("pfeife",e(7)+.05,-13,.55); put("plopp",w(7,"steckst")-.05,-4,None,.6); put("boom",w(7,"steckst"),-7); put("knarz",w(7,"selbst"),-14,.9,.9); tropf(w(7,"steckst"),e(8),-16)
put("stampf",e(8)+.1,-11); put("plopp",w(8,"mütze")+.02,-6,None,.9); put("jubel",w(8,"auf"),-25,.8); put("scratch",w(8,"klaut")-.06,-9)
for i in range(6): put("schritt",w(8,"klaut")+.05+i*.24,-12,.2,.75)
put("klingel",e(9)-.22,-8); put("tuer",e(9)+.02,-15,.6); put("stampf",w(9,"in"),-10); put("plopp",w(9,"in")+.15,-9,None,.8); blubb(w(9,"ihrem"),e(10),-22)
put("splash",e(10),-13,.8); put("boom",w(10,"nicht"),-11); blubb(e(10),e(11),-18); put("klopf",w(10,"ich"),-14,.5)
put(KN,e(11),-18,1.0,.8); put("stampf",e(11)+.05,-10); z=en(11)-.12; put("gummi",z,-8,.5,1.1); put("plopp",z+.18,-3,None,.55); put("boom",z+.2,-6)
en_=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.45*np.clip(en_/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
