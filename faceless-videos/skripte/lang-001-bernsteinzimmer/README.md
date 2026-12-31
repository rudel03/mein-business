# Langvideo 001: Bernsteinzimmer (Pilot „Der siebte Hinweis“)

**Stand 31.12.2026:** Skript fertig (`sprechertext.txt`, 1.725 Wörter, rund 12 Minuten). **Anfang als Film fertig: Einstieg + Hinweis 1, 2:37 Minuten, mit Musik und Klangwelt**, 1920×1080, 24 B/s. Nicht gepostet, Abnahme durch den Inhaber offen. Die Videodatei liegt nicht im Repository, sie ging als Datei an den Inhaber.

Quellen: `quellen.md`. Kanalregeln: `kanaele/der-siebte-hinweis/stil.md`.

## Wie die Folge funktioniert
- **Fundstück:** ein Steinbild aus dem Bernsteinzimmer hing in einem Wohnzimmer.
- **Mittippen:** versteckt, versunken oder verbrannt. Nach jedem Hinweis steht es anders.
- **Roter Faden:** die drei „Geschwister“ des Bildes und der Mann mit der Tapete.
- **Wendung (Hinweis 6):** Die Geschwister lagen verbrannt in der Ruine. **Lösung (Hinweis 7):** Bernstein heißt Brennstein.
- **Ehrliches Ende:** sicher / sehr wahrscheinlich / offen.

## Geprüft
| Was | Ergebnis |
|---|---|
| Wortlaut der Aufnahme (Speech-to-Text) | 337 von 337 Wörtern, nur gesprochene Kurzformen („is“, „s“, „nich“) |
| Lautheit, Spitze | −14,1 LUFS, −0,9 dBFS, kein Schwarzbild |
| Verständlichkeit mit Musik (Speech-to-Text auf dem fertigen Film) | 336 von 337 Wörtern. Die Musik liegt beim Sprechen 17 dB unter der Stimme, in Pausen 10 dB |
| Krimi-Gefühl nach Ton, ohne Musik → mit jetziger Musik (gleiche Worte, dieselbe KI 3- bis 4-mal gefragt) | Einstieg 15 → 22 (erste Musikfassung: 62) · Bernsteinzimmer 68 → 74 · Schatzsucher 60 → 60 · vier Bilder 45 → 52 · Kolonne 85 → 75 · Geld und Polizei 60 → 65 · Zeitschrift 15 → 27 · Ende 80 → 81. Bis auf den Einstieg ändert die Musik wenig, die hohen Werte kommen vom Inhalt |
| Klarheit (`pipeline/lang_klar_test.py`, 4 Testzuschauer) | mit Musik: klar 8, 8, 9, 9 · überreizt 1, 2, 3, 3 (ohne Musik: 9, 9, 9, 10 · 2, 2, 3, 3). Damit liegt es an oder über unserer Grenze von 8, aber etwas unter der Fassung ohne Musik. Zwei nannten den Wechsel zu den Spielzeug-Lkw abrupt |
| Genre nach Bildern (`pipeline/genre_test.py`) | Wissenssendung, Komödie, Geschichts-Doku vorn, Krimi nicht unter den ersten drei |
| Genre nach Ton | Einstieg 18 von 100 Krimi, Hinweis 1 dagegen 62 bis 83. Das kommt vom Inhalt (Polizei, Krieg, Schatz), siehe unten |
| Ganzes Skript (`pipeline/lang_test.py`, je 8 Testzuschauer, 2 Läufe) | gesehen 97 und 100 %. Fundus zum selben Thema 73 und 92 %, Zutage 51 und 54 % |

**Vorsicht mit dem Skript-Test:** Derselbe Text kann stark schwanken. Die vorige Fassung kam einmal auf 96 % und, mit neuem Einstieg, einmal auf 82 %. Deshalb immer mehrere Läufe. Aufrufe sagt er nicht voraus.

## Gelernt
- **Einstieg mit „Stell dir vor, bei deinen Eltern …“** statt „Bei einer Familie … der Vater stirbt“: Krimi-Gefühl im Ton von rund 60 auf 12 bis 18 von 100. „Du“ im ersten Satz, kein Tod in den ersten Sekunden.
- **Die Stimme war nicht schuld.** Tonhöhe 148 Hz und Melodie gleichen der freundlichen Zapfpistolen-Aufnahme (die dunkle Stimme vom ersten Test: 105 Hz). Fröhlichere Regieanweisungen und mehr Tempo änderten den Wert nicht, nur der Text.
- **Denkfehler beim Prüfen:** Ein Tiefpass bei 420 Hz macht Sprache nicht unverständlich, Speech-to-Text las sie weiter fehlerfrei. Für einen Test ohne Inhalt taugt er nicht, und ein reiner Summton trennt auch die dunkle Stimme nicht mehr ab.
- **Abschweifungen kürzen:** Sechs von acht Testzuschauern fanden die Geschichte um König, Zar und große Soldaten zu lang. Von rund 230 auf rund 115 Wörter gekürzt.
- **Neue Aufnahme, alter Schnitt:** `karte.py` gleicht die Wörter ab und rechnet alle Zeiten um. So muss man den Schnittplan nicht neu schreiben.
- **Bilder wiederverwenden:** Das Steinbild kommt in mehr als der Hälfte der Szenen vor. Immer zuerst das Hauptobjekt erzeugen und es dann als Referenz (`image_references`) mitgeben, sonst sieht es jedes Mal anders aus.

## Tonspur (Inhaber, 31.12.2026: „man muss alle sinne nutzen um den Zuschauer dran zu halten“)
Bauplan in `ton.py`, alle Zeiten hängen an Wörtern oder Bildereignissen.
- **14 kurze Musikstücke** (Liste in `kanaele/der-siebte-hinweis/musik/README.md`), jede Szene mit eigener Klangfarbe.
- **Klang des Ortes:** Wanduhr im Wohnzimmer, Vögel im Gartenbild, knarrendes Holz auf dem Dachboden, Rauschen im Fernseher, Wind auf der leeren Bühne und bei der Kolonne, Museum bei den vier Bildern.
- **Zwölf Atempausen** (`pausen.py`, zusammen 10,9 s) nach den Wendungen.
- **Stopps:** Die Musik bricht ab bei „Moment mal!“, vor „und es ist echt!“, wenn das Zimmer verschwindet, vor „der einfach nur ferngesehen hat“, vor „Nur kam statt des Käufers die Polizei“ und wenn das vierte Bild weg ist.

Gelernt:
- **Ein langes Musikstück klingt gleichförmig.** Einzelstücke bestellen und auf die Szene legen (`pipeline/filmmusik.py`).
- **Musik färbt das Genre.** Geheimnisvolles Zupfen im Einstieg hob das Krimi-Gefühl von 15 auf 62, Gitarre und Glockenspiel senkten es auf 22. Immer dieselbe Stelle mit alter und neuer Musik vergleichen.
- **KI-Hörer taugen nicht für „welche Fassung ist besser“:** Im Paarvergleich nahmen sie jedes Mal die zuletzt gehörte. Ob die Musik gefällt, muss ein Mensch entscheiden.

## Kosten
75,25 Higgsfield-Credits: 21 Bilder × 2,25 = 47,25 und 3 Clips = 28. Hochgerechnet auf 12 Minuten in dieser Dichte rund 390 Credits, davon sind 75 bezahlt. Stimme: 2.239 Zeichen für den Anfang, 10.700 für die ganze Folge, dazu rund 4.400 Zeichen für Proben und die verworfene erste Aufnahme. Musik, einmalig: rund 13.400 Zeichen für alle Versuche. In den nächsten Folgen kostet sie nichts, solange die Kanalmusik reicht.

## Aufträge
Bilder `gpt_image_2_5` (high, 2k), Clips `minimax_h3` (2K, mit Startbild). Prompt-Baustein „Farbbühne“: `skripte/lang-test-farbbuehne/README.md`.

| Datei | Inhalt | Auftrag |
|---|---|---|
| mosaik | das Steinbild | `befbb95c-df7d-43f2-83df-f79cc68bbf95` |
| zimmer | Bernsteinzimmer als offene Bühne | `c18ed16e-0e37-42f6-8a03-1a7e51b3e531` |
| 3 · 4 · 5 | Wohnzimmer · Dachboden · Mann vor dem Fernseher | `ebdbbe9f-87fb-4448-8455-a47b44bb69df` · `ab243fc9-5f47-4b0a-abb7-f2f31939daad` · `0c7f5040-0863-4a50-9fa1-c30aed9abb4a` |
| 6 · 7 · 9 | Polizei · Lupe · leere Bühne | `b80e98c6-276f-4bef-b568-fb7c96443e37` · `1793fdbc-a240-46f8-8fba-bbdb1972630d` · `5524f26c-ee45-4023-9824-95b72627684a` |
| 10 · 12 · 13 | vier Suchende · drei Möglichkeiten · Ameise | `99307c29-ac22-441e-a188-c2d4b4bb76ae` · `5b05115c-e1b6-4478-8897-ba0affff221f` · `67fa3d7f-b5bc-472a-97d6-afbdf1442789` |
| 14 · 15 · 16 | Tapete · sieben Tücher · vier Bilder | `1c388436-25b6-4c25-b11d-a467bc5b9e62` · `c7c93906-699a-43c1-ab37-d4b6c58c5bd1` · `ff2ff828-8b12-4b92-8a5e-6069ada639d8` |
| 17 · 18 · 19 | Spiegel · Geschwister auf der Bank · Kolonne | `bce2ccf8-dd22-4885-98db-f9e4a7f15238` · `97643b2c-6ce0-4b6d-aeac-c41cd7d69ed3` · `48e0097c-ac7c-4cd0-9f86-3d5e7895bfea` |
| 20 · 21 · 22 · 23 | Lkw allein · Andenken · Geldkoffer · Kunstzeitschrift | `81a7b9b0-9534-4eb6-8679-0ae697728003` · `a45e44b9-3be2-4d12-908e-74fda9987155` · `8aad1d85-a1cd-4878-860b-4765421df6d7` · `b000b088-f6ce-477b-9c24-ef9316e594a2` |
| Clips 5 · 10 · 19 | Chip fällt · Suchende · Kolonne | `4839a538-7d5b-4768-8644-6cfb379cde5a` · `37a8fbaf-83dd-4539-8c04-3250f33969bc` · `9149da19-1921-46ce-b4cd-92d8745876fa` |

Geräusche (Epidemic, je Video neu laden; Dateiname in `ton.py`): chip `2b09c903…`, plopp `5c5c3085…`, wusch `e62847da…`, reissen `848d89d5…`, wasser `4a8c023d…`, streichholz `98eab1c8…`, klingel `fc3cd76e…`, blaettern `4c83f2df…`, laster `8583364c…`, uhr `78f20c29…`, dachboden `aa6c8594…`, tvknopf `631334fa…`, tvrauschen `6217ebc4…`, halle `c96c249f…`, wind `40ec4d06…`, flugzeug `5fcf41d1…`, bumm `6d82b75c…`, licht `202b9eb7…`, museum `93f8a0f1…`, tuch `abbebdeb…`, schaufel `cd202889…`, becken `dc8b6a4f…`, koffer `5965e1a8…`, voegel `cb64c0d2…`, glitzer `84f203b4…`.

## Nachbauen
Arbeitsordner mit `img/`, `clips/x/`, `voice/`, `musik/` (Paket `kanalmusik.zip`, siehe `kanaele/der-siebte-hinweis/musik/README.md`), `sfx/`, `comp/`, `fr/`. Bilder und Clips über die Auftrags-IDs laden, `voice/text.txt` mit Marcel (`lDqWFcxBxWhu05tao5Ls`, `eleven_v3`, `stability` 0, `speed` 1.05) aufnehmen und als `voice/marcel_ohne_pausen.mp3` + `voice/align_ohne_pausen.json` speichern (die Wortzeiten dazu liegen in `worte_ohne_pausen.json`). Dann `prep.py` → Clips in Bilder zerlegen (24 B/s, 2304 bzw. 2560 breit) → `pausen.py` → `karte.py` → `bauen.sh` (rund 5 Minuten). `film.py plan` zeigt alle Schnittzeiten, `film.py zeit 12.5,40` einzelne Bilder (Zeiten der fertigen Fassung).

## Vor dem Hochladen
KI-Schalter an, Beschreibung mit Quellen und „Szenen mit KI nachgestellt“. Die Gestaltung des Steinbildes im Film ist erfunden, das echte sieht anders aus: in der Beschreibung sagen.
