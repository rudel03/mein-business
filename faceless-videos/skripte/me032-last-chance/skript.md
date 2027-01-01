# me032 – Last Chance to Say It (Rise Again Club, EN)
Stand 30.12.2026: **geplant in Postiz**, 31.12.2026 16:00 UTC (17:00 Uhr), `cmyagy6qd0d2rl308c2a28q7h`.

- **Einstiegs-Art:** Zeitdruck, direkt formuliert („This is your last chance …“), Kalender-Anlass (Silvester).
- **Idee:** Die nie abgeschickte Nachricht ist eine kleine Sprechblase mit Beinen, die seit März im Handy wartet.
- **Was abläuft:** die letzten Stunden des Jahres (Uhr im ersten Bild, in der Mitte groß mit DEC 31).
- **Bogen:** Bild 0: Die Nachricht zieht dich am Arm zur Tür. Mitte: Juni „Bad timing“, Oktober ein Komma, dann fast gelöscht. Schluss: Die Nachricht vom Bruder klopft, sie ist seit April geschrieben.
- **Fassung:** `me032-last-chance-kurz.mp4`, 41,2 s, ohne Musik, kein Aufruf am Ende.
- **Prüfung:** `shorts_check.py` ohne ❌, −15,1 LUFS, Spitze −1,1 dBFS, keine Schwarz- oder Standbilder, Spracherkennung vollständig, Bilder angesehen. Nach dem ersten Render korrigiert: Daumen lag über dem Untertitel, kommt jetzt von der Seite.
- **Klarheits-Test:** klar 9,5 mit Ton / 7,5 ohne Ton (davor 10,0 / 8,5), überreizt 1,5 / 2,5. Ohne Ton blieb unklar, warum ein Komma verschoben wird; mit Ton klar.
- **Bausteine:** `bote()` (Nachricht mit Gesicht, Schuhen, Text), `telefon()`, `knopf()`, `finger()` (von der Seite), `handy()` in `engine2d/szenen/last_chance.py`.
- **Stimme:** Higgsfield `seed_audio_1_5`, Referenz `8a726044-8ca5-4f77-acee-2885312ad573`, `speech_rate` 10, `pitch_rate` 0 (237 Hz). Job `91d38740-63c4-4862-9328-7190a80cd182`.
- **Neu bauen:** Aufnahme nach `sound/stimme.wav`, dann `CRF=14 python3 engine2d/fertig.py last_chance skripte/me032-last-chance/sound/stimme.wav ausgabe me032-last-chance --kurz 41.2`

## Posttext
**Titel:** This is your last chance to say it this year #motivation #newyear #shorts
**Beschreibung:** You wrote it in March. Four words, for your brother. And you never hit send. / Now the year has a few hours left, and your message already has its shoes on. / Who gets your four words tonight? / Animated story, AI voice. / #motivation #newyear #family #sayit #shorts
