# 🔴 Produktionsregeln für ALLE Kanäle und Sitzungen

Vom Inhaber festgelegt am 22.12.2026: „das alle sessions mit allen produktionen das auch so übernehmen für die nächsten produktionen“. Gilt ab der **nächsten** Folge jedes Kanals; fertige Videos bleiben, wie sie sind. Bei Widerspruch geht diese Datei älteren Angaben zu Einstieg und Format vor. Grundlage: `wissen/youtube-video-3098-shorts-2026-12-22.md` (Muster aus 3.098 Shorts, kein Beweis).

**Erweitert am 25.12.2026** um §5–§9 (Inhaber: „analysiere das und setze es um um bessere ergebnisse zu bekommen. für jede niche muss das umgesetzt werden“). Grundlage: `wissen/video-261k-in-22-stunden-2026-12-25.md`. Ab der nächsten Folge jedes Kanals. **Damit ungültig:** jede ältere Vorgabe, am Ende zum Kommentieren, Speichern oder Folgen aufzurufen (z. B. `kanaele/motivation/kanal.json` + `stil.md`, `kanaele/raetsel/kanal.json`, „Ende: … dann Folgen + Frage“ bei Brain Asks Why, „eine Frage“ am Schluss bei People Cheat Codes).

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
| Business Bruder | Du machst einen absurden Job, und er schlägt auf dich zurück. Gleiche Hauptfigur, Knet-Look. **Seit 24.12.2026 (Inhaber: „eher auch realistischere geschäfte“): bevorzugt echte Geschäfte, die man wirklich machen kann, mit recherchiertem, üblichem Preis. Absurd wird erst das, was dabei passiert.** Reine Fantasie-Jobs (Fürze, Nasebohren) nur noch ab und zu. **Aufbau (Inhaber, 24.12.2026):** (1) erster Satz mit einem schockierenden Wort, das man nicht erwartet, **und Schockwörter durch die ganze Folge** (Inhaber, 25.12.2026: „mir ist aufgefallen das diese schock wörter nicht mehr benutzt werden wie gefickt oder scheiße“): Richtwert 3–5 je Folge (scheiße, verfickt, Arsch …), eins im ersten Satz, eins bei der Wendung, eins kurz vor Schluss, auch das Du flucht. Nicht in Titel, Vorschaubild oder Beschreibung, keine Beleidigung von Gruppen, (2) rund die Hälfte der Folge das echte Geschäft, **nur die positiven Seiten** (Inhaber, 24.12.2026: „nur die positiven sachen erwähnen also nicht das es 2000€ pro klo kostet“): wer zahlt, wie viel kommt rein, warum brauchen es alle; keine Anschaffungskosten, Ausgaben oder Nachteile. Einnahmen bleiben recherchiert und als „Beispiel“ markiert, kein Gewinn- oder Einkommensversprechen, (3) erst dann das absurde, lustige Ende. |
| Surreal-Kino (neu, Pilot wartet auf Freigabe) | Dex verliert nachts eine Kleinigkeit, klettert hinterher und landet in der Welt, in der sie jetzt lebt. Fotorealistisch-grotesk, trockener Dialog, keine Musik. |
| andere Kanäle | vom Inhaber freigegebener Stil des Kanals bleibt, Format-Satz ergänzen |

## 3. 20 Folgen, dann urteilen
- Vor 20 Folgen im gleichen Format weder Look noch Format wechseln, außer der Inhaber will es.
- **Normalwert** = Median der letzten 20 Folgen des Kanals. **Treffer** = mindestens das 3-Fache.
- Nach einem Treffer: die nächsten 5 Folgen nach demselben Rezept (Format, erste Sekunde, Art der Idee), mit neuem Dreh. **Trifft davon noch eine, 10 weitere Varianten** (Tipp vom Inhaber, 25.12.2026).
- **Jeden Treffer zerlegen** und in `kanaele/<id>/lernen.md` festhalten: Was war der erste Satz? Wie lang? Wo kam die Wendung? Wie war das Ende?
- Ein paar schwache Folgen hintereinander sind normal und kein Grund, alles zu ändern. Lieber die nächste Folge machen als eine dreimal überdenken. Die Prüfung vor dem Hochladen bleibt trotzdem Pflicht.
- 20 bis 30 Folgen ohne Treffer: dem Inhaber eine neue **Idee** vorschlagen, nicht mehr posten oder andere Uhrzeiten.
- Zahlen je Folge in `kanaele/<id>/lernen.md`, Abruf über Postiz `postAnalyticsTool`.

## 4. Veröffentlichen über Postiz, immer ohne Musik (Inhaber, 24.12.2026)
- „ich will wieder das du mit postiz anfängst ab jetzt und alles planst immer ohne musik“. Jedes fertige Video gleich in Postiz planen, Datei ohne Musik, keine Musik über Postiz anhängen, KI-Label an.
- Nur neu erstellte Videos planen, keine alten nachholen (Inhaber, 24.12.2026: „ab jz neu erstellte keine alten“).
- Vorher prüfen, ob das Video schon online oder geplant ist (`postsListTool` + öffentliche Kanalseite).

## 5. Bild 0 = der Moment, in dem es schiefgeht
- Schärfer als §1: Das erste Bild zeigt nicht den Moment **davor** (Tür geht auf, jemand lächelt), sondern den Schaden selbst. In der Vorlage kam das Schlimme eine Sekunde zu spät, und nach zwei Sekunden waren 30 Prozentpunkte der Zuschauer weg.
- Das Gesicht zeigt den Schmerz: Panik, Ekel, Schreck. Kein freundliches Lächeln in Bild 0.

## 6. Der erste Satz handelt vom Zuschauer
- „Du/you“ steht im ersten Satz und beschreibt etwas, das er kennt oder am eigenen Körper spürt. Kein Eigenname, den niemand kennt, kein Thema, keine Überschrift.
- Feste Figuren (Phil, das Gehirn) sind in Bild 0 zu sehen, ihr **Name** kommt frühestens in Satz 2.

## 7. Nichts steht still, und Schluss ist, wenn die Geschichte endet
- **Jeder Satz bekommt eine eigene Einstellung, in der etwas passiert.** Vor dem Bauen eine Tabelle schreiben: Satz → Einstellung → was bewegt sich. Bleibt die dritte Spalte leer, fehlt eine Idee.
- **Sätze, die nur erklären, fliegen raus.** Eine nötige Erklärung wird gespielt, nicht gesagt.
- **🔴 Sekunde 3 bis 10 ist unser größtes Loch (eigene Kurven, 25.12.2026):** Oma verliert dort 27, Klo-Verleih 33 Punkte, mehr als im ganzen Mittelteil. Nach dem Hook **nicht von vorn erklären**. Stattdessen: bei Sekunde 4 ein **zweiter Knall** (es wird schlimmer, noch ekliger, noch teurer), keine Einstellung über 2,5 s, niemand steht nur herum, keine neuen Namen, kein Neupreis. Das Geschäft wird erklärt, **während** etwas passiert.
- **Kein Aufruf am Ende.** Kein „Schreib's drunter“, kein „Follow for more“, kein Schild „COMMENT“. Die Frage steht nur in der Beschreibung (Rätsel: die Denkfrage vor dem Countdown bleibt, sie ist das Rätsel).
- Beleg aus unseren Kurven: Beim Wort „Schreib's drunter“ gehen bei Oma zwei Drittel der Verbliebenen, beim Klo-Verleih fast ein Drittel. Davor war die Kurve flach.
- Der letzte Satz gehört zur Geschichte. Das offene Ende bei Business Bruder bleibt: Schnitt direkt vor der Antwort, ohne danach noch etwas zu sagen.
- **Richtwert 40–50 s** statt „so lang wie erlaubt“ (Obergrenze bleibt 58 s). Unsere Zuschauer blieben zuletzt im Schnitt rund 34 s: Bei 65 s ist das die Hälfte, bei 45 s wären es drei Viertel.
- **Kurz-Test (Tipp vom Inhaber, 25.12.2026):** Von den nächsten 4 Folgen je Kanal **2 mit 25–35 s** und 2 mit 40–50 s. Kurz heißt: ein Knall, ein Geschäft bzw. eine Idee, eine Wendung, aus. Danach zuerst **Aufrufe** und „Geblieben“ vergleichen. „Ø angesehen in Prozent“ ist bei kurzen Videos immer höher und beweist allein nichts. Rätsel mit Countdown nur, wenn die Denkzeit reicht.
- **Grund zum Bleiben:** Spätestens bei Sekunde 5 steht eine Frage im Raum, deren Antwort erst am Ende kommt (oder kurz davor abgeschnitten wird).

## 8. Eine Themen-Spur je Kanal: Dinge, die der Zuschauer selbst schon erlebt hat
Wer eine Folge mag, muss auch die nächste mögen. Test vor jedem Thema: **Ist mir das selbst schon passiert, oder könnte es heute Abend passieren?** Dazu, wo es passt: ein Fehler, den fast jeder macht. Die Spuren sind Vorschläge und gelten, bis der Inhaber etwas anderes sagt.

| Kanal | Spur in einem Satz | Erster Satz + Bild 0 (Muster) | Schluss | Nächste Ideen (vor dem Skript prüfen und belegen) |
|---|---|---|---|---|
| **Business Bruder** | Du verdienst Geld mit dem, was anderen gerade peinlich, eklig oder zu viel ist | „In deinem Abfluss wohnt was. Und einer kriegt X Euro dafür.“ · haariges Monster klettert aus der Dusche | Schnitt vor der Antwort, letzter Satz ist Teil der Szene („Drei! Zwei!“) | Rohrreiniger · Hundekot-Abholdienst · Bettwanzen-Spürhund |
| **People Cheat Codes** | Der kleine Satz, mit dem du dich gerade selbst blamierst | „You just said sorry to a chair.“ · Figur verbeugt sich vor einem Stuhl, alle starren | die neue Reaktion klappt, Pointe, aus | zu oft „sorry“ sagen · zu schnell zurückschreiben · Namen sofort vergessen |
| **Brain Asks Why** | Das Seltsame, das dein Körper heute schon gemacht hat | „Your brain is playing that song again. You hate that song.“ · Gehirn mit Megafon im Schlafzimmer | das Gehirn hat das letzte Wort | Ohrwurm · eigene Stimme auf Aufnahmen · Schrumpelfinger |
| **OneMinuteRiddle** | Du bist der Einzige, der Phil noch rausholen kann | „You have one guess. Then the bear gets him.“ · Phil kopfüber im Kamin | Lösung, Phils Fehler, zurück ins erste Bild | nur Notlagen mit Alltagsdingen (Aufzug, Waschmaschine, Kühlschrank) |
| **Rise Again Club** | Der Moment, in dem du dich heute selbst reingelegt hast | „You opened your phone for one second. It's 2 a.m.“ · Bett versinkt im Bildschirm | ein starker Satz, aus | Wecker auf Schlummern · „ab Montag“ · Geld weg drei Tage nach dem Lohn |
| **Bars But Literal** | Die Zeile, die du mitsingst, ohne zu merken, was sie sagt | Bild 0 = die Zeile schon wörtlich passiert | letzte Zeile wörtlich, aus | Rechtsregeln des Kanals gelten weiter |
| **Düstere Fakten** | Das Unheimliche an Dingen, die du zu Hause hast oder heute anfasst | „You just woke up in …“-Lage, eigene Formulierung | letzter Fakt sitzt, aus | keine Gewalt, keine erfundenen Fakten |
| **Körper-Phänomene · Psychotricks · Gesetze · Fabrik · Tiere · True Crime · Wahre Storys** (noch nicht gestartet) | erst die Spur in einem Satz festlegen, dann Folge 1 | „Du …“ + das, was gerade schiefgeht | Geschichte zu Ende, aus | Gesundheit: keine Diagnose, kein Heilversprechen |

## 9. Zwei Zahlen je Folge, sonst ist alles geraten
1. **Angesehen statt weggewischt** (YouTube Studio → Video → Reichweite) = die erste Sekunde. In der Vorlage: 75 % → 26.000 Aufrufe, 67 % → 10.000, 63 % → 1.200.
2. **Durchschnittlich angesehen in Prozent** = der Rest des Videos. In der Vorlage kamen alle 5 Videos ab 79 % über 3.000 Aufrufe, von 11 darunter nur 2. Unser Ziel: **75 % und mehr**. Unser Stand (Tageswerte 18.–22.12.): Business Bruder rund 52 %, Rise Again Club rund 53 %.
- **Business Bruder je Video** (`wissen/eigene-zahlen-2026-12-25.md`): Kaugummi 56 % geblieben / 44 % angesehen · Oma 61 / 56 · **Klo-Verleih 66 / 73 = Bestwert und Vorlage** (echtes Geschäft, Schockwort im ersten Satz). Nächstes Ziel: **70 / 80**.
- Zahl 1 niedrig → Bild 0 und erster Satz ändern. Zahl 2 niedrig → kürzen, Stillstand und Erklärsätze raus. Beides gut, trotzdem wenig Aufrufe → anderes Thema in der Spur.
- Eintragen in `kanaele/<id>/lernen.md`. Postiz liefert nur Aufrufe, Likes und Kommentare je Video, Zahl 1 kommt nur aus YouTube Studio (Bildschirmfoto vom Inhaber).
- **Das sind Muster aus 16 Videos eines einzigen Kanals mit einem großen Treffer, kein Gesetz.** Deshalb nach 20 Folgen urteilen (§3).

## Keine Zeit verschwenden mit
Uhrzeit, Wochentag, Pausen. Ein Hashtag im Titel schadet nicht. (Die Grenze „unter 1 Minute“ bleibt.)

## Haken vor jedem Rendern
- [ ] Bild bei 0,0 s ungewöhnlich und ohne Ton verständlich
- [ ] Auflösung nicht vorweggenommen
- [ ] passt zum Format-Satz des Kanals
- [ ] Idee neu, nicht schon in den letzten 20 Folgen
- [ ] Bild 0 zeigt das, was schiefgeht, nicht den Moment davor
- [ ] „Du/you“ im ersten Satz, kein unbekannter Name
- [ ] Tabelle Satz → Einstellung → Bewegung ist lückenlos, kein reiner Erklärsatz
- [ ] Thema liegt in der Spur des Kanals
- [ ] Zweiter Knall bei Sekunde 4, zwischen 3 und 10 s keine Einstellung über 2,5 s

## Haken nach jedem Rendern
- [ ] `python3 pipeline/shorts_check.py <ausgabe-ordner> <video.mp4>` ohne ❌ (kostet keine Credits); `<name>_check.jpg` selbst ansehen
- [ ] Kein Aufruf am Ende, weder gesprochen noch als Schild; Frage steht in der Beschreibung
