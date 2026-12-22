# Rudel Transporter (Transportervermietung Mülheim an der Ruhr)

Website: https://rudel-transporter.de – gebaut mit **Lovable**, Projekt „Rudel Transporter Easy“ (ID `cc7ba1ac-6a2b-4b64-8fe8-fad824162b0f`, Workspace `qr6VyZyNQM2IDKjJds9I`). Zugriff über den Lovable-MCP (Code lesen, Analytics, Datenbank lesen; Änderungen per `send_message` kosten Lovable-Credits und gehen live → vorher Inhaber fragen).

## Stand (01.12.2026)
- Live, 3 Fahrzeuge buchbar: Transit L2 (M, gelb, `transit_l2`), Transit L3 (L, `kompakt`), Koffer mit Hebebühne (XL, `koffer`).
- Buchung = **unverbindliche Anfrage** in 6 Schritten, Inhaber bestätigt manuell im Admin (/admin). Keine Online-Zahlung, Kaution 200 €, kostenlos stornierbar.
- Analyse Design + Conversion: `ANALYSE-2026-12-01.md` (Zahlen, Fehler, Lovable-Prompts). Noch nichts davon umgesetzt.

## Wichtige Daten (60 Tage bis 01.12.)
- 711 Starts → 398 Schritt 2 → 150 Schritt 3 → 77 Schritt 6 → 30 abgeschickt.
- 276 Sitzungen trafen auf „ausgebucht“, Samstag zu 54 % ausgebucht.
- Schutzpakete gewählt: Standard 74, Premium 13, Komfort 4.

## Entscheidungen des Inhabers (01.12.2026)
- **Bleibt so:** 6 Buchungsschritte (lieber wenig pro Schritt), unverbindliche Anfrage (sofort reservieren derzeit nicht möglich), „Beliebt“-Hinweise bei den Schutzpaketen (vor Ort wird auch gebucht), bestehende Alternativ-Anzeige bei „ausgebucht“, Telefon-/WhatsApp-Links (getestet, funktionieren).
- **Kein „Was passt rein?“-Rechner** (Möbel zu unterschiedlich).
- **Umsetzen:** Klick-Sperre durch Cookie-Banner beheben, Popup ruhiger, Projekt-Memory aktualisieren, Erinnerungsmail am Vortag, Anfahrt-Seite mit Fotos (Kunden finden Eingang/Wartepunkt nicht). Prompts A–E oben in `ANALYSE-2026-12-01.md`.
- Offen: Fotos + Google-Maps-Link zum Wartepunkt vom Inhaber.

## Umgesetzt in Lovable (01.12.2026, per MCP, noch NICHT veröffentlicht)
- A: Prive-Cookie-Skript lädt erst nach der Hydration (Effect in `src/routes/__root.tsx`) + CSS `#cc--main, #cc_div {pointer-events:none}` (Ausnahmen #cm/#s-cnt/#cs). Regel in AGENTS.md. Commit 13c8a3c.
- B: Popup frühestens nach 20 s, erst nach Cookie-Entscheidung, nie auf /buchen, /danke, /meine-buchung, /stornieren, /admin, einmal pro Besucher (localStorage), schließt vor dem Navigieren. Commit a335fb1.
- C: Projekt-Memory aktualisiert (3 buchbare Fahrzeuge, 6 Schritte bleiben, keine Sofort-Reservierung, Popup-/Cookie-Regeln). Commit 0158250.
- D: Erinnerungsmail am Vortag 18 Uhr (Europe/Berlin) für bestätigte Buchungen, stündlicher Job, Migrationen 0008/0009 (reminder_due_at, reminder_sent_at, reminder_status), Vorlage mit wiederverwendbarem Block „So findest du uns“ (bekommt später Fotos/Wartepunkt), Admin-Anzeige + Button „Erinnerung jetzt senden“, 17 Tests. **Alte, schon bestätigte Buchungen (Bestätigungszeit unbekannt) bekommen keine automatische Erinnerung** → bei Bedarf Admin-Button. Lovable hat nebenbei einen Speicherfehler beim Angebotsrechner behoben. Commit 412c99a.
- Wirkt erst nach „Publish“ durch den Inhaber. Danach live nachtesten (Lovable-Vorschau ist passwortgeschützt, 401).
- 01.12. abends: Erinnerung auf 24 h vor Mietbeginn umgestellt (Job stündlich, Mail bis 59 Min später, Betreff „Bald geht's los“), Popup nach 4 s bzw. 1,5 s nach Cookie-Entscheidung (3,6 Credits, Commit 7fd9e5a, Hauptversion).
- Redesign „Die Straße“ im Lovable-Entwurf `drft_01m8swvt9fe49ap3gf6zjbr9y9` fertig (27 Credits), Details in `DESIGN.md`. Übernahme durch Inhaber offen.
- Lovable-Antworten sind sehr lang: `get_message` landet oft in einer Datei, mit jq/python auswerten.

## Fallstricke
- **Klick-Sperre:** Nach der Cookie-Entscheidung bleibt `#cc--main`/`#cc_div` (Prive) teils als unsichtbare Vollbild-Ebene liegen und blockiert alle Klicks, besonders nach dem Popup-Button „Jetzt Transporter buchen“. Neu laden hilft. Stand 01.12. nicht behoben.
- Testbrowser (Playwright/Chromium headless) zeigt Datumsfelder im US-Format, auch mit `locale: de-DE`. Kein echter Fehler, nicht wieder melden.
- Online-Daten (booking_inquiries) zeigen nur Online-Buchungen; vor Ort wird auch gebucht. Aussagen über „die meisten Kunden“ nicht allein aus der Datenbank widerlegen.
- Lovable-Projekt-Memory veraltet (behauptet, Koffer nicht buchbar), Prompt C.
- Testklicks mit Playwright: Cookie-Banner (app.prive.eu) blockiert Klicks auf dem Handy, im Test per `page.route` blockieren. Nie eine Anfrage absenden (landet beim Inhaber als echte Anfrage).
- Datenbank nur lesen (`SELECT`), Tabellen: booking_funnel, booking_inquiries, demand_requests (fully_booked), vehicle_blocks.

## Eigener Neuentwurf „Ladeplan“ (02.12.2026, von Claude selbst geschrieben, kein Lovable-Prompt)
- Code: `rudel-transporter/neu/index.html` + `neu/img/` (Logo hell/dunkel, Fahrzeugfotos als WebP von der Live-Seite). Vorschau: https://claude.ai/artifact/KzGYLSLZ7FPDMApct6N7rd (privat).
- Idee: technischer Ladeplan statt dunkel+orange. Startbereich mit maßstabsgetreuer Seitenansicht (aus den Herstellermaßen in `src/lib/booking.ts`), Umschalter M/L/XL, Zeichnung baut sich auf. Schrift Archivo in drei Breiten, Betongrau + Logo-Orange #F25100, Hell- und Dunkelmodus.
- Seiten: Start, Fahrzeuge, Preise, Buchen (6 Schritte, echte Preislogik als JS-Port inkl. Werktag/Wochenende, 4-Std.-Paket, halber Tag bis 10 Uhr, km-Pakete, Mehrtage- und Weihnachtsrabatt, Schutz, Extras), Danke.
- Prototyp: sendet nichts, prüft keine Verfügbarkeit. Für den echten Einsatz muss er in den Lovable-Code (React/TanStack, Supabase) übertragen werden. Lovable-Projekt ist NICHT mit GitHub verbunden → entweder Inhaber verbindet GitHub in Lovable (dann direkter Code-Push möglich) oder Code wird per send_message 1:1 übergeben.
- Getestet (Playwright, Desktop 1440 + iPhone): kein Überlauf, keine JS-Fehler, Strecke bis Danke, Beispiel 1 Tag L + Komfort + 2 Packdecken + Code = 115,55 € (stimmt mit booking.ts).

## Neuentwurf v2 (02.12.2026) nach Kritik „katastrophal“
- Ursache v1: keine echten Bilder (selbst gezeichnete Linien), kein Vorbild, nur eine Screenshot-Runde, zu viel Text.
- Inhaber schickte TikTok: Skills Emil Kowalski, Impeccable, Taste + Figma-MCP + Playwright. Geprüft mit SkillSpector → `sicherheit/BERICHT-2026-12-02-design-skills.md`. Übernommen nur `emil-design-eng` (APPROVE). Impeccable und Taste CAUTION (Binär-Download, Stop-Hook), nur ihre Regeln von Hand angewandt.
- Fotos mit Higgsfield (gpt_image_2_5, echte Fahrzeugfotos als `image_references`): 8 Szenen + Hero auf 2K hochskaliert, gesamt ca. 4 Credits. Liegen als WebP in `neu/img/foto-*.webp`. Auf der Seite als „KI-Szenen nach den echten Fahrzeugen“ gekennzeichnet (Entwurfsleiste); vor Livegang durch echte Fotos ersetzen oder Kennzeichnung klären.
- Gestaltung: Ort-Seite nach Taste-Regeln (Fotos tragen jede Bildschirmseite, flache Flächen, keine Eyebrows/Kartenraster, ein dunkles Markenband, Hover-Ebene, ein Eintritt), Schrift Schibsted Grotesk, Orange #F25100 mit dunkler Schrift (5:1).
- Fallstrick: Schibsted Grotesk mit `tabular-nums` setzt Leerraum um Komma/Doppelpunkt → nicht verwenden.
- Gleicher Vorschau-Link wie v1 (Version 2). Entscheidung Inhaber offen.

## 02.12.2026: Lovable-Entwurf „Die Straße“ verworfen
- Inhaber fand beide Neuentwürfe „grauenvoll“. Lovable-Entwurf `drft_01m8swvt9fe49ap3gf6zjbr9y9` auf Wunsch verworfen (rejected). Hauptversion (Klick-Sperre-Fix, Popup 4 s, Erinnerung 24 h) bleibt, unveröffentlicht. Eigener Entwurf `neu/` und Vorschau-Artifact bleiben vorerst (Inhaber wollte sie nicht löschen).
