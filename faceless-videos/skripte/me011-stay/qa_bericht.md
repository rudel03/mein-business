# Endkontrolle me011-stay
Video: `ausgabe/me011-stay.mp4`

## 1. Format-Regeln
- ❌ Perspektive: Zuschauer muss das Geschäft SELBST machen („Du kaufst…, du kassierst…“). Dritte Person gefunden: –; Unternehmer-Du-Zeilen: 0 (mind. 3)
- ✅ Aufruf am Ende vorhanden
- ✅ Länge 66.3 s (Soll 60–75 s)

## 2. Rechtschreibung + Grammatik (gemini-flash-lite-latest)
KEINE FEHLER

## 3. Sprache (Whisper, Übereinstimmung 99%)
- ✅ keine Abweichung
Unsichere Wörter (Akzent/Betonung prüfen):  28.7 s „One“ (0.09),  34.2 s „and“ (0.32)

## 4. Animation automatisch
- Schwarze Bilder: ✅ keine
- Eingefroren (> 1,2 s): ✅ keine

## 5. Kontaktbogen (4 Bilder je Einstellung, Zeilen = 2 Einstellungen)
`skripte/me011-stay/qa_kontaktbogen.jpg` – **ansehen** (Read) und jede Einstellung abhaken: Bewegung physikalisch? Etiketten ganz im Bild? Passt zum Satz?

## 6. Animation + Logik (gemini-3-flash-preview)
Hier sind die Ergebnisse der Qualitätsprüfung für das Video:

* **00:25 – Etikett/Text** – Im Benachrichtigungs-Icon („0 NEW“) ist die Zahl „0“ nicht mittig im Kreis ausgerichtet, sondern nach links verschoben. **Vorschlag:** Text-Alignment auf „Zentriert“ stellen oder Padding korrigieren.
* **00:34 – Animation/Teleport** – Der Charakter verschwindet schlagartig ohne Übergangsanimation, während er gegen das Hindernis läuft („They quit“). **Vorschlag:** Eine kurze Skalierungs-Animation (Scale to 0) oder einen „Puff“-Partikeleffekt hinzufügen, um das Verschwinden visuell zu rechtfertigen.
* **00:48 – Animation** – „Skating“-Effekt: Die Geh-Animation der Beine passt nicht zur Vorwärtsgeschwindigkeit des Charakters auf der flachen Linie (die Füße rutschen über den Boden). **Vorschlag:** Die Geschwindigkeit der Vorwärtsbewegung reduzieren oder die Frequenz der Schritt-Animation erhöhen.
* **00:54 – Clipping** – Die abgerundeten Unterseiten (Böden) des Hauptcharakters und der grauen Statisten schneiden durch die gestrichelte Bodenlinie. Die Geometrie wird unsauber abgeschnitten. **Vorschlag:** Die Charaktere auf der Y-Achse minimal anheben, sodass sie exakt auf der Linie aufsitzen.
