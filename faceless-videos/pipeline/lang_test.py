"""Langvideo-Test: Wo steigen Testzuschauer aus? Aufruf: python3 -I pipeline/lang_test.py <skript.txt> [weitere.txt]
Datei = Sprechertext, entweder mit Zeitmarken [m:ss] (vidIQ-Transkript) oder ohne (dann 150 Wörter = 1 Minute). Gemini, kostenlos.
Je Text 8 Testzuschauer: Aufmerksamkeit je Minute 0-10, Ausstiegsminute, langweiligste und beste Minute, offene Fragen, Genre-Gefühl.
Misst Langeweile, Verständlichkeit und Genre. KEINE Vorhersage von Aufrufen (Eichung siehe Notiz nische_entscheidung.md)."""
import json,re,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from concurrent.futures import ThreadPoolExecutor
from hook_test import frage
LEUTE=["52, Elektriker, schaut abends auf dem Fernseher Geschichts-Videos","34, Krankenpfleger, hört beim Kochen nebenbei zu","27, studiert BWL, ist ungeduldig und springt schnell weg","61, Rentner, früher Lehrer, stört sich an Übertreibungen","41, zwei Kinder, will abschalten, hasst Schulunterricht","19, kommt von Shorts, langweilt sich schnell","46, Büro, liebt Rätsel und rät gern mit","38, Handwerk, mag trockenen Humor, keine Geduld für Namen und Jahreszahlen"]
def minuten(p):
    t=open(p,encoding="utf-8").read(); M={}
    if re.search(r"^\[\d+:\d\d\]",t,re.M):
        for m in re.finditer(r"\[(\d+):\d\d\]([^\[]*)",t): M.setdefault(int(m.group(1)),[]).append(" ".join(m.group(2).split()))
        return [" ".join(M[k]) for k in sorted(M)]
    t=re.sub(r"^\s*(#|>|\||<!--).*$","",t,flags=re.M); w=t.split(); return [" ".join(w[i:i+150]) for i in range(0,len(w),150)]
def lauf(j):
    p,nr,M=j; t="\n\n".join(f"MINUTE {i+1}: {x}" for i,x in enumerate(M))
    a=frage([{"type":"text","text":f"Du bist diese Person: {LEUTE[nr%len(LEUTE)]}. Auf YouTube läuft ein deutsches Video ohne Vorwissen über den Kanal. Du hörst den Sprechertext, Minute für Minute. Sei hart und ehrlich: Bei den meisten Videos steigst du früh aus. Kein Lob aus Höflichkeit.\n\n{t}\n\nAntworte NUR mit JSON: {{\"minuten\":[für jede der {len(M)} Minuten eine Zahl 0-10: wie sehr willst du direkt danach weiterhören],\"ausstieg\":Minute, in der du wirklich wegklickst (0 = bis zum Ende geschaut),\"langweilig\":\"schwächste Stelle, höchstens 15 Wörter, mit Minute\",\"stark\":\"beste Stelle, höchstens 15 Wörter, mit Minute\",\"verwirrt\":\"was war unklar, höchstens 15 Wörter, sonst leer\",\"krimi\":0-100 wie sehr es sich nach True Crime oder Horror anfühlt,\"weiter\":0-10 wie sehr du danach noch eine Folge dieses Kanals sehen willst,\"besser\":\"eine konkrete Änderung, höchstens 25 Wörter\"}}"}],nr)
    try:
        d=json.loads(re.search(r"\{.*\}",a,re.S).group(0)); assert abs(len(d["minuten"])-len(M))<=1; d["minuten"]=(d["minuten"]+[d["minuten"][-1]])[:len(M)]; return p,d
    except Exception: return p,None
if __name__=="__main__":
    K=[a for a in sys.argv[1:] if not a.startswith("--")]; kurz="--kurz" in sys.argv; Z={p:minuten(p) for p in K}; N=8
    with ThreadPoolExecutor(6) as ex: R=list(ex.map(lauf,[(p,n,Z[p]) for p in K for n in range(N)]))
    for p in K:
        r=[d for q,d in R if q==p and d]; n=len(Z[p])
        if not r: print("keine Antwort:",p); continue
        w=[sum(float(d["minuten"][i]) for d in r)/len(r) for i in range(n)]; aus=[n if not d["ausstieg"] else min(n,int(d["ausstieg"])) for d in r]
        print(f"\n== {os.path.basename(p)} · {n} Min · {len(r)} Zuschauer · Sog Ø {sum(w)/n:.1f} · tiefste Minute {min(w):.1f} (Min {w.index(min(w))+1}) · gesehen Ø {100*sum(aus)/len(aus)/n:.0f} % · bis Ende {sum(a==n for a in aus)}/{len(aus)} · noch eine Folge Ø {sum(float(d['weiter']) for d in r)/len(r):.1f} · Krimi/Horror Ø {sum(float(d['krimi']) for d in r)/len(r):.0f}")
        if kurz: continue
        print("  Verlauf:"," ".join(f"{x:.0f}" for x in w)); print("  Ausstieg:",sorted(aus))
        for k in ("langweilig","stark","verwirrt","besser"): print(f"  {k}:"," | ".join(str(d[k]) for d in r if d.get(k)))
