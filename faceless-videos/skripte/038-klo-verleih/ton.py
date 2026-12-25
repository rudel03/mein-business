"""Ton-Mix ohne Musik: Stimmen + Effekte. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
s=open(__file__.replace("038-klo-verleih","034-eiswuerfel-pinguine")).read()
exec(s[:s.index('bed("raum",0')])   # Werkzeuge load/put/bed/w/e aus Folge 034
def cut(n,a,b): x=load(n)[int(a*SR):int(b*SR)].copy(); f=min(len(x)//4,1200); x[-f:]*=np.linspace(1,0,f); return x/max(1e-6,np.abs(x).max())
KI=cut("kipp",.2,1.1); SP=cut("splash",.75,2.3); FL=cut("flush",0,4.5); P1=cut("poempel",0,.6); P2=cut("poempel",3.6,5.1); P3=cut("poempel",14.6,16.2); BE=cut("bell",0,1.4); ST=cut("strudel",2.4,8.4); TU=cut("tuer",.3,1.5); SCH=cut("schritt",0,.9); TK=cut("tklapp",0,.35); SA=cut("saug",0,1.6)
ziehst2=w(11,"ziehst",2); plopp=w(11,"und",2)+.3; kas=w(0,"und"); ho=w(9,"verficktes")-.3; di=w(13,"direkt"); ri=w(13,"riesige")
bed("festival",0,e(3),-31); bed("bau",e(3),e(4),-27); bed("festival",e(4),e(6),-30); bed("bau",e(6),e(8),-31); bed("festival",e(8),ho,-31); bed("raum",ho,e(13),-36); bed("raum",di,e(16),-36); bed("festival",w(16,"schreib"),T,-33)
put(TU,0,-12,.5,1.3); put("whoosh",.12,-10,.5); put(KI,.47,-3); put("boom",.48,-6); put(SP,.5,-5); put(KI,.72,-13,None,1.2)                                  # Hook
for a in [kas,e(1),e(2),e(3),w(3,"das"),w(3,"also"),e(4),e(5),w(5,"warum"),e(6),w(6,"absaugen"),w(6,"und"),e(7),e(8),w(8,"und"),e(9),ho,e(10),e(11),e(12),e(13),di,e(14),e(15),w(15,"und"),e(16),w(16,"schreib"),w(16,"sonst")]: put("whoosh",a-.12,-18,.6)
for a in [w(0,"kassierst"),w(2,"2000"),w(3,"gesetz"),w(3,"100"),w(4,"einziges"),w(5,"fünfzig"),w(5,"warum"),w(6,"du"),w(8,"zwölf"),w(8,"keiner"),w(10,"zimmer"),w(14,"dunkel"),w(16,"wer")]: put("pop",a,-14)
put("kasse",w(0,"kassierst"),-12); put(P1,e(1),-12); put(cut("splash",1.2,2.4),e(1)+.1,-17)
put(TK,w(2,"neu"),-11); put("boom",w(2,"2000"),-12)                                                                                                         # Preis
put("boom",w(3,"das")+.05,-9); put("kasse",w(3,"100"),-11); put("kasse",w(3,"monat"),-15,None,1.1)                                                           # Baustelle
put("jubel",e(4),-17,2.2); put("kasse",w(4,"wochenende"),-12)
for i in range(14): put(TK,e(5)+.1+i*.065,-12-(i%3),None,.8+(i%5)*.08)
for i in range(4): put("boom",e(5)+.2+i*.22,-18,.4)
put("kasse",w(5,"5000"),-9); put("scratch",w(5,"warum")-.1,-15)
put("whoosh",e(6),-9,.6,.6); put(TK,e(6)+.55,-9,None,.7)                                                                                                     # Saugwagen
put(SA,w(6,"absaugen")-.1,-7); put(SA,w(6,"und")+.05,-8,1.3,.9); put("plopp",w(6,"du")+.35,-10,None,.7); put("plopp",e(7)-.02,-12,None,1.1)
for i in range(6): put(TK,e(8)+.35+i*.33,-13,None,1.15); put("plopp",e(8)+.5+i*.33,-17,None,1+i*.06)
put("aus",w(8,"keiner")-.05,-16,1.1); put(TU,e(9)+.05,-10,.5,.85); put("boom",ho,-8); put(BE,w(9,"hotel"),-13)
put(BE,e(10)+.05,-9); put(BE,e(10)+.4,-12); put("pop",w(10,"zimmer")+.05,-16)
for a,r in [(e(11)+.2,1),(w(11,"ziehst")+.1,1.1),(ziehst2+.05,.9)]: put(P2,a,-11,.5,r)
put("plopp",plopp-.03,-2,None,.6); put("boom",plopp,-6); put(P3,plopp+.05,-10); put(SP,plopp+.08,-7)
put(SP,e(12)+.1,-13); put(FL,e(13)-.1,-6,2.0); bed("strudel",e(12),di,-19)
put("pfeife",di-.02,-14,max(.3,ri-di)); put(SP,ri-.05,-5); put("boom",ri,-9)
put(SCH,e(14)+.1,-10); put(SCH,e(14)+.85,-7)
put(SCH,e(15),-5); put(SCH,e(15)+.75,-5,None,.9); put("boom",w(15,"hinsetzt"),-6); put(TU,w(15,"und"),-15,.8,.7); put("scratch",e(16)-.08,-15); put("stopp",e(16)-.02,-9)
put(TU,w(16,"sonst")+.1,-13,None,.7); put("wind",w(16,"sonst"),-20,1.2); put("boom",L[16]["start"]+L[16]["dur"]-.02,-9)
en=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.4*np.clip(en/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
