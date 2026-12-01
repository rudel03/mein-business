#!/usr/bin/env bash
# Prüft alle Skills (oder einen Pfad) mit SkillSpector, nur statisch (--no-llm), Bericht als JSON + Kurzliste.
# Aufruf: tools/scan-skills.sh [pfad]   (Standard: .claude/skills)
set -euo pipefail
cd "$(dirname "$0")/.."
TARGET="${1:-.claude/skills}"; OUT="${OUT:-sicherheit/scans}"; mkdir -p "$OUT"
for d in "$TARGET"/*/; do
  [ -f "$d/SKILL.md" ] || continue; n=$(basename "$d")
  skillspector scan "$d" --no-llm --format json --output "$OUT/$n.json" >/dev/null 2>&1 || true
  python3 -I -c "import json,sys;d=json.load(open(sys.argv[1]));r=d.get('risk_assessment') or {};print(f\"{sys.argv[2]:28s} {r.get('score','?'):>4} {r.get('severity','?'):9s} {r.get('recommendation','?')}  ({len(d.get('issues',[]))} Funde)\")" "$OUT/$n.json" "$n" 2>/dev/null || echo "$n  SCAN FEHLGESCHLAGEN"
done
