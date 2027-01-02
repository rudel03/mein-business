# Endkontrolle RE03-snow-alibi
Video: `ausgabe/RE03-snow-alibi.mp4`

## 1. Format-Regeln
- ✅ Perspektive: Kanal raetsel – Unternehmer-Regel gilt nur für Business Bruder
- ✅ Aufruf am Ende vorhanden
- ✅ Länge 87.1 s (Soll 61–100 s)

## 2. Rechtschreibung + Grammatik (gemini-3-flash-preview)
KEINE FEHLER.

## 3. Sprache (Whisper, Übereinstimmung 93%)
-   2.6 s – soll „neighbors“ · gehört „neighbours“
-   9.5 s – soll „ten pm“ · gehört „10pm“
-  21.6 s – soll „carl“ · gehört „karl“
-  58.1 s – soll „carls“ · gehört „karls“
-  61.9 s – soll „tire“ · gehört „tyre“
-  63.6 s – soll „carl“ · gehört „karl“
-  74.9 s – soll „carl“ · gehört „karl“
-  76.5 s – soll „ten pm“ · gehört „10pm“
-  80.0 s – soll „carl“ · gehört „karl“

Unsichere Wörter (Akzent/Betonung prüfen):  14.7 s „I“ (0.33),  31.2 s „Five“ (0.40)

## 4. Animation automatisch
- Schwarze Bilder: ✅ keine
- Eingefroren (> 1,2 s): ✅ keine

## 5. Kontaktbogen (4 Bilder je Einstellung, Zeilen = 2 Einstellungen)
`skripte/RE03-snow-alibi/qa_kontaktbogen.jpg` – **ansehen** (Read) und jede Einstellung abhaken: Bewegung physikalisch? Etiketten ganz im Bild? Passt zum Satz?

## 6. Animation + Logik (gemini-flash-lite-latest)
Hier sind die gefundenen Animations- und Logikfehler im Video:

- 00:02 – Annas Label „Anna“ wird von ihrem linken Arm/Hand verdeckt – Das Etikett so platzieren, dass es immer frei sichtbar ist.
- 00:03 – Das Banner „WHO IS LYING?“ schneidet unten in den Zaun – Das Banner weiter nach oben oder vorne setzen, um Clipping zu vermeiden.
- 00:07 – Der Text „snowing all evening“ schwebt unnatürlich über dem Haus – Den Text direkt über die Figur oder das Dach verankern.
- 00:15 – Annas Hand geht beim Gestikulieren leicht durch das Autodach – Die Animationskurven der Arme anpassen, damit sie das Auto nicht durchdringen.
- 00:27 – Carls Label „Carl“ fehlt komplett (nur Bens und Annas Label sind sichtbar) – Carls Label im 3D-Raum einfügen.
- 00:32 – Der untere Banner-Text „comment the name!“ schneidet in Bens Arm/Körper – Das UI-Element höher positionieren.
- 00:41 – Das Label „BEN?“ flackert leicht über dem Dach – Die Z-Position des Labels korrigieren, um Flackern (Z-Fighting) zu verhindern.
- 00:52 – Das Label „buried in snow“ ragt teilweise aus dem Bildrand / über das Dach hinaus – Den Text besser im sichtbaren Bereich zentrieren.
- 01:23 – Anas Label ist verschwunden und nur noch Bens und Carls Label sind zu sehen – Alle drei Labels dauerhaft im entsprechenden Frame anzeigen.

KEINE WEITEREN FEHLER GEFUNDEN.
