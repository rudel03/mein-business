"""Zweite Gemini-Runde: Skript-Mechanik eines Referenzvideos als strukturierte Daten + Einsortieren ins Wissen.

Aufruf:  python3 -I pipeline/analyse_struktur.py <video> <referenz-ordner> <kanal-id>
Braucht analyse.json (Transkript mit Wortzeiten) im Referenz-Ordner (von analyse_referenz.py).
Schreibt:
  <ordner>/struktur.json                 – Hook, Formel, Satz-für-Satz Info/Frage-Kette, offene Schleifen, Re-Hooks, Payoffs,
                                           Techniken, Ton, Zielgruppe, Länge, CTA, Loop, was wir übernehmen/vermeiden
  wissen/hook-bibliothek.md              – Hook der Vorlage (Wortlaut, Formel, Bild, Kanal-Eignung) wird angehängt
  wissen/referenz-log.md                 – eine Zeile pro analysiertem Video (Datum, Kanal, Kernerkenntnisse)
  kanaele/<kanal>/lernen.md              – Abschnitt „Aus Referenzen“ wird ergänzt
"""
import base64, datetime, json, os, re, subprocess, sys, time, urllib.error, urllib.request

URL = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions"
WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

FRAGE = """Du analysierst ein Kurzvideo als Skript-Mechaniker. Unten das Transkript mit Zeitstempeln (aus Whisper).
Sieh dir das Video an UND nutze das Transkript. Antworte NUR mit gültigem JSON (keine Erklärung davor/danach) nach diesem Schema:
{{
 "hook": {{"satz": "...", "bild_0_3s": "...", "text_overlay": "...", "formel": "eine aus: absurder_fakt|widerspruch|direkte_frage|mitten_in_der_szene|herausforderung|unmoegliche_zahl|du_situation|verbot|warnung|geheimnis|vorher_nachher|liste|andere", "warum_wirkt_er": "..."}},
 "satz_kette": [{{"t": "mm:ss", "satz": "...", "liefert_info": "...", "oeffnet_frage": "... oder leer", "beantwortet_frage_von": "mm:ss oder leer"}}],
 "offene_schleifen": [{{"geoeffnet": "mm:ss", "frage": "...", "aufgeloest": "mm:ss oder nie"}}],
 "re_hooks": [{{"t": "mm:ss", "mittel": "Zahl|Wendung|Ortswechsel|Frage|Witz|Soundeffekt|Bildwechsel|andere", "beschreibung": "..."}}],
 "payoff": {{"wann": "mm:ss", "was": "..."}},
 "techniken": ["konkrete Techniken mit Zeitstempel, z. B. 'Du-Ansprache 0:04', 'Kontrast 0:12', 'Steigerung 0:30–0:45'"],
 "ende": {{"loop": true, "cta": "...", "pointe": "..."}},
 "ton": "...", "zielgruppe_vermutet": "...", "laenge_s": 0, "woerter_pro_satz_mittel": 0,
 "uebernehmen": ["3–6 konkrete, übertragbare Regeln für unsere Videos (Stil/Mechanik, KEIN Inhalt kopieren)"],
 "vermeiden": ["was an diesem Video schwach ist oder wir nicht machen dürfen"],
 "passt_zu_kanaelen": ["geschaeftsmodelle|wie-gemacht|wahre-storys|raetsel|psychotricks|tier-fakten|absurde-gesetze|rap-woertlich"]
}}

TRANSKRIPT:
{transkript}"""


def gemini(prompt, video_b64):
    inhalt = [{"type": "text", "text": prompt}]
    if video_b64: inhalt.append({"type": "image_url", "image_url": {"url": "data:video/mp4;base64," + video_b64}})
    for m in ["gemini-pro-latest", "gemini-flash-latest", "gemini-3-flash-preview", "gemini-flash-lite-latest"]:
        body = {"model": m, "messages": [{"role": "user", "content": inhalt}]}
        req = urllib.request.Request(URL, data=json.dumps(body).encode(), headers={
            "Content-Type": "application/json", "Authorization": "Bearer proxy-injected"})  # Proxy setzt den echten Schlüssel
        for versuch in range(3):
            try:
                with urllib.request.urlopen(req, timeout=600) as r:
                    return m, json.load(r)["choices"][0]["message"]["content"]
            except urllib.error.HTTPError as e:
                body429 = e.read().decode(errors="ignore")
                if e.code == 429 and "per day" not in body429 and m != "gemini-pro-latest": time.sleep(20 * (versuch + 1)); continue
                break
    sys.exit("Gemini nicht erreichbar")


def main(video, ordner, kanal):
    aj = json.load(open(os.path.join(ordner, "analyse.json")))
    zeilen, satz, start = [], [], None
    for w in aj.get("wort_zeiten", []):
        if start is None: start = w["s"]
        satz.append(w["w"])
        if re.search(r"[.!?]$", w["w"]):
            zeilen.append(f"[{int(start // 60)}:{int(start % 60):02d}] {' '.join(satz)}"); satz, start = [], None
    if satz: zeilen.append(f"[{int((start or 0) // 60)}:{int((start or 0) % 60):02d}] {' '.join(satz)}")
    klein = os.path.join(ordner, "_klein.mp4")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video, "-t", "180", "-vf", "scale=480:-2", "-c:v", "libx264", "-crf", "30",
                    "-preset", "veryfast", "-c:a", "aac", "-b:a", "64k", klein], check=True)
    b64 = base64.b64encode(open(klein, "rb").read()).decode(); os.remove(klein)
    m, txt = gemini(FRAGE.format(transkript="\n".join(zeilen)), b64)
    roh = re.sub(r"^```(json)?|```$", "", txt.strip(), flags=re.M).strip()
    try:
        d = json.loads(roh)
    except json.JSONDecodeError:
        roh = roh[roh.find("{"):roh.rfind("}") + 1]; d = json.loads(roh)
    d["_modell"] = m; d["_quelle"] = os.path.basename(video); d["_kanal"] = kanal; d["_datum"] = datetime.date.today().isoformat()
    json.dump(d, open(os.path.join(ordner, "struktur.json"), "w"), ensure_ascii=False, indent=1)

    # --- ins Wissen einsortieren ---
    w = os.path.join(WURZEL, "wissen"); os.makedirs(w, exist_ok=True)
    ref = os.path.relpath(ordner, WURZEL)
    h = d.get("hook", {})
    hb = os.path.join(w, "hook-bibliothek.md")
    if not os.path.exists(hb):
        open(hb, "w").write("# Hook-Bibliothek (aus Referenzvideos, automatisch)\n\nNur als Muster/Formel nutzen, nie wörtlich übernehmen.\n\n| Datum | Kanal | Formel | Hook (Wortlaut der Vorlage) | Bild 0–3 s | Warum er wirkt | Referenz |\n|---|---|---|---|---|---|---|\n")
    clean = lambda s: str(s or "").replace("|", "/").replace("\n", " ")
    open(hb, "a").write(f"| {d['_datum']} | {kanal} | {clean(h.get('formel'))} | {clean(h.get('satz'))} | {clean(h.get('bild_0_3s'))} | {clean(h.get('warum_wirkt_er'))} | `{ref}` |\n")
    rl = os.path.join(w, "referenz-log.md")
    if not os.path.exists(rl):
        open(rl, "w").write("# Referenz-Log (jedes analysierte Video)\n\n| Datum | Kanal | Länge | Schleifen | Re-Hooks | Übernehmen | Vermeiden | Ordner |\n|---|---|---|---|---|---|---|---|\n")
    open(rl, "a").write(f"| {d['_datum']} | {kanal} | {d.get('laenge_s', '')} s | {len(d.get('offene_schleifen', []))} | {len(d.get('re_hooks', []))} | "
                        f"{clean('; '.join(d.get('uebernehmen', [])[:3]))} | {clean('; '.join(d.get('vermeiden', [])[:2]))} | `{ref}` |\n")
    ln = os.path.join(WURZEL, "kanaele", kanal, "lernen.md")
    if os.path.exists(ln):
        open(ln, "a").write(f"\n### Aus Referenz `{ref}` ({d['_datum']})\n" + "".join(f"- {x}\n" for x in d.get("uebernehmen", [])) +
                            "".join(f"- ⚠️ vermeiden: {x}\n" for x in d.get("vermeiden", [])))
    print(json.dumps({k: d[k] for k in ("hook", "uebernehmen", "vermeiden") if k in d}, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main(*sys.argv[1:4])
