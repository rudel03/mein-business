# 🏭 Video-Fabrik: viele Kanäle, eine Technik

Jeder Kanal = ein Ordner mit `kanal.json` (Nische, Ton, Aufbau, Look, Stimme, Posting) + `themen.md` (Warteschlange).
Gemeinsame Technik für alle: `../engine/` (3D), `../pipeline/make_video.py` (Ton, Untertitel, Schnitt), `../pipeline/check_voice.py` (Akzent-Check).
Ein Video liegt wie bisher in `../skripte/<nr>-<thema>/` und bekommt zusätzlich `"kanal": "<id>"` in der video.json.

## Kanäle (Stand 14.12.2026)
| id | Arbeitstitel | Stimme | Stand |
|---|---|---|---|
| geschaeftsmodelle | Geschäftsmodelle, auf die keiner kommt | Orion 🔒 | aktiv, Stil freigegeben, Videos 009–014 |
| absurde-gesetze | Das ist wirklich verboten | Marcus oder Julian (Test ok) | Profil, Probevideo offen |
| wie-gemacht | Wie wird das gemacht? | Max (Caspian verschluckt Wörter) | Profil, Probevideo offen |
| tier-fakten | Krasse Tier-Fakten | Zoe oder Skye (Test ok) | Profil, Probevideo offen |
| psychotricks | So wirst du ausgetrickst | Sterling oder Gideon (beide 100 %) | Profil, Probevideo offen |
| wahre-storys | Wahre Geschichten im Thriller-Stil | Sterling oder Gideon | Profil, Start nach den ersten 2 Kanälen |
| rap-woertlich | Rap wörtlich genommen | Andre (Knox sagt „Broder“) | Profil, **Rechtsfrage zuerst** |

Stimmproben: `_stimmtests/` (Akzent-Check-Ergebnis siehe CLAUDE.md). Endgültige Wahl trifft der Inhaber.

## Ablauf pro Video (später als geplante Aufgabe)
1. Nächstes Thema aus `kanaele/<id>/themen.md` → Recherche mit Quellen.
2. Skript nach `kanal.json` (Aufbau, Ton, Länge).
3. Stimme: Zeile für Zeile, Stimme aus `kanal.json` → `check_voice.py` → markierte Zeilen neu.
4. Szenen (eigene Datei je Video, Look aus `kanal.json`) → Standbilder prüfen → rendern.
5. **Freigabe** (`freigabe: true`): Video an den Inhaber, erst nach „ok“ posten.
6. Posten (siehe unten), KI-Label setzen, `themen.md` abhaken.

## Posten – was technisch geht (geprüft 14.12.2026)
- **YouTube Shorts** über Windsor `youtube.upload_video`: braucht eine **öffentliche Video-URL**, max. 100 MB, Planung über `publish_at` möglich.
- **Instagram Reels** über Windsor `instagram`: ebenfalls öffentliche Video-URL.
- **TikTok** über Windsor `tiktok_organic.create_video_post`: TikTok lädt nur von **für Windsor verifizierten Domains** – Drive/Dropbox/Canva-Links werden abgelehnt, Windsor speichert keine Dateien. ⇒ TikTok vorerst **manuell** (Inhaber bekommt das Video zur Freigabe ohnehin aufs Handy) oder später Postiz (lädt die Datei direkt hoch).
- Offen: öffentlicher Speicherort für die Video-Dateien (Bedingung für YouTube/IG-Automatik).
- Windsor: bisher nur Meta-Ads verbunden. Pro Kanal-Account je eine Verbindung nötig (youtube, instagram).

## Recht (alle Kanäle)
KI-Label · keine Logos/Marken · jede Zahl mit Quelle in `skript.md` (nicht im Bild) · keine echten Privatpersonen · Gesetze-Kanal: keine Rechtsberatung, Stand-Datum · Tier-Kanal: familienfreundlich, ohne Kraftausdrücke · Rap-Kanal: siehe `rap-woertlich/kanal.json` → `recht`.

## 🎬 Stil aus Referenzvideos (seit 15.12.2026)
Jeder Kanal hat `stil.md` (abgeleiteter Stil) und `referenzen/` (Analysen der Vorlagen).
1. Inhaber schickt ein Referenzvideo als **Datei** in den Chat (mp4/mov) und schreibt dazu: **für welchen Kanal** + **was ihm daran gefällt**.
2. Claude findet die Datei unter `~/.claude/uploads/<sitzung>/` und startet:
   `python3 -I pipeline/analyse_referenz.py <video> kanaele/<kanal>/referenzen/<nr>/`
   → `analyse.md` (Länge, Schnitte/min, Ø Einstellung, Wörter/min, Pausen, Hook, Lautheit, Transkript) + Kontaktbögen `hook_*.jpg`, `schnitte_*.jpg`, `raster_*.jpg`.
3. Claude sieht sich die Kontaktbögen an, trägt den Stil in `stil.md` ein und baut ihn nach (Szenen, Kamera, Untertitel, Tempo, Ton).
4. Probevideo → Inhaber gibt Feedback → `stil.md` wird fest.
Regel: Stil übernehmen, **nie** Inhalt, Texte, Figuren, Logos, Musik oder Stimme der Vorlage. Fremde Videos werden nicht ins Repository übernommen (.gitignore).
