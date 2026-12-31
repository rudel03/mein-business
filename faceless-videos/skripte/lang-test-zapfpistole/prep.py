from PIL import Image,ImageDraw,ImageFilter
import numpy as np, json
def sheet(paper,draw,box,scale):  # box = Zielrechteck (x0,y0,x1,y1) im Papierbild
    P=Image.open(paper).convert('RGB'); P=P.resize((P.width*scale,P.height*scale),Image.BICUBIC)
    x0,y0,x1,y1=[v*scale for v in box]; f=min((x1-x0)/draw.width,(y1-y0)/draw.height)
    d=draw.resize((round(draw.width*f),round(draw.height*f)),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.0))
    ox=round((x0+x1-d.width)/2); oy=round((y0+y1-d.height)/2)
    ink=np.zeros((P.height,P.width),float); ink[oy:oy+d.height,ox:ox+d.width]=1-np.asarray(d,float)/255
    a=np.asarray(P,float); a=a*(1-ink[...,None]*.86)+np.array([26,17,10])*ink[...,None]*.86*.9
    return Image.fromarray(a.clip(0,255).astype('uint8')),f,ox,oy
def clean(im,keep):
    a=np.asarray(im).copy(); m=np.ones(a.shape,bool)
    for x0,y0,x1,y1 in keep: m[y0:y1,x0:x1]=False
    a[m]=255
    # Scan-Punkte entfernen: dunkle Pixel ohne Nachbarschaft
    b=np.asarray(Image.fromarray(a).filter(ImageFilter.BoxBlur(9)),float); a[(b>247)]=255
    return Image.fromarray(a)
# Duerr (1950), quer
k=2272/1500
du=Image.open('quellen/du_r.png'); K=lambda *v:tuple(int(x*k) for x in v)
du=clean(du,[K(160,85,1195,535),K(262,530,1195,662),K(300,660,1195,800)]); c=K(155,85,1200,800); du=du.crop(c)
img,f,ox,oy=sheet('img/9.png',du,(600,215,1950,1275),2); img.save('comp/duerr.png'); json.dump(dict(f=f,ox=ox,oy=oy,cx=c[0],cy=c[1],k=k),open('comp/duerr.json','w')); print(img.size,f,ox,oy)
# Corson (1943), hoch: ohne Kopfzeile und Unterschriften
co=Image.open('quellen/co-1.png').convert('L'); m=np.asarray(co)<128
co=clean(co,[(330,470,1010,1850),(330,1850,815,1960)]); c=(330,470,1010,1960); co=co.crop(c)
img,f,ox,oy=sheet('img/8.png',co,(900,110,1800,1400),2); img.save('comp/corson.png'); json.dump(dict(f=f,ox=ox,oy=oy,cx=c[0],cy=c[1]),open('comp/corson.json','w')); print(img.size,f,ox,oy)
# Luftrohr am Schnittmodell nachzeichnen
a=np.asarray(Image.open('img/cut_o.png').convert('RGB'),float); s=2688/1920
pts=[]
for x in range(int(150*s),int(908*s),12):
    y0,y1=int(255*s),int(520*s); col=a[y0:y1,x]; w=np.clip(col[:,0]-col[:,2]-90,0,None)*(col[:,0]>150)
    if w.sum()>50: pts.append((x,y0+float((w*np.arange(len(w))).sum()/w.sum())))
print(len(pts),pts[:3],pts[-3:]); json.dump(pts,open('comp/tube.json','w'))
