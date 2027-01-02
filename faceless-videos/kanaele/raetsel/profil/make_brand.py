# Logo + YouTube-Banner für „One Minute Riddle“ (0 Credits, reproduzierbar): python3 -I make_brand.py
import math, random, os
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(HERE, '../../../engine/fonts/')
# Farbvarianten: BRAND=navy (freigegeben 21.12.) | gelb | rot | schwarz; OUT = Zielordner (Standard: dieser Ordner)
PAL = {'navy': dict(BG=(20, 33, 61), PAT=(30, 48, 88), RING=(255, 255, 255), FACE=(255, 200, 61), FACE2=(255, 216, 110), INK=(17, 24, 39), T=(255, 255, 255), ACC=(255, 200, 61), SUB=(220, 226, 240)),
       'gelb': dict(BG=(255, 200, 61), PAT=(242, 182, 40), RING=(17, 24, 39), FACE=(255, 255, 255), FACE2=(255, 236, 190), INK=(17, 24, 39), T=(17, 24, 39), ACC=(214, 40, 57), SUB=(60, 50, 20)),
       'rot': dict(BG=(206, 38, 54), PAT=(188, 28, 44), RING=(255, 255, 255), FACE=(255, 200, 61), FACE2=(255, 216, 110), INK=(17, 24, 39), T=(255, 255, 255), ACC=(255, 200, 61), SUB=(255, 228, 230)),
       'schwarz': dict(BG=(14, 14, 16), PAT=(30, 30, 34), RING=(255, 255, 255), FACE=(0, 214, 255), FACE2=(110, 232, 255), INK=(14, 14, 16), T=(255, 255, 255), ACC=(0, 214, 255), SUB=(200, 200, 205))}
C = PAL[os.environ.get('BRAND', 'navy')]; OUT = os.environ.get('OUT', HERE)
NAVY, NAVY2, YEL, WHITE, INK = C['BG'], C['PAT'], C['FACE'], C['RING'], C['INK']
def font(n, s): return ImageFont.truetype(F + n, s)

def stopwatch(d, cx, cy, r, prog=0.75):
    """Stoppuhr: weißer Ring, Krone, gelbes Zifferblatt, 60 Striche, Rest-Sektor, großes ?"""
    o = r * 0.16
    d.rounded_rectangle((cx - r * 0.2, cy - r - o * 2.3, cx + r * 0.2, cy - r - o * 1.0), r * 0.05, fill=WHITE)           # Krone
    d.rectangle((cx - r * 0.08, cy - r - o * 1.1, cx + r * 0.08, cy - r + o * 0.2), fill=WHITE)                         # Hals
    a = math.radians(-45); bx, by = cx + math.sin(a) * (r + o * 0.6), cy - math.cos(a) * (r + o * 0.6)                   # Seitenknopf
    d.polygon([(bx + math.cos(a) * r * 0.1 - math.sin(a) * 0, by + math.sin(a) * r * 0.1), (bx - math.cos(a) * r * 0.1, by - math.sin(a) * r * 0.1),
               (bx - math.cos(a) * r * 0.1 + math.sin(a) * o * 1.2, by - math.sin(a) * r * 0.1 - math.cos(a) * o * 1.2),
               (bx + math.cos(a) * r * 0.1 + math.sin(a) * o * 1.2, by + math.sin(a) * r * 0.1 - math.cos(a) * o * 1.2)], fill=WHITE)
    d.ellipse((cx - r - o, cy - r - o, cx + r + o, cy + r + o), fill=WHITE)
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=YEL)
    d.pieslice((cx - r * 0.93, cy - r * 0.93, cx + r * 0.93, cy + r * 0.93), -90, -90 + 360 * prog, fill=C['FACE2'])   # verstrichene Zeit heller
    for i in range(60):
        an = math.radians(i * 6); L = r * (0.16 if i % 5 == 0 else 0.08); w = r * (0.045 if i % 5 == 0 else 0.022)
        x0, y0 = cx + math.sin(an) * (r * 0.9), cy - math.cos(an) * (r * 0.9); x1, y1 = cx + math.sin(an) * (r * 0.9 - L), cy - math.cos(an) * (r * 0.9 - L)
        d.line((x0, y0, x1, y1), fill=INK, width=max(1, int(w)))
    fq = font('Anton-Regular.ttf', int(r * 1.35)); d.text((cx, cy + r * 0.02), '?', font=fq, fill=INK, anchor='mm')

def bg(img, n, seed=4):
    d = ImageDraw.Draw(img); W, H = img.size; random.seed(seed)
    for _ in range(n):  # verstreute, blasse Fragezeichen als Muster
        s = random.randint(int(H * 0.06), int(H * 0.16)); f = font('Anton-Regular.ttf', s)
        t = Image.new('RGBA', (s * 2, s * 2), (0, 0, 0, 0)); ImageDraw.Draw(t).text((s, s), '?', font=f, fill=NAVY2 + (255,), anchor='mm')
        t = t.rotate(random.uniform(-30, 30), resample=Image.BICUBIC); img.paste(t, (random.randint(-s, W), random.randint(-s, H)), t)

# Logo 800×800 (4-fach überabgetastet)
S = 3200; lg = Image.new('RGB', (S, S), NAVY); bg(lg, 40)
stopwatch(ImageDraw.Draw(lg), S / 2, S * 0.545, S * 0.30)
lg.resize((800, 800), Image.LANCZOS).save(os.path.join(OUT, 'logo-800.png'))

# Banner 2560×1440 (2-fach); alles Wichtige im Sicherbereich 1546×423 (Mitte)
k = 2; W, H = 2560 * k, 1440 * k; bn = Image.new('RGB', (W, H), NAVY); bg(bn, 90, seed=9); d = ImageDraw.Draw(bn)
sx0, sy0 = (2560 - 1546) / 2 * k, (1440 - 423) / 2 * k; sh = 423 * k
stopwatch(d, sx0 + 175 * k, sy0 + sh * 0.56, 132 * k)
ft = font('Anton-Regular.ttf', 150 * k); x = sx0 + 410 * k; y = sy0 + sh * 0.47
for word, col in (('ONE ', C['T']), ('MINUTE ', C['ACC']), ('RIDDLE', C['T'])):
    d.text((x, y), word, font=ft, fill=col, anchor='ls'); x += d.textlength(word, font=ft)
d.text((sx0 + 414 * k, sy0 + sh * 0.80), 'new riddles every week  ·  can you solve them?', font=font('Kalam-Bold.ttf', 49 * k), fill=C['SUB'], anchor='ls')
bn.resize((2560, 1440), Image.LANCZOS).save(os.path.join(OUT, 'banner-2560x1440.jpg'), quality=92)
tw = d.textlength('new riddles every week  ·  can you solve them?', font=font('Kalam-Bold.ttf', 49 * k)) / k
print('Rand rechts Titel/Slogan:', round(1546 + (2560 - 1546) / 2 - x / k), round(1546 + (2560 - 1546) / 2 - 414 - (2560 - 1546) / 2 - tw))
