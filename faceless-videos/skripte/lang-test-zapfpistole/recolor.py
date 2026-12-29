from PIL import Image,ImageDraw,ImageFilter
import numpy as np
im=Image.open('img/cut.png').convert('RGB'); ox,oy=1666,121
P=[(136,168),(172,170),(200,184),(236,234),(264,265),(330,292),(420,329),(520,374),(600,409),(668,436),(687,452),(688,470),(680,520),(658,592),(627,664),(606,668),(541,634),(537,540),(522,516),(492,499),(400,455),(300,408),(220,372),(142,336),(124,312),(128,250),(136,200)]
m=Image.new('L',im.size,0); ImageDraw.Draw(m).polygon([(x+ox,y+oy) for x,y in P],fill=255)
m=np.asarray(m.filter(ImageFilter.GaussianBlur(1.6)),float)[...,None]/255
a=np.asarray(im,float)/255; L=a@np.array([.3,.59,.11]); 
B=np.asarray(Image.fromarray((L*255).astype('uint8')).filter(ImageFilter.GaussianBlur(26)),float)/255
yy,xx=np.mgrid[0:a.shape[0],0:a.shape[1]]
shade=np.clip(.30+3.4*B,0,1.05); det=1+np.clip((L-B)*3.2,-.35,.9)
o=np.array([.86,.30,.055])[None,None]*(shade*det)[...,None]+np.clip(L-.33,0,1)[...,None]*.9
r=np.clip(a*(1-m)+o*m,0,1); Image.fromarray((r*255).astype('uint8')).save('img/cut_o.png')
Image.fromarray((r*255).astype('uint8')).resize((1920,1086)).save('p.jpg',quality=90)
