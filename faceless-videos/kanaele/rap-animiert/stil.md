# Stil – rap-animiert

## ⭐ Gültige Richtung (Inhaber, 22.12.2026)
„So wie im Referenzvideo, wo alles wortwörtlich animiert wird, was gerappt wird“, aber statt eines beliebigen Strichmännchens eine **Strichfigur mit wiedererkennbaren Merkmalen des Rappers** (Haare, Kette, Face-Tattoos, Brille …). Der gemalte Comic-Porträt-Look (Stiltest unten) ist **abgelehnt**.

- **Look (v3, Feedback 22.12.: einheitliche Farben, professioneller):** eine einzige Farbwelt für alle Szenen: Himmel Nachtviolett → Pfirsich, Akzente nur Gold und Orange, Creme statt Weiß. Kein Grün, Blau, Pink. Fest in `rig.js` (`P`, `sky`, `city`, `ground`), Szenen wählen keine eigenen Farben. Gunna trägt immer dasselbe (cremefarbenes Shirt, dunkle Hose), nur bei der Gala wechselt er. Dazu Bodenschatten, Dunst, feines Korn, Bewegungsunschärfe. Schrift ruhig: weiß, Schlüsselwort gold.
- **Keine Erklärungen im Bild.** Die Bedeutung ist nur Arbeitsgrundlage; auch keine erklärenden Etiketten (BEEF, COPY, ORIGINAL …). Das Bild muss es allein zeigen.
- **Format-Satz (Vorschlag, vom Inhaber zu bestätigen):** Ein bekannter Rapper als Strichfigur erlebt Zeile für Zeile, was sein Text wirklich meint, immer in derselben violetten Nachtwelt.
- **Erste Sekunde:** stärkstes Bild sofort (hier: Tempolimit-Schild zerspringt nach 0,36 s).
- **Erst Bedeutung, dann Bild:** vor jeder Szene nachlesen, was die Zeile meint, und das animieren, nicht das Wörtliche. Pro Song eine Tabelle in `bedeutung/<song>.md` mit Sicherheit der Deutung.
- **Ganzer Songtext (Wunsch Inhaber):** wird nicht von uns abgeschrieben (geschützt). Der Inhaber legt ihn selbst als `engine/flat2d/songs/<song>.text.txt` ab (1 Zeile pro Szene, gitignored), dann erscheint jede Zeile komplett, Wort für Wort. Ohne Datei: Stichwörter.
- **1 Zeile = 1 Takt = 1 Szene** mit eigenem Ort und einer Wendung auf Schlag 3. Aufschläge (Hammer, Dart, Crash, Licht aus) auf den Schlag legen.
- **Merkmale nur nach echten Bildern** (Vorschaubilder der offiziellen Videos ansehen), nichts erfinden. Gunna (nach dem WUNNA-Video): kupferfarbene, geknotete Locs bis zum Kiefer, eckige dunkelgrüne Brille mit Bernsteinglas, schwere Lider, breite Nase, volle Lippen, kleiner Kinnbart, Ohrstecker, Unterarm-Tattoos, Uhr + Armreifen; Looks in `FIT` (Gala = Cover-Outfit mit Stacheln). Keine Face-Tattoos.
- **Text:** nur kurze Stichwörter pro Zeile, nie der ganze Liedtext. Sexuelle Zeilen und Waffen auslassen bzw. harmlos umsetzen („shoot“ = Dartpfeil).

## Produktion
Alles selbst gerendert, 0 Credits, rund 45 s Rechenzeit für 27 s Video:
1. Zeilenzeiten: `vidiq_video_transcript` der offiziellen Audio (5 Credits, Zeiten grob) + BPM.
2. Neue Datei `engine/flat2d/songs/<song>.js` (Vorlage `gunna-met-gala.js`), Baukasten in `engine/flat2d/rig.js` (Figur, Autos, Karten, Stadt, Regen …). Neuer Rapper = neuer Kopf neben `gunnaHead`.
3. `node engine/flat2d/render.mjs <song> <ordner> --stills 0.5,1.2` zum Prüfen, danach `<song> <aus.mp4>`. `OHNE_TEXT=1` rendert ohne Schrift (z. B. für Untertitel in CapCut).
4. `engine/flat2d/probebeat.py` macht einen neutralen Takt nur zum Ansehen. Hochgeladen wird die Fassung ohne Ton, Song über „Sound hinzufügen“.

Fallstricke: Hände/Hammer/Dart im Kontaktbogen prüfen (Reichweite Arm ≈ 162 × Größe), Karten nie über Kopf oder Schirm, von vorn `front()` statt `walk()` benutzen, sonst kreuzen Arme und Beine.

---
# Archiv: erster Stiltest (Comic, abgelehnt)

Wunsch des Inhabers (22.12.2026): animierte Musikvideos zu englischsprachigen Rap-Songs wie in Referenz 01, aber „um eine Vielzahl verbessert“; die Rapper sollen in den Videos nachgebaut sein und man soll sehen, dass sie es sind, wenn sie rappen.

## Referenzen
| Nr | Vorlage | Analyse |
|---|---|---|
| 01 | Lyric-Edit eines deutschen Songs, 19,7 s inkl. ca. 2 s TikTok-Abspann | `referenzen/01/ZUSAMMENFASSUNG.md` |

## Stiltest 22.12.2026 (`stilvergleich.jpg`)
Spalten A/B/C, oben Snoop Dogg, unten Eminem. Modell `gpt_image_2_5`, quality high, 9:16.
- **A Comic (Empfehlung):** nah an der Vorlage, eindeutig gezeichnet, mit Vektor-Grafik und Lyrics aus der eigenen Engine kombinierbar.
- **B gemaltes 3D:** filmisch, wirkt aber am ehesten wie ein echtes Foto → größtes Verwechslungsrisiko.
- **C Knetfiguren:** am lustigsten, passt eher zu Humor als zu harten Songs.
- Die endgültige Wahl trifft der Inhaber.

## Regeln
- Figuren immer deutlich gezeichnet/karikiert, nie fotorealistisch. Merkmale: Frisur, Gesichtsform, typische Kleidung, Haltung.
- Nur Auftritt/Performance und wörtliche Bilder zur Zeile. Nichts Herabwürdigendes, keine Drogen/Waffen in der Hand der Figur, keine Produktwerbung, keine erfundenen Aussagen, keine geklonte Stimme.
- Keine Logos, Albumcover oder nachgebauten Originalvideos.
- Lyrics im unteren Drittel. Schnitte auf Kick/Snare.

## Produktion (Bewegungstest 22.12.2026: `ausgabe/rap-bewegungstest-v1.mp4`, 8 s, nicht im Repo)
**KI-Video geht nicht:** Seedance 2.6 hat den Clip mit der erkennbaren Figur abgelehnt (`ip_detected`, „Urheberrechtsbeschränkungen“). Den Filter nicht mit Tricks umgehen. Stattdessen eigene Animation:
1. Figur in Stil A mit `gpt_image_2_5`, daraus als Bearbeitung mit `background: transparent`: 3 Posen, je 3 Mundformen (zu / halb / offen), dazu Hintergrund ohne Figur.
2. `pipeline/rap_figur.py <ordner>` richtet die Mundformen auf die Grundpose aus (nur der Mundbereich wird übernommen, sonst zittert der Körper). Ausgabe PNG, fürs Repo als WebP gespeichert.
3. `pipeline/rap_test.py <figur-ordner> <aus.mp4>`: Nicken im Takt, Posenwechsel, Kamera, Lyrics Wort für Wort, Funken, ca. 1 min Rechenzeit. Text + Trommel sind Platzhalter.
4. Für echte Songs noch zu bauen: Wortzeiten aus der Songdatei (Whisper) statt festem Raster, wörtliche Szenen zu den Zeilen, Zwischenbilder für weichere Posenwechsel.
5. Export ohne Song → Inhaber fügt ihn in der YouTube-App hinzu und setzt das KI-Label.

Fallstrick: Text nie oben, verdeckt Gesicht und Mund → unteres Drittel (ab y ≈ 1215).
Kosten: 17 Bilder (Stiltest + Figur) ≈ 29 Credits. Neue Figur ≈ 12 Bilder ≈ 20 Credits, danach wiederverwendbar.

## Songtext (Stand 22.12.)
- Der Inhaber liefert den Text im Chat, er liegt nur lokal in `engine/flat2d/songs/<song>.text.txt` (nie committen). Eine Zeile = eine Szene, volle Zeile Wort für Wort, bis 3 Reihen, gerapptes Wort gold. Szenen ohne Textzeile am Ende entfallen.
- Nach dem Eintreffen des Textes jede Szene gegen die ganze Zeile prüfen (bei MET GALA musste Szene 7 geändert werden).
- Wortzeiten: nach Wortlänge über den Takt verteilt (1 Zeile = 1 Takt, BPM des Songs). **Vom Inhaber am echten Lied geprüft: „hat sehr gut funktioniert“ (MET GALA v4)** → Standard für neue Songs. Songdatei nur nötig, wenn ein Song nicht so gleichmäßig gerappt ist.

## Figuren
- `look: 'gunna'`, `look: 'thug'` in `rig.js` (`STARS`: Hautton, Beinlänge, Outfit). Prüfblatt: `node engine/flat2d/render.mjs figuren <ordner> --stills 0.4,1.0`.
- **Young Thug** (nach Fotos, Grammy-Look 2020): lange blonde Locs mit dunklem Ansatz, schmales Gesicht, kleine weiße Ovalbrille, Lippenpiercings, roter Rollkragen, dunkelvioletter Anzug mit rotem Umhang, Kreuzkette, größer und schlanker als Gunna. Gesichtstattoos weggelassen, weil auf den Fotos nicht sicher erkennbar.
- Zwischenrufe in Klammern am Zeilenende erscheinen klein und gold unter der Zeile. Bilder erst ab y ≈ 740 (darüber Text).
- Wiederholte Songzeilen bekommen ein neues, gesteigertes Bild, nie dieselbe Szene zweimal. Mund zu = `zip: 0…1` (nur `thug`).
- BPM prüfen: Bei schnellen Angaben (über 140) gilt meist das halbe Tempo als Takt.
- **Kodak Black** (`look: 'kodak'`, nach Bühnenfoto): abstehende dicke Wicks, rundes Gesicht, rechteckige Goldbrille, Goldzähne, Kreuz auf der Stirn, kleines Zeichen unterm Auge (vereinfacht), orangefarbener Overall mit Reißverschluss, Medaillon; kleiner als Gunna.

## Startzeit im Song (seit 24.12.2026)
Zuerst lrclib.net abfragen (kostenlos, ohne Schlüssel): `https://lrclib.net/api/search?track_name=…&artist_name=…`, Feld `syncedLyrics`. Nur die **Zeitmarken** zu einzelnen Stichwörtern ausgeben, den Songtext weder speichern noch ausgeben. Abstand der Zeilen gegen BPM prüfen (2 Takte pro Zeile möglich, z. B. ALREADY). Besser als YouTube-Untertitel.

## Marke (24.12.2026)
Name-Vorschlag **Bars But Literal** (`@BarsButLiteral`). `marke/logo.png` (800×800, für runden Zuschnitt), `marke/banner.png` (2560×1440, Text im sicheren Bereich 1546×423). Maskottchen: eigene Strichfigur mit oranger Kappe, Sonnenbrille, Goldkette, rappt in einen Goldbarren („bars“ wörtlich). Bewusst kein echter Rapper in Logo und Banner. Neu erzeugen: `node kanaele/rap-animiert/marke/rendern.cjs`.
