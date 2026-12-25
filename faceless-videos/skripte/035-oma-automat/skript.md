# 035 Oma im Automaten (Business Bruder, Knet-Look, 55,5 s, ohne Musik)

Format wie 033/034: „Du machst einen absurden Job, und er schlägt auf dich zurück“. Erste Folge nach `PRODUKTIONSREGELN.md`.

## Erste Sekunde (Regel 1)
Bild 0: Oma steckt hinter Glas in einem Snackautomaten, Anzeige „20 €“, Spirale dreht. Bei 1,1 s fällt sie, bei 1,3 s spuckt die Klappe sie aus. Ohne Ton verständlich.

## Skript
1. **Erzähler** (0.0 s): Du vermietest deine Oma. Im Automaten! 20 Euro die Stunde. Wie krank ist das denn?
2. **Erzähler** (5.6 s): Familie Krause hat keine Oma. Also ziehen sie deine.
3. **Mutter Krause** (8.6 s): Einmal Oma, bitte! Mit Kuchen!
4. **Erzähler** (10.8 s): Oma backt. Oma tröstet. Und Oma macht alle satt.
5. **Deine Oma** (14.8 s): Kind, du bist viel zu dünn! Iss!
6. **Erzähler** (17.6 s): Nach einer Woche ist Oma ausgebucht. Fünf Stunden am Tag. 100 Euro! Und du machst keinen verfickten Finger krumm.
7. **Erzähler** (24.3 s): Doch eines Morgens ist der Automat leer.
8. **Du** (26.6 s): Oma? Wo bist du?
9. **Deine Oma** (28.3 s): Hinter dir, Schatz. Ich bin jetzt der Chef!
10. **Du** (30.3 s): Hä? Und wen vermietest du dann?
11. **Deine Oma** (33.0 s): Na, dich!
12. **Erzähler** (34.0 s): Und zack, stopft dich deine eigene Oma in den scheiß Automaten!
13. **Du** (37.7 s): Oma! Lass mich raus! Was koste ich überhaupt?
14. **Deine Oma** (40.9 s): Fünfzig Cent. Du kannst ja nix.
15. **Erzähler** (43.0 s): Da bebt der Boden. Hundert Omas kommen! Und alle wollen einen Enkel.
16. **Fremde Oma** (47.4 s): Den nehm ich! Aber nur zum…
17. **Erzähler** (49.7 s): Halt! Wofür mietet sie dich? Schreib’s drunter und folg uns, sonst vermietet deine Oma dich auch!

## Roter Faden
Du vermietest Oma → alle wollen sie → Oma wird Chefin → sie steckt dich in den Automaten → 100 Omas kommen → wofür mieten sie dich? (Schnitt vor der Antwort).

## Zahlen
5 × 20 € = 100 €, Annahme ohne Quelle, im Bild „Beispiel“. Handlung ist Fiktion.

## Stimmen
vidIQ-Dialog (9 Credits): Erzähler Ben `aTTiK3YzK3dXETpuDE2h`, Du Otto `FTNCalFNG5bRnkkaP5Ug`, Mutter Krause Susi `v3V1d2rk6528UrLKRuy8`, deine Oma Lea `7eVMgwCnXydb3CikjV7a`, fremde Oma Callum `N2lVS1w4EtoT3dr4eOWO`. Tempo ×1,11.

## Neu erzeugen
`stimmen.py 1.11` → `plan.py` → `render.sh` + `ton.py` → ffmpeg. Szenen: `engine/scenes/oma_knete.js`. Effekte wie 033. Neu in der Engine: `pillY` (Höhe der Schilder je Folge). Wiederverwendbar: `makeOma`, `crowd` (Oma-Horde), `buildAutomat`.
