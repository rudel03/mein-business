# me027 – Last Today (Rise Again Club, EN)
Stand 28.12.2026: **veröffentlicht 29.12.2026**, geplant für 11:00 UTC (12:00 Uhr), `cmy7m78ri05obpr07ya6zx12m`.

- **Einstiegs-Art:** **Zeitdruck**, direkt und zeitlos („This is the last time you'll ever see today“)
- **Idee:** Heute ist eine Figur mit Sonnenkopf und steht mit einem Koffer voller Stunden vor deiner Tür. Du sagst „One minute“, dann „Later“, und der Koffer wird leerer (16, 14, 12, 1, 0 Stunden).
- **Bogen:** Bild 0: Der Tag klopft mit „16 h“ an. Mitte: nur noch „1 h“. Schluss: Ihr nutzt die letzte Stunde, der Tag umarmt dich: „My sister comes tomorrow. Open the door faster.“
- **Fassung:** `me027-last-today-kurz.mp4`, 42,0 s, von vorn nach hinten erzählt, ohne Musik, kein Aufruf am Ende.
- **Prüfung:** `shorts_check.py` ohne ❌ (⚠️ lange Einstellung: der Zähler erkennt weiche Wechsel auf Schwarz nicht), −14,6 LUFS, Spitze −1,1 dBFS, keine Schwarz- oder Standbilder, Spracherkennung vollständig, Kontaktbogen angesehen.
- **Klarheits-Test (`klar_test.py`):** klar 9,5 mit Ton / 9,0 ohne Ton, überreizt 2,0 / 2,0.
- **Aussagen:** Erfundene Geschichte, keine Studie, keine Heil- oder Erfolgsversprechen.
- **Bausteine:** `tag()` (Sonnenkopf, `ohne` = weggelassene Strahlen), `koffer()`, `sag()`, `jacke()`, `nacht()` in `engine2d/szenen/last_today.py`.
- **Stimme:** Higgsfield `seed_audio_1_5`, Referenz `8a726044-8ca5-4f77-acee-2885312ad573`, `speech_rate` 10, `pitch_rate` -1 (240 Hz). Job `66754030-fee0-4757-a622-f69cfc62a99f`, natürliches Tempo.
- **Neu bauen:** Aufnahme nach `sound/stimme.wav`, dann `CRF=14 python3 engine2d/fertig.py last_today skripte/me027-last-today/sound/stimme.wav ausgabe me027-last-today --kurz 42`

## Posttext
**Titel (unter 100 Zeichen):** This is the last time you'll ever see today #motivation #mindset #shorts
**Beschreibung:** Today came to your door this morning with a suitcase full of hours. You said: one minute. / It's eleven at night now, and today is leaving. But there's still one hour in the suitcase. / What would you do with today's last hour? / Animated story, AI voice. / #motivation #today #getoutside #mindset #shorts

**Postiz:** 29.12.2026 11:00 UTC (12:00 Uhr), `cmy7m78ri05obpr07ya6zx12m`, YouTube RiseAgainClub, öffentlich, KI-Label an.
