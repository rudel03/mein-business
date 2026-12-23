# Referenz 01 – drei Zeichentrick-Erklärvideos (Bildschirmaufnahme, 23.12.2026)

Aufnahme 44,8 s mit drei Ausschnitten aus X-Beiträgen: **A** Lichtteilchen reist von der Sonne zur Katze, **B** rotes Blutkörperchen fährt durch den Körper, **C** Monopol als gieriges Münz-Monster. Die Datei selbst ist fremd und wird nicht gespeichert.

**Nicht gemacht:** `referenz.sh`/`analyse_struktur.py` (Schnitt- und Tempomessung). In der Aufnahme sind App-Rahmen und Wischen zu sehen, das verfälscht die Messung. Grundlage sind Abschrift und eigene Bildansicht.

## Was der Inhaber will (Wortlaut)
- „3 videos mit dem stil der übernommen werden muss“
- „die hook soll lieber eine frage stellen die sich alle immer stellen aber auf die keiner eine antwort hat und danach soll darauf geantwortet werden“
- „die stimmen sind alle nicht so gut wähl eine andere erzähler erklärer stimme“ (gemeint: Max, Julian, Mark, Brooks)
- „natürlich im hochformat“

## Stil-Regeln
1. Flacher 2D-Trickfilm mit satten Verläufen (Indigo, Magenta, Orange, Türkis) und starkem Leuchten.
2. Das Unsichtbare wird zur Figur: große Augen, Brauen, Mund, kleine Arme.
3. Die Figur hat **einen Job** und ein Hindernis. Sie handelt, sie steht nicht daneben.
4. Tiefe durch Ebenen: Vordergrund, Figur, Hintergrund bewegen sich verschieden schnell.
5. Große Zahl oder 1–3 Wörter in kleinem bunten Kasten, der aufwischt.
6. Übergänge mit Kreisblende, Farbwisch oder hartem Schnitt auf einen Knall.
7. Immer Bewegung, auch in ruhigen Bildern (Atmen, Blinzeln, Teilchen).
8. Fette runde Schrift.

## Text-Mechanik
- Sehr kurze Sätze, ein Bild pro Satz („It has one job.“).
- Riesige Zahl neben winzigem Alltag.
- Trockene Pointe: die ganze Reise endet bei etwas Banalem.
- Unser Zusatz: Hook = Frage, die sich jeder stellt.

## Umsetzung bei uns
`engine2d/` (Zeichenmaschine, Figuren, Untertitel), `pipeline/make_2d.py` (Stimme → Wortzeiten → Bild → Soundeffekte). Probe: `skripte/e002-hypnic-jerk/`.

## Nicht übernehmen
Namen und Logos der Vorlagen, deren Figuren (gelbe Flamme, Blutkörperchen mit Stirnband, Münz-Monster), Texte, Stimmen, Musik.
