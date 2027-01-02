import math, random, os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
FD = '/tmp/claude-0/s/301435197074/scratchpad/fonts/'; EF = '/home/user/mein-business/faceless-videos/engine/fonts/'
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/claude-0/s/301435197074/scratchpad/konzepte/'
def F(n, s, var=None):
    f = ImageFont.truetype((FD if os.path.exists(FD + n) else EF) + n, int(s))
    if var: f.set_variation_by_axes(var)
    return f
def fit(d, text, fn, size, maxw, var=None):
    while True:
        f = F(fn, size, var)
        if d.textlength(text, font=f) <= maxw: return f
        size *= 0.96
K = 2; BW, BH = 2560 * K, 1440 * K; SX, SY, SW, SH = (2560 - 1546) / 2 * K, (1440 - 423) / 2 * K, 1546 * K, 423 * K
L = 3200  # Logo-Arbeitsgröße
def save(lg, bn, name):
    lg.resize((800, 800), Image.LANCZOS).save(OUT + name + '_logo.png'); bn.resize((2560, 1440), Image.LANCZOS).save(OUT + name + '_banner.jpg', quality=92)
def radial(size, c_in, c_out, cx=0.5, cy=0.5, rad=0.75):
    W, H = size; g = Image.new('RGB', (W // 8, H // 8)); px = g.load()
    for y in range(H // 8):
        for x in range(W // 8):
            k = min(1, math.hypot(x / (W / 8) - cx, (y / (H / 8) - cy) * H / W) / rad); px[x, y] = tuple(int(c_in[i] + (c_out[i] - c_in[i]) * k) for i in range(3))
    return g.resize(size, Image.BICUBIC)
def glow(img, xy, r, col, a=150):
    gl = Image.new('RGBA', img.size, (0, 0, 0, 0)); ImageDraw.Draw(gl).ellipse((xy[0] - r, xy[1] - r, xy[0] + r, xy[1] + r), fill=col + (a,))
    img.paste(gl.filter(ImageFilter.GaussianBlur(r * 0.45)), (0, 0), gl.filter(ImageFilter.GaussianBlur(r * 0.45)))

# ---------- K1 Glühbirne: Idee = Fragezeichen-Glühfaden, lila Nacht, freundlich-rund ----------
def bulb(img, cx, cy, r):
    glow(img, (cx, cy), r * 1.9, (255, 196, 70), 170); d = ImageDraw.Draw(img)
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(255, 246, 214), outline=(40, 20, 70), width=int(r * 0.07))
    nw = r * 0.55; ny = cy + r * 0.82
    neck = [(cx - r * 0.66, cy + r * 0.66), (cx + r * 0.66, cy + r * 0.66), (cx + nw, ny + r * 0.27), (cx - nw, ny + r * 0.27)]
    d.polygon(neck, fill=(255, 246, 214)); lw = int(r * 0.07)
    d.line([neck[0], neck[3]], fill=(40, 20, 70), width=lw); d.line([neck[1], neck[2]], fill=(40, 20, 70), width=lw)
    for i in range(3):
        y0 = ny + r * 0.25 + i * r * 0.2; d.rounded_rectangle((cx - nw, y0, cx + nw, y0 + r * 0.17), r * 0.06, fill=(150, 156, 176) if i % 2 == 0 else (120, 126, 150), outline=(40, 20, 70), width=int(r * 0.035))
    d.pieslice((cx - r * 0.25, ny + r * 0.78, cx + r * 0.25, ny + r * 1.12), 0, 180, fill=(40, 20, 70))
    d.text((cx, cy + r * 0.02), '?', font=F('Fredoka.ttf', r * 1.55, [700, 100]), fill=(255, 122, 26), anchor='mm', stroke_width=int(r * 0.03), stroke_fill=(214, 80, 10))
    for a in (-180, -150, -120, -90, -60, -30, 0):  # Strahlen nur oben/seitlich
        an = math.radians(a); r0, r1 = r * 1.22, r * 1.45
        d.line((cx + math.cos(an) * r0, cy + math.sin(an) * r0, cx + math.cos(an) * r1, cy + math.sin(an) * r1), fill=(255, 214, 90), width=int(r * 0.07))
def k1():
    lg = radial((L, L), (92, 46, 160), (34, 16, 66)); bulb(lg, L / 2, L * 0.43, L * 0.24)
    bn = radial((BW, BH), (92, 46, 160), (30, 14, 58), rad=0.6); bulb(bn, SX + 190 * K, SY + SH * 0.44, 118 * K); d = ImageDraw.Draw(bn)
    f = fit(d, 'One Minute Riddle', 'Fredoka.ttf', 175 * K, SW - 450 * K, [700, 100]); d.text((SX + 400 * K, SY + SH * 0.52), 'One Minute Riddle', font=f, fill=(255, 255, 255), anchor='ls')
    d.text((SX + 404 * K, SY + SH * 0.80), 'a bright idea in 60 seconds?', font=F('Fredoka.ttf', 62 * K, [500, 100]), fill=(255, 205, 110), anchor='ls')
    save(lg, bn, 'k1_gluehbirne')

# ---------- K2 Digital-Timer: schwarz, rote LED-Anzeige, Sport-/Quiz-Show-Gefühl ----------
def display(img, x0, y0, w, h, txt):
    d = ImageDraw.Draw(img); d.rounded_rectangle((x0, y0, x0 + w, y0 + h), h * 0.14, fill=(24, 24, 28), outline=(70, 70, 78), width=int(h * 0.04))
    f = fit(d, txt, 'Orbitron.ttf', h * 0.78, w * 0.86, [900]); ghost = '8:88' if ':' in txt else '8' * len(txt)
    d.text((x0 + w / 2, y0 + h / 2), ghost, font=f, fill=(48, 20, 22), anchor='mm')
    gl = Image.new('RGBA', img.size, (0, 0, 0, 0)); ImageDraw.Draw(gl).text((x0 + w / 2, y0 + h / 2), txt, font=f, fill=(255, 40, 50, 255), anchor='mm')
    img.paste(gl.filter(ImageFilter.GaussianBlur(h * 0.05)), (0, 0), gl.filter(ImageFilter.GaussianBlur(h * 0.05)))
    d.text((x0 + w / 2, y0 + h / 2), txt, font=f, fill=(255, 70, 70), anchor='mm')
def k2():
    lg = radial((L, L), (40, 40, 46), (8, 8, 10)); display(lg, L * 0.13, L * 0.30, L * 0.74, L * 0.30, '1:00'); d = ImageDraw.Draw(lg)
    d.text((L / 2, L * 0.75), 'RIDDLE?', font=fit(d, 'RIDDLE?', 'Bungee-Regular.ttf', L * 0.16, L * 0.6), fill=(255, 255, 255), anchor='mm')
    bn = radial((BW, BH), (38, 38, 44), (6, 6, 8), rad=0.65); display(bn, SX, SY + SH * 0.12, 520 * K, SH * 0.76, '0:59'); d = ImageDraw.Draw(bn)
    x = SX + 580 * K; f = fit(d, 'ONE MINUTE', 'Bungee-Regular.ttf', 150 * K, SW - 600 * K)
    d.text((x, SY + SH * 0.47), 'ONE MINUTE', font=f, fill=(255, 255, 255), anchor='ls'); d.text((x, SY + SH * 0.88), 'RIDDLE', font=f, fill=(255, 60, 60), anchor='ls')
    save(lg, bn, 'k2_timer')

# ---------- K3 Comic/Pop-Art: Rasterpunkte, Sprechblase mit ?, „1 MIN!“-Stern ----------
def halftone(img, col, step, rmax):
    d = ImageDraw.Draw(img); W, H = img.size
    for y in range(0, H + step, step):
        for x in range(0, W + step, step):
            r = rmax * (0.35 + 0.65 * ((x + y) / (W + H))); xx = x + (step / 2 if (y // step) % 2 else 0); d.ellipse((xx - r, y - r, xx + r, y + r), fill=col)
def star(d, cx, cy, r, n, fill, ol, w):
    pts = [(cx + math.cos(math.pi * i / n - math.pi / 2) * (r if i % 2 == 0 else r * 0.72), cy + math.sin(math.pi * i / n - math.pi / 2) * (r if i % 2 == 0 else r * 0.72)) for i in range(2 * n)]
    d.polygon(pts, fill=fill, outline=ol, width=w)
def bubble(d, cx, cy, r, ow):
    d.polygon([(cx - r * 0.35, cy + r * 0.6), (cx - r * 0.75, cy + r * 1.2), (cx + r * 0.05, cy + r * 0.8)], fill=(0, 0, 0))
    d.ellipse((cx - r - ow, cy - r * 0.85 - ow, cx + r + ow, cy + r * 0.85 + ow), fill=(0, 0, 0))
    d.polygon([(cx - r * 0.32, cy + r * 0.55), (cx - r * 0.62, cy + r * 1.05), (cx + r * 0.02, cy + r * 0.7)], fill=(255, 255, 255)); d.ellipse((cx - r, cy - r * 0.85, cx + r, cy + r * 0.85), fill=(255, 255, 255))
    d.text((cx, cy + r * 0.05), '?', font=F('LuckiestGuy-Regular.ttf', r * 1.35), fill=(235, 30, 60), anchor='mm', stroke_width=int(ow * 0.6), stroke_fill=(0, 0, 0))
def k3():
    lg = Image.new('RGB', (L, L), (0, 186, 230)); halftone(lg, (0, 160, 210), 110, 32); d = ImageDraw.Draw(lg)
    bubble(d, L * 0.47, L * 0.47, L * 0.31, L * 0.03); star(d, L * 0.76, L * 0.25, L * 0.15, 12, (255, 222, 0), (0, 0, 0), int(L * 0.014))
    d.text((L * 0.76, L * 0.25), '1 MIN', font=F('LuckiestGuy-Regular.ttf', L * 0.065), fill=(0, 0, 0), anchor='mm')
    bn = Image.new('RGB', (BW, BH), (0, 186, 230)); halftone(bn, (0, 160, 210), 70 * K, 20 * K); d = ImageDraw.Draw(bn)
    bubble(d, SX + 175 * K, SY + SH * 0.42, 140 * K, 9 * K); star(d, SX + SW - 230 * K, SY + SH * 0.30, 95 * K, 12, (255, 222, 0), (0, 0, 0), 7 * K)
    d.text((SX + SW - 230 * K, SY + SH * 0.30), '1 MIN!', font=F('LuckiestGuy-Regular.ttf', 40 * K), fill=(0, 0, 0), anchor='mm')
    t = Image.new('RGBA', (BW, BH), (0, 0, 0, 0)); td = ImageDraw.Draw(t); f = fit(td, 'ONE MINUTE', 'LuckiestGuy-Regular.ttf', 135 * K, 720 * K)
    for dx, col, sw in ((14 * K, (0, 0, 0), 12 * K), (0, (255, 222, 0), 12 * K)):
        td.text((SX + 360 * K + dx, SY + SH * 0.42 + dx), 'ONE MINUTE', font=f, fill=col, anchor='ls', stroke_width=sw, stroke_fill=(0, 0, 0))
    f2 = fit(td, 'RIDDLE', 'LuckiestGuy-Regular.ttf', 175 * K, 720 * K)
    for dx, col in ((14 * K, (0, 0, 0)), (0, (255, 255, 255))): td.text((SX + 360 * K + dx, SY + SH * 0.80 + dx), 'RIDDLE', font=f2, fill=col, anchor='ls', stroke_width=12 * K, stroke_fill=(0, 0, 0))
    t = t.rotate(4, resample=Image.BICUBIC, center=(SX + 700 * K, SY + SH * 0.6)); bn.paste(t, (0, 0), t)
    save(lg, bn, 'k3_comic')

# ---------- K4 Sanduhr minimal: Creme + Petrol + Orange, ruhig-edel ----------
def hourglass(d, cx, cy, h, ink, sand, glass):
    w = h * 0.36; lw = int(h * 0.035)
    d.rounded_rectangle((cx - w * 1.12, cy - h / 2 - h * 0.07, cx + w * 1.12, cy - h / 2 + h * 0.01), h * 0.02, fill=ink)
    d.rounded_rectangle((cx - w * 1.12, cy + h / 2 - h * 0.01, cx + w * 1.12, cy + h / 2 + h * 0.07), h * 0.02, fill=ink)
    top = [(cx - w, cy - h / 2), (cx + w, cy - h / 2), (cx + w * 0.08, cy - h * 0.02), (cx - w * 0.08, cy - h * 0.02)]
    bot = [(cx - w * 0.08, cy + h * 0.02), (cx + w * 0.08, cy + h * 0.02), (cx + w, cy + h / 2), (cx - w, cy + h / 2)]
    d.polygon(top, fill=glass); d.polygon(bot, fill=glass)
    d.polygon([(cx - w * 0.55, cy - h * 0.22), (cx + w * 0.55, cy - h * 0.22), (cx + w * 0.08, cy - h * 0.02), (cx - w * 0.08, cy - h * 0.02)], fill=sand)
    d.line((cx, cy - h * 0.02, cx, cy + h * 0.36), fill=sand, width=int(h * 0.018))
    d.polygon([(cx - w * 0.85, cy + h / 2), (cx + w * 0.85, cy + h / 2), (cx, cy + h * 0.30)], fill=sand)
    d.line(top + [top[0]], fill=ink, width=lw, joint='curve'); d.line(bot + [bot[0]], fill=ink, width=lw, joint='curve')
    d.text((cx, cy - h * 0.33), '?', font=F('ArchivoBlack-Regular.ttf', h * 0.2), fill=ink, anchor='mm')
def k4():
    CR, PE, OR, GL = (246, 238, 225), (16, 76, 84), (240, 120, 40), (255, 252, 246)
    lg = Image.new('RGB', (L, L), CR); d = ImageDraw.Draw(lg); d.ellipse((L * 0.12, L * 0.12, L * 0.88, L * 0.88), fill=(234, 222, 202)); hourglass(d, L / 2, L / 2, L * 0.56, PE, OR, GL)
    bn = Image.new('RGB', (BW, BH), CR); d = ImageDraw.Draw(bn)
    for i in range(14): d.line((0, i * BH / 13, BW, i * BH / 13 - BH * 0.3), fill=(240, 230, 213), width=18 * K)
    hourglass(d, SX + 150 * K, SY + SH / 2, SH * 0.76, PE, OR, GL)
    x = SX + 320 * K; f = fit(d, 'ONE MINUTE RIDDLE', 'ArchivoBlack-Regular.ttf', 140 * K, SW - 340 * K)
    d.text((x, SY + SH * 0.50), 'ONE MINUTE', font=f, fill=PE, anchor='ls'); xr = x + d.textlength('ONE MINUTE ', font=f); d.text((xr, SY + SH * 0.50), 'RIDDLE', font=f, fill=OR, anchor='ls')
    d.line((x, SY + SH * 0.60, SX + SW - 20 * K, SY + SH * 0.60), fill=PE, width=5 * K)
    d.text((x, SY + SH * 0.84), 'Think fast. Think twice.', font=F('Kalam-Bold.ttf', 70 * K), fill=PE, anchor='ls')
    save(lg, bn, 'k4_sanduhr')

for k in (k1, k2, k3, k4): k()
