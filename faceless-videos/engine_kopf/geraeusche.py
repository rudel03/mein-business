"""Leise Geräusche, alle selbst synthetisiert (keine fremden Dateien, keine Lizenzen)."""
import numpy as np
SR = 48000; R = np.random.default_rng(3); T = lambda d: np.arange(int(d * SR)) / SR
def bp(x, lo, hi):  # weicher Bandpass im Frequenzbereich
    f = np.fft.rfftfreq(x.size, 1 / SR) + 1e-9; return np.fft.irfft(np.fft.rfft(x) / np.sqrt(1 + (lo / f) ** 4) / np.sqrt(1 + (f / hi) ** 4), x.size)
def aus(x, a=.003, b=.02): n, m = int(a * SR), int(b * SR); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x.astype(np.float32)
def rausch(t): return R.normal(size=t.size)
def zisch(): t = T(.28); return aus(bp(rausch(t), 400, 2600) * np.sin(np.pi * t / .28) ** 2)
def klack(): t = T(.06); return aus(bp(rausch(t), 700, 3200) * np.exp(-t * 90), .001)
def plopp(): t = T(.13); return aus(np.sin(2 * np.pi * (480 * t + 900 * t * t)) * np.exp(-t * 32))
def rums(): t = T(.32); return aus(np.sin(2 * np.pi * (80 * t + np.exp(-t * 28))) * np.exp(-t * 14) + bp(rausch(t), 150, 900) * np.exp(-t * 45) * .6)
def stempel(): t = T(.22); return aus(np.sin(2 * np.pi * 120 * t) * np.exp(-t * 26) + bp(rausch(t), 500, 2500) * np.exp(-t * 70))
def ding(): t = T(.9); return aus(sum(a * np.sin(2 * np.pi * f * t) for f, a in ((1320, 1), (2640, .35), (3960, .15))) * np.exp(-t * 6))
def freude(): x = np.zeros(int(1.2 * SR)); [x.__setitem__(slice(int(i * .08 * SR), int(i * .08 * SR) + int(.8 * SR)), x[int(i * .08 * SR):int(i * .08 * SR) + int(.8 * SR)] + np.sin(2 * np.pi * f * T(.8)) * np.exp(-T(.8) * 7)) for i, f in enumerate((784, 988, 1175, 1568))]; return aus(x)
def knarz(): t = T(.45); f = 190 + 60 * np.sin(2 * np.pi * 2.2 * t); return aus(bp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)), 300, 1500) * np.sin(np.pi * t / .45))
def abwaerts(): t = T(.5); return aus(np.sin(2 * np.pi * np.cumsum(520 - 560 * t) / SR) * np.sin(np.pi * t / .5) ** .5, .01, .08)
def aufwaerts(): t = T(.4); return aus(np.sin(2 * np.pi * np.cumsum(360 + 900 * t) / SR) * np.sin(np.pi * t / .4) ** .5, .01, .08)
def papier(): t = T(.24); return aus(bp(rausch(t), 1800, 6500) * np.sin(np.pi * t / .24) ** 2)
def tick(): t = T(.05); return aus(np.sin(2 * np.pi * 1300 * t) * np.exp(-t * 95) + bp(rausch(t), 1500, 6000) * np.exp(-t * 130) * .5, .001)
def tasten(): x = np.zeros(int(1.1 * SR), np.float32); k = klack(); [x.__setitem__(slice(i, i + len(k)), x[i:i + len(k)] + k) for i in range(0, len(x) - len(k), int(.085 * SR))]; return x
