# 🔴 Produktionsregeln für ALLE Kanäle und Sitzungen

Vom Inhaber festgelegt am 22.12.2026: „das alle sessions mit allen produktionen das auch so übernehmen für die nächsten produktionen“. Gilt ab der **nächsten** Folge jedes Kanals; fertige Videos bleiben, wie sie sind. Bei Widerspruch geht diese Datei älteren Angaben zu Einstieg und Format vor. Grundlage: `wissen/youtube-video-3098-shorts-2026-12-22.md` (Muster aus 3.098 Shorts, kein Beweis).

**Erweitert am 25.12.2026** um §5–§9 (Inhaber: „analysiere das und setze es um um bessere ergebnisse zu bekommen. für jede niche muss das umgesetzt werden“). Grundlage: `wissen/video-261k-in-22-stunden-2026-12-25.md`. Ab der nächsten Folge jedes Kanals. **Damit ungültig:** jede ältere Vorgabe, am Ende zum Kommentieren, Speichern oder Folgen aufzurufen (z. B. `kanaele/motivation/kanal.json` + `stil.md`, `kanaele/raetsel/kanal.json`, „Ende: … dann Folgen + Frage“ bei Brain Asks Why, „eine Frage“ am Schluss bei People Cheat Codes).

## 🟢🟢 00. Klar und ruhig (Inhaber, 26.12.2026) – geht ALLEN anderen Abschnitten vor
Wortlaut: „es ist alles irgendwie so unklar und undeutlich was da überhaupt passiert. geh das ruhiger und klarer an. es muss nicht verrückt und überstimulierend sein damit leute dran bleiben.“ Grundlage: `wissen/klar-und-ruhig-2026-12-26.md`. Die Leute bleiben, weil sie **verstehen, was passiert, und wissen wollen, wie es ausgeht**, nicht weil es wackelt.

1. **Von vorn nach hinten erzählen.** Kein Einstieg aus der Mitte der Geschichte mit Rücksprung. Das erste Bild ist der Anfang der Geschichte und trotzdem ungewöhnlich („Das sieht aus wie Parmesan. Aber du raspelst gerade Opas Fuß!“). Ruhig heißt nicht langweilig: Der Einstieg muss weiter `hook_test.py` bestehen („Du kriegst 35 Euro, wenn du diesen Scheißfuß anfasst.“ war klar, fiel aber mit 19 durch; der Parmesan-Satz bekam 46, 56 und 62).
2. **Ein Erzähler trägt die Geschichte.** Andere Figuren sagen nur dann einen Satz, wenn sie groß im Bild sind und der Satz die Geschichte weiterbringt.
3. **Ein Satz = ein Bild = eine Handlung.** Man sieht genau das, was gerade gesagt wird. Ein Gegenstand steht im Mittelpunkt, nichts verdeckt Gesicht oder Gegenstand.
4. **2 bis 4 s je Einstellung**, höchstens rund 20 Einstellungen in 45 s. Am selben Ort bleibt die Aufstellung gleich (wer links steht, bleibt links). Höchstens 3 bis 4 Orte.
5. **Wer oder was später wichtig wird, ist vorher zu sehen** (Opa sitzt schon am Nebentisch, bevor er spricht; „linker Fuß“, bevor der rechte kommt).
6. **Kein Dauerfeuer:** kein Wackeln, kein Weißblitz, kein Zoom-Ruck, kein Flockenregen und Fliegenschwarm über dem Bild, höchstens zwei leise Geräusche je Einstellung. Bewegt wird nur, was die Handlung zeigt.
7. **Wenig Text im Bild:** Untertitel in ganzen Satzteilen (bis 5 Wörter), ein Schild nur für Zahlen. Geld wird in der Szene gezeigt (Opa bezahlt), nicht auf einer Rechentafel.
8. (Business Bruder: es gilt §00c) **Rund 100 Wörter in 40–45 s**, natürliches Sprechtempo, kurze Pause nach jedem Satz. Einfache Wörter, „aber“ und „deshalb“ statt „und dann“.
9. **Eine überraschende Wendung am Schluss reicht.** Sie muss aus dem folgen, was man gesehen hat.
10. **Prüfung:** `python3 -I pipeline/klar_test.py <video.mp4>` (kostenlos, rund 1 Minute). Die Nacherzählung muss mit und ohne Ton stimmen, „klar“ mindestens 8, „überreizt“ höchstens 5. Zum Vergleich: alte 044 (v4) klar 7,7 und überreizt 7,3, ohne Ton 6,0 und 8,0. Danach selbst den Bilderbogen ansehen: Erklärt jedes Bild sich allein?

**🔴🔴 Geschichte zuerst, Pflicht bei Business Bruder ab 28.12. (Inhaber zu 045: „die geschichte ist scheiße und macht kein sinne“), ersetzt die Bauanleitung „Aber → Also“ weiter unten:** Format **„Missgeschick wird Firma“** aus `wissen/geschichten-recherche-2026-12-27.md`: Du baust Mist, den jeder kennt, und die Uhr läuft → erster Rettungsversuch macht es schlimmer → echte Lösung = echtes Geschäft → jemand sieht es und zahlt → komisches Fundstück → Pointe, die auf den Anfang zurückgreift. **Prüffrage je Satz: Könnte das wirklich passieren?** Unmögliches (Opa stemmt Autos) fliegt raus. Muster: 047, 048.

**🔴 Neu nach 045 (27.12., 42,4 % geblieben trotz ✅ im Blindtest), Pflicht bei Business Bruder für die nächsten drei Folgen:** Satz 1 ist das Missgeschick (siehe oben), nichts Unmögliches. Im ersten Bild füllt **eine** Figur oder **ein** Gegenstand mindestens die halbe Bildhöhe, höchstens eine zweite Figur, kein Schild daneben. Kein Satzbau „Du vermietest deine/n … Als …“ mehr. Ein bestandener Blindtest ist nur eine Mindesthürde, kein Beweis.

**Gemessen an 045 (27.12.), Hinweis für alle:** „Überreizt“ sank ohne Ton von 8 auf 4, ohne dass Text oder Tempo geändert wurden. Vier Mittel: die Hauptfigur in jedem frühen Bild zeigen, einen neuen Ort zusammen mit dem alten in einem Bild zeigen, Dinge einzeln ankommen lassen, und nur das Wichtige bunt machen, den Rest hell. Bei leerem Schnell-Modell `klar_test.py` je Aufruf nur mit einem Video starten.

**Test ab der nächsten Folge (Nischen-Vergleich 26.12., `wissen/nischen-vergleich-2026-12-26.md`), Pflicht nur bei Business Bruder:** Kette „Aber → Also“ mit 4 bis 5 Schritten, ein Ziel, höchstens 2 Orte, eigener fester Schlusssatz mit Rückgriff auf Satz 1, 2,6 bis 2,8 Wörter je Sekunde (statt Punkt 8) bei ruhigem Bild. Drei Folgen so bauen, dann mit Klo-Verleih und 044 vergleichen.

**Was aus §0 bis §9 dadurch wegfällt:** Pflicht zu 25 % Bewegung in der ersten halben Sekunde, „zweiter Knall bei Sekunde 4“, Höchstdauer 2,5 s zwischen Sekunde 3 und 10, „jeder Satz ein neuer Knall“, „Bild 0 muss der Schaden sein“, „verrücktestes Bild“ um jeden Preis. **Was bleibt:** Du im ersten Satz, der erste Satz macht neugierig, kein Aufruf am Ende, unter 1 Minute, Schockwörter bei Business Bruder, eine feste Figur, 20 Folgen, dann urteilen.
**Ehrlich:** Ob ruhiger bei uns wirklich mehr Leute hält, zeigen erst die Quoten. 044 v6 ist die erste ruhige Folge, danach mit Klo-Verleih (65,7 %) und Hundehaufen (36,4 %) vergleichen.

## 🔴 00b. Rund 1 Minute (50 bis 59 Sekunden), erst testen, dann hochladen (29.12.2026 abends, gilt bei Business Bruder)
Inhaber, 29.12.2026: „die 2 Minuten waren keine gute Idee das video hat garkein views bekommen. teste das nächste video vor dem upload“. **Die Vorgabe „mindestens 2 Minuten“ vom selben Tag ist damit zurückgenommen**, ebenso die offene Frage nach einer eigenen Hürde für lange Folgen. Andere Kanäle: nichts ändert sich.
- **Länge rund 1 Minute: 50 bis 59 Sekunden** (Inhaber, 30.12.2026: „kannst die videos 1 minute lang machen“). Unter 60 bleiben, dann lässt sich in der App noch ein Sound unterlegen. Mehr Geschichte, nicht mehr Erklärung: Trägt eine Idee keine 50 Sekunden, lieber kürzer als aufgefüllt. 1 Video am Tag, 12:00 Uhr. 051 (37 s) war schon fertig getestet und bleibt so.
- **🔴 Keine Ausnahme von den Prüfungen, auch nicht auf eigene Empfehlung.** Vor dem Hochladen müssen alle bestanden sein: Einstieg (§0, drei Läufe), Skript (§0b, zwei Läufe), Klarheit (klar ≥ 8, überreizt ≤ 5, mit und ohne Ton, zwei Läufe), Technik (`endpruefung.sh`), Spracherkennung, Kontaktbogen selbst angesehen. Fällt etwas durch: nachbessern und neu testen, sonst bleibt der Platz leer.
  Anlass: 050 „Oma klaut dein Klo“ (2:08 min) wurde trotz nicht bestandenem Klarheits-Test (7,25 / 6,75) auf Empfehlung von Claude gepostet. Nach 1,5 Stunden 30 Aufrufe, gleich alte Folgen hatten 545 und 598.
- **Oma-Stimme ist seit 30.12.2026 „Lisa“ (`p2Wol3C7j3rHbfOrbL18`)**, vom Inhaber aus fünf Hörproben gewählt (Nr. 4). „Barbel“ (`2u6kiLUHZQyWv9FSjahn`) nicht mehr benutzen, auch nicht beim Kopieren alter `stimmen.py` (047 bis 050 enthalten sie noch). Oma-Folgen sind damit wieder erlaubt.
- **Bleibt aus dem Wutraum-Rezept:** Figuren reden selbst, groß im Bild, mit eigenem Ausbruch. Satz 1 ist eine verrückte Tat, die dir passiert, mit offener Frage. Die Pointe hat einen Grund, den man gesehen hat. Ein Satz = ein Bild, wenige Orte, wenige Figuren.

## 🔴🔴 00c. Schnell reden, einfach reden (Inhaber, 31.12.2026, gilt bei Business Bruder)
Inhaber zu 052: „es wird doch viel zu langsam geredet mit zu vielen pausen. versuch auch leichteres deutsch zu sprechen als würdest du etwas für dumme erklären“. **Ersetzt für diesen Kanal §00 Punkt 8 und die 2,6 bis 2,8 Wörter je Sekunde.** Das Bild bleibt ruhig, nur die Stimme wird schneller.
Gemessen: 052 hatte 163 Wörter/min, 19 % Stille und 24 Pausen über 0,2 s. Erfolgreiche Shorts aus unseren Analysen: 207 bis 264 Wörter/min, fast ohne Pausen.
- **Tempo rund 200 bis 220 Wörter/min**, für 50 bis 59 s also rund 175 bis 200 Wörter. Trägt die Geschichte das nicht, lieber kürzer als aufgefüllt (dann gern 45 s).
- **Pausen 0,12 s**, auch zwischen den Zeilen. Eine einzige Pause bis 0,3 s darf vor der Schluss-Pointe stehen. Stille höchstens 8 %.
- **Werkzeug `pipeline/straff.py`:** `straff(roh.mp3, t00.wav, .12, 1.18)` statt des alten `silenceremove` in `stimmen.py` (das ließ Atempausen bis 0,55 s stehen), danach `python3 pipeline/straff.py messen <datei>`. Aufnahme mit `[speaking fast]`, nie `[slowly]`.
- **Leichtes Deutsch, als erklärst du es einem Kind:** höchstens 8 Wörter je Satz, eine Sache je Satz, Wörter, die ein Zehnjähriger benutzt. Sagen, was passiert: „bringt dir ihren Mann“ statt „lagert ihren Mann bei dir ein“, „Garage ist voll“ statt „passt nur einer“, „kommen vier Frauen“ statt „spricht sich rum, stehen in der Einfahrt“. Keine Fachwörter, keine Bilder um die Ecke, kein „dabei“, „sogar“, „dröhnt“, „Sackkarre“.
- **Probe:** Jeden Satz einzeln lesen. Muss man ihn zweimal lesen, neu schreiben.

## 🔴🔴 0. Einstiegs-Sperre (Inhaber, 25.12.2026 abends: „wir müssen drastische regeln aufstellen damit sowas nicht passiert“)
Anlass: 043 Hundehaufen, **nur 36,4 % geblieben** (nach rund 3 Stunden). Klo-Verleih hatte 65,7 %. **Ohne bestandene Sperre wird nichts gerendert und nichts geplant, der Platz bleibt lieber leer.** §00 geht vor.

1. **Drei verschiedene Einstiege je Folge**, jeder mit eigenem Bild und eigenem Satz (nicht dreimal dasselbe Bild mit anderen Worten). Erst Standbilder bei 0 / 0,4 / 0,8 / 1,2 / 1,7 s, dann entscheiden, dann erst die Folge bauen.
2. **Im ersten Bild läuft schon eine erkennbare Handlung** (jemand streckt den Finger nach dem Fuß aus). Kein Mindestwert für Bewegung mehr (26.12.2026, siehe §00).
3. **Ekel allein zählt nicht.** Es braucht etwas völlig Falsches: ein normales Ding am falschen Ort. Oma im Automaten, Fuß über den Nudeln, Klo kippt mit Mensch drin. Probe: Ekel wegdenken. Bleibt nichts Verrücktes übrig → neuer Einstieg.
   Am besten lief bei 044 die **Verwechslung**: Jemand freut sich riesig über etwas, und der Zuschauer sieht, was es wirklich ist (Koch schwärmt vom „Parmesan“, auf dem Eimer steht HORNHAUT).
4. **Der Satz beschreibt nicht das Bild, er macht eine Frage auf.** „Fremde Leute scheißen. Und du kassierst!“ → wieso denn das? „Du steckst in Hundescheiße!“ → sehe ich doch, weiter.
5. **Blindtest bestehen** (Business Bruder): `python3 -I pipeline/hook_test.py <bildstreifen.jpg|video> "<erster Satz>" …`. Jeder Einstieg tritt gegen Oma, Klo und Hundehaufen an. **Dreimal laufen lassen, der Schnitt entscheidet** (ein einzelner Lauf täuscht: derselbe Einstieg von 044 lag bei 44, 43, 32, 36 und 33). Schwelle: Schnitt aus Oma und Klo minus 3, und über dem Haufen. ❌ = nicht bauen, Schwelle nicht nachträglich verschieben. Andere Kanäle: erst eigene Videos mit bekannter Bleibequote als Maßstab hinterlegen, bis dahin gelten 1–4 und 6.
   **Gemini-Kontingent (26.12.2026):** kostenlos am Tag 20 Anfragen (flash) und 500 (flash-lite), **für alle Kanäle zusammen**, neu ab 9 Uhr deutscher Zeit. Ein Einstieg kostet 12, ein Skript-Test 6, ein Klarheits-Test 4 je Video. Höchstens 12 Einstiegs-Läufe je Kanal und Tag. Leere Modelle überspringt `hook_test.py` selbst.
   **Was bei 045 trug:** „Mensch als Ding“, passend zum echten Geschäft (Opa als Parkhaus). Ein absurdes Bild ohne Geschäftssinn (Auto in Papas Bett) fiel fünfmal durch („null Sinn“).
6. **Nie zweimal hintereinander dieselbe Masche.** 042, 043 und 044 waren dreimal „eklige Sache an der Figur“. Höchstens jede dritte Folge lebt von Ekel.
7. **Notbremse nach dem Posten** (Bildschirmfoto vom Inhaber, am besten nach einem Tag): **unter 50 %** → alle geplanten Folgen mit gleicher Machart prüfen und den Einstieg neu bauen. 50–60 % → nächster Einstieg muss deutlich anders sein. Ab 60 % → Machart behalten. Ziel 70 %. **Zwei Folgen hintereinander unter 50 %** → nichts Neues planen, dem Inhaber zuerst eine andere Richtung vorschlagen.

**Wie sicher ist das?** Der Vergleich beruht auf vier eigenen Videos mit bekannter Quote. Bewegung allein erklärt es nicht: Oma hatte nur 16 % und trotzdem 60,8 % geblieben, weil die Idee so absurd ist. Der Blindtest schwankt: Zuerst lag der Haufen klar hinten, in einzelnen späteren Läufen aber vor dem Klo. Er sortiert schwache Einstiege aus, sagt aber keine Quote voraus. Schwellen nach 10 Folgen mit echten Zahlen nachstellen.
**Eigene Fehler:** (a) Die Regel „mindestens 25 % Bewegung“ und der zweite Knall haben 044 v4 unklar und überreizt gemacht (Inhaber, 26.12.2026). (b) §5 („Bild 0 zeigt den Schaden“) wurde als fertiger Zustand gebaut. Der Schaden muss aber **gerade passieren**.

## 🔴🔴 0b. Skript-Sperre (Inhaber, 25.12.2026 spätabends: „nicht nur die visuals müssen gut sein sondern auch das script“)
Der Einstieg holt die Leute, das Skript hält sie. **Erst wenn das Skript besteht, werden Stimmen aufgenommen und Szenen gebaut.**

1. **Drei Fassungen, nicht eine:** gleiche Idee, anderer Verlauf oder anderer Schluss. Die beste nehmen, gute Zeilen der anderen einbauen.
2. **Laut vorlesen wie einem Freund.** Klingt ein Satz nach Werbung, Lexikon oder KI, neu schreiben. Höchstens 12 Wörter je Satz, ein Gedanke je Satz.
3. **„Deshalb“ oder „aber“, nie „und dann“:** Jeder Satz folgt aus dem vorigen oder dreht ihn um. Kann man zwei Sätze vertauschen, ohne dass es auffällt, ist einer zu viel.
4. **Jeder Satz macht genau eins davon:** Neues verraten, Lacher, Wende. Tut er nichts davon, fliegt er raus (044: „Jeder Mensch hat zwei davon“).
5. **Steigern, aber eins nach dem anderen.** Der größte Lacher liegt im letzten Drittel, nicht in der Mitte.
6. **Der letzte Satz ist eine Pointe, kein Ausklang.** Stammeln, Schreien oder Schwarzbild allein reicht nicht. Eine Figur sagt etwas Unerwartetes, danach sofort Schnitt. Eine Frage bleibt offen.
7. **Figuren reden wie Menschen mit eigenem Willen:** Opa ist stolz auf seinen Fuß, der Koch verliebt in den „Parmesan“. Lustig wird es, weil sie es ernst meinen.
8. **Test:** `python3 pipeline/skript_test.py skripte/<folge>/skript.md` (Business Bruder, nur Text, kostenlos, rund 1 Minute). Zweimal laufen lassen (die Noten schwanken). Sätze, die **in beiden Läufen** mindestens ein Drittel streicht, fliegen raus oder werden neu geschrieben. Ausnahme nur mit Begründung im Skript, etwa wenn der Satz eine spätere Pointe vorbereitet. Mindestens drei verschiedene Sätze mit 😂, davon einer im letzten Drittel mit mindestens der Hälfte der Zuschauer. „Unklar“ muss leer sein. Andere Kanäle: 1–6 gelten genauso, statt „Lacher“ gilt die Reaktion des Kanals (Gänsehaut, Aha, Rätseln).

**Grenzen des Tests:** Den Hundehaufen (nur 36,4 % geblieben) bewertet er gut. Er prüft also nur das Skript, nicht den Einstieg, und seine Noten zwischen zwei Videos sagen wenig. Brauchbar ist, **welche Sätze** gestrichen oder belacht werden. Der letzte Satz bekommt beim „Sog“ immer eine schlechte Note, weil danach nichts mehr kommt: nur auf die Lacher schauen. Vorschläge der Testzuschauer nach „noch ekliger“ ignorieren (§0 Nr. 3).

## 1. Das erste Bild ist ungewöhnlich und sofort verständlich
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

## 5. Bild 0 = der Anfang einer Geschichte, die man weitersehen will (geändert 26.12.2026, §00 Nr. 1)
- Kein Vorgeplänkel (Tür geht auf, jemand lächelt): Das Ungewöhnliche ist sofort da. Es muss aber nicht der Schaden selbst sein und nie ein Vorgriff auf später. In der Vorlage kam das Schlimme eine Sekunde zu spät, und nach zwei Sekunden waren 30 Prozentpunkte der Zuschauer weg.
- Das Gesicht zeigt, was die Figur davon hält.

## 6. Der erste Satz handelt vom Zuschauer
- „Du/you“ steht im ersten Satz und beschreibt etwas, das er kennt oder am eigenen Körper spürt. Kein Eigenname, den niemand kennt, kein Thema, keine Überschrift.
- Feste Figuren (Phil, das Gehirn) sind in Bild 0 zu sehen, ihr **Name** kommt frühestens in Satz 2.

## 7. Jeder Satz hat sein Bild, und Schluss ist, wenn die Geschichte endet
- **Jeder Satz bekommt eine eigene Einstellung, in der etwas passiert.** Vor dem Bauen eine Tabelle schreiben: Satz → Einstellung → was bewegt sich. Bleibt die dritte Spalte leer, fehlt eine Idee.
- **Sätze, die nur erklären, fliegen raus.** Eine nötige Erklärung wird gespielt, nicht gesagt.
- **🔴 Sekunde 3 bis 10 ist unser größtes Loch (eigene Kurven, 25.12.2026):** Oma verliert dort 27, Klo-Verleih 33 Punkte, mehr als im ganzen Mittelteil. Der erste Satz muss deshalb direkt in die Geschichte führen, und bis Sekunde 10 weiß man: wer, was, wofür. Das Geschäft wird erklärt, **während** man es sieht. (Der „zweite Knall bei Sekunde 4“ und die 2,5-s-Grenze sind seit 26.12.2026 gestrichen, §00.)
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

## 9b. vidIQ entscheidet mit, nicht nur messen (Inhaber, 30.12.2026: „warum wird vid iq nicht benutzt um bessere zahlen zu bekommen“)
Gilt bei Business Bruder. Höchstens rund 20 Credits je Folge (alle Kanäle teilen sich 2.000 im Monat). Reihenfolge **vor** dem Thema:
1. **Letzte Folge auswerten** (`vidiq_channel_analytics`, 5 Credits): Angesehen = engagedViews ÷ views, Daten kommen rund 2 Tage später.
2. **Haltekurve der letzten Folge mit Daten** (`report: audience_retention`, `filters: video==ID`, 5 Credits). Umrechnen: audienceWatchRatio × Angesehen = Anteil aller Anzeigen. Vergleichswert: wie viele der Leute von Sekunde 3 sind bei Sekunde 12 noch da. Bestwerte: Wutraum 74 %, Oma-Automat 70 %, Klo 68 %. **Ziel ab 65 %.**
3. **Treffer der Woche ansehen** (`vidiq_outliers`, Shorts, `language: de`, `publishedWithin: thisMonth`, 5 Credits), vom besten verwandten den Text lesen (`vidiq_video_transcript`, 5 Credits). Nur Bauweise und Situationsart übernehmen, nie Geschichte, Figuren oder Sätze.
4. **Im Skript in einem Satz begründen**, welche Zahl zu diesem Thema und zu Satz 2 geführt hat.

**Test über die nächsten 5 Folgen (Vermutung, kein Beweis):** Satz 1 höchstens 4 Sekunden. **Satz 2 erklärt nichts**, sondern zeigt gleich die nächste Handlung oder eine Figur, die reagiert (Klo-Verleih: „Ey! Ich war noch nicht fertig!“, Wutraum: „Stirb, du Mistding!“). Verboten als Satz 2: „Das ist Opa“, „Den Job gibt’s wirklich“, „Sowas gibt’s wirklich“. Bei fast allen Folgen fällt die Kurve genau dort am steilsten. Ausreißer dagegen: Hundehaufen hatte auch eine Figur in Satz 2 und lief schlecht, Oma-Automat hielt ohne.

## Keine Zeit verschwenden mit
Uhrzeit, Wochentag, Pausen. Ein Hashtag im Titel schadet nicht. (Die Grenze „unter 1 Minute“ bleibt.)

## Haken vor jedem Rendern
- [ ] **§00 bestanden:** von vorn nach hinten, ein Erzähler, ein Satz = ein Bild, höchstens 20 Einstellungen und 4 Orte, Standbilder erklären sich allein
- [ ] **§0 bestanden:** drei Einstiege verglichen, nicht nur Ekel, Satz macht eine Frage auf, Blindtest ✅, andere Masche als letzte Folge
- [ ] **§0b bestanden:** drei Fassungen verglichen, jeder Satz bringt Neues, Lacher oder Wende, Pointe im letzten Satz, Skript-Test ausgewertet
- [ ] Bild bei 0,0 s ungewöhnlich und ohne Ton verständlich
- [ ] Auflösung nicht vorweggenommen
- [ ] passt zum Format-Satz des Kanals
- [ ] Idee neu, nicht schon in den letzten 20 Folgen
- [ ] Bild 0 ist der Anfang der Geschichte, kein Vorgriff
- [ ] „Du/you“ im ersten Satz, kein unbekannter Name
- [ ] Tabelle Satz → Einstellung → Bewegung ist lückenlos, kein reiner Erklärsatz
- [ ] Thema liegt in der Spur des Kanals

## Haken nach jedem Rendern
- [ ] `python3 -I pipeline/klar_test.py <video.mp4>`: Nacherzählung stimmt, klar ≥ 8, überreizt ≤ 5
- [ ] `python3 pipeline/shorts_check.py <ausgabe-ordner> <video.mp4>` ohne ❌ (kostet keine Credits); `<name>_check.jpg` selbst ansehen
- [ ] Kein Aufruf am Ende, weder gesprochen noch als Schild; Frage steht in der Beschreibung
