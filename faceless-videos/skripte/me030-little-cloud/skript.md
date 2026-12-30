# me030 – Little Cloud (Rise Again Club, EN)
Stand 30.12.2026: **veröffentlicht** (457 Aufrufe nach 2 h), 30.12.2026 16:00 UTC (17:00 Uhr), `cmy91mexf0c2pnw07s4dnqoiy`.

- **Einstiegs-Art:** **normal** (kein Zeitdruck)
- **Idee:** Schlechte Laune ist eine kleine Wolke über deinem Bett. Du fütterst sie mit Meckern, bis es donnert und keiner mehr neben dir sitzt.
- **Bogen:** Bild 0: Es regnet dir im Bett auf den Kopf. Wende: Die Blumen der Nachbarin haben Durst, also regnest du dort. Schluss: Die Wolke passt in eine Tasse. „But now you know who needs the rain.“
- **Fassung:** `me030-little-cloud-kurz.mp4`, 43,2 s, von vorn nach hinten erzählt, ohne Musik, kein Aufruf am Ende.
- **Prüfung:** `shorts_check.py` ohne ❌ (⚠️ lange Einstellung: der Zähler erkennt weiche Wechsel auf Schwarz nicht), −15,0 LUFS, Spitze −1,1 dBFS, keine Schwarz- oder Standbilder, Spracherkennung vollständig, Kontaktbogen angesehen.
- **Klarheits-Test (`klar_test.py`):** klar 9,5 mit Ton / 8,5 ohne Ton, überreizt 1,5 / 2,0 (gemessen vor einer kleinen Korrektur: Wolke beim Rennen war am Rand angeschnitten).
- **Aussagen:** Erfundene Geschichte, keine Studie, keine Heil- oder Erfolgsversprechen.
- **Bausteine:** `wolke()` (Wolke mit Gesicht, Regen, Blitz), `blumen()` (welk bis aufrecht), `kanne()`, `oma()` in `engine2d/szenen/little_cloud.py`.
- **Stimme:** Higgsfield `seed_audio_1_5`, Referenz `8a726044-8ca5-4f77-acee-2885312ad573`, `speech_rate` 10, `pitch_rate` -1 (239 Hz). Job `b881d42f-bbf6-48ed-b4fe-665da5146550`, natürliches Tempo.
- **Neu bauen:** Aufnahme nach `sound/stimme.wav`, dann `CRF=14 python3 engine2d/fertig.py little_cloud skripte/me030-little-cloud/sound/stimme.wav ausgabe me030-little-cloud --kurz 43.2`

## Posttext
**Titel (unter 100 Zeichen):** You woke up in a bad mood. Don't feed it. #motivation #mindset #shorts
**Beschreibung:** You woke up under your own little cloud. Then you fed it: the coffee, the bus, the comments. / Until you met someone whose flowers needed the rain. / What makes your cloud smaller on a bad day? / Animated story, AI voice. / #motivation #badmood #kindness #mindset #shorts

**Postiz:** 30.12.2026 16:00 UTC (17:00 Uhr), `cmy91mexf0c2pnw07s4dnqoiy`, YouTube RiseAgainClub, öffentlich, KI-Label an.
