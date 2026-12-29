# Schnittplan + Rendern: python3 film.py [nur,diese,shots]
from PIL import Image,ImageDraw,ImageFilter,ImageFont,ImageChops
import numpy as np, json, os, sys, math, glob
from multiprocessing import Pool
W,H,FPS=1920,1080,24; END=60.0
OR=(255,122,26); F='/usr/share/fonts/opentype/inter/Inter-Medium.otf'
ez=lambda x:(lambda x:x*x*(3-2*x))(min(1,max(0,x)))
_c={}
def lvl(name):
    if name not in _c:
        im=Image.open(name).convert('RGB'); _c[name]=[(im,1.0)]
        while _c[name][-1][0].width>2600:
            a,s=_c[name][-1]; _c[name].append((a.resize((a.width//2,a.height//2),Image.BOX),s/2))
    return _c[name]
def cam(name,cx,cy,w):  # Ausschnitt mit Breite w (Bildpixel) um cx,cy
    L=lvl(name); im,s=next(((i,s) for i,s in reversed(L) if w*s>=W*.95),L[0])
    W0,H0=L[0][0].size; w=min(w,W0,H0*W/H); h=w*H/W
    cx=min(max(cx,w/2),W0-w/2); cy=min(max(cy,h/2),H0-h/2); k=w*s/W
    return im.transform((W,H),Image.AFFINE,(k,0,(cx-w/2)*s,0,k,(cy-h/2)*s),Image.BICUBIC),(cx-w/2,cy-h/2,w/W)
def push(name,a,b):  # Kamerafahrt a->b, je (cx,cy,w)
    def f(t,d):
        u=t/d; u=.5*u+.5*ez(u); return cam(name,*[p+(q-p)*u for p,q in zip(a,b)])[0]
    return f
def clip(n,s0=0.,s1=None,curve=None):
    def f(t,d):
        fs=sorted(glob.glob(f'clips/x/{n}_*.jpg')); N=len(fs)
        if not N: return Image.new('RGB',(W,H),(40,20,10))
        e=(N-1)/FPS if s1 is None else s1; ts=(curve(t) if curve else s0+(e-s0)*t/d)
        return Image.open(fs[int(min(N-1,max(0,round(ts*FPS))))]).convert('RGB')
    return f
def seq(n,f0,f1,hold=0.):  # Bilder f0..f1 (auch rueckwaerts) gleichmaessig ueber die Szene
    def f(t,d):
        u=max(0,t-hold)/(d-hold-1/FPS); return Image.open(f'clips/x/{n}_{int(round(f0+(f1-f0)*min(1,u))):04d}.jpg').convert('RGB')
    return f
def klick(t,d):  # Hebel oben (Bild 26) -> faellt -> Bild 1: Clip 4 rueckwaerts, weil der Hebel in echt nach unten faellt
    n=26 if t<.17 else max(1,25-round((t-.17)*FPS)); return Image.open(f'clips/x/4_{n:04d}.jpg').convert('RGB')
def heller(f,g=1.35):
    return lambda t,d:Image.fromarray((255*np.clip((np.asarray(f(t,d),float)/255)**(1/g)*1.02-.012,0,1)).astype('uint8'))
def oeffnen(t,d):  # Clip 5 ab 0,9 s mit 1,3x, danach langsame Fahrt auf dem Schnittmodell
    ts=.9+t*1.3; T=5.08
    z=cam('img/cut_o.png',1344-150*ez((t-3.0)/3.4),760-60*ez((t-3.0)/3.4),2675-330*ez((t-3.0)/3.4))[0] if ts>T-.55 else None
    c=Image.open(f'clips/x/5_{int(min(124,1+round(ts*FPS))):04d}.jpg').convert('RGB'); a=ez((ts-T+.5)/.5)
    return c if a<=0 else z if a>=1 else Image.blend(c,z,a)
def label(im,text,a):
    if a<=0: return im
    f=ImageFont.truetype(F,30); w=f.getlength(text)
    sh=Image.new('L',im.size,0); ImageDraw.Draw(sh).rounded_rectangle((70,H-134,150+w,H-62),18,fill=int(200*a)); sh=sh.filter(ImageFilter.GaussianBlur(16)); im=Image.composite(Image.new('RGB',im.size,(10,7,5)),im,sh)
    o=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(o)
    d.rectangle((96,H-116,101,H-80),fill=OR+(int(255*a),)); d.text((120,H-98),text,font=f,fill=(246,241,231,int(235*a)),anchor='lm')
    return Image.alpha_composite(im.convert('RGBA'),o).convert('RGB')
def lab(f,text,t0=.35,out=.35):
    return lambda t,d:label(f(t,d),text,min(ez((t-t0)/.4),ez((d-t)/out)))
def glow(im,layer,k=1.0):  # layer = L-Maske, additiv in Orange
    b=[layer.filter(ImageFilter.GaussianBlur(r)) for r in (3,12,34)]
    m=sum(np.asarray(x,float)*q for x,q in zip([layer]+b,(1.,.7,.6,.5)))/255*k
    a=np.asarray(im,float)+m[...,None]*np.array([255,120,28]); return Image.fromarray(a.clip(0,255).astype('uint8'))
def mult(im,mask,col=(255,118,22),k=.9):
    a=np.asarray(im,float); m=np.asarray(mask,float)[...,None]/255*k
    return Image.fromarray((a*(1-m)+a*np.array(col)/255*1.12*m).clip(0,255).astype('uint8'))
def path(P,u):  # Teilstueck 0..u eines Linienzugs
    P=np.array(P,float); s=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]; L=s[-1]*u; q=[tuple(p) for p,v in zip(P,s) if v<L]
    q.append((float(np.interp(L,s,P[:,0])),float(np.interp(L,s,P[:,1])))); return q
def stroke(P,w,view,ss=2):
    x0,y0,k=view; m=Image.new('L',(W*ss,H*ss),0); d=ImageDraw.Draw(m); q=[((x-x0)/k*ss,(y-y0)/k*ss) for x,y in P]; w=w/k*ss
    if len(q)>1: d.line(q,fill=255,width=max(1,round(w)),joint='curve')
    for x,y in (q[0],q[-1]): d.ellipse((x-w/2,y-w/2,x+w/2,y+w/2),fill=255)
    return m.resize((W,H),Image.BOX)
def smooth(P,n=160):
    P=np.array(P,float); s=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]; u=np.linspace(0,s[-1],n); Q=np.c_[np.interp(u,s,P[:,0]),np.interp(u,s,P[:,1])]
    for _ in range(6): Q[1:-1]=(Q[:-2]+2*Q[1:-1]+Q[2:])/4
    return Q
# --- eigene Szenen
def corson(t,d):
    u=ez(t/d); im,v=cam('comp/corson.png',2700+63*u,1500-160*u,3300-1700*u)
    x0,y0,x1,y1=2722,1196,2790,1457; a=ez((t-1.55)/.9); k=v[2]
    if a>0:
        m=Image.new('L',(W*2,H*2),0); y=y1-(y1-y0)*a
        ImageDraw.Draw(m).rectangle([2*(x0-v[0])/k,2*(y-v[1])/k,2*(x1-v[0])/k,2*(y1-v[1])/k],fill=255); im=mult(im,m.resize((W,H),Image.BOX))
    return label(im,'Patent von 1943: ein Fassfüller',min(ez((t-.3)/.4),ez((d-t)/.3)))
duw=push('comp/duerr.png',(2688,1520,5300),(2560,1480,4300))
TP=[(437,915),(410,850),(368,770),(338,700),(340,655),(366,625),(402,610),(450,594),(610,520),(752,452),(795,415),(808,372),(800,322),(780,250),(745,150),(722,90)]
TP=smooth([(1500+x*2/3,1300+y*2/3) for x,y in TP])
def rohr(t,d):
    u=ez(t/1.7); im,v=cam('comp/duerr.png',2560+(1860-2560)*u,1480+(1640-1480)*u,4300*(1500/4300)**u)
    a=ez((t-1.55)/1.35)
    if a>0: im=mult(im,stroke(path(TP,a),25,v),k=.95)
    return im
LP=[(166,711),(176,692)]+[tuple(p) for p in json.load(open('comp/tube.json'))]+[(1284,392),(1290,376)]; LP=smooth(LP,260)
def luft(t,d):
    u=ez(t/d); im,v=cam('img/cut_o.png',1180-330*u,720-190*u,2560-820*u)
    im=glow(im,stroke(LP,5,v,3),.33*ez(t/.6))
    m=Image.new('L',(W,H),0); D=ImageDraw.Draw(m); x0,y0,k=v
    for i in range(12):      # Luftblaeschen: von der Spitze zur Membran
        s=(i/12+t*.28)%1; x,y=LP[int(s*(len(LP)-1))]; x=(x-x0)/k; y=(y-y0)/k; r=6.2/k*1.15; f=min(1,s/.05,(1-s)/.05)
        D.ellipse((x-r*1.7,y-r,x+r*1.7,y+r),fill=int(255*f))
    b=np.asarray(m.filter(ImageFilter.GaussianBlur(1)),float)+np.asarray(m.filter(ImageFilter.GaussianBlur(7)),float)*.9
    a=np.asarray(im,float)+b[...,None]/255*np.array([255,214,160])*ez(t/.5); return Image.fromarray(a.clip(0,255).astype('uint8'))
def loch(t,d):
    u=.35*t/d+.65*ez(t/d); im,v=cam('img/6.png',1450-300*u,760-5*u,2600-1450*u); x=(1112-v[0])/v[2]; y=(752-v[1])/v[2]
    m=Image.new('L',(W,H),0); r=17/v[2]; ImageDraw.Draw(m).ellipse((x-r,y-r,x+r,y+r),fill=255)
    return glow(im,m,.28+.22*math.sin(t*2.2))
SHOTS=[ # Start, Szene, Ort
 (0.00,push('img/4up.png',(1330,735,2540),(1230,715,2240)),'Zapfpistole im Auto'),
 (1.72,heller(seq(1,1,73)),'Tankstelle bei Nacht'),
 (4.72,seq(32,1,107),'im Tank'),
 (8.02,heller(seq('3s',1,99),1.15),'Boden, Schuhe'),
 (12.20,klick,'Zapfpistole, Klick'),
 (13.70,push('img/21.png',(1400,780,2688),(1330,740,2440)),'Werkstatt'),
 (15.60,oeffnen,'Werkstatt, Gehäuse öffnet sich'),
 (21.50,loch,'Makro: das Loch'),
 (26.30,lab(seq(6,1,109),'Nachgestellte Szene'),'Fasshalle'),
 (30.75,corson,'Schreibtisch, Patent 1943'),
 (34.25,push('img/11.png',(1894,794,1588),(1720,790,1930)),'Schwimmer im Spülkasten (gleiche Bildstelle)'),
 (35.80,seq(7,24,58),'altes Bad'),
 (37.20,seq(8,1,124),'Spülkasten im Schnitt'),
 (42.40,lab(duw,'Patent, eingereicht 1950'),'Zeichentisch, Patent 1950'),
 (46.60,rohr,'Zeichentisch, Rohr 38'),
 (50.00,luft,'Schnittmodell, Luftstrom'),
 (54.55,seq('9s',2,97),'Finger am Loch'),
 (58.62,None,'Schwarz')]
def one(j):
    n,out=j; T=n/FPS; i=max(k for k,s in enumerate(SHOTS) if s[0]<=T+1e-6); s=SHOTS[i]; e=SHOTS[i+1][0] if i+1<len(SHOTS) else END
    im=Image.new('RGB',(W,H)) if s[1] is None else s[1](T-s[0],e-s[0]); im.save(out,quality=94,subsampling=0)
if __name__=='__main__':
    only=[int(x) for x in sys.argv[1].split(',')] if len(sys.argv)>1 else range(len(SHOTS)); J=[]
    for i in only:
        e=SHOTS[i+1][0] if i+1<len(SHOTS) else END
        J+=[(n,f'fr/{n:05d}.jpg') for n in range(math.ceil(SHOTS[i][0]*FPS-1e-6),math.ceil(e*FPS-1e-6))]
    with Pool(4) as p: p.map(one,J,chunksize=6)
    print(len(J),'Bilder')
