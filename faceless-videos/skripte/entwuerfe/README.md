# Business Bruder · zwei Skriptentwürfe

Beide Entwürfe haben zwölf Erzählabschnitte und einen gesprochenen Aufruf. Die Zeiten sind Schätzungen bei 175 Wörtern pro Minute. Genaue Zeiten und die Länge von 60–75 Sekunden am fertigen Schnitt kontrollieren. Die Texte sind noch nicht vertont. Der lokale Regelcheck meldet für beide Texte null rote und null gelbe Punkte. Die drei Gemini-Testurteile fehlen. Vor Vertonung mit der jeweils aktuellen JSON-Datei erneut prüfen.

## Lagerboxen · ca. 67 Sekunden

[Sprechtext](lagerbox/skript.json) · [Zehn Einstiege](lagerbox/hooks.md)

| Frage im Kopf | Erste Spur | Auflösung | Anschluss |
|---|---|---|---|
| 1–2 · Wie passen 13 Abrechnungen in zwölf Monate? | 3–4 · Ben will sein Sofa nur vier Wochen lagern. | 5–6 · Vier Wochen kosten 100 €. In 52 Wochen passen 13 solcher Zeiträume. | Das Sofa war kostenlos. Wie viel zahlt Ben für den Platz? |
| 5–6 · Was kostet der Platz für das Jahr? | 6 · Rechnungen im Kalender zählen. | 7 · 13 × 100 € ergeben 1.300 €. Das Schild am Sofa erst jetzt zeigen. | Warum ist die Halle bei gut zahlenden Mietern trotzdem riskant? |
| 8 · Wie viele Boxen dürfen leer stehen? | 9 · 1.500 € Kosten pro vier Wochen, 100 € pro Box. | 10 · 15 von 20 decken die Kosten. Bei voller Halle bleiben 500 € vor Steuern und eigener Arbeit. | 11–12 · Der Mietstreit dreht die Rollen um. Die vier Wochen kehren als Frist zurück. |

[MyPlace Berlin Mitte](https://www.myplace.de/de/standorte/berlin/berlin-mitte) nennt eine Abrechnung alle vier Wochen und für 3–5 m² einen Einstiegspreis von 24,39 € pro Woche beim Abruf. 25 € sind der angenommene Wochenpreis im Rechenbeispiel. Vergleich über genau 52 Wochen ohne Rabatte. 13 Rechnungen bedeuten keine zusätzliche Miete bei identischem Wochenpreis. 20 gleich große Boxen, vollständige Zahlung und 1.500 € Gesamtkosten pro Periode sind vereinfachte Annahmen auf einheitlicher Preisbasis. Umsatzsteuer bleibt ausgeklammert. Vor Produktion die aktuellen Konditionen prüfen. Das Sofa und der Anwaltsbrief sind erfunden.

## Graffiti · ca. 70 Sekunden

[Sprechtext](graffiti/skript.json) · [Zehn Einstiege](graffiti/hooks.md)

| Frage im Kopf | Erste Spur | Auflösung | Anschluss |
|---|---|---|---|
| 1 · Wie kommen drei Wörter auf 300 €? | 2–4 · Der Vermieter schickt ein Foto mit Maßen. Das Anfangsbild zeigt eine Reinigung. | 5 · 3 × 2 m ergeben 6 m² zu je 50 €. | Was kann den Auftrag ruinieren? |
| 2–3 · Weshalb hoffst du auf eine dreckige Wand? | 6–7 · Reiniger an einer Ecke testen. Erst die behandelte Stelle zeigen. | 8 · Beim Zurücktreten wird der Kontrast sichtbar. Der Vermieter fragt nach einem Angebot für die ganze Wand. | Die Anfrage zählt noch nicht zum Umsatz. Was bleibt vom ersten Auftrag? |
| 8–9 · Wie viel bleibt pro Stunde? | 9 · 120 € angenommene Kosten abziehen. | 10 · 180 € geteilt durch vier Stunden ergeben 45 € vor Steuern. | 11–12 · Die Fläche der Antwort sprengt das bisherige Maß. |

[Kostencheck](https://kostencheck.de/graffiti-entfernen-kosten) nennt zur Orientierung 30–70 € pro m², abhängig von Untergrund und Verfahren. Der Ansatz von 50 € pro m², der Zeitbedarf, die Kosten und die mögliche Folgeanfrage sind Teil der Beispielgeschichte. Alle Beträge auf gleicher Basis ohne Umsatzsteuer. Die Szene spielt mit dem Größenunterschied zwischen der ersten Botschaft und der Antwort. Kein zusätzlicher Auftrag wird als gesicherte Einnahme gerechnet.

## Erneut prüfen

Vom Verzeichnis `faceless-videos` aus die Prüfungen starten.

```sh
python3 -I pipeline/skript_check.py skripte/entwuerfe/lagerbox/skript.json
python3 -I pipeline/skript_check.py skripte/entwuerfe/graffiti/skript.json
```

Die Tabelle nach Änderungen am Sprechtext mit den neuen Zeilen abgleichen. Im Produktionsskript die geprüften Texte einschließlich Schlussaufruf übernehmen. Den Check am finalen video.json wiederholen.
