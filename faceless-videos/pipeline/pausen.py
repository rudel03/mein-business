"""Fügt Atempausen in eine fertige Aufnahme ein (Regel §00: kurze Pause nach jedem Satz), ohne neu aufzunehmen.
  python3 -I pipeline/pausen.py skripte/<nr>/video.json
Vorher einmal knet_plan.py laufen lassen (liefert _tmp/narration.wav und plan.json). video.json braucht "pausen": [[Zeile, "wort" oder "", Sekunden], …]
= zusätzliche Stille vor dieser Zeile bzw. vor diesem Wort. Ergebnis: audio/voice-pausen.mp3. Danach in video.json "voice" darauf stellen, "tempo": 1, "max_pause": 2 und knet_plan.py erneut starten."""
import json, os, re, subprocess, sys
import numpy as np
SR = 48000; CFG = os.path.abspath(sys.argv[1]); B = os.path.dirname(CFG); cfg = json.load(open(CFG)); P = json.load(open(B + '/_tmp/plan.json'))
y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', B + '/_tmp/narration.wav', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32)
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower()); W = [(i, *w) for i, l in enumerate(P['lines']) for w in l['words']]; S = []
for z, wort, d in cfg['pausen']:
    k = next(n for n, w in enumerate(W) if w[0] == z and (not wort or norm(w[1]) == norm(wort))); a, b = W[k - 1][3] - .2, W[k][2] + .16
    # leiseste Stelle (30 ms) zwischen den beiden Wörtern
    n = int(.03 * SR); c = range(int(a * SR), max(int(a * SR) + 1, int(b * SR) - n), 240); s = min(c, key=lambda j: float(np.sum(y[j:j + n] ** 2))) + n // 2; S.append((s, d)); print(z, wort or P['lines'][z]['words'][0][0], f'{s / SR:.2f} s, Pegel {np.sqrt(np.mean(y[s - n // 2:s + n // 2] ** 2)):.4f}, +{d}')
aus = []; v = 0
for s, d in sorted(S):
    t = y[v:s].copy(); r = min(240, len(t)); t[-r:] *= np.linspace(1, 0, r); aus += [t, np.zeros(int(d * SR), np.float32)]; v = s
aus.append(y[v:]); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', '-b:a', '160k', B + '/audio/voice-pausen.mp3'], input=np.concatenate(aus).tobytes(), check=True)
