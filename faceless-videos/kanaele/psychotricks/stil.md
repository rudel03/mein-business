# Stil – psychotricks

Wird aus Referenzvideos des Inhabers abgeleitet (`referenzen/<nr>/analyse.md` + Kontaktbögen). Stil nachbauen heißt: Rhythmus, Aufbau, Bildsprache, Untertitel, Tempo, Ton übernehmen – **nie** Inhalte, Texte, Figuren, Logos, Musik oder Stimme der Vorlage kopieren.

## Referenzen
| Nr | Datei/Kanal der Vorlage | Was dem Inhaber daran gefällt | Analyse |
|---|---|---|---|
| 01 | `referenzen/01-spielautomat-knapp` | Du-Schmerzpunkt, Sidekick, Aufbrechen-Szene, sehr schnelle Schnitte | `referenzen/01-spielautomat-knapp/ZUSAMMENFASSUNG.md` |

## Format in einem Satz
Ein Knet-Professor platzt in eine Alltagsszene, die gerade schiefgeht, und zeigt den einen Satz, der sie dreht. (Vorschlag vom 23.12.2026, Freigabe des Inhabers steht aus.)

## Stil „Knete mit Professor“ (23.12.2026)
Auslöser, Inhaber wörtlich: „versuch die stimme bisschen enthusiastischer zu machen mit Gefühlen hinter den Sätzen. nicht einfach langweilig erzählen. und versuch auch alles mehr wortwörtlicher zu animieren damit man das auch alles noch besser versteht was er meint. nehm ein anderen Stil“
- **Wörtlich spielen:** Was der Satz sagt, passiert im Bild. „You stole the story“ = jemand reißt das Buch „My Story“ an sich. „Stuck a sign on your own head“ = das Schild sitzt auf dem Kopf. „Cut everything before the but“ = Schere schneidet die Sprechblase durch. Keine Sinnbilder, die man erst deuten muss.
- **Feste Figuren:** Professor (weiße Locken, runde Brille, Tweed) spricht den Erzähler mit Lippenbewegung. „Du“ (türkiser Pulli) macht den Fehler und lernt daraus. Crush (rote Haare, Stirnband, pinker Pulli). Dazu Gäste.
- **Abgrenzung zu Business Bruder:** gleiche Technik, aber eigene Figuren, sichtbare Fingerspuren, warme Orte (Café, Party, Berg, Labor), keine Preisschilder, keine Kraftausdrücke, Englisch.
- **Stimme:** Sterling mit einem Gefühl pro Satz über Regie-Tags. Tonhöhen-Spanne 13 Halbtöne statt 10 in der langweiligen Fassung.
- **Ein roter Faden, eine Studie.** Zweite Studien fliegen raus, dort wären alle Testzuschauer abgesprungen.
- **Kamera:** Figur ganz im Bild, `shot(d ≥ 7,2)`, Zweierszenen etwa 10. Schnitt alle 1 bis 3 Sekunden.
- **Untertitel:** 1 bis 3 Wörter im unteren Drittel, Farbe je Sprecher, Schlüsselwörter orange-gelb. Kein Text ganz oben oder unten.
- **Ton:** leise eigene Geräusche passend zur Handlung, keine Musik, −14 LUFS.

## Abgelehnt
- „Goldener Faden“ (23.12.2026): dunkle Silhouetten und ein leuchtender Faden als Sinnbild. Zu schwer zu verstehen, Stimme zu eintönig. Code nur noch im Git-Verlauf (Commit af1d0df).
- „Cracked Open“ (22.12.2026): bunter 2D-Cartoon mit aufklappendem Kopf, dazu Frauenstimme Quinn (Commit 3a47eb3).
- Nicht gewählt: Papiertheater, altes Notizbuch; Stimmen Alistair und Arthur.

## Umsetzung (0 Credits außer der Stimme, etwa 5 Minuten Rechenzeit pro Video)
`engine/scenes/psych_knete.js` = Baukasten (Figuren, Frisuren, Orte `cafe party labor berg strasse buehne`, Requisiten, Kamera) · `engine/scenes/pe…_knete.js` = eine Zeile pro Einstellung.
```
(cd engine && npm ci)
python3 -I pipeline/knet_plan.py skripte/<nr>/video.json     # Wortzeiten
node engine/knete.mjs skripte/<nr>/_tmp/plan.json /tmp/bild --stills alle --size 360   # Standbilder ansehen
python3 pipeline/knet_ton.py skripte/<nr>/video.json         # Stimme + Geräusche
pipeline/knet_render.sh skripte/<nr>                         # Video
python3 -I pipeline/qa_check.py skripte/<nr>/video.json
```
- Zeilen mit `"weg": true` sind in der Aufnahme, werden aber herausgeschnitten. So lässt sich kürzen, ohne neu zu vertonen.
- Fallstrick: Ein offener Mund wirkt immer fröhlich. Traurig oder entsetzt: `mouth: 0, smile: -1, angry: .9`.
- Fallstrick: Die gestapelte Grundfrisur aus `knete.js` sieht unschön aus, deshalb eigene Frisuren (`frisur`).
- Fallstrick: Ungültige Glanzpunkte ergaben einen weißen Fleck, `sauber` in `knete()` fängt das ab.
