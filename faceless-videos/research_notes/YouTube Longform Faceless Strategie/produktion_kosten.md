# Eigene Produktion: gemessen am 29.12.2026

- **ElevenLabs:** 20.416 von 131.000 Zeichen verbraucht, Zurücksetzen 25.01.2027. Hochrechnung bei gleichem Tempo ≈ 137.000 Zeichen je Monat (Annahme: Zeitraum begann ≈ 25.12.) → Shorts allein füllen das Kontingent.
- **Bedarf Langvideo:** ≈ 900 Zeichen je Minute (gemessen 700–1.000). 13 min ≈ 11.700, mit Wiederholungen ×1,3 ≈ 15.000; vier Videos ≈ 60.000 je Monat.
- **Preise ElevenLabs (Suchtreffer):** Creator 22 $/≈121k, Pro 99 $/600k, Scale 299 $/1,8 Mio. https://elevenlabs.io/de/pricing
- **Rendern:** eigene Engine, Szene 044, 1080×1920 (gleiche Pixelzahl wie 1920×1080), 4 Prozesse: 480 Bilder in 98 s ≈ 4,9 Bilder/s, keine Fehler → 13 min bei 30 Bildern/s ≈ 80 min, 20 min ≈ 2 h Rechenzeit.
- **Offen:** Querformat fehlt (`engine/knete.mjs` Zeile 5 und `engine/knete.html` Zeile 13 rechnen fest mit 16/9 hoch). Untertitel-Lage, Schilder und Kameraabstände sind auf Hochformat gebaut.
- **Engpass:** Szenenbau. Ein Short mit 51 s hat ≈ 14 Einstellungen; ein Langvideo braucht wiederverwendbare Sets, Schnittmodelle und ruhige Kamerafahrten.
- **Fallstrick:** Lange Videos wurden früher gegen Ende schwarz (Grafikspeicher), behoben mit `disposeScene`.
- **YPP-Rechnung ab 01.02.2027:** 8.000 h = 480.000 min; 13-min-Video bei 28–44 % gesehen = 3,6–5,7 min → ≈ 84.000–132.000 Aufrufe.
- **Musik:** YouTube Audio Library in YPP erlaubt, Lizenz je Titel prüfen. https://support.google.com/youtube/answer/3376882
