# Referenz 03: Look-Vorlage „Schwarz, Grün, Milchglas“ (27.12.2026)

**Auftrag des Inhabers:** „übernehme diese visuals. also gestaltung animation und alles“

Vorlage: 36 s, Hochformat, drei Sätze gegen Provokation. Nur lokal ausgewertet (Standbilder, Bildunterschiede), nicht hochgeladen. Umsetzung bei uns: `engine/linie.html` + `engine/scenes/linie.js` („Linie“), Beispiel `engine/scenes/pe008_linie.js`.

| Element | In der Vorlage | Bei uns |
|---|---|---|
| Raum | fast schwarz, weicher grüner Schein, treibende Lichtpunkte | gleich, Schein atmet; darf rot werden, wenn etwas schiefgeht |
| Farben | Weiß, Grau, ein Limettengrün; Rot nur für Angriff/falsch | gleich |
| Untertitel | oben, klein, Satz erst dunkelgrau, jedes Wort wird beim Sprechen weiß, Schlüsselwort grün mit Unterstrich | gleich, Schrift Inter; Liste `wichtig` in der Szenen-Datei |
| Karten | Milchglas, kleine graue Zeile und große weiße Zeile, schweben leicht | `karte()`, `glas()`, `sprech()` |
| Hook | große grüne Zahl über der Karte | `zahl()` |
| Figuren | Umriss, Kreis mit einem Augenpunkt, runder Körper, zwei stehen sich gegenüber; du weiß, andere grau | `figur()`, eigene Zeichnung: Dutt für „her“, lachendes Auge, Blinzeln |
| Falsch/richtig | rot durchgestrichen, grüner Haken im Kreis | `strich()`, `haken()` |
| Fortschritt | Punkte auf einer Linie, füllen sich pro Kapitel | `fortschritt()` |
| Übergänge | keine harten Schnitte, alles gleitet in etwa 0,3 s herein und blendet aus, eine einzige Bühne | `sicht()` + `rein()` |

**Neu gegenüber unserem alten Look:** löst „Kopfkino“ ab (bunte Figuren, Untertitel unten). Die Köpfe sind leere Umrisse mit Auge, keine Glasköpfe mit Inhalt; die Regel vom 25.12. gilt weiter.
**Nicht übernommen:** Kanalname, Sätze, Thema, Bilder, Ton.
