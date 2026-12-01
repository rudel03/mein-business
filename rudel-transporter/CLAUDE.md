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

## Fallstricke
- **Klick-Sperre:** Nach der Cookie-Entscheidung bleibt `#cc--main`/`#cc_div` (Prive) teils als unsichtbare Vollbild-Ebene liegen und blockiert alle Klicks, besonders nach dem Popup-Button „Jetzt Transporter buchen“. Neu laden hilft. Stand 01.12. nicht behoben.
- Testbrowser (Playwright/Chromium headless) zeigt Datumsfelder im US-Format, auch mit `locale: de-DE`. Kein echter Fehler, nicht wieder melden.
- Online-Daten (booking_inquiries) zeigen nur Online-Buchungen; vor Ort wird auch gebucht. Aussagen über „die meisten Kunden“ nicht allein aus der Datenbank widerlegen.
- Lovable-Projekt-Memory veraltet (behauptet, Koffer nicht buchbar), Prompt C.
- Testklicks mit Playwright: Cookie-Banner (app.prive.eu) blockiert Klicks auf dem Handy, im Test per `page.route` blockieren. Nie eine Anfrage absenden (landet beim Inhaber als echte Anfrage).
- Datenbank nur lesen (`SELECT`), Tabellen: booking_funnel, booking_inquiries, demand_requests (fully_booked), vehicle_blocks.
