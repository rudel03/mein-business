# Stil – warum-ist-das-so

**Format-Satz (Vorschlag, Inhaber bestätigt):** Eine Frage, die sich jeder stellt und kaum jemand beantworten kann, beantwortet in unter 1 Minute mit Zeichentrick-Figuren, die das Unsichtbare spielen.

Der frühere Startstil (3D-Low-Poly, Dinge aufschneiden) ist seit 23.12.2026 ersetzt.

## Referenzen
| Nr | Vorlage | Was dem Inhaber daran gefällt | Analyse |
|---|---|---|---|
| 01 | drei 2D-Trickfilm-Erklärer | „stil der übernommen werden muss“; 24.12. zur ersten Fassung: „soll smoother animiert werden und detailreicher sein so wie von kurzgesagt die videos“ | `referenzen/01/ZUSAMMENFASSUNG.md` |

## Regeln
- **Hook = die Frage selbst**, höchstens 12 Wörter: stellt sich jeder, kaum jemand kennt die Antwort. Danach wird sie wirklich beantwortet.
- **Bild 1 = verrücktestes Bild**, ohne Ton verständlich (Standbilder bei 0,0 s und 0,5 s ansehen).
- **Hochformat 1080×1920**, unter 60 Sekunden.
- **Feste Figuren:** Gehirn, Tagschicht (orange, Mütze, Koffer), Nachtschicht (blau, Schlafmütze, Laterne), der Schläfer mit grünen Haaren. Neue Themen bekommen neue Figuren im selben Look.
- **Ein Satz = ein sichtbarer Schritt.** Spätestens alle 4 s neues Bild oder neuer Ausschnitt.
- **Kästen** neben die Figur, nie über den Untertitel. Untertitel 2–3 Wörter im unteren Drittel, aktuelles Wort gelb.
- **Soundeffekte** nie auf ein Schlüsselwort legen (e002: „misfires“ wurde vom Blitz verdeckt). Nach dem Mischen das fertige Video noch einmal abschreiben lassen und mit dem Skript vergleichen.
- **Ehrlich bleiben:** Ist die Antwort nicht gesichert, sagt das Video das.
- **Ende:** trockene Pointe, dann Folgen + Frage an die Zuschauer.

## Flüssig und detailreich (Inhaber 24.12.2026)
- **60 Bilder/s mit Bewegungsunschärfe** (5 Zwischenbilder je Bild, 16 in Übergängen, macht `engine2d/lib.js` selbst).
- **Nichts springt:** Gesichter und Haltungen laufen über `kf()` ineinander, Bewegungen über Federn `spr()` mit leichtem Nachschwingen. Jede Figur atmet, blinzelt, hat Restbewegung.
- **Kamera immer leicht in Bewegung.** Übergang = Hineinzoomen, Herauszoomen oder Schwenk. Harter Schnitt nur auf einen Knall oder ein Erschrecken.
- **Bild bis unten ausgestaltet:** mindestens Hintergrund, Mittelgrund, Figur und kleine schwebende Dinge. Keine leere Hälfte.
- **Licht:** Verlauf, Kantenlicht und Schatten auf jeder Form (`edge()`), Leuchten bei Lichtquellen.
- **Prüfen:** Standbild je Szene, dazu Bilder mitten in jedem Übergang (dort waren die Fehler: sichtbare Bildkanten, Doppelbilder).
- Bausteine wiederverwenden: Figuren in `engine2d/figuren.js`, Kulissen in `engine2d/kulissen.js`.
- Eigene Figuren und Texte. Nur die Machart ist Vorbild, nie Figuren oder Logo der Vorlage.

## Themen-Test (alle 4 müssen ja sein)
1. Hat sich das fast jeder schon gefragt?
2. Weiß es kaum jemand?
3. Gibt es darin etwas Unsichtbares, das eine Figur spielen kann?
4. Gibt es eine gute Quelle?
