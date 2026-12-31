# Vorbereitung: Batterie umfaerben, Chip und Batterie freistellen, Patentblatt, Ball
from PIL import Image,ImageDraw,ImageFilter
import numpy as np, json
# 1) Chip/Batterie
im=Image.open('img/c12.png').convert('RGB'); a=np.asarray(im,float); Hh,Ww=a.shape[:2]; S=Ww/900
def box(x0,y0,x1,y1): return tuple(int(v*S) for v in (x0,y0,x1,y1))
bg=a.copy()
for (x0,y0,x1,y1) in (box(120,100,470,400),box(590,75,880,410)):   # Flaeche zeilenweise aus den Raendern fuellen
    l=a[y0:y1,x0-14:x0].mean(1); r=a[y0:y1,x1:x1+14].mean(1); w=np.linspace(0,1,x1-x0)[None,:,None]; f=l[:,None]*(1-w)+r[:,None]*w
    f=np.asarray(Image.fromarray(f.clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(20)),float)+np.random.normal(0,1.2,f.shape); bg[y0:y1,x0:x1]=f
Bm=Image.new('L',im.size,0); d=ImageDraw.Draw(Bm); [d.rectangle((x0+30,y0+30,x1-30,y1-30),fill=255) for x0,y0,x1,y1 in (box(120,100,470,400),box(590,75,880,410))]
Bm=np.asarray(Bm.filter(ImageFilter.GaussianBlur(14)),float)[...,None]/255; bg=a*(1-Bm)+bg*Bm
Image.fromarray(bg.clip(0,255).astype('uint8')).save('comp/blau.png')
def frei(b,n,um=False):
    x0,y0,x1,y1=box(*b); c=a[y0:y1,x0:x1].copy(); g=bg[y0:y1,x0:x1]
    diff=np.abs(c-g).max(2); blau=(c[...,2]-c[...,0]); m=np.clip((diff-26)/40,0,1)*np.clip((95-blau)/40,0,1)
    M=Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.MedianFilter(5)); m2=np.asarray(M,float)/255
    k=m2>.5                                                       # Loecher (Glanzlichter) je Zeile schliessen
    for y in range(k.shape[0]):
        q=np.where(k[y])[0]
        if um and len(q)>20: m2[y,q[0]+2:q[-1]-1]=1
    if um:                                                        # Kupfer/Schwarz -> Hellgruen/Weiss, damit keine Marke anklingt
        h=c.max(2)/255; sat=(c.max(2)-c.min(2))/np.maximum(c.max(2),1); kup=np.clip((c[...,0]-c[...,2]-22)/40,0,1)[...,None]
        L=(c@[.3,.6,.1])/255; gr=np.stack([60+190*L,120+190*L,70+170*L],2); we=np.stack([205+90*L,205+90*L,200+90*L],2)
        met=np.clip((np.arange(c.shape[0])/S-14)/3,0,1)[:,None,None]
        c=np.where(met>0,(gr*kup+we*(1-kup))*met+c*(1-met),c)
    Image.fromarray(np.dstack([c.clip(0,255),m2*255]).astype('uint8'),'RGBA').save(f'comp/{n}.png'); return x0,y0
pos=dict(chip=frei((132,115,388,382),'chip'),batterie=frei((604,88,742,386),'batterie',True)); json.dump(pos,open('comp/pos.json','w')); print(pos)
# 2) Patentblatt auf Korallenrot
j={'f': 1.7056222362602653, 'ox': 1200, 'oy': 566, 'cx': 234, 'cy': 128, 'k': 1.5146666666666666}   # Lage der Zeichnung im ersten Test, darauf beziehen sich die Rohr-Punkte in film.py
def clean(im,keep):  # nur die Zeichnung behalten, Scan-Punkte entfernen
    a=np.asarray(im).copy(); m=np.ones(a.shape,bool)
    for x0,y0,x1,y1 in keep: m[y0:y1,x0:x1]=False
    a[m]=255; b=np.asarray(Image.fromarray(a).filter(ImageFilter.BoxBlur(9)),float); a[(b>247)]=255; return Image.fromarray(a)
k=2272/1500; K=lambda *v:tuple(int(x*k) for x in v)
du=clean(Image.open('quellen/du_r.png').convert('L'),[K(160,85,1195,535),K(262,530,1195,662),K(300,660,1195,800)]); c=K(155,85,1200,800); du=du.crop(c); print('zeichnung',du.size)
f=2.0; du=du.resize((int(du.width*f),int(du.height*f)),Image.LANCZOS).filter(ImageFilter.GaussianBlur(.8))
C=Image.open('img/c15.png').convert('RGB'); kor=np.asarray(C,float)[100:300,100:700].mean((0,1)); print('koralle',kor)
CW,CH=5760,3240; v=np.linspace(1.03,.95,CH)[:,None,None]; g=(np.ones((CH,CW,3))*kor*v).clip(0,255); G=Image.fromarray(g.astype('uint8'))
pw,ph=du.width+520,du.height+420; px,py=(CW-pw)//2,(CH-ph)//2
P=np.ones((ph,pw,3))*np.array([253,250,243]); ink=(1-np.asarray(du,float)/255)[...,None]; ox,oy=260,210; P[oy:oy+du.height,ox:ox+du.width]=P[oy:oy+du.height,ox:ox+du.width]*(1-ink)+np.array([32,36,52])*ink
Image.fromarray(P.clip(0,255).astype('uint8')).save('comp/blatt.png'); G.save('comp/koralle.png')
json.dump(dict(px=px,py=py,ox=ox,oy=oy,f=f,alt=j,pw=pw,ph=ph),open('comp/blatt.json','w')); print(px,py,pw,ph,j)
# 3) Oranger Ball
R=330; y,x=np.mgrid[-R:R,-R:R]/R; r2=x*x+y*y; z=np.sqrt(np.clip(1-r2,0,1)); n=np.dstack([x,y,z]); l=np.array([-.5,-.65,.57]); l/=np.linalg.norm(l)
dif=np.clip((n@l),0,1); h=l+np.array([0,0,1]); h/=np.linalg.norm(h); sp=np.clip(n@h,0,1)**60
col=np.array([246,98,28])*(.66+.42*dif)[...,None]+np.array([60,120,170])*(.18*np.clip(y,0,1)*(1-dif))[...,None]+255*.35*sp[...,None]
al=np.clip((1-np.sqrt(r2))*R/1.5,0,1); Image.fromarray(np.dstack([col.clip(0,255),al*255]).astype('uint8'),'RGBA').save('comp/ball.png')
