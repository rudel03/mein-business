# pe002 – Respekt: der Warnsatz, der nach hinten losgeht

Stand 22.12.2026 · Kanal `psychotricks` · wartet auf Freigabe des Inhabers, nichts gepostet.
Titel, Beschreibung und angehefteter Kommentar: `beschreibung.txt`.

## Sprechtext
1. "I don't want to sound arrogant, but..." Stop. That line makes you sound more arrogant.
2. Too late. Now they're waiting for it.
3. Let's crack one open. Up here sits a tiny clerk with a stack of labels. Yours was blank. Until you handed him one.
4. He reads the label first. Then he looks for proof.
5. Psychologists tested it. Same arrogant line, with the warning and without. With it? Even more arrogant.
6. Another team tried "I don't mean to sound lazy." It didn't help. People just liked the speaker less.
7. But you thought it was a shield, right? It's a sign. And it points at you.
8. So, you want respect when you meet someone new? Delete everything before the "but."
9. "I ran a marathon. I cried at mile twenty." Done. No label. Now ask about them.
10. Now, I don't want to sound needy, but... follow me. See? Comment the one you always use.

## Belege
| Satz im Video | Quelle | Was dort steht |
|---|---|---|
| „Same arrogant line … With it? Even more arrogant.“ | El-Alayli, Myers, Petersen, Lystad 2008, PSPB, „I Don't Mean to Sound Arrogant, but…“ (Zusammenfassung gelesen) | Vier Studien: Folgt eine arrogante Aussage, wirkt sie mit Warnsatz arroganter als ohne |
| „He reads the label first. Then he looks for proof.“ | ebenda | Beste Erklärung der Autorinnen und Autoren: Der Warnsatz weckt eine Erwartung, die dann bestätigt gesucht wird |
| „It didn't help. People just liked the speaker less.“ | Riard & Jory 2011, New School Psychology Bulletin 8(2) | 180 Personen: Bewertung der Faulheit unverändert, Sympathie niedriger, wenn eine faule Aussage folgte |

## Grenzen (nicht weglassen, wenn das Thema wiederkommt)
- Der Effekt gilt, wenn danach wirklich etwas Arrogantes kommt. Das Video zeigt genau diesen Fall, die Beschreibung nennt die Einschränkung.
- Bell u. a. 1984 fanden für einzelne Abschwächungen keinen Effekt auf wahrgenommene Kompetenz.
- Die Tachonadeln im Video sind ein Bild ohne Zahlen. Echte Werte lagen uns nicht vor.

## Eigene Annahmen und Schlüsse
- „Respekt“ hat keine der Studien direkt gemessen. Der Bogen vom Warnsatz zum Respekt ist unser Schluss.
- „Delete everything before the but“ und das Marathon-Beispiel sind eigene Anwendung, nicht getestet.
- Der kleine Angestellte mit den Etiketten ist ein Bild.

## Entscheidungen am Skript
- Erste Fassung („Finish this sentence“) klang für die Testzuschauer nach Schule. Neu: Satz sagen, sofort „Stop“.
- Ein erklärender Satz vor dem Aufklappen wurde gestrichen, weil dort alle drei Testzuschauer abgesprungen wären.
- Der Schluss führt den Trick an uns selbst vor („I don't want to sound needy, but… follow me“).

## Neu bauen
```
python3 -I engine_kopf/bauen.py skripte/pe002-warning-label/video.json plan
python3 -I engine_kopf/bauen.py skripte/pe002-warning-label/video.json bogen
python3 -I engine_kopf/bauen.py skripte/pe002-warning-label/video.json video
python3 -I pipeline/qa_check.py skripte/pe002-warning-label/video.json
```
