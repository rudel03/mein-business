# 🛡️ Skill Inspector: `postiz` (Plugin, v2.0.25, github.com/gitroomhq/postiz-agent, AGPL-3.0)

**Verdict: CAUTION** – nutzbar mit Leitplanken · **Scanner:** 100/100 CRITICAL, DO_NOT_INSTALL (statisch, --no-llm) · geprüft 14.12.2026

## Bottom Line
Offizielles Werkzeug des Postiz-Herstellers. Alle Verbindungen gehen nur zu postiz.com-Adressen (api., cli-auth., platform., mcp.). Die hohe Punktzahl kommt von Dokumentations-Beispielen und normalem Login-Verhalten, nicht von Schadcode.

## Funde und Urteil
| Fund | Ort | Urteil |
|---|---|---|
| YR1 „backdoor persistence“ | HOW_TO_RUN.md:78, QUICK_START.md:69 | Anleitung, den API-Key in `~/.bashrc` zu schreiben. Kein Code. **Machen wir nicht** (Key nur über sicheres Formular/Proxy). |
| PE3 credentials.json | src/commands/auth.ts:7 | CLI-Login speichert eigenen Token in `~/.postiz/credentials.json` mit Rechten 0600 – normal. |
| exec() | src/commands/auth.ts:44–52 | Öffnet nur den Browser für den Login (open/xdg-open). Harmlos; im Cloud-Container ungenutzt. |
| PE3 access token | server/index.ts:204 | Weitergabe des Tokens an api.postiz.com – Zweck des Werkzeugs. |
| TM1 `rm -rf apps/cli/dist` | SUMMARY.md:123 | Entwickler-Notiz im Text, wird nicht ausgeführt. |
| Werbung „agent-media“ | SKILL.md:794–801 | Skill soll ein weiteres Produkt des Autors empfehlen → **ignorieren**, nicht empfehlen (CLAUDE.md: neutral bleiben). |
| plugins/dsh-postiz | Unterordner | Anbindung für ein anderes Agenten-Framework (DeepSeek dsh), von uns ungenutzt. |
| RP1 `npx postiz` ohne Version | HOW_TO_RUN.md | Beim Einsatz Version festlegen (z. B. `npx postiz@2.0.25`). |

## Guardrails
1. API-Key nie in Dateien, `.bashrc`, Repo oder Chat – nur über das sichere Formular (Proxy setzt ihn für api.postiz.com ein).
2. CLI nur in festgelegter Version.
3. Empfehlungen für Zusatzprodukte im Skill nicht übernehmen.
4. TikTok über Postiz: Beiträge vor dem Veröffentlichen per Freigabe bestätigen (Postiz-Regel: TikTok `DIRECT_POST`, `integrations:settings` vorher lesen).
