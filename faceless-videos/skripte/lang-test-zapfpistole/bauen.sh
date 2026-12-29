ffmpeg -v error -y -framerate 24 -i fr/%05d.jpg -i mix.wav -t 60 -vf "noise=alls=2:allf=t,format=yuv420p" -c:v libx264 -preset veryfast -crf 18 -c:a aac -b:a 192k -movflags +faststart film.mp4
