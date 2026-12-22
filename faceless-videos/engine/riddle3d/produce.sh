#!/bin/bash
# produce.sh <folge> <arbeitsordner>  – rendert in 2 Teilen parallel, fügt Bild + Ton zusammen (etwas unter 1 Minute, ohne Musik)
set -e; cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); E=$1; W=$2/$E; A=../../kanaele/raetsel/en/$E/audio/mix.wav; mkdir -p $W
node render.mjs $E $W/1.mp4 --range 0 900 2>$W/1.log & P=$!; node render.mjs $E $W/2.mp4 --range 900 1800 2>$W/2.log; wait $P
printf "file '1.mp4'\nfile '2.mp4'\n" > $W/l.txt
# Stellen aus "fast" (script.json): jedes zweite Bild weglassen = doppeltes Tempo
SEL=$(python3 -c "import json;print('not('+'+'.join(f'between(n,{round(a*30)},{round(b*30)-1})*mod(n+{round(a*30)},2)' for a,b in json.load(open('../../kanaele/raetsel/en/$E/script.json'))['fast'])+')')")
ffmpeg -y -v error -f concat -i $W/l.txt -i $A -filter_complex "[0:v]select='$SEL',setpts=N/30/TB[v]" -map '[v]' -map 1:a -c:v libx264 -preset slow -crf 20 -profile:v high -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart $2/$E-no-music.mp4
