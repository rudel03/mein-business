# Tonmischung Langvideo 001: Stimme + Filmmusik in Einzelstuecken + Klang des Ortes + wenige Ereignis-Geraeusche. Alle Zeiten = fertiger Film.
import numpy as np, subprocess, json, sys
from film import ENDE,NEU,w as walt
Z=lambda x,d=0:NEU(x+d)   # Bildzeit aus dem Schnittplan (alte Aufnahme) -> fertiger Film
WEG,LEER,SPI,TUCH,CHIP=Z(walt(86),.12)+.04,Z(walt(271),.02)+.04,Z(walt(278),-.12)+.03,Z(walt(146)),Z(20.75)
SR=44100; N=int(ENDE*SR)+1; W=json.load(open('voice/worte.json'))
def t(s,ende=False):   # Zeit eines Wortes: erstes (bzw. Ende des letzten) Wort einer eindeutigen Wortfolge
    n=s.split(); c=[i for i in range(len(W)) if [q[0] for q in W[i:i+len(n)]]==n]; assert len(c)==1,(s,c); return W[c[0]+len(n)-1][2] if ende else W[c[0]][1]
def lade(f,a=0,d=None):
    r=subprocess.run(['ffmpeg','-v','error','-ss',str(a)]+(['-t',str(d)] if d else [])+['-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,'<f4').reshape(-1,2).astype(float).copy()
rms=lambda x:np.sqrt((x**2).mean()); db=lambda d:10**(d/20)
def spur(): return np.zeros((N,2))
def leg(S,x,a,pegel,fi=.01,fo=.08,peak=False,bis=None):   # bis = harter Schluss zur Filmzeit
    if bis is not None: x=x[:max(0,int((bis-a)*SR))]
    x=x*db(pegel)/max(np.abs(x).max() if peak else 1,1e-6); f,g=int(fi*SR),min(len(x),int(fo*SR))
    if f: x[:f]*=np.linspace(0,1,f)[:,None]
    if g: x[-g:]*=np.linspace(1,0,g)[:,None]
    i=int(a*SR); n=min(len(x),N-i); S[i:i+n]+=x[:n]
def laut(x): # Lautheit einer Datei: mittlere Leistung der lauteren Haelfte
    h=np.array([rms(x[i:i+SR//2]) for i in range(0,len(x)-SR//2,SR//2)]); return np.sqrt((np.sort(h)[len(h)//2:]**2).mean())
V=spur(); leg(V,lade('voice/marcel.wav'),0,0,.001,.01); V*=db(-23)/laut(V)
# --- Musik: M(Datei, Start, Pegel, Ende hart?, Ausklang)
Mu=spur()
def M(f,a,p,bis=None,fi=.02,fo=.06,ab=0,von=0):   # von = Anfangspegel (dB) gegenueber p: gleichmaessig lauter werden bis zum Schluss
    x=lade(f'musik/{f}.mp3',ab); x=x/laut(x); x=x if bis is None else x[:int((bis-a)*SR)]
    if von: x=x*db(np.linspace(von,0,len(x)))[:,None]
    leg(Mu,x,a,p-23,fi,fo,bis=bis)
kerl=17.41                                             # Schnitt auf den Mann mit den Chips
M('a_sonnig_1',0.0,0,kerl,von=-8)                      # Wohnzimmer: warm und hell, wird lauter bis zum Schnitt, dann Stille: „Moment mal!“
M('c_sonnig_2',22.22,0,t('prüfen es,',True)+.18,von=-5,ab=.6)   # „Klingt ausgedacht?“ bis „pruefen es“, dann Stille: „und es ist echt!“
M('d1',t('Es gehört ins')-.75,5); M('d2',t('ist es verschwunden.')-3.5,3,WEG,fi=.4,fo=.03)   # Bernsteinzimmer, reisst mit dem Zimmer ab
M('e',t('Geheimdienste')-.12,0,t('der einfach nur')-.02)     # Schatzsucher, Musik stoppt vor „der einfach nur ferngesehen hat“
M('f',t('Und der Rest?')-.1,-1,t('Du bekommst')-.1,fo=.8)
M('g',t('ärgern wirst.',True)-9.75,1)                  # sieben Hinweise, Schlusston nach „aergern wirst“
M('h',t('selbst.')-.2,0,fo=1.5)                        # vier Bilder
M('i1',t('Der Vater')-1.2,0,t('und danach war')-.02,fo=.05); M('i2',t('und danach war')+.05,-7,t('Andere')-.15,fo=1.2)   # Kolonne; nach dem Luftangriff ganz allein
M('j',t('Andere')-.1,0,t('Nur kam')-.03)              # Andenken und Geld, Stopp vor „Nur kam statt des Kaeufers die Polizei“
M('k',LEER-12.9,2,LEER,fo=.02)          # Zeitschrift, reisst ab, als das Bild verschwindet
M('i_warm_1',137.84,-1,t('Aber es hat')+.1,fi=.4,fo=.6)   # das Bild weiss nichts vom Ende
M('l',t('Aber es hat')-.35,1,ab=7.3,fi=.3,fo=2.0)   # drei Geschwister, bleibt offen
# --- Klang des Ortes
At=spur()
def A(f,a,b,p,ab=0,fi=.35,fo=.5): x=lade(f'sfx/{f}.mp3',ab,b-a); leg(At,x/max(laut(x),1e-6),a,p-23,fi,fo)
fern=t('Fünf Jahre')-.2; irg=t('Irgendwann')-.2
A('uhr',0,4.2,-20,5); A('voegel',3.9,irg+.3,-19,8); A('dachboden',irg,fern+.2,-15,3); A('uhr',fern,t('Klingt')-.1,-21,20); A('tvrauschen',fern,t('Klingt')-.2,-27,1)
A('uhr',t('Klingt')-.1,26.3,-24,40); A('halle',33.6,46.0,-20,5,fo=.3); A('wind',WEG,45.7,-17,12,fi=.5,fo=.3)
A('uhr',51.2,56.0,-22,50); A('uhr',t('Und der Rest?')+.4,t('Du bekommst')-.05,-15,60,fi=.8,fo=.05)
A('museum',77.6,t('Genau dieses')-.1,-19,10); A('uhr',t('Genau dieses')-.2,91.7,-22,70)
A('wind',91.5,105.4,-14,30); A('laster',91.6,t('und danach war')-.1,-17,4,fo=.3); A('laster',t('und danach war')-.05,105.4,-19,8)
A('halle',0,ENDE-.02,-30,0,fi=.5,fo=1.0); A('halle',t('Nur kam')-.1,119.3,-23,60); A('halle',t('Geschrieben')-.1,t('Eins von vier')-.1,-20,40); A('museum',t('Eins von vier')-.2,137.7,-21,40); A('wind',137.7,t('Es weiß')-.1,-18,50); A('museum',t('Aber es hat')-.2,ENDE-.02,-22,70,fo=1.5)
# --- Ereignisse (Spitzenpegel)
Fx=spur()
def F(f,a,p,ab=0,d=None,fi=.003,fo=.08): leg(Fx,lade(f'sfx/{f}.mp3',ab,d),a,p,fi,fo,peak=True)
for s in (irg+.14,33.8,51.21,65.91,77.71,137.84): F('wusch',s-.35,-26,fo=.1)     # nur grosse Ortswechsel
F('tvknopf',fern+.25,-20); F('glitzer',16.67,-24,0,2.6,fo=.9); F('chip',CHIP,-18,0,.45,fo=.12)
F('becken',35.75-3.15,-24,fo=.02); F('bumm',35.75,-17,fo=.6); F('glitzer',36.0,-22,0,2.8,fo=1.0)
F('plopp',WEG,-9)
F('schaufel',Z(walt(114))-.08,-15); F('wasser',Z(walt(115)),-17,0,1.0,.03,.4); F('streichholz',Z(walt(117),-.15),-17,fo=.3)
F('reissen',66.05,-20,0,1.5,.02,.4); F('tuch',TUCH-.78,-13); F('plopp',TUCH+.05,-16)
for i in (158,159,160,163): F('licht',Z(walt(i)),-21,0,1.6,.002,1.0)
F('flugzeug',Z(walt(199))+.25-6.2,-19,4,9.0,3.0,1.6); F('bumm',t('und danach war')-.02,-20,fo=.6)
F('koffer',t('zweieinhalb')-.15,-18); F('klingel',t('Käufers')-.35,-21,0,2.6,0,1.0); F('plopp',117.02,-13)
F('blaettern',t('Dass dieses')-1.35,-17); F('plopp',LEER,-10); F('glitzer',SPI+.05,-17,0,2.8,fo=1.2); F('plopp',SPI,-16)
# --- Ducking: unter der Stimme leise, in den Pausen auf
e=np.abs(V).max(1); H=int(.02*SR); q=np.array([e[i:i+H].max() for i in range(0,N,H)]); an=(q>db(-41)).astype(float); K=len(an)
z=np.copy(an); [z.__setitem__(slice(max(0,i-6),min(K,i+13)),1) for i in np.flatnonzero(an)]      # 0,12 s vorher, 0,26 s nachher noch leise
g=np.zeros(K); v=1.0
for i in range(K): v+= (z[i]-v)*(.22 if z[i]>v else .06); g[i]=v
G=np.interp(np.arange(N),np.arange(K)*H,g)[:,None]
SM,PM=float(sys.argv[1]) if len(sys.argv)>1 else -17.5,-7.5            # Musik unter Stimme / in Pausen (dB zur Stimme)
SA,PA=-4,3                                             # Ort: Aenderung unter Stimme / in Pausen
mus=Mu*db(SM*G+PM*(1-G)); ort=At*db(SA*G+PA*(1-G)); eff=Fx*db(-6)*db(-1.5*G)
mix=V+mus+ort+eff
for n,x in (('mix',mix),('nurmusik',mus+ort+eff)): x.astype('<f4').tofile(n+'.f32')
L=subprocess.run(['ffmpeg','-hide_banner','-f','f32le','-ar',str(SR),'-ac','2','-i','mix.f32','-af','loudnorm=I=-14:TP=-1.3:LRA=14:print_format=json','-f','null','-'],capture_output=True,text=True).stderr; J=json.loads(L[L.rindex('{'):])
gain=-14-float(J['input_i']); print('Eingang',J['input_i'],'LUFS, Spitze',J['input_tp'],'-> +%.1f dB'%gain)
f=f'volume={gain}dB,alimiter=limit=0.84:attack=3:release=60:level=disabled'
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','mix.f32','-af',f,'-ar','48000','mix.wav'])
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','nurmusik.f32','-af',f'volume={gain}dB','-ar','48000','nurmusik.wav'])
if __name__=='__main__':
    sp=G[:,0]>.95; r=lambda x,m:20*np.log10(rms(x[m])+1e-9); print('Musik unter Stimme: %.1f dB unter der Stimme · in Pausen: %.1f dB · Pausenanteil %.0f %%'%(r(mus,sp)-r(V,sp),r(mus,~sp)-r(V,sp),100*(~sp).mean()))
    print(' '.join(f"{i}:{20*np.log10(rms((mus+ort+eff)[i*SR:(i+1)*SR])+1e-9)-20*np.log10(rms(V[sp])):.0f}" for i in range(int(ENDE))))
