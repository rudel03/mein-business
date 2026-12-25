"""Ton-Mix ohne Musik: Stimmen + Effekte. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
s=open(__file__.replace("039-huehner-mieten","034-eiswuerfel-pinguine")).read()
exec(s[:s.index('bed("raum",0')])   # Werkzeuge load/put/bed/w/e aus Folge 034
def cut(n,a,b): x=load(n)[int(a*SR):int(b*SR)].copy(); f=min(len(x)//4,1200); x[-f:]*=np.linspace(1,0,f); return x/max(1e-6,np.abs(x).max())
G1=cut("henne",1.6,2.3); G2=cut("henne",4.6,5.9); G3=cut("henne",0,.9); PA=cut("panik",5.8,6.9); PB=cut("panik",2.1,3.0); HA=cut("hahn",0,2.6); EB=cut("eibruch",0,.9); EC=cut("eibruch",1.0,2.7); RI=cut("riese",.05,1.0); KN=cut("knurr",1.1,2.6); SB=cut("schiebe",0,2.0); HO=cut("holz",0,.9); HP=cut("holz",5.2,6.9); JU=cut("kinder",13.6,15.6); PZ=cut("knarz",0,1.2)
en=lambda i:L[i]["start"]+L[i]["dur"]
s0=lambda i:L[i]["start"]
bed("henne",e(2),e(3),-34); bed("festival",0,e(2),-36); bed("kinder",e(5),e(7),-31); bed("raum",e(17),e(21),-37); bed("wind",w(12,"aber"),e(13),-22); bed("wind",e(25),e(26),-26); bed("wind",e(32),e(35),-27)
put(SB,0,-9,.5,1.5); put(PA,.05,-9); put(G2,.55,-13,None,1.1); put("whoosh",.02,-11,.5); put("boom",w(0,"zuhälter"),-9)                                    # Hook
for a in [w(0,"aber"),e(1),e(2),w(2,"und"),e(3),w(3,"mit"),w(3,"zwei"),w(3,"dafür"),e(4),w(4,"familien"),w(4,"endlich"),e(5),w(5,"da"),e(6),e(7),w(7,"die"),e(8),e(9),w(9,"und",1),w(9,"und",2),e(10),w(10,"und"),e(11),e(12),w(12,"aber"),e(13),e(14),e(15),e(16),e(17),e(18),e(19),e(20),e(21),w(21,"familie"),w(21,"der"),w(21,"und"),e(22),e(23),w(23,"da",2),e(24),e(25),e(27),e(28),e(29),w(29,"und"),e(31),w(31,"sogar"),e(32),e(33),e(34),w(34,"und"),e(35),w(35,"schreib"),w(35,"sonst")]: put("whoosh",a-.12,-20,.6)
for a in [w(0,"hühner"),w(2,"wirklich"),w(3,"fünf"),w(3,"zwei"),w(4,"fast"),w(4,"familien"),w(5,"kinder"),w(7,"altenheime"),w(10,"zehn"),w(10,"ostern"),w(12,"kein"),w(17,"berta"),w(20,"jetzt"),w(21,"familie"),w(21,"der"),w(21,"erstes"),w(28,"fünf"),w(31,"auto"),w(32,"von"),w(35,"wer")]: put("pop",a-.03,-14)
put(G3,en(1)-.02,-15); put(G1,w(2,"vermieten"),-20); put("kasse",w(2,"geschäft"),-13); put("jubel",w(2,"richtig"),-20,1.6)
for i in range(6): put("tklapp",e(3)+.1+i*.27,-19,None,1.3+.1*(i%2))
for k in ["stall","zaun","futter"]: put(HO if k!="futter" else "tklapp",w(3,k)+.02,-9,.7); put("boom",w(3,k)+.02,-13,.6)
put(G1,w(3,"futter")+.35,-15); put("kasse",w(3,"150"),-9); put("kasse",w(3,"150")+.3,-15,None,1.15)
for i in range(5): put("pop",e(4)+.06+i*.16,-15,None,1+i*.1)
put("tklapp",w(4,"familien")+.5,-19); put("jubel",w(4,"endlich"),-17,1.8); put("whoosh",w(4,"endlich"),-12,.5,1.3); put(G2,w(4,"endlich")+.3,-17)
put(JU,e(5)+.05,-15,1.6); put(PB,w(5,"ei")-1.0,-16); put("plopp",w(5,"ei")-.08,-4); put(PA,w(5,"ei")+.1,-13,.8,1.15)
put(G1,e(7)+.5,-19,None,.9); put("jubel",w(7,"die"),-20,1.8); put(G2,en(7)-.7,-18); put(G1,en(8)+.02,-14,None,.85)
for i,a in enumerate([w(9,"und",1),w(9,"und",2)]): put(PB,a+.05,-14,None,1+.12*i); [put("kasse",a+.25+k*.12,-13-k,None,1+.1*k+.1*i) for k in range(2)]
for i in range(5): put("tklapp",e(10)+.08+i*.13,-13,None,.8+i*.07)
put("kasse",w(10,"1500"),-8); put("kasse",w(10,"1500")+.22,-13,None,1.12); put("jubel",w(10,"1500"),-18,1.8); put("stampf",w(10,"ausgebucht")-.03,-7); put("boom",w(10,"ausgebucht")-.03,-12)
put(HA,e(11)-.05,-13); put("jubel",e(11),-18,2.2); put("scratch",w(12,"aber")-.12,-13); put("aus",w(12,"kein"),-17,1.2)
put(PZ,e(13),-15); put(G3,w(13,"brütet")-.05,-16,None,.75); put("scratch",e(15)-.05,-17); put("pfeife",en(16)-.2,-24,.6)
put("boom",w(17,"berta"),-10); put(G2,w(17,"berta")+.1,-17,None,.8); put("tuer",e(18)-.1,-15,1.0); put(G1,en(18),-13,None,.8)
put("stampf",e(19)+.05,-14); put("boom",e(20)+.25,-9); put("stampf",e(20)+.28,-8); put(G2,en(20)-.1,-14,None,.8)
put("kasse",e(21)+.4,-12); put("jubel",e(21)+.1,-22,1.5); put(PZ,w(21,"familie")+.1,-16); put(G1,w(21,"familie")+.5,-17); put(JU,w(21,"der"),-19,1.4); put(PZ,w(21,"und")+.1,-14,None,1.2); put(PZ,w(21,"legt"),-15,None,1.4); put("plopp",en(21)+.02,-5)
put("jubel",e(22)+.1,-14,1.6); put(HA,e(22)+.2,-20,1.2); put("whoosh",e(23)+.32,-13,.5); put("boom",w(23,"dein"),-9)
for k in ["stall","zaun","futter"]: put(HO if k!="futter" else "tklapp",w(24,k)+.02,-9,.7); put("boom",w(24,k)+.02,-12,.6)
put(KN,e(26)-.1,-11); put("boom",e(26)+.05,-7); put("glas",w(27,"lätzchen")-.1,-16,.8); put(KN,w(27,"lätzchen")+.2,-15,None,1.1); put("klirr",s0(28)+.1,-19,.7)
a=e(29); [put("stampf",a+.2+i*.42,-17,.3,.9) for i in range(int((w(29,"und")-a)/.42))]                                                                      # Herzklopfen
put(PZ,w(29,"und")+.2,-13,None,.9); put(PZ,w(29,"und",2)+.2,-12,None,1.1); put(PZ,w(29,"und",3)-.1,-10,None,1.35)
z=en(29)+.03; put("plopp",z,-1,None,.5); put(HP,z+.02,-5); put("boom",z+.02,-3); put("crack",z+.03,-9); put(RI,z+.12,-7,None,.8)
put("boom",w(31,"auto"),-10); put("glas",w(31,"sogar")+.1,-17,.6); put("klirr",w(31,"sogar")+.55,-11,.9); put(PB,en(31)-.5,-18)
for q in [w(32,"klopft"),en(32)+.02]:
    for d in (0,.28,.56): put(RI,q+d,-6,.35,1.25); put("stampf",q+d,-8,.3)
put(EB,en(32)+.05,-12); put(PA,en(33)-.3,-18)
put(EB,e(34)+.1,-10); put(EC,w(34,"ganz"),-8); put(EC,w(34,"langsam")+.2,-10,None,.85); put("tklapp",w(34,"sitzt")+.1,-20)
put("scratch",e(35)-.08,-14); put("stopp",e(35)-.02,-9); put("boom",w(35,"wer"),-11); put(G2,w(35,"folg"),-19); put(KN,w(35,"sonst")+.2,-15); put("boom",en(35)-.02,-9)
en_=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.4*np.clip(en_/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
