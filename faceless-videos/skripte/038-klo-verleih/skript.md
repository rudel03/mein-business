# 038 Klo-Verleih (Business Bruder, Knet-Look, 48 s, ohne Musik)

Erste Folge nach dem Feedback „eher auch realistischere geschäfte“: echtes Geschäft, absurd ist nur die Handlung. Folge 4 von 20 nach `PRODUKTIONSREGELN.md`.

## Erste Sekunde (Regel 1)
Bild 0: Miet-Klo kippt um, Tür offen, Kevin sitzt noch drin und schreit. Aufprall mit blauer Brühe bei 0,5 s. Ohne Ton verständlich.

## Skript
1. **Erzähler** (0.0 s): Du vermietest Klos. 100 Euro pro Stück! Blöd nur: Kevin sitzt noch drin.
2. **Kevin** (5.4 s): Ey! Ich war noch nicht fertig!
3. **Erzähler** (7.4 s): Zehn Klos aufs Festival. 1000 Euro am Wochenende!
4. **Erzähler** (11.6 s): Doch in Klo sieben gehen zwölf Leute rein. Und keiner kommt raus!
5. **Du** (15.5 s): Hallo? Alles okay da drin?
6. **Olga (Rezeption)** (17.5 s): Schuhe aus! Ich hab frisch gewischt!
7. **Erzähler** (20.5 s): Da ist kein Klo mehr. Da ist ein verficktes Hotel!
8. **Du** (23.4 s): Das ist mein Klo!
9. **Olga (Rezeption)** (24.8 s): Endlich, der Klomann! Zimmer sieben ist verstopft!
10. **Erzähler** (28.6 s): Also ziehst du. Und ziehst. Und…
11. **Kevin** (31.6 s): Nicht schon wieder!
12. **Erzähler** (32.9 s): Das ganze Hotel wird runtergespült!
13. **Olga (Rezeption)** (34.9 s): Frühstück ist bis zehn!
14. **Erzähler** (36.9 s): Du landest in einer riesigen Schüssel.
15. **Du** (38.9 s): Warum wird’s hier so dunkel?
16. **Erzähler** (40.4 s): Weil sich da oben einer hinsetzt! Und das ist…
17. **Erzähler** (43.3 s): Halt! Wer? Schreib’s drunter und folg uns, sonst kippen wir dein Klo um!

## Roter Faden
Klos vermieten → in Klo 7 verschwinden zwölf Leute → drin ist ein Hotel → Zimmer 7 ist verstopft → du ziehst → alles wird runtergespült → Riesenklo → jemand setzt sich (Schnitt vor der Antwort; Hinweis: weiße Federn = Berta, das Huhn aus 037).

## Zahlen
100 € je Kabine = Größenordnung aus Anzeigen, abgerufen 24.12.2026: Toilettenhädi 100 € (Baustelle und Veranstaltung), Bayern WC und Franken WC je 105 € VB (kleinanzeigen.de/pro/toilettenhaedi, /bayern-wc, /franken-wc; Zeitraum dort nicht genannt). alleantworten.de (2021): Wochenende ab etwa 80 bis 100 €. 10 × 100 € = 1.000 € ist Umsatz, keine Kosten abgezogen; im Bild „Beispiel“. Markenname „Dixi“ bewusst nicht benutzt.

## Stimmen (in `stimmen/`)
Erzähler Ben + Du Otto: vidIQ-Dialog (6 Credits). Kevin: Higgsfield elevenlabs „Kevin“, Olga: „Ines“ (0,15 Credits je Zeile). Tempo ×1,08.

## Neu erzeugen
`stimmen.py 1.08` → `plan.py` → `render.sh` + `ton.py` → ffmpeg. Szenen: `engine/scenes/klo_knete.js`. Neue Effekte (Epidemic Sound, je Video neu laden): flush fd98263e, kipp 0adc25f5, splash e30e527a, poempel 0bcc384d, bell 5dadc50a, strudel 3448db90, festival 0a4b4f46, tuer ab8138a6, schritt b860994f, tklapp fc6ccdf9.
