# Honigmama / BeeQueen – Projektgedächtnis

Wird beim Start jeder Sitzung gelesen. Am Ende jeder Arbeitsrunde „Stand & offene Aufgaben“ aktualisieren. Übergreifende Regeln: `../CLAUDE.md`.

## Projekt
- **Marke:** Honigmama (Shop-Name BeeQueen). Kochbuch-Reihe als PDF-E-Books für Schwangerschaft, Wochenbett und das erste Jahr.
  - Band 1 „Was darf ich essen?“ (Schwangerschaft) – `band1/BeeQueen_Honigmama_Was_darf_ich_essen_v5.pdf`
  - Band 2 „Vorkochen fürs Wochenbett“ – 55 Rezepte („über 160 warme Portionen“), 2 Kochtage, 6-Wochen-Plan
  - Band 3 „Kraft-Küche fürs erste Jahr“ – 65 Rezepte, 4 Wochenpläne
  - Pakete: Band 1+2 (29,90 €, kommuniziert als 125 Rezepte), Komplett 1–3 (39,90 €, 190 Rezepte). Einzelbände 19,90 €.
- **Shopify-Store:** `jctx4r-bu.myshopify.com`
- **Live-Theme:** 198627295614. **Neuester Entwurf:** 198629622142 „Honigmama – mehr Rezepte (Entwurf)“. Er ist UNVERÖFFENTLICHT und enthält die Rezeptzahlen, die Paket-Auswahl über dem Kaufknopf und das kleinere Produktbild.

## Feste Regeln (vom Inhaber)
- Content (Bilder, Werbemittel) **immer mit Higgsfield** erstellen und verschiedene Stile ausprobieren.
- **Live-Theme nie direkt ändern.** Immer `themeDuplicate` → im Entwurf arbeiten → der Inhaber veröffentlicht selbst.
- Band-Cover unterscheiden sich farblich: B2 Terracotta, B3 Senf. **Band 1 bekommt kein Nummern-Badge**, und die Farben werden nicht extrem durchgezogen.
- Kaufentscheidung lenken: Auf der Produktseite gibt es eine Paket-Auswahl („was kaufe ich“ statt „ob ich kaufe“). „Bestes Angebot“ steht beim Komplett-Paket.
- **Buchpreisbindung:** feste Preise, keine Rabattcodes auf Bücher. Pakete sind eigene Festpreis-Produkte.
- Keine unbelegten Werbeaussagen (UWG), keine Heilversprechen. Fachliche Inhalte gehören von einer Hebamme oder Ernährungsfachkraft gegengelesen.
- Antworten an den Inhaber auf Deutsch.

## Ordner
| Ordner | Inhalt |
|---|---|
| `work/` | Buchbau: `build_book.py`, Rezeptdaten `b2_data.py`/`b3_data.py` (+ `_extra`), `render.js`, Fotos `ph/` `ph_new/`, Theme-Dateien `theme/` |
| `buecher/` | fertige PDFs (alte Versionen in `alt/`) |
| `cover/`, `produktbilder/`, `web/` | Cover, Shopify-Produktbilder, Bilder für das Theme |
| `band1/` | Band-1-PDF, Vorschauen |
| `ads/` | Meta-Anzeigen (10 Creatives) und `Meta-Ads-Strategie.md` |
| `Launch-Paket_Honigmama_Band2_3.md`, `Abbrecher-Mails_und_Bestellmail.md` | Launch-Anleitung, Mails |

## Theme-Bausteine (in `work/theme/`)
- `hm-home.liquid` Startseite („Honigmama Startseite“), `bq-product.liquid` Produktseite (Variablen je Produkt, `hm-choice` Paket-Auswahl), `hm-pdp`, `hm-series`, `hm-bundle-offer`, `bq-header.liquid` mit Seitenmenü `#hm-drawer` zu allen 5 Produkten.

## Technische Fallstricke
- `themeFilesUpsert`: Der URL-Typ läuft asynchron und scheitert still, deshalb TEXT-Typ nutzen. Schema-`name` höchstens 25 Zeichen.
- Liquid vorher mit `@shopify/liquid-html-parser` prüfen; kein `<` in `<script>`-Blöcken.
- Horizon-Theme: Für Screenshots `html/body overflow` überschreiben, gescrollt wird in `.page-wrapper`.
- Digital Downloads: nur 1 Datei pro Variante, und die App hat keine API. Der Inhaber muss Dateien selbst tauschen (Admin → Produkt → Weitere Aktionen → Digitale Downloads).
- Higgsfield: `gpt_image_2_5`, ungefähr 8 Bilder pro Batch, sonst gibt es Fehler 429. `jobs_wait` nimmt höchstens 12 Jobs.
- pymupdf `insert_pdf` verliert interne Links, darum als LINK_GOTO mit Seitenversatz neu setzen.

## Meta-Anzeigen
- Audience Network ist aus (der Inhaber hat es abgeschaltet).
- 28.10.2026: 10 Anzeigen pausiert, danach 8 wieder aktiviert „für ein paar Tage“. Creative 1 und 13 bleiben pausiert. Nach ein paar Tagen auswerten.

## Stand & offene Aufgaben (02.12.2026)
**Launch Band 2: Fahrplan in `LAUNCH-CHECKLISTE_Band2.md`.** Dort steht, was erledigt ist, was Claude als Nächstes tut und was der Inhaber selbst machen muss.
- ✅ Preise geklärt: Band 1 **14,99 €**, Band 2/3 je 19,90 €, Paket 1+2 29,90 €, Komplett 39,90 €. Herleitung: In `work/prod.py` steht beim Paket 1+2 „statt 34,89 €“.
- ✅ Produktkontext für die Marketing-Skills: `.agents/product-marketing.md` (inklusive Meta-Zahlen).
- ✅ Band-2-Anzeigen: 8 Motive in 4:5 und 9:16 plus 1 Video. Skripte und Texte in `ads/band2/` (`ANZEIGEN.md` mit Belegtabelle und Kampagnenplan). Die fertigen JPG/MP4 werden nicht committet, neu erzeugen mit `build_ads.py` → `node render_ads.js` bzw. `video/compose.sh`.
- ✅ Baustein für die Widerrufs-Checkbox (§ 356 Abs. 5 BGB): `work/theme/hm-consent.liquid`. **Noch nicht im Theme eingebaut.**
- [ ] Claude, nach neuer Shopify-Anmeldung: Shop-Audit (Produkte, Status, Pixel, Rechtsseiten, Bestellungen), Checkbox in alle Kaufformulare des Entwurfs 198629622142 einbauen.
- [ ] Inhaber: Shopify-Connector neu anmelden (nach dem Wechsel vom DURCHSCHICHT-Store), PDFs in Digital Downloads, Cookie-Banner, Testkauf mit Test-Events, Bestellmail-Text, Entwurf veröffentlichen, Kampagne freigeben.
- [ ] Testkochen der Kochtage aus Band 2, fachliches Gegenlesen.

## Fallstricke (neu 02.12.)
- Band-1-Anzeigen: 90 Klicks, 0 Warenkörbe. Tracking vor neuer Werbung prüfen.
- Windsor Free-Plan: nur 1 Werbekonto und 30 Tage Historie. Sind 2 Konten verbunden, werden die Abfragen pausiert.
- Higgsfield-Video (seedance) lehnt manche Fotos mit Gesichtern als „Urheberrecht“ ab. Dann ein anderes Startbild nehmen.
- Alle „Jetzt kaufen“-Buttons gehen per `return_to=/checkout` am Warenkorb vorbei. Pflicht-Hinweise und Checkboxen gehören deshalb ins Kaufformular selbst.
