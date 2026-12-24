# me012 – Cut the Tag (Rise Again Club, EN)
Stand 22.12.2026: **freigegeben, nicht geplant, nicht veröffentlicht.** Erstes Video nach `kanaele/motivation/PRODUKTIONSSTANDARD.md`.

- **Thema:** Selbstwert – warum wir das Schöne für eine „bessere“ Version von uns aufheben.
- **Fassung:** `me012-cut-the-tag-kurz.mp4`, 57 s, ohne Musik. Die lange (64 s) entfällt seit der Regel „alle Videos unter 1 Minute“. Gegenüber dem ganzen Text fehlen „You had a date. Gray hoodie!“ und „Listen. I know why you do it …“.
- **Stimme:** Higgsfield `seed_audio_1_5`, Referenz = Sprachspur von 02 „Step Eight“ (Job `8a726044-8ca5-4f77-acee-2885312ad573`), `speech_rate` 10. Verwendet: Job `5c15e31b-84b9-4343-ae16-4692d73f2efa`; Reserve: `005de6ea-5408-42bb-815b-1ef24b65454c`. Etwa 6 Credits pro Aufnahme.
- **Text:** `skript.txt`; Untertitel und Szenen: `engine2d/szenen/the_tag.py`.
- **Neu bauen:** Aufnahme nach `sound/stimme.wav` laden, dann `python3 engine2d/fertig.py the_tag skripte/me012-the-tag/sound/stimme.wav ausgabe me012-cut-the-tag`

## Offene Schleifen
Für wen hebst du es auf? → „somebody“ → Oma und die guten Teller (Wendung) → die Person steht schon im Spiegel → Etikett ab (schließt den Kreis zum ersten Bild).

## Posttext (Entwurf)
**Titel (YouTube):** The shirt you never wear says everything
**Beschreibung:** You're not saving it for a special occasion. You're saving it for someone you think you have to become first. Wear it tomorrow. What's still got the tag on in your closet? 👇
#motivation #selfworth #selfrespect #mindset #shorts
KI-Label beim Posten einschalten.

## Ablage
- Vom Inhaber freigegeben am 22.12.2026 („perfekt“). Drive-Ordner `RiseAgainClub` (`1syzIy3WANreeMekx_ATZwHnC2j4N7P8J`): Textdatei mit Titel und Beschreibung liegt dort. Video dort als `012-Cut-The-Tag-ohne-musik-57s.mp4` (HEVC, 6,9 MB, SSIM 0,99; Grenze der Drive-Verbindung ca. 7 MB, `base64Content` = `sha256:<hash>:<Pfad>`). Der Master (115 MB) ging per Datei-Karte an den Inhaber.
- Master in bester Qualität: `CRF=12 python3 engine2d/render.py ausgabe/me012-cut-the-tag-kurz.json ausgabe/hq/stumm.mp4`, dann `me012-cut-the-tag-kurz.wav` mit AAC 320k darunterlegen.

**Postiz:** YouTube RiseAgainClub, geplant 25.12.2026, 17:00 Uhr, ohne Musik.
