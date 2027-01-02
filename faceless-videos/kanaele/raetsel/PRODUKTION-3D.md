# One Minute Riddle – verbindlicher Produktionsstandard (seit 22.12.2026)

Vom Inhaber am 22.12.2026 als dauerhafter Standard vorgegeben. Ersetzt Sticker-Stil und Stimme Andre (RE01–RE03). Grundlegende Merkmale nur auf ausdrückliche Anweisung ändern. Ergänzt `ENGLISH.md`.
„Produziere zwei weitere“ heißt: zwei neue, unterschiedliche Rätsel selbst auswählen und **fertige MP4s** liefern, keine Konzepte.

## Referenzen (`exports/01–05`, gemessen)
- **01 Golden Hour** (38 s): Maßstab für Raumtiefe und Kamera. Detail groß → Totale → Schwenk von Figur zu Figur → ruhiges Blatt beim Countdown.
- **04 Candy Shop, 05 Laser Vault** (je 60,000 s, 1.800 Bilder): Maßstab für Länge und Format. 02 Pirate Cove und 03 Orbital Lift sind Kurzfassungen.
- Typografie dort: Barlow Condensed ExtraBold, Titel bei etwa 13 % der Höhe, gelbe Zweitzeile darunter, Countdown-Kreis bei etwa 75 %. Lautheit −17,3 LUFS, mono.

## Bild
- Stilisierte 3D-Low-Poly-Welt aus echter Geometrie, Vordergrund + Handlungsebene + Hintergrund, warmes Licht, kühle Schatten. Pro Rätsel eine **eigene passende Welt**. Jeder genannte Gegenstand ist zu sehen, jede Handlung wirklich animiert.
- Kamera: Fahrten, Parallaxe, Orbits, Nah/Weit im Wechsel, Reißschwenks, weiche Beschleunigung. Start auf Detail oder überraschender Aktion. Beim Countdown fast ruhig, alle Hinweise zusammen sichtbar.
- Schrift: creme/gelbe Tafeln mit dunkler Schrift, grün = richtig, rot = falsch, kurz und in Großbuchstaben, ohne Ton verständlich. Sichere Bereiche der Apps frei halten.

## Humor und Phil (Inhaber 22.12.2026, verbindlich)
- **Phil ist in JEDER Folge dabei** (`engine/riddle3d/phil.js`): erwachsener Pechvogel, gelber Pulli mit Glühbirne, runde Brille, zerzaustes Haar. Das Rätsel ist immer sein Problem und er verzweifelt daran: Hände am Kopf, Schweiß, Tränen. Namenstafel „PHIL“ im Hook. Nie anders aussehen lassen.
- **Der Erzähler bleibt trocken, die Figuren machen den Witz.** Drei Gags pro Folge genügen: ein kurzer Nachsatz im Text („baking a pie. He's still chewing.“), ein Bildgag, ein Gag am Schluss.
- **Der Countdown ist Phils Bühne:** rechnen, zusammenbrechen, wieder auftauchen. Hinweise bleiben dabei frei sichtbar.
- Kein Gag verrät die Lösung, deutet auf die richtige Antwort oder verändert die Fakten des Rätsels (Phil hinterlässt z. B. keine Fußspuren). Niemand wird verletzt, keine Witze über Gruppen.
- Schluss: Phil hat nichts gelernt; der Loop führt zurück in seine Verzweiflung.

## Länge: höchstens 58 s, eine Version pro Folge
Regel des Inhabers für alle Kanäle (22.12.2026, `../../PRODUKTIONSREGELN.md` + `../../CLAUDE.md`), gemessen an der fertigen Datei. Ab 08 direkt so bauen: `script.json` → `"end": 57.8` (Ende) und `"count": 28.5` (Start des Countdowns). `fast` (doppeltes Tempo ohne Sprache) nur noch als Reserve. Nie Denkzeit oder Hinweise kürzen.

**Lange Folge (09, 24.12.2026):** Der Inhaber wollte diese eine Folge ausdrücklich „mindestens 2 Minuten lang“ (122 s). Ohne neue Ansage gilt für die nächsten Folgen wieder höchstens 58 s. Aufbau für lange Folgen: Notlage 0–11 · Figuren einzeln mit Gag 11–30 · Regeln einzeln vorgeführt 31–43 · naheliegender Plan läuft und scheitert sichtbar 43–61 · Frage + Countdown 62–76 · Hinweis vor der Lösung 77–86 · Lösung Zug um Zug mit laufender Anzeige 87–111 · Pointe + Loop. Shorts nehmen höchstens 3 Minuten.

## Format-Satz und erste Sekunde (ab 08)
**Format:** Phil steckt in einer absurden Notlage, und nur ein Rätsel holt ihn heraus. Gleiche Low-Poly-Welt, gleicher Phil, gleiche Stimme; neu ist nur die Idee. Bild 0 zeigt die Notlage schon in Bewegung und ohne Ton verständlich (08: Riese salzt Phil im Suppentopf). Vor dem Rendern Standbilder bei 0,0 und 0,5 s prüfen.

## Neu ab Folge 17: klar und ruhig (Inhaber, 26.12.2026) – geht allem anderen vor
Quelle: `PRODUKTIONSREGELN.md` §00. Wortlaut: „geh das ruhiger und klarer an. es muss nicht verrückt und überstimulierend sein damit leute dran bleiben.“ Für diesen Kanal heißt das:
- Von vorn nach hinten erzählen: Lage → Regel → Frage → Countdown → Lösung zeigen → eine Schlusspointe. Kein Rücksprung, die Schleife ins erste Bild ist kein Muss mehr.
- Ein Satz = ein Bild, 2–4 s je Einstellung (Countdown und Lösungsschritte dürfen länger stehen), rund 14 Einstellungen, ein Ort. Kein Kamerawackeln, höchstens zwei leise Geräusche je Einstellung.
- Was am Schluss wichtig wird, ist vorher zu sehen (17: Türschild BEAR im ersten Stock).
- Die Lösung **vormachen**, nicht nur sagen (17: Treppen leuchten einzeln auf, 18: Toasts wandern Minute für Minute).
- Je Folge drei Einstiege und drei Textfassungen, notiert in `en/<folge>/skript.md`. Einstiege vergleichen mit `pipeline/hook_vergleich_en.py` (englische Testzuschauer, kostenlos). `hook_test.py` taugt hier nicht: Die deutschen Testzuschauer wischen weg, nur weil es Englisch ist.
- Nach dem Rendern `pipeline/klar_test.py <mp4> --en --n 6` (klar ≥ 8, überreizt ≤ 5). Mit nur 2 Antworten schwankt der Wert um rund 2 Punkte. Vergleich: Folge 14 mit Ton 9,0, ohne Ton 7,7. Kontingent ist knapp und gilt für alle Kanäle: pro Folge höchstens zwei Läufe.
- **Rätselwahl:** Nur Rätsel nehmen, deren Lösung in einem Satz und einem Bild erklärt ist. 18 (Toasts tauschen, drei Schritte) kam in fünf Fassungen nie sicher auf 8, egal ob langsamer oder vereinfacht. Lösung vor dem Bauen in einem Satz aufschreiben; braucht sie „dann … dann …“, anderes Rätsel nehmen.
- **Bestes Rezept bisher (19: klar 9,8 mit Ton):** Die ganze Regel steht als großes Schild in der Szene (Vertrag, Tafel des Bären), bleibt beim Countdown sichtbar, und die Lösung ist ein stehendes Bild (Kalender, offene Scheune). 20 (Kerzen brennen im Zeitraffer ab) fiel zweimal durch: Zeitsprünge und Zeitraffer in der Lösung verwirren, auch langsam.
- **Alle Figuren vor dem Countdown zeigen (22):** In der ersten Fassung tauchte die Eule erst in der Lösung auf, klar 6,7 mit Ton. Mit einer Übersicht aller vier Läufer vorher, aus derselben Kamera wie die Lösung, 8,2.
- Aus 24/25: Zähl-Lösungen Schritt für Schritt mit gut 1 s je Linie zeigen, Kamera hoch über dem Tisch (0,25 s je Linie fiel mit 7,7 durch, 1,1 s bestand mit 8,5). Zeigt ein Vergleichs-Einstieg schon das Lösungsbild, zählt sein Wert nicht. Eine Messlatte neben dem Gegenstand verwirrt ohne Ton (24: 6,7).
- Aus 26/27: Eine Kulisse für fast das ganze Video (27) ergab die ausgeglichensten Werte (9,0 mit, 8,8 ohne Ton). Ein Ortswechsel mitten in der Aufgabe (26, Bäckerei → Wiese) überrascht ohne Ton (7,8), wird aber richtig nacherzählt. Zahlen als Plaketten direkt auf die Gegenstände, nicht darüber.
- Klarheits-Test zuerst mit `--n 2` anstoßen, bei Fehler 429 sofort aufhören: Das Gratis-Kontingent gilt pro Tag (20 Anfragen Flash, 500 Flash-Lite, frei ab 9:00 deutscher Zeit) und für alle Kanäle. Wiederholen hilft dann nicht.
- Dunkle Szenen werden im Countdown schnell als Standbild gewertet (28): Schnee im Fenster, schleichender Bär und bewegter Arm haben gereicht.
- Im Countdown die Auswahlmöglichkeiten nacheinander hüpfen lassen und Phil hinschauen lassen: 28 stieg damit und mit einem erkennbaren statt schwarzen Bären von 7,8 auf 10,0.
- Was bei 17/18 durchfiel: Auflösung mit mehreren Handgriffen in einem Satz (→ ein Bild pro Schritt), falscher Versuch mitten in den Regeln (→ streichen), harter Schnitt auf die Totale (→ ruhige Rückfahrt), Rechnung statt Frage auf dem Schild (→ Frage in Worten).
- Alle Punkte unten zu „zweiter Knall“, „Bild 0 = Schaden“ und „höchstens 2,5 s“ sind damit gestrichen.

## Neu ab Folge 12 (Regeln für alle Kanäle, 25.12.2026)
Quelle: `faceless-videos/PRODUKTIONSREGELN.md` §5–§9, seit 25.12. in `main` (Inhaber laut Sitzung „BusinessBruder“: „für jede niche muss das umgesetzt werden“). **Vor jeder Folge dort nachlesen.** Bei Widerspruch gehen diese Punkte den älteren unten vor:
- **Bild 0 = das, was schiefgeht**, mit Phil in Panik (wie 10 und 11).
- **„You“ im ersten Satz, Phils Name erst ab Satz 2** (Muster: „You have one guess. Then the bear gets him.“).
- Vor dem Bauen Tabelle Satz → Einstellung → Bewegung; kein Satz ohne eigene Bewegung, kein reiner Erklärsatz.
- **Kein Aufruf am Ende**, auch keine Frage wie „Which one did you pick?“. Die Denkfrage vor dem Countdown bleibt. Schluss: Lösung, Phils Fehler, zurück ins erste Bild.
- Richtwert 40–50 s, Obergrenze bleibt 58 s. Notlagen mit Alltagsdingen bevorzugen (Aufzug, Waschmaschine, Kühlschrank; Vorschlag).
- Nach dem Rendern `pipeline/shorts_check.py`.
- **Takt: 2 neue Folgen am Tag, 12:00 und 17:00 Uhr deutscher Zeit, ohne Einzelfreigabe** (Inhaber 25.12.). Nur fehlerfreie Folgen einplanen, sonst Platz frei lassen und melden.
- Sehr kurze Stimmzeilen (unter 1 s, z. B. „The egg!“) schlagen beim Akzent-Check falsch an: dann 5–6 s aus `audio/voice.wav` im Zusammenhang prüfen, nicht neu aufnehmen.

## Copywriting: erst Neugier, dann Regeln (Inhaber 22.12.2026, verbindlich)
Kritik war: „bei den Fröschen hat man direkt mit den Regeln angefangen“. Deshalb gilt:
1. **Der Hook ist eine Lage, kein Rätseltext.** In Satz 1 ist Phil schon in Schwierigkeiten oder der Zuschauer wird selbst hineingezogen („Watch this cup. Don't blink.“ / „Phil's been trapped in here since Tuesday.“). Verboten am Anfang: Anzahl, Gewichte, Regeln, „Can you solve …“.
2. **Satz 2 öffnet eine Frage**, die man nicht liegen lassen kann („And the only way out is inside a frog.“).
3. **Einsatz vor Regeln:** Was verliert Phil? Regeln frühestens ab etwa Sekunde 14, je eine pro Satz, sofort gezeigt.
4. **Dopamin-Schleife:** alle 3–5 s eine kleine Auflösung und direkt eine neue offene Frage. Mindestens eine Schleife bleibt bis zum Schluss offen („Phil's first guess? Wrong.“ → am Ende „Phil guessed four.“).
5. **Wendung vor dem Countdown** („Sounds legit. Until Phil looks outside.“ / „This scale is falling apart.“).
6. **Schluss führt wörtlich in den Hook zurück** („Phil got the cup back. So…“ → „Watch this cup.“), davor eine konkrete Frage an den Zuschauer.
7. Kurze gesprochene Sätze, höchstens etwa 12 Wörter, Gegenwart. Prüffrage pro Satz: Warum bleibt man für den nächsten?

## Ablauf (ab 08: Countdown 28,5–38,5, Ende 57,8; Zeiten unten = alte 60-s-Zeitleiste von 06/07)
0–5 Lage + offene Frage · 5–14 Einsatz, Verdächtige, Versprechen · 14–27 Regeln/Hinweise mit Wendung · 27–32 Frage · **32–42 Countdown (10 s, Ticken)** · 42–55 Lösung Schritt für Schritt · 55–60 Pointe + konkrete Frage + Loop. Kein Füllmaterial.

## Ton
- **Stimmwechsel (25.12., Inhaber laut Sitzung „BusinessBruder“: „hörprobe 4 die 2. stimme übernehmen“): ab Folge 11 Aiden statt Kevin**, ElevenLabs direkt, voice_id `4zVVKJJRwoOAAeUwtCQ1`, Modell `eleven_v3`, 1 Credit je Zeichen, Schlüssel setzt der Proxy ein (nie in Dateien schreiben). Folgen bis 10 bleiben bei Kevin. Aiden spricht ruhiger als Kevin: vor dem Countdown etwa 26 s Sprache einplanen (rund 65 Wörter), `voice.py … .2`. Eine MP3 je Zeile über `POST /v1/text-to-speech/<id>?output_format=mp3_44100_128`. Hörproben und Entscheidung: Zweig `claude/trusting-rubin-ifm0hh`, `faceless-videos/kanaele/_stimmtests/elevenlabs-2026-12-25.md`.
- Stimme **Kevin** (jung, lebhaft, reines US-Englisch; vom Inhaber bestätigt): Higgsfield `text2speech_v2`, `variant: elevenlabs`, voice_id `f1373f24-3b96-433f-9a68-e595810ef608`, eine MP3 pro Zeile, etwa 0,3 Credits je Zeile, höchstens 6 Aufträge gleichzeitig. **Dylan ist abgelehnt** („katastrophal“, Akzent). Neue Stimmen immer mit `en/accent.py` messen. Trocken und mittig: kein Hall, kein Echo, keine Dopplung. Nie Hintergrundmusik, auch keine Zweitfassung. Dezente, synchrone Geräusche.

## Rätsel
- Kategorien abwechseln (Detektiv, Logik, Waage, Lügner, Flucht, Bilderrätsel, räumlich …). Vor der Vertonung per Skript auf eine eindeutige Lösung prüfen (`en/check_logic.py`). Alles Nötige vor dem Countdown zeigen oder sagen. Keine unbelegten Quoten.

## Technik (`engine/riddle3d/`)
- `core.js` Kamera/Schrift/Countdown/Licht/Bauteile · `animals.js` Bär, Eule, Fuchs mit Mimik · `phil.js` Phil mit `mood()` (panic, sad, joy, sleep) und `run()` · `episodes/NN-*.js` eine Welt pro Folge als reine Funktion der Zeit · `render.mjs` Einzelbilder (`--stills 1,2 --small`) oder Bildbereich · `produce.sh <folge> <arbeitsordner>` fertige MP4.
- Pro Folge `en/NN-*/script.json` ([Name, Startzeit, Satz]) → `en/voice.py` → `en/mix.py` → `audio/voice.flac` + `audio/sfx.flac`. WAVs entstehen neu und bleiben außerhalb von Git.
- `voice.py <episode> <mp3-ordner> .26` kürzt nur Stille und meldet Überlappungen; Pausen zwischen den Zeilen mindestens 0,12 s.
- Kokoro (Reserve) in neuer Sitzung: `pip install kokoro-onnx`; `kokoro-v1.0.onnx` + `voices-v1.0.bin` aus dem GitHub-Release `thewh1teagle/kokoro-onnx`, Tag `model-files-v1.0` (große Datei in Teilen laden, ein einzelner Abruf brach ab). Danach Python immer mit `-I`.
- Die ursprüngliche Codex-Engine lag nur in dessen Arbeitsbereich und fehlt hier; diese Engine ist eine eigene Umsetzung.
- **Fallstricke:** Boden unter Innenräumen absenken, sonst ragt Schnee herein. Scherben am Rahmen unregelmäßig setzen, sonst sehen sie wie Zähne aus. Pegelspitzen per Lautstärke absenken, nicht verformen. „At ten“ wird undeutlich gesprochen → „At ten o'clock“. Flug und Ruhelage von Teilchen aus **einer** Formel berechnen. Keine Szene verrät die Lösung vor dem Countdown (Glasbruch deshalb im Dunkeln). Viele gleiche Dinge (10: Enten) als `InstancedMesh`, nur sichtbare Schichten setzen; kleine Mengen zum Mitzählen einzeln in Reihen stellen. Wichtige Gegenstände (Türgriff) farblich vom Hintergrund absetzen.
- Beim Abtauchen hinter einer Wand `Phil.legs` ausblenden und ihn ganz unten unsichtbar schalten, sonst schaut er unter der Hütte heraus. `fast` nach jeder neuen Vertonung auf Sprechpausen legen.

## Prüfung vor jeder Übergabe
Länge höchstens 58 s, Bild und Ton gleich lang · Kontaktbogen aus dem **fertigen** Video · Kamera ohne Sprünge und Durchdringungen · Texte korrekt und nicht abgeschnitten · Spracherkennung gegen das Skript · keine Musik · Lösung korrekt animiert. Danach Zeile in `HQ-UEBERGABE.md` und Abruf des Links testen. Posten nur nach Freigabe.

## Folgen
| Nr. | Titel | Welt | Kategorie | Lösung |
|---|---|---|---|---|
| 01–05 | siehe `exports/` | Schule, Pirateninsel, Raumstation, Süßigkeitenladen, Tresor | – | – |
| 06 | Watch This Cup – Frozen Lodge | verschneite Berghütte | Detektiv | Fuchs: Glas liegt draußen, keine Fußspuren |
| 07 | The Way Out Is Inside a Frog – Frog Temple | Dschungeltempel | Waage/Logik | zuerst 3 gegen 3 |
| 08 | Phil Is About to Be Soup – Giant's Kitchen | Küche eines Riesen | Logik/Paradox | „You'll make me pie“: jede Tat bräche die Regel des Riesen |
| 09 | Phil, a Bear and a Fridge – Lava Bridge (122 s) | Vulkan mit Hängebrücke | Planung | Eule und Bär gehen zusammen, und der Fuchs holt die Laterne zurück (17 statt 19 Minuten) |
| 10 | Phil Is Drowning in Rubber Ducks – Duck Flood | aufgeschnittenes Haus, Bad voller Gummienten | Denkfalle | halb voll nach 11 Minuten, nicht 6: Verdopplung jede Minute, voll nach 12 (4096 Enten füllen genau dieses Bad) |
| 11 | Phil Is Stuck in a Chimney – Wrong Labels (Stimme Aiden) | Blockhütte des Bären an Weihnachten | Logik | Griff in die Kiste mit dem falschen Etikett BOTH: dort liegt nur eine Sorte, daraus folgen die anderen zwei |
| 12 | Stuck in an Elevator With a Bear | Aufzug im Schacht, Bär als Koch | Logik (Wahrheit/Lüge) | Blau; nur dann ist genau eine Aussage wahr (Rot und Grün ergäben je zwei) |
| 13 | Stuck in a Washing Machine | Trommel mit Wasser, Schaum, Socken | Schubfachprinzip | 3 Socken; zwei können rot + blau sein, die dritte passt immer |
| 14 | Stuck in a Fridge – Cake Thief | offener Kühlschrank, sprechendes Essen | Wer lügt? | das Ei: Tür zu = Licht aus, es kann nichts gesehen haben (Sahne auf dem Rücken) |
| 15 | Stuck in a Blender | Mixer mit Skala 0–10, Obst, Ofenhandschuh am Knopf | Schnecke im Brunnen (+3/−2) | 8 Minuten: nach 7 bei Strich 7, dann +3 = 10 und draußen, kein Zurückrutschen |
| 16 | Stuck in a Vending Machine | Snackautomat mit vier Fächern, hungriger Bär | Türsteher-Code (Buchstaben zählen) | 3: TWELVE hat 6, SIX 3, TEN 3 Buchstaben; „die Hälfte“ (5) ist im Rätsel als falsch gezeigt |
| 17 | Couch, Stairs and a Bear | aufgeschnittenes Treppenhaus, 6 Stockwerke | Zaunpfahl-Fehler | 5 Minuten: 1→3 sind 2 Treppen in 2 Minuten, 1→6 sind 5 Treppen (Falle: 4) |
| 18 | Three Toasts in Three Minutes | Zeltplatz mit Pfanne, hungriger Fuchs | Planung (Pfannen-Rätsel) | 1+2, dann 1 wenden und 2 gegen 3 tauschen, dann 2 zurück und 3 wenden; einziger Plan, per Rechenprobe bestätigt |
| 19 | Contract With a Bear | Badezimmer, Bär in der Wanne, Wandkalender | Sprachfalle | 12: jeder Monat hat 28 Tage, 28 = vier volle Kalenderreihen (Falle: 1) |
| 20 | Ten Candles, One Sneeze (nicht eingeplant) | Geburtstagstisch, Fenster und Uhr | Denkfalle | 3: sieben brennen ganz herunter, die drei ausgegangenen bleiben (Falle: 7) |
| 21 | Watch the Sheep | Weide mit Scheune, Phils Schlafzimmer | Sprachfalle | 9: „alle bis auf 9“ laufen weg, 9 bleiben (Falle: 8) |
| 22 | You Passed Second Place | Laufbahn im Wald, vier Läufer | Denkfalle | 2. Platz: Phil nimmt den Platz des Fuchses, die Eule bleibt Erste (Falle: 1.) |
| 23 | Babysitting a Bear | Esszimmer der Bärenfamilie | Sprachfalle | 5: vier Töchter teilen sich einen Bruder (Falle: 8) |
| 24 | A Bear Jumped on Your Boat | Hafen mit Boot, Leiter und Pegelstab | Denkfalle | 0: Das Boot schwimmt und steigt mit (Falle: 6) |
| 25 | Clink Glasses With a Bear | Silvesterparty am runden Tisch | Zählfalle | 6 = 3 + 2 + 1, jedes Paar einmal (Falle: 12) |
| 26 | Bears in Your Bakery | Phils Bäckerei, Wiese mit 100 Bären | Denkfalle | 5 Minuten: Jeder Bär isst seinen eigenen Kuchen, alle gleichzeitig (Falle: 100) |
| 27 | Honey From a Sleeping Bear | Blockhütte bei Nacht | Sprachfalle | 3: Du nimmst 3, also hast du 3 (Falle: 2) |
| 28 | One Match in a Dark Cabin | dunkle Hütte, Bär als Schatten | Denkfalle | Das Streichholz: ohne Streichholz brennt nichts (Falle: Kerze) |
| 29 | Feathers or Bricks | Bergweg mit Waage | Denkfalle | Gleich schwer: 10 Pfund sind 10 Pfund (Falle: Federn) |
