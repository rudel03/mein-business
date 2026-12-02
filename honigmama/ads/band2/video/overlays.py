#!/usr/bin/env python3
"""Transparente Text-Overlays (1080x1920) + Endkarte für b2-kochtag-video-09.
Text im sicheren Bereich (oben 230 px, unten 380 px frei). Rendern: node ../render_ads.js nutzt html/jobs.json – hier eigenes Rendern."""
import os, json
H = os.path.dirname(os.path.abspath(__file__)); W = os.path.abspath(os.path.join(H, "../../../work"))
F = f"file://{W}/fonts"
CSS = f"""@font-face{{font-family:FR;src:url({F}/fraunces-latin-700-normal.woff2);font-weight:700}}
@font-face{{font-family:IN;src:url({F}/inter-latin-600-normal.woff2);font-weight:600}}
@font-face{{font-family:IN;src:url({F}/inter-latin-700-normal.woff2);font-weight:700}}
*{{margin:0;padding:0;box-sizing:border-box}} body{{width:1080px;height:1920px;background:transparent;font-family:IN;color:#2E1D10;position:relative;overflow:hidden}}
.card{{position:absolute;left:60px;right:60px;top:250px;background:#F7F3EBF0;border-radius:28px;padding:34px 40px;box-shadow:0 10px 40px rgba(0,0,0,.18)}}
.k{{font-size:28px;letter-spacing:.14em;color:#A97016;font-weight:700}}
h1{{font-family:FR;font-weight:700;font-size:72px;line-height:1.05;margin-top:10px;letter-spacing:-.01em}}
"""
O = [("o1", "KOCHTAG 1", "Rund 3 Stunden kochen."),
     ("o2", "DANACH", "Etwa 20 Portionen im Gefrierfach."),
     ("o3", "IN DEN ERSTEN WOCHEN", "Auftauen, aufwärmen, essen.")]
os.makedirs(os.path.join(H, "html"), exist_ok=True)
for n, k, t in O:
    open(os.path.join(H, "html", n + ".html"), "w").write(f"<!doctype html><meta charset=utf-8><style>{CSS}</style><div class=card><div class=k>{k}</div><h1>{t}</h1></div>")
end = f"""<!doctype html><meta charset=utf-8><style>{CSS} body{{background:#F7F3EB}}
.bk{{position:absolute;left:300px;top:520px;width:480px;height:640px;border-radius:6px 14px 14px 6px;overflow:hidden;box-shadow:0 30px 60px rgba(46,29,16,.35)}} .bk img{{width:100%;height:100%;object-fit:cover}}
.t{{position:absolute;left:70px;right:70px;top:250px;text-align:center}} .pill{{position:absolute;left:0;right:0;top:1230px;text-align:center}}
.pill span{{display:inline-block;background:#E2B450;border-radius:60px;font-weight:700;font-size:40px;padding:22px 44px}}
.f{{position:absolute;left:0;right:0;top:1350px;text-align:center;font-size:32px;font-weight:600;color:#3B2A1C}}</style>
<div class=t><div class=k>HONIGMAMA · BAND 2</div><h1 style="font-size:78px">Vorkochen fürs Wochenbett</h1></div>
<div class=bk><img src="file://{W}/cover/b2.jpg"></div>
<div class=pill><span>19,90 € · sofort als PDF</span></div>
<div class=f>55 Rezepte · 2 Kochtage · 6-Wochen-Plan</div>"""
open(os.path.join(H, "html", "end.html"), "w").write(end)
print("ok")
