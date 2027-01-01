# Stil – psychotricks

Wird aus Referenzvideos des Inhabers abgeleitet (`referenzen/<nr>/analyse.md` + Kontaktbögen). Stil nachbauen heißt: Rhythmus, Aufbau, Bildsprache, Untertitel, Tempo, Ton übernehmen – **nie** Inhalte, Texte, Figuren, Logos, Musik oder Stimme der Vorlage kopieren.

## Referenzen
| Nr | Datei/Kanal der Vorlage | Was dem Inhaber daran gefällt | Analyse |
|---|---|---|---|
| 01 | `referenzen/01-spielautomat-knapp` | Du-Schmerzpunkt, Sidekick, Aufbrechen-Szene, sehr schnelle Schnitte | `referenzen/01-spielautomat-knapp/ZUSAMMENFASSUNG.md` |
| 02 | `referenzen/02-ein-satz-skript` | Das **Skript**: jede Zeile, Aufbau und Rhythmus („genau so zu schreiben in englisch“) | `referenzen/02-ein-satz-skript/ZUSAMMENFASSUNG.md` |
| 03 | `referenzen/03-gruener-glas-look` | Die **Visuals**: „gestaltung animation und alles“ | `referenzen/03-gruener-glas-look/ZUSAMMENFASSUNG.md` |

> **🟢 AKTUELL ab pe008 (Inhaber, 27.12.2026): Skript nach Referenz 02, Look „Linie“ nach Referenz 03.** Löst „Kopfkino“ für neue Folgen ab.
> - **Skript:** Verbot + „one sentence“ + Versprechen → so machen es alle → Wende → wann → der Satz → „No … No … Nothing.“ → „Now watch what happens to her.“ → Folgenkette „She'll …“ → „All that from one sentence“ → „This has a name“ → Gegensatz-Paar → Dreierschlag. 45–55 s, 150–170 Wörter. Formel in Referenz 02.
> - **Look:** `engine/linie.html` + `engine/scenes/linie.js`, `video.json` braucht `"seite": "linie.html"`. Fast schwarz, Limettengrün als einzige Akzentfarbe, Rot nur für falsch, Umriss-Figuren, Milchglas-Karten, Untertitel **oben** Wort für Wort, Fortschrittspunkte, keine harten Schnitte.
> - **Bleibt:** Stimme Alex, unter 1 Minute, kein Aufruf und keine Werbung am Ende, keine Studien im Sprechtext, keine Manipulation, §00 „klar und ruhig“, keine Glasköpfe mit Inhalt.
> - **Fallstricke:** `shorts_check.py` meldet nur 1 Einstellung (weiche Übergänge, kein Fehler). Kleine Symbole beschriften, das Sandwich erkannte im Test niemand. Ein absurder Witz (Kühlschrank, Postbote Gary) braucht eine Karte, die ihn erklärt („You panic and ask something random“), und dieselbe Aufstellung statt eines neuen Orts; ohne das fiel pe016/pe017 im Klarheits-Test ohne Ton auf 5 bis 6, damit 8.
> - **Freigabe Inhaber 27.12.2026 zum Probevideo:** „solche videos posten“.
> - **Aus dem Skript-Test:** Überleitungen ohne Inhalt („If you want X, do this instead“, „Everyone does the same thing“) werden am häufigsten gestrichen. Kurz halten oder mit einem Gag verbinden.
> - Vorlage: `skripte/pe009-nice-jacket/`, `skripte/pe008-one-sentence/` und `engine/scenes/pe008_linie.js`.

## Format in einem Satz (bis pe007)
Einfache bunte Figuren mit Augen spielen jeden Satz wörtlich nach; eine Gedankenblase erscheint nur, wenn man einen Gedanken wirklich sehen muss.

> **🔴 Seit 25.12.2026 keine Glasköpfe mehr.** Inhaber: „die köpfe sollen nicht aus glas sein es soll wenn dann eher eine gedankenblase erscheinen wenn nötig. der rest soll anders dargestellt werden“. Umsetzung: `figur(…, { gesicht: { dx, dy, lid, weit, mund, braue, haar } })` = voller Kopf mit Augen; `denkblase(…)` sparsam (höchstens zwei bis drei Szenen pro Video). Alles andere als echte Szene, Rückblende, Aufkleber oder Gegenstand zeigen. Du = weiß ohne Haare, andere mit eigener Farbe und Frisur. Vorlagen: `pe003_kopf.js`, `pe004_kopf.js`.

> **🟢 Ab pe006 (26.12.2026): ruhige Fassung nach `PRODUKTIONSREGELN.md` §00, geht §5–§9 vor.** Von vorn nach hinten, 1 bis 3 Orte mit fester Aufstellung, ein Ding im Mittelpunkt (Wort-Bausteine, Kugel), kein Ruckeln, 14 bis 17 Szenen in 41 s. `export const ruhig = true` in der Szenen-Datei macht die Untertitel kleiner, ganze Satzteile, ohne Aufploppen (`engine/kopf.html`). Atempausen ohne neue Aufnahme: `pipeline/pausen.py`. Vorlagen: `engine/scenes/pe006_kopf.js` und `pe007_kopf.js`. Handy-Großaufnahmen brauchen eine langsame Kamerafahrt oder einen tippenden Finger, sonst meldet `shorts_check.py` Stillstand.

> **🔴 Ab pe004 (Inhaber, 25.12.2026):** `PRODUKTIONSREGELN.md` §5–§9. Bild 0 = der Schaden, mit erschrockenem Gesicht; „you“ im ersten Satz, kein fremder Name; jeder Satz mit eigener Bewegung; **kein Aufruf am Ende**, letzter Satz ist die Pointe; 40–50 s; Themen-Spur: „Der kleine Satz, mit dem du dich gerade selbst blamierst“.

> Glaskopf-Code bleibt nur für pe001/pe002.

## Stil „Kopfkino“ (2D, 23.12.2026)
Auslöser, Inhaber wörtlich: „bisschen weniger quellen passiert. erzähl es einfach. und bitte 2d ähnlich wie die motivstions Shorts aber schon eigen. mehr auf Psychologie bezogen“
- **Verwandt mit dem 2D-Flach-Look der Motivations-Shorts** (`me011`): dunkler Raum, Punkt-Raster, Lichtkegel, gestrichelter Boden, flache leuchtende Figuren.
- **Eigen:** volle Köpfe mit großen Augen, Nachtviolett statt Schwarz, jede Person hat eine Farbe (du = weiß, Crush = koralle), Gelb = gutes Gefühl, Rot = falscher Satz.
- **Erzählen statt belegen:** Kein „Studien zeigen“, keine Universität, keine Zahl im Sprechtext. Eine Szene, ein Fehler, ein Dreh, eine Frage. Belege und Grenzen stehen weiter in `skript.md` und in der Beschreibung.
- **Wörtlich spielen:** „slammed the door“ = Tür im Kopf knallt zu, „grab their last word“ = die Hand greift das Wort aus der Sprechblase.
- **Stimme:** Sterling, ein Gefühl pro Satz über Regie-Tags.
- **Untertitel:** 1 bis 3 Wörter im unteren Drittel, Schlüsselwörter gelb. Eigene leise Geräusche, keine Musik.

## Umsetzung (0 Credits außer der Stimme, unter 1 Minute Rechenzeit pro Video)
`engine/kopf.html` (Canvas, Leuchten, Untertitel) · `engine/scenes/kopf.js` = Baukasten (Raum, Glaskopf, Figur, Sprechblase, Dinge, Kletterfilm) · `engine/scenes/pe…_kopf.js` = eine Funktion pro Einstellung, `c.w(Zeile, 'wort')` liefert die Wortzeit. `video.json` braucht `"seite": "kopf.html"`.
```
python3 -I pipeline/knet_plan.py skripte/<nr>/video.json     # Wortzeiten
NODE_PATH=$(npm root -g) node engine/knete.mjs skripte/<nr>/_tmp/plan.json /tmp/bild --stills alle --size 540
python3 pipeline/knet_ton.py skripte/<nr>/video.json         # Stimme + Geräusche
pipeline/knet_render.sh skripte/<nr>                         # Video
```

## Logo und Banner (24.12.2026, Freigabe steht aus)
Fassung 2: Kopf im Profil als weiße Leuchtlinie mit goldenem Schlüsselloch, schwarzer Raum, ein Goldakzent wie bei den Motivations-Shorts; Banner mit Name und „Watch one sentence change a mind.“ **Abgelehnt:** Fassung 1 mit Gamepad und bunten Figuren („sieht aus wie ein gaming Channel … muss weniger spielerischer sein mehr wie der Stil von Motivations-Shorts“). Gezeichnet mit dem Baukasten, 0 Credits: `NODE_PATH=$(npm root -g) node kanaele/psychotricks/marke/render.mjs <Ziel>` → `logo.png` (1600²), `banner.png` (2560×1440, alles Wichtige in der Mitte 1546×423). Fertige Dateien liegen im Drive-Ordner „PeopleCheatCodes“.

## Abgelehnt
- **Glasköpfe** (25.12.2026), siehe Kasten oben.
- „Knete mit Professor“ (23.12.2026): 3D-Knetfiguren, Studien im Sprechtext. Zu quellenlastig, Inhaber will 2D. Code: `engine/scenes/psych_knete.js`, `pe…_knete.js`.
- „Goldener Faden“ (23.12.2026): dunkle Silhouetten und ein leuchtender Faden als Sinnbild. Zu schwer zu verstehen, Stimme zu eintönig. Code nur noch im Git-Verlauf (Commit af1d0df).
- „Cracked Open“ (22.12.2026): bunter 2D-Cartoon mit aufklappendem Kopf, dazu Frauenstimme Quinn (Commit 3a47eb3).
- Nicht gewählt: Papiertheater, altes Notizbuch; Stimmen Alistair und Arthur.
