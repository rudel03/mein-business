# me033 – The Boring One (Rise Again Club, EN), Probefolge Format „Rennen“
Stand 31.12.2026: **wartet auf Freigabe des Inhabers, nicht eingeplant.** Hintergrund: `../../wissen/motivation-warum-1000-2026-12-31.md`.
- **Idee:** Er baut am ersten Tag 30 Steine, sie jeden Tag einen. Tag 44 Gleichstand, Tag 100 ist sie an der Tür, er wartet auf Montag.
- **Fassung:** `me033-boring-one-kurz.mp4`, 24,4 s, ohne Musik.
- **Prüfung:** `shorts_check.py` ohne ❌, −14,7 LUFS, Spitze −1,1 dBFS, keine Schwarz- oder Standbilder, Sprache vollständig, Bilder angesehen. Klar 9,0 mit Ton / 9,5 ohne Ton, überreizt 3,0 / 2,0.
- **Technik:** Farbe über `FARBE(T, P)` in der Szene (`engine2d/render.py`, weiche Farbzonen, Untertitel bleiben weiß). `engine2d/szenen/boring_one.py`: `turm()`, `tage()`, `er()`. Turmhöhe ist unten gestreckt, damit ein Stein sichtbar ist.
- **Stimme:** Higgsfield `seed_audio_1_5`, Referenz `8a726044-8ca5-4f77-acee-2885312ad573`, `speech_rate` 14, `pitch_rate` 0, Job `9baa17f2-5631-4240-b7bf-28551e3e67a5`.
- **Neu bauen:** `CRF=14 python3 engine2d/fertig.py boring_one skripte/me033-boring-one/sound/stimme.wav ausgabe me033-boring-one --kurz 24.4`

## Posttext (Vorschlag)
**Titel:** All in vs. 5 minutes a day: 100 days #motivation #discipline #shorts
**Beschreibung:** Same goal. He goes all in, she does five minutes a day. / Which one were you last January? / Animated story, AI voice. / #motivation #discipline #newyear #habits #shorts
