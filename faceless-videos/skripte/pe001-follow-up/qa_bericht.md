# Endkontrolle pe001-follow-up
Video: `ausgabe/pe001-follow-up.mp4`

## 1. Format-Regeln
- ✅ Aufruf am Ende vorhanden
- ✅ Länge 45.1 s (Soll 35–57 s)

## 2. Rechtschreibung + Grammatik (gemini-flash-latest)
KEINE FEHLER

## 3. Sprache (Whisper, Übereinstimmung 100%)
-   8.1 s – soll „oh“ · gehört „“

Unsichere Wörter (Akzent/Betonung prüfen):   8.1 s „me“ (0.25),  28.9 s „And“ (0.20),  40.8 s „I“ (0.21)

## 4. Animation automatisch
- Schwarze Bilder: ✅ keine
- Eingefroren (> 1,2 s): ✅ keine

## 5. Kontaktbogen (4 Bilder je Einstellung, Zeilen = 2 Einstellungen)
`skripte/pe001-follow-up/qa_kontaktbogen.jpg` – **ansehen** (Read) und jede Einstellung abhaken: Bewegung physikalisch? Etiketten ganz im Bild? Passt zum Satz?

## 6. Animation + Logik (gemini-flash-latest)
* 00:33 – **Text-Skalierungsfehler / Pop-in:** Der Punktestand „CLEVER LINES USED 0“ wird oberhalb der Figur zunächst für einen kurzen Moment winzig klein und unleserlich angezeigt, bevor er bei 00:34 abrupt auf die korrekte Größe springt (fehlerhaftes Keyframing/ungewollter Ausgangszustand). – Das Element direkt in voller Größe einblenden (Fade-in) oder die Skalierungs-Animation ab Frame 1 des Szenenwechsels sauber starten, sodass keine unleserliche Miniaturversion zu sehen ist.
