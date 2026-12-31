"""Stimme straff schneiden (Inhaber, 31.12.2026: „es wird viel zu langsam geredet mit zu vielen pausen“).
straff(ein, aus, pause=.12, tempo=1.1): jede Stille über `pause` Sekunden wird auf `pause` gekürzt, Anfang und Ende ganz weg, dann `tempo` (Tonhöhe bleibt).
Prüfen: python3 pipeline/straff.py messen <datei>   -> Pausen über 0,2 s und Anteil Stille (Ziel: höchstens 8 %)"""
import subprocess,sys,numpy as np
R=48000; F=480   # 10-ms-Fenster
def lade(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar",str(R),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32)
def laut(a,db=-30):   # je Fenster: Sprache ja/nein, Schwelle relativ zur Lautstärke der Aufnahme (Atmer zählen als Stille)
    n=len(a)//F; e=np.sqrt(np.mean(a[:n*F].reshape(n,F)**2,axis=1)); s=e>np.percentile(e,90)*10**(db/20); s2=s.copy()
    for k in (1,2,3): s2[k:]|=s[:-k]; s2[:-k]|=s[k:]   # 30 ms Rand, damit keine Silbe abgeschnitten wird
    return s2
def stillen(s):
    r=[]; i=0
    while i<len(s):
        j=i
        while j<len(s) and s[j]==s[i]: j+=1
        if not s[i]: r.append((i,j))
        i=j
    return r
def straff(ein,aus,pause=.12,tempo=1.1):
    a=lade(ein).copy(); s=laut(a); teile=[]; p=0; h=int(pause*R/2); b=240
    for i,j in stillen(s):
        i0,j0=i*F,(j*F if j<len(s) else len(a)); teile.append(a[p:i0] if i0>p else a[:0])
        if i==0 or j>=len(s): p=j0; continue
        if j0-i0>2*h:
            x=a[i0:i0+h].copy(); y=a[j0-h:j0].copy(); q=np.linspace(0,1,b); x[-b:]*=q[::-1]; y[:b]*=q; teile+=[x,y]
        else: teile.append(a[i0:j0])
        p=j0
    teile.append(a[p:]); z=np.concatenate(teile)
    subprocess.run(["ffmpeg","-y","-v","error","-f","f32le","-ar",str(R),"-ac","1","-i","-","-af",f"atempo={tempo},loudnorm=I=-16:TP=-1.5,aresample={R}","-ac","1",aus],input=z.astype(np.float32).tobytes(),check=True)
if __name__=="__main__" and sys.argv[1:2]==["messen"]:
    a=lade(sys.argv[2]); r=[(i/100,(j-i)/100) for i,j in stillen(laut(a))]; g=sum(d for _,d in r); T=len(a)/R
    print(f"{T:.1f} s, Stille {g:.1f} s = {100*g/T:.0f} %, Pausen über 0,2 s: {sum(d>.2 for _,d in r)}"); print(" ".join(f"{t:.1f}:{d:.2f}" for t,d in r if d>.2))
