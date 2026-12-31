import json,subprocess,numpy as np
L=json.load(open("lines.json")); L[0]["hook"]="D";   # Einstieg D: Mann im Karton
T=L[-1]["start"]+L[-1]["dur"]+1.0
y=np.zeros(int((T+1)*48000),np.float32)
for l in L:
    a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f"t{l['i']:02d}.wav","-ac","1","-ar","48000","-f","f32le","-"],capture_output=True).stdout,np.float32); s=int(l["start"]*48000); y[s:s+len(a)]+=a
y.tofile("voice.f32")
e=np.array([np.sqrt(np.mean(y[i*1600:i*1600+1600]**2)) for i in range(int(T*30)+2)]); e=np.clip((e/np.percentile(e[e>.01],88)),0,1.1); e=np.convolve(e,[.2,.6,.2],"same")
json.dump(dict(scene="lager_knete",look=2,lines=L,total=T,env=[round(float(x),3) for x in e]),open("plan.json","w"),ensure_ascii=False); print(T)
