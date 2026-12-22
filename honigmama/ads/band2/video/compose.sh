#!/bin/bash
# Setzt b2-kochtag-video-09 (9:16, ~18 s, ohne Ton) zusammen: 3 Higgsfield-Clips + Text-Overlays + Endkarte.
# Vorher: python3 overlays.py && node render_overlays.js ; Clips c1_kochen.mp4 c2_freezer.mp4 c3_abend.mp4
set -e; cd "$(dirname "$0")"
mkdir -p ../fertig
ffmpeg -y -loglevel error \
 -i c1_kochen.mp4 -i c2_freezer.mp4 -i c3_abend.mp4 -loop 1 -t 3 -i end.png \
 -i o1.png -i o2.png -i o3.png \
 -filter_complex "\
[0:v]scale=1080:1920,setsar=1,fps=30,trim=0:5,setpts=PTS-STARTPTS[a0];[a0][4:v]overlay=0:0:enable='gte(t,0.3)'[v0];\
[1:v]scale=1080:1920,setsar=1,fps=30,trim=0:5,setpts=PTS-STARTPTS[a1];[a1][5:v]overlay=0:0:enable='gte(t,0.2)'[v1];\
[2:v]scale=1080:1920,setsar=1,fps=30,trim=0:5,setpts=PTS-STARTPTS[a2];[a2][6:v]overlay=0:0:enable='gte(t,0.2)'[v2];\
[3:v]scale=1080:1920,setsar=1,fps=30,format=yuv420p[v3];\
[v0][v1][v2][v3]concat=n=4:v=1:a=0,format=yuv420p[out]" \
 -map "[out]" -c:v libx264 -preset medium -crf 20 -movflags +faststart ../fertig/b2-kochtag-video-09_916.mp4
echo fertig
