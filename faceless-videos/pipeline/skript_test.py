"""Skript-Test Satz für Satz (nur Text, Gemini, kostenlos). Aufruf: python3 -I pipeline/skript_test.py <skript.md> [weitere skript.md]
Testzuschauer hören Satz für Satz und sagen, wie sehr sie den nächsten Satz hören wollen (0–10), welcher Satz raus kann, was witzig war und ob sie das Ende kommen sahen.
Mit --vergleich laufen Klo-Verleih (bestes) und Hundehaufen (schlechtestes) mit (dauert dreimal so lang). Aussagekräftig ist, welche Sätze gestrichen oder belacht werden; Grenzen: PRODUKTIONSREGELN.md §0b."""
import json,re,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from concurrent.futures import ThreadPoolExecutor
from hook_test import frage,LEUTE
H=os.path.dirname(os.path.abspath(__file__))+"/../skripte/"
def lies(p):
    z=[re.sub(r"\s*\([\d., ]+s\)","",m.group(1)) for m in re.finditer(r"^\d+\.\s+(\*\*.+)$",open(p).read(),re.M)]; return [x.replace("**","") for x in z]
def lauf(j):
    p,nr,z=j; t="\n".join(f"{i+1}. {x}" for i,x in enumerate(z))
    a=frage([{"type":"text","text":f"Du bist diese Person: {LEUTE[nr%len(LEUTE)]}. Du hörst ein lustiges deutsches Kurzvideo (Knetfiguren, „Business Bruder“: ein echter Job, dann eskaliert es absurd; es bricht absichtlich vor der Antwort ab). Kraftausdrücke gehören zum Kanal. Sei hart und ehrlich, kein Lob aus Höflichkeit.\n\n{t}\n\nAntworte NUR mit JSON: {{\"weiter\":[für jeden der {len(z)} Sätze eine Zahl 0-10: wie sehr willst du danach den NÄCHSTEN Satz hören],\"raus\":[Nummern von höchstens 2 Sätzen, die langweilen oder doppelt sind],\"lachen\":[Nummern der Sätze, bei denen du wirklich grinst],\"ende_geahnt\":true/false,\"schicken\":0-10 (würdest du es einem Freund schicken),\"unklar\":\"was hast du nicht verstanden, höchstens 12 Wörter, sonst leer\",\"besser\":\"eine konkrete Änderung, höchstens 25 Wörter\"}}"}],nr)
    try: d=json.loads(re.search(r"\{.*\}",a,re.S).group(0)); assert len(d["weiter"])==len(z); return p,d
    except Exception: return p,None
if __name__=="__main__":
    V="--vergleich" in sys.argv; K=[a for a in sys.argv[1:] if a!="--vergleich"]; P=K+([H+"038-klo-verleih/skript.md",H+"043-hundehaufen/skript.md"] if V else []); N=6; Z={p:lies(p) for p in P}
    with ThreadPoolExecutor(6) as ex: R=list(ex.map(lauf,[(p,n,Z[p]) for p in P for n in range(N)]))
    for p in P:
        r=[d for q,d in R if q==p and d]; z=Z[p]
        if not r: print("keine Antwort:",p); continue
        w=[sum(d["weiter"][i] for d in r)/len(r) for i in range(len(z))]
        print(f"\n== {p.split('/')[-2]} · {len(r)} Zuschauer · Sog Ø {sum(w)/len(w):.1f} · schwächster Satz {min(w):.1f} · verschicken Ø {sum(d['schicken'] for d in r)/len(r):.1f} · Ende geahnt {sum(bool(d['ende_geahnt']) for d in r)}/{len(r)}")
        for i,x in enumerate(z): print(f"  {w[i]:4.1f} {'😂'*sum(i+1 in d['lachen'] for d in r)}{'✂️'*sum(i+1 in d['raus'] for d in r)} {x}")
        if p in K: print("  unklar:"," | ".join(d["unklar"] for d in r if d["unklar"])); print("  besser:"," | ".join(d["besser"] for d in r))
