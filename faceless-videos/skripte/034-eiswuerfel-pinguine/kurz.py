"""YouTube-Fassung unter 60 s (Sound-Knopf der App geht nur bis 60 s): kürzt bild.mp4 + ton.wav an Zeilengrenzen."""
import json,subprocess
L=json.load(open("plan.json"))["lines"]; T=json.load(open("plan.json"))["total"]; SP=1.1
def w(i,p,n=1): return [q for q in L[i]["words"] if q[0].lower().startswith(p)][n-1][1]
e=lambda i:L[i]["start"]-.06
weg=[(w(1,"nimm",2)-.05,e(2)),(e(6),w(6,"eingekauft")-.05),(w(10,"an")-.05,w(10,"und")-.05),(e(13),w(13,"alle")-.05),(w(14,"wär")-.1,e(15)),(e(18),w(18,"du")-.08),(T-.3,T)]
weg=[(round(a*30)/30,round(b*30)/30) for a,b in weg]; k=[];p=0
for a,b in weg: k.append((p,a)); p=b
f="";n=len(k)
for i,(a,b) in enumerate(k): f+=f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS[v{i}];[1:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={b-a-.012}:d=0.012[a{i}];"
f+="".join(f"[v{i}][a{i}]" for i in range(n))+f"concat=n={n}:v=1:a=1[v][a];[v]setpts=PTS/{SP},fps=30[vo];[a]atempo={SP}[ao]"
subprocess.run(["ffmpeg","-y","-v","error","-i","bild.mp4","-i","ton.wav","-filter_complex",f,"-map","[vo]","-map","[ao]","-c:v","libx264","-preset","medium","-crf","19","-maxrate","12M","-bufsize","20M","-pix_fmt","yuv420p","-c:a","aac","-b:a","192k","-movflags","+faststart","kurz.mp4"],check=True)
