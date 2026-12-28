#!/bin/bash
# Alle Endprüfungen eines fertigen Kurzvideos parallel (rund 1 Minute). Aufruf im Arbeitsordner: endpruefung.sh <video.mp4> -> Bericht + bogen.jpg (Kontaktbogen selbst ansehen)
V=$1; P="$(cd "$(dirname "$0")/.." && pwd)"; D="$PWD"
(timeout 110 python3 -I $P/pipeline/klar_test.py $V > klar.txt 2>&1)&
(cd $P && python3 pipeline/shorts_check.py check $D/$V > $D/check.txt 2>&1)&
(ffmpeg -nostats -hide_banner -i $V -vf blackdetect=d=0.1,freezedetect=n=0.0008:d=0.6 -af ebur128=framelog=quiet -f null - 2>&1 | grep -E "black_start|freeze_|^ +I:|Peak|LRA:" > tech.txt)&
(ffmpeg -y -v error -i $V -vf fps=1/1.6,scale=300:-1,tile=8x4 -frames:v 1 bogen.jpg)&
wait; ffprobe -v error -show_entries format=duration,size -of csv $V; cat tech.txt check.txt klar.txt | cut -c1-900
