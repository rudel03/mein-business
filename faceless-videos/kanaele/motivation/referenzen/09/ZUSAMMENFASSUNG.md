# Referenz 09 – „Obsessed with something other than money“ (TikTok, englisch)

**Inhaber 17.12.2026:** „guck dir dieses Video an, das gefällt mir sehr. **Das Setting, die Animation, einfach alles.** Versuch diese Eigenschaften dir anzueignen.“

Eckdaten (gemessen): 86,6 s · 169 Wörter/min · ruhige Männerstimme · leiser Beat ≈ 144 BPM · Querformat 1024×576 · **0 harte Schnitte** (alles in einer Welt, Wechsel per Kamerafahrt/Zoom und Ein-/Ausblenden) · −11 LUFS. Gleicher Machart-Stil wie **Referenz 08** und damit wie unser freigegebenes **m003**.

## Was das Video so gut macht (Bild für Bild geprüft, Raster 01–08)
1. **Eine Welt, viele Stationen:** dunkler Raum, matter Boden mit gestrichelter Linie, Spot von oben. Die Kamera fährt seitlich oder zoomt zur nächsten „Station“ in derselben Welt: Schreibtisch, leeres Diagramm, zwei Schreibtische im Vergleich, Figur mit Handy unter einer Reihe „$0“-Kästchen, Kalender-Raster, Fächer aus Karten, Marktstand, Garnknäuel, Publikum, Kurve. **Abwechslung entsteht durch Inhalt, nicht durch neue Hintergründe.**
2. **Etwa jede Sekunde passiert etwas:** Zähler springt, Kästchen füllt sich, Icon ploppt, Geldstapel wächst, Karte fliegt. Ein Standbild gibt es nie, auch wenn die Kamera ruhig ist.
3. **Jeder Satz wird als kleine Simulation gezeigt (zeigen statt sagen):**
   - „first years pay nothing“: Balken YEAR 1/2/3 bleiben bei $0.
   - „long stretch“: DAYS-Zähler 1 → 600, die Bildschirme zeigen weiter „$0.00“.
   - „every unpaid month“: Reihe von Monats-Kästchen, eines nach dem anderen „$0“, darunter „NOT WORKING“.
   - „Motivation runs out“: Akku.
   - „every single day“: Kalender-Raster füllt sich mit Icons, Zähler 2 → 365.
   - „quit ten times“: Fächer aus 10 Karten, „10×“.
   - „sell your work“: Marktstand, „SOLD“.
   - „stays a hobby“: Garnknäuel, „HOBBY“.
   - Am Ende reitet die Figur auf der Kurve, Zähler bis über $1.000.000.
4. **Große Live-Zahl oben in der Mitte** (NET WORTH, DAYS, YEARS LATER) als Anker. Darunter nur **kleine gesperrte Etiketten** direkt am Objekt (EARNINGS, NOT WORKING, SOLD, HOBBY, IMPATIENT, REWARD, VALUE). **Keine Untertitel.**
5. **Look:** schwarz-weiß, weiche weiße gesichtslose Figuren (Kopf-Kugel + Rumpf), weißer Glow auf Bildschirmen und Figuren, Spot-Kegel von oben, feines Punkt-Raster, Vignette. Keine Farbe, auch kein Gelb.
6. **Vergleich zweier Figuren** nebeneinander (A gibt auf und guckt aufs Handy, B arbeitet weiter). Danach zoomt die Kamera aus, und das Ergebnis wird sichtbar.
7. **Ruhige Stimme, ruhige Kamera.** Die Spannung kommt aus den Zahlen und dem Vergleich, nicht aus Wackeln oder Blitzen.
8. **Finale = Diagramm:** Die Szene verwandelt sich in eine Kurve, Merksatz in Großbuchstaben oben links („OBSESS OVER THE WORK.“).

## Copywriting-Mechanik
- **Hook = Widerspruch + Bild, das sofort hochzählt:** „Wer reich werden will, muss von etwas anderem besessen sein als Geld.“ Gleichzeitig rast die Zahl von 21.000 auf 1.000.000.
- Danach unbequeme Wahrheit → zwei Figuren im Vergleich → Zeitsprung („5 Jahre später“) → Mechanismus (Übung + Details) → ehrlicher Einwand („ein Hobby, das keiner braucht, bleibt ein Hobby“) → Merksatz.
- Kein CTA, keine Kraftausdrücke, lange ruhige Sätze. Jede Frage wird innerhalb von 3–6 s durch ein Bild beantwortet.

## Was das für uns heißt (Abgleich mit m003–m007)
- **m003** (vom Inhaber „sensationell“) war schon in diesem Stil. m004–m006 wurden langweilig, weil **zu wenig passierte**: ein Bühnen-Platz, wenige Requisiten, lange Standphasen. Am Hintergrund lag es nicht.
- **m007** geht in die Gegenrichtung (26 bunte Welten, harte Schnitte, Blitze). Die Referenz zeigt: Dynamik geht auch **ohne Weltwechsel**, durch Simulationen, Zähler und Kamerafahrten zwischen Stationen.

## Umsetzung in unserer Engine („Simulations-Look“)
- Eine Welt pro Video: `stage()` mit dunklem Boden + gestrichelter Linie + Punkt-Raster. Stationen entlang der x-Achse im Abstand von etwa 6 m, die Kamera fährt per `camLerp` hin. Harte Schnitte höchstens 2–3× pro Video (`fx.noCut: true` + weiche Fahrten).
- **Ereignis-Takt:** pro Einstellung eine Liste `events` mit 1 Ereignis pro 0,8–1,2 s (Zähler, Kästchen, Pop, Stapel), alle auf Wortzeiten (`A(c, …)`).
- Neue Bausteine: Monats-/Tage-Raster, das sich füllt (`gridFill`), Münz- oder Ziegelstapel, der wächst (`pile`), Karten-Fächer (`fan`), Bildschirm mit Zähler (`monitor`), Marktstand, Publikum, Kurve mit Figur darauf (gibt es als `curve` in spielstand).
- Figur: weiß, gesichtslos (bean oder person in Weiß). Monochrom, Akzent höchstens für **eine** Zahl.
- Hochformat: große Zahl in die Bildmitte/oben, unsere Satz-Untertitel nur, wenn sie das Bild nicht zudecken (Test: ohne Untertitel, nur Etiketten, wie in der Vorlage).

## Nicht übernehmen
- Keine Texte, Zahlen, Figuren-Design 1:1 oder Musik der Vorlage; kein Querformat.
- Keine Reichtums-/Einkommensversprechen (UWG): Geld-Zähler nur als erkennbares Beispiel.
