# 034 – Eiswürfel / Pinguin-Pate (72 s, ohne Musik)

Neufassung des 35-s-Eiswürfel-Videos (Vorlage des Inhabers vom 22.12.2026): gleicher Knet-Look, gleiche Figuren, länger, neuer Hook, offene Schleifen, maximal absurdes Ende.

## Skript
1. **Erzähler** (0.0 s): Du verkaufst einem verzweifelten Mann gefrorenes Wasser. Für 250 Euro. Ist das schon Abzocke?
2. **Wirt** (6.0 s): Nimm mein Geld! Nimm meine scheiß Uhr!
3. **Erzähler** (8.2 s): Silvester, 21 Uhr. Die Bude ist voll und die Eismaschine verreckt.
4. **Wirt** (12.2 s): Ich hab noch drei Würfel! Für 40 verfickte Cocktails!
5. **Erzähler** (15.5 s): Also ruft er dich an. Du hast 100 Kilo Eis im Tiefkühler. Und ganz hinten klopft was.
6. **Du** (20.3 s): Das ist nur der scheiß Kompressor.
7. **Erzähler** (22.2 s): Egal. Eingekauft für 150, geliefert für 250. Minus 40 für Sprit und Kühlung. Bleiben?
8. **Du** (28.0 s): 60 Euro.
9. **Wirt** (29.0 s): 60? Dafür steh ich nicht mal auf!
10. **Du** (31.6 s): Eine Bar nicht. Aber fünf Bars auf einer Tour?
11. **Erzähler** (34.4 s): 300 Euro! Vor Steuern. An einem verfickten Abend! Und im Laderaum klopft’s schon wieder.
12. **Wirt** (39.6 s): Sag mal, wo kaufst du das Eis eigentlich so scheiß billig?
13. **Du** (42.5 s): Frag nicht.
14. **Erzähler** (43.5 s): 23 Uhr 59. Alle zählen runter. Drei! Zwei! Da platzt der letzte Eissack.
15. **Pinguin** (49.7 s): Schönes Eis habt ihr da. Wär doch schade, wenn’s einer vermisst.
16. **Erzähler** (53.4 s): Ein Pinguin. Im Anzug. Hinter ihm noch 400. Und dann kracht ein verfickter Eisberg durch die Wand!
17. **Wirt** (59.2 s): Ist das die Titanic?!
18. **Du** (60.7 s): Ja. Und die hat Vorfahrt.
19. **Pinguin** (62.8 s): Junge. Du hast den Südpol verkauft. Und jetzt schuldest du uns…
20. **Erzähler** (67.5 s): Stopp! Was wollen die Pinguine von dir? Schreib’s drunter und folg uns, bevor’s bei dir klopft.

## Offene Schleifen
- „Ist das schon Abzocke?“ → Rechnung (150/250/40/60).
- Es klopft im Tiefkühler (18 s) → Ausrede → klopft wieder (38 s) → Pinguin (49 s).
- „Wo kaufst du das Eis so billig?“ (40 s) → „Frag nicht“ → Südpol (64 s).
- „Jetzt schuldest du uns …“ → Schnitt **vor** der Antwort → Frage an die Kommentare.

## Zahlen
Beispielrechnung wie in Folge 028: 100 kg × 1,50 €/kg Einkauf = 150 €, Verkauf 250 €, Sprit + Kühlung 40 €, bleiben 60 €, fünf Bars 300 €. **Annahmen, keine Quelle.** Im Bild als „Beispiel“ und „vor Steuern“ gekennzeichnet. Handlung und Ende sind Fiktion.

## Stimmen
vidIQ-Dialog (15 Credits, 1 Credit je 100 Zeichen): Erzähler Ben `aTTiK3YzK3dXETpuDE2h`, Du Otto `FTNCalFNG5bRnkkaP5Ug`, Wirt Harry `SOYHLrjzK2X1ezoPC6cr`, Pinguin Callum `N2lVS1w4EtoT3dr4eOWO`. Tempo ×1,18.

## Neu erzeugen
Arbeitsordner mit `raw.mp3` (Dialog) und `../sfx/*.wav` (vidIQ-Effekte: whoosh, pop, kasse, klopf, jubel, scratch, boom, crack, aus, tel, raum, mauer, wind, stopp, schnee), dann:
`stimmen.py 1.18` → `plan.py` → `render.sh` (Bild) und `ton.py` (Ton) → mit ffmpeg zusammenfügen.
Die Turn-Längen in `stimmen.py` (Liste `D`) kommen aus dem vidIQ-Ergebnis und gelten nur für diese Aufnahme.
