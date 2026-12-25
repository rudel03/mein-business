# 036 Furz im Glas (Business Bruder, Knet-Look, 50 s, ohne Musik)

Format wie 033–035: „Du machst einen absurden Job, und er schlägt auf dich zurück“. Folge 2 von 20 nach `PRODUKTIONSREGELN.md`.

## Erste Sekunde (Regel 1)
Bild 0: Du pupst gebückt in ein Einmachglas, es füllt sich grün, der Druck hebt dich hoch, Deckel drauf, Preisschild 30 €. Ohne Ton verständlich. Dass die Fürze Gesichter haben, kommt erst bei 19 s.

## Skript
1. **Erzähler** (0.0 s): Du verkaufst deine Fürze im Glas. 30 Euro das Stück. Wer zur Hölle kauft sowas?
2. **Erzähler** (5.6 s): Frau Schneider. Sie will ihre Schwiegermutter loswerden.
3. **Frau Schneider** (8.5 s): Einmal den stärksten, bitte!
4. **Erzähler** (10.0 s): Deckel auf. Und Schwiegermama fliegt!
5. **Frau Schneider** (12.6 s): Halleluja! Morgen nehm ich zehn!
6. **Erzähler** (14.9 s): Jetzt gibt’s nur noch Bohnen. Zehn Gläser am Tag. 300 Euro!
7. **Erzähler** (19.2 s): Doch nachts wackeln die Gläser.
8. **Fürze** (21.4 s): Papa? Papa!
9. **Du** (23.3 s): Hä? Wer war das?
10. **Fürze** (24.7 s): Na wir! Deine Fürze! Wir wollen Taschengeld!
11. **Du** (27.8 s): Nix da! Ab ins Glas!
12. **Fürze** (29.7 s): Na warte, Papa!
13. **Erzähler** (32.2 s): Und deine verfickten Fürze heben das ganze Haus in den Weltraum!
14. **Du** (36.0 s): Stopp! Ich will runter!
15. **Fürze** (37.4 s): Geht nicht! Gleich kommt Mama!
16. **Erzähler** (39.7 s): Da klopft es. Mitten im Weltall. Die Tür geht auf, und da steht…
17. **Erzähler** (44.4 s): Halt! Wer ist die Mama? Schreib’s drunter und folg uns, sonst sagt dein nächster Furz auch Papa!

## Roter Faden
Du verkaufst Fürze → Nachfrage steigt → Fürze leben und nennen dich Papa → kein Taschengeld → sie heben dein Haus in den Weltraum → es klopft → wer ist die Mama? (Schnitt vor der Antwort, Schatten mit Dutt, Wimpern und Handtasche).

## Zahlen
10 × 30 € = 300 €, Annahme ohne Quelle, im Bild „Beispiel“. Handlung ist Fiktion.

## Stimmen (Dateien in `stimmen/`, nicht neu erzeugen nötig)
Erzähler Ben + Du Otto: vidIQ-Dialog (6 Credits). Frau Schneider: Higgsfield `text2speech_v2` / elevenlabs, Helena. Fürze: Pixie, in `stimmen.py` als Chor in drei Tonhöhen. Higgsfield kostet 0,15 Credits je Zeile. Tempo ×1,08.

## Neu erzeugen
`stimmen.py 1.08` → `plan.py` → `render.sh` + `ton.py` → ffmpeg. Szenen: `engine/scenes/furz_knete.js`. Effekte wie 035, dazu Epidemic Sound (je Video neu laden): furzc b040b602, furzl b8aff283, furzk 0eb1300e, klirr 2259fab7, knarz d20ab271, rakete 0c51e31e. Wiederverwendbar: `wolke` (Furz mit Gesicht), `glas`, Marktstand, Regal, Haus im Weltraum, Tür mit Schatten.
