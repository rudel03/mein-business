# me031 – Firework (Rise Again Club, EN)
Stand 30.12.2026: **geplant in Postiz**, 31.12.2026 11:00 UTC (12:00 Uhr), `cmy9f4p0i0k3vny077adt5pri`.

- **Anlass:** Der Inhaber schickte ein TikTok von @innersignall („January 1st is the worst day to start“, 71 s) und wollte es „nahezu 1zu1“ kopiert haben. Umgesetzt als **eigene Version**: gleiches Thema, gleicher Aufbau (Problem → Fresh-Start-Effekt → Abbruch im Alltag → Wenn-dann-Plan → heute Abend → alle gehen heim), eigener Text, eigene Bilder, keine Schimpfwörter, kein Geld.
- **Einstiegs-Art:** normal, Kalender-Anlass (Silvester).
- **Idee:** Der Vorsatz ist ein Feuerwerk, der Plan ein Lichtschalter.
- **Bogen:** Bild 0: Du klammerst dich an eine Rakete mit „NEW ME“. Mitte: Schuhe mit Spinne an der Tür, dann Tasse leer → Schuhe an. Schluss: Feuerwerk aus, alle gehen heim, dein Licht ist noch an.
- **Fassung:** `me031-firework-kurz.mp4`, 54 s, ohne Musik, kein Aufruf am Ende.
- **Prüfung:** `shorts_check.py` ohne ❌ (⚠️ 54 s, Richtwert 40–50), −15,2 LUFS, Spitze −1,2 dBFS, keine Schwarz- oder Standbilder, Kontaktbogen angesehen. Spracherkennung überhört einmal das „if“ in „if-then“; Tonverlauf mit der Aufnahme verglichen, das Wort ist da.
- **Klarheits-Test:** klar 8,0 mit Ton / 8,5 ohne Ton, überreizt 2,5 / 2,0. Hinweis der Tester: Der Wechsel zum Lichtschalter kommt plötzlich → Wende-Gegenstand nächstes Mal früher zeigen.
- **Aussagen:** Fresh-Start-Effekt und Wenn-dann-Pläne (implementation intentions) sind bekannte Begriffe der Psychologie. Keine Zahlen, keine Wirkungsversprechen.
- **Bausteine:** `rakete()`, `bluete()` (Feuerwerk), `turn()` (Turnschuhe auf den Füßen), `schalter()`, `blatt()` (Kalenderblatt), `leer()` (Tasse → Schuhe) in `engine2d/szenen/firework.py`.
- **Stimme:** Higgsfield `seed_audio_1_5`, Referenz `8a726044-8ca5-4f77-acee-2885312ad573`, `speech_rate` 14, `pitch_rate` 0 (235 Hz; mit -1 klang dieser Text zu tief, 210 Hz). Job `b31ad8cb-49e7-4654-ad47-899718b01f3d`.
- **Neu bauen:** Aufnahme nach `sound/stimme.wav`, dann `CRF=14 python3 engine2d/fertig.py firework skripte/me031-firework/sound/stimme.wav ausgabe me031-firework --kurz 54`

## Posttext
**Titel:** Your New Year's resolution is a firework #motivation #newyear #shorts
**Beschreibung:** A New Year's resolution is a firework: loud, bright, gone. A plan is a light switch. / If the coffee cup is empty, then the shoes go on. Even on a rainy Tuesday. / What's your one line? If ___, then I ___. / Animated story, AI voice. / #motivation #newyear #resolution #habits #shorts
