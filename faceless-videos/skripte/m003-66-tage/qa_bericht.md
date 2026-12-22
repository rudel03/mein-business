# Endkontrolle m003-66-tage
Video: `ausgabe/m003-66-tage.mp4`

## 1. Format-Regeln
- ❌ Perspektive: Zuschauer muss das Geschäft SELBST machen („Du kaufst…, du kassierst…“). Dritte Person gefunden: –; Unternehmer-Du-Zeilen: 1 (mind. 3)
- ✅ Aufruf am Ende vorhanden
- ✅ Länge 68.0 s (Soll 60–75 s)

## 2. Rechtschreibung + Grammatik (gemini-3-flash-preview)
KEINE FEHLER

## 3. Sprache (Whisper, Übereinstimmung 94%)
-  19.6 s – soll „wenns“ · gehört „wenn es“

Unsichere Wörter (Akzent/Betonung prüfen):  27.5 s „Eins,“ (0.13)

## 4. Animation automatisch
- Schwarze Bilder: [('10.5667', '10.7333')]
- Eingefroren (> 1,2 s): ✅ keine

## 5. Kontaktbogen (4 Bilder je Einstellung, Zeilen = 2 Einstellungen)
`skripte/m003-66-tage/qa_kontaktbogen.jpg` – **ansehen** (Read) und jede Einstellung abhaken: Bewegung physikalisch? Etiketten ganz im Bild? Passt zum Satz?

## 6. Animation + Logik (gemini-3-flash-preview)
Hier ist die Mängelliste für das Video aus Sicht der Qualitätsprüfung:

*   **00:08 – Logikfehler / Textfehler** – Während das obere Textelement bereits „96 LEUTE“ anzeigt, steht auf dem unteren Label noch „95“. Vorschlag: Zähler synchronisieren, sodass beide gleichzeitig 96 erreichen.
*   **00:35 – Animationsfehler (Teleport)** – Die gelben Laufschuhe erscheinen schlagartig an den Füßen der Figur ohne Übergang. Vorschlag: Einen kurzen Skalierungs-Effekt (Pop-Animation) oder Staub-Partikel nutzen, um das Erscheinen weicher zu machen.
*   **00:44 – Animationsfehler (Schweben)** – Während des Liegestützes berühren die Hände der Figur nicht die Bodenplatte, sondern schweben einige Zentimeter darüber. Vorschlag: Die Keyframes der Figur tiefer setzen, bis die Hände Kontakt zum Boden haben.
*   **00:54 – Textfehler** – Auf dem Etikett über der Fortschrittsleiste steht „'REGEL 3“ mit einem fehlerhaften, vorangestellten Hochkomma. Vorschlag: Das Satzzeichen entfernen, um konsistent mit den anderen Regeln zu bleiben.
*   **01:01 – Animationsfehler (Clipping)** – Die sitzende Figur („Aufgeben“) versinkt mit dem Unterkörper und den Füßen in der grauen Bodenplatte. Vorschlag: Die Figur auf der Z-Achse nach oben verschieben, damit sie korrekt auf der Fläche sitzt.
*   **01:07 – Animationsfehler (Clipping)** – Beim Jubeln schneiden die Arme der Figur in die Schultern bzw. den Kopfbereich ein (Pose zu extrem für das Mesh). Vorschlag: Die Rotations-Amplitude der Arme verringern oder den Pivot-Punkt anpassen.
