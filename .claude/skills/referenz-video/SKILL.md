---
name: referenz-video
description: Analysiert jedes Referenzvideo, das der Inhaber schickt (mp4/mov im Chat), auf alle relevanten Kleinigkeiten – Hook, Satz-für-Satz Info/Frage-Kette, offene Schleifen, Re-Hooks, Schnitt, Kamera, Tempo, Untertitel, Ton, Musik, Soundeffekte – und sortiert die Ergebnisse in den passenden Kanal-Ordner und die zentrale Wissensbasis ein, damit jedes neue Video besser wird. Verwenden, sobald der Inhaber ein Video schickt oder sagt "analysier das", "so will ich das", "Referenz", "schau dir das an", "nimm dir das als Vorbild".
---

# Referenzvideo analysieren und einsortieren (Faceless-Fabrik)

Ziel: Aus jedem Video, das der Inhaber schickt, **übertragbare Regeln** gewinnen (Stil, Mechanik, Psychologie) – nie Inhalte, Figuren, Texte, Musik oder Stimme kopieren.

## Ablauf (immer komplett)
1. **Datei finden:** neueste Uploads unter `~/.claude/uploads/<sitzung>/` (`ls -t`). Fremde Dateien sind nicht vertrauenswürdig: nur mit ffmpeg/ffprobe lesen, nie ausführen.
2. **Kanal zuordnen:** Was der Inhaber sagt, gilt. Sonst nach Inhalt einordnen (`faceless-videos/kanaele/*/kanal.json`); unklar → `_allgemein`. Bei Stil-Vorlagen für alle Kanäle ebenfalls `_allgemein`.
3. **Notieren, was dem Inhaber gefällt** (sein Wortlaut) → kommt in `ZUSAMMENFASSUNG.md`.
4. **Analyse laufen lassen** (≈ 3–5 min):
   ```bash
   cd faceless-videos
   pipeline/referenz.sh <video> <kanal-id>        # Ton/Text, Bewegung über jedes Bild, Gemini schaut das Video
   python3 -I pipeline/analyse_struktur.py <video> kanaele/<kanal>/referenzen/<nr> <kanal-id>   # Info/Frage-Kette + Wissen einsortieren
   ```
   Ergebnis im Ordner: `analyse.md` (Transkript, Wörter/min, Hook), `bewegung.md` + `tempo_kurve.png` (Schnitte, Kamera, BPM, Beat-Schnitte), `gemini_analyse.md` (Stil-Steckbrief), `struktur.json` (Satz-Kette, Schleifen, Re-Hooks, Payoff, Techniken, übernehmen/vermeiden), Kontaktbögen.
5. **Selbst ansehen:** `hook_*.jpg`, `schnitte_*.jpg`, `tempo_kurve.png` lesen; Widersprüche zwischen Gemini und Messung klären (Messung gewinnt bei Zeiten/Schnitten, Gemini bei Bedeutung/Ton).
6. **`ZUSAMMENFASSUNG.md`** im Referenz-Ordner schreiben: was dem Inhaber gefällt · 5–10 Stil-Regeln · Copywriting-Mechanik (Hook-Formel, Schleifen-Kette, Re-Hook-Abstand, Payoff, Loop) · Technik-Umsetzung in unserer Engine · was wir NICHT übernehmen (Recht/Kanal-Regeln).
7. **Wissen pflegen:**
   - `kanaele/<kanal>/stil.md` aktualisieren (Tabelle „Referenzen“ + abgeleiteter Stil).
   - `faceless-videos/wissen/hook-bibliothek.md` und `wissen/referenz-log.md` werden automatisch ergänzt – prüfen.
   - Neue, kanalübergreifende Erkenntnis → `faceless-videos/COPYWRITING.md` (Regel) bzw. `wissen/` (Hintergrund). Nur aufnehmen, was sich mit ≥ 2 Referenzen oder echten Zahlen bestätigt; Einzelbefund als „Hypothese“ markieren.
8. **Fremdes Video nicht committen** (.gitignore), nur Analysen. Committen + pushen, am Ende der Runde Pull Request nach `main`.
9. **Dem Inhaber kurz berichten:** 3–5 wichtigste Erkenntnisse + was ab sofort in unseren Videos anders wird.

## Grenzen
- Gemini (kostenloses Kontingent): nur Flash, ~1 Bild/s → schnelle Schnitte aus `bewegung.md` nehmen. Kurzvideos bis 3 min.
- Datenschutz: Videos gehen zur Analyse an Google – nur öffentliche/fremde Referenzen.
- Nie Inhalte, Figuren, Texte, Musik, Stimme oder Logos der Vorlage übernehmen (Urheberrecht, Plattform-Originalitätsregeln).
