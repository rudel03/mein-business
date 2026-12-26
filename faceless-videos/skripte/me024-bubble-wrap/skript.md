# me024 – Bubble Wrap (Rise Again Club, EN)
Stand 26.12.2026: **geplant in Postiz**, 27.12.2026 16:00 UTC (17:00 Uhr), `cmy4rd0r508ampi07heilkmid`. Erste Folge(n) nach §00 „klar und ruhig“.

- **Idee:** Jemand hat dich einmal ausgelacht, also wickelst du dich in Luftpolsterfolie. Nichts tut mehr weh, aber umarmen kann dich auch keiner. Mit jedem kleinen Mutmoment platzt eine Lage.
- **Bogen:** Bild 0: Du wickelst dich in Folie. Schluss: Wieder lacht jemand, aber diesmal lachst du mit.
- **Fassung:** `me024-bubble-wrap-kurz.mp4`, 35,2 s, 14 Einstellungen, von vorn nach hinten erzählt, ohne Musik, kein Aufruf am Ende.
- **Prüfung:** `shorts_check.py` ohne ❌, −14,4 LUFS, keine Schwarz- oder Standbilder, Spracherkennung vollständig, Kontaktbogen angesehen.
- **Klarheits-Test (`klar_test.py`):** klar 9,0 mit Ton / 9,5 ohne Ton, überreizt 2,5 / 2,0. Nacherzählung stimmt.
- **Aussagen:** Erfundene Geschichte, keine Studie, keine Heil- oder Erfolgsversprechen.
- **Bausteine:** `wir()` (Figur in Folie, `n` = Lagen 3 bis 0), `folie()`, `pop_()`, `lampions()`, `tuer()`, `haus()` in `engine2d/szenen/bubble_wrap.py`.
- **Stimme:** Higgsfield `seed_audio_1_5`, Referenz `8a726044-8ca5-4f77-acee-2885312ad573`, `speech_rate` 10, `pitch_rate` -1 (247 Hz). Job `3dc9fd57-eb1d-417e-80c6-a39022136214`, natürliches Tempo.
- **Neu bauen:** Aufnahme nach `sound/stimme.wav`, dann `CRF=14 python3 engine2d/fertig.py bubble_wrap skripte/me024-bubble-wrap/sound/stimme.wav ausgabe me024-bubble-wrap --kurz 35.2`

## Posttext
**Titel (unter 100 Zeichen):** You wrapped yourself in bubble wrap #motivation #confidence #shorts
**Beschreibung:** Somebody laughed at you once. So you wrapped yourself up, where nothing can hurt you. And nobody can hug you either. / One hi. One bad dance. One "I missed you." Pop. / What's the first bubble you'd pop? / Animated story, AI voice. / #motivation #confidence #socialanxiety #comfortzone #shorts

**Postiz:** 27.12.2026 16:00 UTC (17:00 Uhr), `cmy4rd0r508ampi07heilkmid`, YouTube RiseAgainClub, öffentlich, KI-Label an.
