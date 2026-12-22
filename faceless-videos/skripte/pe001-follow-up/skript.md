# pe001 – Crush: die Nachfrage zählt

Stand 22.12.2026 · Kanal `psychotricks` · wartet auf Freigabe des Inhabers, nichts gepostet.
Titel, Beschreibung und angehefteter Kommentar: `beschreibung.txt`.

## Sprechtext
1. "I went climbing this weekend," says your crush. Quick. What do you say?
2. "Oh nice, I love climbing!" And now it's about you.
3. "So, what do you do for work?" And now it's a job interview.
4. Let's crack their head open. One tiny guard. And he only checks one thing. Are you actually listening?
5. Harvard researchers put almost 400 people in chats with a stranger. Some had to ask a lot of questions. Others, barely any.
6. The big askers got liked more. And they had no idea it was working.
7. But the kind that counted was the follow-up. Grab the last thing they said. Go one level deeper.
8. "Climbing? Wait, what was the scariest part?" And the gate opens.
9. But don't work the whole room. In speed dating, people who wanted everybody got wanted less.
10. And if they never ask you anything back? That's an answer too.
11. So. "I went climbing this weekend." What do you say? Drop it in the comments.

## Belege
| Satz im Video | Quelle | Was dort steht |
|---|---|---|
| „almost 400 people“, viele Fragen oder kaum welche | Huang, Yeomans, Brooks, Minson, Gino 2017, JPSP 113(3), 430–452, doi 10.1037/pspi0000097, Studie 1 | 398 Personen, 15 Minuten Chat mit Fremden, Vorgabe „mindestens neun“ oder „höchstens vier“ Fragen |
| „The big askers got liked more“ | ebenda, Studie 1 | 5,79 gegen 5,31 auf einer Skala bis 7, d = 0,35, p = .014 |
| „they had no idea it was working“ | ebenda | Vielfrager sagten nicht voraus, dass sie beliebter sind |
| „the kind that counted was the follow-up“ | ebenda, Studien 1 und 2 zusammen | Nur die Rate der Nachfragen sagte die Sympathie voraus |
| „people who wanted everybody got wanted less“ | Eastwick, Finkel, Mochon, Ariely 2007, Psychological Science | 156 Studierende, Speed-Dating; wer alle begehrte, wurde weniger begehrt (r = −.41) |

## Grenzen (nicht weglassen, wenn das Thema wiederkommt)
- Studie 1 waren Chats zwischen Fremden, keine Dates. Der Effekt ist eher klein.
- Die Speed-Dating-Studie im selben Aufsatz (Nachfragen → zweites Date) ist umstritten (Kluger & Malloy 2019). Deshalb wird sie im Video nicht behauptet.
- Mitautorin Francesca Gino steht wegen Datenmanipulation in anderen Arbeiten in der Kritik. Laut Many Co-Authors war sie hier nicht an der Datenerhebung beteiligt, die Daten liegen offen. Eine Korrektur von 2025 bestätigt nach unabhängiger Prüfung die Hauptaussagen (nur über eine Zusammenfassung gelesen, nicht im Original).
- Die Befunde zu Nachfragen und Speed-Dating sind Zusammenhänge, kein Beweis für Ursache.

## Eigene Annahmen und Schlüsse
- „They never ask you anything back? That's an answer too.“ ist Lebenserfahrung, keine Studie.
- Der Wächter und die Schranke im Kopf sind ein Bild, keine Hirnforschung.
- Übertragung von Fremden im Chat auf den Crush ist unser Schluss.

## Entscheidungen am Skript
- Einstieg als Selbsttest, Schluss führt auf denselben Satz zurück.
- „Go one deeper“, „At speed dates“ und „Comment it“ klangen in der Sprachprüfung nicht muttersprachlich und wurden neu eingesprochen.
- Keine Spielchen (ignorieren, eifersüchtig machen); ein Nein bleibt ein Nein.

## Neu bauen
```
python3 -I engine_kopf/bauen.py skripte/pe001-follow-up/video.json plan
python3 -I engine_kopf/bauen.py skripte/pe001-follow-up/video.json bogen
python3 -I engine_kopf/bauen.py skripte/pe001-follow-up/video.json video
python3 -I pipeline/qa_check.py skripte/pe001-follow-up/video.json
```
