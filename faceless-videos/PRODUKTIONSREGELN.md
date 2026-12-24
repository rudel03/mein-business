# 🔴 Produktionsregeln für ALLE Kanäle und Sitzungen

Vom Inhaber festgelegt am 22.12.2026: „das alle sessions mit allen produktionen das auch so übernehmen für die nächsten produktionen“. Gilt ab der **nächsten** Folge jedes Kanals; fertige Videos bleiben, wie sie sind. Bei Widerspruch geht diese Datei älteren Angaben zu Einstieg und Format vor. Grundlage: `wissen/youtube-video-3098-shorts-2026-12-22.md` (Muster aus 3.098 Shorts, kein Beweis).

## 1. Das verrückteste Bild kommt in die erste Sekunde
- Bild 0 zeigt schon das Ungewöhnliche der Folge, in Bewegung. Nicht erst eine Figur, die gleich etwas tut.
- **Test ohne Ton:** Standbilder bei 0,0 s und 0,5 s ansehen. Versteht man ohne Ton, was los ist und was daran seltsam ist? Wenn nein: neuer Einstieg, vor dem Rendern.
- Nur das *Was* zeigen. *Warum* und *wie es ausgeht* bleibt offen und kommt später.
- Ehrlich: Das Bild muss in der Folge wirklich vorkommen und aufgelöst oder als Frage gestellt werden.

## 2. Ein festes Format je Kanal, jedes Mal eine neue Idee
- Das Format passt in einen Satz und ist in einer Sekunde erkennbar. Dieser Satz steht in `kanaele/<id>/stil.md` (fehlt er: vor der nächsten Folge vorschlagen und vom Inhaber bestätigen lassen).
- Gleicher Look, gleiche Hauptfigur bzw. gleiche Stimme. Neu ist nur die Idee.
- Keine bekannte Geschichte nacherzählen, keine fremden Shorts mit anderen Wörtern nachbauen.

| Kanal | Format |
|---|---|
| Business Bruder | Du machst einen absurden Job, und er schlägt auf dich zurück. Gleiche Hauptfigur, Knet-Look. **Seit 24.12.2026 (Inhaber: „eher auch realistischere geschäfte“): bevorzugt echte Geschäfte, die man wirklich machen kann, mit recherchiertem, üblichem Preis. Absurd wird erst das, was dabei passiert.** Reine Fantasie-Jobs (Fürze, Nasebohren) nur noch ab und zu. **Aufbau (Inhaber, 24.12.2026):** (1) erster Satz mit einem schockierenden Wort, das man nicht erwartet, (2) rund die Hälfte der Folge das echte Geschäft, **nur die positiven Seiten** (Inhaber, 24.12.2026: „nur die positiven sachen erwähnen also nicht das es 2000€ pro klo kostet“): wer zahlt, wie viel kommt rein, warum brauchen es alle; keine Anschaffungskosten, Ausgaben oder Nachteile. Einnahmen bleiben recherchiert und als „Beispiel“ markiert, kein Gewinn- oder Einkommensversprechen, (3) erst dann das absurde, lustige Ende. |
| andere Kanäle | vom Inhaber freigegebener Stil des Kanals bleibt, Format-Satz ergänzen |

## 3. 20 Folgen, dann urteilen
- Vor 20 Folgen im gleichen Format weder Look noch Format wechseln, außer der Inhaber will es.
- **Normalwert** = Median der letzten 20 Folgen des Kanals. **Treffer** = mindestens das 3-Fache.
- Nach einem Treffer: die nächsten 5 Folgen nach demselben Rezept (Format, erste Sekunde, Art der Idee), mit neuem Dreh.
- 20 bis 30 Folgen ohne Treffer: dem Inhaber eine neue **Idee** vorschlagen, nicht mehr posten oder andere Uhrzeiten.
- Zahlen je Folge in `kanaele/<id>/lernen.md`, Abruf über Postiz `postAnalyticsTool`.

## 4. Veröffentlichen über Postiz, immer ohne Musik (Inhaber, 24.12.2026)
- „ich will wieder das du mit postiz anfängst ab jetzt und alles planst immer ohne musik“. Jedes fertige Video gleich in Postiz planen, Datei ohne Musik, keine Musik über Postiz anhängen, KI-Label an.
- Nur neu erstellte Videos planen, keine alten nachholen (Inhaber, 24.12.2026: „ab jz neu erstellte keine alten“).
- Vorher prüfen, ob das Video schon online oder geplant ist (`postsListTool` + öffentliche Kanalseite).

## Keine Zeit verschwenden mit
Uhrzeit, Wochentag, perfekter Länge, Pausen. Ein Hashtag im Titel schadet nicht. (Die Grenze „unter 1 Minute“ bleibt.)

## Haken vor jedem Rendern
- [ ] Bild bei 0,0 s ungewöhnlich und ohne Ton verständlich
- [ ] Auflösung nicht vorweggenommen
- [ ] passt zum Format-Satz des Kanals
- [ ] Idee neu, nicht schon in den letzten 20 Folgen
