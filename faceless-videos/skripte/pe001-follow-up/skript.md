# pe001 – Crush: die Nachfrage zählt

Stand 22.12.2026 · Kanal `psychotricks` · wartet auf Freigabe des Inhabers, nichts gepostet.
Titel, Beschreibung und angehefteter Kommentar: `beschreibung.txt`.

## Sprechtext
1. "I went climbing this weekend," says the one you like. And most of us ruin it in one sentence.
2. "Oh, I love climbing." And just like that, the story is yours.
3. Look inside. In every mind there is a small door. And behind it, someone listening for one thing. Is anyone curious about me?
4. Harvard researchers let almost 400 strangers talk. Some asked many questions. Others, hardly any.
5. Those who asked more were liked more. And they had no idea.
6. But one kind of question mattered most. The follow-up. Take their last word. And go one level deeper.
7. "Climbing? What was the scariest part?" And the door opens.
8. Don't try it on everyone, though. In speed dating, those who wanted everybody were wanted less.
9. And if they never ask you anything back? That is an answer too.
10. So. "I went climbing this weekend." What would you ask? Tell me in the comments.

## Belege
| Satz im Video | Quelle | Was dort steht |
|---|---|---|
| „almost 400 people“, viele Fragen oder kaum welche | Huang, Yeomans, Brooks, Minson, Gino 2017, JPSP 113(3), 430–452, doi 10.1037/pspi0000097, Studie 1 | 398 Personen, 15 Minuten Chat mit Fremden, Vorgabe „mindestens neun“ oder „höchstens vier“ Fragen |
| „Those who asked more were liked more“ | ebenda, Studie 1 | 5,79 gegen 5,31 auf einer Skala bis 7, d = 0,35, p = .014 |
| „And they had no idea“ | ebenda | Vielfrager sagten nicht voraus, dass sie beliebter sind |
| „one kind of question mattered most. The follow-up“ | ebenda, Studien 1 und 2 zusammen | Nur die Rate der Nachfragen sagte die Sympathie voraus |
| „those who wanted everybody were wanted less“ | Eastwick, Finkel, Mochon, Ariely 2007, Psychological Science | 156 Studierende, Speed-Dating; wer alle begehrte, wurde weniger begehrt (r = −.41) |

## Grenzen (nicht weglassen, wenn das Thema wiederkommt)
- Studie 1 waren Chats zwischen Fremden, keine Dates. Der Effekt ist eher klein.
- Die Speed-Dating-Studie im selben Aufsatz (Nachfragen → zweites Date) ist umstritten (Kluger & Malloy 2019). Deshalb wird sie im Video nicht behauptet.
- Mitautorin Francesca Gino steht wegen Datenmanipulation in anderen Arbeiten in der Kritik. Laut Many Co-Authors war sie hier nicht an der Datenerhebung beteiligt, die Daten liegen offen. Eine Korrektur von 2025 bestätigt nach unabhängiger Prüfung die Hauptaussagen (nur über eine Zusammenfassung gelesen, nicht im Original).
- Die Befunde zu Nachfragen und Speed-Dating sind Zusammenhänge, kein Beweis für Ursache.

## Eigene Annahmen und Schlüsse
- „And if they never ask you anything back? That is an answer too.“ ist Lebenserfahrung, keine Studie.
- Die Tür im Kopf ist ein Bild, keine Hirnforschung.
- Übertragung von Fremden im Chat auf den Crush ist unser Schluss.

## Entscheidungen am Skript
- Zweite Fassung vom 22.12.2026: Inhaber lehnte Cartoon-Stil und Stimme Quinn ab und wählte „Goldener Faden“ + Sterling. Text deshalb ruhiger, als Erzählung mit Bildern (Tür, Richter, Schild und Pfeil).
- Stimme in einem Stück ohne Regie-Tags, Pausen auf höchstens 0,55 s gekürzt.
- Keine Spielchen und keine Manipulation; die Grenzen der Studien stehen in der Beschreibung.

## Neu bauen
```
python3 -I engine_faden/bauen.py skripte/pe001-follow-up/video.json plan
python3 -I engine_faden/bauen.py skripte/pe001-follow-up/video.json bogen
python3 -I engine_faden/bauen.py skripte/pe001-follow-up/video.json video
python3 -I pipeline/qa_check.py skripte/pe001-follow-up/video.json
```
