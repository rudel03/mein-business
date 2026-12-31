# Langvideo-Test: Zapfpistole, 1 Minute (29.12.2026)

> **🔴 Look, Stimme und Text verworfen (Inhaber, 31.12.2026: „wie eine true crime geschichte“).** Nachfolger: `skripte/lang-test-farbbuehne/`. Gültig bleiben die Technik-Learnings und die Patent-Belege.

Auftrag des Inhabers: „mach eine Minute test mit a Motiv aber warum immer der selbe Ort bei langen videos wird es doch total langweilig“. Ergebnis: 60 s, 1920×1080, 24 B/s, Look A „Nachtwerkstatt“, **ein Look, viele Orte**. Nicht gepostet, nichts geplant. Das fertige Video ging als Datei an den Inhaber (Regel: keine Videos im Repository).

## Was gleich bleibt und was wechselt
- **Gleich:** eine warme Lampe, fast schwarzer Hintergrund, Metall/Nussbaum, Orange nur dort, wo man hinschauen soll, ruhige Kamera, dieselbe Stimme, dieselbe Schrift.
- **Wechselt:** 6 Orte (Tankstelle, im Tank, Werkstatt, Fasshalle, Schreibtisch, altes Bad) in 17 Einstellungen, dazu Nahaufnahmen und Schnittmodelle.

## Schnittplan
| Start | Satz | Bild | Herkunft |
|---|---|---|---|
| 0,0 | Du tankst. | Zapfpistole im Auto, Hebel oben | Standbild aus Clip 4 + Kamerafahrt |
| 1,7 | Es ist spät, und du schaust aufs Handy. | Tankstelle bei Nacht | Clip 1 |
| 4,7 | Im Tank steigt der Sprit, und du merkst es nicht. | im Tank | Clip 32 (Start- und Endbild) |
| 8,0 | Noch ein paar Sekunden, dann läuft er dir über die Schuhe. | Schuhe, fallender Tropfen | Clip 3, halbe Geschwindigkeit, endet vor dem Aufprall |
| 12,2 | Klick. | Hebel fällt | Clip 4 **rückwärts** |
| 13,7 | Woher wusste sie das? | Werkstatt | Standbild + Fahrt |
| 15,6 | In dieser Zapfpistole steckt kein Strom. Keine Batterie. Kein Chip. | Gehäuse öffnet sich | Clip 5 (Start- und Endbild) |
| 21,5 | Nur ein winziges Loch, das du wahrscheinlich nie bemerkt hast. | Makro | Standbild + Fahrt + Leuchten |
| 26,3 | Früher, beim Abfüllen von Ölfässern, war es noch einfacher. | Fasshalle, „Nachgestellte Szene“ | Clip 6 |
| 30,8 | Da steckte im Füllrohr ein kleiner Schwimmer. | echte Patentzeichnung 1943, Schwimmer (Nr. 27) füllt sich orange | eigene Animation |
| 34,3 | Genau so einer | oranger Ball an derselben Bildstelle | Standbild + Fahrt |
| 35,8 | sitzt in deinem Spülkasten. | altes Bad | Clip 7 |
| 37,2 | Steigt das Wasser, steigt der Ball. Und das Ventil geht zu. | Spülkasten im Schnitt | Clip 8 (Start- und Endbild) |
| 42,4 | 1950 kommt dann diese Zeichnung ins Patentamt. | echte Patentzeichnung 1950 | eigene Animation |
| 46,6 | Kein Schwimmer mehr. Nur noch ein dünnes Rohr. | Rohr Nr. 38 zeichnet sich orange nach | eigene Animation |
| 50,0 | Und durch dieses Rohr fließt kein Sprit, sondern Luft. | Schnittmodell mit Luftstrom zur Membran | eigene Animation |
| 54,6 | Was glaubst du, passiert, wenn du das Loch zuhältst? | Finger deckt das Loch zu, Klick, Schwarz | Clip 9 |

## Belege
- Schwimmer im Fassfüller: US 2,316,934 (Richard C. Corson, eingereicht 17.01.1942, erteilt 20.04.1943). Das Patent beschreibt Fassfüller mit Schwimmer schon als bekannt und in Gebrauch, deshalb „früher“ ohne Jahreszahl.
- Luftrohr und Membran: US 2,582,195 (Leonard H. Duerr, eingereicht 08.03.1950, erteilt 08.01.1952). Rohr 38, Öffnung 40, Membran 9. Es war **nicht** das erste automatische Ventil mit Membran: Die Beschreibung nennt selbst ältere Patente (Payne 1,550,738 und Davis 2,320,033). Nie „die erste“ sagen.
- **Nicht benutzt:** die Geschichte, dass das Geräusch einer Klospülung Corson auf die Idee brachte. Steht nur in Nacherzählungen, das Patent sagt davon nichts.
- Das Schnittmodell ist ein KI-Bild und nur ungefähr richtig. Für den Pilot die Mechanik (Membran, Kugeln, Feder) nach der Patentzeichnung selbst animieren.

## Stimme, Ton, Prüfung
- ElevenLabs „Torben – Warm, German Nonfiction Narrator“ (`KydzL3M9Qp9DgRpYRFf4`), 123 Wörter, 716 Zeichen, 58 s. Verglichen mit Richard, Adrian und Bastian. Wortzeiten über ElevenLabs Speech-to-Text, die Zeilenzeiten aus `elevenlabs_dialog.py` waren bei Satz 13/14 verrutscht.
- Keine Musik. Geräusche: Epidemic Sound (Klick `2b09db4b…`, Hallenton `cf056827…`, Luft `af171273…`, tiefer Schlag `6d82b75c…`, Papier `4b1eeb52…`, Schraube `55b1360a…`) und der eigene Ton der Clips 1, 2, 4, 5, 8 und 32. Clips 3, 6 und 7 bringen Musik oder Flüstern mit, deren Ton nicht nutzen.
- Lautheit −14,1 LUFS, Spitze −1,1 dBFS.
- Klarheits-Test (`klar_test.py`, Gemini): erste Fassung mit Ton 9,0 klar, alle vier Antworten stolperten beim Bad. Nach der Korrektur mit Ton 10 klar und kein Stolperer (nur 2 Antworten, Gemini war gedrosselt), ohne Ton 9 klar und 1 Stolperer beim Bad (1 Antwort). Das misst Verständlichkeit, nicht Aufrufe oder Sehdauer.

## Kosten
**121,5 Higgsfield-Credits** (gemessen: Guthaben 898,49 → 776,99): 14 Bilder × 2,25 = 31,5 und 10 Clips = 90 (5 × 4 s zu 8, 5 × 5 s zu 10). Ein Clip wurde ersetzt. Zwei abgelehnte Bilder kosteten nichts.
Alles so wie im Test wären für 13 Minuten rund 1.580 Credits. Das ist zu viel. Vorschlag für den Pilot (Schätzung, nicht gemessen): etwa 25 Clips und 45 Bilder, der Rest Kamerafahrten, Zeichnungen und eigene Animation, zusammen rund 325 bis 350 Credits.

## Higgsfield-Aufträge (Bilder `gpt_image_2_5` flare/high/2k, Clips `minimax_h3` 2K)
| Datei | Auftrag |
|---|---|
| img/1 Tankstelle | `33434177-15db-4eb6-aa0f-e1c48bf2344b` |
| img/2 Tank niedrig · img/31 Tank hoch | `580f423f-f86c-4b49-ad65-88d838bdf32f` · `13f511a4-1046-46a7-9631-9af5c9974c9a` |
| img/3 Schuhe | `6061993f-9306-4df0-92f8-80c08f9dfa3b` |
| img/4 Zapfpistole im Auto | `aaf46b42-6f51-485c-8c86-a6700302ac70` |
| img/6 Loch · img/24 Finger | `d4fa82c0-5aac-4f01-b580-29364a3f63d0` · `342c8030-7656-450c-a33e-a954aafacf76` |
| img/7 Fasshalle | `6f9956b6-b120-4a18-9340-19888fa56dac` |
| img/8, img/9 leere Blätter | `4f908edd-6c2a-4b1b-af1a-cd175e9c552e` · `3adb2c80-faae-4862-98c1-8a79b29052ce` |
| img/10 Bad | `86fd6156-06e0-4486-be66-79b5f46cbb7d` |
| img/11 Spülkasten leer · img/23 voll | `76caaeb7-8bd0-4feb-af2a-559164e78183` · `dc8235ac-811d-4d53-8e1e-53f59dbc7cfe` |
| img/21 Zapfpistole ganz · img/cut Schnitt | `6b070ee0-4f20-447d-8744-f703f13291a7` · `6aafbc24-b4c7-4a84-b3e6-89964992b083` |
| clips/1, 3, 4 | `353cca6a-ff99-4574-8434-2177d7e9ac76` · `7aa444dc-414c-4eaa-80ae-e26433480fac` · `4ae9b8de-06de-4f78-b5f3-7eeadec61bb2` |
| clips/5, 6, 7 | `1aeea5ab-8c7f-4ba3-bcf7-f148cb7707d0` · `8891e3b3-52b9-4dd5-a067-26d71326bacc` · `560cd2ba-3f8f-4071-b845-2cf178be1012` |
| clips/8, 9, 32 | `9a03376f-73a2-498f-b61d-14b78306040c` · `066e7a54-0fc1-48b8-9d63-9b81e7245920` · `b393ca10-0238-4cdb-ae72-4ccdf7032e08` |

## Nachbauen
`img/4up.png` ist Bild 100 aus Clip 4 (2560×1440), `img/cut_o.png` das Schnittmodell nach `recolor.py`, das auch als Endbild für Clip 5 hochgeladen wurde.
Arbeitsordner mit `img/`, `clips/x/`, `voice/`, `sfx/`, `quellen/`, `comp/`, `fr/` anlegen, Dateien über die Auftrags-IDs laden. Reihenfolge: `recolor.py` (Griff am Schnittmodell orange) → `prep.py` (Patentzeichnungen, `pdftoppm -r 200` aus den Patent-PDFs, die zweite um 90° gedreht) → Clips mit ffmpeg in Bilder zerlegen (`clips/x/<nr>_%04d.jpg`, 1920×1080, 24 B/s; `3s` und `9s` mit `minterpolate` auf 48 B/s) → `film.py` → `ton.py` → `bauen.sh`. `film.py 6,8` rendert nur einzelne Szenen neu.

## Gelernt
1. **Start- und Endbild** geben volle Kontrolle: Wasser steigt, Gehäuse öffnet sich. Ohne Endbild stieg der Sprit kaum.
2. **Clips immer auf Technik prüfen:** Der Hebel schnappte nach oben, in echt fällt er beim Abschalten nach unten. Rückwärts abgespielt stimmt es.
3. **Bild und Wort müssen zusammenfallen:** In der ersten Fassung kam das Bad 2 Sekunden vor dem Wort „Spülkasten“, alle vier Testzuschauer stolperten dort.
4. **Gleiche Form, gleiche Bildstelle** (oranger Schwimmer → oranger Ball) verbindet zwei Orte ohne Erklärung.
5. **Echte Dokumente sind gratis und wirken am glaubwürdigsten:** Patentzeichnung auf ein leeres KI-Blatt legen und das Wichtige orange nachziehen.
6. Bearbeitungen am aufgeschnittenen Modell lehnt der Higgsfield-Filter manchmal ab. Farbe dann selbst per Maske ändern.
