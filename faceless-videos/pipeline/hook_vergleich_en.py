"""Einstiege EINER Folge untereinander vergleichen, für englische Kanäle (hook_test.py ist deutsch und straft Englisch ab). Gemini, kostenlos.
Aufruf: python3 -I pipeline/hook_vergleich_en.py <streifen1.jpg> "<Satz 1>" <streifen2.jpg> "<Satz 2>" [...]
Zählt nur als Rangfolge, keine Vorhersage der Bleibequote."""
import base64,json,os,random,re,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from concurrent.futures import ThreadPoolExecutor
from hook_test import frage,streifen
WHO=["17, swipes very fast","24, tired on the couch","33, likes brain teasers","41, two kids","20, student, only stops for odd things","55, watches puzzles daily"]
K=[(sys.argv[i],sys.argv[i+1]) for i in range(1,len(sys.argv),2)]; B=[base64.b64encode(streifen(p)).decode() for p,_ in K]
def lauf(n):
    o=list(range(len(K))); random.Random(n).shuffle(o); c=[{"type":"text","text":f"You are a US viewer ({WHO[n%6]}) scrolling YouTube Shorts. Each strip shows the first 1.7 seconds of an animated riddle Short, plus its first spoken line. For each: how likely do you keep watching (0-100)? Do you instantly understand what is going on (0-10)? Be strict. Reply ONLY with JSON: {{\"A\":{{\"stay\":0,\"clear\":0,\"why\":\"max 10 words\"}},...}}"}]
    for l,i in zip("ABCDEF",o): c+=[{"type":"text","text":f"{l}: \"{K[i][1]}\""},{"type":"image_url","image_url":{"url":"data:image/jpeg;base64,"+B[i]}}]
    try: d=json.loads(re.search(r"\{.*\}",frage(c,n),re.S).group(0)); return {i:d[l] for l,i in zip("ABCDEF",o)}
    except Exception as e: print("unbrauchbar",n,str(e)[:80],file=sys.stderr)
R=[r for r in ThreadPoolExecutor(3).map(lauf,range(9)) if r]
for i,(p,s) in enumerate(K): m=lambda k:sum(float(r[i][k]) for r in R)/max(1,len(R)); print(f"{os.path.basename(p)} · bleibt {m('stay'):.0f} · klar {m('clear'):.1f} · Platz 1 in {sum(max(r,key=lambda j:float(r[j]['stay']))==i for r in R)} von {len(R)} · „{s}“\n   "+" | ".join(r[i]['why'] for r in R[:5]))
