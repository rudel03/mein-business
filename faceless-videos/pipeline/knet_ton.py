"""Knet-Look, Ton: Stimme + leise, selbst synthetisierte Geräusche, keine Musik -> _tmp/ton.wav (-14 LUFS).
  python3 pipeline/knet_ton.py skripte/<nr>/video.json
video.json "ton": [[Geräusch, Zeile, Wortanfang oder "", Versatz s, Lautstärke 0–1], …]; "raum": [[Art, ab Zeile, bis Zeile, Lautstärke], …]."""
import sys, os, json, re, subprocess
import numpy as np
SR = 48000; R = np.random.default_rng(3); T = lambda d: np.arange(int(d * SR)) / SR
BASIS = os.path.dirname(os.path.abspath(sys.argv[1])); TMP = os.path.join(BASIS, '_tmp'); cfg = json.load(open(sys.argv[1])); P = json.load(open(os.path.join(TMP, 'plan.json'))); L = P['lines']
def bp(x, lo, hi): f = np.fft.rfftfreq(x.size, 1 / SR) + 1e-9; return np.fft.irfft(np.fft.rfft(x) / np.sqrt(1 + (lo / f) ** 4) / np.sqrt(1 + (f / hi) ** 4), x.size)
def aus(x, a=.003, b=.02): n, m = int(a * SR), int(b * SR); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x
rausch = lambda t: R.normal(size=t.size); ton = lambda f0, f1, t: np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1, t.size)) / SR)
def wusch(d=.32): t = T(d); return aus(bp(rausch(t), 500, 3500) * np.sin(np.pi * t / d) ** 2, .02, .05)
def plopp(): t = T(.12); return aus(ton(280, 900, t) * np.exp(-t * 28))
def rums(): t = T(.4); return aus(np.sin(2 * np.pi * (70 * t + 1.2 * np.exp(-t * 25))) * np.exp(-t * 11) + bp(rausch(t), 200, 1800) * np.exp(-t * 40) * .7)
def ding(): t = T(1.1); return aus(sum(a * np.sin(2 * np.pi * f * t) for f, a in ((1320, 1), (2640, .35), (3960, .15))) * np.exp(-t * 5))
def traurig(): return np.concatenate([aus(sum(np.sign(np.sin(2 * np.pi * f * T(d) + .25 * np.sin(2 * np.pi * 6 * T(d)))) * .0 + np.sin(2 * np.pi * f * k * T(d) + .25 * np.sin(2 * np.pi * 6 * T(d))) / k for k in (1, 2, 3, 4)), .02, .06) for f, d in ((311, .22), (294, .22), (277, .5))])
def pfeif(): t = T(.4); return aus(ton(500, 1500, t) * np.sin(np.pi * t / .4), .02, .05)
def fall(): t = T(.5); return aus(ton(1200, 280, t) * np.exp(-t * 2), .02, .08)
def schnipp(): x = np.zeros(int(.22 * SR)); t = T(.06); k = bp(rausch(t), 3000, 9000) * np.exp(-t * 70); x[:k.size] += k * .6; x[int(.12 * SR):int(.12 * SR) + k.size] += k; return aus(x)
def quietsch(): t = T(.22); return aus(ton(700, 1250, t) * np.sin(np.pi * t / .22), .01, .03)
def jubel(d=1.4): t = T(d); x = sum(bp(rausch(t), f, f * 1.6) for f in (500, 900, 1500)); return aus(x * (.7 + .3 * np.sin(2 * np.pi * 5 * t)) * np.sin(np.pi * np.minimum(1, t / d + .15)), .15, .4)
def klatsch(d=1.2):
    x = np.zeros(int(d * SR)); t = T(.03)
    for a in np.arange(0, d - .05, .03): k = bp(rausch(t), 900, 4500) * np.exp(-t * 160); i = int((a + R.random() * .02) * SR); x[i:i + k.size] += k * (.4 + R.random())
    return aus(x, .1, .3)
def schritte(d=1.3):
    x = np.zeros(int(d * SR)); t = T(.09)
    for a in np.arange(.02, d - .1, .143): k = bp(rausch(t), 120, 900) * np.exp(-t * 55); i = int(a * SR); x[i:i + k.size] += k
    return aus(x)
def zitter(d=1.1): t = T(d); return aus(bp(rausch(t), 900, 3000) * (np.sin(2 * np.pi * 14 * t) > .3) * .6, .02, .1)
def troete(): t = T(.75); f = np.interp(t, [0, .12, .5, .75], [330, 620, 560, 380]) * (1 + .02 * np.sin(2 * np.pi * 28 * t)); return aus(np.tanh(2.2 * sum(np.sin(2 * np.pi * k * np.cumsum(f) / SR) / k for k in range(1, 7))) * np.interp(t, [0, .08, .55, .75], [0, 1, .8, 0]), .02, .06)
def klick(): t = T(.05); return aus(bp(rausch(t), 1800, 6000) * np.exp(-t * 120))
def zisch(): t = T(.4); return aus(ton(2600, 90, t) * np.exp(-t * 7) + bp(rausch(t), 2000, 8000) * np.exp(-t * 14) * .5)
def tasse(): t = T(.16); return aus((np.sin(2 * np.pi * 2300 * t) + .5 * np.sin(2 * np.pi * 3650 * t)) * np.exp(-t * 38), .001)
def raum(art, n):
    x = R.normal(size=n); w = 1 + .35 * np.sin(np.arange(n) / SR * 2 * np.pi * .4)
    if art == 'regen': return bp(x, 900, 6000) * .7 + bp(x, 60, 260) * .5 * w
    return {'wind': bp(x, 150, 700) * w, 'cafe': bp(x, 250, 900) * .8 * w, 'party': bp(x, 200, 1100) * w, 'park': bp(x, 1500, 5000) * .4 * w}[art]
v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(TMP, 'narration.wav'), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32)
N = int(P['total'] * SR); s = np.zeros(N); s[:min(N, len(v))] = v[:N]; s *= .5 / np.abs(s).max(); fx = np.zeros(N)
for name, z, wort, ver, laut in cfg.get('ton', []):
    k = [q[1] for q in L[z]['words'] if re.sub(r"[^a-z0-9']", '', q[0].lower()).startswith(wort)] if wort else []; t = (k[0] if k else L[z]['start']) + ver
    assert k or not wort, (name, z, wort)
    x = globals()[name](); x = x / np.abs(x).max() * laut; i = int(max(0, t) * SR); x = x[:max(0, N - i)]; fx[i:i + len(x)] += x
for art, a, b, laut in cfg.get('raum', []):
    i = int(max(0, L[a]['start'] - .05) * SR) if a else 0; j = N if b >= len(L) else int((L[b]['start'] - .05) * SR); x = raum(art, j - i); x *= laut / np.percentile(np.abs(x), 99); f = min(len(x) // 3, int(.2 * SR)); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); fx[i:j] += x
e = np.sqrt(np.convolve(s ** 2, np.ones(2400) / 2400, 'same')); m = s + fx * (1 - .35 * np.clip(e / .06, 0, 1)); ein = m.astype(np.float32).tobytes()
def lauf(af, *aus_): return subprocess.run(['ffmpeg', '-hide_banner', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', af, *aus_], input=ein, capture_output=True).stderr.decode()
j = json.loads(re.findall(r'\{[^{}]*\}', lauf('loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'))[-1])
lauf(f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}", '-ar', str(SR), '-ac', '2', os.path.join(TMP, 'ton.wav')); print(os.path.join(TMP, 'ton.wav'), 'Stimme roh', j['input_i'], 'LUFS')
