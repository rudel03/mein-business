# Sicherheitsprüfung Design-Skills (02.12.2026)

Anlass: Inhaber schickte ein TikTok (Skills „Emil Kowalski Design“, „Impeccable“, „Taste“ + Figma-MCP + Playwright für professionelle Websites). Geprüft mit SkillSpector v2.13.7 (`--no-llm`), jeder HIGH/CRITICAL-Fund im Quelltext nachgelesen, SKILL.md jeweils vollständig gelesen.

| Skill | Quelle (Commit) | SkillSpector | Nachgelesen | Urteil |
|---|---|---|---|---|
| emil-design-eng | github.com/emilkowalski/skill (cdc447a), MIT | 0/100, LOW, SAFE, 1 Datei, keine Skripte | ganz gelesen (684 Zeilen): reine Gestaltungs- und Animationsregeln | **APPROVE** → `.claude/skills/emil-design-eng/` |
| impeccable | github.com/pbakaus/impeccable (b539465), Apache 2.0 | 100/100 CRITICAL, 52 Funde | Fehlalarme: Doku erwähnt `.claude/settings.local.json` (eigener Hook), Wörter wie „Skipping is allowed“, Tastatur-Hinweise. ABER: SKILL.md startet einen Launcher, der beim ersten Lauf ein fertiges Binärprogramm aus dem Internet lädt; 15.500 Zeilen Skripte; Hook-Installation in Agent-Einstellungen | **CAUTION** → nicht installiert. Nur Regeln (craft-floor.md) als Lesestoff genutzt |
| taste-skill (design-taste-frontend 2.5.1) | github.com/Leonxlnx/taste-skill (952435f), MIT | 96/100 CRITICAL (ohne 38 MB Bildmaterial gescannt; voller Scan lief in Timeout) | Fehlalarme: HTML-Kommentar, Doku, Installationspfade. ABER: Frontmatter registriert einen **Stop-Hook**, der bei jedem Antwort-Ende `node gate.mjs` ausführt; Skripte starten Chrome/Server und holen URLs; Hausregel 9 verbietet echte Hausnummer/Telefon (für Beispielseiten gedacht, passt nicht zu echtem Kunden) | **CAUTION** → nicht installiert. Gestaltungsregeln (SKILL.md, sections.md Abschnitt 4 „Place“) von Hand angewandt |

Ergebnis: Nur `emil-design-eng` wird als Skill übernommen. Impeccable und Taste werden nicht ausgeführt; ihre Gestaltungsregeln fließen als Text in die Arbeit ein (Fotos tragen die Seite, ein Abschnitt pro Bildschirm, keine Eyebrows, keine Kartenraster, Hover-Ebene, eine Eintrittsanimation).
