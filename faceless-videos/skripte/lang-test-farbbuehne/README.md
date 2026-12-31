# Langvideo-Test 2: Zapfpistole auf der „Farbbühne“ (31.12.2026)

Anlass, Inhaber zu Test 1 (`skripte/lang-test-zapfpistole/`): „es sieht aus und hört sich an wie eine true crime geschichte folge das passt doch garnicht zusammen“. Ergebnis: 53 s, 1920×1080, 24 B/s, gleiches Thema, neuer Look, neuer Text, neue Stimme. Nicht gepostet, nichts geplant, Abnahme offen.

## Warum Test 1 nach True Crime klang
| Zutat | Test 1 | Test 2 |
|---|---|---|
| Licht | Nacht, fast schwarz, eine Lampe | helles Studiolicht, freundliche Schatten |
| Farbe | Schwarz, Braun, Metall | jeder Ort eine satte Farbe |
| Mensch | Kapuze, kein Gesicht | entspannt, lächelt, schaut einer Wattewolke nach |
| Stimme | „Torben“: tief, gehaucht, lange Pausen | „Marcel“: „erklärt die Welt wie ein kundiger Nachbar“ |
| Text | „Es ist spät … du merkst es nicht“ | „Du stehst an der Tankstelle und denkst an alles, nur nicht ans Tanken.“ |
| Ton | Hall, Stille, tiefer Schlag, Schwarzbild am Ende | Vögel, Plopp, Stift, Wasser, kein Schwarzbild |

**Blindtest (`pipeline/genre_test.py`, Gemini, je 2 Antworten, nur nach Gefühl):** True Crime im Ton 50 und 75 von 100 → in Test 2 kein einziger Punkt. Wissenssendung im Ton 80 und 90. Das misst das Gefühl von KI-Testzuschauern, nicht Aufrufe oder Sehdauer.

## Der Look „Farbbühne“
- Echte, fotorealistische Gegenstände auf einer **einfarbigen Bühne**: Boden und Hintergrund dieselbe Farbe, helles Sonnenlicht, ein klarer Schatten, viel freie Fläche.
- **Jeder Ort hat seine Farbe:** Tankstelle gelb, Zapfpistole hellblau, Bad mintgrün, Schreibtisch mit Patent korallenrot. Kommt ein Ort wieder, kommt auch seine Farbe wieder. Das führt den Zuschauer.
- **Orange** bleibt das, worauf man schauen soll (Griff, Schwimmer, Kreis ums Loch, Rohr in der Zeichnung).
- **Kleiner Witz als roter Faden:** Was die Zapfpistole nicht hat (Chip, Batterie, Ball), stellt sich daneben und rutscht wieder aus dem Bild. Badeente auf dem Spülkasten.
- Ton der Sprache: freundlich, neugierig, trocken. Für Erwachsene, keine Kindersprache.

**Prompt-Baustein:** „Playful studio set photo, 16:9, photorealistic real objects on a bold single-colour stage. Floor and background are both [FARBE]. [SZENE]. Bright sunny key light, one crisp friendly shadow, clean graphic composition, lots of empty space, witty and cheerful. No text, no letters, no logos, no brand.“

## Schnittplan
| Start | Satz | Bild | Herkunft |
|---|---|---|---|
| 0,0 | Du stehst an der Tankstelle und denkst an alles, nur nicht ans Tanken. | gelb: Mensch, Auto, Wattewolke | Clip 1 |
| 3,5 | Musst du auch nicht. Die Zapfpistole passt für dich auf. Klack! Tank voll, | gelb: Hebel oben, bei „Klack“ unten | zwei Standbilder, harter Wechsel |
| 8,6 | Schuhe trocken. | gelb: Turnschuhe | Standbild + Fahrt |
| 10,1 | Aber woher weiß die das eigentlich? | blau: Zapfpistole | Standbild + Fahrt |
| 13,2 | Einen Chip hat sie nicht. Eine Batterie auch nicht. | blau: beide kommen und rutschen raus | eigene Animation |
| 16,5 | Dafür hat sie vorne an der Spitze ein kleines Loch. Und auf das kommt es an. | blau: Fahrt aufs Loch, oranger Kreis | Standbild + Animation |
| 22,4 | Dein Klo kennt das Problem: Da läuft was voll, und irgendwann muss Schluss sein. | grün: Klo, Ente wackelt | Clip 3 |
| 27,2 | Dort schwimmt oft ein Ball. Das Wasser steigt, der Ball steigt mit, und oben geht das Ventil zu. | grün: Spülkasten im Schnitt | Clip 4 (Start- und Endbild) |
| 34,2 | Die Zapfpistole kann das ohne Ball. | blau: Ball rollt weg | eigene Animation |
| 37,0 | Auf dieser Zeichnung von 1950 siehst du, wie: mit einem dünnen Röhrchen. Da fließt kein Benzin durch, sondern Luft. | rot: Patentblatt fällt auf den Tisch, Rohr 38 orange, Luftblasen | eigene Animation auf echter Zeichnung |
| 46,5 | (Und solange Luft kommt,) darfst du tanken. | gelb: Mensch, näher | Clip 1, zweite Hälfte |
| 47,8 | Und wenn das Loch plötzlich zu ist? Das schauen wir uns jetzt mal an. | blau: Finger deckt das Loch zu | Clip 5 (Start- und Endbild) |

## Belege
US 2,582,195 (Leonard H. Duerr, eingereicht 08.03.1950, erteilt 08.01.1952): Rohr 38, Öffnung 40. Die Luft wird durch das offene Rohr angesaugt. Ist die Öffnung zu, entsteht Unterdruck, und eine Membran löst die Verriegelung. Es war nicht das erste solche Ventil, deshalb nie „die erste“ sagen. „Oft“ beim Schwimmer, weil neue Spülkästen auch andere Schwimmer haben. Der Schnitt durch den Spülkasten ist ein KI-Bild und vereinfacht.

## Stimme, Ton, Prüfung
- ElevenLabs „Marcel – Friendly German Explainer“ (`lDqWFcxBxWhu05tao5Ls`), `eleven_v3`, 778 Zeichen, 52 s. Verglichen mit Arne, Fiete, Balduin und Freddy Flow.
- Keine Musik. Geräusche Epidemic Sound: Vögel `f8b244d0…`, Plopp `a6d48148…`, Wusch `3e9598e8…`, Papier `788665d8…`, Stift `7a75902c…`, Klick `2b09db4b…`, Luft `af171273…`, dazu Eigenton der Clips 3 und 4.
- −14,4 LUFS, Spitze −1,0 dBFS. Wortlaut per Speech-to-Text gegengelesen, kein Schwarzbild.
- Klarheits-Test (`klar_test.py`): mit Ton 9,5 klar, 1,5 überreizt. Ohne Ton 7,0, da wirken Klo und Chip zusammenhanglos.
- Text-Test Satz für Satz: Ölfässer waren der schwächste Satz (4,8 von 10) und flogen raus. Beim Klo lachten alle fünf, zwei fanden den Vergleich trotzdem unnötig.

## Kosten
**69,75 Higgsfield-Credits** (Kontobuch): 15 Bilder × 2,25 = 33,75 und 4 Clips = 36 (2 × 5 s zu 10, 2 × 4 s zu 8). Vier Bilder davon sind nicht im Film (drei Vergleichsbilder bei Tageslicht, Ölfässer). Ein fehlgeschlagener Clip wurde erstattet. 13 Minuten in gleicher Dichte ohne Vergleichsbilder: rund 900 Credits.

## Higgsfield-Aufträge (Bilder `gpt_image_2_5` flare/high/2k, Clips `minimax_h3` 2K)
| Datei | Auftrag |
|---|---|
| img/b1 Tankstelle · b2 Zapfpistole · b3 Klo | `63f06e6e-9cda-4241-add8-fe4495f166d3` · `48b59f95-f7b3-42bc-a1be-9d0123bdc4e8` · `737c3709-57a7-465b-9e92-d2053050f0f8` |
| img/c10 Hebel unten · d20 Hebel oben | `a498487d-a0cf-4e6e-b9f6-7cdf2bf2665f` · `d78f6c95-c3db-4f69-aa54-a4701d3be997` |
| img/c11 Schuhe · c12 Chip und Batterie | `1912d899-8511-45b7-84ff-b9bd8375956b` · `5ab9b24f-19be-49cf-83ef-ba34f012c980` |
| img/c13 Loch · d22 Finger | `cac21e00-afd6-4e87-8150-c0890a72cc24` · `9ee38f17-481e-456b-96d2-d925c7bb1e99` |
| img/c14 Spülkasten leer · d21 voll | `f4f54f0a-a4cf-47a8-b281-155dd39f2a16` · `dc3398f8-4e4e-413f-b6ad-d0b5d7110dc7` |
| img/c15 Ölfässer (nur Farbton benutzt) | `9c39abb8-f0e8-436b-a8b5-b41c4b1e69ba` |
| clips/1 Tankstelle · 3 Klo | `ad0447af-49b7-4e54-b86a-0ae9bbe22a65` · `2214d600-d3f3-4bf4-8d71-202cc17e324d` |
| clips/4 Spülkasten · 5 Finger | `1f72c8dc-daee-4182-a7fc-ad8088e0e577` · `6002609a-2b7e-48f6-8fb6-89e18eeed452` |

## Nachbauen
Arbeitsordner mit `img/`, `clips/x/`, `voice/`, `sfx/`, `quellen/`, `comp/`, `fr/`. Dateien über die Auftrags-IDs laden, `quellen/du_r.png` = Zeichnungsseite des Patents als Bild, quer gedreht. Reihenfolge: `prep.py` → Clips in Bilder zerlegen (`clips/x/<nr>_%04d.jpg`, 24 B/s) → `film.py` → `ton.py` → `bauen.sh`.

## Gelernt
1. **Erst das Gefühl prüfen, dann bauen:** `pipeline/genre_test.py` mit drei Bildern und 20 Sekunden Ton, bevor Clips bezahlt werden.
2. **Mechanik als zwei Standbilder:** Der Hebel oben und unten, harter Wechsel auf den Ton. Billiger und genauer als ein KI-Clip.
3. **Gegenstände immer neben das Hauptding stellen:** Chip und Batterie allein im Bild verstand ohne Ton niemand.
4. **Marken vermeiden:** Die Batterie sah nach einer bekannten Marke aus und wurde umgefärbt. Das Auto erinnert einen Testzuschauer an einen Fiat 500, für den Pilot ein erfundenes Modell nehmen.
