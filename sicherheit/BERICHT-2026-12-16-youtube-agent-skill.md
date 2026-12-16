# Sicherheitsprüfung: youtube-agent-skill (16.12.2026)

- **Quelle:** github.com/Jakeschincariol/youtube-agent-skill, Commit `a2feb2104981a375ffd4f87ee04f4f5344ac43c6` (16.09.2026), MIT-Lizenz
- **Umfang:** 11 Skills (`yt-audit, yt-chapters, yt-comment, yt-edit, yt-package, yt-plan, yt-retention, yt-script, yt-seo, yt-shorts, yt-viral`), 6 Python-Werkzeuge, `hooks.json` (21 Hook-Formeln), Plugin-Manifeste, README, Vorlage `voice.md`; zusammen 66 KB
- **Werkzeug:** SkillSpector 2.13.7, `skillspector scan <pfad> --no-llm` (ohne `.git`-Metadaten)

## Ergebnis des Scanners
Score **0/100, Severity LOW, Empfehlung SAFE**, „No security issues detected“, Abdeckung 100 %. Es gab keine HIGH- oder CRITICAL-Funde, also musste kein Fund nachgelesen werden.

## Eigene Durchsicht (alle Dateien vollständig gelesen)
- **Python-Werkzeuge** (`hookscore.py`, `title.py`, `deadair.py`, `chapters.py`, `retention.py`, `swipe.py`): nur Standardbibliothek (json, re, os, sys, csv, statistics). Kein Netzwerk, kein subprocess/eval/exec. Sie lesen nur die übergebene Datei und schreiben nur auf die Konsole. `sys.path.insert` lädt lediglich `deadair.py` aus dem Nachbarordner des Pakets.
- **SKILL.md-Dateien:** keine Prompt-Injection, keine versteckten Anweisungen, keine fremden URLs, keine Aufforderung zum Live-Laden von Anleitungen. Jeder Skill endet mit „Nichts wird veröffentlicht – du lädst hoch“.
- **Schreibzugriff:** Mehrere Skills legen `~/.claude/youtube/voice.md` an, wenn die Datei fehlt (Stimmprofil). Das ist harmlos, liegt aber außerhalb des Repos und geht mit dem Container verloren. Bei uns gelten stattdessen `faceless-videos/FORMAT.md` und `COPYWRITING.md`.
- `yt-viral` empfiehlt `yt-dlp` für öffentliche Kanallisten, nie mit Login. Bei uns nur nach Rückfrage, und keine fremden Videos herunterladen.

## Fachliche Einschränkungen (kein Sicherheitsproblem)
- `hookscore.py` und `title.py` arbeiten mit **englischen** Wortlisten („you“, „why“, „lose“ …). Deutsche Hooks bekommen deshalb zu niedrige Werte bei Ansprache, Neugier und Einsatz. Für Business Bruder zählen weiterhin `pipeline/skript_check.py` und die Gemini-Testzuschauer. Die Längen- und Zahlenprüfung von `title.py` ist dagegen sprachunabhängig brauchbar.
- `yt-plan` schlägt 3 Uploads pro Woche für Kanäle mit Langvideos vor. Unser Plan (1 Short pro Tag) hat Vorrang.
- Die Skills sind US-geprägt. Deutsches/EU-Recht hat Vorrang (UWG: keine erfundenen Zahlen, KI-Kennzeichnung, Musik-Namensnennung).

## Urteil: **APPROVE**
Übernommen nach `.claude/skills/yt-*`. Die Lizenz liegt als `.claude/skills/LICENSE-youtube-agent-skill-MIT.txt` bei. Die Dateien wurden unverändert übernommen.
