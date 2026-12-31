# Schnittplan + Rendern "Farbbuehne": python3 film.py [nur,diese,szenen]
from PIL import Image,ImageDraw,ImageFilter,ImageFont
import numpy as np, json, sys, math, glob
from multiprocessing import Pool
W,H,FPS=1920,1080,24; END=53.0
OR=(255,122,26); DK=(32,36,52); F='/usr/share/fonts/opentype/inter/Inter-SemiBold.otf'
ez=lambda x:(lambda x:x*x*(3-2*x))(min(1,max(0,x)))
def back(x): x=min(1,max(0,x))-1; return 1+2.2*x**3+1.2*x**2   # kurzes Ueberschwingen
_c={}
def lvl(name):
    if name not in _c:
        im=Image.open(name).convert('RGB'); _c[name]=[(im,1.0)]
        while _c[name][-1][0].width>2600: a,s=_c[name][-1]; _c[name].append((a.resize((a.width//2,a.height//2),Image.BOX),s/2))
    return _c[name]
def cam(name,cx,cy,w):  # Ausschnitt mit Breite w (Bildpixel) um cx,cy
    L=lvl(name); im,s=next(((i,s) for i,s in reversed(L) if w*s>=W*.95),L[0]); W0,H0=L[0][0].size; w=min(w,W0,H0*W/H); h=w*H/W
    cx=min(max(cx,w/2),W0-w/2); cy=min(max(cy,h/2),H0-h/2); k=w*s/W
    return im.transform((W,H),Image.AFFINE,(k,0,(cx-w/2)*s,0,k,(cy-h/2)*s),Image.BICUBIC),(cx-w/2,cy-h/2,w/W)
def fahrt(name,a,b):
    def f(t,d): u=t/d; u=.5*u+.5*ez(u); return cam(name,*[p+(q-p)*u for p,q in zip(a,b)])[0]
    return f
def clip(n,kurve,crop=None):  # kurve(t) = Sekunde im Clip; crop=(cx,cy,w) in Anteilen
    def f(t,d):
        N=len(glob.glob(f'clips/x/{n}_*.jpg')); p=min(N,max(1,1+kurve(t)*FPS)); i=int(p); q=p-i; g=lambda i:Image.open(f'clips/x/{n}_{min(N,i):04d}.jpg').convert('RGB')
        im=g(i) if q<.08 else g(i+1) if q>.92 else Image.blend(g(i),g(i+1),q)   # Zeitlupe: Nachbarbilder mischen
        if crop: cx,cy,w=crop; w*=1-.04*t/d; w0,h0=im.size; im=im.resize((W,H),Image.BICUBIC,box=((cx-w/2)*w0,(cy-w/2)*h0,(cx+w/2)*w0,(cy+w/2)*h0))
        return im if im.size==(W,H) else im.resize((W,H),Image.BICUBIC)
    return f
def schild(im,text,a,x=96,y=H-98):
    if a<=0: return im
    f=ImageFont.truetype(F,32); w=f.getlength(text); o=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(o); y+=round(14*(1-a))
    d.rounded_rectangle((x-26,y-34,x+w+26,y+34),34,fill=(255,255,255,int(245*a))); d.text((x,y),text,font=f,fill=DK+(int(255*a),),anchor='lm')
    return Image.alpha_composite(im.convert('RGBA'),o).convert('RGB')
def mult(im,mask,col=OR,k=.95):
    a=np.asarray(im,float); m=np.asarray(mask,float)[...,None]/255*k; return Image.fromarray((a*(1-m)+a*np.array(col)/255*m).clip(0,255).astype('uint8'))
def path(P,u):
    P=np.array(P,float); s=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]; L=s[-1]*u; q=[tuple(p) for p,v in zip(P,s) if v<L]
    q.append((float(np.interp(L,s,P[:,0])),float(np.interp(L,s,P[:,1])))); return q
def stroke(P,w,view,ss=2):
    x0,y0,k=view; m=Image.new('L',(W*ss,H*ss),0); d=ImageDraw.Draw(m); q=[((x-x0)/k*ss,(y-y0)/k*ss) for x,y in P]; w=w/k*ss
    if len(q)>1: d.line(q,fill=255,width=max(1,round(w)),joint='curve')
    for x,y in (q[0],q[-1]): d.ellipse((x-w/2,y-w/2,x+w/2,y+w/2),fill=255)
    return m.resize((W,H),Image.BOX)
def smooth(P,n=200):
    P=np.array(P,float); s=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]; u=np.linspace(0,s[-1],n); Q=np.c_[np.interp(u,s,P[:,0]),np.interp(u,s,P[:,1])]
    for _ in range(8): Q[1:-1]=(Q[:-2]+2*Q[1:-1]+Q[2:])/4
    return Q
def ding(im,name,cx,base,h,shadow=1.0):  # Gegenstand mit weichem Schatten auf die Buehne stellen
    q=Image.open(name); w=round(q.width*h/q.height); h=round(h)
    if w<4 or h<4: return im
    q=q.resize((w,h),Image.LANCZOS); s=Image.new('L',(W,H),0); ImageDraw.Draw(s).ellipse((cx-w*.5,base-h*.05,cx+w*.6,base+h*.025),fill=int(95*shadow)); s=s.filter(ImageFilter.GaussianBlur(11))
    im=Image.composite(Image.new('RGB',(W,H),(38,104,160)),im,s); im.paste(q,(round(cx-w/2),round(base-h)),q); return im
# --- Szenen
KL=7.24-3.50
def griff(t,d):  # Hebel oben -> Klack -> Hebel unten, gleiches Bild, gleiche Kamera
    u=ez(t/3.4); p=(1344+300*u,760-80*u,2688-1050*u); x=t-KL; j=0 if x<0 else 9*math.exp(-x*9)*math.sin(x*70)
    im,v=cam('img/d20.png' if x<0 else 'img/c10.png',p[0]+j*.6,p[1]+j,p[2])
    if 0<=x<.42:
        o=Image.new('RGBA',(W*2,H*2),(0,0,0,0)); D=ImageDraw.Draw(o); a=int(255*(1-ez((x-.22)/.2)))
        for g in (62,90,118):
            c,s=math.cos(math.radians(g)),math.sin(math.radians(g)); r0=34+64*ez(x/.16); r1=r0+92*(1-.5*ez((x-.15)/.25)); X=(1745-v[0])/v[2]; Y=(958-v[1])/v[2]
            D.line([(2*(X+c*r0),2*(Y+s*r0)),(2*(X+c*r1),2*(Y+s*r1))],fill=(255,255,255,a),width=26)
        im=Image.alpha_composite(im.convert('RGBA'),o.resize((W,H),Image.LANCZOS)).convert('RGB')
    return im
def chip_akku(t,d):  # Chip und Batterie stellen sich neben die Zapfpistole und rutschen wieder raus (wie spaeter der Ball)
    im=cam('img/b2.png',1344+20*(1-t/d),760,2628+60*t/d)[0]; T=t+13.20
    for name,t0,t1,r,h in (('comp/chip.png',13.42,14.20,-1,330),('comp/batterie.png',14.80,15.66,-1,370)):
        if T<t0: continue
        k=back((T-t0)/.26); x=max(0,T-t1); off=0 if x<=0 else (-r*26*math.sin(min(1,x/.12)*math.pi) if x<.12 else r*5200*(x-.12)**2)
        if abs(off)<1500: im=ding(im,name,410+off,930,h*k,min(1,k))
    return im
def loch(t,d):
    u=ez(t/2.9); im,v=cam('img/c13.png',1344+110*u,760-15*u,2688-1350*u-90*t/d); a=(t-2.25)/.45
    if a>0:
        m=Image.new('L',(W*2,H*2),0); X,Y=2*(1443-v[0])/v[2],2*(735-v[1])/v[2]; r=2*64/v[2]
        ImageDraw.Draw(m).arc((X-r,Y-r,X+r,Y+r),-90,-90+360*ez(a),fill=255,width=20); m=m.resize((W,H),Image.BOX); im=Image.composite(Image.new('RGB',(W,H),OR),im,m)
    return im
def ohne_ball(t,d):  # Ball rollt aus dem Bild
    im=cam('img/b2.png',1344+20*t/d,760,2688-60*t/d)[0]; x=max(0,t-1.55); X=430-1500*x*x; R=128
    if X>-200:
        q=Image.open('comp/ball.png').resize((2*R,2*R),Image.LANCZOS); s=Image.new('L',(W,H),0); ImageDraw.Draw(s).ellipse((X-R*.8,905,X+R*1.7,950),fill=100); s=s.filter(ImageFilter.GaussianBlur(12))
        im=Image.composite(Image.new('RGB',(W,H),(28,92,160)),im,s); im.paste(q,(round(X-R),930-2*R),q)
    return im
J=json.load(open('comp/blatt.json')); A=J['alt']
TP=[(437,915),(410,850),(368,770),(338,700),(340,655),(366,625),(402,610),(450,594),(610,520),(752,452),(795,415),(808,372),(800,322),(780,250),(745,150),(722,90)]
TP=smooth([(J['px']+J['ox']+(1500+x*2/3-A['ox'])/A['f']*J['f'],J['py']+J['oy']+(1300+y*2/3-A['oy'])/A['f']*J['f']) for x,y in TP])
_b={}
def tisch():  # Blatt auf Korallenrot mit Schatten, einmal bauen
    if not _b:
        G=Image.open('comp/koralle.png').convert('RGB'); s=Image.new('L',(G.width//8,G.height//8),0); x,y,w,h=[v/8 for v in (J['px'],J['py'],J['pw'],J['ph'])]
        ImageDraw.Draw(s).rectangle((x+7,y+9,x+w+7,y+h+9),fill=120); s=s.filter(ImageFilter.GaussianBlur(5)).resize(G.size,Image.BICUBIC); G=Image.composite(Image.new('RGB',G.size,(150,48,52)),G,s)
        G.paste(Image.open('comp/blatt.png'),(J['px'],J['py'])); G.save('comp/tisch.png'); _b[1]=1
def blatt(t,d):
    T=t+36.95; u=ez((T-39.75)/1.5); w=4500-140*min(1,t/2.8); cx,cy=2880,1620; tx,ty=TP[:,0].mean()+40,TP[:,1].mean()+70
    im,v=cam('comp/tisch.png',cx+(tx-cx)*u,cy+(ty-cy)*u,w*(1520/w)**u*(1-.05*ez((T-42)/4.4)))
    if t<.30:   # Blatt faellt auf den Tisch
        k=ez(t/.30)**.8; g=cam('comp/koralle.png',cx,cy,w)[0]; q=1.35-.35*k; p=Image.open('comp/blatt.png'); pw,ph=[round(z/v[2]*q) for z in p.size]; p=p.resize((pw,ph),Image.BILINEAR)
        s=Image.new('L',(W,H),0); ox=(W-pw)//2; oy=(H-ph)//2-round(260*(1-k)); ImageDraw.Draw(s).rectangle((ox+30*q,oy+90*(1.2-k),ox+pw+30*q,oy+ph+90*(1.2-k)),fill=70); g=Image.composite(Image.new('RGB',(W,H),(150,48,52)),g,s.filter(ImageFilter.GaussianBlur(26))); g.paste(p,(ox,oy)); return g
    a=ez((T-40.55)/1.25)
    if a>0: im=mult(im,stroke(path(TP,a),30,v),(255,150,40))
    b=ez((T-43.35)/.35)
    if b>0:     # Luft: von der Oeffnung 40 durch das Rohr nach oben
        m=Image.new('RGBA',(W*2,H*2),(0,0,0,0)); D=ImageDraw.Draw(m)
        for i in range(9):
            s=(i/9+(T-43.35)*.30)%1; x,y=TP[int(s*(len(TP)-1))]; x=2*(x-v[0])/v[2]; y=2*(y-v[1])/v[2]; r=2*15.5/v[2]*b*min(1,s/.06,(1-s)/.06)
            if r>1: D.ellipse((x-r,y-r,x+r,y+r),fill=(38,140,235,255)); D.ellipse((x-r*.5,y-r*.58,x+r*.05,y-r*.03),fill=(225,244,255,255))
        im=Image.alpha_composite(im.convert('RGBA'),m.resize((W,H),Image.LANCZOS)).convert('RGB')
        x,y=(TP[0][0]-v[0])/v[2],(TP[0][1]-v[1])/v[2]; im=schild(im,'Luft',ez((T-44.1)/.3),round(x-215),round(y+20))
    return schild(im,'Patent, eingereicht 1950',min(ez((T-37.6)/.35),ez((40.0-T)/.35)))
def finger(t,d):
    im=clip(5,lambda t:t+.25)(t,d); u=ez((t-1.7)/3.4); 
    if u<=0: return im
    w=1-.22*u; cx,cy=.5+.05*u,.5+.02*u; return im.resize((W,H),Image.BICUBIC,box=((cx-w/2)*W,(cy-w/2)*H,(cx+w/2)*W,(cy+w/2)*H))
SHOTS=[ # Start, Szene, Ort
 (0.00,clip(1,lambda t:t),'gelb: Tankstelle'),
 (3.50,griff,'gelb: Zapfpistole, Klack'),
 (8.62,fahrt('img/c11.png',(1344,760,2688),(1000,860,2050)),'gelb: trockene Schuhe'),
 (10.10,fahrt('img/b2.png',(1344,760,2688),(1364,760,2628)),'blau: Zapfpistole'),
 (13.20,chip_akku,'blau: Chip und Batterie'),
 (16.45,loch,'blau: das Loch'),
 (22.35,clip(3,lambda t:t*.84,(.5,.44,.74)),'gruen: Klo'),
 (27.15,clip(4,lambda t:t*.6 if t<6 else 3.6+(t-6)),'gruen: Spuelkasten im Schnitt'),
 (34.15,ohne_ball,'blau: Ball rollt weg'),
 (36.95,blatt,'rot: Patent 1950, Rohr, Luft'),
 (46.45,clip(1,lambda t:3.65+t,(.56,.385,.74)),'gelb: weiter tanken'),
 (47.80,finger,'blau: Finger auf dem Loch')]
def one(j):
    n,out=j; T=n/FPS; i=max(k for k,s in enumerate(SHOTS) if s[0]<=T+1e-6); s=SHOTS[i]; e=SHOTS[i+1][0] if i+1<len(SHOTS) else END
    s[1](T-s[0],e-s[0]).save(out,quality=94,subsampling=0)
if __name__=='__main__':
    tisch(); only=[int(x) for x in sys.argv[1].split(',')] if len(sys.argv)>1 else range(len(SHOTS)); L=[]
    for i in only:
        e=SHOTS[i+1][0] if i+1<len(SHOTS) else END; L+=[(n,f'fr/{n:05d}.jpg') for n in range(math.ceil(SHOTS[i][0]*FPS-1e-6),math.ceil(e*FPS-1e-6))]
    with Pool(4) as p: p.map(one,L,chunksize=6)
    print(len(L),'Bilder')
