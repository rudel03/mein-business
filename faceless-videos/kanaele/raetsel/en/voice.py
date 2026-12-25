"""Stimme Aiden (ab 11, ElevenLabs direkt) bzw. Kevin (bis 10, Higgsfield), eine MP3 je Zeile: python3 -I voice.py <episode-ordner> <mp3-ordner>
Kürzt nur Stille (Rand und Pausen über 0,3 s), sonst keine Bearbeitung; prüft die Abstände. (Bis 22.12.: Kokoro am_fenrir.)"""
import sys, json, os, numpy as np, soundfile as sf, librosa
ep, kd = sys.argv[1:3]; s = json.load(open(ep + '/script.json')); os.makedirs(ep + '/voice', exist_ok=True)
for i, (n, t, txt) in enumerate(s['lines']):
    a, sr = librosa.load(f'{kd}/{n}.mp3', sr=48000); idx = np.where(np.abs(a) > .012 * np.abs(a).max() + .002)[0]
    a = a[max(0, idx[0] - 960):idx[-1] + 2400]
    cap = int(float(sys.argv[3] if len(sys.argv) > 3 else .3) * sr); q = np.abs(a) > .012 * np.abs(a).max() + .002; loud = np.where(q)[0]; cut = [(x + cap // 2, y - cap // 2) for x, y in zip(loud[:-1], loud[1:]) if y - x > cap]
    for x, y in reversed(cut): a = np.concatenate([a[:x], a[y:]])  # Pausen im Satz höchstens 0,3 s (nur Stille wird gekürzt)
    a = a.copy(); a[-1200:] *= np.linspace(1, 0, 1200); sf.write(f'{ep}/voice/{n}.wav', a, sr)
    d = len(a) / sr; nxt = s['lines'][i + 1][1] if i + 1 < len(s['lines']) else s.get('end', 60)
    print(f"{n:7s} {t:5.2f}–{t + d:5.2f}  Pause {nxt - t - d:5.2f}{'  <<< ÜBERLAPPT' if nxt - t - d < 0.12 else ''}")
