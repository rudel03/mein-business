# Referenz 10 – 2D-Flach-Look „Obsession statt Geld“ (TikTok, englisch, 86,6 s, 16:9)

**Inhaber (18.12.2026):** „ich will 2d animation sehen genau wie in diesem referenz video. da soll auch so schön animiert sein wie da“

## Messung
- 86,6 s, 0 harte Schnitte (eine durchlaufende Animation), 169 Wörter/min, ruhige Männerstimme, leiser Beat ≈ 144 BPM, −11 LUFS.
- **Keine Wort-Untertitel**: Text nur als Grafik (gesperrte Mini-Titel über großen Zahlen: NET WORTH, EARNINGS, DAYS, YEARS LATER).
- Hook: These + sofort sichtbarer Beweis (Kontostand zählt rasend hoch, Geldstapel wächst).

## Stil-Regeln (übernommen → `engine/scenes/flach.js`)
1. **Schwarzer Raum** mit feinem Punkt-Raster, weiche Lichtkegel von oben, gestrichelte Bodenlinie, Glow + Vignette. Monochrom (nur Weiß/Grautöne).
2. **Flache weiße Figur:** Kreis-Kopf, abgerundeter Körper ohne Beine, ein Stummel-Arm, gestrichelte Ellipse am Boden. Kein Gesicht. Gegenfiguren grau.
3. **Linien-Grafik:** Monitor mit Schnitt-Programm, Tisch, Fenster, Handy, Kacheln mit Play-Symbol, Kalender-Raster, Achsen + Kurven (flach/Zickzack → steiler Anstieg), Haken/Kreuze.
4. **Durchlaufend statt Schnitte:** gleicher Raum, Figur bleibt meist an derselben Stelle, Grafiken poppen elastisch auf / Zahlen zählen / Linien zeichnen sich. Kamera ruhig, nur sanftes Heranfahren oder Seitwärtsfahrt.
5. **Eine Zahl erzählt mit:** Zähler im Bild (DAY 1 → 43, DAYS, RESULTS 0, PROGRESS 0 %).
6. **Zwei-Figuren-Vergleich** (A gibt auf / B bleibt dran) über Zeit („5 YEARS LATER“) als Kern-Mechanik.
7. Schluss: Kurve mit Figur auf der Spitze, Merksatz.

## Copywriting-Mechanik
- Hook = steile These („If you want to be rich, you have to be obsessed with something other than money“) + unbequeme Wahrheit sofort danach.
- Zwei Menschen vorstellen („Imagine someone who … Now imagine someone who …“) → Zeitsprung → Ergebnis → Begründung („This happens because …“) → Einwand abräumen („Of course …“) → „If you remember one thing, remember this“ + Merksatz.

## Umsetzung bei uns
- Neuer Baukasten `engine/scenes/flach.js`, erstes Video **me011 „Stay“** (`engine/scenes/stay_en.js`).
- `fx.calm` (index.html): keine Handkamera, keine Überblendung/Wischer → Szenenwechsel wirken nahtlos. `fx.warm: 0` = neutrales Weiß.
- Hochformat 9:16 statt 16:9: Figur + Grafik in der unteren Bildhälfte, oben bleibt Platz für unsere Satz-Untertitel (Kanal-Standard, nicht aus der Vorlage).

## Nicht übernommen
- Inhalt, Texte, Stimme, Musik, genaue Figur und Szenen der Vorlage (Urheberrecht, Originalitätsregeln).
- Geld-/Reichtums-Thema mit Kontostand (UWG: keine Einkommensversprechen).
