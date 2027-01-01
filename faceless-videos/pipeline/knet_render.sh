#!/bin/bash
# Rendert ein Knet-Video in 8 Teilen (je 4 gleichzeitig) und legt den Ton darunter.
#   pipeline/knet_render.sh skripte/<nr>      vorher: knet_plan.py und knet_ton.py
set -e; H="$(cd "$(dirname "$0")/.." && pwd)"; S="$(cd "$1" && pwd)"; T="$S/_tmp"; export NODE_PATH=$(npm root -g)
AUS=$(python3 -I -c "import json,os,sys;print(os.path.normpath(os.path.join(sys.argv[1],json.load(open(sys.argv[1]+'/video.json'))['out'])))" "$S"); D=$(python3 -I -c "import json,sys;print(json.load(open(sys.argv[1]))['total'])" "$T/plan.json")
python3 -I -c "
D=float('$D');n=round(D*30);g=[round(n*i/8) for i in range(9)]
for i in range(8): print(i,g[i]/30,g[i+1]/30)" | xargs -P 4 -L 1 sh -c 'node "'"$H"'/engine/knete.mjs" "'"$T"'/plan.json" "'"$T"'/teil$0.mp4" --from $1 --to $2 > "'"$T"'/teil$0.log" 2>&1'
for i in 0 1 2 3 4 5 6 7; do echo "file '$T/teil$i.mp4'"; done > "$T/teile.txt"; mkdir -p "$(dirname "$AUS")"
ffmpeg -y -v error -f concat -safe 0 -i "$T/teile.txt" -i "$T/ton.wav" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$AUS"; ls -la "$AUS"
