# Faceless-Videos mit Codex

Diese Hinweise gelten für Aufgaben in `faceless-videos/`.

## Vor der Produktion

- Prüfe bei regulären Produktionsläufen, ob der Checkout dem vorgesehenen Git-Stand entspricht. Verwende bei einer Aufgabe mit festgelegtem Branch oder Commit genau diesen Stand.
- Lies `COPYWRITING.md` sowie `kanal.json` und `stil.md` des betroffenen Kanals, sofern vorhanden. Für englische Rätsel gilt ergänzend `kanaele/raetsel/ENGLISH.md`. `FORMAT.md` enthält die Produktionsvorgaben für Business Bruder.
- Formuliere den Einstieg aus Bild, gesprochenem Satz und kurzer Einblendung. Gib jedem dieser Elemente eine eigene Aufgabe. Löse das Versprechen des Einstiegs im Video ein.
- Halte bestätigte neue Standards im betroffenen Kanalprofil oder, falls sie kanalübergreifend gelten, in `COPYWRITING.md` fest. Vorläufige Ideen bleiben als solche erkennbar.

## Vorhandene YouTube-Skills

Die Anleitungen in `../.claude/skills/` sind Referenzen, die Codex bei Bedarf lesen und verwenden kann. Details zu Stimme, Sprache und Veröffentlichungsfrequenz ergeben sich aus dem jeweiligen Kanalprofil.

| Aufgabe | Relevante Anleitungen |
| --- | --- |
| Hook und Skript | `yt-script`, `copywriting`, `copy-editing` |
| Titel, Vorschaubild und Beschreibung | `yt-package`, `yt-seo` |
| Themen und Redaktionsplan | `yt-viral`, `yt-plan` |
| Auswertung mit vorhandenen Kanaldaten | `yt-retention`, `yt-audit` |
| Material kürzen oder wiederverwenden | `yt-edit`, `yt-shorts` |
| Kapitel oder Kommentarentwürfe | `yt-chapters`, `yt-comment` |

Verwende für vorhandene Skripte und Beschreibungen das Kanalprofil aus dem Repo als Stimmreferenz. Hook-Scores sind Hinweise zum Überarbeiten. Für deutsche Hooks sind englische Sprachmuster als Bewertung ungeeignet.

## Veröffentlichungsrhythmus auf YouTube

- Plane für jeden aktiven YouTube-Kanal zwei Videos pro Kalendertag, auch am Wochenende. Zähle pro Kanal und Zeitzone des Veröffentlichungsplans. Diese Vorgabe hat bei YouTube Vorrang vor abweichenden Wochenzielen oder einzelnen Uhrzeiten in den Kanalprofilen. TikTok und Instagram haben ihren eigenen Rhythmus.
- Prüfe in Postiz je Kanal, welche Tage zwei geplante oder bereits veröffentlichte Videos haben. Entwürfe und fehlgeschlagene Posts zählen als offene Plätze. Halte fehlende Plätze im Produktionsplan fest.

## Musikfassungen und Übergabe

- Soweit das Kanalprofil keine eigene Vorgabe zur Musik macht, wechseln sich für YouTube die Shorts je Kanal in Veröffentlichungsreihenfolge ab. Der erste Tagesplatz ist für ein Short ohne Hintergrundmusik, der zweite für ein anderes Short mit Hintergrundmusik. Zähle ein Short pro Veröffentlichung. Verwende bei Musik die passende Lizenzangabe in der Beschreibung.
- Stelle für TikTok und Instagram pro vorgesehenem Short eine MP4 ohne Hintergrundmusik zum Download bereit. Stimme und Soundeffekte bleiben enthalten. Bereite die YouTube-Fassung mit Musik in Postiz vor.
- Prüfe bei bestehenden Terminen anhand der tatsächlich angehängten Datei und der Beschreibung, welche Fassung eingeplant ist. Prüfe neue Plätze auf bereits verwendete Folgen und vermerke fehlende Fassungen oder Inhalte als Lücke im Plan.

## Fertigstellung

- Trage jeden fertigen Export in `HQ-UEBERGABE.md` ein. Verwende eine für das HQ abrufbare Datei oder eine Postiz-Medien-ID.

- Prüfe die fertige Datei auf verständlichen Ton, lesbare Einblendungen im Hochformat, Schnittfehler und die korrekte Auflösung des Themas. Verwende die vorhandene technische QA, wenn das Renderformat zur Pipeline passt.
- Prüfe vor dem Einplanen Zielkonto, Plattform und Kalender in Postiz. Plane Beiträge und veröffentliche sie im Rahmen der vom Betreiber erteilten Freigabe. Ein deutscher Bestandskanal ist kein Standardziel für ein englisches Testvideo.
