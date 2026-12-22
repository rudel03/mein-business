"""Bewegungstest rap-animiert: Comic-Figur rappt im Takt (0 Credits, kein KI-Video).
Aufruf: python3 -I pipeline/rap_test.py <ordner> <aus.mp4>   (Ordner: bg.webp + fig_<pose>_<mund>.webp, z. B. kanaele/rap-animiert/figuren/eminem)
Text und Trommel sind Platzhalter: kein echter Song, keine echten Lyrics."""
import sys, math, subprocess, wave, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
O, AUS = sys.argv[1:3]
W, H, FPS, BPM = 1080, 1920, 30, 90
B = 60 / BPM; BEATS = 12; N = int(BEATS * B * FPS)
FONT = 'engine/fonts/Anton-Regular.ttf'
R, Y, WS = (235, 22, 28), (255, 205, 20), (250, 246, 238)
# Zeilen: Start-Beat, Wörter (Text, Farbe, Achtelnoten), Einstellung: (Pose, Zoom, Zentrum y)
Z = [(0, [('THIS',WS),('IS',WS),('WHERE',WS),('YOUR',WS),('LYRICS',R),('HIT',Y)], ('a', 1.0, .5)),
     (3, [('EVERY',WS),('WORD',R),('ON',WS),('THE',WS),('BEAT',Y)], ('c', 1.0, .5)),
     (6, [('THE',WS),('FACE',R),('MOVES',WS),('WITH',WS),('THE',WS),('BARS',Y)], ('b', 1.0, .5)),
     (9, [('AND',WS),('THEN',WS),('IT',WS),('LOOPS',R),('AGAIN',Y)], ('c', 1.45, .36))]
bg = cv2.resize(cv2.imread(f'{O}/bg.webp'), (W, H), interpolation=cv2.INTER_LANCZOS4)
fig = {}
for p in 'abc':
    for m in ('m', 'eh', 'ah'):
        i = cv2.resize(cv2.imread(f'{O}/fig_{p}_{m}.webp', -1), (W, H), interpolation=cv2.INTER_LANCZOS4).astype(np.float32)
        i[..., :3] *= i[..., 3:] / 255
        fig[p + m] = i
rng = np.random.default_rng(4)
funken = rng.random((70, 4))
vig = 1 - .45 * np.clip(np.hypot(*np.meshgrid(np.linspace(-1, 1, W), np.linspace(-1, 1, H))) - .75, 0, 1)[..., None]
yv = np.arange(H)[:, None, None]
schatten = 1 - .62 * np.exp(-((yv - 1420) / 250.) ** 2)   # dunkler Verlauf hinter dem Text
def warp(img, z, cx, cy, dx=0, dy=0, rot=0, rand=cv2.BORDER_REFLECT):
    M = cv2.getRotationMatrix2D((cx, cy), rot, z); M[0, 2] += dx; M[1, 2] += dy
    return cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=rand)
def mund(wort, u):
    """Mundform aus den Buchstaben: M/B/P/W zu, A/O offen, Rest halb."""
    w = [c for c in wort if c.isalpha()]; form = []
    for c in w:
        f = 'm' if c in 'MBPFVW' else 'ah' if c in 'AO' else 'eh'
        if not form or form[-1] != f: form.append(f)
    if len(form) == 1: form.append('m' if form[0] != 'm' else 'eh')
    return form[min(int(u * len(form)), len(form) - 1)]
def text(img, woerter, k, u):
    pil = Image.fromarray(img[..., ::-1]); d = ImageDraw.Draw(pil)
    reihen = [woerter[:3], woerter[3:]]; n = 0; y = 1215
    for r in reihen:
        g = 190
        while sum(ImageFont.truetype(FONT, g).getlength(w) for w, _ in r) + 36 * (len(r) - 1) > 960: g -= 4
        f = ImageFont.truetype(FONT, g); x = (W - sum(f.getlength(w) for w, _ in r) - 36 * (len(r) - 1)) / 2
        for w, farbe in r:
            if n <= k:
                s = 1 + (.28 * (1 - u * 4) if n == k and u < .25 else 0)
                fs = ImageFont.truetype(FONT, int(g * s)); b = f.getlength(w)
                px = (x + b / 2, y + 95)
                d.text((px[0] + 7, px[1] + 9), w, font=fs, fill=(90, 0, 6) if farbe != R else (0, 0, 0), anchor='mm')
                d.text(px, w, font=fs, fill=farbe, anchor='mm', stroke_width=3, stroke_fill=(8, 3, 4))
            x += f.getlength(w) + 36; n += 1
        y += 205
    return np.asarray(pil)[..., ::-1].copy()
sr = 44100; ton = np.zeros(int(N / FPS * sr) + sr)
def schlag(t, s): i = int(t * sr); ton[i:i + len(s)] += s
t_ = np.arange(int(.35 * sr)) / sr
kick = np.sin(2 * np.pi * (48 * t_ + 9 * (1 - np.exp(-t_ * 30)))) * np.exp(-t_ * 9) * .8
snare = (rng.normal(size=t_.size) * .3 + np.sin(2 * np.pi * 190 * t_) * .25) * np.exp(-t_ * 18)
hat = np.diff(rng.normal(size=t_.size + 1)) * np.exp(-t_ * 70) * .07
for b in range(BEATS):
    schlag(b * B, snare if b % 2 else kick); schlag(b * B, hat); schlag((b + .5) * B, hat)
    if b % 4 == 2: schlag((b + .5) * B, kick * .8)
with wave.open(f'{AUS}.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(ton[:int(N / FPS * sr)], -1, 1) * 30000).astype(np.int16).tobytes())
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
    '-i', f'{AUS}.wav', '-c:v', 'libx264', '-crf', '17', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', AUS], stdin=subprocess.PIPE)
for fr in range(N):
    beat = fr / FPS / B; t2 = (fr // 2 * 2) / FPS / B          # Figur auf Zweiern (15 Bilder/s) wie Handzeichnung
    s, woerter, (pose, z0, cy) = [z for z in Z if z[0] <= beat + 1e-6][-1]
    lok = beat - s; puls = math.exp(-(beat % 1) * 5)
    k = int(lok * 2 + 1e-6); u = (lok * 2) % 1
    m = mund(woerter[k][0], u) if k < len(woerter) else 'm'
    nick = math.exp(-(t2 % 1) * 3.2); seite = math.sin(t2 * math.pi)
    # Kamera: Zoom-Kick am Schnitt, langsame Fahrt, Schlag
    cam = z0 * (1.03 + .02 * lok + .10 * math.exp(-lok * 7) + .018 * puls)
    wx, wy = 5 * math.sin(beat * 2.1), 5 * math.cos(beat * 1.7)
    b = warp(bg, 1.08 + (cam - 1) * .45, W / 2, H * .35, -seite * 9 + wx, wy).astype(np.float32)
    glut = np.array([18, 10, 1.0 * 60], np.float32) * puls * .5
    b += glut * (b.max(2, keepdims=True) / 255)
    # Schallringe hinter der Figur
    ring = np.zeros((H, W), np.uint8)
    for j in range(3):
        rad = int(260 + ((beat % 1) + j) * 230); cv2.circle(ring, (W // 2 + 90, int(H * .40)), rad, int(150 * max(0, 1 - rad / 950)), 5, cv2.LINE_AA)
    b[..., 2] += ring * .9
    f = fig[pose + m]
    f = warp(f, 1.10 * cam, W / 2, H * cy if z0 > 1 else H, seite * 12 + wx * 1.5, {'a': 235, 'b': 175, 'c': 150}[pose] * (1 if z0 == 1 else .4) + 20 * nick + wy, seite * 1.3, cv2.BORDER_CONSTANT)
    a = f[..., 3:] / 255
    sch = cv2.GaussianBlur(a[..., 0], (0, 0), 28)[..., None]
    b = b * (1 - .55 * sch); bild = b * (1 - a) + f[..., :3]
    # Funken vor der Figur
    for x, y, v, g in funken:
        py = int(((y - beat * (.05 + v * .12)) % 1) * H); px = int((x + .02 * math.sin(beat + v * 9)) * W)
        cv2.circle(bild, (px, py), 1 + int(g * 4), (40, 110 + 100 * g, 255), -1, cv2.LINE_AA)
    bild *= vig
    bild *= schatten
    if lok < .09 and fr: bild = bild * .4 + 255 * .6 * np.array([.35, .3, 1])
    ff.stdin.write(text(np.clip(bild, 0, 255).astype(np.uint8), woerter, k, u).tobytes())
ff.stdin.close(); ff.wait(); print('fertig', AUS, N, 'Bilder')
