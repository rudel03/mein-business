# Rudel – Design-Level-Up (01.12.2026)

Skills: `brand-dna` (Markenprofil), `frontend-design` (Plan → Prüfung gegen Standard-Look → Bau), `marketing-psychology` (ethische Mikro-Details), `cro`.
Umsetzung in einem **Lovable-Entwurf (Draft)**, nicht direkt auf der Live-Seite. Der Inhaber prüft und übernimmt selbst.

## Markenprofil (brand-dna, Kurzfassung)
- **Marke:** Rudel Transportervermietung, Mülheim an der Ruhr. Ein Rudel hält zusammen und packt mit an.
- **Stimme:** du-Form, direkt, handfest, freundlich (locker 7/10, mutig 7/10, sachlich-emotional 5/10).
- **Farben (bleiben):** Orange `#F97316` (nur Buttons, Preise, Akzente), Anthrazit `#1F2937`, Weiß, Grau `#F3F4F6`.
- **Schrift (bleibt):** Archivo Black (Überschriften), Hind (Text).
- **Werte (belegt):** persönlich statt Schalter, faire Preise, keine Kreditkarte, Bezahlung bei Abholung, kostenlos stornierbar, gepflegte Fahrzeuge, 5,0 Sterne aus 21 Google-Bewertungen.
- **Zielgruppe:** Privatleute beim Umzug oder Möbelkauf, kleine Gewerbe, 20–55 Jahre, 68 % Handy.
- **Bleibt fest (Inhaber-Entscheidungen):** Aufbau im vertrauten Stil großer Vermieter (Startbanner mit Buchungskarte, großes Transporterbild), 6 Buchungsschritte, unverbindliche Anfrage.

## Die eine Idee: „Die Straße“
Eine Fahrbahnmarkierung (weiße Strichlinie auf Anthrazit) wird zum Markenzeichen und zieht sich durch die Seite:
- **Buchungsfortschritt als Straße:** Die 6 Schritte liegen auf einer Fahrbahn, ein kleiner Transporter fährt bei jedem Schritt weiter (Goal-Gradient-Effekt: Fortschritt sichtbar → man will ankommen).
- **Startseite:** Beim Laden fährt der Transporter ins Bild und hält an, die Strichlinie läuft einmal darunter. Das ist der einzige große Auftritt (keine Einblendungen bei jedem Abschnitt).
- **Danke-Seite (Peak-End-Regel):** Häkchen zeichnet sich, der Transporter fährt mit „Gute Fahrt!“ aus dem Bild. Der letzte Eindruck soll das schönste Detail sein.
- **Abschnittstrenner:** dünne Strichlinie statt grauer Linien.

Geprüft gegen den Standard-Look: Dunkel mit einer Akzentfarbe ist schon vorhanden und bleibt aus Markengründen. Das Neue ist die Straße als Bildsprache, die es nur bei einem Fahrzeugvermieter gibt. Gestrichen: Großbuchstaben-Labels über jedem Abschnitt, einzeln eingefärbte Wörter (außer im Startbanner, Inhaber-Wunsch), Schneeflocken-Punkte, „→“ an jedem Button.

## Kleine Details (psychologisch, alle ehrlich)
| Detail | Wirkung | Regel |
|---|---|---|
| Preis zählt sanft hoch/runter, wenn Zeitraum oder Paket wechselt | Änderung wird verstanden (Transparenz) | nur echte Preise |
| Gesamtpreis bleibt unten sichtbar (Handy) | Sicherheit, keine Überraschung | – |
| Häkchen-Animation bei „kostenlos stornierbar“, „keine Kreditkarte“ | Regret Aversion senken | – |
| Google-Sterne füllen sich einmal beim Erscheinen | Social Proof wird wahrgenommen | nur echte 5,0 / 21 |
| Button drückt sich beim Tippen leicht ein, Hover hebt leicht an | Haptik, Qualität | – |
| Fahrzeugkarte: Bild rollt beim Hover ein Stück vor | Lebendigkeit | – |
| Schritt geschafft: kleines Häkchen auf der Straße | Fortschritt belohnen | – |
| Persönliche Ansprache „Ich übergebe dir den Schlüssel persönlich“ + Foto-Platz | Liking, Vertrauen gegen anonyme Schalter | Foto kommt vom Inhaber |
| „Heute noch frei“-Hinweis bei einem Fahrzeug | hilft bei Kurzfristigen | **nur** aus echter Verfügbarkeit, sonst weglassen |

**Verboten:** Countdown-Timer, „Nur noch 1 frei!“ ohne echte Daten, erfundene Zahlen, versteckte Kosten, Dauer-Animationen. `prefers-reduced-motion` abschalten. Keine Animation darf Klicks verzögern oder den Buchungsablauf ändern.

## Technik
- Animationen mit CSS und `motion` (Framer Motion) nur wo nötig. Kurze Dauer (150–400 ms), weiche Kurven.
- Keine schwere Bibliothek für Lottie/3D. Transporter als SVG oder vorhandenes Freisteller-Bild.
- Ladezeit darf nicht schlechter werden (Bilder lazy, Animationen nur auf transform/opacity).

## Umsetzung (01.12.2026, Lovable-Entwurf `drft_01m8swvt9fe49ap3gf6zjbr9y9`, Thread `thr_hmou0gucv22p`)
- Teil 1 Startseite: 11,8 Credits, Commit 54d780b. RoadLine-Komponente, Einfahrt des Transporters, Lichtschein, Sterne/Häkchen, 3-Schritte-Straße, kompakter Header, Handy-Kontaktleiste nach dem Banner, Hero-Bild als WebP (−35 %).
- Teil 2 Buchung: 6,8 Credits, Commit a61098a. Straßen-Fortschritt mit Transporter, Schrittwechsel-Animation, Auswahl-Feedback, Preis-Zähler, Rabatt-Konfetti, Validierung nach Verlassen, Lade-Transporter im Button. 26 Tests.
- Teil 3 Danke/Unterseiten/Fehlerseiten: 8,4 Credits, Commit 89a73f4. Danke-Seite mit Häkchen + Durchfahrt + 3-Punkte-Ablauf, Unterseiten vereinheitlicht, deutsche 404-/Fehlerseiten, Kontrast/Fokus. 35 Tests.
- Lighthouse mobil (Lovable lokal, Performance/Barrierefreiheit): Start 58→61 / 87→95, Danke 61→60 / 90→95, Preise 64→71 / 90→100. Offene Beschriftungsprobleme liegen im externen Prive-Cookie-Fenster.
- Redesign gesamt 27,0 Credits. Status: Entwurf fertig („ready“), wartet auf Prüfung und Übernahme durch den Inhaber. Foto „Persönliche Übergabe“ fehlt noch.
