# Vorbereitung: Bernsteinzimmer in den Fernseher setzen, Wand ohne viertes Bild, erstes Tuch durch das Steinbild ersetzen
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
def coeffs(dst,src):
    A=[]; B=[]
    for (x,y),(u,v) in zip(dst,src): A+=[[x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]]; B+=[u,v]
    return np.linalg.solve(np.array(A,float),np.array(B,float))
im=Image.open('img/5.png').convert('RGB'); z=Image.open('img/zimmer.png').convert('RGB').crop((430,60,2230,1400))
Q=[(2060,330),(2436,310),(2428,784),(2063,738)]; w,h=z.size
warp=z.transform(im.size,Image.PERSPECTIVE,coeffs(Q,[(0,0),(w,0),(w,h),(0,h)]),Image.BICUBIC)
m=Image.new('L',(1200,900),0); ImageDraw.Draw(m).rounded_rectangle((14,14,1186,886),70,fill=255); M=m.transform(im.size,Image.PERSPECTIVE,coeffs(Q,[(0,0),(1200,0),(1200,900),(0,900)]),Image.BICUBIC).filter(ImageFilter.GaussianBlur(3))
a=np.asarray(warp,float); a=a*.9+22; a[::4]*=.94; warp=Image.fromarray(a.clip(0,255).astype('uint8')); Image.composite(warp,im,M).save('img/5z.png')
# Wand ohne viertes Bild (Farbverlauf aus den Raendern)
g=np.asarray(Image.open('img/16.png').convert('RGB'),float).copy(); x0,x1,y0,y1=1974,2660,335,1185
t=g[y0-14:y0,x0:x1].mean(0); b=g[y1:y1+14,x0:x1].mean(0); s=np.linspace(0,1,y1-y0)[:,None,None]; f=t[None]*(1-s)+b[None]*s
f=np.asarray(Image.fromarray(f.clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(16)),float)+np.random.default_rng(1).normal(0,1.5,f.shape)
k=np.zeros(g.shape[:2]); k[y0+14:y1-14,x0+12:x1-14]=1; k=np.asarray(Image.fromarray((k*255).astype('uint8')).filter(ImageFilter.GaussianBlur(4)),float)[...,None]/255; F=g.copy(); F[y0:y1,x0:x1]=f; W=g*(1-k)+F*k
W=Image.fromarray(W.clip(0,255).astype('uint8')); N=Image.new('RGBA',(160,160),(0,0,0,0)); d=ImageDraw.Draw(N); d.ellipse((60,66,124,130),fill=(30,16,60,110)); N=N.filter(ImageFilter.GaussianBlur(7)); d=ImageDraw.Draw(N); d.ellipse((44,40,108,104),fill=(170,165,180,255)); d.ellipse((56,48,84,76),fill=(245,245,250,255)); N=N.resize((44,44),Image.LANCZOS); W.paste(N,(2292,392),N); W.save('img/16leer.png')
# viertes Bild (Hochformat) freigestellt fuer das Tuch-Regal
v=Image.open('img/16.png').convert('RGB').crop((2009,373,2621,1127)); v.save('comp/viertes.png'); print(v.size)
