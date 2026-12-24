# 037 Nasenbohrer (Business Bruder, Knet-Look, 55 s, ohne Musik)

Format wie 033–036: „Du machst einen absurden Job, und er schlägt auf dich zurück“. Folge 3 von 20 nach `PRODUKTIONSREGELN.md`.

## Erste Sekunde (Regel 1)
Bild 0: Du steckst mit der Hand in einer Riesennase, grüner Popel hängt raus. Bei 0,6 s ploppt ein kopfgroßer Popel heraus. Ohne Ton verständlich.

## Skript
1. **Erzähler** (0.0 s): Du popelst fremden Leuten in der Nase. 20 Euro pro Loch! Wer bezahlt sowas?
2. **Erzähler** (5.2 s): Herr Müller. Seine Finger sind zu dick.
3. **Herr Müller** (7.4 s): Links klemmt was! Schon seit Ostern!
4. **Erzähler** (10.7 s): Raus kommt eine Socke. Ein Handy. Und ein verficktes Huhn!
5. **Herr Müller** (15.1 s): Ach, da ist Berta!
6. **Erzähler** (17.0 s): Fünf Nasen. Zehn Löcher. 200 Euro am Tag!
7. **Erzähler** (20.6 s): Doch abends packt dich in der Nase eine Hand!
8. **Du** (22.8 s): Hä? Wer zieht da?
9. **Herr Müller** (24.4 s): Hihi! Das kitzelt!
10. **Alter Mann in der Nase** (27.3 s): Endlich, die Ablösung! Ich popel hier drin seit zwanzig Jahren!
11. **Du** (31.7 s): Wie komm ich raus?
12. **Alter Mann in der Nase** (32.8 s): Gar nicht! Außer, er niest.
13. **Herr Müller** (35.2 s): Ha… ha… Hatschi!
14. **Alter Mann in der Nase** (39.8 s): Tschüss! Grüß meine Frau!
15. **Erzähler** (42.2 s): Du fliegst über die Stadt und landest auf einem weichen Berg.
16. **Du** (45.4 s): Warum hat der Berg zwei Löcher?
17. **Erzähler** (47.3 s): Weil das eine scheiß Nase ist! Und die gehört…
18. **Erzähler** (50.3 s): Halt! Wem? Schreib’s drunter und folg uns, sonst popeln wir bei dir!

## Roter Faden
Du popelst beruflich → Socke, Handy, Huhn → eine Hand zieht dich rein → drinnen sitzt dein Vorgänger → Niesen schießt dich raus → der weiche Berg ist eine Nase → wem gehört sie? (Schnitt vor der Antwort; Hinweis: gelbe Mütze und Hosenträger des Riesen = Du selbst).

## Zahlen
10 Löcher × 20 € = 200 €, Annahme ohne Quelle, im Bild „Beispiel“. Handlung ist Fiktion.

## Stimmen (in `stimmen/`)
Erzähler Ben + Du Otto: vidIQ-Dialog (5 Credits). Herr Müller: Higgsfield elevenlabs „Barrett“, alter Mann: „Alistair“ (0,15 Credits je Zeile). Tempo ×1,08.

## Neu erzeugen
`stimmen.py 1.08` → `plan.py` → `render.sh` + `ton.py` → ffmpeg. Szenen: `engine/scenes/nase_knete.js`. Neue Effekte (Epidemic Sound, je Video neu laden): slurp 222b9e26, glitsch f895ebb9, huhn 2b8e42dc, nies c1b338fb, gummi 7e799579, fall 6d0524e5.
