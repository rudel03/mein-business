"""Ton-Mix ohne Musik: Stimmen + Effekte. Aufruf im Arbeitsordner (plan.json, voice.f32, ../sfx/*.wav) -> ton.wav"""
import json,subprocess,numpy as np
SR=48000; P=json.load(open("plan.json")); L=P["lines"]; T=P["total"]; N=int(T*SR); v=np.fromfile("voice.f32",np.float32)[:N]; fx=np.zeros(N+SR*12,np.float32); amb=np.zeros(N,np.float32)
C={}
def load(n):
    if n not in C:
        a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f"../sfx/{n}.wav","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32).copy(); C[n]=a/max(1e-6,np.abs(a).max())
    return C[n]
def put(n,t,db,maxs=None,rate=1):
    a=load(n) if isinstance(n,str) else n
    if rate!=1: a=np.interp(np.arange(0,len(a),rate),np.arange(len(a)),a).astype(np.float32)
    if maxs: a=a[:int(maxs*SR)].copy(); k=min(len(a),int(.08*SR)); a[-k:]*=np.linspace(1,0,k)
    s=int(max(0,t)*SR); a=a[:max(0,len(fx)-s)]; fx[s:s+len(a)]+=a*10**(db/20)
def w(i,p,n=1):
    k=[q for q in L[i]["words"] if q[0].lower().startswith(p.lower())]; return k[n-1][1]
e=lambda i:L[i]["start"]-.06
def bed(n,a,b,db):
    s=load(n); m=int((b-a)*SR); x=np.tile(s,m//len(s)+1)[:m].copy(); f=min(m//3,int(.15*SR)); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f); i=int(a*SR); x=x[:N-i]; amb[i:i+len(x)]+=x*10**(db/20)
bed("raum",0,e(4),-27); bed("raum",e(8),e(9),-27); bed("raum",e(11),w(13,"da"),-25); bed("wind",w(4,"du"),e(6),-27); bed("wind",w(10,"und"),e(11),-23); bed("wind",w(15,"kracht"),T,-27)
rng=np.random.default_rng(3); t=lambda d:np.arange(int(d*SR))/SR
def horn(d): x=t(d); y=sum(np.sin(2*np.pi*f*x+.3*np.sin(2*np.pi*5*x))*g for f,g in[(87,1),(110,.9),(174,.7),(220,.5),(330,.3),(440,.15)]); y=np.tanh(y*1.1); return (y*np.minimum(1,x/.08)*np.minimum(1,(d-x)/.25)).astype(np.float32)
def crash(d=2.2): x=t(d); n=rng.standard_normal(len(x)); lo=np.convolve(n,np.ones(60)/60,"same")*6; y=(lo*np.exp(-x*2.2)+n*.25*np.exp(-x*5)+np.sin(2*np.pi*(55-12*x)*x)*1.4*np.exp(-x*2.5)); return (y/np.abs(y).max()).astype(np.float32)
for a in [w(0,"gefrorenes"),w(0,"ist"),e(2),e(4),w(4,"du"),e(6),e(8),w(9,"aber"),e(11),e(13),w(13,"alle"),w(15,"hinter"),w(18,"du")]: put("whoosh",a-.12,-17,.6)
for a in [w(0,"250"),w(3,"drei"),w(3,"40"),w(4,"100"),w(6,"150"),w(6,"40"),w(6,"bleiben"),w(17,"vorfahrt")]: put("pop",a,-13)
for a in [w(6,"250"),e(7)+.05,e(10)]: put("kasse",a,-12)
a0=w(9,"aber"); d=(e(10)-a0)/5
for i in range(5): put("pop",a0+i*d,-14,rate=1+i*.12)
put("aus",w(2,"verreckt")-.02,-13,1.3); put("tel",w(4,"also")-.15,-15,.7)
put("klopf",w(4,"klopft")-.3,-5,1.2); put("klopf",w(10,"klopft")-.45,-5,1.3); put("scratch",e(8)+.02,-14); put("scratch",e(12)-.05,-15)
put("jubel",w(2,"die")-.2,-20,2); put("jubel",e(10),-17,2.4); put("jubel",w(13,"drei"),-19,1.5)
for a in(w(13,"drei"),w(13,"zwei")): put("boom",a,-9)
p=w(13,"platzt")+.06; put("crack",p-.02,-7); put("boom",p,-5); put("schnee",e(15),-17,1.2)
k=w(15,"kracht")-.04; put(crash(),k,-7); put("crack",k+.08,-9); put("crack",k+.45,-14,rate=.8); put("mauer",k,-6)
put(horn(1.1),e(16)-.1,-17); put(horn(1.0),w(17,"ja")+.32,-13); put("boom",e(18),-8)
put("stopp",L[18]["start"]+L[18]["dur"]-.02,-8); put("klopf",w(19,"klopft")-.1,-5,.9)
en=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,"same")); g=1-.35*np.clip(en/.08,0,1); y=v+(fx[:N]*g+amb*g)*.9
y.astype(np.float32).tofile("mix.f32")
subprocess.run("ffmpeg -y -v error -f f32le -ar 48000 -ac 1 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -ac 2 ton.wav",shell=True,check=True)
