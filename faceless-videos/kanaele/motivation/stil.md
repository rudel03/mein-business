# Stil – motivation

Wird aus Referenzvideos des Inhabers abgeleitet (`referenzen/<nr>/analyse.md` + Kontaktbögen). Stil nachbauen heißt: Rhythmus, Aufbau, Bildsprache, Untertitel, Tempo, Ton übernehmen – **nie** Inhalte, Texte, Figuren, Logos, Musik oder Stimme der Vorlage kopieren.

## 🔴 PRODUKTIONSSTANDARD SEIT 22.12.2026 → `PRODUKTIONSSTANDARD.md` (Vorrang vor allem unten)
Maßstab: Folge **02 „Step Eight“** + **03 „The Other Chair“** (HQ-Liste, Python-2D-Pipeline aus einer anderen Sitzung; nicht `referenzen/02`/`03`). 04 + 05 abgelehnt. Schwarz, weiß leuchtende Strichfiguren mit runden Köpfen, 30–40 Szenen/Minute, Inter-Black-Untertitel, junge amerikanische Frauenstimme (Seed Audio 1.5), **keine Musik, eine Fassung**, 60–75 s. Die Abschnitte unten gelten nur noch, wo sie nicht widersprechen.

## 🆕 2D-FLACH-LOOK (seit 18.12.2026, Referenz 10, Inhaber: „ich will 2d animation sehen genau wie in diesem referenz video“)
- Baukasten **`engine/scenes/flach.js`**: `room()` (schwarz, Punkt-Raster, Lichtkegel, gestrichelter Boden), `figure()` (flache weiße Figur, Posen `stand/walk/sag/hop/clap/type`, `setArm`), Linien-Grafik (`panel`, `outline`, `monitor`+`editorUI`, `desk`, `windowF`, `phoneF`, `tile`, `checkF`, `crossF`, `path` mit `draw(k)`/`tip(k)`), Zähler `stat()`, `confetti`, `glowSpot`, `cone`.
- `fx = { bloom: [0.3, 0.45, 0.8], calm: true, warm: 0 }` → keine Handkamera, keine Überblendung, neutrales Weiß. Kamera nur `drift` (sanft heran) oder Seitwärtsfahrt.
- Bild: Boden bei y = −3, Kamera-Mitte y = 0,1, Abstand ≈ 8,6 → Inhalt zwischen Boden und y ≈ 1,0; darüber stehen die Untertitel. Breite ±2,4.
- Szenen gehen ineinander über: gleicher Raum, Figur bleibt an ihrem Platz, Grafiken poppen auf/zählen/zeichnen sich. Zwei-Figuren-Vergleich (A gibt auf, B bleibt) + Zähler im Bild.
- Fallstrick: `seg()` setzt selbst die Position → nie in `at(seg(…), 0, 0, z)` packen (sonst Linie in die Mitte verschoben).
- Erstes Video: **me011 „Stay“** (`engine/scenes/stay_en.js`).

## 🇬🇧 SPRACHE ENGLISCH (seit 17.12.2026, Inhaber: „wir ändern die sprache auf englisch. erstelle die videos neu“)
- Alle neuen Motivations-Videos auf **Englisch** (Nummern `me0xx`). Erste: **me007 „Go catch up“** (= m007) und **me008 „Let them watch“** (= m008) – ✅ **freigegeben** (Inhaber 17.12.2026: „perfekt so geht's weiter“) = Vorlage.
- `video.json` → `"lang": "en"` (Whisper-Sprache, QA-Korrekturlesen + CTA-Regex englisch). Szenen mit englischen Schildern als eigene Datei `<szene>_en.js` (Wort-Schlüssel in `A(c, [...])` = englische Wörter!).
- Hooks nicht wörtlich übersetzen: eine **englische** Gemini-Gruppe (10 Zuschauer US/UK 16–30) wertet 4–8 Kandidaten. Beispiel: „Be honest: if nobody was watching…“ 6,5/10 → „You're living a smaller life so three people won't laugh.“ 9,5/10.
- Englisch ist kürzer: gleiche Texte ≈ 10 % weniger Rohlänge → Tempo 1.05, Pausen 0,28 s für unter 60 s.
- Englische Schilder sind oft länger („WHAT DO THEY THINK?“) → Standbilder prüfen, Schrift kleiner oder Schild weglassen.

## ⭐ MOTIVATION 2.0 (seit 17.12.2026, gilt vor allen älteren Regeln unten)
**✅ m007 „Sie wartet“ FREIGEGEBEN = Haupt-Referenz des Kanals** (Inhaber 17.12.2026: „das ist perfekt“). Welten-Look + Gefühls-Hook + Stimme genau so beibehalten.
Inhaber zu m006: „Die Bühne ist immer gleich … es soll dynamisch sein, Szenenwechsel, spektakulär … die Hook soll richtig krass sein … zu wissenschaftlich … du musst motivieren, mit den Gefühlen spielen.“ Erstes Video: **m007 „Sie wartet“**.
- **Hook (≤ 12 Wörter):** Rätsel oder Ertappt-Moment, der eine offene Frage im Kopf lässt („Du scrollst gerade vor etwas weg. Und du weißt genau, wovor.“). Keine Studie, keine Definition, kein „Forscher sagen“. Vor dem Vertonen 6–8 Hook-Kandidaten von einer Gemini-Gruppe (10 Zuschauer 16–30) werten lassen (Neugier, Bleiben, Cringe).
- **Gefühlsbogen statt Vortrag:** Ertappt (konkrete Alltagsszene: 23 Uhr, Daumen glüht) → Fallhöhe (was es kostet) → Wende „Aber hör mir jetzt zu“ → Umdeutung → **ein** kleiner Befehl (Schuhe an, Laptop auf) → Trost („Gestern verkackt? Egal.“) → Gänsehaut-Satz ≤ 6 Wörter → Speichern + Kommentar.
- **Wissenschaft höchstens ein Halbsatz**, nie als Lektion. Keine Zahlenbehauptung ohne Quelle (UWG).
- **Ergänzung aus Referenz 09 (17.12.2026, Inhaber: „das Setting, die Animation, einfach alles“) – zusätzlich zum m007-Look, nicht stattdessen:** Dynamik kommt **aus dem Inhalt, nicht aus Weltwechseln**: eine dunkle Welt mit Stationen, Kamera fährt von Station zu Station, **etwa jede Sekunde ein Ereignis** (Zähler, Kästchen füllt sich, Stapel wächst, Icon ploppt), jeder Satz als kleine Simulation, große Live-Zahl + kleine Etiketten am Objekt, schwarz-weiß + Glow. Daraus übernehmen: in jeder Welt **etwa jede Sekunde ein Ereignis**, jeder Satz als kleine Simulation, Live-Zahlen + kleine Etiketten (Details `referenzen/09/ZUSAMMENFASSUNG.md`). Ein ganzes Video im ruhigen Ein-Welt-Stil nur auf ausdrücklichen Wunsch.
- **Bild (freigegeben mit m007): jede Einstellung eine eigene Welt** (eigener Himmel, eigenes Licht, Wetter, Ort), Wechsel alle 1,2–4 s, **harte Schnitte** mit Zoom-Kick + Wisch (`fx.noCut: false`), Kamera immer in Bewegung (Kran, Crash-Zoom, Flug, Orbit). Metaphern groß machen: Monolithen im Blitz, Tunnel aus Handys, NIE schlägt ein, riesiger Schatten, Felswand im Sturm, Wolkendurchbruch, Lichtbrücke zur goldenen Version.
- **Baukasten:** `engine/scenes/welten.js` (Hintergründe, Blitz-Fläche, Regen/Wind/Speed-Linien, Sterne, Wolken, Sonne, Handy mit Feed, Couch, Akku, Laptop, Kalender, Stadt, Lichtkegel, Posen liegen/sitzen/knien/klettern/rennen, Gold-Figur). Pro Video eigene Welten-Folge, Welten nicht 1:1 im nächsten Video wiederholen.
- **Zweites Video nach Rezept: m008 „Wenn keiner zuschaut“** (Leitbild-Klammer: Bild aus dem Hook kommt im Gänsehaut-Satz verwandelt zurück – Augen → goldene Funken). Figurtyp je Video wechseln (m007 student, m008 sport).
- **Stimme:** Sloane, Tags nach Gefühl je Satz ([whispers] Hook, [sad, quiet] Tiefpunkt, [confident, commanding] Wende, [intense, shouting] Gänsehaut-Satz). Tempo so wählen, dass 60–72 s herauskommen (m007: 1.08).
- **Untertitel-Zone** (obere 40 %) frei halten, Beschriftungen in der Bildmitte/unten.
- **Sound:** Boom auf die Wende und auf den Gänsehaut-Satz (eigener Beat dafür), Whoosh an jedem Schnitt.

## Referenzen
| Nr | Datei/Kanal der Vorlage | Was dem Inhaber daran gefällt | Analyse |
|---|---|---|---|
| 01 | TikTok-Motivation (Strichmännchen) | „LARP until you live it“ – so tun als ob | `referenzen/01/ZUSAMMENFASSUNG.md` |
| 02 | TikTok-Motivation (Strichmännchen) | Der, der am meisten scheitert, verdient am meisten | `referenzen/02/ZUSAMMENFASSUNG.md` |
| 03 | TikTok-Motivation (Strichmännchen) | Zwei Figuren, zwei Leitern – wortlos | `referenzen/03/ZUSAMMENFASSUNG.md` |
| 04 | TikTok-Motivation (Strichmännchen) | „Stop begging for love“ | `referenzen/04/ZUSAMMENFASSUNG.md` |
| 05 | TikTok-Motivation (Strichmännchen) | „Stop giving a f*ck …“ – 6-Monats-Regel | `referenzen/05/ZUSAMMENFASSUNG.md` |
| 06 | TikTok-Motivation (Strichmännchen) | „Zwei Millionäre und du wirst der dritte“ | `referenzen/06/ZUSAMMENFASSUNG.md` |
| 07 | TikTok, deutsch, Wut-Motivation („Fick deinen Chef“) | „diese art von transcript auch interessant“ | `referenzen/07/ZUSAMMENFASSUNG.md` |
| 08 | TikTok, englisch, viral, weiche weiße 3D-Figuren im Spotlight + Spielstand-Zähler | „besonders die Art der Animation und der Gestaltung“ | `referenzen/08/ZUSAMMENFASSUNG.md` |
| 09 | TikTok, englisch, gleicher Stil wie 08 (eine Welt, Stationen, Simulation je Satz, Live-Zähler) | „das Setting, die Animation, einfach alles … diese Eigenschaften aneignen“ | `referenzen/09/ZUSAMMENFASSUNG.md` |
| 10 | TikTok, englisch, **2D-Flach-Look** (weiße flache Figuren, Punkt-Raster, Lichtkegel, Linien-Grafik, durchlaufend ohne Schnitte) | „ich will 2d animation sehen genau wie in diesem referenz video … so schön animiert“ | `referenzen/10/ZUSAMMENFASSUNG.md` |

## Abgeleiteter Stil (aus 6 Referenzen, 15.12.2026)
- **Länge / Tempo:** 30–70 s, ruhiger als unsere Erklärkanäle: 155–178 Wörter/min, bewusste Pausen (6–14 pro Video) vor der Kernaussage.
- **Hook (erste 3 s):** steile These, Paradox oder Verbot in Du-Form („Hör auf, …“, „Wer am meisten scheitert, …“). Der Hook-Satz steht zusätzlich als großer Text im Bild. Einmal: Staccato-Wiederholung eines Wortes.
- **Schnitt-Rhythmus:** **keine harten Schnitte.** 5 von 6 Videos sind eine einzige durchlaufende Animation; Wechsel nur durch Verwandlung (Objekt wird zu neuem Objekt, Kamera fährt weiter).
- **Look:** **Schwarzer Hintergrund, weiße minimalistische Strichmännchen und Linien-Icons**, ein einziger Akzent (Rot/Gold) für das Wichtige. Lichtkegel/Laterne als Erkenntnis-Metapher.
- **Grafiken:** abstrakte Dinge sichtbar machen: hochzählende Zahl, Fortschrittsbalken, Timer, Treppe, Leiter, Mauer, Maschine/Förderband, Flussdiagramm, Diamant, Sanduhr.
- **Text im Bild:** Kinetic Typography, nur die Schlüsselwörter groß (1–3 Wörter), weiß auf schwarz, Pop-In.
- **Ton:** eine tiefe, ruhige, selbstsichere Männerstimme; leiser Beat 96–144 BPM; dezente SFX auf jedem Pop.
- **Erzählstruktur:** These → Einwand abräumen („ich meine nicht …“) → Kontrast (alt/falsch vs. neu/richtig) → Mini-Beispiel in 3 Stufen → Alltags-Analogie als Beweis → Schlusssatz als Antithese in ≤ 10 Wörtern.
- **Schluss:** Merksatz oder Loop (letzter Satz führt in den ersten). 3/6 ohne CTA.
- **Frechheit:** Die Vorlagen fluchen hart („stop giving a f*ck“). Für uns: **ein** derbes Wort im Hook reicht (z. B. „scheiß drauf“), nie gegen Personen/Gruppen, sonst Reichweiten- und Werbe-Einschränkung.

## Variante „Wut-Motivation“ (aus Referenz 07, deutsch)
- Gleicher Look (schwarz, Gitterboden, weiße Strichmännchen, 1–2 Signalfarben), aber **Text als Hauptdarsteller**: Satz baut sich oben Zeile für Zeile auf, Zahlen gelb, Beleidigung rot und zensiert.
- Skript-Raster: Anapher-Hook (3×) → 3 Figuren mit gleichem Satzbau + Status-Kontrast mit Zahl → Vorwurf an den Zuschauer → „Aber hör mir jetzt zu:“ → Lösung als Befehle → Machtumkehr → „Markier einen Bruder …“.
- Tempo 165–170 Wörter/min, Hook-Schnitte im 0,5-s-Takt, danach Zoom statt Schnitt, Phonk-Beat, Lach-/Whoosh-SFX.
- Härte: TikTok/IG-Fassung frech, YouTube-Fassung entschärft; nur erfundene Rollen beleidigen.

## Umsetzung in unserer Engine
- Neuer Look `motivation`: Himmel/Hintergrund schwarz, Boden unsichtbar, Figuren weiß mit Outline (Toon-Material), kein Bloom außer auf dem Akzent.
- Statt Schnitte: eine `shot`-Kette mit Morph-Übergängen (Objekt skaliert weg, neues wächst an gleicher Stelle) und durchgehender Kamerafahrt.
- Untertitel 1–3 Wörter weiß, Schlüsselwort mit Akzentfarbe; Etiketten als Kinetic Typography in der Bildmitte.
- Stimme: tiefe ruhige Stimme (Kandidaten Sterling/Gideon aus `_stimmtests`) – Auswahl durch den Inhaber.


## ⚠️ Entscheidung 16.12.2026 (nach Ablehnung von m001 „1 Prozent“, Inhaber: „Katastrophe“)
- **Gilt ab jetzt die Variante „Wut-Motivation“ (Ref. 07), nicht mehr der ruhige Stil oben.** Gründe der Ablehnung: Konzept trocken (Mathe), Bild grau/deprimierend, Animation zu langsam, Männerstimme ruhig, Sätze abgehackt (Einzelzeilen + Pausenkürzung), Musik schlecht.
- **Stimme:** weiblich, Sloane, ganzer Text in einem Stück, keine Pausenkürzung.
- **Bild:** Neon-Glow (kleiner Glow, Text muss lesbar bleiben: `fx.bloom = [0.5, 0.4, 0.42]`), Gitterboden, Farbbogen dunkel → hell nach der Wende, schnell (Pop-Ins ≤ 0,2 s, Zoom-Kicks, Wackler).
- **Text:** Satz oben, baut sich Wort für Wort auf (`caption_style: "build"`), unten nichts. Inhalt der 3D-Szene in den unteren zwei Dritteln.
- **Musik:** keine, bis der Inhaber selbst eine aussucht.
- Muster: `skripte/m002-montag/` + `engine/scenes/montag.js`.

## Nachtrag 16.12.2026 abends (Feedback zu m002 v1)
- **Stimme verführerisch + frech + schnell:** Sloane mit Regie-Tags im Text ([seductive, teasing], [playful], [mocking], [smirking], [confident, commanding]), Tempo 1.18.
- **Weniger Neon:** schwacher Glow (`fx.bloom [0.22, 0.3, 0.6]`), Gitter gedimmt.
- **Geordnet + chronologisch:** jedes Objekt erscheint genau auf seinem Wort (`c.at('wort')` in der Szene), feste Plätze, wenige Dinge gleichzeitig.

### Nachtrag 16.12.2026 spät (Feedback zu m002 v2)
- **Kein Perspektiv-Boden/Gitter.** Bild stattdessen mit Ambient-Animation füllen (aufsteigende Partikel, Plus-Zeichen, Ringe, große blasse Umriss-Formen, die sich langsam drehen). Hintergrund bleibt dezent, die Objekte zum Wort stehen im Vordergrund.
- **Schneller reden, kurze Lücken:** `voice {tempo 1.25, tight 0.18}` mit Sloane + Regie-Tags.

### ⭐ FREIGEGEBEN: Gestaltung „Spielstand-Look“ (Referenz 08, 16.12.2026)
**m003 „66 Tage“ = Haupt-Referenz des Kanals** (Inhaber: „sensationell das ist perfekt. produziere 2 weitere“). Jedes neue Motivations-Video in genau diesem Look + Aufbau, Szenen aus `engine/scenes/spielstand.js` + `spielicons.js` (Symbole, `saveShot`/`commentShot`, `roomFrame`, `threeCards`). Serie: m004 „Willenskraft“, m005 „Fortschritt“.
- **🔄 Bühne abwechseln (Inhaber 17.12.2026: „nicht jedes Mal dieses Spotlight mit dem Lichtkegel von oben … Variation, damit der Zuschauer auch mal was anderes sieht“):** Figuren, Spielstand-Anzeigen, Aufbau bleiben; die **Bühne wechselt von Video zu Video**, nie zweimal hintereinander dieselbe. In der Szene oben `setLook('…')` aus `spielstand.js`:
  - `spot` – dunkler Raum, Spiegelboden, Scheinwerfer mit Lichtkegel (m003–m005)
  - `dusk` – Abenddämmerung: Verlauf Nachtblau → Orange, tiefe Sonne am Horizont, Spiegelboden, warmes Gegenlicht
  - `window` – dunkles Zimmer, zwei hohe Fenster seitlich, Lichtflecken auf dem Boden, lange Schatten
  - `color` – einfarbiges Studio mit blassen Ringen an der Rückwand; Farbe wählbar, z. B. `setLook('color', { color: 0x0f3d44, ring: 0x2c6a72 })` (Petrol) oder `{ color: 0x3a1420, ring: 0x6a2c3c }` (Weinrot)
  - Vorschau aller Looks: `kanaele/motivation/buehnen-looks.jpg` (Testszene `engine/scenes/_buehnen_test.js`, Name `look__einstellung`).
  - Neue Looks gern ergänzen (z. B. Dach bei Nacht, Nebel-Wald, Kreidetafel), immer mit dunklem/ruhigem Hintergrund hinter den Anzeigen, damit Text lesbar bleibt.
  - Reihenfolge bisher: m003 spot · m004 spot · m005 spot · m006 window → **nächstes Video nicht window** (z. B. dusk oder color).

- **🧸 Figuren abwechseln (Inhaber 17.12.2026: „versuch die figürchen auch bisschen zu ändern manchmal“):** Rig und Posen bleiben gleich (alle Posen funktionieren mit jeder Figur), nur der Körper wechselt. In der Szene oben `setFigure('…')` aus `spielstand.js`, frei kombinierbar mit jeder Bühne:
  - `bean` – weiche weiße Bohne (m003–m005)
  - `mannequin` – Holz-Gliederpuppe mit Gelenkkugeln, warmes Holzbraun
  - `block` – Bauklotz-Roboter, kantig, dunkles Visier
  - `chibi` – großer Kopf, kleiner Körper, glänzend; Farbe wählbar, z. B. `setFigure('chibi', { color: 0xa8e6cf })` (Mint), Standard Rosa
  - ⭐ **`person` – echte Typen, gesichtslos (Inhaber 17.12.2026 bevorzugt diese Richtung: „guter Ansatz, aber eher anders“ → gewählt „echte Typen, gesichtslos“):** menschliche Proportionen, Kleidung + Frisur, glatter Kopf ohne Gesicht. `setFigure('person', { type })` mit `sport` (Sportlerin, Zopf, Tanktop) · `buero` (Hemd + Krawatte) · `student` (Hoodie + Mütze) · `handwerk` (Latzhose + Kappe) · `laeufer` (Laufshirt + kurze Hose). Farben per `top`/`bottom`/`hair` überschreibbar. Typ passend zum Thema wählen (Sport-Video → Sportlerin/Läufer, Arbeit/Prokrastination → Büro, Lernen → Student). Vorschau `kanaele/motivation/figuren-typen.jpg`. Bohne/Gliederpuppe/Bauklotz/Chibi nur noch selten als Abwechslung.
  - Graue/dunkle Figuren (Gegenbeispiel, „letzte Woche“) bleiben grau, egal welcher Stil.
  - Vorschau: `kanaele/motivation/figuren-varianten.jpg` (Testszene `_buehnen_test.js`, Name `look~figur__einstellung`).
  - Faustregel: Bühne **und** Figur nie beide gleich wie im Video davor; Figur mindestens jedes 2. Video wechseln.
  - Reihenfolge bisher: m003 bean · m004 bean · m005 bean · m006 person/buero (+ student) → nächstes Video anderer Typ (z. B. sport/laeufer) oder andere Farben.

- Weiche, gesichtslose, matt-weiße 3D-Figuren (Spielzeug-Look) statt Strichmännchen; Requisiten genauso schlicht.
- Monochrom, Stimmung nur über Licht: Spotlight von oben, Rest dunkel, spiegelnder Boden, schwebender Staub, Vignette.
- Abstraktes als **Spielstand**: kleiner Titel + große Zahl schwebt über der Figur und zählt live (Können, Tage, Geld, Versuche), Balken füllen sich, ✖-Kreis bei Aufgeben.
- Zeit läuft nach rechts (Zeitstrahl mit Jahren am Boden), Kamera fährt seitlich mit, zoomt heraus für Vergleich zweier Figuren.
- Finale: Szene wird zur leuchtenden Kurve (lange flach, dann steil) + Merksatz in gesperrten Großbuchstaben.
- Hypothese (1 Referenz): ruhige Bildsprache ohne Neon wirkt hochwertiger; mit m002-Feedback „weniger Neon“ konsistent.

## Regel seit 16.12.2026 (Inhaber): dicker Mehrwert + Speichern/Kommentieren
> **Seit 25.12.2026 (me020) entfallen die zwei Aufrufe am Ende.** Die Frage steht nur noch in der Beschreibung. Siehe `PRODUKTIONSSTANDARD.md`.
- **Mehrwert:** Jedes Video gibt etwas Anwendbares mit (Methode, 3 Regeln, Schritt-Liste, belegte Zahl). Motivation allein reicht nicht. Test: „Kann der Zuschauer heute etwas anders machen?“
- **Ende immer mit 2 Aufrufen:** Speichern mit konkretem Grund (z. B. „Speicher dir das für Tag 22“) + Kommentar-Frage, die leicht zu beantworten ist und persönlich macht („Welche Gewohnheit startest du heute?“). Im Bild: Lesezeichen füllt sich, Kommentar-Blase mit Beispiel-Antwort. Frage auch in Beschreibung + angepinntem Kommentar.
- Erstes Video nach dieser Regel: **m003 „66 Tage“** (Gewohnheiten: Lally 2010 + Gollwitzer & Sheeran 2006, 3 Regeln), Spielstand-Look aus Referenz 08.
