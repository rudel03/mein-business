# Atempausen fuer Musik und Bild: Stille hinter bestimmten Woertern einfuegen, Zeichenzeiten mitschieben
import json,subprocess,re,numpy as np
SR=44100; W=json.load(open('voice/worte_ohne_pausen.json')) if __import__('os').path.exists('voice/worte_ohne_pausen.json') else json.load(open('voice/worte.json'))
json.dump(W,open('voice/worte_ohne_pausen.json','w'),ensure_ascii=False)
P=[('unser Bild!',.7),('prüfen es,',.45),('ins Bernsteinzimmer.',1.7),('es verschwunden.',1.5),('dir eine aus.',1.2),('ärgern wirst.',1.1),('hing im Wohnzimmer.',.5),('Bild im Wagen.',.4),('Käufers die Polizei.',.8),('schreibt er.',1.0),('ein Spiegel.',.9),('Schluss dabei.',.6)]
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','voice/marcel_ohne_pausen.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'<f4').copy()
T=[]
for s,d in P:
    n=s.split(); c=[i for i in range(len(W)) if [q[0] for q in W[i:i+len(n)]]==n]; assert len(c)==1,(s,c); i=c[0]+len(n)-1
    a,b=W[i][2],W[i+1][1]; a=max(a-.05,W[i][1]); g=np.arange(int(a*SR),int((b+.03)*SR)-882,220); e=[np.sqrt((x[k:k+882]**2).mean()) for k in g]; k=g[int(np.argmin(e))]+441   # leiseste Stelle zwischen den Woertern
    T.append((k/SR,d)); print(f'{s:24s} Luecke {b-W[i][2]:.2f}  Schnitt {k/SR:.2f}  Pegel {20*np.log10(min(e)+1e-9):.0f} dB  +{d}')
o=[];p=0;f=int(.012*SR); r=np.linspace(0,1,f)
for t,d in T:
    k=int(t*SR); s=x[p:k].copy(); s[-f:]*=r[::-1]
    if o: s[:f]*=r
    o+=[s,np.zeros(int(d*SR),'f4')]; p=k
s=x[p:].copy(); s[:f]*=r; o.append(s); y=np.concatenate(o)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','voice/marcel.wav'],input=y.astype('<f4').tobytes())
sch=lambda t:t+sum(d for k,d in T if t>=k)
A=json.load(open('voice/align_ohne_pausen.json'))
for q in ('character_start_times_seconds','character_end_times_seconds'): A[q]=[sch(t) for t in A[q]]
json.dump(A,open('voice/align.json','w'),ensure_ascii=False); print('neu',len(y)/SR,'vorher',len(x)/SR)
