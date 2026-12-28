# me026 – He Isn't Here (Rise Again Club, EN)
Stand 27.12.2026: **veröffentlicht 28.12.2026**, geplant für 16:00 UTC (17:00 Uhr), `cmy66qb8r0vfspi074ilch7l4`.

- **Einstiegs-Art:** **normal** (kein Zeitdruck)
- **Idee:** Einer sagt etwas Blödes, vier Sekunden lang. Du trägst ihn nach Hause, er sitzt in deinem Auto, an deinem Tisch, in deinem Bett. Der Echte schläft längst. Er geht nicht aus deinem Kopf, also gehst du raus.
- **Bogen:** Bild 0: Du boxt gegen einen grauen Typen, der sich auflöst. Schluss: Sein Stuhl ist leer, du legst die Füße hoch. „Don't give him the weekend.“
- **Fassung:** `me026-not-here-kurz.mp4`, 45,0 s, 17 Einstellungen, von vorn nach hinten erzählt, ohne Musik, kein Aufruf am Ende.
- **Prüfung:** `shorts_check.py` ohne ❌ (⚠️ lange Einstellung: der Zähler erkennt weiche Wechsel auf Schwarz nicht), −15,1 LUFS, keine Schwarz- oder Standbilder, Spracherkennung vollständig, Kontaktbogen angesehen.
- **Klarheits-Test (`klar_test.py`):** klar 9,5 mit Ton / 8,0 ohne Ton, überreizt 2,0 / 3,0.
- **Aussagen:** Erfundene Geschichte, keine Studie, keine Heil- oder Erfolgsversprechen.
- **Bausteine:** `er()` (Typ mit Kappe, grau = nur im Kopf, weiß = echt), `lampe()`, `sitz()` (auf dem Stuhl sitzen), Auto in `car()`, Bettdecke in `bed()` in `engine2d/szenen/not_here.py`.
- **Stimme:** Higgsfield `seed_audio_1_5`, Referenz `8a726044-8ca5-4f77-acee-2885312ad573`, `speech_rate` 10, `pitch_rate` -1 (256 Hz). Job `2686e295-b084-47f9-90b3-c0770e7b3d16`, natürliches Tempo.
- **Neu bauen:** Aufnahme nach `sound/stimme.wav`, dann `CRF=14 python3 engine2d/fertig.py not_here skripte/me026-not-here/sound/stimme.wav ausgabe me026-not-here --kurz 45`

## Posttext
**Titel (unter 100 Zeichen):** You're losing a fight with someone who isn't here #motivation #overthinking #shorts
**Beschreibung:** He said one stupid thing. It took him four seconds. And you've been arguing with him in your head ever since, in the car, at dinner, at two a.m. / He's asleep. Go for a walk. Call a friend. / Who's been living in your head for free? / Animated story, AI voice. / #motivation #overthinking #letitgo #mindset #shorts

**Postiz:** 28.12.2026 16:00 UTC (17:00 Uhr), `cmy66qb8r0vfspi074ilch7l4`, YouTube RiseAgainClub, öffentlich, KI-Label an.
