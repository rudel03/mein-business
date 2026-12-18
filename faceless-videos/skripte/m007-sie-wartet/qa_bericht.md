# Endkontrolle m007-sie-wartet
Video: `ausgabe/m007-sie-wartet.mp4`

## 1. Format-Regeln
- ❌ Perspektive: Zuschauer muss das Geschäft SELBST machen („Du kaufst…, du kassierst…“). Dritte Person gefunden: –; Unternehmer-Du-Zeilen: 0 (mind. 3)
- ❌ Kein Aufruf am Ende (Kommentar-Frage / Folgen) in den letzten 2 Zeilen
- ✅ Länge 61.6 s (Soll 60–75 s)

## 2. Rechtschreibung + Grammatik (gemini-flash-lite-latest)
KEINE FEHLER

## 3. Sprache (Whisper, Übereinstimmung 99%)
-  45.5 s – soll „dus“ · gehört „du es“

Unsichere Wörter (Akzent/Betonung prüfen): keine

## 4. Animation automatisch
- Schwarze Bilder: ✅ keine
- Eingefroren (> 1,2 s): ✅ keine

## 5. Kontaktbogen (4 Bilder je Einstellung, Zeilen = 2 Einstellungen)
`skripte/m007-sie-wartet/qa_kontaktbogen.jpg` – **ansehen** (Read) und jede Einstellung abhaken: Bewegung physikalisch? Etiketten ganz im Bild? Passt zum Satz?

## 6. Animation + Logik (gemini-flash-lite-latest)
Hier sind die gefundenen Animations- und Logikfehler im Video:

* 00:03 – Die Figur steht auf dem Sockel, aber der Schatten unter ihren Füßen fehlt komplett in der hellen Umgebung. – *Füge einen weichen Kontaktschatten unter der Figur ein.*
* 00:06 – Die Langhantel („TRAINING“) schwebt im leeren Raum, ohne dass eine Auflagefläche sichtbar ist. – *Platziere die Hantel auf einem realistischen Boden oder füge Halterungen hinzu.*
* 00:10 – Der Tunnel aus Monitoren wirkt im Infinite-Zoom leicht ruckelig und asynchron bei den Loop-Übergängen. – *Glättete die Keyframes für einen nahtlosen Loop-Effekt.*
* 00:19 – Das Smartphone, das die Figur in den Händen hält, clippt leicht in die Oberschenkel hinein. – *Positioniere die Hände und das Handy so, dass sie sich nicht durchdringen.*
* 00:27 – Die Schattenfigur an der Wand bewegt sich leicht versetzt zum Charakter, was unnatürlich wirkt. – *Synchronisiere die Animations-Rigging-Daten der Schattenprojektion mit der Hauptfigur.*
* 00:34 – Die Figur steht auf der Pyramide, aber die Beine zittern minimal in der Idle-Pose. – *Korrigiere den Rig-Stabilisator oder passe die Idle-Keyframes an.*
* 00:41 – Der Laptop öffnet sich, aber der Bildschirm schaltet sich in derselben Frame-Millisekunde an, ohne Fade-In. – *Füge ein kurzes, 2-Frame-Aufleuchten des Displays hinzu.*
* 00:50 – Die goldene Ziel-Figur am Ende des Stegs schwebt in der Luft, statt auf dem Weg zu stehen. – *Setze die Figur fest auf die Oberfläche des Stegs.*

KEINE FEHLER bei den übrigen Zeitstempeln – saubere Arbeit im restlichen Video!
