#!/bin/bash
# Rechnet ein fertiges Video auf < 7 MB (Grenze der Drive-Verbindung), HEVC 1080p: drive_klein.sh ein.mp4 aus.mp4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"); V=$(python3 -c "print(int(6.5e6*8/$D-104000))"); L=$(mktemp -u)
O=(-c:v libx265 -preset medium -b:v $V -pix_fmt yuv420p -tag:v hvc1)
ffmpeg -y -v error -i "$1" "${O[@]}" -x265-params "pass=1:stats=$L:log-level=error" -an -f null /dev/null &&
ffmpeg -y -v error -i "$1" "${O[@]}" -x265-params "pass=2:stats=$L:log-level=error" -c:a aac -b:a 96k -movflags +faststart "$2"; rm -f "$L"*; ls -l "$2"; sha256sum "$2"
