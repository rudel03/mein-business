# me028 – Waiting Room (Rise Again Club, EN)
Stand 28.12.2026: **veröffentlicht 29.12.2026**, geplant für 16:00 UTC (17:00 Uhr), `cmy7m78tp05ocpr079ug6ukpb`.

- **Einstiegs-Art:** **normal** (kein Zeitdruck)
- **Idee:** Du wartest so lange darauf, dich bereit zu fühlen, dass eine Spinne einzieht. Dann geht einer ohne Nummer und mit zitternden Knien einfach durch die Tür.
- **Bogen:** Bild 0: du unterm Spinnennetz. Wende: Am Schalter hat nie jemand gearbeitet. Schluss: Drinnen zittern allen die Knie.
- **Fassung:** `me028-waiting-room-kurz.mp4`, 39,0 s, von vorn nach hinten erzählt, ohne Musik, kein Aufruf am Ende.
- **Prüfung:** `shorts_check.py` ohne ❌ (⚠️ lange Einstellung: der Zähler erkennt weiche Wechsel auf Schwarz nicht), −14,7 LUFS, Spitze −1,1 dBFS, keine Schwarz- oder Standbilder, Spracherkennung vollständig, Kontaktbogen angesehen.
- **Klarheits-Test (`klar_test.py`):** zwei Läufe: klar 8,0 und 9,0 mit Ton / 7,5 und 8,0 ohne Ton, überreizt 1–2,5. Der leere Schalter kam erst aus dem Nichts (6,5–7,5 ohne Ton); deshalb ist er jetzt schon bei „You even took a number“ zu sehen, mit Anzeige „Now serving 0“, und später mit Schild „No one works here“.
- **Aussagen:** Erfundene Geschichte, keine Studie, keine Heil- oder Erfolgsversprechen.
- **Bausteine:** `schalter()` (Theke mit Anzeige), `spinne()`, `web()`, `warte()`, `knie()`, `zettel()` in `engine2d/szenen/waiting_room.py`.
- **Stimme:** Higgsfield `seed_audio_1_5`, Referenz `8a726044-8ca5-4f77-acee-2885312ad573`, `speech_rate` 10, `pitch_rate` -1 (233 Hz). Job `e7100651-0a82-45d7-a8e8-4525dab20cb5`, natürliches Tempo.
- **Neu bauen:** Aufnahme nach `sound/stimme.wav`, dann `CRF=14 python3 engine2d/fertig.py waiting_room skripte/me028-waiting-room/sound/stimme.wav ausgabe me028-waiting-room --kurz 39`

## Posttext
**Titel (unter 100 Zeichen):** You've been waiting to feel ready for too long #motivation #confidence #shorts
**Beschreibung:** You've been waiting to feel ready for so long, a spider moved in. You even took a number. / Then a guy walks in with shaking knees and no number. And the door just opens. / What are you still waiting to feel ready for? / Animated story, AI voice. / #motivation #confidence #juststart #mindset #shorts

**Postiz:** 29.12.2026 16:00 UTC (17:00 Uhr), `cmy7m78tp05ocpr079ug6ukpb`, YouTube RiseAgainClub, öffentlich, KI-Label an.
