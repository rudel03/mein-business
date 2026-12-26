# Surreal-Kino – Stil (Arbeitstitel „Night Shift“; Name wählt der Inhaber)

**Format in einem Satz:** Dex verliert nachts eine Kleinigkeit, die jeder kennt, klettert ihr hinterher und landet in der Welt, in der sie jetzt lebt.

**Themen-Spur:** Dinge, die jedem ständig verschwinden oder auf die Nerven gehen. Test: Ist mir das diese Woche passiert?

## Feste Figuren (eigene Entwürfe, Bilder in `figuren/`)
- **Dex:** riesiger Muskelmann, blonder Vokuhila, brauner Hufeisen-Schnauzer, runde orange Brille, mintgrünes Flamingo-Hemd, weinrote Samthose. Butterweich, höflich, nie überrascht.
- **Odette:** Nachtschicht, überlang und dünn, petrolfarbene Hochfrisur mit Wäscheklammern, senfgelbes Kleid, kaut Kaugummi. Gelangweilt von allem.
- **Der Gegenstand** lebt und hat ein eigenes, viel zu normales Leben.

## 🔴 Look v2 (Feedback Inhaber 26.12.2026 zum Piloten v1: „da war alles gestochen scharf. wie in einem cartoon haben die sich bewegt“)
v1 war zu realistisch: normale Menschen, unscharfer Hintergrund, Filmkorn, träge Bewegung. Ab jetzt:
- **Alles gestochen scharf** vom Vordergrund bis zur hintersten Wand: `EVERYTHING TACK SHARP, deep depth of field f/16, crisp micro detail, high local contrast HDR, saturated clean colours, no bokeh, no blur, no film grain, no haze, no glow`. Nie „film grain“, „soft bloom“, „photorealistic“, „fisheye“.
- **Figuren wie Skulpturen**, keine normalen Menschen: maskenhafte lange Gesichter, Riesennase, wulstige Lippen, knubblige Unterarme, dünne Beine. Figurenbögen v2: Dex `e8108c5f-757f-4e84-8121-c5152808d6df`, Odette `4e612575-61e8-49d9-8be2-3abec7614e47` (Bilder `figuren/`).
- **Cartoon-Bewegung:** `Snappy exaggerated cartoon acting: fast pose-to-pose moves, quick head turns, big hand gestures, clear holds between poses, stretchy expressive mouths and eyelids`.
- **Räume vollgestopft** mit bunten Einzelheiten (Regale, Flaschen, Poster, Mosaikboden), geschmolzene, bonbonartige Möbel.
- Weitwinkel von leicht unten, zwei Farbwelten je Folge (Nacht-Ort Orange/Mint, Traumwelt Flieder/Pfirsich).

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
2. **Erst Startbild, dann Video (seit v2):** je Einstellung ein Bild mit `nano_banana_3` (2k, Figurenbögen als `image_references`), ansehen, dann als `start_image` ins Videomodell. So bleibt die Schärfe erhalten.
   **Modellvergleich 26.12.2026** (gleiches Startbild, gleicher Prompt, 6 s; Schärfe = Laplace-Wert, v1 lag bei 119):
   | Modell | Auflösung | Credits/s | Schärfe | Urteil |
   |---|---|---|---|---|
   | **`minimax_h3`** | 1440×2560 | 2 | 675 | **Standard.** Beste Mimik, fährt aber gern ans Gesicht heran („Fixed wide camera, no zoom“ verhindert es) |
   | `magi_2` | 1080×1920 | 2,5 | 495 | gut, ruhiger |
   | `kling_4_5_preview` | 1080×1920 | 2,5 | 314 | verdreht Odettes Hals |
   | `seedance_2_6` | 720×1280 | 7 | 202 | gute Mimik, zu teuer und unscharf |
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
