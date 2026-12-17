# Endkontrolle m008-wenn-keiner-zuschaut
Video: `ausgabe/m008-wenn-keiner-zuschaut.mp4`

## 1. Format-Regeln
- ❌ Perspektive: Zuschauer muss das Geschäft SELBST machen („Du kaufst…, du kassierst…“). Dritte Person gefunden: –; Unternehmer-Du-Zeilen: 1 (mind. 3)
- ❌ Kein Aufruf am Ende (Kommentar-Frage / Folgen) in den letzten 2 Zeilen
- ✅ Länge 65.0 s (Soll 60–75 s)

## 2. Rechtschreibung + Grammatik (gemini-flash-latest)
KEINE FEHLER.

## 3. Sprache (Whisper, Übereinstimmung 98%)
-   3.6 s – soll „dus“ · gehört „du es“
-  43.8 s – soll „dus“ · gehört „du es“

Unsichere Wörter (Akzent/Betonung prüfen):  16.1 s „drei“ (0.33)

## 4. Animation automatisch
- Schwarze Bilder: ✅ keine
- Eingefroren (> 1,2 s): ✅ keine

## 5. Kontaktbogen (4 Bilder je Einstellung, Zeilen = 2 Einstellungen)
`skripte/m008-wenn-keiner-zuschaut/qa_kontaktbogen.jpg` – **ansehen** (Read) und jede Einstellung abhaken: Bewegung physikalisch? Etiketten ganz im Bild? Passt zum Satz?

## 6. Animation + Logik (gemini-3-flash-preview)
Hier ist die Fehlerliste für das 3D-animierte Video:

* **00:10 – Objekt-Clipping** – Der braune Koffer geht beim Gehen durch das linke Bein der Figur. Vorschlag: Den Schwingradius des Koffers vergrößern oder den Arm weiter vom Körper weg animieren.
* **00:20 – Logikfehler (Bild passt nicht zum Gesagten)** – Der Sprecher sagt „die Hand am Griff“, aber die Hand der Figur schwebt ein deutliches Stück vor dem Türgriff, ohne ihn zu berühren. Vorschlag: Die Hand-Animation direkt auf den Türgriff setzen (IK-Constraint nutzen).
* **00:33 – Abgeschnittener Text** – Die Sprechblase mit dem Text „BAUCH“ am linken Bildrand ist abgeschnitten. Vorschlag: Die Sprechblase weiter zur Bildmitte verschieben oder den Kamera-Ausschnitt anpassen.
* **00:49 – Kaputte Pose** – Die linke Figur im Hintergrund hat eine unnatürliche, fast invertierte Armbeugung am Ellenbogen. Vorschlag: Die Gelenkbeschränkungen im Rigging prüfen und den Keyframe korrigieren.
* **00:57 – Objekt schwebt** – Während der Geh-Animation im Wüstenszenario berühren die Füße der Figur den Boden nicht (Floating). Vorschlag: Die vertikale Position der Figur (Z-Achse) absenken, bis die Fußsohlen bei jedem Schritt den Bodenkontakt halten.
