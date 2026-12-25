"""Ton-Mix ohne Musik: Stimmen + Effekte. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
s=open(__file__.replace("041-laeuse-salon","034-eiswuerfel-pinguine")).read()
exec(s[:s.index('bed("raum",0')])   # Werkzeuge load/put/bed/w/e aus Folge 034
def cut(n,a,b): x=load(n)[int(a*SR):int(b*SR)].copy(); f=min(len(x)//4,1200); x[-f:]*=np.linspace(1,0,f); return x/max(1e-6,np.abs(x).max())
KI=cut("kinder",2,6); PA=cut("panik",.3,3.2); FO=cut("saug",.5,3.5); HO=cut("horn",0,.45); GL=cut("glitsch",0,1.0); rng=np.random.default_rng(5)
en=lambda i:L[i]["start"]+L[i]["dur"]
def krabbel(a,b,db): # viele kleine Beinchen
    q=a
    while q<b: put("tklapp",q,db+rng.uniform(-4,0),.06,1.9+rng.uniform(0,1.1)); q+=rng.uniform(.035,.09)
bed("raum",0,w(8,"mit"),-37); bed("wind",w(8,"mit"),e(10),-33); bed("raum",e(10),e(11),-37); bed("raum",e(12),e(13),-37); bed("wind",e(13),w(13,"und"),-33); bed("raum",w(13,"und"),e(15),-37); bed("raum",e(16),T,-37)
krabbel(0,w(0,"und"),-17); put(GL,.05,-14); put("boom",.05,-12); put("scratch",w(0,"200")-.1,-22)
for a in [w(0,"und"),e(1),e(2),w(2,"zack"),e(3),e(4),w(4,"kämmst"),w(4,"lange"),e(5),w(5,"20"),w(5,"1580"),e(6),e(7),w(7,"zieht"),e(8),w(8,"du"),w(8,"verfickte"),w(8,"mit"),w(8,"und",2),e(9),e(10),e(11),w(11,"du"),e(12),e(13),w(13,"und"),e(14),e(15),e(16),w(16,"schreib"),w(16,"na")]: put("whoosh",a-.12,-20,.6)
for a in [w(0,"200"),w(2,"zettel"),w(4,"sogar"),w(5,"nie"),w(5,"20"),w(7,"haut"),w(12,"miete"),w(16,"null")]: put("pop",a-.03,-14)
put("kasse",w(0,"79"),-9); put("kasse",w(0,"79")+.3,-14,None,1.12); put("klingel",e(1)+.05,-15); put("jubel",w(1,"läuse"),-22,1.2); put("pop",w(1,"läuse")-.05,-13)
put("klopf",w(2,"zack"),-9,.6); put(PA,w(2,"zack"),-15,1.6); 
for i in range(9): put("stampf",w(2,"zack")+.05+i*.14,-13+(i%2),.3,1.1)
put("tuer",e(3)+.02,-11,.7); put("stampf",w(3,"sofort"),-7); put("boom",w(3,"sofort"),-11)
put(FO,e(4),-15,w(4,"kämmst")-e(4)-.05,1.5); krabbel(e(4)+.2,w(4,"kämmst"),-21)
for i in range(7): put("tklapp",w(4,"kämmst")+.06+i*.07,-13,None,.8+i*.12)
put("kasse",w(4,"119"),-9); krabbel(w(4,"lange"),e(5),-23); krabbel(w(5,"läuse"),w(5,"20"),-18); put(KI,w(5,"20"),-20,1.6)
for i in range(5): put("plopp",w(5,"20")+i*.07,-14,None,.9+i*.09)
krabbel(w(5,"20"),w(5,"1580"),-19); put("kasse",w(5,"1580"),-7); put("kasse",w(5,"1580")+.25,-11,None,1.12); put("kasse",w(5,"1580")+.5,-14,None,1.25)
put("jubel",e(6),-19,1.9); put(KI,e(6),-17,1.9); put("pfeife",e(6)+.05,-24,.4,1.5)
put("scratch",e(7),-13); 
for i in range(6): put("schritt",e(7)+.15+i*.17,-17,.14,1.7)
krabbel(w(7,"zieht"),w(7,"mütze"),-15); put("plopp",w(7,"mütze")+.05,-6)
for i in range(9): put("schiebe",e(8)+.12+i*.17,-15,.12,1.8+.2*(i%2))
krabbel(e(8)+.1,w(8,"du"),-20); q=w(8,"da")-.1; put("whoosh",w(8,"mütze"),-13,.6,.8); put("plopp",q,-7,None,.7); put("boom",q+.02,-6)
put("boom",w(8,"verfickte"),-8); put("panik",w(8,"verfickte"),-26,1.0)
a=w(8,"mit")
for i in range(9): put("stampf",a+i*.06,-14,.25,.8+i*.07); put("plopp",a+.03+i*.06,-15,None,.7+i*.1)
a=w(8,"und",2)
for i,(d,r) in enumerate([(0,1.7),(.22,2.1),(.4,1.5),(.62,1.9),(.85,2.3)]): put(HO,a+d,-14-i%2,None,r)
put("motor",a,-23,1.0,1.4)
put("stampf",w(9,"lausanne"),-9); put("boom",e(9)+.2,-10); put("jubel",e(9),-13,2.0,1.35)
put("boom",w(10,"runter"),-12); put("whoosh",w(10,"kopf"),-12,.5)
put("stampf",w(11,"nö"),-8); 
for i in range(5): put("plopp",e(11)+.1+i*.05,-15,None,1+i*.08)
put("knurr",w(11,"wir"),-27,1.0,1.6); put("jubel",w(11,"du"),-15,1.9,1.35); put("boom",w(11,"planet"),-9)
put("schiebe",e(12)+.05,-16,.7,1.2); put("kasse",w(12,"miete"),-10); put("scratch",w(12,"kopf")-.1,-14)
bed("sirene",e(13),w(13,"und"),-27); put("boom",w(13,"roten"),-8); put("knarz",w(13,"kabel")-.1,-15,1.1,1.3)
for i in range(6): put("pop",w(13,"kabel")+i*.2,-19,None,1.4+i*.05)
put("boom",e(14),-10); bed("sirene",e(15),e(16),-23)
put("stampf",w(15,"drei"),-7); put("boom",w(15,"drei"),-9); put("whoosh",w(15,"zwei")-.1,-9,.5,.7); put("boom",w(15,"zwei"),-6); put("pfeife",w(15,"zwei")+.1,-17,max(.2,e(16)-w(15,"zwei")-.15))
put("scratch",e(16)-.04,-7); put("stopp",e(16),-7)
put("plopp",w(16,"schreib")+.05,-13); a=w(16,"na"); put("stampf",a+.2,-10); put(GL,a,-10); krabbel(a-.05,T-.1,-13); put("boom",en(16)-.05,-9)
en_=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.45*np.clip(en_/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
