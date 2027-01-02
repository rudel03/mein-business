#!/bin/bash
# Einstiegs-Bilder einer Knet-Szene als Streifen (0/0,4/0,8/1,2/1,7 s) für hook_test.py. Aufruf im Arbeitsordner: einstieg_streifen.sh <szene> A B C -> <szene>_A.jpg …
# Die Szene wählt den Einstieg über L[0].hook (siehe engine/scenes/katze_knete.js).
export NODE_PATH=$(npm root -g); K="$(cd "$(dirname "$0")/../engine" && pwd)/knete.mjs"; S=$1; shift
for h in "$@"; do ( python3 -c "import json;json.dump(dict(scene='$S',total=5,look=2,env=[.5]*200,lines=[dict(i=0,s='E',text='x',start=.05,dur=4.5,hook='$h',words=[])]),open('p_${S}_$h.json','w'))"; timeout 100 node "$K" p_${S}_$h.json ${S}_$h --stills 0,.4,.8,1.2,1.7 --size 405 </dev/null 2>&1 | grep -v Bild; montage ${S}_${h}_0?.jpg -tile 5x1 -geometry +0+0 ${S}_$h.jpg ) & done; wait
