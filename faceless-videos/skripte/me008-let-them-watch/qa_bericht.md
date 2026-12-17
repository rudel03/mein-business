# Endkontrolle me008-let-them-watch
Video: `ausgabe/me008-let-them-watch.mp4`

## 1. Format-Regeln
- ❌ Perspektive: Zuschauer muss das Geschäft SELBST machen („Du kaufst…, du kassierst…“). Dritte Person gefunden: –; Unternehmer-Du-Zeilen: 0 (mind. 3)
- ✅ Aufruf am Ende vorhanden
- ✅ Länge 66.8 s (Soll 60–75 s)

## 2. Rechtschreibung + Grammatik (gemini-3-flash-preview)
KEINE FEHLER

## 3. Sprache (Whisper, Übereinstimmung 100%)
- ✅ keine Abweichung
Unsichere Wörter (Akzent/Betonung prüfen):  28.9 s „A“ (0.15)

## 4. Animation automatisch
- Schwarze Bilder: ✅ keine
- Eingefroren (> 1,2 s): ✅ keine

## 5. Kontaktbogen (4 Bilder je Einstellung, Zeilen = 2 Einstellungen)
`skripte/me008-let-them-watch/qa_kontaktbogen.jpg` – **ansehen** (Read) und jede Einstellung abhaken: Bewegung physikalisch? Etiketten ganz im Bild? Passt zum Satz?

## 6. Animation + Logik (gemini-flash-latest)
Hier ist die Liste der erkannten Animations- und Logikfehler im Video:

* **00:10 – Schwebende Objekte:** Die beiden Hanteln schweben regungslos frei in der Luft neben der Figur, anstatt von ihr gehalten zu werden oder auf einer Ablage/dem Boden zu liegen.  
  *Vorschlag:* Hanteln direkt in die Hände der Figur riggen oder auf einer Hantelbank/Boden platzieren.

* **00:20–00:24 & 00:47 – Figur schwebt in der Luft:** Die Figur steht nicht auf einem Fußboden, sondern schwebt frei im Nichts vor der beleuchteten Türöffnung.  
  *Vorschlag:* Einen durchgehenden Boden unter der Figur modellieren und die Z-Höhe der Figur so anpassen, dass die Füße festen Bodenkontakt haben.

* **00:35–00:37 – UI/Text-Clipping:** Die Gedankenblasen („MY VOICE“, „MY STOMACH“, „AM I WEIRD?“) überlappen sich stark und clippen ineinander, wodurch der Text verdeckt und unleserlich wird.  
  *Vorschlag:* Die Sprechblasen mit genügend vertikalem und horizontalem Abstand zueinander anordnen.

* **00:50–00:51 – Unnatürliche Arm-Animation:** Beim Karaoke schlagen die Arme der Figur wie steife, ungelenkige Holzbretter horizontal nach oben und unten, wodurch die Pose kaputt und unphysikalisch wirkt.  
  *Vorschlag:* Die Arm-Bones mit natürlichen Gelenk-Beugungen (Ellenbogen beugen, Micro-Movements) animieren.

* **00:52–00:53 – UI-Clipping / Verdeckter Text:** Der weiße Füllbalken schiebt sich direkt durch den Text „AWKWARD“, wodurch der Text unschön zerschnitten und halb verdeckt wird.  
  *Vorschlag:* Die Textebene auf der Z-Achse vor den Füllbalken legen (Layering anpassen) oder die Beschriftung außerhalb des Balkens platzieren.
