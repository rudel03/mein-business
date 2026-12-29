#!/bin/bash
# Aus dem Arbeitsordner mit plan.json starten: rendert N Teile parallel (Standard 6) -> bild.mp4
export NODE_PATH=$(npm root -g); K="$(cd "$(dirname "$0")/../../engine" && pwd)/knete.mjs"; N=${1:-6}
C=($(python3 -c "import json;T=json.load(open('plan.json'))['total'];print(0,*[round(T*k/$N*30)/30 for k in range(1,$N)],T)")); rm -f teile.txt
for ((i=0;i<N;i++)); do node $K plan.json teil$i.mp4 --from ${C[$i]} --to ${C[$((i+1))]} > teil$i.log 2>&1 & echo "file teil$i.mp4" >> teile.txt; done; wait
ffmpeg -y -v error -f concat -i teile.txt -c copy bild.mp4; ffprobe -v error -show_entries stream=nb_frames,width,height,duration -of csv bild.mp4
