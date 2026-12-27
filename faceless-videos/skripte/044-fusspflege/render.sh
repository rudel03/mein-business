#!/bin/bash
# Aus dem Arbeitsordner mit plan.json starten: rendert 4 Teile parallel -> bild.mp4
export NODE_PATH=$(npm root -g); K="$(cd "$(dirname "$0")/../../engine" && pwd)/knete.mjs"
T=$(python3 -c "import json;print(json.load(open('plan.json'))['total'])")
C=($(python3 -c "T=$T;print(0,*[round(T*k/4*30)/30 for k in (1,2,3)],T)")); for i in 0 1 2 3; do node $K plan.json teil$i.mp4 --from ${C[$i]} --to ${C[$((i+1))]} > teil$i.log 2>&1 & done; wait
printf "file teil%s.mp4\n" 0 1 2 3 > teile.txt; ffmpeg -y -v error -f concat -i teile.txt -c copy bild.mp4; ffprobe -v error -show_entries stream=nb_frames,width,height,duration -of csv bild.mp4
