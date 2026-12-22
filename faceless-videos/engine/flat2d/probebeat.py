"""Eigener neutraler Taktgeber (kein Song!) nur zum Beurteilen: python3 probebeat.py <bpm> <takte> <aus.wav>"""
import sys, numpy as np, wave
bpm, takte, out = float(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
R = 44100; q = 60 / bpm; N = int(takte * 4 * q * R); x = np.zeros(N); rng = np.random.default_rng(1)
def add(t, s):
    a = int(t * R)
    if a < N: s = s[:N - a]; x[a:a + len(s)] += s
T = lambda d: np.arange(int(d * R)) / R
kick = lambda: .8 * np.sin(2 * np.pi * (48 * T(.32) + 9 * (1 - np.exp(-T(.32) * 28)))) * np.exp(-T(.32) * 11)
clap = lambda: .3 * np.diff(rng.standard_normal(int(.16 * R) + 1)) * np.exp(-T(.16) * 26)
hat = lambda g: g * np.diff(rng.standard_normal(int(.05 * R) + 1)) * np.exp(-T(.05) * 90)
for b in range(takte * 4):
    if b % 4 in (0,): add(b * q, kick()); add((b + 2.5) * q, kick() * .7)
    if b % 4 == 2: add(b * q, clap())
    for h in (0, .5): add((b + h) * q, hat(.1 if h else .06))
x = np.tanh(x); x = x / abs(x).max() * .6
w = wave.open(out, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((x * 32767).astype('<i2').tobytes()); w.close()
