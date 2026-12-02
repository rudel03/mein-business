# Launch Band 2 „Vorkochen fürs Wochenbett“: Checkliste

Stand: 02.12.2026. ✅ = erledigt, 🔧 = macht Claude, sobald der Shopify-Connector wieder angemeldet ist, 👤 = musst du selbst machen (keine API oder deine Entscheidung).

## 0. Zuerst: Shopify-Connector neu anmelden 👤
Ich habe den Connector vom DURCHSCHICHT-Store auf BeeQueen umgestellt, danach verlangt Shopify eine neue Anmeldung.
1. claude.ai → Einstellungen → Connectors (claude.ai/customize/connectors) → **Shopify** → Verbinden → Store **jctx4r-bu** wählen.
2. Neue Sitzung starten und sagen: „Shop-Check Band 2 nach LAUNCH-CHECKLISTE weitermachen“.

## 1. Tracking prüfen (wichtigster Punkt) 🔧 + 👤
Bei Band 1 gab es in 29 Tagen 90 Klicks, aber **0 Warenkörbe und 0 Käufe**. Vor jedem neuen Werbe-Euro:
- 🔧 Prüfen: Ist der „Facebook & Instagram“-Kanal von Shopify verbunden, mit Datenfreigabe „Erweitert“ oder „Maximal“? Läuft daneben ein zweites Pixel (Doppelzählung)? Bestellungen der letzten 30 Tage gegen die Meta-Zahlen abgleichen.
- 👤 Cookie-Banner: Shopify → Einstellungen → Kundendatenschutz → **Cookie-Banner an**, Region EU. „Ablehnen“ muss gleich sichtbar sein. Das Pixel darf erst nach Zustimmung laden.
- 👤 Testkauf: Werbeanzeigenmanager → Events Manager → **Test-Events** öffnen. Dann im Shop: Banner akzeptieren → Band 2 in den Warenkorb → kaufen (Bogus-Gateway im Testmodus oder echter Kauf mit Erstattung). Es müssen erscheinen: PageView, ViewContent, AddToCart, InitiateCheckout, **Purchase**.
- Hinweis: Seit 26.08.2026 funktionieren „Zusätzliche Skripte“ auf der Danke-Seite nicht mehr. Code, der dort eingetragen war, sendet still nichts mehr.

## 2. Produkte 🔧 / 👤
- 👤 **PDFs in Digital Downloads hinterlegen** (die App hat keine API):
  - Band 2 → `buecher/Honigmama_Band2_Vorkochen_fuers_Wochenbett.pdf`
  - Band 3 → `buecher/Honigmama_Band3_Kraft-Kueche_fuers_erste_Jahr.pdf`
  - Paket 1+2 → `buecher/Honigmama_Paket_Band1+2.pdf`
  - Komplett → `buecher/Honigmama_Komplett_Band1-3.pdf`
- 🔧 Status „Aktiv“ und Kanal „Onlineshop“ für Band 2 und die Pakete (Band 3 wahlweise gleich mit, beworben wird zuerst Band 2).
- 🔧 Preise prüfen: Band 1 14,99 €, Band 2 19,90 €, Band 3 19,90 €, Paket 1+2 29,90 €, Komplett 39,90 €. Überall gleich, keine Rabattcodes.
- 👤 Entscheidung „statt“-Preis bei den Paketen: Das Theme zeigt bei Paketen den Einzelpreis durchgestrichen und „Du sparst … gegenüber einzeln“. Serienpreise sind nach Buchpreisbindung erlaubt, der Vergleich ist wahr. **Meine Empfehlung: lassen.** Für maximale Vorsicht beim Paket den „Vergleichspreis“ leeren, dann verschwindet beides automatisch.
- 🔧 Produktbeschreibung Band 2: Hinweis „Bilder KI-generiert“, „allgemeine Orientierung, keine medizinische Beratung“, Quellen.

## 3. Website (Entwurfs-Theme 198629622142) 🔧
- 🔧 **Zustimmungs-Checkbox § 356 Abs. 5 BGB** (Baustein `work/theme/hm-consent.liquid`) in **jedes** Kaufformular einbauen: `hm-choice`, `hm-series`, `hm-bundle-offer`, `hm-home` (5 Formulare), `bq-purchase`, und in den Warenkorb vor „Zur Kasse“. Wichtig: Alle „Jetzt kaufen“-Buttons gehen direkt zur Kasse und **überspringen den Warenkorb**, deshalb gehört die Box ins Formular. Die Zustimmung wird in der Bestellung gespeichert (Nachweis).
- 🔧 Danach Screenshots (Handy + Desktop) von Startseite, Band-2-Seite, Warenkorb; Liquid prüfen.
- 👤 Entwurf ansehen und **selbst veröffentlichen**. Das Live-Theme ändere ich nie.

## 4. Rechtstexte 🔧 prüfen / 👤 anlegen
Seiten mit genau diesen Handles (das Theme verlinkt sie automatisch): `agb`, `widerruf`, `zahlung-und-download`, `datenschutz`, dazu das Impressum. Inhalte am besten aus einem Rechtstexte-Dienst (z. B. IT-Recht Kanzlei, Händlerbund, eRecht24; neutral vergleichen). Die Widerrufsbelehrung braucht den Abschnitt zum vorzeitigen Erlöschen bei digitalen Inhalten.

**Bestellbestätigung ergänzen** 👤 (Shopify → Einstellungen → Benachrichtigungen → Bestellbestätigung → Code bearbeiten, unter der Artikelliste einfügen). Pflicht nach § 356 Abs. 5 Nr. 3 BGB: Die Zustimmung muss auf einem dauerhaften Datenträger bestätigt werden.
```liquid
<p style="font-size:13px;color:#555">Du hast vor dem Kauf ausdrücklich zugestimmt, dass wir mit der Bereitstellung der digitalen Inhalte vor Ablauf der Widerrufsfrist beginnen, und bestätigt, dass dir bekannt ist, dass du dadurch dein Widerrufsrecht verlierst. Die Widerrufsbelehrung findest du hier: {{ shop.url }}/pages/widerruf</p>
```

## 5. Inhalt 👤
- **Testkochen:** mindestens Kochtag 1 und 2 aus Band 2 einmal durchkochen, Mengen und Zeiten anpassen. Die Anzeigen sagen „rund 3 Stunden, etwa 20 Portionen“, das muss stimmen.
- **Fachlich gegenlesen** lassen (Hebamme/Ernährungsfachkraft), vor allem Stillzeit, Jod, Einfrieren.

## 6. Anzeigen ✅ fertig, Start nur mit deiner Freigabe
- ✅ 8 Bild-Anzeigen in 4:5 und 9:16 + 1 Video: `ads/band2/fertig/` (die Dateien gibt es als Datei-Karte im Chat, im Repository liegen die Skripte).
- ✅ Texte, Überschriften, Belege, UTM, Kampagnenplan: `ads/band2/ANZEIGEN.md`.
- 👤 Windsor.ai: Der kostenlose Plan liest nur 1 Werbekonto, verbunden sind 2 („Alexander Rudel“ und „BeeQueen DACH“). Das private Konto in Windsor abwählen, sonst kann ich nicht auswerten.
- 👤 Freigabe: Kampagne `HM_Sales_LaunchB2_2026-12` mit 15–20 €/Tag anlegen. Ich lege sie auf Wunsch **pausiert** an. Live schaltest du, nachdem Punkt 1 (Tracking) grün ist.

## 7. Nach dem Start
- 72 h nichts ändern. Nach ca. 2× Ziel-CPA (≈ 24 €) je Anzeige bewerten. Learnings in `.agents/product-marketing.md`.
