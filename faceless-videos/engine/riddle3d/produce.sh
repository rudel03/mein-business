#!/bin/bash
# produce.sh <folge> <arbeitsordner>  – rendert in 2 Teilen parallel, fügt Bild + Ton zusammen (1.800 Bilder, 60,000 s, ohne Musik)
set -e; cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); E=$1; W=$2/$E; A=../../kanaele/raetsel/en/$E/audio/mix.wav; mkdir -p $W
node render.mjs $E $W/1.mp4 --range 0 900 2>$W/1.log & P=$!; node render.mjs $E $W/2.mp4 --range 900 1800 2>$W/2.log; wait $P
printf "file '1.mp4'\nfile '2.mp4'\n" > $W/l.txt
ffmpeg -y -v error -f concat -i $W/l.txt -i $A -map 0:v -map 1:a -c:v libx264 -preset slow -crf 17 -profile:v high -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -t 60 -movflags +faststart $2/$E-60s-no-music.mp4
