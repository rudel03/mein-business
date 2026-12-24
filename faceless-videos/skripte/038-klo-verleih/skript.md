# 038 Klo-Verleih (Business Bruder, Knet-Look, v2, 53 s, ohne Musik)

Erste Folge nach dem Feedback „eher auch realistischere geschäfte“: echtes Geschäft, absurd ist nur die Handlung. Folge 4 von 20 nach `PRODUKTIONSREGELN.md`.

**v2 (24.12.2026)** nach Feedback „länger ums geschäft … dann erst das absurde lustige ende … schokende wörter“: Schock-Satz am Anfang, Geschäft von 5 bis 27 s (Neupreis, wer zahlt, 50 Klos, warum es nicht jeder macht), dann das absurde Ende. v1 (48 s) steht im Git-Verlauf.

## Erste Sekunde (Regel 1)
Bild 0: Miet-Klo kippt um, Tür offen, Kevin sitzt noch drin und schreit. Aufprall mit blauer Brühe bei 0,5 s. Ohne Ton verständlich.

## Skript
1. **Erzähler** (0.0 s): Fremde Leute scheißen. Und du kassierst!
2. **Kevin** (3.2 s): Ey! Ich war noch nicht fertig!
3. **Erzähler** (5.3 s): Du vermietest Klos. Neu kostet eins bis zu 2000 Euro!
4. **Erzähler** (9.4 s): Aber Baustellen brauchen ein Klo. Das ist Gesetz! Also zahlen sie dir 100 Euro. Jeden Monat.
5. **Erzähler** (15.2 s): Und Festivals zahlen das für ein einziges Wochenende!
6. **Erzähler** (18.0 s): Fünfzig Klos, 5000 Euro. Warum macht das nicht jeder?
7. **Erzähler** (21.6 s): Weil einer die ganze Scheiße absaugen muss. Und zwar du!
8. **Du** (25.1 s): Boah! Was habt ihr gegessen?
9. **Erzähler** (27.2 s): Doch in Klo sieben gehen zwölf Leute rein. Und keiner kommt raus!
10. **Erzähler** (31.3 s): Da drin ist ein verficktes Hotel!
11. **Olga (Rezeption)** (33.1 s): Endlich, der Klomann! Zimmer sieben ist verstopft!
12. **Erzähler** (36.8 s): Also ziehst du. Und ziehst. Und…
13. **Kevin** (39.6 s): Nicht schon wieder!
14. **Erzähler** (41.0 s): Alles wird runtergespült! Direkt in eine riesige Schüssel.
15. **Du** (44.5 s): Warum wird’s hier so dunkel?
16. **Erzähler** (46.2 s): Weil sich da oben einer hinsetzt! Und das ist…
17. **Erzähler** (48.9 s): Halt! Wer? Schreib’s drunter und folg uns, sonst kippen wir dein Klo um!

## Roter Faden
Klos vermieten → Kabine kostet, Baustellen und Festivals zahlen → 50 Klos = 5.000 € → aber du musst absaugen → in Klo 7 verschwinden zwölf Leute → drin ist ein Hotel → Zimmer 7 verstopft → alles wird runtergespült → Riesenklo → jemand setzt sich (Schnitt vor der Antwort; Hinweis: weiße Federn = Berta, das Huhn aus 037).

## Zahlen (abgerufen 24.12.2026, im Bild als „Beispiel“)
- Neupreis bis 2.000 €: neue Kabine 2.000 € zzgl. MwSt. (machineseeker.ie, Anzeige i-22115318; Preis nur im Suchauszug gesehen), Einzelangebote auf eBay etwa 1.700 bis 2.200 € (nur Suchauszug).
- Baustelle 100 € im Monat: Spanne etwa 80 bis 150 € (alleantworten.de), Pipibox ab ca. 104 € (Suchauszug).
- Festival 100 € am Wochenende: ab etwa 80 bis 100 € (alleantworten.de, 2021); Anzeigen Toilettenhädi 100 €, Bayern WC und Franken WC je 105 € VB, Zeitraum dort nicht genannt.
- 50 × 100 € = 5.000 € ist Umsatz, keine Kosten abgezogen.
- „Das ist Gesetz“: verkürzt. Arbeitsstättenverordnung Anhang 4.1 und ASR A4.1 Punkt 8.2: Arbeitgeber müssen Toiletten bereitstellen, bis zehn Beschäftigte reicht eine mobile Kabine; Ausnahme bei gleichwertiger Toilette in der Nähe.
- Markenname „Dixi“ bewusst nicht benutzt.

## Stimmen (in `stimmen/`)
Erzähler Ben + Du Otto: vidIQ-Dialog (v2: 8 Credits). Kevin: Higgsfield elevenlabs „Kevin“, Olga: „Ines“ (0,15 Credits je Zeile). Tempo ×1,08.

## Neu erzeugen
`stimmen.py 1.08` → `plan.py` → `render.sh` + `ton.py` → ffmpeg. Szenen: `engine/scenes/klo_knete.js`. Neue Effekte (Epidemic Sound, je Video neu laden): flush fd98263e, kipp 0adc25f5, splash e30e527a, poempel 0bcc384d, bell 5dadc50a, strudel 3448db90, festival 0a4b4f46, tuer ab8138a6, schritt b860994f, tklapp fc6ccdf9, saug 53b26f31, bau 0e99ec1f.
