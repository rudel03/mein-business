# Vorlage: Website für Elektriker (UK)

Demo „Ginnel Electrical“, ein erfundener Betrieb in Leeds. 36 Seiten, rund 19.000 Wörter, fertig für Computer und Handy. Aufbau, Keywords und Gestaltung stehen in `PLAN.md`.

## Bauen und ansehen
```
pip install pillow          # einmalig
python3 build.py            # erzeugt dist/ und dist-vorschau.html
```
- `dist-vorschau.html`: alle Seiten in einer Datei, per Doppelklick im Browser öffnen.
- `dist/`: die fertige Website für den Server (reines HTML, kein WordPress, keine Datenbank).

## Prüfen
```
python3 pruefung/seiten.py      # Titel, Beschreibungen, Überschriften, Links, Textfehler
node pruefung/funktionen.js     # Schalter, Menü, Preisfinder, Postleitzahl, Formular, alle Breiten, Vorschau
node pruefung/kontrast.js       # Lesbarkeit auf allen Seiten, Ladegewicht
```

## Für einen echten Kunden anpassen
1. Ordner kopieren.
2. `betrieb.json`: Name, Adresse, Telefon, WhatsApp, Firmennummer, USt-Nummer, Zeiten, Preise, Postleitzahlen.
3. `demo` auf `false` stellen. Damit verschwinden der Hinweisstreifen und die Google-Sperre (`noindex`), und das Formular sendet wirklich.
4. `form_action` in `betrieb.json` eintragen (Adresse des Formulardienstes). **Ohne diesen Eintrag kommen keine Anfragen an.**
5. In `build.py` ersetzen: `TEAM`, `REVIEWS`, `WORK`, `JOBS_X`. Alles darin ist erfunden.
   - Echte Fotos der Leute und Arbeiten nach `img/`. Die jetzigen Bilder sind mit Higgsfield erzeugt und zeigen niemanden, den es gibt.
   - Nur echte Bewertungen mit Link zum Original. Erfundene Bewertungen sind in UK verboten. Die „Sample“-Hinweise stehen in `quote()`, auf `/reviews/`, `/our-work/` und auf der Startseite.
   - NICEIC- oder NAPIT-Nummer nur nach Prüfung im öffentlichen Register eintragen, Logos nur mit Erlaubnis.
6. Texte in `content/` durchgehen. Preise, Namen und Leeds-Ortsangaben stehen auch im Fließtext: `grep -rn "£\|Rob\|Beth\|Callum\|Leeds" content build.py`.
7. `/terms/` und `/privacy/` sind Muster und müssen vor dem Start rechtlich geprüft werden.
8. Bauen, alle drei Prüfungen laufen lassen, dann erst hochladen.

## Regelmäßig nachsehen
- **EV-Zuschuss** (`content/advice/ev-charger-grant.md`, `ev-charger-installation.md`): Nach dem 31.03.2027 prüfen, ob und wie er weiterläuft.
- **Vermieterregeln und Leeds Selective Licensing:** Gebühren und Fristen ändern sich.
- `updated` und `updated_text` in `betrieb.json` nur ändern, wenn die Inhalte wirklich geprüft wurden.

## Lizenzen
Schriften Archivo und Atkinson Hyperlegible Next: SIL Open Font License, Texte in `fonts/`.
