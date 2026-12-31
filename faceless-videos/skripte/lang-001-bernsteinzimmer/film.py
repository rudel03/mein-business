# Schnittplan + Rendern Langvideo 001 (Bernsteinzimmer, Einstieg + Hinweis 1): python3 film.py [nur,diese,szenen]
from PIL import Image,ImageDraw,ImageFilter
import numpy as np, json, sys, math, glob
from multiprocessing import Pool
W,H,FPS=1920,1080,24; END=138.2; UE=.42   # END und alle Zeiten im Schnittplan = erste Aufnahme; karte.py rechnet sie auf die neue Aufnahme um
ez=lambda x:(lambda x:x*x*(3-2*x))(min(1,max(0,x)))
def back(x): x=min(1,max(0,x))-1; return 1+2.2*x**3+1.2*x**2
WT=json.load(open('voice/worte_alt.json')); w=lambda i:WT[i][1]
_c={}
def lvl(name):
    if name not in _c:
        if len(_c)>6: _c.clear()
        im=Image.open(name).convert('RGB'); _c[name]=[(im,1.0)]
        while _c[name][-1][0].width>2600: a,s=_c[name][-1]; _c[name].append((a.resize((a.width//2,a.height//2),Image.BOX),s/2))
    return _c[name]
def cam(name,cx,cy,b,im0=None):
    L=[(im0,1.0)] if im0 is not None else lvl(name); im,s=next(((i,s) for i,s in reversed(L) if b*s>=W*.95),L[0]); W0,H0=L[0][0].size; b=min(b,W0,H0*W/H); h=b*H/W
    cx=min(max(cx,b/2),W0-b/2); cy=min(max(cy,h/2),H0-h/2); k=b*s/W
    return im.transform((W,H),Image.AFFINE,(k,0,(cx-b/2)*s,0,k,(cy-h/2)*s),Image.BICUBIC),(cx-b/2,cy-h/2,b/W)
def lin(a,b,u): return [p+(q-p)*u for p,q in zip(a,b)]
def fahrt(name,a,b):
    def f(t,d): u=t/d; return cam(name,*lin(a,b,.55*u+.45*ez(u)))[0]
    return f
def folge(name,P):   # P=[(Zeit absolut, (cx,cy,b)),...]: ruhige Fahrt von Punkt zu Punkt
    def pos(T):
        if T<=P[0][0]: return P[0][1]
        for (a,p),(b,q) in zip(P,P[1:]):
            if T<=b: return lin(p,q,ez((T-a)/(b-a)))
        return P[-1][1]
    return pos
def clip(n,kurve,crop=None):
    def f(t,d):
        N=len(glob.glob(f'clips/x/{n}_*.jpg')); p=min(N,max(1,1+kurve(t)*FPS)); i=int(p); q=p-i; g=lambda i:Image.open(f'clips/x/{n}_{min(N,i):04d}.jpg').convert('RGB')
        im=g(i) if q<.08 else g(i+1) if q>.92 else Image.blend(g(i),g(i+1),q)
        if crop: cx,cy,b=crop(t); w0,h0=im.size; b=min(b,1); cx=min(max(cx,b/2),1-b/2); cy=min(max(cy,b/2),1-b/2); im=im.resize((W,H),Image.BICUBIC,box=((cx-b/2)*w0,(cy-b/2)*h0,(cx+b/2)*w0,(cy+b/2)*h0))
        return im if im.size==(W,H) else im.resize((W,H),Image.BICUBIC)
    return f
def dunkel(im,view,box,k,weich=60,ton=(.42,.40,.50)):  # alles ausser box (Bildpixel) um k abdunkeln
    if k<=0: return im
    x0,y0,s=view; m=Image.new('L',(W//4,H//4),255); ImageDraw.Draw(m).rounded_rectangle([v/4 for v in ((box[0]-x0)/s,(box[1]-y0)/s,(box[2]-x0)/s,(box[3]-y0)/s)],6,fill=0)
    m=np.asarray(m.filter(ImageFilter.GaussianBlur(weich/4)).resize((W,H),Image.BICUBIC),float)[...,None]/255*k; a=np.asarray(im,float); return Image.fromarray((a*(1-m)+a*np.array(ton)*m).astype('uint8'))
# --- Szenen
def tv(t,d):   # erst das Zimmer im Fernseher, dann unser Bild
    T=t+12.05; u=ez(t/d); p=lin((2210,570,940),(2160,590,1160),u); z=T<16.05
    im=cam('img/5z.png' if z else 'img/5.png',*p)[0]; x=T-16.05
    if -.05<x<.10:
        a=np.asarray(im,float); im=Image.fromarray((a*(1.0+.10*(1-abs(x-.02)/.1))).clip(0,255).astype('uint8'))
    return im
def zimmer(t,d):  # Fahrt heraus aus dem Bernstein, dann ist das Zimmer weg
    T=t+28.6; u=ez(t/3.7)*.93+.07*min(1,t/8.2); p=lin((1385,640,760),(1344,760,2688),u); x=T-w(86)-.12; im=cam('img/zimmer.png',*p)[0]
    if x>0: im=Image.blend(im,cam('img/9.png',*p)[0],min(1,x/.10))
    return im
def suche(t,d):
    T=t+37.25; P=[(37.25,(.17,.33,.62)),(38.9,(.17,.33,.62)),(39.55,(.38,.33,.62)),(39.9,(.38,.33,.62)),(40.55,(.60,.33,.62)),(41.05,(.60,.33,.62)),(41.85,(.80,.33,.62)),(42.65,(.80,.33,.60))]
    return clip('10',lambda t:t*.66,lambda t:folge('',P)(t+37.25))(t,d)
SO=[(60,430,860,1130),(980,240,1710,1130),(1830,480,2640,1130)]
def drei(t,d):
    T=t+46.9; im,v=cam('img/12.png',1344,760-20*t/d,2688-150*t/d); q=None
    for i,(a,b) in enumerate([(w(114),w(115)),(w(115),w(117)-.15),(w(117)-.15,w(118))]):
        if a<=T<b: k=min(ez((T-a)/.16),1); 
        else: continue
        return dunkel(im,v,SO[i],k if i==0 else 1,60,(.74,.66,.75))
    if T>=w(118): return dunkel(im,v,SO[2],1-ez((T-w(118))/.3),60,(.74,.66,.75))
    return im
def tuch1(t,d):   # erstes Tuch weg, unser Bild steht da
    T=t+64.75; p=lin((760,820,1500),(420,800,1100),ez(t/2.6)); base=lvl('img/15.png')[0][0]; x=T-w(146)
    if x>0:
        q=Image.open('comp/viertes.png'); k=back(x/.28); hh=round(524*k); 
        if hh>8:
            base=base.copy(); bw=round(425*k); q=q.resize((bw,hh),Image.LANCZOS); s=Image.new('L',base.size,0); ImageDraw.Draw(s).polygon([(277+bw//2-6,997),(277+bw//2+62,960),(277+bw//2+62,997-hh+70),(277+bw//2-6,997-hh+10)],fill=95); s=s.filter(ImageFilter.GaussianBlur(9))
            base=Image.composite(Image.new('RGB',base.size,(120,92,70)),base,s); base.paste(q,(277-bw//2,997-hh))
    return cam('',*p,im0=base)[0]
RB=[(71,374,668,1126),(721,374,1308,1126),(1371,374,1958,1126),(2011,374,2617,1126)]
def vier(t,d):
    T=t+67.75; im,v=cam('img/16.png',1344,760,2688-110*t/d); S=[w(158),w(159),w(160),w(163)]
    for i in (3,2,1,0):
        if T>=S[i]: return dunkel(im,v,RB[i],ez((T-S[0])/.2) if i==0 else 1,30)
    return im
def konvoi(t,d):  # Schatten eines Flugzeugs huscht ueber die Laster
    im=clip('19',lambda t:t*4.9/9.4,lambda t:(.5-.03*ez(t/9.4),.56+.03*ez(t/9.4),.98-.26*ez(t/9.4)))(t,d); x=(t+79.1-w(199)+.25)/1.5
    if 0<x<1:
        X=-700+x*(W+1400); m=Image.new('L',(W//4,H//4),0); D=ImageDraw.Draw(m); c=lambda *P:[((X+a*.8+b*.25)/4,(935-X*.035+b*.30)/4) for a,b in P]
        D.polygon(c((-330,-30),(300,-46),(370,0),(300,46),(-330,30)),fill=150); D.polygon(c((-20,-300),(60,-300),(110,0),(60,300),(-20,300),(-50,0)),fill=150); D.polygon(c((-330,-110),(-290,-110),(-270,0),(-290,110),(-330,110)),fill=150)
        m=np.asarray(m.filter(ImageFilter.GaussianBlur(1.6)).resize((W,H),Image.BICUBIC),float)[...,None]/255*.85; a=np.asarray(im,float); im=Image.fromarray((a*(1-m)+a*.35*m).astype('uint8'))
    return im
def spiegel(t,d):
    T=t+115.7; p=lin((1700,760,1960),(2030,760,1320),ez(t/4.6)); a,b=w(271)+.02,w(278)-.12
    if T<a: return cam('img/16.png',*p)[0]
    if T<b:
        x=T-a; im=cam('img/16leer.png',*p)[0]
        return im if x>.09 else Image.blend(cam('img/16.png',*p)[0],im,x/.09)
    x=T-b; im=cam('img/17.png',*p)[0]; return im if x>.09 else Image.blend(cam('img/16leer.png',*p)[0],im,x/.09)
def bank(t,d):
    T=t+128.0; P=[(128.0,(1344,760,2688)),(w(311),(1300,730,2440)),(w(315),(1090,680,1800)),(w(316)-.1,(1090,680,1800)),(136.6,(1344,760,2688)),(140,(1344,760,2660))]
    return cam('img/18.png',*folge('',P)(T))[0]
def kasse(t,d):
    T=t+96.75; return cam('img/22.png',*folge('',[(96.75,(720,640,1500)),(98.6,(760,650,1560)),(100.5,(1960,860,1420)),(103.4,(1990,870,1300))])(T))[0]
S=[ # (Start, Szene, Uebergang: 0 = harter Schnitt, 1 = Buehne schiebt sich herein)
 (0.00,fahrt('img/3.png',(1344,760,2688),(1325,520,1640)),0),
 (3.28,fahrt('img/mosaik.png',(860,850,1560),(1480,850,1560)),0),
 (8.10,fahrt('img/4.png',(1344,760,2688),(1500,800,1750)),1),
 (12.05,tv,1),
 (17.00,clip('5',lambda t:min(4.42,t),lambda t:(.5,.5,1-.05*t/4.5)),0),
 (21.45,fahrt('img/6.png',(1344,760,2688),(1344,740,2150)),1),
 (25.95,fahrt('img/7.png',(1344,760,2688),(1330,680,1800)),0),
 (28.60,zimmer,1),
 (37.25,suche,1),
 (42.65,fahrt('img/5.png',(760,560,1500),(560,480,1060)),1),
 (46.90,drei,1),
 (54.50,fahrt('img/15.png',(1344,760,2688),(1344,780,2520)),1),
 (56.55,fahrt('img/14.png',(1500,760,2500),(1900,640,1500)),1),
 (58.62,fahrt('img/13.png',(1600,800,2100),(1690,800,1150)),1),
 (60.55,fahrt('img/15.png',(1900,800,1500),(2440,850,760)),1),
 (64.75,tuch1,0),
 (67.75,vier,1),
 (76.65,fahrt('img/3.png',(1330,420,1500),(1344,560,2100)),1),
 (79.10,konvoi,1),
 (88.45,fahrt('img/20.png',(1500,800,2300),(1520,560,1350)),0),
 (92.12,fahrt('img/21.png',(1000,800,1600),(1344,780,2688)),1),
 (96.75,kasse,1),
 (103.20,fahrt('img/6.png',(1900,380,1250),(1850,420,1080)),0),
 (104.20,fahrt('img/23.png',(900,560,1800),(1200,700,2300)),1),
 (107.05,fahrt('img/23.png',(1200,700,2300),(1850,640,1150)),0),
 (111.50,fahrt('img/zimmer.png',(1800,900,1750),(2050,1010,1050)),1),
 (115.70,spiegel,1),
 (121.08,fahrt('img/20.png',(1520,600,1500),(1344,760,2688)),1),
 (125.30,fahrt('img/mosaik.png',(1720,780,1000),(1900,900,720)),0),
 (128.00,bank,1),
]
E_=[s[0] for s in S[1:]]+[END]
# --- Zeitkarte: neue Aufnahme -> Schnittplan. Anker nur an Schnitten und Ereignissen, damit Fahrten ruhig bleiben
from karte import K as _K
_n,_a=zip(*[p for i,p in enumerate(_K) if i==0 or (p[0]>_K[i-1][0] and p[1]>_K[i-1][1])]); neu=lambda t:float(np.interp(t,_a,_n))
EIN=(21.52,25.60)   # neuer Satz „Klingt ausgedacht? Genau das ist einer Familie passiert.“
HAND={8.10:10.02,20.92:EIN[0],21.45:EIN[1]}
_e=sorted(set([s[0] for s in S]+[16.05,w(86)+.12,38.9,39.55,39.9,40.55,41.05,41.85,w(114),w(115),w(117)-.15,w(118),w(146),w(158),w(159),w(160),w(163),w(199),98.6,100.5,w(271)+.02,w(278)-.12,w(311),w(315),w(316)-.1,136.6,20.92,END]))
AN=[]
for t in _e:
    x=HAND.get(t,neu(t)); 
    if not AN or x>AN[-1][0]+.05: AN.append((x,t))
ALT=lambda T:float(np.interp(T,[a for a,b in AN],[b for a,b in AN])); NEU=lambda t:float(np.interp(t,[b for a,b in AN],[a for a,b in AN])); ENDE=NEU(END); TN=[0]
def szene(i,T):
    s=S[i]
    if i==4 and TN[0]>=EIN[0]: return fahrt('img/3.png',(1330,640,2350),(1335,520,1900))(min(TN[0],EIN[1])-EIN[0],EIN[1]-EIN[0])
    return s[1](max(0,T-s[0]),E_[i]-s[0])
def bild(n):
    TN[0]=n/FPS; T=ALT(TN[0]); i=max(k for k in range(len(S)) if S[k][0]<=T+1e-6)
    j=i+1 if i+1<len(S) and S[i+1][2] and T>S[i+1][0]-UE/2 else i if S[i][2] and T<S[i][0]+UE/2 else None
    if j:   # Schub: neue Buehne von rechts, mit leichter Bewegungsunschaerfe
        u=ez((T-S[j][0]+UE/2)/UE); A=np.asarray(szene(j-1,min(T,S[j][0]))); B=np.asarray(szene(j,max(T,S[j][0]))); P=np.concatenate([A,B],1); v=ez(min(u,1-u)*2)*110; x=u*W; N=9 if v>8 else 1
        acc=np.zeros((H,W,3)); 
        for q in np.linspace(-.5,.5,N) if N>1 else [0]: z=int(round(min(W,max(0,x+q*v)))); acc+=P[:,z:z+W]
        im=Image.fromarray((acc/N).astype('uint8'))
    else: im=szene(i,T)
    im.save(f'fr/{n:05d}.jpg',quality=93); return n
if __name__=='__main__' and len(sys.argv)>1 and sys.argv[1]=='plan':
    for i,(a,b) in enumerate(AN): print(f'{a:7.2f} <- {b:7.2f}',f'x{(b-AN[i-1][1])/(a-AN[i-1][0]):.2f}' if i else '','Schnitt' if any(abs(b-s[0])<1e-6 for s in S) else '')
    print('Ende',ENDE)
elif __name__=='__main__':
    import os; os.makedirs('fr',exist_ok=True); a=sys.argv[1:]
    if a and a[0]=='bogen': ns=[int((NEU(s[0])+NEU(E_[i]))/2*FPS) for i,s in enumerate(S)]
    elif a and a[0]=='zeit': ns=[int(float(x)*FPS) for x in a[1].split(',')]
    else: ns=range(int(ENDE*FPS))
    with Pool(os.cpu_count()) as p: r=p.map(bild,ns,chunksize=12 if len(ns)>200 else 1)
    print(len(r)); 
    if a: json.dump(list(ns),open('bogen.json','w'))
