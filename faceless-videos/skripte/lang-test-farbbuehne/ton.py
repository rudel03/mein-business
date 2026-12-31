# Tonmischung "Farbbuehne": Stimme, Voegel, kleine Geraeusche, keine Musik, kein Hall, kein tiefer Schlag
import numpy as np, subprocess
SR=44100; END=53.0; mix=np.zeros((int(END*SR),2))
def lade(f,a=0,d=None):
    r=subprocess.run(['ffmpeg','-v','error','-ss',str(a)]+(['-t',str(d)] if d else [])+['-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,'<f4').reshape(-1,2).astype(float).copy()
def leg(x,t,db,fi=.25,fo=.4,peak=False):
    ref=np.abs(x).max() if peak else np.sqrt((x**2).mean()); x=x*(10**(db/20)/max(ref,1e-6)); a,b=int(fi*SR),int(fo*SR)
    if a: x[:a]*=np.linspace(0,1,a)[:,None]
    if b: x[-b:]*=np.linspace(1,0,b)[:,None]
    i=int(t*SR); n=min(len(x),len(mix)-i); mix[i:i+n]+=x[:n]
v=lade('voice/full_marcel.mp3'); v*=10**(-3/20)/np.abs(v).max(); mix[:len(v)]+=v[:len(mix)]
V=lade('sfx/voegel.mp3',10,60); s=lambda a,d:V[int(a*SR):int((a+d)*SR)].copy()
leg(s(0,10.4),0,-34,.1,.5)                       # Tankstelle: Voegel
leg(s(10,37),10.0,-45,.5,.5)                     # leise weiter, damit es nie stumm wird
leg(s(47,1.7),46.35,-34,.2,.3)
K=lade('sfx/klick.mp3',.255,.30); leg(K,7.235,-6,.002,.15,True)
P=lade('sfx/plopp.mp3'); W=lade('sfx/wusch.mp3')
leg(P,13.40,-17,.0,.1,True); leg(W,14.27,-20,.0,.1,True); leg(P,14.78,-17,.0,.1,True); leg(W,15.73,-20,.0,.1,True)
leg(lade('sfx/stift.mp3',.3,.6),18.70,-22,.02,.15,True)                      # Kreis ums Loch
leg(lade('clips/3.mp4'),22.45,-30,.05,.6)                                    # Spuelung
leg(lade('clips/4.mp4'),27.7,-33,.4,.6)                                      # Wasser laeuft
leg(W,36.02,-22,.0,.1,True)                                                  # Ball rollt weg
leg(lade('sfx/papier.mp3'),37.18,-12,.0,.05,True)
leg(lade('sfx/stift.mp3',.3,1.3),40.55,-22,.05,.2,True)                      # Rohr nachzeichnen
leg(lade('sfx/luft.mp3',5,3.0),43.4,-39,.4,.4)
leg(P,49.21,-10,.0,.1,True)                                              # Finger drauf
np.clip(mix,-1.5,1.5).astype('<f4').tofile('mix.f32')
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','mix.f32','-af','loudnorm=I=-14:TP=-1.2:LRA=11','-ar','48000','mix.wav'])
