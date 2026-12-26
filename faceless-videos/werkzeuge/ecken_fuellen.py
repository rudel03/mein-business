"""Schwarze Objektiv-Ecken in KI-Clips entfernen (magi_2 baut sie bei „fisheye“ oft ein), 0 Credits.
Aufruf: python3 werkzeuge/ecken_fuellen.py <ein.mp4> <aus.mp4>
Zieht je Bildspalte nur den Rand oben/unten nach außen, die Bildmitte bleibt unverändert. Ton wird nicht übernommen."""
import subprocess, sys
import cv2, numpy as np
ein, aus = sys.argv[1:3]
c = cv2.VideoCapture(ein); fps = c.get(5); B = []
while (r := c.read())[0]: B.append(r[1])
h, w = B[0].shape[:2]
hell = np.max([b.max(2) for b in B[::6]], 0) > 34            # irgendwann heller als Schwarz = Bild
hell = cv2.morphologyEx(hell.astype(np.uint8), cv2.MORPH_OPEN, np.ones((9, 9)))
oben = hell.argmax(0).astype(float); unten = hell[::-1].argmax(0).astype(float)
def rand(x):                                                # glatte Kurve + Sicherheitsabstand, nur wo wirklich Schwarz ist
    x = np.maximum.accumulate(x[:w // 2][::-1])[::-1].tolist() + np.maximum.accumulate(x[w // 2:]).tolist()
    x = np.where(np.array(x) > 6, np.array(x) + 44, 0); return cv2.GaussianBlur(x.astype(np.float32)[None], (0, 0), 14)[0]
o, u = rand(oben), rand(unten); print("Rand oben/unten max px:", o.max(), u.max())
y = np.linspace(-1, 1, h, dtype=np.float32)[:, None]; p = 3
weg = np.where(y < 0, o[None], u[None]) / (h / 2)
sy = (y * (1 - weg * np.abs(y) ** p) + 1) * (h - 1) / 2
sx = np.tile(np.arange(w, dtype=np.float32), (h, 1))
ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{w}x{h}", "-r", str(fps), "-i", "-", "-c:v", "libx264", "-crf", "14", "-preset", "fast", "-pix_fmt", "yuv420p", aus], stdin=subprocess.PIPE)
for b in B: ff.stdin.write(cv2.remap(b, sx, sy.astype(np.float32), cv2.INTER_CUBIC).tobytes())
ff.stdin.close(); ff.wait()
