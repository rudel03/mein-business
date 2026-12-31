# Tonmischung Langvideo 001: Stimme + wenige Geraeusche, keine Musik
import numpy as np, subprocess, json
from film import NEU,ENDE
SR=44100; END=ENDE; mix=np.zeros((int(END*SR),2)); WT=json.load(open('voice/worte_alt.json')); w=lambda i:WT[i][1]
def lade(f,a=0,d=None):
    r=subprocess.run(['ffmpeg','-v','error','-ss',str(a)]+(['-t',str(d)] if d else [])+['-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,'<f4').reshape(-1,2).astype(float).copy()
def leg(x,t,db,fi=.01,fo=.08,peak=True):
    ref=np.abs(x).max() if peak else np.sqrt((x**2).mean()); x=x*(10**(db/20)/max(ref,1e-6)); a,b=int(fi*SR),min(len(x),int(fo*SR))
    if a: x[:a]*=np.linspace(0,1,a)[:,None]
    if b: x[-b:]*=np.linspace(1,0,b)[:,None]
    i=int(NEU(t)*SR); n=min(len(x),len(mix)-i); mix[i:i+n]+=x[:n]
v=lade('voice/marcel.mp3'); v*=10**(-3/20)/np.abs(v).max(); mix[:len(v)]+=v[:len(mix)]
U=lambda a,d:lade('sfx/uhr.mp3',a,d); P=lade('sfx/plopp.mp3'); Wu=lade('sfx/wusch.mp3')
leg(U(5,10.2),0,-27,.05,.4); leg(U(20,2.5),76.65,-27,.1,.3)                 # Wohnzimmeruhr
for t in (8.10,28.60,46.90,67.75,128.0): leg(Wu.copy(),t-.35,-27,0,.1)      # nur grosse Ortswechsel
leg(lade('sfx/chip.mp3'),20.75,-19); leg(P.copy(),w(86)+.12,-10)            # Chip faellt, Zimmer weg
leg(lade('sfx/wasser.mp3',0,1.0),w(115),-20,.03,.4); leg(lade('sfx/streichholz.mp3'),w(117)-.12,-21,.01,.3)
leg(lade('sfx/reissen.mp3',0,1.5),56.65,-21,.02,.4)
leg(P.copy(),w(146),-13); leg(P.copy(),w(271)+.02,-13); leg(P.copy(),w(278)-.12,-13)
leg(lade('sfx/laster.mp3',4,9.3),79.2,-38,.6,.4,False); leg(lade('sfx/laster.mp3',2,3.7),88.45,-35,.2,.5,False); leg(lade('sfx/laster.mp3',8,4.2),121.1,-38,.2,.5,False)
leg(lade('sfx/klingel.mp3',0,2.6),101.25,-20,0,1.0); leg(lade('sfx/blaettern.mp3'),104.15,-19)
np.clip(mix,-1.5,1.5).astype('<f4').tofile('mix.f32')
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','mix.f32','-af','loudnorm=I=-14:TP=-1.2:LRA=11','-ar','48000','mix.wav'])
