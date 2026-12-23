"""Tonspur: python3 -I mix.py <folge-ordner> → audio/voice.wav, audio/sfx.wav, audio/mix.wav (48 kHz, ohne Musik; Länge = 60 s minus Zeitraffer 'fast'). Alle Geräusche selbst synthetisiert."""
import sys, json, os, subprocess, re, numpy as np, soundfile as sf, librosa
from scipy.signal import butter, sosfilt
SR = 48000; ep = sys.argv[1]; R = np.random.default_rng(3); T = lambda d: np.arange(int(d * SR)) / SR
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def fade(x, a=.004, b=.02): n, m = int(a * SR), int(b * SR); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x
def tone(f, d, k, h=(1,)): t = T(d); return fade(sum(a * np.sin(2 * np.pi * f * (i + 1) * t) for i, a in enumerate(h)) * np.exp(-t * k), .002)
def tick(p=1): t = T(.07); return fade(bp(R.normal(size=t.size), 1500, 6000) * np.exp(-t * 130) * .5 + np.sin(2 * np.pi * 1250 * p * t) * np.exp(-t * 90) * .7, .001)
def whoosh(d=.5): t = T(d); e = np.sin(np.pi * t / d) ** 2; n = R.normal(size=t.size); return fade((bp(n, 250, 900) * (1 - t / d) + bp(n, 700, 2400) * t / d) * e)
def pop(f=520): t = T(.13); return fade(np.sin(2 * np.pi * (f * t + 900 * t * t)) * np.exp(-t * 32), .002)
def thud(f=85): t = T(.32); return fade(np.sin(2 * np.pi * (f * t + 5 * np.exp(-t * 28) / 6)) * np.exp(-t * 14) + bp(R.normal(size=t.size), 150, 900) * np.exp(-t * 45) * .6, .002)
def glass():
    t = T(1.5); x = bp(R.normal(size=t.size), 2500, 11000) * np.exp(-t * 16) * .9
    for _ in range(46):
        s = R.exponential(.22); f = R.uniform(2300, 7800); i = int(s * SR)
        if i < t.size - 2000: u = t[:t.size - i]; x[i:] += np.sin(2 * np.pi * f * u) * np.exp(-u * R.uniform(25, 70)) * R.uniform(.05, .2) * np.exp(-s * 1.5)
    return fade(x, .001, .2)
def stone(d=1.4): t = T(d); return fade(bp(R.normal(size=t.size), 60, 420) * (1 + .5 * np.sin(2 * np.pi * 17 * t)) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** .6, .05, .15)
def wind(d): t = T(d); return fade(bp(R.normal(size=t.size), 200, 700) * (.6 + .4 * np.sin(2 * np.pi * .4 * t)), .5, 1.4)
def ding(f=1320): return tone(f, .9, 6, (1, .35, .15))
def chime(): x = np.zeros(int(1.3 * SR)); [x.__iadd__(np.pad(tone(f, .9, 6, (1, .3, .1)), (int(i * .09 * SR), 0))[:x.size] if (int(i * .09 * SR) + int(.9 * SR)) >= x.size else np.pad(tone(f, .9, 6, (1, .3, .1)), (int(i * .09 * SR), x.size - int(i * .09 * SR) - int(.9 * SR)))) for i, f in enumerate((784, 988, 1175, 1568))]; return x
def creak(): t = T(.5); f = 190 + 60 * np.sin(2 * np.pi * 2.2 * t); return fade(bp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)), 300, 1500) * np.sin(np.pi * t / .5) * .5)
def crunch(): t = T(.12); return fade(bp(R.normal(size=t.size), 900, 5000) * np.exp(-t * 35) * (R.random(t.size) > .6))
def bong(): return tone(330, 1.1, 4.5, (1, .5, .3, .15))
def boing(f=300): t = T(.42); return fade(np.sin(2 * np.pi * (f * t + 9 * np.sin(2 * np.pi * 9 * t) / 6 + 240 * t * t)) * np.exp(-t * 8), .003)
def snore(): t = T(.7); return fade(bp(R.normal(size=t.size), 90, 500) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 26 * t))) * np.sin(np.pi * t / .7) ** 2)
def slide(a=620, b=300, d=.5): t = T(d); f = a + (b - a) * t / d; return fade(np.sin(2 * np.pi * np.cumsum(f) / SR + 1.5 * np.sin(2 * np.pi * 6 * t)) * np.sin(np.pi * t / d) ** .5, .01, .08)
def page(): t = T(.28); return fade(bp(R.normal(size=t.size), 1800, 6500) * np.sin(np.pi * t / .28) ** 2)
def shake(): t = T(.32); return fade(bp(R.normal(size=t.size), 3500, 11000) * np.abs(np.sin(2 * np.pi * 5 * t)) ** 3)
def bubble(f=260): t = T(.16); return fade(np.sin(2 * np.pi * (f * t + 1100 * t * t)) * np.sin(np.pi * t / .16) ** 2, .005)
def plop(f=260): t = T(.3); return fade(np.sin(2 * np.pi * (f * t + 700 * t * t)) * np.exp(-t * 16) + bp(R.normal(size=t.size), 500, 3500) * np.exp(-t * 22) * .5, .002)
def growl(): t = T(.75); f = 92 + 14 * np.sin(2 * np.pi * 5 * t); return fade(bp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)), 90, 900) * np.sin(np.pi * t / .75) * (.7 + .3 * np.sin(2 * np.pi * 11 * t)), .02, .1)
def hiss(d=2): t = T(d); return fade(bp(R.normal(size=t.size), 2500, 9000) * np.sin(np.pi * t / d), .1, .3)
def click(): t = T(.05); return fade(bp(R.normal(size=t.size), 600, 3000) * np.exp(-t * 120), .001)
G = {'06': [('click', 1.72, .3), ('pop', 1.9, .30), ('whoosh', 3.75, .15), ('wind', 3.9, .11, 1.9), ('ding', 6.25, .08), ('bong', 8.45, .13), ('click', 9.15, .5), ('glass', 9.3, .32), ('click', 10.0, .45), ('whoosh', 11.8, .15), ('whoosh', 15.05, .22), ('page', 16.0, .12), ('whoosh', 18.1, .22), ('whoosh', 23.0, .15), ('ding', 24.7, .08), ('ding', 26.0, .08), ('ding', 27.65, .08), ('whoosh', 28.75, .15), ('whoosh', 42.05, .22), ('chime', 42.3, .13), ('whoosh', 45.2, .13), ('glass', 45.7, .26), ('thud', 46.65, .24), ('whoosh', 49.2, .13), ('glass', 49.7, .26), ('thud', 50.5, .2)] + [('crunch', 52.2 + i * .07, .2) for i in range(12)] + [('pop', 53.95, .16), ('pop', 55.75, .22), ('whoosh', 58.0, .16), ('ding', 58.9, .13)] + [('boing', 2.02, .12), ('slide', 2.55, .07), ('snore', 7.75, .13), ('snore', 8.5, .13), ('boing', 10.15, .13), ('slide', 17.4, .06, 420, 240, .6), ('boing', 20.95, .08, 380), ('slide', 35.6, .10), ('pop', 37.35, .16), ('slide', 39.3, .08, 480, 220, .6), ('pop', 50.15, .16), ('boing', 56.35, .10, 340)],
     '07': [('thud', .17, .24, 95), ('thud', .87, .26, 95), ('thud', 1.57, .24, 95), ('slide', 3.0, .08, 480, 220, .6), ('whoosh', 4.8, .15)] + [('pop', 5.15 + i * .09, .12, 420 + i * 35) for i in range(8)] + [('whoosh', 7.2, .13), ('bong', 8.35, .16), ('stone', 8.4, .12, 1.4), ('boing', 8.6, .08), ('whoosh', 10.05, .15), ('ding', 12.0, .07), ('slide', 13.45, .09, 420, 200, .6), ('thud', 15.2, .24), ('thud', 16.4, .32, 70), ('creak', 16.45, .10), ('whoosh', 18.35, .12), ('thud', 18.9, .26), ('creak', 21.6, .10), ('creak', 22.2, .10), ('click', 22.58, .3), ('click', 22.98, .3), ('click', 23.38, .3), ('ding', 23.6, .08), ('ding', 24.0, .08), ('whoosh', 25.3, .15), ('pop', 28.0, .14), ('pop', 28.6, .14), ('pop', 29.2, .14), ('chime', 42.15, .13)] + [('thud', 42.92 + i * .16, .18, 110) for i in range(3)] + [('thud', 43.12 + i * .16, .16, 100) for i in range(3)] + [('creak', 44.3, .10), ('ding', 45.6, .09), ('creak', 48.0, .09), ('ding', 49.5, .09), ('whoosh', 50.7, .13), ('thud', 51.92, .18, 110), ('thud', 52.12, .18, 110), ('ding', 52.6, .1), ('click', 55.35, .5), ('chime', 55.6, .13), ('stone', 55.9, .24, 1.1), ('stone', 57.9, .26, 1.3), ('thud', 59.12, .34, 70), ('thud', 59.42, .24, 95), ('whoosh', 58.25, .13)] + [('crunch', x + i * .24, .1) for x in (10.35, 58.4) for i in range(4)] + [ ('slide', 38.2, .10), ('boing', 42.5, .08, 360), ('boing', 55.6, .10, 360)],
     '08': [('shake', x, .10) for x in (.05, .62, 1.75, 2.32, 2.9, 3.5, 4.0)] + [('bubble', .35 + i * .62, .07, 210 + (i * 67) % 160) for i in range(8)] + [('growl', .3, .16), ('whoosh', 4.15, .15)] + [('plop', 5.75 + i * .17, .15, 300 + i * 25) for i in range(5)] + [('growl', 6.3, .14), ('slide', 7.2, .08, 480, 220, .6), ('whoosh', 7.85, .15), ('ding', 9.9, .08), ('whoosh', 13.0, .14), ('plop', 15.32, .30, 190), ('ding', 15.5, .08), ('whoosh', 16.1, .18), ('thud', 17.67, .26, 110), ('thud', 18.0, .22, 90), ('ding', 18.1, .08), ('whoosh', 19.4, .14), ('growl', 21.3, .18), ('pop', 25.0, .14), ('pop', 25.5, .14, 580), ('pop', 26.0, .14, 640), ('slide', 35.7, .10), ('plop', 36.0, .22, 200), ('bubble', 36.5, .12, 240), ('bubble', 36.85, .12, 300), ('plop', 37.25, .18, 330), ('chime', 38.62, .13), ('plop', 41.0, .18, 260), ('whoosh', 41.4, .16), ('ding', 42.8, .08), ('whoosh', 43.3, .16), ('whoosh', 45.95, .10), ('whoosh', 47.0, .16), ('ding', 47.1, .08), ('whoosh', 48.85, .13), ('whoosh', 49.5, .13), ('whoosh', 50.15, .13), ('whoosh', 50.8, .13), ('hiss', 49.3, .09, 2.3), ('bong', 51.75, .16), ('boing', 51.95, .10), ('thud', 53.2, .20, 120), ('chime', 53.35, .12)] + [('crunch', 54.78 + i * .13, .12) for i in range(3)] + [('boing', 55.15, .12, 340), ('plop', 55.85, .32, 180), ('bubble', 56.5, .09, 220), ('bubble', 57.0, .09, 280), ('growl', 57.2, .15)]}[os.path.basename(ep.rstrip('/'))[:2]]
J = json.load(open(ep + '/script.json')); sh = lambda t: t - sum(max(0, min(t, b) - a) / 2 for a, b in J['fast'])  # 'fast' = Stellen ohne Sprache in doppeltem Tempo
N = round(sh(J.get('end', 60)) * SR); G = [(n, sh(t), *r) for n, t, *r in G]; v = np.zeros(N); fx = np.zeros(N)
for n, t, _ in [(n, sh(t), x) for n, t, x in J['lines']]:
    a, sr = sf.read(f'{ep}/voice/{n}.wav'); a = librosa.resample(a, orig_sr=sr, target_sr=SR); a = a[:N - int(t * SR)]; i = int(t * SR); v[i:i + a.size] += a
G += [('tick', sh(J.get('count', 32) + i), .16 if i < 7 else .24, 1 if i % 2 else .84) for i in range(10)]
for name, t, g, *a in G:
    x = globals()[name](*a); x = x / np.abs(x).max() * g; i = int(t * SR); x = x[:N - i]; fx[i:i + x.size] += x
def lufs(x):
    sf.write('/tmp/_l%d.wav' % os.getpid(), x, SR); o = subprocess.run(['ffmpeg', '-hide_banner', '-i', '/tmp/_l%d.wav' % os.getpid(), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; os.remove('/tmp/_l%d.wav' % os.getpid()); return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', o)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+)', o)[-1])
from scipy.ndimage import minimum_filter1d, uniform_filter1d
v *= 10 ** ((-17.3 - lufs(v)[0]) / 20); pk = np.abs(v).max()
g = uniform_filter1d(minimum_filter1d(np.minimum(1, .8 / np.maximum(np.abs(v), 1e-9)), 961), 481); v *= g  # Lautstärke kurz und weich senken statt Spitzen zu verformen
# Geräusche unter der Stimme leicht absenken
e = np.convolve(np.abs(v), np.ones(4800) / 4800, 'same'); fx *= 1 - .45 * np.clip(e / .05, 0, 1); m = v + fx; assert np.abs(m).max() < .95, np.abs(m).max()
os.makedirs(ep + '/audio', exist_ok=True)
for n, x in (('voice', v), ('sfx', fx), ('mix', m)): sf.write(f'{ep}/audio/{n}.wav', x, SR, subtype='PCM_16')
print('Pegelabsenkung max %.1f dB, aktiv %.1f %% der Zeit' % (20*np.log10(g.min()), 100*np.mean(g<.98)), ep, 'Mix LUFS/Peak', lufs(m), 'Stimmspitze vor Limit %.2f' % pk)
