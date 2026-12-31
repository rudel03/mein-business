# Kanal „Der siebte Hinweis“ (Arbeitsname, Langvideos, Deutsch)

**Ein Satz:** Berühmte Rätsel der Geschichte, gelöst an einem echten Fundstück, in sieben Hinweisen.

Entschieden am 31.12.2026 nach Kritik des Inhabers („ist das aber allgemein nicht ein thema für ein short? … wie in einem dopamin loop“). Belege, Kanalvergleich mit Flops und Grenzen: `research_notes/YouTube Longform Faceless Strategie/nische_entscheidung.md`. Themen: `themen.md`. Vorlage: `skripte/lang-001-bernsteinzimmer/`. **Abnahme durch den Inhaber offen, nichts gepostet.**

## Aufbau jeder Folge (rund 12 Minuten, rund 1.700 Wörter; Marcel spricht mit Pausen gemessen 141 Wörter pro Minute)
1. **Einstieg, 60 Sekunden:** „Stell dir vor …“, der Zuschauer erlebt den Fund selbst, an einem alltäglichen Ort. Kein Tod und kein Verbrechen in den ersten Sekunden, das färbt das ganze Video düster. Warum passt es nicht zur bekannten Geschichte? Dann das Rätsel. Dann drei Möglichkeiten, der Zuschauer tippt eine. Dann drei Hinweise anteasern, die neugierig machen, weil sie nicht zusammenpassen (Tapete, Ameise, ein Wort).
2. **Sieben Hinweise.** Jeder = eigener Ort, eigenes Jahr, eigene kleine Geschichte mit Pointe, 60 bis 130 Sekunden. Am Ende jedes Hinweises steht der Tipp-Stand anders als vorher.
3. **Ein roter Faden mit Gefühl:** etwas, das wiederkommt und jedes Mal mehr bedeutet (die drei Geschwister, der Mann mit der Tapete).
4. **Hinweis 6 dreht die Geschichte, Hinweis 7 löst sie** mit etwas, das der Zuschauer schon kannte.
5. **Ehrliche Auflösung:** Sicher ist … Sehr wahrscheinlich ist … Offen bleibt … Danach ein letztes Bild, das zum Anfang zurückführt.

## Regeln
- **Kein Video ohne Fundstück.** Es steht im Titel, im Vorschaubild und in den ersten Sekunden.
- **Nie die Zahl der Hinweise oder Erklärungen in den Titel.** „5 Erklärungen …“ liegt bei Akte Rätsel im Median bei 49 Aufrufen.
- **Vorschaubild hell, Gegenstand groß vorne**, 0–3 Wörter. Kein brauner Stich, kein Nebel.
- **Keine Ausflüge.** Jeder Absatz dreht am Tipp oder bringt die Lösung näher. Könige, Jahreszahlen und Namen nur, wenn die Geschichte ohne sie nicht geht.
- **Der Sog kommt aus der Geschichte, nicht aus dem Schnitt.** Offene Fragen statt Dauerfeuer, „klar und ruhig“ gilt (26.12.2026).
- **Look „Farbbühne“:** echte Gegenstände auf einfarbiger Bühne, helles Licht, jeder Ort seine eigene Farbe, Orange zeigt, wohin man schaut. Kommt ein Ort wieder, kommt seine Farbe wieder. Prompt-Baustein in `skripte/lang-test-farbbuehne/README.md`.
- **Stimme „Marcel“** (ElevenLabs `lDqWFcxBxWhu05tao5Ls`), trockener Witz.
- **🔴 Ton trägt die Spannung mit (Inhaber, 31.12.2026: „man muss alle sinne nutzen um den Zuschauer dran zu halten“).** Gilt nur für diesen Langvideo-Kanal, Kurzvideos bleiben ohne Musik (24.12.).
  1. **Musik je Szene**, nie ein Teppich über alles. Zuerst die Kanalmusik nehmen (`musik/README.md`), sie macht den Kanal wiedererkennbar.
  2. **Stille ist das stärkste Mittel.** Vor jeder Pointe bricht die Musik ab, der Satz steht allein.
  3. **Jeder Ort klingt:** Uhr, Wind, Museum, Fernseher, leise unter allem.
  4. **Atempausen** von 0,5 bis 1,7 Sekunden nach Wendungen, Musik und Bild tragen allein.
  5. **Der Einstieg klingt warm und hell.** Geheimnisvolles Zupfen am Anfang macht sofort Krimi daraus (gemessen: 62 statt 22 von 100).
  6. **Die Stimme gewinnt immer:** die Musik beim Sprechen rund 17 dB leiser, danach mit Speech-to-Text prüfen, ob jedes Wort verständlich ist.
- **Krieg und Tod sachlich:** keine NS-Symbole im Bild, keine Leichen, kein Grusel. Spielzeug-Lkw statt Schlachtfeld.
- „Merk dir“ höchstens einmal. Kein „KI hat untersucht“. Zahlen nur, wenn man sie sich vorstellen kann.
- Jede Aussage zweimal belegt, Quellenliste in den Folgenordner und in die Beschreibung.
- Bilder sind nachgestellt: **KI-Schalter bei YouTube immer an**, in der Beschreibung „Szenen mit KI nachgestellt“.
- **Reihenfolge der Prüfungen:** Quellen → `pipeline/lang_test.py` (Langeweile je Minute, auch gegen ein fremdes Video zum selben Thema) → Stimme → Bilder → `pipeline/genre_test.py` → Schnitt → Ton (`ton.py` der Vorlage, dieselbe Stelle mit und ohne Musik durch den Genre-Test) → `pipeline/lang_klar_test.py` (nicht `klar_test.py`, der hält den Anfang für ein ganzes Kurzvideo). Textläufe immer mehrmals, ein einzelner schwankt stark. Diese Tests sagen **keine Aufrufe** voraus.
- Takt: 1 Video pro Woche. Urteil nach 20 Folgen, Schwellen im Strategie-Bericht.

## Was hier nicht hineingehört
„Wie funktioniert die Zapfpistole?“ und andere Fragen mit einer Antwort. Das sind Shorts (`kanaele/wie-gemacht/`).
