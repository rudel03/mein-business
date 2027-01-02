# Demo-Website Elektriker (Leeds, UK): Recherche und Plan

Stand 02.01.2027, zweite Fassung. Erfundener Betrieb „Ginnel Electrical“ (ginnel = Leeds-Wort für die Gasse zwischen Reihenhäusern). Im Companies House gab es am 02.01.2027 keinen Betrieb dieses Namens, nur andere Firmen mit dem Wort „Ginnel“. Die erste Fassung (Lichtschalter im Einstieg) steht im Git-Verlauf, Commit `bf4fb36`.

## 1. Der Gedanke
Wenn schon die Website nicht nach Mühe aussieht, glaubt niemand, dass die Arbeit mit Mühe gemacht wird. Die Website ist also selbst der Beweis: Sie zeigt schlampige neben sorgfältiger Arbeit, und sie ist in jedem Detail sorgfältig gebaut.

## 2. Recherche

### Was Elektriker-Websites gemeinsam haben
Angesehen: Martin Day, GD Electrical, Scott Electrical, BBElectrical, Pimlico Plumbers, AMP Pro, JT Electrical, Keetons, Ray’s Electrics, RC Electrical & Security und ein Verzeichnis. (Namen nur hier, nie auf der Website.)

| Kommt immer wieder vor | Bei uns |
|---|---|
| dunkler Kopf mit Gelb oder Orange, Blitz im Logo | Dunkelgrün und helles Emaille, Haus-Logo mit Tür, in der das Licht angeht |
| Überschriften in Großbuchstaben, Montserrat oder ähnlich | National Park, eine Schrift nach dem Vorbild gefräster Schilder |
| „Trusted electricians“, „Quality work“ | eine prüfbare Aussage je Satz |
| Reihe von Siegeln | Platzhalter für die Registriernummer, mit Erklärung, wie man sie prüft |
| Cookie-Fenster über dem Einstieg | keine Cookies, kein Fenster |
| kaum Preise | alle Preise, Preisfinder auf der Startseite |
| niemand zeigt die Arbeit selbst | die Arbeit ist der Einstieg |

### Was bei der Arbeit vernachlässigt wird
Ausgewählt nach zwei Fragen: Ist es gefährlich oder ärgerlich? Kann der Kunde es selbst erkennen?

| Problem | Beleg | Woran der Kunde es merkt |
|---|---|---|
| Kabel lose und durcheinander | IET: Kabel müssen gestützt sein, damit kein Zug auf den Verbindungen liegt | über dem Kasten nachsehen |
| Adern locker oder nicht in der Klemme | Electrical Safety First / BEAMA: lockere Verbindungen überhitzen | warme Stecker, Schmorgeruch, Flackern |
| Lücken in der Abdeckung, Dreck | IET: Passt ein Finger in eine Lücke, ist der Kasten wahrscheinlich nicht sicher | Loch neben den Schaltern, fehlende Schraube |
| Kasten nicht beschriftet | IET nennt die Kennzeichnung der Stromkreise als festen Teil des Kastens | Beschriftung laut vorlesen |
| Fehlende Unterlagen | Approved Document P: Bescheinigung gehört dazu | Ordner suchen |

Dazu weitere auf `/our-standard/`: Kabelzonen in der Wand (Electrical Safety First), Verbindung zweier Kabel, Steckdose, Rauchmelder, Außensteckdose, Ladestation. Kein Satz behauptet, dass „die meisten“ Betriebe so arbeiten. Jede Seite sagt „so finden wir es manchmal“.

### Kunden, Google, Regeln (aus Fassung 1, weiter gültig)
- Kunden wollen echte Bewertungen und verständliche Erklärung der Zulassungen. Warnzeichen: Angebot ohne Umfang, hohe Anzahlung, keine Adresse.
- Lokales Ranking: Relevanz, Entfernung, Bekanntheit. Stadtteilseiten nur mit eigenem Inhalt. Eigene Bewertungen nicht als Sterne auszeichnen.
- Part P England; Vermieter: Prüfung alle 5 Jahre, Kopie und Reparatur binnen 28 Tagen, Strafe bis 40.000 £; Leeds: selektive Lizenz seit 09.02.2026; E-Auto-Zuschuss bis 500 £ bis 31.03.2027 (**danach Seite anpassen**); BS 7671 Amendment 4; Websites: Firmenangaben, Datenschutz, Widerruf, Regeln gegen falsche Bewertungen (CMA208); Telefonnummern nur aus dem Ofcom-Bereich für Filme.

## 3. Drei Richtungen, eine gewählt

| Richtung | Stärke | Schwäche | Urteil |
|---|---|---|---|
| **A. Der Kasten in der Kammer** – dunkelgrüne Kammer, Lampenlicht, lose Kabel; beim Scrollen ordnen sie sich, das Licht geht an, und die Website wird hell | in drei Sekunden verständlich, zeigt echtes Handwerk, niemand hat es | aufwendig zu zeichnen | **gebaut** |
| B. Hausschnitt – Leitungen in den Wänden eines Reihenhauses | schön für Leeds | Kabel winzig, am Handy nicht erkennbar; wirkt wie ein Erklärbild | verworfen |
| C. Die schiefe Website – alles sitzt schief und wird beim Scrollen gerade | witzig | sieht in den ersten Sekunden kaputt aus, genau dann entscheidet der Kunde | verworfen |

**Der Gedanke auf den anderen Seiten, leise:** Firmenschild mit vier geraden Schrauben als Preisschild und Seitenabschluss; Zeichnungspaar „Rushed / How we leave it“ auf jeder Leistungsseite; Zehn-Minuten-Check zum Abhaken; Häkchen und ein Übergabeblatt im Formular; Prüfprotokoll der Website im Fuß (die Zahlen kommen aus der echten Link-Prüfung beim Bauen); 404-Seite „Nobody labelled this switch“.

## 4. Die Szene Schritt für Schritt
Gezeichnet wird in `src/board.js` auf eine Zeichenfläche. Ein Wert von 0 bis 5 bestimmt das ganze Bild. Er hängt nur an der Scrollposition, deshalb läuft alles rückwärts genauso.

| Wert | Was passiert | Text daneben |
|---|---|---|
| 0 | Kabel hängen lose, Adern kreuz und quer, totes Kabel, Zettel „lights ?“, Staub | Überschrift, Anrufen, Preis |
| 1 | „Every cable gets its place“: totes Kabel weg, Kabel laufen nebeneinander, gleiche Bögen, Schellen in gleichem Abstand, Gummitülle am Kasten | Hängende Kabel ziehen an den Anschlüssen |
| 2 | „Every screw gets the right turn“: Adern gerade und ganz in den Klemmen, gelber Strich über jeder Schraube | Drehmoment; lockere Schrauben werden heiß |
| 3 | „Closed up, swept up“: Abdeckung mit vier Schrauben, Lücke verschlossen, Reste weg | Wo ein Finger hineinpasst, ist es gefährlich |
| 4 | „Every switch gets a name“: gedruckte Beschriftung in Alltagswörtern, Telefonnummer auf dem Kasten | Nachts um elf muss man es lesen können |
| 5 | „Then it goes live“: Hauptschalter an, Licht an, Seite wird hell, Tür im Logo leuchtet | Messwerte, Bescheinigung, Foto vom Inneren |

**Fachlich:** braun, blau, grün-gelb; PE- und N-Schiene; B6 für Licht und Rauchmelder, B20 und B32 für Steckdosen, Herd; RCBO mit Prüftaste je Stromkreis; Überspannungsschutz; Schellen nach dem Bogen, nicht im Bogen. Die Kabel sind bewusst **ordentlich, aber nicht straff**: gespannte Kabel wären ein Fehler.

**Regeln:** hält das Scrollen nie an; verdeckt keinen Text; am Handy klebt die Szene oben und der Text läuft darunter; bei langsamen Geräten sinkt nur während der Bewegung die Auflösung; wer Animationen ausgeschaltet hat oder ohne JavaScript surft, sieht sofort den fertigen Kasten.

## 5. Seiten und Suchbegriffe

| Seite | Hauptsuche |
|---|---|
| `/` | electrician leeds |
| `/our-standard/` **(neu)** | signs of bad electrical work |
| `/services/` | electrical services leeds |
| `/services/fuse-box-replacement/` | fuse box replacement leeds |
| `/services/eicr/` | eicr leeds |
| `/services/landlord-electrical-certificates/` | landlord electrical certificate leeds |
| `/services/house-rewiring/` | house rewire leeds |
| `/services/fault-finding/` | electrical fault finding leeds |
| `/services/emergency-electrician/` | emergency electrician leeds |
| `/services/ev-charger-installation/` | ev charger installation leeds |
| `/services/sockets-and-lighting/` | small electrical jobs leeds |
| `/services/outdoor-electrics/` | outdoor socket installation |
| `/services/smoke-alarms/` | mains smoke alarm installation |
| `/prices/` | electrician prices leeds |
| `/areas/` + 5 Stadtteile | electrician headingley / roundhay / horsforth / chapel allerton / harehills |
| `/advice/` + 6 Ratgeber | rcd keeps tripping, eicr codes, house rewire cost, do I need a new fuse box, ev charger grant, old wiring colours |
| `/our-work/`, `/reviews/`, `/about/`, `/faq/`, `/contact/` | Vertrauen und Abschluss |
| `/privacy/`, `/cookies/`, `/terms/`, `/accessibility/`, `404` | Pflicht |

**Menü:** Services (nach Anlass: etwas ist kaputt, muss geprüft werden, ist alt, etwas Neues), Prices, Our standard, Our work, Reviews, Areas, About; rechts Telefonnummer und „Get a price“. Am Handy Hörer im Kopf und eine Leiste unten mit Anrufen und Preis, sobald die Knöpfe oben weggescrollt sind.

**Funktionen:** Kabel-Szene, Preisfinder (Job × Hausgröße), Postleitzahl-Prüfung mit Karte, Zehn-Minuten-Check, Formular mit Prüfung und Zusammenfassung. Alles ohne fremde Dienste.

## 6. Gestaltung

| Farbe | Wert | Einsatz |
|---|---|---|
| Kammer | `#12352D` | Szene, solange das Licht aus ist |
| Flaschengrün | `#0F3D33` | Marke, Knöpfe, Abschluss |
| Tinte | `#13241F` | Text |
| Emaille | `#EEF2EF` | ruhige Flächen, alles nach dem Licht |
| Lampenlicht | `#FFD36B` | nur, wo Licht brennt: Glühlampe, Tür im Logo |
| Braun, Blau, Grün-Gelb | Aderfarben | nur in Zeichnungen, nie als Schmuck |

**Schrift:** National Park (variabel), für Überschriften und Text. Sie geht auf gefräste Holzschilder zurück und passt zu Firmenschild und Beschriftung. Eine Datei, lokal geladen.

**Bilder:** 23 eigene Zeichnungen aus demselben Zeichencode wie die Szene, dazu Fotos im Abendlicht, mit Higgsfield erzeugt (Backstein, Leeds-Reihenhäuser). Keine fremden Fotos, keine Logos.

## 7. Ehrlichkeit
Oben steht dauerhaft „Example website for a made-up business“. Bewertungen, Personen, Aufträge und Preise sind als Muster gekennzeichnet. Keine echten Siegel. `noindex`, solange `demo` an ist. Beispielpreise orientieren sich an Kostenratgebern für Yorkshire (Dezember 2026).

## 8. Kritikrunden
1. **Runde 1:** Preisschild zu breit, Kontaktseite zu schlicht, Ratgeber mit austauschbaren Fotos, Abschluss aus zwei Knöpfen → Firmenschild, eigene Zeichnungen, Kontakt als Schild.
2. **Runde 2:** Kabel über den vier Schritten am Rand abgeschnitten, einzelne Wörter in letzter Zeile, Stadtteile ohne eigenes Bild → behoben, fünf neue Straßenbilder.
3. **Runde 3:** Ruckeln auf langsamen Handys (50 → 17 ms je Bild, Mitte), Kabel auf kleinen Handys nicht im ersten Bild, Preisschild der kleinen Arbeiten ohne Bezug → behoben.

## Quellen
IET Consumer Units, Electrical Safety First (Kabel in Wänden; Verteiler-Broschüre mit BEAMA), Approved Document P, gov.uk (Vermieterregeln, E-Auto-Zuschuss, CMA208), leeds.gov.uk (Selective licensing), Derbyshire Fire and Rescue (Rauchmelder 10 Jahre), Google Search Central, bestbuilders.co.uk (Preise 12/2026). Belege zu Fachaussagen sind auf `/our-standard/` und in den Ratgebern verlinkt.
