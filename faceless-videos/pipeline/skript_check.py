"""Skript-Prüfung vor der Vertonung: Regeln aus COPYWRITING.md + Testzuschauer (Gemini).

Aufruf:  python3 -I pipeline/skript_check.py <video.json | skript.txt> [--ohne-gemini]
- video.json: nimmt beats[].text; skript.txt: eine Zeile = ein Satz/Beat.
- Gemini-Schlüssel kommt vom Proxy der Cloud-Umgebung (nie im Code).
Ausgabe: Ampel je Regel + Testzuschauer-Urteil; schreibt <ordner>/skript_check.md
"""
import json, os, re, sys, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor

VERBOTEN = [r"\bhallo\b", r"\bhey leute\b", r"\bheute (zeige|erkläre|geht)", r"in diesem video", r"lass uns", r"hast du dich (schon )?(mal|jemals) gefragt",
            r"ende ist .*lost", r"warte bis zum ende", r"bleib bis zum ende", r"\bunglaublich", r"revolutionär", r"\bspannend",
            r"nur \d+ ?% (schaffen|lösen|wissen)", r"das geheimnis:", r"\bnicht (nur )?\w+[,.]? sondern\b"]
VERBOTEN_EN = [r"\bhey guys\b", r"\bwelcome back\b", r"in this video", r"\btoday (we|i)('re|'m| are| am| will)", r"\blet's dive in", r"have you ever wondered",
               r"(wait|stay|watch) (for|until|till) the end", r"\bunbelievable", r"mind-?blowing", r"\bfascinating", r"game.?changer", r"only \d+ ?% of people"]
WPM = 175  # Sprechtempo Orion bei tempo 1.15 (gemessen ~ 166–190)


def lade(pfad):
    if pfad.endswith(".json"):
        cfg = json.load(open(pfad)); return [b["text"] for b in cfg["beats"]]
    return [l.strip() for l in open(pfad) if l.strip()]


def saetze(t):
    return [s.strip() for s in re.split(r"(?<=[.!?])\s+", t) if s.strip()]


def regeln(beats, business=True, lang="de"):
    en = lang == "en"
    out, rot, gelb = [], 0, 0
    alle = [s for b in beats for s in saetze(b)]
    text = " ".join(beats); worte = text.split(); dauer = len(worte) / WPM * 60
    h = saetze(beats[0])[0] if beats else ""; hw = len(h.split())
    def ampel(ok, warn, msg):
        nonlocal rot, gelb
        sym = "🟢" if ok else ("🟡" if warn else "🔴"); rot += sym == "🔴"; gelb += sym == "🟡"; out.append(f"{sym} {msg}")
    ampel(hw <= 12, hw <= 18, f"Erster Satz {hw} Wörter: „{h}“ (Ziel ≤ 12)")
    ampel(40 <= dauer <= 57, 30 <= dauer <= 59, f"Geschätzte Länge {dauer:.0f} s bei {WPM} Wörtern/min")
    zu_lang = [s for s in alle if len(s.split()) > 16]
    ampel(not zu_lang, len(zu_lang) <= 2, f"{len(zu_lang)} Sätze über 16 Wörter" + (f": „{zu_lang[0][:70]}…“" if zu_lang else ""))
    kurz = sum(1 for s in alle if len(s.split()) <= 3)
    ampel(kurz >= 2, kurz >= 1, f"{kurz} Schlag-Sätze (≤ 3 Wörter) für Rhythmus (Ziel ≥ 2)")
    treffer = [(p, s) for s in alle for p in (VERBOTEN_EN if en else VERBOTEN) if re.search(p, s.lower())]
    ampel(not treffer, False, "Verbotene Muster: " + ("keine" if not treffer else "; ".join(f"„{s[:50]}“" for _, s in treffer[:4])))
    fragen = sum(1 for s in alle if s.endswith("?"))
    ampel(fragen <= 3, fragen <= 5, f"{fragen} Fragen im Skript (Rückfrage+Antwort max. 2–3)")
    zahlen = [s for s in alle if len(re.findall(r"\d[\d.,]*", s)) > 2]
    ampel(not zahlen, len(zahlen) <= 1, f"{len(zahlen)} Sätze mit mehr als 2 Zahlen")
    du = sum(1 for w in worte if w.lower().strip(",.!?") in (("you", "your", "you're", "you've", "yours", "yourself") if en else ("du", "dich", "dir", "dein", "deine", "deinen")))
    ampel(du >= 2, du >= 1, f"Du-Ansprache {du}× (Zuschauer reinziehen, Ziel ≥ 2)")
    # Re-Hooks: Beats, die mit Wendungs-/Steigerungswort anfangen oder Zahl/Frage enthalten
    wende = r"\b(but|until|except|so why|now|suddenly|here's|and that's why|that's why|picture)\b|\?|\d" if en else r"\b(und das krasseste|und jetzt|aber|plötzlich|doch|der trick|pro-tipp|stell dir vor)\b|\?|\d"
    rehook = [i for i, b in enumerate(beats) if re.search(wende, b.lower())]
    luecke = max((b - a for a, b in zip([0] + rehook, rehook + [len(beats)])), default=0) * (dauer / max(1, len(beats)))
    ampel(luecke <= 12, True, f"Längste Strecke ohne Re-Hook ≈ {luecke:.0f} s (Ziel ≤ 12 s, grobe Schätzung – nur Warnung)")
    # Regeln 16.12.2026 (Inhaber): Zuschauer macht das Geschäft SELBST. Seit 25.12.2026 KEIN Aufruf am Ende mehr (PRODUKTIONSREGELN §7)
    erst = beats[0] if beats else ""
    ampel(bool(re.search(r"\b(du|dich|dir|dein\w*|you|your|you're|you've|yourself)\b", erst.lower())), True, f"Zuschauer im ersten Satz angesprochen: „{erst}“ (PRODUKTIONSREGELN §6)")
    dritte = re.findall(r"\b(dieser typ|der typ|dieser kerl|er verdient|er kassiert|er macht|er darf|sein geld|seine kohle|der chef)\b", text.lower())
    unt = sum(1 for b in beats if re.search(r"\b(du verdienst|du kassierst|du nimmst|deine kunden|dein geschäft|du machst|du brauchst|du kaufst|du stellst|du fährst|du verlangst|du startest)\b", b.lower()))
    if business:  # Unternehmer-Perspektive gilt nur für den Kanal geschaeftsmodelle
        ampel(not dritte and unt >= 3, False, f"Perspektive: Du = Unternehmer ({unt} Zeilen, Ziel ≥ 3); dritte Person: {sorted(set(dritte)) or 'keine'}")
    cta = re.search(r"\b(kommentar\w*|kommentier\w*|schreib\S*\s.{0,25}(drunter|runter|rein|unten|kommentar)|folgt? (uns|mir|für)|abonnier\w*|teil das|schick das|comments?|follow|subscribe|tell me|save this)\b", " ".join(beats[-3:]).lower())
    ampel(not cta, False, "Kein Aufruf am Ende" if not cta else f"Aufruf am Ende gefunden („{cta.group(0)}“): streichen, die Frage gehört in die Beschreibung")
    return out, rot, gelb, dauer


PERSONEN = ["ein 16-jähriger Schüler, der abends im Bett durch TikTok scrollt und nach 2 Sekunden Langeweile wegwischt",
            "eine 24-jährige Studentin, die in der Bahn Reels schaut, Clickbait hasst, aber gerne etwas Neues lernt",
            "ein 34-jähriger Handwerker, der in der Pause YouTube Shorts schaut, skeptisch ist und Übertreibungen sofort durchschaut"]

PERSONEN_EN = ["a 17-year-old US high school student scrolling TikTok in bed who swipes after 2 seconds of boredom",
               "a 25-year-old woman from the UK watching Reels on the train who hates clickbait but likes learning something new",
               "a 36-year-old American mechanic watching YouTube Shorts on his break, skeptical, spots exaggeration and technical nonsense instantly"]

TESTER = """Du bist {person}. Du scrollst durch TikTok/Reels/Shorts und wischt sehr schnell weg.
Unten steht das Sprechskript eines Kurzvideos (Satz für Satz, mit geschätzter Sekunde). Sei ehrlich und hart, nicht höflich.
Antworte auf Deutsch in Markdown:
1. **Hook-Note 1–10** und warum. Würdest du nach Satz 1 bleiben?
2. **Satz für Satz:** markiere jeden Satz mit ✅ (bleibe), ⚠️ (wird langweilig) oder ❌ (hier wische ich weg) + 1 kurzer Grund.
3. **Wahrscheinliche Abbruchstelle** (Sekunde) und warum.
4. **3 bessere Hooks** (je max. 12 Wörter), die mehr Neugier erzeugen, ohne Zahlen zu erfinden oder zu übertreiben.
5. **Die 3 wichtigsten Änderungen**, damit du bis zum Ende schaust.
Kanal-Ton: {ton}
PFLICHT-ELEMENTE dieses Formats (vom Kanalbetreiber festgelegt – NICHT streichen, nur besser/schneller/spannender machen): {pflicht}
HARTE REGELN für deine Vorschläge: keine erfundenen Fakten oder Zahlen; keine Einkommens-/Reichtumsversprechen („wird reich“, „macht X € im Monat“ als Hook) – Beträge nur als „Umsatz“ bzw. Beispielrechnung; keine Ende-Teaser („warte bis zum Ende“); keine Beleidigungen echter Personen/Firmen.

SKRIPT:
{skript}"""


PFLICHT = "Zuschauer macht das Geschäft SELBST (Du-Perspektive als Unternehmer, nicht Kunde); KEIN Aufruf am Ende, das Video endet mit der Geschichte; Hook ohne Einleitung; einfache Erklärung für Leute ohne Vorwissen; kurze Rechnung zum Mitrechnen (Menge × Preis = Umsatz) mit ehrlichem Kosten-Hinweis; absurder Plotwist mit trockener Pointe am Ende"


def lies_note(txt):
    """Hook-Note aus der Antwort. Die Überschrift „Hook-Note 1–10“ ist KEINE Note (Fehler bis 22.12.2026: wurde als 1 gelesen)."""
    ab = re.search(r"Hook-Note", txt or "")
    if not ab: return None
    t = re.sub(r"1\s*(?:[–—-]|bis)\s*10", "", txt[ab.end():ab.end() + 400])
    n = re.search(r"(?<![\d.,])(10|[1-9])(?:[.,]\d)?\s*(?:/|von)\s*10", t) or re.search(r"^[^0-9]{0,40}(10|[1-9])(?!\d)", t)
    return int(n.group(1)) if n else None


def testzuschauer(beats, ton, lang="de"):
    t, zeilen = 0.0, []
    for i, b in enumerate(beats, 1):
        zeilen.append(f"{i}. [{t:4.0f}s] {b}"); t += len(b.split()) / WPM * 60
    zusatz = "\n\nDas Skript ist ENGLISCH (Zielgruppe US/UK). Bewerte auch, ob es wie ein Muttersprachler klingt. Hook-Vorschläge auf Englisch, Begründung auf Deutsch." if lang == "en" else ""

    def frage(person):
        m, txt = frage_gemini(TESTER.format(person=person, ton=ton, pflicht=PFLICHT, skript="\n".join(zeilen)) + zusatz)
        return person.split(",")[0], lies_note(txt), txt, m

    with ThreadPoolExecutor(3) as pool:  # gleichzeitig statt nacheinander
        ergebnisse = list(pool.map(frage, PERSONEN_EN if lang == "en" else PERSONEN))
    return ergebnisse


def frage_gemini(prompt):
    for m in ["gemini-pro-latest", "gemini-flash-latest", "gemini-3-flash-preview", "gemini-flash-lite-latest"]:
        body = {"model": m, "messages": [{"role": "user", "content": prompt}]}
        req = urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", data=json.dumps(body).encode(),
                                     headers={"Content-Type": "application/json", "Authorization": "Bearer proxy-injected"})
        for versuch in range(3):
            try:
                with urllib.request.urlopen(req, timeout=300) as r:
                    return m, json.load(r)["choices"][0]["message"]["content"]
            except urllib.error.HTTPError as e:
                body429 = e.read().decode(errors="ignore"); print(f"{m}: HTTP {e.code}", file=sys.stderr)
                if e.code == 429 and "per day" not in body429 and m != "gemini-pro-latest":
                    import time; time.sleep(20 * (versuch + 1)); continue  # Minutenlimit im Gratis-Kontingent
                break
    return None, "Testzuschauer nicht erreichbar (Gemini-Kontingent/Schlüssel)."


def main():
    pfad = sys.argv[1]; beats = lade(pfad)
    ton = "frech, Jugendsprache, für Dumme erklärt, absurder Plotwist"
    kj = None
    k = None; lang = "de"
    if pfad.endswith(".json"):
        cfg = json.load(open(pfad)); k = cfg.get("kanal"); lang = cfg.get("lang", "de")
        if k:
            kj = os.path.join(os.path.dirname(__file__), "..", "kanaele", k, "kanal.json")
            if os.path.exists(kj):
                kd = json.load(open(kj)); ton = kd.get("ton", ton)
                global PFLICHT
                if kd.get("aufbau"): PFLICHT = " → ".join(kd["aufbau"])
    business = k == "geschaeftsmodelle"
    if business:
        ton += ("\nPrüfe auch die Neugier im Verlauf. Welche konkrete Frage stellt sich dir "
                "jeweils zum Geschäft? Nenne die Zeile der ersten Spur, die Antwort und "
                "die nächste Frage. Markiere leere Versprechen, vorweggenommene Antworten "
                "und offene Fragen. Würdest du auch ohne die Pointe bis zur Rechnung bleiben? "
                "Ergibt sich der absurde Schluss aus einem schon gezeigten Detail?")
    # Ohne Kanal-Angabe (alte Videos) gilt weiter die Business-Regel
    out, rot, gelb, dauer = regeln(beats, business=business or not k, lang=lang)
    noten = []
    bericht = ["# Skript-Check", "", f"Datei: `{pfad}` · {len(beats)} Beats · ≈ {dauer:.0f} s", "", "## Regeln (COPYWRITING.md)"] + out
    if "--ohne-gemini" not in sys.argv:
        ergebnisse = testzuschauer(beats, ton, lang)
        noten = [n for _, n, _, _ in ergebnisse if n is not None]
        if noten: bericht += ["", f"## 🎯 Hook-Note der 3 Testzuschauer: Ø {sum(noten) / len(noten):.1f}/10 ({', '.join(str(n) for n in noten)})"]
        for person, note, txt, m in ergebnisse:
            bericht += ["", f"## Testzuschauer: {person} ({m or '–'})", txt or "–"]
    urteil = "✅ bereit für die Stimme" if rot == 0 else "❌ erst überarbeiten"
    if business:
        offen = []
        if not 40 <= dauer <= 57:
            offen.append("Längenschätzung außerhalb 40–57 s, Laufzeit vor der Vertonung klären")
        if len(noten) != len(PERSONEN):
            offen.append("drei vollständige Testurteile fehlen")
        elif sum(noten) / len(noten) < 7:
            offen.append("Testurteile im Mittel unter 7/10")
        if offen:
            urteil = "⏸ " + " · ".join(offen) + (" · rote Regeln beheben" if rot else "")
        elif not rot:
            urteil = "Neugier und Auflösungen nach COPYWRITING §18 redaktionell prüfen"
        bericht += ["", "## Business Bruder · Neugier",
                    "Frage → konkrete Spur → Antwort → nächste Frage. "
                    "Zeilen im aktuellen Text belegen. Alle Geschäftsfragen vor der Pointe auflösen."]
    bericht += ["", f"**Ergebnis:** {rot} rot, {gelb} gelb → " + urteil]
    txt = "\n".join(bericht)
    open(os.path.join(os.path.dirname(os.path.abspath(pfad)), "skript_check.md"), "w").write(txt)
    print(txt)


if __name__ == "__main__":
    main()
