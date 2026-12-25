"""Ton-Mix ohne Musik: Stimmen + Effekte. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
s=open(__file__.replace("040-wutraum","034-eiswuerfel-pinguine")).read()
exec(s[:s.index('bed("raum",0')])   # Werkzeuge load/put/bed/w/e aus Folge 034
def cut(n,a,b): x=load(n)[int(a*SR):int(b*SR)].copy(); f=min(len(x)//4,1200); x[-f:]*=np.linspace(1,0,f); return x/max(1e-6,np.abs(x).max())
en=lambda i:L[i]["start"]+L[i]["dur"]
s0=lambda i:L[i]["start"]
TE=[cut("teller",0,1.2),cut("teller",2.0,3.2),cut("teller",5.6,6.8),cut("teller",9.8,10.8)]; SM=cut("smash",0,1.9); GH=cut("glasham",.28,1.9); BL=[cut("blech",0,1.8),cut("blech",3.4,5.4),cut("blech",6.3,8.3)]
MO=[cut("moebel",0,1.1),cut("moebel",2.4,3.5),cut("moebel",4.6,5.9),cut("moebel",6.9,8.0)]; WA=cut("wand",6.6,10.2); WB=cut("wand",1.0,4.6); BE=cut("beben",5.4,9.4); SI=cut("sirene",.2,3.4); AU=cut("auto",0,1.6); AV=cut("auto",16.0,18.4); PL=[cut("planke",.05+1.0*i if i else .1,.7+1.0*i if i else .7) for i in (0,1,2)]
def hau(t,n=0,db=-8,holz=True): # ein Hammerschlag: Aufprall + Splittern
    put("stampf",t,db-1); put([GH,SM,BL[0],TE[0]][n%4],t,db-3,None,1+.06*(n%3)); 
    if holz: put(MO[n%4],t,db-5)
bed("raum",0,e(18),-38); bed("raum",e(18),e(23),-36); bed("wind",e(27),e(29),-24); bed("wind",e(29),en(32),-29)
# Hook + Stirb
for i,q in enumerate([.32,.82,1.32]): hau(q,i,-5-i*2); put("whoosh",q-.22,-16,.35)
put("boom",.32,-8); put("kasse",w(0,"fürs")-.02,-11); put("jubel",w(0,"fürs"),-24,1.2)
for i,q in enumerate([.22,.78,1.34]): hau(e(1)+q,i+1,-9-i*2)
for a in [w(0,"fürs"),e(2),w(2,"und"),e(3),w(3,"die"),w(3,"und",2),e(4),w(4,"für"),e(5),w(5,"ein"),w(5,"kranken"),w(5,"oder"),e(7),e(9),w(9,"da"),e(11),e(12),w(12,"und"),e(13),w(13,"und"),e(15),w(15,"sie"),e(16),e(18),w(18,"nach",2),e(20),w(20,"zack"),w(20,"zack",2),w(20,"zack",3),e(22),w(22,"aber"),w(22,"und"),e(24),w(24,"und"),e(25),w(25,"und"),e(26),w(26,"nur"),e(27),e(29),e(30),e(31),e(32),w(32,"schreib"),w(32,"sonst")]: put("whoosh",a-.12,-21,.6)
for a in [w(3,"helm"),w(4,"117"),w(5,"siebzig"),w(5,"erzieher"),w(7,"frisch"),w(9,"firmen"),w(11,"team"),w(12,"glücklich"),w(13,"zehn"),w(15,"oma"),w(18,"zwei"),w(22,"polizei"),w(24,"sauer"),w(26,"du"),w(29,"foto"),w(31,"du"),w(32,"was")]: put("pop",a-.03,-15)
put("kasse",w(2,"geiles"),-13); put("jubel",w(2,"richtig"),-21,1.6)
for i,k in enumerate(["fernseher","teller","wasch"]): put("stampf",w(3,k)+.05,-9); put(["boom",TE[1],BL[0]][i],w(3,k)+.05,-14,.7)
put("tklapp",w(3,"helm")+.1,-9); put("stampf",w(3,"vorschlag")+.02,-10)
a=w(3,"und",2)
for i in range(4): hau(a+.5+.45*i,i,-10); put(TE[i],a+.65+.45*i,-14); put(MO[i],a+.78+.45*i,-14)
put("kasse",w(4,"117"),-9); put("kasse",w(4,"117")+.28,-14,None,1.15)
for i in range(5): put("plopp",w(4,"für")-.02+i*.1,-15,None,.8+i*.08)
for i in range(3): put("schritt",w(5,"ein")+i*.25,-17,.4)
a=w(5,"kranken")
for i in range(4): put("stampf",a+.45+.5*i,-10); put([BL[0],BL[1],TE[2],BL[2]][i],a+.45+.5*i,[-13,-10,-16,-16][i],1.0)
for i,q in enumerate([.35,.9,1.4]): put(PL[i],e(6)+q,-7); put(MO[i],e(6)+q,-13)
put("pfeife",e(6)+.35,-24,.4,1.4)
hau(w(8,"kevin")+.02,1,-5); put("boom",w(8,"kevin")+.02,-10); hau(w(8,"kevin")+.5,3,-13)
a=w(9,"da")
for i in range(7):
    if a+.3+.54*i<e(10): put(PL[i%3],a+.3+.54*i,-13); put(BL[0],a+.48+.54*i,-19,.5,1.2); put("stampf",a+.66+.54*i,-15)
for i,q in enumerate([.4,1.0,1.6]): put("stampf",e(10)+q,-8); put([MO[1],BL[1],TE[1]][i],e(10)+q,[-12,-9,-15][i],1.3)
put("jubel",e(11),-14,1.9); put("jubel",e(12),-20,1.8); put("klingel",w(12,"die")+.1,-17,.8); put("klingel",w(12,"die")+.7,-19,.8,1.15)
for i in range(5): put("tklapp",e(13)+.05+i*.13,-14,None,.8+i*.07)
put("kasse",w(13,"1170"),-8); put("kasse",w(13,"1170")+.24,-13,None,1.12); a=w(13,"und")
for i in range(5):
    if a+.5+.55*i<e(14): hau(a+.5+.55*i,i,-15,False)
put("jubel",w(13,"und"),-20,2.0); put("kasse",e(14)+.1,-15); put("jubel",e(14),-18,1.8)
# Oma kommt
for i in range(6): put("stampf",e(15)+.15+i*.45,-13+min(i,3),.5,.8)
put("knarz",e(15)-.05,-15,1.0); put("boom",w(15,"oma"),-12); put("scratch",e(16)-.06,-18); put("knurr",e(16)+.3,-25,1.4); put("stampf",w(17,"hammer")-.15,-7); put("boom",w(17,"hammer")-.13,-10)
for i in range(9):
    if e(18)+.3+.3*i<w(18,"nach",2): hau(e(18)+.3+.3*i,i,-10)
q=w(18,"fehlt")-.1; put(WA,q,-6); put("boom",q,-5); put("mauer",q,-9,2.2); put("stampf",q,-6)
for i in range(8): put("stampf",e(20)+.1+i*.24,-16,.25,1.2)
for k,d in [("supermarkt",.12),("rathaus",.12),("finanzamt",.1)]: q=w(20,k)-d; put("boom",q,-7); put([SM,WB,WA][["supermarkt","rathaus","finanzamt"].index(k)],q,-8,1.7); put("stampf",q,-5); put("mauer",q+.05,-13,1.2)
put("jubel",e(21),-13,1.8); put("horn",e(21)+.1,-22,1.0)
bed("sirene",e(22)+0,w(22,"aber"),-21); put("motor",e(22),-19,1.2); put("scratch",e(22)+.5,-12); put("whoosh",w(22,"schnappt"),-12,.6,.8); put(SI,w(22,"aber"),-24,1.6,.9)
q=w(22,"hammer")
for i,d in enumerate([-.15,.45,1.0]): 
    if q+d<e(23): put([AU,BL[2],BL[0]][i],q+d,-7-i*2); put("stampf",q+d,-6)
put(AU,e(23)+.22,-10); put("stampf",e(23)+.22,-7); put("klirr",e(23)+.7,-18,.9)
put("wind",e(24),-19,2.2); put("boom",w(24,"weg"),-13); put("schnee",w(24,"und"),-24,.8); put("knurr",w(24,"sauer")-.3,-18,1.4)
q=w(25,"boden")+.05; put("whoosh",q-.5,-10,.6,.7); put("boom",q,-3); put(WA,q,-6); put("crack",q+.05,-9); put(BE,q+.1,-12,2.2)
q=w(25,"bricht")+.05; put("crack",q,-4); put("crack",q+.16,-9,None,.8); put("boom",q,-3); put(WB,q+.05,-7); put(BE,q-.9,-13,2.6)
put("plopp",w(26,"und",1)+.2,-16); put("scratch",e(27)-.05,-20); put("boom",e(28)+.05,-13)
put("schiebe",w(29,"foto")-.25,-18,.5,1.3); put("whoosh",w(29,"hält"),-14,.4); put("boom",w(29,"nase"),-13)
a=e(30); [put("stampf",a+.2+i*.42,-17,.3,.9) for i in range(4)]
q=w(31,"und"); [put("tklapp",q+i*.32,-21+i,None,1+i*.05) for i in range(6) if q+i*.32<en(31)]; put("knarz",q,-19,1.4,.9)
put("scratch",e(32)-.08,-12); put("stopp",e(32)-.02,-8); put("boom",w(32,"was"),-11); put("klingel",w(32,"sonst")+.1,-13,1.0); put("klopf",w(32,"morgen"),-8,.9); put("boom",en(32)-.02,-8)
en_=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.45*np.clip(en_/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
