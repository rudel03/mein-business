"""Leise Geräusche, alle selbst synthetisiert (keine fremden Dateien, keine Lizenzen)."""
import numpy as np
SR = 48000; R = np.random.default_rng(3); T = lambda d: np.arange(int(d * SR)) / SR
def bp(x, lo, hi):  # weicher Bandpass im Frequenzbereich
    f = np.fft.rfftfreq(x.size, 1 / SR) + 1e-9; return np.fft.irfft(np.fft.rfft(x) / np.sqrt(1 + (lo / f) ** 4) / np.sqrt(1 + (f / hi) ** 4), x.size)
def aus(x, a=.003, b=.02): n, m = int(a * SR), int(b * SR); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x.astype(np.float32)
def rausch(t): return R.normal(size=t.size)
def rums(): t = T(.32); return aus(np.sin(2 * np.pi * (80 * t + np.exp(-t * 28))) * np.exp(-t * 14) + bp(rausch(t), 150, 900) * np.exp(-t * 45) * .6)
def ding(): t = T(.9); return aus(sum(a * np.sin(2 * np.pi * f * t) for f, a in ((1320, 1), (2640, .35), (3960, .15))) * np.exp(-t * 6))
def tick(): t = T(.05); return aus(np.sin(2 * np.pi * 1300 * t) * np.exp(-t * 95) + bp(rausch(t), 1500, 6000) * np.exp(-t * 130) * .5, .001)
def hauch(): t = T(.9); return aus(bp(rausch(t), 250, 1500) * np.sin(np.pi * t / .9) ** 2, .05, .1)
def glas(): t = T(1.8); return aus(sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, a, d in ((523.3, 1, 2.6), (1046.5, .45, 3.4), (1568, .25, 5), (2637, .08, 8))), .006, .2)
def tief(): t = T(1.6); return aus(np.sin(2 * np.pi * 58 * t) * np.exp(-t * 3) + .4 * np.sin(2 * np.pi * 87 * t) * np.exp(-t * 4), .02, .2)
def herzschlag(): x = np.zeros(int(.8 * SR)); t = T(.3); s = np.sin(2 * np.pi * (52 * t + .8 * np.exp(-t * 30))) * np.exp(-t * 15); x[:s.size] += s; x[int(.24 * SR):int(.24 * SR) + s.size] += .7 * s; return aus(x)
def saite(): t = T(1.2); return aus(sum(np.sin(2 * np.pi * 196 * n * t) / n ** 1.4 * np.exp(-t * (3 + n * 1.5)) for n in range(1, 8)), .002, .1)
def riss(): t = T(.5); return aus(bp(rausch(t), 500, 4000) * np.exp(-t * 22) + np.sin(2 * np.pi * (240 * t - 150 * t * t)) * np.exp(-t * 9) * .7, .001)
