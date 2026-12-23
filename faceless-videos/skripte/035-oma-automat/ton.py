"""Ton-Mix ohne Musik: Stimmen + Effekte. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
s=open(__file__.replace("035-oma-automat","034-eiswuerfel-pinguine")).read()
exec(s[:s.index('bed("raum",0')])   # Werkzeuge load/put/bed/w/e aus Folge 034
rng=np.random.default_rng(3)
bed("raum",0,e(7),-34); bed("wind",e(14),e(16),-26); bed("raum",e(7),T,-36)
H=w(0,"deine")-.1                                          # Spirale dreht, Oma fällt, Klappe spuckt sie aus
put("motor",0,-19,H+.5); put("whoosh",H+.3,-12,.5); put("boom",H+.6,-7); put("plopp",H+.72,-6); put("crack",H+.7,-18)
for a in [w(0,"20"),w(0,"wie"),e(1),w(1,"also"),e(3),w(3,"tröstet")-.4,w(3,"und"),e(5),w(5,"100"),e(6),e(8),e(9),e(11),e(12),e(13),e(14),w(14,"hundert"),w(14,"und"),e(15),w(16,"schreib"),w(16,"sonst")]: put("whoosh",a-.12,-18,.6)
for a in [w(0,"20"),w(1,"keine"),w(3,"satt"),w(5,"ausgebucht"),w(5,"fünf"),w(9,"hä"),w(13,"fünfzig"),w(15,"zum"),w(16,"schreib")]: put("pop",a,-14)
put("kasse",w(0,"20"),-13); put("kasse",w(5,"100"),-10); put("jubel",w(5,"100"),-19,2.2)
K=w(2,"bitte")+.25; put("kasse",w(2,"einmal"),-17); put("motor",K-.2,-19,.6); put("boom",K+.68,-9); put("plopp",K+.75,-8); put("jubel",K+.8,-20,1.2)
for i in range(5): put("plopp",w(3,"und")+.12+i*.22,-15,.5,1+i*.08)
put("boom",w(4,"iss"),-9)
put("aus",w(6,"leer")-.05,-11,1.2); put("scratch",e(6),-17)
put("boom",w(8,"ich")-.05,-9); put("kasse",w(8,"chef"),-15); put("boom",w(10,"dich"),-5)
x=e(11)
while x<w(11,"automaten"): put("klopf",x,-13,.3); x+=.48
put("mauer",w(11,"stopft"),-13,1.2); put("plopp",w(11,"automaten"),-6); put("boom",w(11,"automaten")+.12,-7)
put("glas",w(12,"lass"),-22,.4); put("klopf",w(12,"lass"),-12,1); put("aus",w(13,"nix"),-15,1)
put("mauer",e(14),-13,2); x=e(14)
while x<e(15)-.1: put("stampf",x,-9 if x<w(14,"und") else -12); x+=.33
put("jubel",w(14,"hundert"),-16,2.4); put("boom",w(14,"hundert"),-5)
put("glas",w(15,"nehm"),-20,.3,1.4); put("motor",w(15,"aber"),-19,1); put("stopp",L[15]["start"]+L[15]["dur"]-.02,-8)
put("boom",w(16,"sonst"),-10); put("plopp",w(16,"dich",2),-8)
en=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.35*np.clip(en/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
