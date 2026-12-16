# Faceless-Videos – Projektgedächtnis

Wird beim Start jeder Sitzung zu diesem Projekt gelesen. Übergreifende Regeln: `../CLAUDE.md`. Gesamtplan: `PLAN.md`.

## ⭐⭐ HAUPT-REFERENZ SEIT 15.12.2026: `ausgabe/016-weihnachtsbaum.mp4`
Inhaber: „find ich sehr gut … ab jetzt jedes video in diese richtung … transkript tempo editing sinn frechheit alles so beibehalten.“ Muster Satz für Satz: **`FORMAT.md` Kasten ganz oben**. Postiz 016: **YouTube geplant 15.12., 17:00 Uhr** (cmxorya9c03tppa07xb1knjkq); TikTok + Instagram als Entwürfe (16.12., 17:00 Uhr). Instagram-Verbindung heißt jetzt „Business Bruder“.

## 🆕 Feedback 15.12.2026 (abends) zu 017–020 → v2 (gilt ab sofort)
- **Whoosh zu nervig** → milderer Swoosh „Swooshes, Whoosh, Classic, Airy“ (epidemic_sound:a1aeab5c-8490-4124-bee4-37b030d24bba) als `sound/whoosh_soft.mp3`, Pegel `"db": {"whoosh": -17}`. `sound_mix.py` schneidet den Whoosh auf ≈ 0,8 s um seine Spitze und legt die Spitze genau auf den Schnitt.
- **Kein „Digga“ am Anfang** (und nicht als Dauer-Füllwort). **Mehr „verfickt“/„scheiß“** – in fast jeder Zeile.
- **Schlüsselwörter zwischen Videos abwechseln** (Inhaber: „Digga – Hook – Bruder – Pro-Tipp in jedem Video wirkt repetitiv“): Struktur bleibt gleich, Wörter wechseln. Synonym-Pool in `COPYWRITING.md` §15 (Pro-Tipp → Anti-Abzocke / Spar-Hack / Steuer-Hack / Kleiner Hack; „Alles extra“ → Zuschlags-Hölle / Upgrades / Extra-Liste; Anrede am Ende: Kollege / mein Freund / Alter …). Vor jedem neuen Video die letzten 4 Videos auf gleiche Wörter prüfen.
- **Hook neu recherchiert** (`wissen/hook-recherche-2026-12-15.md`, `COPYWRITING.md` §15): erster Satz = konkrete Zahl/Widerspruch/Du-Bezug, keine Anrede davor; Sekunden 3–15 müssen sofort weiter liefern (Szene, Rechnung, Konflikt).
- **Umgebung detaillierter + jedes Video eigene Welt:** neues Modul **`engine/detail.js`** (prozedurale Texturen Putz/Ziegel/Pflaster/Asphalt/Holz/Fliesen/Schiefer/Schnee/Tapete/Parkett, Instancing `Batch`, Lichthöfe, Laternen, Rauch, Feuerwerk). Sets: `silvesterStreet`/`altbauEntrance` (017), `marketSquare` (018), `suburbStreet` (019), `roofscape` (020), `detailRoom` (eingerichtete Innenräume). **Figuren blinzeln + atmen** (`animatePeople`, automatisch in index.html), Figuren haben jetzt Augen mit Glanzpunkt, Nase, Ohren, Hals, Kragen, Gürtel. Neue Videos: eigenes Set bauen oder ein vorhandenes stark abwandeln – nie mehr nackter Boden + Klötze.
- Fallstrick: in `altbauRow`/`suburbStreet` Laternen/Bäume nicht bei x≈0 (stehen sonst hinter der Hauptfigur). Altbau-Gehweg-Oberkante y = 0,15 → Figuren davor auf y 0,15 stellen.

## 🔊 Sounds (seit 15.12.2026, Inhaber: „existierende Beats, die andere Creator nutzen – Rad nicht neu erfinden“)
- **Musik = nur freie Kult-Beats** (Inhaber-Entscheidung): Kevin MacLeod, CC BY 4.0, aus `kanaele/geschaeftsmodelle/musik/` (+ `LIZENZ.md`). **Namensnennung in jeder Post-Beschreibung Pflicht.** Keine geschützten Trend-Songs fest einbauen (YouTube Content ID, TikTok-Business nur kommerzielle Bibliothek). Keinen Beat per KI generieren (Inhaber: nein).
- Soundeffekte: Epidemic Sound über Higgsfield (`search_sound_effects` / `download_sound_effect`, **je Video neu herunterladen**, Dateien in `skripte/<nr>/sound/` = .gitignore, IDs in `video.json` → `sound_ids`). Standard-Set: Whoosh **a1aeab5c (mild, seit 15.12. abends; alter 93505bfe zu nervig)**, Pop b359f164, Kasse 6caad476, Boom 2f0a40ab + Atmo zum Thema.
- Technik: `video.json` → `"sound"`; `pipeline/sound_mix.py`: Whoosh an jedem Schnitt, Pop auf gelben Wörtern, Kasse auf Zahl nach „Macht“, Boom auf vorletzter Zeile (Plotwist), Musik −18 dB / Atmo −22 dB unter der Stimme + Ducking. Ergebnis ≈ 12 LU unter der Stimme.
- **Spannungs-Musik (15.12. spät, Referenz `_allgemein/02`):** düster, ohne Beat (Horror-Drone) → `kanaele/_allgemein/musik/spannung/` (Long Note Four, Gathering Darkness, Unseen Horrors, Dark Hallway; Kevin MacLeod CC BY 4.0; mp3s .gitignore, Download-Befehl in `LIZENZ.md`). Für Story-Kanäle; Pegel ≈ −21 dB. **Inhaber 15.12.: „mir gefallen keine lieder von denen“** → nicht verwenden; Inhaber will Musik selbst aussuchen. **017–020 v2 erst NACH der Musikwahl in Postiz einplanen.**
- **Inhaber-Wunsch 15.12. spät: „The Funny Bassoon – Juno Foster“** (TikTok-Sound). Dahinter steckt sehr wahrscheinlich „Funny Bassoon“ von Warner Chappell Production Music (Label Elbroar): bezahlte Produktionsmusik, nicht frei → nicht fest einbauen; nur in der TikTok-/IG-App hinzufügen, falls dort angeboten. Freie Klangverwandte (Kevin MacLeod, Fagott/Flöte/Pizzicato, laut Gemini): Quirky Dog, Hep Cats, Carefree, Hidden Agenda → Hörprobe vom Inhaber freigegeben („die hörprobe ist gut“). **017–020 v3** = v2 + neue Musik (017 Hidden Agenda, 018 Quirky Dog, 019 Carefree, 020 Hep Cats), `ausgabe/0xx-*-v3.mp4`. Ab jetzt Comedy-Musik in diesem Stil (Fagott/Pizzicato) für Business Bruder.
- **Musik-Rotation Business Bruder (16.12., Inhaber: „ja top benutz solche sounds“):** 14 Kevin-MacLeod-Titel im Cartoon-Comedy-Stil, Liste + „zuletzt genutzt“ in `kanaele/geschaeftsmodelle/musik/LIZENZ.md`. Je Video ein Titel, nicht derselbe wie in den letzten 4 Videos; Tabelle nach jedem Video aktualisieren.
- vidIQ-Trendsound-Suche (15.12.): aktuelle TikTok-Trends in der Nische sind Lip-Sync-/Sprach-Audios, keine Hintergrund-Beats → für unser Format ungeeignet.

## 📅 Posting-Ablauf seit 16.12.2026 (Inhaber: „erstmal mit sound posten, für youtube freie musik“)
- **YouTube:** Fassung mit freier Musik (`-v3.mp4`), automatisch über Postiz, 17:00 Uhr (16:00 UTC). Musik-Namensnennung in der Beschreibung.
- **TikTok:** Fassung **ohne Musik** (`video_ohne_musik.json` → `-ohne-musik.mp4`), Postiz `content_posting_method: UPLOAD` → landet als Entwurf in der TikTok-App; Inhaber fügt Trend-Sound hinzu, Text + KI-Schalter von Hand (UPLOAD verwirft Text/Einstellungen). TikTok ist **Business-Konto** → nur kommerzielle Musikbibliothek. Alternative voll automatisch: Postiz `music`-Feld (DIRECT_POST, Suche nur nach Genre).
- **Instagram:** Fassung ohne Musik, Inhaber postet selbst in der App mit Song (Postiz „instagram-standalone“ kann weder Entwurf noch Musik; über Facebook-Business-Verbindung gäbe es eine Audio-Suche – ungetestet).
- **Aufwärmen (Recherche 16.12.):** keine offizielle Regel bei TikTok/Instagram, keine öffentliche Studie, die Wirkung belegt; Tageszahlen (3/5/7/14) stammen meist von Anbietern von Aufwärm-Tools. TikTok bewertet jedes Video nach Zuschauer-Reaktion, nicht nach Kontoalter. Unsere Regel: fertig, wenn Profil komplett, ≥ 3 Tage normale Nutzung von Hand, Für-dich-Seite zeigt fast nur die Nische, keine Sperren/Captchas → dann 1 Video/Tag.
- Post-Texte zum Kopieren: `kanaele/geschaeftsmodelle/posts-017-020.md`. Geplant 17.–20.12.: YouTube 017–020 (Postiz QUEUE), TikTok-Entwürfe 017–020. 016 TikTok/IG-Entwürfe (16.12.) liegen noch als DRAFT in Postiz.

## ⭐ FREIGEGEBENER STIL (26.11.2026) – IMMER SO PRODUZIEREN
Inhaber: **„Das ist perfekt, das gefällt mir sehr. Genau diesen Style festhalten.“**
- **Referenzvideo:** `ausgabe/005-umzug-v2.mp4` · Config `skripte/005-umzug/video_v2.json` · Szenen `engine/scenes/umzug.js`
- **Komplette Regeln + Muster-Skript + Ablauf: `FORMAT.md` (Pflichtlektüre vor jedem Video).** Skill dafür: `.claude/skills/geschaeftsmodell-video/`.
- Kurzfassung: unterschätztes Geschäftsmodell · Umgangssprache + Kraftausdrücke („verfickt“, „scheiß“, „geil“) in fast jeder Zeile (seit 15.12.: kein „Digga“ am Anfang, Anrede-/Schlüsselwörter je Video wechseln) · für Dumme erklärt mit Rechnung zum Mitrechnen (Menge × Zeit × Preis, Lohn dagegen, was bleibt) · „warum macht das nicht jeder?“-Detail + „fettester Trick“ · Pro-Tipp · richtig absurder Plotwist mit trockener Pointe · 12–14 Zeilen, 70–80 s.
- Technik: eigene Three.js-Low-Poly-Engine (0 Credits) + Stimme ElevenLabs **„Orion“** über Higgsfield (`ed69c516-92d2-4b30-a967-617737a342e5`, `voice: {tempo: 1.15, tight: true}`, ≈ 6 Credits/Video) + 1-Wort-Untertitel + Etiketten für jede Zahl.

## 🏭 Fabrik für mehrere Kanäle (seit 14.12.2026)
- Struktur + Ablauf + Posting-Befunde: **`kanaele/README.md`**. Je Kanal `kanaele/<id>/kanal.json` + `themen.md`.
- Inhaber-Entscheidungen 14.12.: Kanäle geschaeftsmodelle (aktiv), absurde-gesetze, wie-gemacht, tier-fakten, psychotricks, rap-woertlich · **Freigabe vor jedem Post** (erste 2–3 Wochen) · Posten über **Windsor.ai** (TikTok dort aber nur von verifizierten Domains → vorerst manuell).
- Stimmtests 14.12. (Akzent-Check, match/Sicherheit): Marcus 0.97/0.95, Julian 0.95/0.94, Max 0.97/0.93, Caspian 0.89 (verschluckt „Zuckersirup“), Zoe 0.90/0.95, Skye 0.90/0.94, Sterling 1.00/0.97, Gideon 1.00/0.97, Andre 1.00/0.94, Knox 0.90 („Broder“). Datei für den Inhaber: `kanaele/_stimmtests/stimmproben-alle-kanaele.mp3`.
- Higgsfield-Credits 14.12.: 159,6 (≈ 26 Videos à 6 Credits).

## 🔬 Tiefenrecherche 15.12.2026 – Entscheidungen
- Bericht: `reports/Kurzvideo Copywriting und Branche.md`, Notizen `research_notes/…`. Regelwerk übernommen in `COPYWRITING.md` §9–12.
- **YouTube ab 01.02.2027 (offiziell bestätigt, blog.youtube):** Shorts-Werbegeld nur bei ≥ 10 Mio. qualifizierten Shorts-Aufrufen in 90 Tagen **pro Kanal**; Neuaufnahme ins Partnerprogramm 8.000 Std. oder 20 Mio. Shorts-Aufrufe. → Auf YouTube wenige gebündelte Kanäle statt viele kleine; Shorts-Werbegeld bis dahin mit 0 planen. Einnahmen eher über Marken-Deals, Affiliate, eigene Produkte.
- **TikTok Creator Rewards:** nur Videos > 1 Minute, ab 10.000 Follower. → Kanäle, die TikTok-Geld wollen: 61–75 s.
- **EU AI Act Art. 50 seit 02.08.2026:** KI-Schalter der Plattform immer setzen; bei Wahre Storys sichtbarer Hinweis in den ersten Sekunden. Stilisiertes 3D = in der Regel kein Deepfake.
- **Loop vs. Pointe:** Geschäftsmodelle + Wahre Storys enden auf Pointe; Wie gemacht, Rätsel, Tier-Fakten im Loop.
- Belegt: Neugier = umgekehrtes U (mittleres Vorwissen), Teilantwort öffnet nächste Frage, Überraschung, Du-Bezug, Geschichten, hohe Erregung → Teilen. Mythen: 8-Sekunden-Goldfisch, Zeigarnik als Gedächtniseffekt, „Dopamin pro Swipe“, „85 % ohne Ton“.
- Offen (Anwalt/Folgerecherche): Persönlichkeitsrechte bei wahren Fällen, JMStV, Musikrechte/GEMA, Impressum je Kanal.
- Neuer Kanal **motivation** (15.12.): Profil `kanaele/motivation/`.
- Referenzvideos: Skill `referenz-video` (Ablauf), `pipeline/analyse_struktur.py` (Info/Frage-Kette Satz für Satz, offene Schleifen, Re-Hooks) → `wissen/hook-bibliothek.md`, `wissen/referenz-log.md`, `kanaele/<id>/lernen.md`.

## ✍️ Copywriting = wichtigster Hebel (Inhaber, 15.12.2026)
- Regelwerk **`COPYWRITING.md`** (Hook = Bild + Satz + Etikett, Hook-Formeln je Kanal, 12 Retention-Werkzeuge, Aufbau je Länge, Verbote, Hook-Wertung, Lernen aus Zahlen). Gilt für ALLE Kanäle.
- Prüfung vor jeder Vertonung: `python3 -I pipeline/skript_check.py <video.json|skript.txt>` → Regel-Ampel + **3 Gemini-Testzuschauer** (16-jähriger Schüler, 24-jährige Studentin, 34-jähriger skeptischer Handwerker), Hook-Note Ø, Abbruchstelle, bessere Hooks. Testzuschauer kennen unsere Pflicht-Elemente + Rechtsregeln. Ziel Ø ≥ 7/10.
- Erkenntnisse 15.12. (014 Mülltonnen getestet): alter Hook 4/10 („klingt nach Side-Hustle-Bro“), Ton-Bruch seriös → absurd stört, Kosten-/Rechnungsteil zäh. **Hook muss wahr sein** („bezahlt fürs Riechen“ = Clickbait, 4/10). Bester Hook bisher: Frage mit starkem Bild „Warum sprüht dieser Typ kochendes Wasser in fremde Mülltonnen?“. Testzuschauer-Noten schwanken → echte Zahlen (`kanaele/<id>/lernen.md`) entscheiden.
- Vorschläge der Testzuschauer filtern: keine Einkommensversprechen, Rechnung + ehrliche Kosten bleiben (Inhaber-Format + UWG), nur schneller/witziger machen.

## 🎬 Referenzvideos analysieren (seit 15.12.2026)
- `pipeline/referenz.sh <video> <kanal-id>` → Ton/Text + Bewegung über jedes Bild (optischer Fluss, BPM, Übergänge) + **Gemini schaut das Video** → `kanaele/<kanal>/referenzen/<nr>/`. Uploads des Inhabers liegen unter `~/.claude/uploads/<sitzung>/`.
- Gemini: Schlüssel für generativelanguage.googleapis.com im Netzwerk-Proxy der Default-Umgebung (OpenAI-kompatibler Zugang mit Bearer; der native Zugang lehnt Bearer ab). `gemini-pro-latest` → 429 im Gratis-Kontingent, Flash funktioniert.
- Referenz `_allgemein/01` (15.12., „Tag 1 von 30“, Skript-Regeln): übernommen → `COPYWRITING.md` §16 (Hook ≤ 10 Wörter, keine Zeile > 7 s ohne neue Info, **Kommentar-Frage in Beschreibung + angepinntem Kommentar bei jedem Post**). Details `kanaele/_allgemein/referenzen/01/ZUSAMMENFASSUNG.md`.
- Erkenntnis Stau-Vorlage: harte Schnitte statt Wischer, Pop/Whoosh-Soundeffekte auf jeder Einblendung, LoFi-Musik als Rhythmus, elastisches Pop-In, Loop am Ende.

## 🆕 Feedback 15.12.2026 zu 015 Fotobox (gilt ab sofort)
- ❌ 015 Fotobox „nicht gut“: **Inhalt verwirrend**, Logik unglaubwürdig (warum macht Jürgen 80 Fotos? wer will Werbung auf Fotos?). Animation, Sprecher, Tempo, Schnitt = **sehr gut**, beibehalten.
- **Kraftausdrücke wieder in fast JEDEM Satz** („verfickt“, „scheiß“ als Adjektiv vor fast allem), wie früher.
- **Länge Pflicht: 60–75 s** (≈ 240 Wörter bei 12 Beats; Faustregel: fertige Länge ≈ 0,76 × Summe der Roh-Sprachdateien).
- **Geschäft muss in einem Satz klar sein** und jeder Schritt logisch/realistisch; Absurdes nur im Plotwist. Keine konstruierten Running Gags, die erst erklärt werden müssen.
- Postiz-Entwürfe 015 gelöscht. Instagram in Postiz ist laut Inhaber nicht mehr „Alexander Rudel“ (vor dem Posten Liste neu abrufen).

## 🆕 Feedback 27.11.2026 (gilt ab Video 014)
- **Kein Text oben/unten im Bild:** keine Serien-Zeile (`series`) und keine Quellen-Zeile (`source`) mehr in video.json. Quellen gehören in `skript.md` / Post-Beschreibung.
- **Untertitel im unteren Drittel** (Style `Word`, Alignment 2, `caption_margin` 540 px vom unteren Rand, Größe 110) statt Bildmitte.
- **Animation hochwertiger:** index.html macht automatisch Zoom-Kick an jedem Schnitt, Wisch-Übergang mit Bewegungsunschärfe, leichte Handkamera. In Szenen mehr Kamerafahrten (`orbit`, Tiefflug, Aufzug) statt statischer Blicke.
- **Akzent-Check Pflicht:** nach dem Download `python3 -I pipeline/check_voice.py skripte/<nr>/video.json` → markierte Zeilen neu sprechen (gleiche Stimme/Einstellungen), mehrere Takes per Whisper vergleichen (`takes/`). Gefunden: „Bruder“ kam als englisches „Brooder“, „Hüpfburg“ als „Hübsburg“ → solche Wörter am Zeilenende/neben Bindestrich-Wörtern meiden.

## Stand (26.11.2026)
- 🔄 **017–020 v2** (15.12.2026 abends) nach Feedback: neue Skripte (Hook ohne Digga, mehr Kraftausdrücke, abwechselnde Schlüsselwörter), neue Stimmen `audio_v2/` (Orion-Rezept), milder Whoosh, detaillierte eigene Welten (detail.js), neue Einstellungen (017 Callcenter + „Irgendwer“, 018 Tasse zurück + Sommer-Hütte, 019 Glatteis/Oma Erna, 020 Zettel in China). Ausgabe `ausgabe/0xx-*-v2.mp4`. Wartet auf Freigabe → dann Postiz.
- ✅ **017 Schlüsseldienst (69 s), 018 Glühweinstand (71 s), 019 Winterdienst (72 s), 020 Schornsteinfeger (67 s)** (15.12.2026) im 016-Stil, mit Sounds. Skripte/Quellen `skripte/01x-*/skript.md`, Szenen `engine/scenes/{schluesseldienst2,gluehwein,winterdienst,schornsteinfeger}.js`. Akzent-Check ok (020 Zeile 12 neu: „Plus“ klang wie „Prost“). An Inhaber geschickt, **warten auf Freigabe → dann Postiz-Entwürfe** (1 Video pro Tag, Musik-Namensnennung + KI-Label).
- ✅ **016 Weihnachtsbaum-Verkäufer (FREIGEGEBEN, Haupt-Referenz)** (15.12.2026, Neuversuch nach Fotobox-Feedback): Hook „Digga, dieser Typ verkauft nur vier Wochen im Jahr Bäume. Und macht damit verfickt viel Kohle.“ 12 Beats, ≈ 240 Wörter, 73,2 s, Kraftausdruck in fast jedem Satz, 18 Einstellungen (`engine/scenes/weihnachtsbaum.js`: Verkaufsstand auf Supermarkt-Parkplatz bei Nacht + Schnee, Mama/leere Ecke, Maßlatte, Kasse mit Zähler, 4 Wochen, Bauer, Netzmaschine, Zeitraffer 12 Jahre, Januar-Abholung, Säge, Nadeln ankleben). Plotwist: klebt Nadeln wieder an, verkauft dir deinen Baum vom letzten Jahr + 10 € Inflation. Akzent-Check ok. Postiz-Entwürfe angelegt.
- 🆕 Kanäle 15.12.: `medizin-phaenomene`, `true-crime` (Profile + Themen + Rechtsregeln); `wahre-storys` jetzt mehrteilig (2–4 Teile).
- ❌ **015 Fotobox (Probevideo, vom Inhaber abgelehnt, siehe Feedback 15.12.) Business Bruder, 15.12.2026):** Running Gag Onkel Jürgen, Plotwist: Jürgen wird viral, will 50 %, der Typ arbeitet für ihn. 13 Einstellungen (`engine/scenes/fotobox.js`, neue Bausteine `face` (Mimik), cowboyHat, beer, fotobox, photoPrint, bride, fridge, roundTable, weddingHall). 46,8 s (kürzer als 60–70-s-Regel → bei Bedarf 2–3 Zeilen ergänzen). Akzent-Check ohne Befund. **Postiz: Entwürfe** für YouTube + TikTok (16.12., 17:00 Uhr), KI-Label gesetzt; Instagram-Verbindung „Alexander Rudel“ nicht benutzt. Wartet auf Freigabe.
- ✅ **Motivation: 6 Referenzen ausgewertet** (`kanaele/motivation/stil.md`): schwarz-weiße Strichmännchen, 1 Akzentfarbe, eine durchlaufende Animation ohne Schnitte, Kinetic Typography, 155–178 Wörter/min, These → Einwand abräumen → Kontrast → Beispiel → Antithese.
- Nische: **Geschäftsmodelle, auf die keiner kommt**. Themen: `skripte/themen.md`.
- ✅ 005-umzug-v2 = freigegeben (Referenz).
- ✅ **014 Mülltonnen-Reinigung** (27.11.2026, erstes Video mit neuem Feedback): Hook „Dieser Typ wäscht Mülltonnen. Und Leute zahlen ihm dafür jeden Monat Geld“, 11 Beats, 16 Einstellungen (Wasserstrahl, Fliegenschwarm, Maden, Gully + Bußgeld, Reinigungsanhänger, Abfuhrtag-Fahrt, 500-Tonnen-Raster, Nachbarn hinter Hecke, Chrom-Tonne, Müllabfuhr „DEKO?“, Museum). Plotwist: Tonne im Museum, Eintritt 12 €, er kriegt keinen Cent. `ausgabe/014-muelltonnen.mp4`, Szenen `engine/scenes/muelltonne.js`. Neue Bausteine: bin, flies, maggots, stink, waterJet, splash, cleanTrailer, gully, pedestal, ropeBarrier, spotlight, sparkles, shine.
- ✅ **013 Hüpfburg-Vermietung** (27.11.2026): Hook „Dieser Typ verdient jedes Wochenende Geld mit Luft“, 11 Beats, 16 Einstellungen (Glas mit Luft, Burg bläst sich auf, Kindergeburtstag, Einkauf, Lieferwagen, 10 Wochenenden, Straße voller Geburtstage, Kuchen fliegt Papa ins Gesicht, Klassenzimmer, Regen + Schimmel, zu prall), Plotwist: Burg fliegt mit dem Geburtstag nach Mallorca, Anfahrt 60 € trotzdem. `ausgabe/013-huepfburg.mp4`, Szenen `engine/scenes/huepfburg.js`. Neue Bausteine: bouncyCastle, inflate, wobble, blower, airJar, cake, balloon, partyHat, rolledCastle, pallet, rain, beach, umbrella. Wartet auf Feedback.
- ✅ **012 Schafe im Solarpark** (27.11.2026): Hook „Dieser Typ kriegt Geld dafür, dass seine Schafe Gras fressen“, 11 Beats, 16 Einstellungen (Hängematte mit Geldregen, Mäher steckt fest, Stein → Glasbruch, Hektar-Raster, Mitarbeiter des Monats, Lämmer, Streik mit Schildern), Plotwist: Schafe gründen Gewerkschaft, Schäfer mäht mit der Nagelschere. Stimme nach Rezept. `ausgabe/012-schafe-solarpark.mp4`, Szenen `engine/scenes/solarschafe.js`. Neue Bausteine: panelRow, solarPark, sheep/graze/sheepWalk, shepherd, grassTufts (Breite w), mower, hammock, signBoard, nailScissors. Wartet auf Feedback.
- ✅ **011 Mietweihnachtsmann v2** (27.11.2026): Stimme zurück auf freigegebenes Rezept (Orion, jeder Satz einzeln, tempo 1.15, tight true) → `ausgabe/011-mietweihnachtsmann-v2.mp4`, 63,9 s, Config `video_v2.json`, Audio `audio_v2/`. Wartet auf Feedback.
- (v1, Stimme in einem Stück → abgelehnt) **011 Mietweihnachtsmann** (27.11.2026, nach Feedback „nicht gut – interessanteres Geschäft, mehr Humor“): Humor in jeder Szene (Running Gag Bart, E-Roller statt Rentiere, Wohnung 3B statt Nordpol, Hund/Kind/Onkel Jürgen), 11 Beats, 17 Einstellungen, Plotwist echter Weihnachtsmann wird Praktikant für Mindestlohn. `ausgabe/011-mietweihnachtsmann.mp4`, 70,7 s (Tempo 1,2, Pausen 0,22). Neue Bausteine: snowGround, snowfall, lightString, xmasHouse, xmasTree, present, santa (real), student, eScooter, dog, mug, mirror, sofaRoom; Nachtlicht + Sterne.
- ❌ **010 Kaugummiautomaten** vom Inhaber als „nicht gut“ bewertet (Thema zu trocken, zu wenig Humor).
- (alt) **010 Kaugummiautomaten** (27.11.2026, neue Regeln: ~1 Minute, starker Hook, kein Gelaber): Hook „Ein Typ in Deutschland soll 15.000 Kaugummiautomaten besitzen …“, 10 Beats, 16 eigene Einstellungen (Automatenwand, Nahaufnahme Münze/Kugel, Nachtverkauf, schlafender König, 15.000er-Raster, Geldregen, Nachfüll-Tour, Gewerbeamt, Kapselautomat, kaputtes Spielzeug, Thron …), Plotwist: Junge wirft 10 Jahre 50 Cent ein und besitzt am Ende alle Automaten. `ausgabe/010-kaugummiautomaten.mp4`, ~70 s, ≈ 1 Credit. Neue Bausteine: gumMachine, capsuleMachine, capsule, rowHouses, oldOwner, kid, bed, counterDesk, stamp, throne. Etiketten 40 % größer.
- ✅ **009 Golfball-Taucher v3 „hochwertig“** (27.11.2026, nach Feedback + Referenzvideo „Stau aus dem Nichts“/theoriefuchs): Engine-Upgrade (Bloom/Glow, ACES-Farben, Vignette/Korn, NaN-Filter, Sonnenscheibe, Wolken, Horizont-Hügel, Hintergrund-Leben, 3D-Etiketten an Objekten als eigene scharfe Ebene, Serien-Zeile oben). Szenen komplett neu: 19 einzigartige Einstellungen passend zu jedem Satz (echtes Clubhaus, Pro-Shop, Waschmaschine, Förderband, Clubmanager …). `ausgabe/009-golfball-taucher-v3.mp4`, Config `skripte/009-golfball-taucher/video_v3.json`. Render mit Glow ≈ 19 min. Wartet auf Feedback.
- (alt) **009 Golfball-Taucher v2** (Feinschliff nach Feedback „kein Ende-Teaser am Anfang, unpassende Pausen, weniger Digga“): ganzer Text in EINEM Sprachauftrag (`audio_full`), Pausen sanft auf 0,25 s, Tempo 1,12, „Digga“ nur im Hook → `ausgabe/009-golfball-taucher-v2.mp4`, 87 s, ≈ 1 Credit Stimme. Config `skripte/009-golfball-taucher/video_v2.json` = **neue Vorlage**. (v1: Orion, ≈ 6 Credits. Plotwist: Golfer seit 2009 im Teich kauft seinen Ball zurück (2,50 € + 10 Cent Ablöse). Neue Szenen `engine/scenes/golftaucher.js`, neue Bausteine: pond, flag, golfBall, ballField, golfer/swing, diver, netBag, oldGolfer, sortTable, Himmel `underwater`. Wartet auf Feedback.
- ⏳ **Nächster Schritt:** 006 Callcenter, 007 Folierer, 008 Schlüsseldienst im freigegebenen Stil neu schreiben (frecher, Rechnung zum Mitrechnen) und mit Orion neu sprechen. Szenen/Plotwists existieren schon (`engine/scenes/callcenter.js`, `folierer.js`, `schluesseldienst.js`), Quellen in `skripte/00x-*/skript.md`. Alte Fassungen (Dylan, alter Ton) liegen in `ausgabe/006–008*.mp4` und gelten als überholt.
- 004 Entrümpelung: alter Ton/Stimme (Dylan) → bei Bedarf ebenfalls im neuen Stil neu machen.
- **Offen:** Kanalname · Konten (YouTube, Instagram-Creator, TikTok) · Postiz verbinden + API-Key · danach Vollautomatik als geplante Aufgabe (Inhaber will voll automatisch posten).
- Higgsfield-Credits (geteilt mit `ai-influencerin/`): ≈ 250–270 übrig (Stand 26.11. spät, grob).

## Nicht machen (vom Inhaber abgelehnt)
- **🔒 Stimm-Verarbeitung NIE ohne Rückfrage ändern.** Rezept = 005-umzug-v2: Orion, jeder Beat einzeln, `tempo 1.15`, `tight: true`. „Ganzer Text in einem Stück“ (`audio_full`) + andere Tempi → Inhaber: „Stimme ist scheiße“ (27.11.2026).
- Ende-Teaser am Anfang („das Ende ist komplett lost“) · „Digga“ öfter als 1× · Einzelzeilen-Sprachaufträge + harte Pausenkürzung (klingt abgehackt) · Standbilder mit Zoom (001) · Higgsfield-Videoclips (002, zu teuer, „unlustig“) · Piper-Stimmen (alt, gelangweilt) · Stimme Dylan (zu hoch) · **Tonhöhen-Filter `pitch`** (klingt gedoppelt) · Slang „wie ein 30-Jähriger, der auf jung macht“ · zu wenig Umgangssprache · Plotwist nur leicht witzig.
- Unklar, nicht verwenden ohne Rückfrage: „Gundi“, „zirto“ (Bedeutung vom Inhaber erfragen).

## Technik
- Neue Sitzung: `bash pipeline/setup.sh` (piper, faster-whisper, three.js). Für Stimmvergleiche zusätzlich `pip install librosa` (pyin).
- `make_video.py` kann `audio_full` (ein Sprachstück → automatisch per Whisper an Beat-Grenzen geschnitten) und verwendet die 3D-Aufnahme wieder, wenn Plan + Szenen unverändert sind (nur Untertitel/Ton neu ≈ 1,5 min). Wort-Zuordnung toleriert Schreibvarianten („Digger“ ↔ „Digga“), Whisper bekommt 0,5 s Vorlauf.
- Ein Video: `python3 -I pipeline/make_video.py skripte/<nr>-<thema>/video.json` → Stimme je Zeile (Beat-Feld `audio`), 3D-Aufnahme `engine/render3d.mjs` (Headless-Chromium, SwiftShader, 1080×1920, 30 fps), Untertitel per faster-whisper, Etiketten, −14 LUFS. ≈ 10 min pro Video; 4 parallel ≈ 35 min.
- `video.json`-Felder: `scene`, `voice` {tempo, tight}, `beats` [{shot | [shots], audio, text, labels [{word, text, dur, color, x, y}]}], `highlight`, `source`, `source_beats`, `out`.
- Engine: `engine/world.js` (Baukasten: Figuren + Posen, Fahrzeuge, Gebäude, Büro, Münztürme, Uhr, Türen, Mond, Chrom-Effekt …), `engine/scenes/_common.js` (street, floorRoom, towersShot, tipShot, flyBills), pro Thema `engine/scenes/<thema>.js`.
- Alte Pipelines (`pipeline/render.py`, `render_blocks.py`) nur noch Reserve.

## Recht & Regeln
- Kraftausdrücke nur als Füllwörter; nie gegen echte Firmen, Personen, Gruppen (§ 185 StGB). Starke Flüche → YouTube schränkt Werbung ein; TikTok/IG ok.
- Jede Zahl mit Quelle; keine Einkommens-/„so wirst du reich“-Versprechen; Kosten ehrlich nennen (UWG).
- Keine Logos/Markenprodukte im Bild. KI-Label beim Posten setzen (Plattformregeln, Art. 50 KI-VO).
- YouTube „inauthentic content“: jedes Video eigenes Skript, eigene Szenen, Abwechslung.
- Posten über Postiz: Datei erst `postiz upload`, TikTok immer `DIRECT_POST`, `integrations:settings` vorher lesen.

## Fallstricke
- Lange Videos wurden gegen Ende schwarz: Grafikspeicher lief voll → `disposeScene` in index.html gibt jetzt Formen, Materialien, Texturen und Hintergründe frei. Nicht zurückbauen.
- Kamera-Korrekturen immer gegen Gebäude prüfen (Haus = massiver Block, Kamera darin = schwarz).
- Glow (UnrealBloom) verschmiert einzelne NaN-Pixel zu komplett schwarzen Bildern → `CleanShader` vor dem Bloom (in index.html) nicht entfernen.
- 3D-Etiketten `W.tag` liegen auf Layer 1 und werden NACH dem Glow gezeichnet (sonst unscharf/überstrahlt); Größe = Anteil der Bildhöhe (sizeAttenuation false).
- Higgsfield: max. 6 gleichzeitige Jobs; hängende `queued`-Jobs blockieren Plätze. Zahlen im Sprech-Prompt ausschreiben.
- faster-whisper: Audio per ffmpeg als numpy-Array übergeben (`av.open`-Fehler).
- Kamera nie in Figuren/Wände stellen → vor dem Rendern Standbilder prüfen (`--stills`).
- Hochformat ist schmal: Objekte/Etiketten in Kameranähe innerhalb ca. ±1 m (bei 5 m Abstand ±1,5 m) um die Bildmitte halten, sonst abgeschnitten. Erst Standbilder aller Einstellungen als Kontaktbogen prüfen.
- `W.box(...)` hat eine schreibgeschützte `position` → nie `Object.assign(mesh, {position})`, immer `position.set`.
- Türen: `W.door(color, {backing:true})` vor Häusern (Haus ist ein massiver Block).
- Regionale Gebühren an der Quelle prüfen (lrasha.de = LK Schwäbisch Hall). PDFs: `pdftotext -layout`.
- Geplante Aufgaben: Higgsfield-Connector mitgeben, Postiz-Key in der Umgebung hinterlegen.
