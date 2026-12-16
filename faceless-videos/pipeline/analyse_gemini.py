"""Referenzvideo von Google Gemini ansehen lassen (Bild + Ton als Video, nicht Einzelbilder).

Aufruf:  python3 -I pipeline/analyse_gemini.py <video> <ausgabe-ordner> [modell]
- Der API-Schlüssel liegt NICHT im Code und nicht in einer Datei: der Netzwerk-Proxy der Cloud-Umgebung setzt ihn
  für generativelanguage.googleapis.com automatisch ein (OpenAI-kompatibler Zugang, Authorization: Bearer).
- Das Video wird für die Übertragung verkleinert (480 px breit), Ton bleibt erhalten. Max. ca. 3 Minuten.
- Ergebnis: gemini_analyse.md (Stil-Steckbrief zum Nachbauen)
Datenschutz: Das Video geht zur Analyse an Google. Nur öffentliche/fremde Referenzvideos schicken, keine privaten Inhalte.
"""
import base64, json, os, subprocess, sys, urllib.request, urllib.error

URL = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions"
FRAGE = """Du bist Cutter und Motion-Designer. Analysiere dieses Kurzvideo so genau, dass ein Animator den STIL
(nicht den Inhalt) 1:1 nachbauen kann. Antworte auf Deutsch, in Markdown, mit Zeitstempeln (mm:ss).

1. **Hook (erste 3 Sekunden):** Was passiert Bild für Bild, was wird gesagt, warum bleibt man hängen?
2. **Schnitt-Liste:** jeder Schnitt mit Zeit und Art (harter Schnitt, Jump-Cut, Match-Cut, Wischer, Zoom-Übergang, Blende, Glitch …).
3. **Kamera je Einstellung:** Perspektive (Vogel, Verfolger, Nah …) und Bewegung (Fahrt rein/raus, Schwenk, Orbit, Zoom, Wackeln, statisch), Geschwindigkeit (langsam/schnell, mit Easing?).
4. **Tempo & Rhythmus:** Wie lang sind Einstellungen, wird es schneller/langsamer, wann gibt es Ruhe, wann Spitzen?
5. **Untertitel & Text:** Position, Schrift (Stil, Dicke), Farben, Hintergrund (Pille/Kasten/Kontur), wie viele Wörter pro Einblendung, Animation (Pop, Wackeln, Schreibmaschine …), welche Wörter hervorgehoben.
6. **Grafiken & Overlays:** Etiketten, Pfeile, Icons, Zahlen, Häkchen/Kreuze – wann und wie sie erscheinen.
7. **Look:** 2D/3D, Detailgrad, Farbpalette, Licht/Tageszeit, Effekte (Glow, Unschärfe, Korn, Vignette).
8. **Ton:** Stimme (Geschlecht, Tempo, Energie, Tonfall), Musik (Stil, Lautstärke, Wechsel), Soundeffekte (welche, wann, auf Schnitte/Pops?).
9. **Erzählstruktur:** Abschnitte mit Zeit (Hook → … → Pointe/CTA), Länge gesamt.
10. **Die 5 wichtigsten Stil-Regeln**, die man befolgen muss, damit ein neues Video „genauso wirkt“.
Beschreibe nur, was du wirklich siehst/hörst. Unsicheres als unsicher markieren."""


def frage(modell, b64):
    body = {"model": modell, "messages": [{"role": "user", "content": [
        {"type": "text", "text": FRAGE},
        {"type": "image_url", "image_url": {"url": "data:video/mp4;base64," + b64}}]}]}
    req = urllib.request.Request(URL, data=json.dumps(body).encode(), headers={
        "Content-Type": "application/json", "Authorization": "Bearer proxy-injected"})  # Proxy ersetzt den Platzhalter
    with urllib.request.urlopen(req, timeout=600) as r:
        return json.load(r)["choices"][0]["message"]["content"]


def main(video, out, modell=None):
    os.makedirs(out, exist_ok=True)
    klein = os.path.join(out, "_gemini_klein.mp4")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video, "-t", "180", "-vf", "scale=480:-2", "-r", "30",
                    "-c:v", "libx264", "-crf", "28", "-preset", "veryfast", "-c:a", "aac", "-b:a", "96k", klein], check=True)
    b64 = base64.b64encode(open(klein, "rb").read()).decode()
    os.remove(klein)
    # Pro-Modell ist im kostenlosen Kontingent oft gesperrt (429) → automatisch auf Flash ausweichen
    text = None
    for m in ([modell] if modell else ["gemini-pro-latest", "gemini-flash-latest", "gemini-3-flash-preview", "gemini-flash-lite-latest"]):
        try:
            text = frage(m, b64); modell = m; break
        except urllib.error.HTTPError as e:
            print(f"{m}: HTTP {e.code} – {e.read()[:200]!r}", file=sys.stderr)
    if text is None: sys.exit("Gemini nicht erreichbar (Kontingent/Schlüssel prüfen)")
    with open(os.path.join(out, "gemini_analyse.md"), "w") as f:
        f.write(f"# Gemini-Videoanalyse ({modell})\n\nQuelle: {os.path.basename(video)}\n\n{text}\n")
    print(text)


if __name__ == "__main__":
    main(*sys.argv[1:4])
