# 🛡️ Skill Inspector: find-skills und vier Three.js-Skills (29.12.2026)

Anlass: Inhaber, 29.12.2026: „installier find skills. wenn du das hättest würdest du schon längst danach suchen und selber installieren und nutzen“.

| Ziel | Quelle und Stand | Scan (SkillSpector 2.13.7, `--no-llm`) | Urteil |
|---|---|---|---|
| `find-skills` | github.com/vercel-labs/skills @ cf40f6eb937e8ec9212250622e95d59b276f6802, MIT, nur eine SKILL.md | 20/100, LOW, SAFE | **APPROVE** |
| Suchprogramm `skills` | npm `skills@1.12.2` (sha512-pXKuBx29…oRbeQ==) | 100/100, 11 HIGH, alle nachgelesen | **CAUTION** (nur zum Suchen, mit Schalter) |
| `threejs-lighting`, `-materials`, `-postprocessing`, `-animation` | github.com/cloudai-x/threejs-skills @ 9dd1234d3a3bbc23be6d0d46bce63c2962b940c6, MIT, nur Text | je 0/100, SAFE | **APPROVE** |

## HIGH-Funde im Suchprogramm, im Quelltext gelesen
- RA1 (7×, `config.mjs`, `update.mjs`, `cli.mjs`, `install.mjs`): Hilfetexte und Kommentare wie „Update skill“, kein Selbst-Umbau. Fehlalarm.
- P6 `gitignore.mjs:280`: gibt gelesene .gitignore-Regeln zurück. Fehlalarm.
- E2 `libs/@kwsites/file-exists.mjs:533`: übliche `debug`-Bibliothek, liest nur Variablen mit `DEBUG_`. Fehlalarm.
- P1 `output.mjs:457`: Windows-Hinweis „enable Developer Mode“. Fehlalarm.
- AS1 `docs/agents.md:12`: Tabelle der Installationsordner. Fehlalarm.

## Warum trotzdem CAUTION
- Sendet ohne Schalter Nutzungsdaten an skills.sh (`telemetry.mjs`). `DISABLE_TELEMETRY=1` schaltet das ab.
- `npx skills` ohne Version lädt immer den neuesten, ungeprüften Stand.
- `skills add` installiert fremde Anweisungen direkt. Die Prüfung hier deckt nur 1.12.2 und keinen einzigen gefundenen Skill ab.

## Regeln
1. Suchen nur über `tools/find-skills.sh <wörter>` (feste Version, keine Nutzungsdaten).
2. Nie `npx skills add` oder `update`. Gefundenes klonen, mit `skill-inspector` prüfen, nur das Nötige kopieren.
3. Bevorzugt reine Text-Skills mit freier Lizenz und vielen Installationen.

Nicht übernommen: majidmanzarpour/threejs-game-skills (Spiele, Installationsskript, fremde 3D-Dienste, für uns unnötig).
