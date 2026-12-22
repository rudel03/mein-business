#!/usr/bin/env python3
"""Baut die Band-2-Launch-Anzeigen (4:5 = 1080x1350, 9:16 = 1080x1920).
Fotos: Higgsfield (foto/), Cover/Fotos aus ../../work. Rendern: node render_ads.js
Texte sind mit den Belegen in ANZEIGEN.md abgeglichen – hier nichts ändern, ohne dort zu prüfen."""
import os, json
H = os.path.dirname(os.path.abspath(__file__))
W = os.path.abspath(os.path.join(H, "../../work"))
F = f"file://{W}/fonts"
CSS = f"""@font-face{{font-family:FR;src:url({F}/fraunces-latin-700-normal.woff2);font-weight:700}}
@font-face{{font-family:FR;src:url({F}/fraunces-latin-400-italic.woff2);font-style:italic}}
@font-face{{font-family:IN;src:url({F}/inter-latin-500-normal.woff2);font-weight:500}}
@font-face{{font-family:IN;src:url({F}/inter-latin-700-normal.woff2);font-weight:700}}
*{{margin:0;padding:0;box-sizing:border-box}}
body{{overflow:hidden;font-family:IN;color:#2E1D10;background:#F7F3EB;position:relative}}
.ph{{position:absolute;inset:0}} .ph img{{width:100%;height:100%;object-fit:cover;display:block}}
.fade{{position:absolute;left:0;right:0;top:0;background:linear-gradient(#F7F3EB 0%,#F7F3EBF2 55%,#F7F3EB00 100%)}}
.txt{{position:absolute;left:64px;right:64px}}
.brand{{font-family:FR;font-weight:700;font-size:30px;color:#2E1D10;opacity:.85}}
h1{{font-family:FR;font-weight:700;letter-spacing:-.015em;line-height:1.04;margin-top:18px}}
.sub{{font-weight:500;line-height:1.3;margin-top:18px;color:#3B2A1C}}
.pill{{position:absolute;left:64px;background:#E2B450;border-radius:60px;font-weight:700;font-size:34px;padding:18px 34px;box-shadow:0 8px 24px rgba(46,29,16,.18)}}
.bk{{position:absolute;right:56px;border-radius:5px 12px 12px 5px;overflow:hidden;box-shadow:0 24px 50px rgba(46,29,16,.40);transform:rotate(3deg)}}
.bk img{{width:100%;height:100%;object-fit:cover;display:block}}
.grid{{position:absolute;left:40px;right:40px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}}
.grid img{{width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px;display:block}}
.note{{font-family:FR;font-style:italic}}
"""
COVER = f"file://{W}/cover/b2.jpg"
PILL2 = "Honigmama Band 2 · 19,90 € · PDF"

# id, foto, headline, sub, pill  (Belege: ANZEIGEN.md)
ADS = [
 ("b2-vorkochen-foto-01", "freezer", "2 Kochtage vor der Geburt. Ein Plan für 6 Wochen danach.", "55 Rezepte zum Einfrieren, Einkaufslisten und ein Ablauf auf die Minute.", PILL2),
 ("b2-kochtag-foto-02", "kochtag", "Rund 3 Stunden kochen. Etwa 20 warme Portionen.", "So läuft ein Kochtag aus Band 2: Zeitplan, Einkaufsliste, Etiketten für die Gefriertruhe.", PILL2),
 ("b2-geschenk-foto-03", "geschenk", "Statt Strampler: über 160 warme Portionen.", "Das Wochenbett-Kochbuch als PDF. Sofort per E-Mail verschenkt.", PILL2),
 ("b2-partner-foto-04", "partner", "Einer kocht vor. Für die Zeit nach der Geburt.", "Klare Schritte, eine Einkaufsliste und bei jedem Rezept der Hinweis zum Auftauen und Aufwärmen.", PILL2),
 ("b2-abend-foto-05", "abend", "Warmes Essen, auch wenn keiner Zeit zum Kochen hat.", "Vorgekocht, eingefroren, aufgewärmt. 55 Rezepte fürs Wochenbett.", PILL2),
 ("b2-ugc-foto-06", "ugc", "So sieht ein Gefrierfach nach 2 Kochtagen aus.", "Suppen, Eintöpfe, Frühstück und Snacks für die ersten Wochen mit Baby.", PILL2),
]
GRID = ["S01","C02","S05","A01","C06","F01","E01","S03","C04"]

def page(name, w, h, body):
    open(os.path.join(H, "html", f"{name}.html"), "w").write(
        f"<!doctype html><html><head><meta charset='utf-8'><style>{CSS} body{{width:{w}px;height:{h}px}}</style></head><body>{body}</body></html>")

os.makedirs(os.path.join(H, "html"), exist_ok=True)
jobs = []
for fmt, (w, h) in {"45": (1080, 1350), "916": (1080, 1920)}.items():
    v = fmt == "916"
    top = 230 if v else 64          # Reels/Stories: oben ~14 % frei lassen
    bottom = 380 if v else 64       # unten Bedienelemente
    hs, ss = (84, 38) if v else (76, 34)
    for aid, foto, head, sub, pill in ADS:
        img = f"file://{H}/foto/{foto}_{fmt}.png"
        fade_h = (top + 660) if v else 640
        body = f"""<div class="ph"><img src="{img}"></div><div class="fade" style="height:{fade_h}px"></div>
<div class="txt" style="top:{top}px"><div class="brand">BeeQueen Kitchen</div><h1 style="font-size:{hs}px">{head}</h1><div class="sub" style="font-size:{ss}px">{sub}</div></div>
<div class="bk" style="bottom:{bottom+10}px;width:{250 if v else 230}px;height:{333 if v else 307}px"><img src="{COVER}"></div>
<div class="pill" style="bottom:{bottom}px">{pill}</div>"""
        name = f"{aid}_{fmt}"; page(name, w, h, body); jobs.append([name, w, h])
    # Raster-Anzeige (Grid static) aus den Buchfotos
    imgs = "".join(f'<img src="file://{W}/ph/b2_{g}.jpg">' for g in GRID)
    gtop = (top + 320) if v else 312
    tile = (h - bottom - 120 - gtop - 28) // 3
    gl = (w - (3 * tile + 28)) // 2
    body = f"""<div class="txt" style="top:{top}px"><div class="brand">BeeQueen Kitchen</div><h1 style="font-size:{hs}px">55 Rezepte, die sich gut einfrieren lassen.</h1></div>
<div class="grid" style="top:{gtop}px;left:{gl}px;right:{gl}px">{imgs}</div>
<div class="pill" style="bottom:{bottom}px">{PILL2}</div>"""
    name = f"b2-raster-grid-07_{fmt}"; page(name, w, h, body); jobs.append([name, w, h])
    # Komplett-Paket (Reihen-Mockup)
    body = f"""<div class="ph" style="top:{660 if v else 0}px;bottom:auto;height:1350px"><img src="file://{H}/foto/reihe_45.png"></div><div class="fade" style="height:{(top+470) if v else 470}px;background:linear-gradient(#F7F3EB 0%,#F7F3EBF5 60%,#F7F3EB00 100%)"></div>
<div class="txt" style="top:{top}px"><div class="brand">BeeQueen Kitchen</div><h1 style="font-size:{hs}px">Schwangerschaft, Wochenbett, erstes Jahr.</h1><div class="sub" style="font-size:{ss}px">190 Rezepte und 13 fertige Pläne in einem Paket.</div></div>
<div class="pill" style="bottom:{bottom}px">Honigmama Komplett-Paket · 39,90 € · PDF</div>"""
    name = f"paket-komplett-foto-08_{fmt}"; page(name, w, h, body); jobs.append([name, w, h])
json.dump(jobs, open(os.path.join(H, "html", "jobs.json"), "w"))
print(len(jobs), "Seiten")
