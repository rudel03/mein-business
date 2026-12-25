#!/bin/bash
# produce.sh <folge> <arbeitsordner>  – rendert in 4 Teilen parallel (ein Kern je Teil), fügt Bild + Ton zusammen (unter 58 s, ohne Musik)
set -e; cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); E=$1; W=$2/$E; J=../../kanaele/raetsel/en/$E/script.json; A=../../kanaele/raetsel/en/$E/audio/mix.wav; mkdir -p $W
N=$(python3 -c "import json;print(round(json.load(open('$J')).get('end',60)*30))"); P=(); : > $W/l.txt
for i in 0 1 2 3; do node render.mjs $E $W/$i.mp4 --range $((N*i/4)) $((N*(i+1)/4)) 2>$W/$i.log & P+=($!); echo "file '$i.mp4'" >> $W/l.txt; done; for p in "${P[@]}"; do wait $p; done
# Stellen aus "fast" (script.json): jedes zweite Bild weglassen = doppeltes Tempo
SEL=$(python3 -c "import json;print('not('+('+'.join(f'between(n,{round(a*30)},{round(b*30)-1})*mod(n+{round(a*30)},2)' for a,b in json.load(open('$J'))['fast']) or '0')+')')")
ffmpeg -y -v error -f concat -i $W/l.txt -i $A -filter_complex "[0:v]select='$SEL',setpts=N/30/TB[v]" -map '[v]' -map 1:a -c:v libx264 -preset slow -crf 20 -profile:v high -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart $2/$E-no-music.mp4
