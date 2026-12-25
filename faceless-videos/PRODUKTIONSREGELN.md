# 🔴 Produktionsregeln für ALLE Kanäle und Sitzungen

Vom Inhaber festgelegt am 22.12.2026: „das alle sessions mit allen produktionen das auch so übernehmen für die nächsten produktionen“. Gilt ab der **nächsten** Folge jedes Kanals; fertige Videos bleiben, wie sie sind. Bei Widerspruch geht diese Datei älteren Angaben zu Einstieg und Format vor. Grundlage: `wissen/youtube-video-3098-shorts-2026-12-22.md` (Muster aus 3.098 Shorts, kein Beweis).

**Erweitert am 25.12.2026** um §5–§9 (Inhaber: „analysiere das und setze es um um bessere ergebnisse zu bekommen. für jede niche muss das umgesetzt werden“). Grundlage: `wissen/video-261k-in-22-stunden-2026-12-25.md`. Ab der nächsten Folge jedes Kanals. **Damit ungültig:** jede ältere Vorgabe, am Ende zum Kommentieren, Speichern oder Folgen aufzurufen (z. B. `kanaele/motivation/kanal.json` + `stil.md`, `kanaele/raetsel/kanal.json`, „Ende: … dann Folgen + Frage“ bei Brain Asks Why, „eine Frage“ am Schluss bei People Cheat Codes).

## 🔴🔴 0. Einstiegs-Sperre (Inhaber, 25.12.2026 abends: „wir müssen drastische regeln aufstellen damit sowas nicht passiert“)
Anlass: 043 Hundehaufen, **nur 36,4 % geblieben** (nach rund 3 Stunden). Klo-Verleih hatte 65,7 %. **Ohne bestandene Sperre wird nichts gerendert und nichts geplant, der Platz bleibt lieber leer.** §0 geht allen anderen Abschnitten vor.

1. **Drei verschiedene Einstiege je Folge**, jeder mit eigenem Bild und eigenem Satz (nicht dreimal dasselbe Bild mit anderen Worten). Erst Standbilder bei 0 / 0,4 / 0,8 / 1,2 / 1,7 s, dann entscheiden, dann erst die Folge bauen.
2. **In der ersten halben Sekunde passiert etwas:** kippt, platzt, fliegt, kracht, wird gerieben. Mindestens **25 % der Bildfläche** ändern sich zwischen 0,0 und 0,5 s (`shorts_check.py` prüft das). Klo-Verleih 53, Hundehaufen 13. Eine Figur, die schon feststeckt und nur zappelt, ist ein Standbild.
3. **Ekel allein zählt nicht.** Es braucht etwas völlig Falsches: ein normales Ding am falschen Ort. Oma im Automaten, Fuß über den Nudeln, Klo kippt mit Mensch drin. Probe: Ekel wegdenken. Bleibt nichts Verrücktes übrig → neuer Einstieg.
   Am besten lief bei 044 die **Verwechslung**: Jemand freut sich riesig über etwas, und der Zuschauer sieht, was es wirklich ist (Koch schwärmt vom „Parmesan“, auf dem Eimer steht HORNHAUT).
4. **Der Satz beschreibt nicht das Bild, er macht eine Frage auf.** „Fremde Leute scheißen. Und du kassierst!“ → wieso denn das? „Du steckst in Hundescheiße!“ → sehe ich doch, weiter.
5. **Blindtest bestehen** (Business Bruder): `python3 -I pipeline/hook_test.py <bildstreifen.jpg|video> "<erster Satz>" …`. Jeder Einstieg tritt gegen Oma, Klo und Hundehaufen an. **Dreimal laufen lassen, der Schnitt entscheidet** (ein einzelner Lauf täuscht: derselbe Einstieg von 044 lag bei 44, 43, 32, 36 und 33). Schwelle: Schnitt aus Oma und Klo minus 3, und über dem Haufen. ❌ = nicht bauen, Schwelle nicht nachträglich verschieben. Andere Kanäle: erst eigene Videos mit bekannter Bleibequote als Maßstab hinterlegen, bis dahin gelten 1–4 und 6.
6. **Nie zweimal hintereinander dieselbe Masche.** 042, 043 und 044 waren dreimal „eklige Sache an der Figur“. Höchstens jede dritte Folge lebt von Ekel.
7. **Notbremse nach dem Posten** (Bildschirmfoto vom Inhaber, am besten nach einem Tag): **unter 50 %** → alle geplanten Folgen mit gleicher Machart prüfen und den Einstieg neu bauen. 50–60 % → nächster Einstieg muss deutlich anders sein. Ab 60 % → Machart behalten. Ziel 70 %. **Zwei Folgen hintereinander unter 50 %** → nichts Neues planen, dem Inhaber zuerst eine andere Richtung vorschlagen.

**Wie sicher ist das?** Der Vergleich beruht auf vier eigenen Videos mit bekannter Quote. Bewegung allein erklärt es nicht: Oma hatte nur 16 % und trotzdem 60,8 % geblieben, weil die Idee so absurd ist. Der Blindtest schwankt: Zuerst lag der Haufen klar hinten, in einzelnen späteren Läufen aber vor dem Klo. Er sortiert schwache Einstiege aus, sagt aber keine Quote voraus. Schwellen nach 10 Folgen mit echten Zahlen nachstellen.
**Eigener Fehler:** §5 („Bild 0 zeigt den Schaden“) wurde als fertiger Zustand gebaut. Der Schaden muss aber **gerade passieren**.

## 🔴🔴 0b. Skript-Sperre (Inhaber, 25.12.2026 spätabends: „nicht nur die visuals müssen gut sein sondern auch das script“)
Der Einstieg holt die Leute, das Skript hält sie. **Erst wenn das Skript besteht, werden Stimmen aufgenommen und Szenen gebaut.**

1. **Drei Fassungen, nicht eine:** gleiche Idee, anderer Verlauf oder anderer Schluss. Die beste nehmen, gute Zeilen der anderen einbauen.
2. **Laut vorlesen wie einem Freund.** Klingt ein Satz nach Werbung, Lexikon oder KI, neu schreiben. Höchstens 12 Wörter je Satz, ein Gedanke je Satz.
3. **„Deshalb“ oder „aber“, nie „und dann“:** Jeder Satz folgt aus dem vorigen oder dreht ihn um. Kann man zwei Sätze vertauschen, ohne dass es auffällt, ist einer zu viel.
4. **Jeder Satz macht genau eins davon:** Neues verraten, Lacher, Wende. Tut er nichts davon, fliegt er raus (044: „Jeder Mensch hat zwei davon“).
5. **Steigern:** Jede Stufe ist verrückter als die letzte. Der größte Lacher liegt im letzten Drittel, nicht in der Mitte.
6. **Der letzte Satz ist eine Pointe, kein Ausklang.** Stammeln, Schreien oder Schwarzbild allein reicht nicht. Eine Figur sagt etwas Unerwartetes, danach sofort Schnitt. Eine Frage bleibt offen.
7. **Figuren reden wie Menschen mit eigenem Willen:** Opa ist stolz auf seinen Fuß, der Koch verliebt in den „Parmesan“. Lustig wird es, weil sie es ernst meinen.
8. **Test:** `python3 pipeline/skript_test.py skripte/<folge>/skript.md` (Business Bruder, nur Text, kostenlos, rund 1 Minute). Zweimal laufen lassen (die Noten schwanken). Sätze, die **in beiden Läufen** mindestens ein Drittel streicht, fliegen raus oder werden neu geschrieben. Ausnahme nur mit Begründung im Skript, etwa wenn der Satz eine spätere Pointe vorbereitet. Mindestens drei verschiedene Sätze mit 😂, davon einer im letzten Drittel mit mindestens der Hälfte der Zuschauer. „Unklar“ muss leer sein. Andere Kanäle: 1–6 gelten genauso, statt „Lacher“ gilt die Reaktion des Kanals (Gänsehaut, Aha, Rätseln).

**Grenzen des Tests:** Den Hundehaufen (nur 36,4 % geblieben) bewertet er gut. Er prüft also nur das Skript, nicht den Einstieg, und seine Noten zwischen zwei Videos sagen wenig. Brauchbar ist, **welche Sätze** gestrichen oder belacht werden. Der letzte Satz bekommt beim „Sog“ immer eine schlechte Note, weil danach nichts mehr kommt: nur auf die Lacher schauen. Vorschläge der Testzuschauer nach „noch ekliger“ ignorieren (§0 Nr. 3).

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

## 5. Bild 0 = der Moment, in dem es schiefgeht (gerade jetzt, nicht schon vorbei, siehe §0)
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
- [ ] **§0 bestanden:** drei Einstiege verglichen, es passiert sofort etwas, nicht nur Ekel, Satz macht eine Frage auf, Blindtest ✅, andere Masche als letzte Folge
- [ ] **§0b bestanden:** drei Fassungen verglichen, jeder Satz bringt Neues, Lacher oder Wende, Pointe im letzten Satz, Skript-Test ausgewertet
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
