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
| medizin-phaenomene | Krasse Körper-Phänomene | Sterling oder Gideon (Test) | Profil angelegt 15.12., Probevideo offen |
| true-crime | True Crime in 60 Sekunden | Sterling, Gideon oder Andre (Test) | Profil angelegt 15.12., Probevideo offen; vorher Anwalt (Persönlichkeitsrechte) |
| psychotricks | So wirst du ausgetrickst | Sterling oder Gideon (beide 100 %) | Profil, Probevideo offen |
| wahre-storys | Wahre Geschichten im Thriller-Stil | Sterling oder Gideon | Profil, Start nach den ersten 2 Kanälen |
| raetsel | Rätsel zum Mitraten (Countdown + Auflösung) | Test offen | Profil, Probevideo offen |
| motivation | Motivation, schön animiert | Test offen (tief, ruhig) | Profil, Referenzen offen |
| rap-animiert | Rap-Songs nach Bedeutung animiert (Englisch), Strichfigur mit Merkmalen des Rappers | – (Originalsong über App) | MET GALA v4 fertig, Timing bestätigt; ONE WATCH (Young Thug) v1 und ALREADY (Kodak Black) v1 warten auf Feedback; `recht.md` beachten |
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
2. Claude findet die Datei unter `~/.claude/uploads/<sitzung>/` und analysiert sie dreifach:
   - **Bewegung/Schnitt/Tempo über JEDES Bild** (`pipeline/analyse_bewegung.py`, optischer Fluss): Kamerabewegung je Einstellung (Fahrt rein/raus, Schwenk, Neigung, Orbit, Handkamera, statisch), Art jedes Übergangs (harter Schnitt, Zoom-Kick, Wischer, Blende), Bewegungs-Kurve pro Sekunde, Rhythmus, Musik-BPM, Schnitte auf dem Beat, Lautheit, Sprechtempo je 5 s → `bewegung.md`, `tempo_kurve.png`.
   - **Ton + Text** (`pipeline/analyse_referenz.py`): Transkript mit Wortzeiten, Wörter/min, Pausen, Hook, Lautheit + Kontaktbögen für Look/Untertitel → `analyse.md`.
   - **Google Gemini schaut das Video** (`pipeline/analyse_gemini.py`, Bild + Ton als Video): Hook, Schnitt-Liste, Kamera, Tempo, Untertitel-Animation, Overlays, Look, Musik + Soundeffekte, Struktur, 5 Stil-Regeln → `gemini_analyse.md`. Schlüssel liegt im Proxy der Cloud-Umgebung (nie im Code). Kostenloses Kontingent: Pro-Modell gesperrt → automatisch Flash.
   - Optional: Higgsfield `video_analysis` (≈ 1 Credit) → `ki_analyse.md`.
   **Ein Befehl für alles:** `pipeline/referenz.sh <video> <kanal-id>`.
3. Claude führt alles zusammen, trägt den Stil in `stil.md` ein und baut ihn nach (Szenen, Kamera, Übergänge, Untertitel, Tempo, Ton).
4. Probevideo → Inhaber gibt Feedback → `stil.md` wird fest.
Regel: Stil übernehmen, **nie** Inhalt, Texte, Figuren, Logos, Musik oder Stimme der Vorlage. Fremde Videos werden nicht ins Repository übernommen (.gitignore).
