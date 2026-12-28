# me025 – Closing Time (Rise Again Club, EN)
Stand 27.12.2026: **veröffentlicht 28.12.2026**, geplant für 11:00 UTC (12:00 Uhr), `cmy66qb8a0vfrpi07gu143zm5`.

- **Einstiegs-Art:** **Zeitdruck** (direkt formuliert, Kalender: 28.12. ist die letzte Woche des Jahres, Donnerstag ist der 31.12.)
- **Idee:** Das Jahr 2026 ist ein Laden, der am Donnerstag schließt. Auf einem Regal steht noch, was du dir vorgenommen hattest. Du darfst nur eins mitnehmen und nimmst das, wovor du dich drückst: den Anruf.
- **Bogen:** Bild 0: Du rennst auf den Laden zu, der Rollladen fährt runter. Schluss: Der Laden ist zu, du stehst mit dem Handy draußen und hast es noch geschafft.
- **Fassung:** `me025-closing-time-kurz.mp4`, 46,0 s, 17 Einstellungen, von vorn nach hinten erzählt, ohne Musik, kein Aufruf am Ende.
- **Prüfung:** `shorts_check.py` ohne ❌ (⚠️ lange Einstellung: der Zähler erkennt weiche Wechsel auf Schwarz nicht), −15,5 LUFS, keine Schwarz- oder Standbilder, Spracherkennung vollständig, Kontaktbogen angesehen.
- **Klarheits-Test (`klar_test.py`):** klar 8,5 mit und ohne Ton, überreizt 2,5. Schwächste Stelle laut Test: der Sprung zur Kassiererin bei 27 s.
- **Aussagen:** Erfundene Geschichte, keine Studie, keine Heil- oder Erfolgsversprechen.
- **Bausteine:** `laden(g, x, zu)` (Rollladen), `schuh()`, `koffer()`, `telefon()`, `regal()`, `kassierer()`, `freundin()` in `engine2d/szenen/closing_time.py`.
- **Stimme:** Higgsfield `seed_audio_1_5`, Referenz `8a726044-8ca5-4f77-acee-2885312ad573`, `speech_rate` 10, `pitch_rate` -1 (239 Hz). Job `c9aba40d-703a-45ce-b761-b6bb4ad006f0`, natürliches Tempo.
- **Neu bauen:** Aufnahme nach `sound/stimme.wav`, dann `CRF=14 python3 engine2d/fertig.py closing_time skripte/me025-closing-time/sound/stimme.wav ausgabe me025-closing-time --kurz 46`

## Posttext
**Titel (unter 100 Zeichen):** This is the last week you can do this #motivation #newyear #shorts
**Beschreibung:** The year is a store, and it closes on Thursday. One shelf still has your name on it: the shoes, the trip, the friend you never called. / You can't take it all. But you can still take one thing. / What's the one thing you're taking out of 2026? / Animated story, AI voice. / #motivation #newyear #friendship #dontwait #shorts

**Postiz:** 28.12.2026 11:00 UTC (12:00 Uhr), `cmy66qb8a0vfrpi07gu143zm5`, YouTube RiseAgainClub, öffentlich, KI-Label an.
