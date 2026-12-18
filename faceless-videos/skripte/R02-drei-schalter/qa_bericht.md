# Endkontrolle R02-drei-schalter
Video: `ausgabe/R02-drei-schalter.mp4`

## 1. Format-Regeln
- ✅ Perspektive: Kanal raetsel – Unternehmer-Regel gilt nur für Business Bruder
- ✅ Aufruf am Ende vorhanden
- ✅ Länge 71.1 s (Soll 61–80 s)

## 2. Rechtschreibung + Grammatik (gemini-flash-lite-latest)
* Untertitel – DREI SCHALTER EINE LAMPE → DREI SCHALTER, EINE LAMPE – Fehlende Kommas bei Aufzählungen im ersten Satz der Untertitel.
* Untertitel – DREI SCHALTER EINE LAMPE DU DARFST NUR EINMAL NACHSEHEN DIE SCHALTER SIND IM KELLER DIE GLÜHBIRNE AUF DEM DACHBODEN HOCH GEHST DU GENAU EINMAL WELCHER SCHALTER GEHÖRT ZUR LAMPE? SECHS SEKUNDEN SCHREIB DEINEN PLAN IN DIE KOMMENTARE → DREI SCHALTER, EINE LAMPE. DU DARFST NUR EINMAL NACHSEHEN. DIE SCHALTER SIND IM KELLER, DIE GLÜHBIRNE AUF DEM DACHBODEN. HOCH GEHST DU GENAU EINMAL. WELCHER SCHALTER GEHÖRT ZUR LAMPE? SECHS SEKUNDEN. SCHREIB DEINEN PLAN IN DIE KOMMENTARE. – Komplett fehlende Satzzeichen in den ersten Zeilen der Untertitel.
* Untertitel – WEISST DU'S → WEISST DU'S (Schweiz) bzw. WEISST DU'S / weißt du's (in Deutschland mit ß statt ss nach langem Vokal; da der restliche Text in neuer Rechtschreibung ist, müsste es „weißt du’s“ mit „ß“ und typografischem Apostroph sein). *Hinweis: Da das Wort im Sprechtext nicht vorkommt und nur in den Großbuchstaben-Untertiteln steht, gilt hier die korrekte neue deutsche Rechtschreibung mit „ß“.* → weißt du's – Falsche Schreibung mit „ss“ statt „ß“ in der neuen Rechtschreibung.

## 3. Sprache (Whisper, Übereinstimmung 98%)
- ✅ keine Abweichung
Unsichere Wörter (Akzent/Betonung prüfen):  32.1 s „eins“ (0.13),  57.4 s „eins“ (0.11)

## 4. Animation automatisch
- Schwarze Bilder: ✅ keine
- Eingefroren (> 1,2 s): ✅ keine

## 5. Kontaktbogen (4 Bilder je Einstellung, Zeilen = 2 Einstellungen)
`skripte/R02-drei-schalter/qa_kontaktbogen.jpg` – **ansehen** (Read) und jede Einstellung abhaken: Bewegung physikalisch? Etiketten ganz im Bild? Passt zum Satz?

## 6. Animation + Logik (gemini-3-flash-preview)
Hier ist die Prüfung des Videos auf Animations- und Logikfehler:

*   **0:02 – Clipping/Logikfehler** – Nur Schalter 2 hat ein sichtbares Kabel, das nach oben führt. Die Schalter 1 und 3 sind optisch nicht angeschlossen. Zudem geht das gelbe Kabel von Schalter 2 direkt durch die graue Metallhalterung. – *Vorschlag: Kabel für alle Schalter ergänzen und hinter der Halterung führen.*
*   **0:11 – Clipping** – Beim Hochreißen der Arme schneiden die Oberarme/Schultern direkt durch den Kopf der Figur. – *Vorschlag: Arme in der Animation weiter außen führen.*
*   **0:23 – Logikfehler** – Schalter 3 leuchtet bereits grün (aktiviert), bevor die Figur ihn überhaupt berührt. – *Vorschlag: Schalter erst bei Berührung grün leuchten lassen.*
*   **0:34 – Teleport/Verschwinden** – Die Figur verschwindet schlagartig am linken Bildrand, anstatt den Raum zu verlassen. – *Vorschlag: Figur vollständig aus dem Sichtbereich laufen lassen.*
*   **0:35 – Teleport/Erscheinen** – Die Figur taucht plötzlich wieder aus dem Nichts am rechten Bildrand auf. – *Vorschlag: Reibungslosen Übergang (Walk-In) animieren.*
*   **0:36 – Teleport** – Die Figur „teleportiert“ vom Erdgeschoss direkt in den ersten Stock, ohne die Treppe zu benutzen. – *Vorschlag: Kurze Geh-Animation auf den Stufen einbauen.*
*   **0:38 – Clipping** – Die Hand der Figur greift beim Testen der Lampe mitten durch das Glasgehäuse der Glühbirne. – *Vorschlag: Hand flach auf die Oberfläche legen, nicht hineinragen lassen.*
*   **0:41 – Clipping** – Erneutes Clipping der Hand durch das Lampengehäuse. – *Vorschlag: Greif-Pose korrigieren.*
*   **0:44 – Clipping** – Erneutes Clipping der Hand durch das Lampengehäuse. – *Vorschlag: Greif-Pose korrigieren.*
*   **1:03 – Objektfehler/Inkonsistenz** – Die als „LED“ bezeichnete Lampe nutzt exakt dasselbe Modell wie die „alte Glühbirne“ vom Anfang. – *Vorschlag: LED-typische Bauform (z. B. mit Kühlkörper) verwenden.*
*   **1:07 – Clipping** – Der rechte Arm der Figur schwingt beim Winken mitten durch den eigenen orangen Torso. – *Vorschlag: Armbewegung weiter vor dem Körper animieren.*
*   **1:09 – Schweben/Positionierung** – In der Totalen am Ende scheint die Figur leicht über dem Boden zu schweben oder nicht korrekt auf der Bodenplatte zu stehen. – *Vorschlag: Figur fest auf den Boden-Mesh setzen.*
