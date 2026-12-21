# Business Bruder 031 und 032 · Stand 21.12.2026

Beide Folgen sind in Vorbereitung. Kein Upload, keine geplanten Beiträge und keine Freigabe. Die stumme 3D-Vorschau und das PDF enthalten die Bilder und den vorgesehenen Sprechtext mit geschätztem Timing. Die Videos sollen nach Vertonung 60–75 Sekunden dauern.

| Folge | Sprechtext und Quellen | Einstellungen | Schätzung | Orion für 13 Abschnitte | Vorgesehene Musik |
|---|---|---|---|---|---|
| 031 | [Lagerboxen](skripte/031-lagerbox/skript.md) | 21 | 67 s | 4,65 Credits | Hep Cats |
| 032 | [Gerüstbau](skripte/032-geruestbau/skript.md) | 24 | 71 s | 4,95 Credits | Scheming Weasel (faster) |

Beide Skripte wurden mit zehn Einstiegen, redaktioneller Vorauswahl und Zuordnung der Auflösungen geprüft. Die lokalen Prüfungen am jeweiligen video.json ergaben keine roten oder gelben Punkte. Alle 45 Einstellungen wurden als Standbilder im Hochformat geprüft. Beschriftung des Vertrags, Ziffern am Kalender, Kamera am Treppenhaus und Bildwechsel für die Kosten wurden überarbeitet. Die Szenen liegen in engine/scenes/lagerbox.js und geruestbau.js mit gemeinsamem Modul _betrieb.js.

## Noch offen

1. Gemini lieferte bei den drei Testlesern je Folge wiederholt HTTP 400. Nach Wiederherstellung des Zugangs die Prüfung mit pipeline/skript_check.py und den aktuellen video.json erneut ausführen und die Rückmeldungen bewerten. Der lokale Regelcheck allein ist keine Freigabe.
2. Higgsfield Plus meldete 0,04 Credits. Bei unveränderten Preisen fehlen 9,56 Credits für den ersten Durchlauf. Vor dem Start Budget erneut prüfen. Je Folge 13 separate ElevenLabs-Orion-Aufträge aus orion.json mit höchstens sechs gleichzeitig, pro Abschnitt die passende audio/NN.mp3. Kein audio_full, keine Kürzung, kein Pitch. Nach dem Download pipeline/check_voice.py, Vergleich aller Takes und gegebenenfalls Nachaufnahmen.
3. Die ausgewählten Sound-IDs sind in beiden Konfigurationen hinterlegt. Pro konkreter Version die Effekte einschließlich Atmo frisch beziehen. Die Musikrotation nach der tatsächlichen Verwendung aktualisieren. Beschreibung und Namensnennung in post.txt, Text für die musikfreie Version in post-ohne-musik.txt.
4. Schnitt und Untertitel an den echten Aufnahmen ausrichten. vorschau.json enthält nur das geschätzte Timing. Über pipeline/make_video.py in Full HD mit 30 fps rendern und die Vorschriften aus FORMAT.md für jeden Export abarbeiten. Vor Freigabe insbesondere die Auflösung der Rechnung, den gesprochenen Schlussaufruf und die Platzierung der Pointe prüfen.
