# Endkontrolle R03-schnee-alibi
Video: `ausgabe/R03-schnee-alibi.mp4`

## 1. Format-Regeln
- ✅ Perspektive: Kanal raetsel – Unternehmer-Regel gilt nur für Business Bruder
- ✅ Aufruf am Ende vorhanden
- ✅ Länge 71.0 s (Soll 61–80 s)

## 2. Rechtschreibung + Grammatik (gemini-3-flash-preview)
Hier sind die Fehler im Text:

* Untertitel – `m 150 0 b 233 0 300 67 300 150 b 300 233 233 300 150 300 b 67 300 0 233 0 150 b 0 67 67 0 150 0 5 ...` → [entfernen] → Technischer Artefakt/Grafik-Code (SVG-Pfad-Daten eines Timers), der nicht in den Text gehört.
* Untertitel – `MITTERNACHT EINER` → `MITTERNACHT. EINER` → Fehlendes Satzzeichen (Satzende).
* Untertitel – `LÜGT DER HINWEIS` → `LÜGT. DER HINWEIS` → Fehlendes Satzzeichen (Satzende).
* Untertitel – `GESCHNEIT ANNA` → `GESCHNEIT. ANNA:` → Fehlendes Satzzeichen und Doppelpunkt zur Sprecherabgrenzung.
* Untertitel – `GESCHAUT BEN` → `GESCHAUT. BEN:` → Fehlendes Satzzeichen und Doppelpunkt zur Sprecherabgrenzung.
* Untertitel – `JOGGEN DANN` → `JOGGEN, DANN` → Fehlendes Komma vor der Konjunktion „dann“.
* Untertitel – `BETT CARL` → `BETT. CARL:` → Fehlendes Satzzeichen und Doppelpunkt zur Sprecherabgrenzung.
* Untertitel – `RAUS WER` → `RAUS. WER` → Fehlendes Satzzeichen (Satzende).
* Untertitel – `SEKUNDEN SCHREIB` → `SEKUNDEN. SCHREIB` → Fehlendes Satzzeichen (Satzende).
* Untertitel – `ZEIT UM BEN?` → `ZEIT UM. BEN?` → Fehlende Zeichensetzung (Sinnsentstellung: „Zeit um“ bedeutet Ablauf der Zeit, „Zeit um Ben“ ergibt hier keinen Sinn).
* Untertitel – `FALSCH UM` → `FALSCH. UM` → Fehlendes Satzzeichen (Satzende).
* Untertitel – `WAR HÄTTE` → `WAR, HÄTTE` → Fehlendes Komma am Ende des Relativsatzes.
* Untertitel – `RICHTIG CARL` → `RICHTIG: CARL` → Fehlender Doppelpunkt (Ankündigung der Lösung).
* Untertitel – `LÜGT JETZT` → `LÜGT. JETZT` → Fehlendes Satzzeichen (Satzende).
* Untertitel – `LEVEL ZWEI KAM` → `LEVEL ZWEI. KAM` → Fehlendes Satzzeichen (Satzende).
* Untertitel – `ZUGESCHNEIT GENAU` → `ZUGESCHNEIT, GENAU` → Fehlendes Komma vor dem Vergleichsnachtrag.
* Untertitel – `FALL` → `FALL.` → Fehlender Punkt am Textende.

## 3. Sprache (Whisper, Übereinstimmung 91%)
-  15.9 s – soll „carl“ · gehört „“
-  38.1 s – soll „carls“ · gehört „karls“
-  48.0 s – soll „carl“ · gehört „karl“
-  52.3 s – soll „carl“ · gehört „karl“

Unsichere Wörter (Akzent/Betonung prüfen):  21.8 s „Schreib“ (0.39),  48.0 s „Karl“ (0.17),  51.9 s „kam“ (0.28)

## 4. Animation automatisch
- Schwarze Bilder: ✅ keine
- Eingefroren (> 1,2 s): ✅ keine

## 5. Kontaktbogen (4 Bilder je Einstellung, Zeilen = 2 Einstellungen)
`skripte/R03-schnee-alibi/qa_kontaktbogen.jpg` – **ansehen** (Read) und jede Einstellung abhaken: Bewegung physikalisch? Etiketten ganz im Bild? Passt zum Satz?

## 6. Animation + Logik (gemini-3-flash-preview)
Hier ist die Prüfung des Materials. Als strenger Qualitätsprüfer für Low-Poly-Animationen sind mir folgende Mängel aufgefallen:

* **0:15 – Logikfehler –** Carl behauptet, er sei seit 20 Uhr zu Hause und keinen Schritt draußen gewesen, steht aber während des gesamten Verhörs im tiefen Schnee vor seinem Haus. 
    * *Vorschlag:* Carl sollte in der geöffneten Haustür oder hinter dem Fenster stehen, um seiner Aussage nicht visuell zu widersprechen.
* **0:34 – Animationsfehler –** Ben steht mitten auf der verschneiten Fläche, aber es gibt keine Fußspuren, die zu seiner aktuellen Position führen (Teleport-Effekt). 
    * *Vorschlag:* Fußspuren von der Haustür bis zu seinem Standpunkt in die Schneetextur einfügen.
* **0:40 – Animationsfehler (Schweben) –** Die Hinterräder des roten Autos berühren die Reifenspuren nicht korrekt; das Auto scheint etwa 2–3 cm über dem Boden zu schweben. 
    * *Vorschlag:* Das Fahrzeug-Modell auf der Z-Achse absenken, bis die Reifen bündig mit den Spuren abschließen.
* **0:44 – Logikfehler –** Im Hintergrund sind Anna und Ben zu sehen. Der Schnee um sie herum ist perfekt glatt und unberührt, obwohl sie dort stehen. 
    * *Vorschlag:* Auch für die Statisten im Hintergrund Trittsiegel im Schnee ergänzen, um die physische Präsenz in der Welt glaubhaft zu machen.
* **1:05 – Animationsfehler (Clipping) –** Während der Jubel-Animation am Ende geht der linke Arm der lila Figur (Anna) durch ihren eigenen kastenförmigen Oberkörper. 
    * *Vorschlag:* Keyframes der Arm-Animation anpassen, sodass der Ellbogen einen weiteren Bogen um den Körper macht.
* **1:08 – Logikfehler –** Die drei Charaktere stehen zum Abschluss erneut mitten auf der schneebedeckten Straße, die Fläche um sie herum zeigt jedoch keinerlei Spuren von Bewegung oder dem vorangegangenen Verhör. 
    * *Vorschlag:* Den gesamten Bereich vor den Häusern mit "Trampelpfaden" und ungeordneten Fußspuren versehen, da dort gerade drei Personen agiert haben.
