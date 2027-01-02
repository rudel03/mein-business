import re,sys,json,html
from pathlib import Path
D=Path(__file__).resolve().parent.parent/'dist';bad=0
def e(*a):
    global bad;bad+=1;print('FEHLER',*a)
T={};DE={};linked=set()
files=sorted(D.rglob('*.html'));ids={}
for f in files:ids[f]=set(re.findall(r'\bid="([^"]+)"',f.read_text()))
def target(u):
    return D/u.strip('/')/'index.html' if u.endswith('/') else D/u.strip('/')
for f in files:
    s=f.read_text();n='/'+str(f.relative_to(D)).replace('index.html','')
    t=html.unescape(re.search('<title>(.*?)</title>',s)[1]);d=html.unescape(re.search('name="description" content="(.*?)"',s)[1])
    if not 40<=len(t)<=60:e(n,'Titel',len(t),t)
    if not 135<=len(d)<=162:e(n,'Beschreibung',len(d))
    if t in T:e(n,'Titel doppelt',T[t]);
    T[t]=n
    if d in DE:e(n,'Beschreibung doppelt');
    DE[d]=n
    m=re.search('<main.*</main>',s,re.S)[0]
    if len(re.findall('<h1',m))!=1:e(n,'H1',len(re.findall('<h1',m)))
    lv=[int(x) for x in re.findall(r'<h([1-6])',m)]
    for a,b in zip(lv,lv[1:]):
        if b>a+1:e(n,'Überschrift springt',a,b)
    dup=[x for x in re.findall(r'\bid="([^"]+)"',s)];
    for x in set(dup):
        if dup.count(x)>1:e(n,'id doppelt',x)
    for img in re.findall('<img[^>]*>',s):
        if 'alt=' not in img or 'width=' not in img:e(n,img[:90])
    for u in re.findall(r'(?:href|src)="(/[^"]*)"',s):
        p,_,h=u.partition('#');p=p.split('?')[0]
        if p.endswith('/') and n not in('/404.html',) and p!=n: linked.add(p) if f'href="{u}"' in m else None
        tf=target(p)
        if not tf.exists():e(n,'Link tot',u)
        elif h and h not in ids[tf]:e(n,'Anker fehlt',u)
    for h in re.findall(r'href="#([^"]+)"',s):
        if h not in ids[f]:e(n,'Anker fehlt #',h)
    for ld in re.findall(r'ld\+json">(.*?)</script>',s,re.S):json.loads(ld)
    txt=html.unescape(re.sub('<[^>]+>',' ',re.sub('<script.*?</script>','',m,flags=re.S)))
    for pat in ['—','{{',r'\[\[',r'\*\*',"'",'"',r'\bseamless|robust|unlock|hassle|peace of mind|look no further|state-of-the-art|one-stop']:
        for x in re.finditer(pat,txt):e(n,'Text:',txt[max(0,x.start()-30):x.end()+30].replace('\n',' '))
for f in files:
    n='/'+str(f.relative_to(D)).replace('index.html','')
    if n not in linked and n not in('/','/404.html'):print('nur über Menü/Fuß verlinkt:',n)
print(len(files),'Seiten geprüft,',bad,'Fehler')
