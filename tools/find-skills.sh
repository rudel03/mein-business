#!/usr/bin/env bash
# Sucht Skills (Skill `find-skills`) mit der geprüften Version des Suchprogramms und ohne Nutzungsdaten zu senden.
# Nur zum SUCHEN. Installiert wird erst nach Prüfung mit `skill-inspector` (Bericht nach sicherheit/), nie mit `npx skills add`.
# Geprüft: npm skills@1.12.2, sicherheit/BERICHT-2026-12-29-find-skills.md
set -euo pipefail
DISABLE_TELEMETRY=1 DO_NOT_TRACK=1 npx -y skills@1.12.2 find "$@"
