# Endkontrolle m006-aufschieben
Video: `ausgabe/m006-aufschieben.mp4`

## 1. Format-Regeln
- ❌ Perspektive: Zuschauer muss das Geschäft SELBST machen („Du kaufst…, du kassierst…“). Dritte Person gefunden: [(5, 'Er macht')]; Unternehmer-Du-Zeilen: 0 (mind. 3)
- ✅ Aufruf am Ende vorhanden
- ✅ Länge 63.2 s (Soll 60–75 s)

## 2. Rechtschreibung + Grammatik (gemini-flash-lite-latest)
* Satz 4 (Sprechtext) / Textstelle 4 (Untertitel) – verziehen → verzeihen → Falsches Verb genutzt („verziehen“ bedeutet weglaufen oder das Gesicht verziehen, gemeint ist aber „verzeihen“).

## 3. Sprache (Whisper, Übereinstimmung 94%)
-  12.5 s – soll „es“ · gehört „das“
-  28.7 s – soll „selbsthass“ · gehört „selbst hast“
-  33.9 s – soll „1 verzeih“ · gehört „eins verzei“
-  38.5 s – soll „fang“ · gehört „fange“
-  58.0 s – soll „in dem dus“ · gehört „indem du es“

Unsichere Wörter (Akzent/Betonung prüfen):  25.5 s „erste“ (0.35),  28.7 s „Selbst“ (0.16),  29.4 s „hast“ (0.22),  33.9 s „Eins.“ (0.27),  35.0 s „dir“ (0.35)

## 4. Animation automatisch
- Schwarze Bilder: ✅ keine
- Eingefroren (> 1,2 s): ✅ keine

## 5. Kontaktbogen (4 Bilder je Einstellung, Zeilen = 2 Einstellungen)
`skripte/m006-aufschieben/qa_kontaktbogen.jpg` – **ansehen** (Read) und jede Einstellung abhaken: Bewegung physikalisch? Etiketten ganz im Bild? Passt zum Satz?

## 6. Animation + Logik (gemini-flash-lite-latest)
Hier ist die Liste der gefundenen Animations- und Logikfehler:

* 00:23 – Figur wechselt plötzlich Aussehen (von weißer Figur im Anzug zu Person in Winterjacke und Mütze) – Kontinuität sicherstellen oder Figur beibehalten.
* 00:46 – Charakter springt unphysikalisch auf die Box/Sitzgelegenheit und steht abrupt in der Luft – Sprunganimation glätten und korrekte Kollisionen einstellen.

KEINE FEHLER bei den übrigen Szenen.
