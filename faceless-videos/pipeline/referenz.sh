#!/usr/bin/env bash
# Komplette Referenz-Analyse eines Videos (Bild + Ton + Bewegung über jedes Bild).
# Aufruf: pipeline/referenz.sh <video> <kanal-id> [nr]
#   → kanaele/<kanal>/referenzen/<nr>/  (analyse.md, bewegung.md, tempo_kurve.png, Kontaktbögen)
# Enthält: Ton/Text (analyse.md), Bewegung über jedes Bild (bewegung.md, tempo_kurve.png), Gemini schaut das Video (gemini_analyse.md).
# Optional zusätzlich: Higgsfield video_analysis (≈ 1 Credit) → ki_analyse.md.
set -euo pipefail
cd "$(dirname "$0")/.."
V="$1"; K="$2"; N="${3:-$(printf %02d $(( $(ls -d kanaele/$K/referenzen/*/ 2>/dev/null | wc -l) + 1 )))}"
O="kanaele/$K/referenzen/$N"; mkdir -p "$O"
python3 -I pipeline/analyse_referenz.py "$V" "$O" | tail -n +1 > /dev/null
python3 -I pipeline/analyse_bewegung.py "$V" "$O" > /dev/null
python3 -I pipeline/analyse_gemini.py "$V" "$O" > /dev/null || echo "Gemini übersprungen (Kontingent/Schlüssel)"
echo "fertig: $O"; ls "$O"
