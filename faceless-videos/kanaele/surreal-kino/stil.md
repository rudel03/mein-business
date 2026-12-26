# Surreal-Kino – Stil (Arbeitstitel „Night Shift“; Name wählt der Inhaber)

**Format in einem Satz:** Dex verliert nachts eine Kleinigkeit, die jeder kennt, klettert ihr hinterher und landet in der Welt, in der sie jetzt lebt.

**Themen-Spur:** Dinge, die jedem ständig verschwinden oder auf die Nerven gehen. Test: Ist mir das diese Woche passiert?

## Feste Figuren (eigene Entwürfe, Bilder in `figuren/`)
- **Dex:** riesiger Muskelmann, blonder Vokuhila, brauner Hufeisen-Schnauzer, runde orange Brille, mintgrünes Flamingo-Hemd, weinrote Samthose. Butterweich, höflich, nie überrascht.
- **Odette:** Nachtschicht, überlang und dünn, petrolfarbene Hochfrisur mit Wäscheklammern, senfgelbes Kleid, kaut Kaugummi. Gelangweilt von allem.
- **Der Gegenstand** lebt und hat ein eigenes, viel zu normales Leben.

## Look
Fotorealistisch mit unmöglichen Proportionen, Weitwinkel mit starker Verzerrung, leichte Handkamera, Filmkorn, weicher Glow. Je Folge zwei Farbwelten: greller Nacht-Ort (Orange/Mint) und Traumwelt (Flieder/Pfirsich o. ä.).

## Ton
Englisch. Trocken, wenige kurze Sätze, keine Erzählstimme. Nur Geräusche, **keine Musik**. Keine Flüche (Dex ist sanft).

## Aufbau (40–50 s)
1. **0 s:** Dex steckt schon mittendrin fest. Odette stellt die Frage mit „you“.
2. **≈ 5 s:** zweiter Knall, er wird hineingezogen.
3. Traumwelt, Suche, Fund.
4. Der Gegenstand will nicht zurück. Kurz echt traurig.
5. Zurück bei Odette, letzter Satz dreht alles. Schnitt auf Schwarz, kein Aufruf.

## Technik (erprobt mit s001)
1. **Bilder:** Figurenbögen und Orte einmal in Higgsfield, danach immer als `image_references` mitgeben (Job-IDs in `skripte/s001-lost-sock/skript.md`).
2. **Video:** Modell `magi_2`, 1080×1920 mit Ton und Lippen, 2,5 Credits je Sekunde. Bis 15 s mit 3 Einstellungen je Auftrag. Zum Vergleich: Seedance 2.6 kostet 105 Credits für 15 s in 720p.
3. **Stimmen:** `werkzeuge/stimmtausch.py` tauscht jede Zeile gegen die feste ElevenLabs-Stimme, die Lippen bleiben synchron. Figuren ohne sichtbare Lippen und unklare Einzelwörter („Gary?“ wurde zu „Carrie?“) als eigene Aufnahme einsetzen (`datei`).
4. **Schnitt:** `skripte/<folge>/schnitt.py`, Ton auf −14 LUFS, danach Whisper + `shorts_check.py`.

**Fallstricke**
- Nie „fisheye“ in den Prompt: Das Modell malt dann schwarze Kreisränder. Stattdessen „wide angle 18mm, fills entire frame, no vignette, no black border“. Kommt trotzdem vor → `werkzeuge/ecken_fuellen.py` (0 Credits).
- Requisiten, die wie eine Figur aussehen, ausschließen (Socke auf Dex' Kopf sah aus wie Gary → jetzt blau).
- Links/rechts wechselt zwischen Aufträgen (Socke am falschen Fuß) → betroffene Einstellung im Schnitt spiegeln.
- Kosten: s001 rund 166 Credits samt Figurenentwurf und Nachaufnahmen. Ohne Entwurf etwa 110–130 je Folge.

## Referenzen
| Nr. | Video | Übernommen |
|---|---|---|
| 01 | „Soul Water“ (TikTok) | Look, Proportionen, trockener Ton, Alltag → Traum |
