# Stil – warum-ist-das-so

**Format-Satz (Vorschlag, Inhaber bestätigt):** Eine Frage, die sich jeder stellt und kaum jemand beantworten kann, beantwortet in unter 1 Minute als ruhiges „What if“-Gedankenspiel mit zwei Comicfiguren in einer fast echten 3D-Welt.

Der frühere Startstil (3D-Low-Poly, Dinge aufschneiden) ist seit 23.12.2026 ersetzt.

## 🔴 Look abgelehnt (Inhaber 25.12.2026): „Stil muss komplett geändert werden das sieht echt kacke aus“
Gemeint ist der programmierte 2D-Trickfilm (`engine2d/`, e002/e003). **Keine neue Folge mehr in diesem Look.** Alles unten zu Figuren, Kulissen und „Ruhig und weich“ ist überholt; Hook-, Längen-, Untertitel- und Faktenregeln gelten weiter.
- Stiltest vom 25.12. (gleiches Motiv „kitzeln“, `gpt_image_2_5`, 0,25 Credits je Bild): 1 3D-Kinofilm · 2 Knetfiguren · 3 Echter Film, absurd · 4 Papierwelt · 5 Anime · 6 Grafik, düster · 7 Alte Gravur · 8 Glaskörper. Genommen: Stil 1.
- Bewegung (Higgsfield, abgefragt 25.12., je Sekunde): `grok_video_v15_lite` 720p 1 Credit · `minimax_h3` 2K 2 · `magi_2` 1080p 2,5 · Seedance 2.5/2.6 720p 7. 50 s ≈ 50 / 100 / 125 / 350 Credits. Guthaben ≈ 775.

## 🟢 Aktueller Look: Comicfiguren in echter 3D-Welt (Inhaber 25.12.2026 zu Referenz 02: „genau so ein stil gestaltung und script“)
Ersetzt den 3D-Kinofilm-Look darunter. Details: `referenzen/02/ZUSAMMENFASSUNG.md`. Erste Folge: e005.
- **Figuren (fest):** SIE = schwarzer Bob, rote Haarspange, orange Latzhose, weißes Shirt, weiße Turnschuhe. ER = groß und dünn, rote Locken, runde Brille, blaugrüner Kapuzenpulli, dunkle Hose, weiße Turnschuhe. Flach gezeichnet, dicke dunkle Kontur, cremeweiße Haut.
- **Welt:** fast echt, Mittagssonne, Blattschatten auf dem Boden, tiefblauer Himmel, riesige weiße Wolken, Weitwinkel, knallige Farben. Dazu ein dunkles Labor (Wissenschaft) und ein Sonnenuntergang (Schluss).
- **Stilbild** für jedes neue Bild als `image_references`: Job `19a26d3c-46bb-4837-9dfb-5b54c384a892`.
- **Skript-Muster:** „What if …“ an dich → „Think about it.“ → Alltag → die Wendung → du und ich sehen es verschieden → Wissenschaft in zwei Sätzen → „So the next time you … with someone, think about this.“ → offene Frage. Kein Folgen-Aufruf. Rund 38–45 s.
- **Sprechtempo (Inhaber 25.12. zur ersten Fassung von e005: „schneller reden“):** Alden mit `tempo` 1.14, `pause` 0.24 (vorher 0.97 / 0.36 = zu langsam). Clips mit `tempo` 1.17 mitziehen.
- **Schnitt:** lange Fahrten, ein Ort je Gedanke, Überblendung 0,33 s (`blende`). **Untertitel** 1–2 Wörter, ganz weiß (`caption_stil: weiss`, Größe 92, Rand 560). Leise Umgebungsgeräusche (`bett`), keine Musik.
- **Gehirn (feste Nebenfigur seit e006):** rosa, gelbe Kopfhörer, weiße Turnschuhe, goldenes Mikrofon, selbstgefälliger Blick. Vorlage als `image_references`: Job `c800d827-fc90-4136-94f8-d4a262e8030d`.
- **Zeitpunkt prüfen (e006/e007):** Die Handlung im Clip muss auf ihr Wort fallen (Knall auf „up“, Drücken auf „squeeze“) → Beat-Felder `start` und `tempo`. Zahlen im Satz im Bild nachzählen (neun von zehn).
- **Bewegung im Prompt** immer mit „flat 2D cartoon characters stay flat … inside the photorealistic 3D world“, `minimax_h3`, `start_image`.

## (überholt) 3D-Kinofilm, nur e004
Inhaber nannte keine Nummer, sondern: „erstelle ein video und plane es für heute mittag“ → Empfehlung Stil 1 genommen.
- **Feste Figuren:** junger Mann (gelber Hoodie, Jeans, braune Wuschelhaare, dicke Augenbrauen) und sein **Gehirn als Wachmann** (rosa, Mütze mit Stern, Gürtel, dunkle Hose). Warmes Licht links, Türkis rechts. Stilbild = Job `0529325b-fd18-4e49-a903-21dd0171d684`, bei jedem neuen Bild als `image_references` mitgeben.
- **Ablauf:** Skript → Stimme → `make_clips.py --zeiten` (Satzlängen) → je Satz 1 Startbild → ansehen, Fehler neu → `minimax_h3` mit `start_image`, 1 s länger als der Satz → Clips ansehen → `pipeline/make_clips.py`.
- **Kosten:** rund 110 Credits je Folge von 45 s, Rechnen der Clips 2–4 Minuten.
- **Prüfen:** Hände, Füße, Monitore (e004: Mischung aus Fuß und Hand auf den Bildschirmen), Gehirn immer mit Hose. Ton der Clips nie verwenden (kann Musik enthalten).
- Unteres Viertel im Bild ruhig halten, dort stehen die Untertitel (108 px, 420 px vom Rand). 24 Bilder/s wie die Clips.

## Referenzen
| Nr | Vorlage | Was dem Inhaber daran gefällt | Analyse |
|---|---|---|---|
| 01 | drei 2D-Trickfilm-Erklärer | „stil der übernommen werden muss“; 24.12. zur ersten Fassung: „soll smoother animiert werden und detailreicher sein so wie von kurzgesagt die videos“, danach: „das ist zu viel detail. mach weniger und smoother“ | `referenzen/01/ZUSAMMENFASSUNG.md` |
| 02 | „Rot“-Gedankenspiel, Comicfiguren in 3D-Welt | „genau so ein stil gestaltung und script“ (25.12.) | `referenzen/02/ZUSAMMENFASSUNG.md` |

## Regeln
- **Hook = die Frage selbst**, höchstens 12 Wörter: stellt sich jeder, kaum jemand kennt die Antwort. Danach wird sie wirklich beantwortet.
- **Bild 1 = verrücktestes Bild**, ohne Ton verständlich (Standbilder bei 0,0 s und 0,5 s ansehen).
- **Hochformat 1080×1920**, unter 60 Sekunden.
- **Feste Figuren:** Gehirn, Tagschicht (orange, Mütze, Koffer), Nachtschicht (blau, Schlafmütze, Laterne), der Schläfer mit grünen Haaren. Neue Themen bekommen neue Figuren im selben Look.
- **Ein Satz = ein sichtbarer Schritt.** Spätestens alle 4 s neues Bild oder neuer Ausschnitt.
- **Kästen** neben die Figur, nie über den Untertitel. Untertitel 2–3 Wörter im unteren Drittel, aktuelles Wort gelb.
- **Soundeffekte** nie auf ein Schlüsselwort legen (e002: „misfires“ wurde vom Blitz verdeckt). Nach dem Mischen das fertige Video noch einmal abschreiben lassen und mit dem Skript vergleichen.
- **Ehrlich bleiben:** Ist die Antwort nicht gesichert, sagt das Video das.
- **Ende:** trockene Pointe, dann Folgen + Frage an die Zuschauer.

## Ruhig und weich (Inhaber 24.12.2026, aktuelle Regel)
Zuerst „smoother und detailreicher wie Kurzgesagt“, zur Fassung 2 dann: **„das ist zu viel detail. mach weniger und smoother“**. Es gilt das Letzte.
- **Eine Sache pro Bild.** Hintergrund = Verlauf + höchstens 2–3 große, glatte Formen. Keine Muster, Texturen, schwebenden Teilchen, Lichterketten, Nebenfiguren.
- **Etiketten nur, wenn sie etwas zeigen, das man sonst nicht sieht** (e002: „7 in 10“, „no off switch“, „brain stem“).
- **Langsam und gleichmäßig:** kein Zittern, kein Kamerawackeln, wenig Nachfedern. Die Kamera schiebt sich nur langsam heran.
- **Übergänge** 0,6–0,95 s als eine durchgehende Kamerafahrt (Zoom oder Schwenk). Kurz (0,3–0,4 s) nur bei Aufwachen und „bam“. Wo der Ort gleich bleibt, gar kein Übergang.
- **60 Bilder/s mit Bewegungsunschärfe**, Gesichter und Haltungen laufen über `kf()` weich ineinander.
- **Prüfen:** Standbild je Szene und Bilder mitten in den Übergängen ansehen.
- Bausteine: Figuren in `engine2d/figuren.js`, Kulissen in `engine2d/kulissen.js`. Eigene Figuren und Texte, nur die Machart ist Vorbild.

## Themen-Test (alle 4 müssen ja sein)
1. Hat sich das fast jeder schon gefragt?
2. Weiß es kaum jemand?
3. Gibt es darin etwas Unsichtbares, das eine Figur spielen kann?
4. Gibt es eine gute Quelle?
