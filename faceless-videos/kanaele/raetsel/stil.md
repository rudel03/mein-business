# Stil – raetsel (Stand 17.12.2026, erste Fassung aus Recherche; Referenzvideos des Inhabers folgen)

Stil nachbauen heißt: Rhythmus, Aufbau, Bildsprache übernehmen – **nie** Inhalte, Texte, Figuren, Musik oder Rätsel anderer Kanäle 1:1 kopieren.

## Recherche 17.12.2026 (Quellen = Anbieter-Blogs, Zahlen dort unbelegt → nur als Richtung)
- **Rätsel sofort zeigen, keine Einleitung**; Countdown 5–7 s; Auflösung; Erklärung nur so lang wie nötig; Aufruf „Schreib deine Antwort“ ([Typito](https://typito.com/blog/riddle-trivia-questions-puzzle-style-quizzes-that-keep-people-watching/)).
- **Alles zum Lösen muss im Bild sein** (fair), Aufbau ≈ 0–6 s Setup · 6–13 s Regeln · 13–21 s Frage halten · danach Auflösung; jedes Video ein echtes neues Problem, sonst „wiederholender Inhalt“ ([ShortsFast](https://shortsfast.com/blog/how-to-start-a-faceless-riddles-channel/)).
- Hook in den ersten 2 s, Bildwechsel alle 2–3 s, Countdown-Format 30–50 s ([Virvid](https://virvid.ai/blog/viral-shorts-structures-faceless-2026)); Quiz/Rätsel als bewährter Shorts-Typ ([air.io](https://air.io/en/youtube-hacks/13-types-of-shorts-that-always-go-viral-with-examples)).
- Angepinnter Kommentar mit einfacher Frage, die man kurz beantworten kann ([ShortsFast](https://shortsfast.com/blog/pin-a-first-comment-that-helps-a-viewer/)); Shorts-Feed belohnt Ansehen bis zum Ende + Wiederholen ([vidIQ](https://vidiq.com/blog/post/youtube-shorts-algorithm/)).
- Eigene Tiefenrecherche (`reports/Kurzvideo Copywriting und Branche.md`): Rätsel enden im **Loop**; Neugier am stärksten bei mittlerem Vorwissen (lösbar, aber nicht sofort); „Die meisten liegen falsch“ ist erlaubt, „Nur 1 % schaffen das“ nicht (unbelegt).

## Abgeleiteter Stil (gilt für alle Rätsel-Videos)
- **Länge:** 35–55 s, ein Rätsel pro Video (Option für später: 61–75 s mit 2–3 Rätseln für TikTok-Creator-Rewards).
- **Hook (≤ 10 Wörter):** Rätsel + Herausforderung, z. B. „Die meisten rechnen hier falsch.“ / „Einer dieser drei Nachbarn lügt.“ Erstes Bild zeigt schon das Rätsel.
- **Ablauf:** Regeln knapp → Zeitansage + Kommentar-Aufruf → **Denkpause** (Beat `pause`) → „Zeit um“ → häufigste falsche Antwort zuerst („Falsch“) → richtige Lösung („Richtig“) + Probe/Warum → Aufruf + Loop.
- **Denkpause:** 5–6 s ohne Stimme, großer Countdown-Ring + Zahl in der Bildmitte (gelb, letzte 3 s rot), Frage-Pill darüber, Ticken, „Ding“ am Ende. Bild: Rätsel ruhig im Bild, Kamera fährt langsam; Regeln als Etiketten oben, Rätselobjekte unten, Mitte frei.
- **Ton:** familienfreundlich, keine Kraftausdrücke, Du-Ansprache, kurze Sätze. Stimme **Max** (ElevenLabs über Higgsfield, tempo 1.12, tight).
- **Look:** 3D-Low-Poly, eigene Welt je Rätsel (Pizzeria, Puppenhaus-Schnitt, verschneite Straße bei Nacht). Etiketten für jede Zahl/Regel, rot = falsch, grün = richtig.
- **Sound:** freie Musik (Kevin MacLeod, `musik/LIZENZ.md`) −20 dB, Whoosh an Schnitten, Pop auf Schlüsselwörtern, Ticken in der Denkpause, Ding bei „Zeit um“, Buzzer auf „falsch“, Glocke auf „richtig“ (Epidemic Sound, je Video neu herunterladen).
- **Untertitel:** 1 Wort, unteres Drittel; in der Denkpause keine.
- **Schluss:** Kommentar-Frage mit kurzer Antwort („ja oder nein“, „Name“) + Folgen; letzte Einstellung fährt auf das erste Bild zurück (Loop).

## Umsetzung in unserer Engine
- `video.json`: Beat `{"shot": "denk", "pause": 5, "overlay": "WER LÜGT?"}` → `make_video.py` erzeugt Stille, Ring-Countdown + Pill (ASS), `sound_mix.py` legt Ticken/Ding.
- `sound`: `tick`, `ding`, `wrong`, `right` + `"right_words": ["richtig"], "wrong_words": ["falsch"]`.
- `kanal.json` → `laenge_s` [30, 55] (wird von `skript_check.py` und `qa_check.py` gelesen).
- Szenen: `engine/scenes/r01_pizza.js`, `r02_schalter.js`, `r03_alibi.js` (Muster: Shot `denk` + `loop`).

## Drei Testformate (R01–R03)
| Nr | Format | Rätsel | Länge |
|---|---|---|---|
| R01 | Denkfalle | Pizza + Cola = 11 €, Pizza 10 € teurer | ≈ 36 s |
| R02 | Logik | 3 Schalter, 1 Glühbirne, 1× nachsehen | ≈ 44 s |
| R03 | Detektiv (Hinweis im Bild) | Schnee-Alibi, wer lügt? | ≈ 50 s |
Welches Format gewinnt, entscheiden die echten Zahlen (`lernen.md`).

## Änderung 18.12.2026: mindestens 61 s + Level 2
- Inhaber: „mindestens eine Minute“ (passt zu TikTok Creator Rewards: nur Videos > 1 min). Stimme jetzt Sterling, natürliches Tempo.
- Länge kommt aus einem **zweiten, kurzen Rätsel (Level 2)** zum selben Thema statt aus Füllsätzen. Vom Hook an sichtbar als „LEVEL 1/2“ angekündigt (offene Schleife: Zuschauer wissen, dass noch etwas kommt), Kommentar-Frage am Ende: „Wie viele hattest du richtig – 0, 1 oder 2?“.
- Gemini-Testzuschauer (skript_check) bewerten Rätsel-Hooks durchgehend streng (3–4/10) und wollen < 30 s. Das widerspricht der 1-Minuten-Vorgabe; echte Zahlen (Halte-Kurve, Kommentare) entscheiden → nach den ersten Posts in `lernen.md` eintragen.
