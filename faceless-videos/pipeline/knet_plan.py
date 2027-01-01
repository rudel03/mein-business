"""Knet-Look, Zeitplan: Stimme (eine Datei) -> plan.json für engine/knete.mjs.
  python3 -I pipeline/knet_plan.py skripte/<nr>/video.json
Kürzt lange Pausen (max_pause), passt das Tempo an, ordnet jedes Wort per Whisper zu.
Zeilen mit "weg": true sind in der Aufnahme, werden aber herausgeschnitten.
Zeilen stehen in video.json unter "lines": [{"s": Sprecherbuchstabe, "text": …}]. Braucht numpy, faster-whisper, ffmpeg."""
import sys, os, json, re, math, subprocess, difflib
import numpy as np
SR = 48000
CFG = os.path.abspath(sys.argv[1]); BASIS = os.path.dirname(CFG); TMP = os.path.join(BASIS, '_tmp'); os.makedirs(TMP, exist_ok=True); cfg = json.load(open(CFG))
norm = lambda w: re.sub(r"[^a-z0-9]", '', w.lower())
def lade(p, sr=SR): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(sr), '-'], capture_output=True, check=True).stdout, np.float32)

x = lade(os.path.join(BASIS, cfg['voice'])); f = int(SR * .02)
laut = np.array([np.sqrt(np.mean(x[i:i + f] ** 2)) for i in range(0, len(x) - f, f)]) > .012
halt = np.ones(len(x), bool); mp = cfg.get('max_pause', .4); i = 0
while i < len(laut):
    if laut[i]: i += 1; continue
    j = i
    while j < len(laut) and not laut[j]: j += 1
    d = (j - i) * .02; lass = .04 if i == 0 else mp
    if d > lass: m = int((i * .02 + lass / 2) * SR); halt[m:m + int((d - lass) * SR)] = False
    i = j
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', '-af', f"atempo={cfg.get('tempo', 1.0)}", os.path.join(TMP, 'narration.wav')], input=x[halt].tobytes(), check=True)
y = lade(os.path.join(TMP, 'narration.wav'))
from faster_whisper import WhisperModel
segs, _ = WhisperModel('small', device='cpu', compute_type='int8').transcribe(lade(os.path.join(TMP, 'narration.wav'), 16000), language=cfg['lang'], word_timestamps=True)
ist = [(norm(w.word), w.start, w.end) for s in segs for w in s.words if norm(w.word)]
soll = [w for l in cfg['lines'] for w in l['text'].split()]; Z = [None] * len(soll)
sm = difflib.SequenceMatcher(None, [norm(w) for w in soll], [w[0] for w in ist], autojunk=False)
for op, a1, a2, b1, b2 in sm.get_opcodes():
    if op == 'equal':
        for q in range(a2 - a1): Z[a1 + q] = ist[b1 + q][1:]
    elif b2 > b1 and a2 > a1:
        s, t = ist[b1][1], ist[b2 - 1][2]
        for q in range(a1, a2): Z[q] = (s + (t - s) * (q - a1) / (a2 - a1), s + (t - s) * (q - a1 + 1) / (a2 - a1))
for q in range(len(Z)):
    if Z[q] is None: v = Z[q - 1][1] if q else 0; n = next((z[0] for z in Z[q + 1:] if z), v + .2); Z[q] = (v, max(v + .05, n))
# weggelassene Zeilen herausschneiden: jeweils ab der stillsten Stelle vor dem ersten Wort bis vor die nächste behaltene Zeile
def still(t): i = max(0, int((t - .22) * SR)); k = [np.sum(y[j:j + 480] ** 2) for j in range(i, max(i + 1, int((t + .02) * SR)), 120)]; return (i + 120 * int(np.argmin(k)) + 240) / SR if t > .05 else 0
raus = []; n = 0; neu = []
for l in cfg['lines']:
    k = len(l['text'].split())
    if l.get('weg'): raus.append((still(Z[n][0]), still(Z[n + k][0]) if n + k < len(Z) else len(y) / SR))
    else: neu += Z[n:n + k]
    n += k
versatz = lambda t: t - sum(min(b, t) - a for a, b in raus if a < t)
Z = [(versatz(a), versatz(b)) for a, b in neu]; cfg['lines'] = [l for l in cfg['lines'] if not l.get('weg')]
for a, b in sorted(raus, reverse=True):
    v, h = y[:int(a * SR)].copy(), y[int(b * SR):].copy(); v[-240:] *= np.linspace(1, 0, len(v[-240:])); h[:240] *= np.linspace(0, 1, len(h[:240])); y = np.concatenate([v, h])
if raus: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', os.path.join(TMP, 'narration.wav')], input=y.astype(np.float32).tobytes(), check=True)
total = math.ceil((len(y) / SR + cfg.get('ende', .7)) * 30) / 30
env = np.array([np.sqrt(np.mean(y[k * 1600:k * 1600 + 1600] ** 2)) if k * 1600 < len(y) else 0 for k in range(int(total * 30) + 2)]); env = np.convolve(np.clip(env / np.percentile(env[env > .01], 88), 0, 1.1), [.2, .6, .2], 'same')
L = []; n = 0
for l in cfg['lines']:
    k = len(l['text'].split()); z = Z[n:n + k]; L.append(dict(s=l['s'], start=round(z[0][0], 3), dur=round(z[-1][1] - z[0][0] + .06, 3), words=[[w.replace('"', ''), round(a, 3), round(b, 3)] for w, (a, b) in zip(l['text'].split(), z)])); n += k
json.dump(dict(scene=cfg['scene'], **({'seite': cfg['seite']} if 'seite' in cfg else {}), lines=L, total=total, env=[round(float(e), 3) for e in env]), open(os.path.join(TMP, 'plan.json'), 'w'), ensure_ascii=False)
print(f"{total:.1f} s, Wortabgleich {sm.ratio():.0%}"); [print(q, l['s'], l['start'], l['dur'], ' '.join(w[0] for w in l['words'])) for q, l in enumerate(L)]
