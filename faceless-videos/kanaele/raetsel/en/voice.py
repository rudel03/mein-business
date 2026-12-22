"""Vertonung (Kokoro am_fenrir, Speed 1.0, trocken): python3 -I voice.py <episode-ordner> <kokoro-ordner>"""
import sys, json, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
ep, kd = sys.argv[1:3]; k = Kokoro(kd + '/kokoro-v1.0.onnx', kd + '/voices-v1.0.bin')
s = json.load(open(ep + '/script.json')); end = 0
for i, (n, t, txt) in enumerate(s['lines']):
    a, sr = k.create(txt, voice='am_fenrir', speed=1.0, lang='en-us'); idx = np.where(np.abs(a) > 0.008)[0]
    a = a[max(0, idx[0] - 480):idx[-1] + 1200]; a[-600:] *= np.linspace(1, 0, 600); sf.write(f'{ep}/voice/{n}.wav', a, sr)
    d = len(a) / sr; nxt = s['lines'][i + 1][1] if i + 1 < len(s['lines']) else 60
    print(f"{n:7s} {t:5.2f}–{t + d:5.2f}  Pause {nxt - t - d:5.2f}{'  <<< ÜBERLAPPT' if nxt - t - d < 0.15 else ''}")
