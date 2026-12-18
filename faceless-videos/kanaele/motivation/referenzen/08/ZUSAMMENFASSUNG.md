# Referenz 08 – „Wer Geld am härtesten jagt, hat am wenigsten“ (TikTok, englisch, viral)

**Inhaber 16.12.2026:** „noch ein Video, das mir gefällt und auch viral gegangen ist. **Besonders die Art der Animation und der Gestaltung** hat mir gefallen.“

Eckdaten (gemessen): 65 s · 183 Wörter/min · weibliche, ruhig-sachliche Stimme · leiser Synth-Beat ≈ 152 BPM · Querformat 1024×576 im TikTok · 0 harte Schnitte laut Bildmessung (Wechsel per Kamerafahrt/Zoom/Überblendung im dunklen Raum; Gemini zählt ~12 Szenenwechsel).

## Gestaltung (das, was dem Inhaber gefällt)
1. **Weiche 3D-Spielfiguren statt Strichmännchen:** rundliche, gesichtslose, matt-weiße Figuren (Kopf-Kugel, Bohnen-Körper, Stummelarme), wirken wie Spielzeug/Clay. Requisiten genauso schlicht (Tisch, Kiste, Münze, Hammer, Podeste, Münzpyramide).
2. **Fast monochrom:** Schwarz, Grau, Weiß. Farbe kommt nur über **Licht** – nicht über bunte Objekte.
3. **Spotlight von oben** auf die handelnde Figur, Rest versinkt im Dunkel; weicher Glow auf leuchtenden Objekten (Produkt auf dem Tisch, Münze), **spiegelnder Boden** (Reflexion der Figuren), Vignette, feines Korn, schwebende Staubpartikel.
4. **Spiel-HUD im Raum:** kleiner Titel über großer Zahl („NET WORTH $184,046“, „PAID $0“, „SKILL“-Balken, „QUIT“ mit ✖-Kreis) schwebt direkt über der Figur und **zählt live hoch/runter**. Das ist der eigentliche Hingucker: abstraktes Thema (Geld, Können, Zeit) wird zu einem Spielstand.
5. **Side-Scroller-Logik:** Kamera fast frontal, Handlung läuft links → rechts (Zeit = nach rechts). Kamera fährt mit der Figur, zoomt heraus, um Vergleiche zu zeigen (Figur A gibt auf, Figur B läuft weiter).
6. **Zeitstrahl am Boden:** gestrichelte Achse mit „YEAR 1 · YEAR 2 · YEAR 3“, Marker wo jemand aufgibt.
7. **Finale als Kurve:** die Szene wird am Ende zum Diagramm – Figur reitet auf einer leuchtenden Linie, die lange flach ist und dann exponentiell steigt; Merksatz „BUILD FIRST“ in gesperrten Großbuchstaben oben links.
8. **Ruhiges, gleichmäßiges Tempo** in Bildern (keine Wackel-Schläge, keine Neon-Explosionen); Bewegung kommt aus Figuren, Zählern und weichen Kamerafahrten.

## Copywriting-Mechanik
- **Hook = Widerspruch:** „Die, die Geld am härtesten jagen, haben am wenigsten davon – und der Grund erklärt fast alles übers Reichwerden.“ (Paradox + Versprechen einer Erklärung.)
- Kette: These → falscher Glaube („Die meisten denken …“) → Mechanismus (Geld = Bezahlung für etwas Gebautes) → Problem (Jahre ohne Bezahlung → Geldjäger geben auf) → Gegenfigur (wer das Können liebt, hält durch) → Ergebnis (selten gut → andere zahlen viel) → Schluss-Umkehrung (die Reichen wollten nicht mehr Geld, sie blieben länger an etwas anderem dran).
- Lange, ruhige Sätze, **keine Kraftausdrücke**, kein CTA, Schluss = Merksatz im Bild.
- Gleiches Muster wie Ref. 02/06: These als Paradox, zwei Figuren im Vergleich.

## Umsetzung in unserer Engine (Vorschlag „Spielstand-Look“ für den Motivationskanal)
- Neue Bausteine in einer neuen Szene-Datei: `bean()` weiche Figur (Kapsel/Kugel, MeshStandardMaterial weiß, roughness 0.6), `spot()` SpotLight + sichtbarer Lichtkegel, Spiegelboden (Reflector oder dunkler glänzender Boden), `hud(title, value)` = 3D-Etikett mit Zähler (gibt es schon als `neonCounter`/`W.tag`), `timeline()` gestrichelte Achse mit Jahresmarken, `curve()` leuchtende Linie, die sich aufbaut.
- Hochformat 9:16 behalten (unser Kanal), dafür Handlung vertikal stapeln: HUD oben, Figur Mitte, Zeitstrahl unten. Kamera fährt seitlich mit.
- Farbe: monochrom + **ein** Akzent nur für Zahlen (unser Gelb) – passt zu Ref. 01–06 („1 Akzentfarbe“).
- Bloom niedrig (wie m002 v2/v3), Licht macht die Stimmung.

## Nicht übernehmen
- Keine Texte, Zahlen, Figuren-Design 1:1 oder Musik der Vorlage. Eigene Geschichten, eigene Figurenform.
- Keine Reichtums-/Einkommensversprechen (UWG) – Thema „Geld“ nur als Prinzip, nie als „so wirst du Millionär“. Zähler-Zahlen erkennbar als Beispiel.
- Querformat nicht übernehmen.
