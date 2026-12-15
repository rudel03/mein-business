#!/usr/bin/env bash
# Komplette Referenz-Analyse eines Videos (Bild + Ton + Bewegung über jedes Bild).
# Aufruf: pipeline/referenz.sh <video> <kanal-id> [nr]
#   → kanaele/<kanal>/referenzen/<nr>/  (analyse.md, bewegung.md, tempo_kurve.png, Kontaktbögen)
# Danach zusätzlich (optional, kostet Higgsfield-Credits): KI-Videoanalyse über Higgsfield video_analysis (Claude startet sie per Tool)
#   und das Ergebnis als ki_analyse.md in denselben Ordner legen.
set -euo pipefail
cd "$(dirname "$0")/.."
V="$1"; K="$2"; N="${3:-$(printf %02d $(( $(ls -d kanaele/$K/referenzen/*/ 2>/dev/null | wc -l) + 1 )))}"
O="kanaele/$K/referenzen/$N"; mkdir -p "$O"
python3 -I pipeline/analyse_referenz.py "$V" "$O" | tail -n +1 > /dev/null
python3 -I pipeline/analyse_bewegung.py "$V" "$O" > /dev/null
echo "fertig: $O"; ls "$O"
