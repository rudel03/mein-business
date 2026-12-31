# Neue Aufnahme -> alter Schnittplan: Wortzeiten lesen, Zeitkarte (neu -> alt) bauen
import json,re,difflib,numpy as np
d=json.load(open('voice/align.json')); C,A,E=d['characters'],d['character_start_times_seconds'],d['character_end_times_seconds']
W=[];cur=None;tag=False
for c,a,e in zip(C,A,E):
    if c=='[': tag=True
    if not tag:
        if c.isspace(): cur=None
        elif cur is None: cur=[c,a,e]; W.append(cur)
        else: cur[0]+=c; cur[2]=e
    if c==']': tag=False; cur=None
json.dump(W,open('voice/worte.json','w'),ensure_ascii=False)
O=json.load(open('voice/worte_alt.json')); n=lambda s:re.sub(r'\W','',s.lower()); K=[(0.0,0.0)]
for i,j,k in difflib.SequenceMatcher(None,[n(x[0]) for x in W],[n(x[0]) for x in O],autojunk=False).get_matching_blocks():
    if k>=2 or (k==1 and len(O[j][0])>5): K+=[(W[i+q][1],O[j+q][1]) for q in range(k)]
K+=[(W[-1][2],O[-1][2]),(W[-1][2]+1.5,O[-1][2]+1.5)]
R=[K[0]]
for a,b in K[1:]:
    if a>R[-1][0]+.25 and b>R[-1][1]+.25: R.append((a,b))
if __name__=='__main__':
    print(len(W),len(O),W[-1]); [print(f'{a:6.2f} -> {b:6.2f}  x{(b-R[i][1])/(a-R[i][0]):.2f}') for i,(a,b) in enumerate(R[1:]) if not .75<(b-R[i][1])/(a-R[i][0])<1.35]
    print([(i,x[0],round(x[1],2)) for i,x in enumerate(W[:75])]); print([(i,x[0],round(x[1],2)) for i,x in enumerate(O[:62])])
