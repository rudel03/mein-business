# me029 – Your Yes (Rise Again Club, EN)
Stand 30.12.2026: **veröffentlicht** (850 Aufrufe nach 7 h), 30.12.2026 11:00 UTC (12:00 Uhr), `cmy91mewa0c2onw07gfzycu74`.

- **Einstiegs-Art:** **FOMO** („Your yes just left without you“)
- **Idee:** Dein Ja ist eine zweite Ausgabe von dir mit YES-Shirt. Du sagst „Maybe next time“, also geht es allein aus und schickt dir Bilder.
- **Bogen:** Bild 0: Dein Ja winkt an der Tür, du sitzt auf dem Sofa. Mitte: letztes Bild ist die Karaoke-Liste, du bist dran. Schluss: Du singst schrecklich, keiner will, dass du aufhörst. „Next time, leave with me.“
- **Fassung:** `me029-your-yes-kurz.mp4`, 40 s, von vorn nach hinten erzählt, ohne Musik, kein Aufruf am Ende.
- **Prüfung:** `shorts_check.py` ohne ❌ (⚠️ lange Einstellung: der Zähler erkennt weiche Wechsel auf Schwarz nicht), −14,8 LUFS, Spitze −1,1 dBFS, keine Schwarz- oder Standbilder, Spracherkennung vollständig, Kontaktbogen angesehen.
- **Klarheits-Test (`klar_test.py`):** klar 9,5 mit Ton / 8,5 ohne Ton, überreizt 2,5 / 3,0 (gemessen vor drei kleinen Bildkorrekturen: Bühne als Block, Sprechblase am Ende, Wolke am Rand).
- **Aussagen:** Erfundene Geschichte, keine Studie, keine Heil- oder Erfolgsversprechen.
- **Bausteine:** `ja()` (du mit YES-Shirt), `foto()` (großes Sofortbild), `tele()` (großes Handy), `mikro()`, `schuhe()` (Hasen-Hausschuhe), `crowd()` in `engine2d/szenen/your_yes.py`.
- **Stimme:** Higgsfield `seed_audio_1_5`, Referenz `8a726044-8ca5-4f77-acee-2885312ad573`, `speech_rate` 10, `pitch_rate` -1 (243 Hz). Job `dfc82623-576c-49e8-9abf-8c137f08628f`, natürliches Tempo.
- **Neu bauen:** Aufnahme nach `sound/stimme.wav`, dann `CRF=14 python3 engine2d/fertig.py your_yes skripte/me029-your-yes/sound/stimme.wav ausgabe me029-your-yes --kurz 40`

## Posttext
**Titel (unter 100 Zeichen):** Your yes just left without you #motivation #fomo #shorts
**Beschreibung:** You said: maybe next time. So your yes went out alone, and now it's sending you pictures. / Bowling. A stranger's dog. People you've never met. And then one last picture: the karaoke list. Your name is next. / What did you almost say no to, and it turned out great? / Animated story, AI voice. / #motivation #fomo #sayyes #friends #shorts

**Postiz:** 30.12.2026 11:00 UTC (12:00 Uhr), `cmy91mewa0c2onw07gfzycu74`, YouTube RiseAgainClub, öffentlich, KI-Label an.
