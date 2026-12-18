# Endkontrolle RE01-pizza-soda
Video: `ausgabe/RE01-pizza-soda.mp4`

## 1. Format-Regeln
- ✅ Perspektive: Kanal raetsel – Unternehmer-Regel gilt nur für Business Bruder
- ✅ Aufruf am Ende vorhanden
- ✅ Länge 95.6 s (Soll 61–100 s)

## 2. Rechtschreibung + Grammatik (gemini-flash-lite-latest)
KEINE FEHLER

## 3. Sprache (Whisper, Übereinstimmung 80%)
-  58.2 s – soll „two s“ · gehört „2s“
-  63.1 s – soll „two s“ · gehört „2s“

Unsichere Wörter (Akzent/Betonung prüfen):   4.2 s „A“ (0.29),  11.3 s „how“ (0.32),  34.8 s „plus“ (0.24),  45.8 s „s.“ (0.20),  59.2 s „plus“ (0.08)

## 4. Animation automatisch
- Schwarze Bilder: ✅ keine
- Eingefroren (> 1,2 s): ✅ keine

## 5. Kontaktbogen (4 Bilder je Einstellung, Zeilen = 2 Einstellungen)
`skripte/RE01-pizza-soda/qa_kontaktbogen.jpg` – **ansehen** (Read) und jede Einstellung abhaken: Bewegung physikalisch? Etiketten ganz im Bild? Passt zum Satz?

## 6. Animation + Logik (gemini-3-flash-preview)
Hier ist die Liste der Animations- und Logikfehler für das Video:

* **00:01 – Figur mit kaputter Pose –** Der rechte Arm schwebt vor dem Gesicht, ohne das Kinn zu berühren, obwohl die Geste ein Nachdenken (Hand am Kinn) darstellen soll. -> Arm näher an den Kopf animieren.
* **00:12 – Objekt geht durch anderes Objekt (Clipping) –** Die Soda-Flasche ragt unten ein Stück in die Holztheke hinein. -> Flasche um einige Pixel nach oben versetzen.
* **00:14 – Objekt erscheint plötzlich (Teleport) & Clipping –** Die große Zahl „4“ erscheint ohne Übergang in den Händen der Figur. Zudem ragen die Hände der Figur mitten durch die Geometrie der Zahl. -> Zahl einblenden oder „herbeizaubern“ animieren und Griffposition anpassen.
* **00:23 – Figur mit kaputter Pose –** Beim Heben des Arms verformt sich die Schulter unphysikalisch, das Low-Poly-Mesh knickt in sich zusammen. -> Rigging/Weight-Painting der Schulter korrigieren.
* **00:26 – Logikfehler (Teleport) –** Die Figur teleportiert augenblicklich von der Pizzeria in ein Klassenzimmer vor eine Tafel. -> Einen harten Schnitt oder einen Wisch-Effekt als Übergang nutzen, um den Szenenwechsel zu verdeutlichen.
* **01:09 – Objekte schweben –** Die Preisschilder „$0.50“ und „$10.50“ schweben ohne Halterung oder Verbindungslinie im Raum. -> Gestrichelte Linien oder kleine Standfüße hinzufügen.
* **01:24 – Objekt geht durch anderes Objekt (Clipping) –** In der Sad-Pose ragen die Unterarme der Figur durch die untere Gesichtshälfte/den Hals. -> Animationspfad der Arme nach vorne korrigieren, um den Kopf freizuhalten.
* **01:35 – Objekt geht durch anderes Objekt (Clipping) –** Der Koch im Hintergrund winkt, wobei sein Arm durch seinen eigenen Kopf und den roten Hut geht. -> Radius der Wink-Animation verkleinern.
