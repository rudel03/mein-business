# pe002 – Respekt: der Warnsatz, der nach hinten losgeht

Stand 22.12.2026 · Kanal `psychotricks` · wartet auf Freigabe des Inhabers, nichts gepostet.
Titel, Beschreibung und angehefteter Kommentar: `beschreibung.txt`.

## Sprechtext
1. There is one sentence that makes you sound more arrogant. "I don't want to sound arrogant, but..."
2. Look inside the listener. The mind is a quiet judge. It had no opinion of you. Until you handed it one.
3. Now it listens for proof. And whoever looks for proof, finds it.
4. Psychologists tested this. The same arrogant line, with the warning and without. With it, the speaker seemed even more arrogant.
5. A second team tried, "I don't mean to sound lazy." It did not help. People simply liked the speaker less.
6. You thought you were holding a shield. It was an arrow. And it points at you.
7. So if you want respect when you meet someone new, say less. Delete everything before the "but."
8. "I ran a marathon. I cried at mile twenty." No warning. No label. Then ask about them.
9. Respect is not what you announce. It is what others notice.
10. Which warning do you always use? Tell me in the comments.

## Belege
| Satz im Video | Quelle | Was dort steht |
|---|---|---|
| „The same arrogant line … With it, the speaker seemed even more arrogant.“ | El-Alayli, Myers, Petersen, Lystad 2008, PSPB, „I Don't Mean to Sound Arrogant, but…“ (Zusammenfassung gelesen) | Vier Studien: Folgt eine arrogante Aussage, wirkt sie mit Warnsatz arroganter als ohne |
| „Now it listens for proof. And whoever looks for proof, finds it.“ | ebenda | Beste Erklärung der Autorinnen und Autoren: Der Warnsatz weckt eine Erwartung, die dann bestätigt gesucht wird |
| „It did not help. People simply liked the speaker less.“ | Riard & Jory 2011, New School Psychology Bulletin 8(2) | 180 Personen: Bewertung der Faulheit unverändert, Sympathie niedriger, wenn eine faule Aussage folgte |

## Grenzen (nicht weglassen, wenn das Thema wiederkommt)
- Der Effekt gilt, wenn danach wirklich etwas Arrogantes kommt. Das Video zeigt genau diesen Fall, die Beschreibung nennt die Einschränkung.
- Bell u. a. 1984 fanden für einzelne Abschwächungen keinen Effekt auf wahrgenommene Kompetenz.
- Die Krone wächst im Video als Bild, ohne Zahlen. Echte Werte lagen uns nicht vor.

## Eigene Annahmen und Schlüsse
- „Respekt“ hat keine der Studien direkt gemessen. Der Bogen vom Warnsatz zum Respekt ist unser Schluss.
- „Delete everything before the but“ und das Marathon-Beispiel sind eigene Anwendung, nicht getestet.
- Der Richter im Kopf ist ein Bild. „Respect is not what you announce. It is what others notice.“ ist unser Merksatz.

## Entscheidungen am Skript
- Zweite Fassung vom 22.12.2026: Inhaber lehnte Cartoon-Stil und Stimme Quinn ab und wählte „Goldener Faden“ + Sterling. Text deshalb ruhiger, als Erzählung mit Bildern (Tür, Richter, Schild und Pfeil).
- Stimme in einem Stück ohne Regie-Tags, Pausen auf höchstens 0,55 s gekürzt.
- Keine Spielchen und keine Manipulation; die Grenzen der Studien stehen in der Beschreibung.

## Neu bauen
```
python3 -I engine_faden/bauen.py skripte/pe002-warning-label/video.json plan
python3 -I engine_faden/bauen.py skripte/pe002-warning-label/video.json bogen
python3 -I engine_faden/bauen.py skripte/pe002-warning-label/video.json video
python3 -I pipeline/qa_check.py skripte/pe002-warning-label/video.json
```
