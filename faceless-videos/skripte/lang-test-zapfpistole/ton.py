# Tonmischung: Stimme + leise Ortsgeraeusche, keine Musik
import numpy as np, subprocess, sys
SR=44100; END=60.0; mix=np.zeros((int(END*SR),2))
def lade(f,a=0,d=None):
    r=subprocess.run(['ffmpeg','-v','error','-ss',str(a)]+(['-t',str(d)] if d else [])+['-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,'<f4').reshape(-1,2).astype(float).copy()
def leg(x,t,db,fi=.25,fo=.4,peak=False,d=None):
    if d: 
        n=int(d*SR); 
        while len(x)<n: # weich wiederholen
            k=int(.5*SR); w=np.linspace(0,1,k)[:,None]; y=x.copy(); m=x[-k:]*(1-w)+y[:k]*w; x=np.vstack([x[:-k],m,y[k:]])
        x=x[:n]
    ref=np.abs(x).max() if peak else np.sqrt((x**2).mean()); x=x*(10**(db/20)/max(ref,1e-6))
    a,b=int(fi*SR),int(fo*SR); 
    if a: x[:a]*=np.linspace(0,1,a)[:,None]
    if b: x[-b:]*=np.linspace(1,0,b)[:,None]
    i=int(t*SR); n=min(len(x),len(mix)-i); mix[i:i+n]+=x[:n]
v=lade('voice/full_t.mp3'); v*=10**(-3/20)/np.abs(v).max(); mix[:len(v)]+=v[:len(mix)]
A='clips/a%s.wav'; tank=lade('clips/32.mp4') 
leg(lade(A%2),0,-41,.05,.3,d=1.9)                       # Fluss in der Pistole
leg(lade(A%1),1.6,-42,.3,.3,d=3.3)                      # Nacht, Tankstelle
leg(tank,4.6,-35,.15,.3,d=3.5)                          # Sprit laeuft
leg(lade(A%1),7.9,-40,.3,.02,d=4.48)                    # Boden, bis zum Klick, dann Stille
K=lade('sfx/klick.mp3',.255,.30); leg(K,12.375,-5,.002,.15,True); leg(lade(A%4,1.09,.3),12.38,-14,.002,.2,True)
leg(lade('sfx/tief.mp3',0,3.4),12.40,-17,.0,1.5,True)
H=lade('sfx/halle.mp3',20,30)
leg(H,13.6,-46,.8,.8,d=13.0)                             # Werkstatt
leg(lade('sfx/schraube.mp3',4,1.6),15.75,-33,.1,.4); leg(lade(A%5,1.6,3.4),16.6,-34,.6,1.2)
leg(H[int(5*SR):],26.1,-36,.4,.4,d=4.8)                  # Fasshalle
leg(lade('sfx/papier.mp3'),30.62,-20,.0,.1,True)
leg(H,30.8,-47,.3,.3,d=3.6)
leg(H[int(9*SR):],34.1,-42,.5,.3,d=3.3)                  # Bad
leg(lade(A%8),37.15,-33,.15,.5)                          # Wasser im Spuelkasten
leg(lade('sfx/papier.mp3'),42.27,-20,.0,.1,True)
leg(H,42.4,-47,.4,.4,d=7.7)
leg(lade('sfx/luft.mp3',5,4.8),49.95,-37,.5,.5)          # Luft im Rohr
leg(H,54.4,-46,.4,.05,d=4.05)
leg(K,58.42,-3,.002,.15,True); leg(lade(A%4,1.09,.3),58.425,-12,.002,.2,True); leg(lade('sfx/tief.mp3',0,1.5),58.44,-15,.0,1.0,True)
np.clip(mix,-1.5,1.5).astype('<f4').tofile('mix.f32')
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','mix.f32','-af','loudnorm=I=-14:TP=-1.2:LRA=11','-ar','48000','mix.wav'])
