# Vorlage: Website für Elektriker (UK)

Demo „Ginnel Electrical“, ein erfundener Betrieb in Leeds. 36 Seiten plus Fehlerseite, rund 23.000 Wörter Englisch, für Computer und Handy. Recherche, Gestaltung, Suchbegriffe und der Ablauf der Kabel-Szene stehen in `PLAN.md`.

**Die Besonderheit:** Auf der Startseite hängen Kabel lose aus einem Sicherungskasten. Beim Scrollen ordnen sie sich, werden angeschlossen und beschriftet, dann geht das Licht an. Beim Zurückscrollen läuft alles rückwärts.

## Bauen und ansehen
```
pip install pillow          # einmalig
python3 build.py            # erzeugt dist/ und dist-vorschau.html
```
- `dist-vorschau.html`: alle Seiten in einer Datei, per Doppelklick im Browser öffnen.
- `dist/`: die fertige Website für den Server (reines HTML, kein WordPress, keine Datenbank). Braucht einen Server, weil die Links mit `/` beginnen: `python3 -m http.server -d dist`.

## Prüfen
```
python3 pruefung/seiten.py             # Titel, Beschreibungen, Überschriften, Links, Textfehler
node pruefung/funktionen.js            # alle Funktionen, sieben Teile gleichzeitig, rund 20 Sekunden
node pruefung/funktionen.js szene      # nur ein Teil: seite formular szene handy breite1 breite2 vorschau
node pruefung/kontrast.js kontrast     # Lesbarkeit auf allen Seiten
node pruefung/kontrast.js laden        # Ladegewicht und Ladezeit bei langsamem 4G
node pruefung/bildrate.js 1            # Bildrate der Szene auf einem vierfach gebremsten Handy
```
Die Prüfungen mit `node` brauchen Playwright mit Chromium.

## Wo steht was
| Datei | Inhalt |
|---|---|
| `betrieb.json` | Firmendaten, Preise, Zeiten, Postleitzahlen |
| `content/standard.json` | die elf Vergleiche „Rushed / How we leave it“ und der Zehn-Minuten-Check |
| `content/services`, `areas`, `advice`, `pages` | Texte der Seiten |
| `build.py` | Seitenaufbau, dazu `TEAM`, `REVIEWS`, `WORK` |
| `src/board.js` | die Kabel-Szene, ein Wert von 0 bis 5 bestimmt das Bild |
| `src/site.js`, `src/site.css` | Bedienung und Gestaltung, Farben ganz oben |
| `zeichnungen/` | erzeugt die Vergleichsbilder: `node zeichnungen/zeichnen.js` |

## Für einen echten Kunden anpassen
1. Ordner kopieren.
2. `betrieb.json`: Name, Adresse, Telefon, WhatsApp, Firmennummer, USt-Nummer, Zeiten, Preise, Postleitzahlen. Danach `node zeichnungen/zeichnen.js`, weil Name und Telefonnummer auch auf gezeichneten Schildern stehen.
3. `demo` auf `false` stellen. Damit verschwinden der Hinweisstreifen und die Google-Sperre (`noindex`), und das Formular sendet wirklich.
4. `form_action` in `betrieb.json` eintragen (Adresse des Formulardienstes). **Ohne diesen Eintrag kommen keine Anfragen an.**
5. In `build.py` ersetzen: `TEAM`, `REVIEWS`, `WORK`, `JOBS_X`. Alles darin ist erfunden.
   - Echte Fotos der Leute und Arbeiten nach `img/`. Die jetzigen Fotos sind mit Higgsfield erzeugt und zeigen niemanden, den es gibt.
   - Nur echte Bewertungen mit Link zum Original. Erfundene Bewertungen sind in UK verboten. Die „Sample“-Hinweise stehen in `quote()`, auf `/reviews/`, `/our-work/` und auf der Startseite.
   - NICEIC- oder NAPIT-Nummer nur nach Prüfung im öffentlichen Register eintragen, Logos nur mit Erlaubnis.
6. **Versprechen prüfen.** Die Website sagt, wie der Betrieb arbeitet (jede Schelle im gleichen Abstand, jeder Kasten beschriftet, Fotos vor dem Schließen). Der Inhaber muss jeden Satz in `content/standard.json` und der Szene (`scene()` in `build.py`) wirklich einhalten. Sonst ist es irreführende Werbung.
7. Texte in `content/` durchgehen. Preise, Namen und Leeds-Ortsangaben stehen auch im Fließtext: `grep -rn "£\|Rob\|Beth\|Callum\|Leeds" content build.py`.
8. `/terms/` und `/privacy/` sind Muster und müssen vor dem Start rechtlich geprüft werden.
9. Logo und Farben ändern, damit nicht zwei Betriebe gleich aussehen: Logo in `build.py`, Farben oben in `src/site.css`.
10. Bauen, alle Prüfungen laufen lassen, auf einem echten iPhone und einem Android-Handy ansehen, dann erst hochladen.

## Regelmäßig nachsehen
- **EV-Zuschuss** (`content/advice/ev-charger-grant.md`, `ev-charger-installation.md`): nach dem 31.03.2027 prüfen, ob und wie er weiterläuft.
- **Vermieterregeln und Leeds Selective Licensing:** Gebühren und Fristen ändern sich.
- `updated` und `updated_text` in `betrieb.json` nur ändern, wenn die Inhalte wirklich geprüft wurden. `tested_text` steht im Fuß unter „Last tested“ und nur nach einem vollständigen Prüflauf ändern.

## Lizenzen
Schrift National Park: SIL Open Font License, Text in `fonts/`.
