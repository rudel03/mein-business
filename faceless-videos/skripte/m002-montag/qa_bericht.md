# Endkontrolle m002-montag
Video: `ausgabe/m002-montag-v3.mp4`

## 1. Format-Regeln
- ❌ Perspektive: Zuschauer muss das Geschäft SELBST machen („Du kaufst…, du kassierst…“). Dritte Person gefunden: –; Unternehmer-Du-Zeilen: 0 (mind. 3)
- ✅ Aufruf am Ende vorhanden
- ❌ Länge 51.8 s (Soll 60–75 s)

## 2. Rechtschreibung + Grammatik (gemini-flash-latest)
KEINE FEHLER

## 3. Sprache (Whisper, Übereinstimmung 99%)
- ✅ keine Abweichung
Unsichere Wörter (Akzent/Betonung prüfen):  28.5 s „Und“ (0.27),  36.1 s „mach“ (0.25),  39.8 s „2“ (0.37)

## 4. Animation automatisch
- Schwarze Bilder: [('4.2', '4.4'), ('39.7', '39.8667')]
- Eingefroren (> 1,2 s): ✅ keine

## 5. Kontaktbogen (4 Bilder je Einstellung, Zeilen = 2 Einstellungen)
`skripte/m002-montag/qa_kontaktbogen.jpg` – **ansehen** (Read) und jede Einstellung abhaken: Bewegung physikalisch? Etiketten ganz im Bild? Passt zum Satz?

## 6. Animation + Logik (gemini-flash-latest)
Folgende Fehler wurden im Video festgestellt:

- 00:47 – **Clipping / Layering-Fehler:** Die orangefarbene Halbkreis-Grafik (Sonne) liegt auf der falschen Ebene vor der gelben Figur (während die graue Figur korrekt im Vordergrund steht), wodurch der Unterkörper/die Beine der gelben Figur unsauber verdeckt werden. – **Vorschlag:** Die Z-Reihenfolge (Layer-Hierarchie) anpassen, sodass die gelbe Figur komplett vor der Sonnengrafik steht.
- 00:50 – **Logik- / Farbfehler:** Die auf dem Sofa sitzende Figur wechselt bei Sekunde 00:50 schlagartig und ohne Übergang von Grau zu Gelb/Orange (der Farbe des Protagonisten), obwohl es sich weiterhin um denselben Kumpel handelt. – **Vorschlag:** Die Figur durchgehend im konsistenten Grau animieren.
