#!/usr/bin/env bash
# Installiert NVIDIA SkillSpector (Prüfprogramm für den Skill `skill-inspector`), festgelegt auf die geprüfte Version.
# Quelle: https://github.com/NVIDIA/skillspector · v2.13.7 · Commit 4edb0465f336fde9f01e2de9691c16f93be27930 (geprüft 01.12.2026)
# Nie auf einen ungeprüften Stand (main/latest) wechseln – neue Versionen erst selbst mit skill-inspector prüfen.
set -euo pipefail
command -v skillspector >/dev/null && skillspector --version | grep -q "2.13.7" && { echo "skillspector 2.13.7 schon installiert"; exit 0; }
uv tool install --python 3.13 "git+https://github.com/NVIDIA/skillspector.git@4edb0465f336fde9f01e2de9691c16f93be27930"
skillspector --version
