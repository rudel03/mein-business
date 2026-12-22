"""Baut ein Video im Look „Cracked Open“.
  python3 -I engine_kopf/bauen.py skripte/<nr>/video.json plan    Wortzeiten (Whisper) + Schnittplan
  python3 -I engine_kopf/bauen.py skripte/<nr>/video.json bogen   Vorschau: 2 Bilder je Einstellung -> _tmp/bogen.jpg
  python3 -I engine_kopf/bauen.py skripte/<nr>/video.json video   Ton mischen + alles rendern -> cfg["out"]
Braucht: skia-python, numpy, faster-whisper, ffmpeg, libegl1. Stimme: <skript>/audio/voice.mp3."""
import sys, os, json, re, math, subprocess, difflib, importlib
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HIER, os.path.join(HIER, 'szenen')]
import numpy as np
from concurrent.futures import ProcessPoolExecutor
SR, FPS = 48000, 30
CFG = os.path.abspath(sys.argv[1]); BASIS = os.path.dirname(CFG); TMP = os.path.join(BASIS, '_tmp'); cfg = json.load(open(CFG)); os.makedirs(TMP, exist_ok=True)
AUS = os.path.normpath(os.path.join(BASIS, cfg['out'])); norm = lambda w: re.sub(r"[^a-z0-9]", '', w.lower())

def lade(pfad, sr=SR):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', pfad, '-f', 's16le', '-ac', '1', '-ar', str(sr), '-'], capture_output=True, check=True).stdout, np.int16).astype(np.float32) / 32768
def wav(pfad, x):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '1', '-ar', str(SR), '-i', '-', pfad], input=(np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes(), check=True)

def plan():
    """Pausen über max_pause kürzen, Tempo anpassen, Wörter zuordnen, Einstellungen auf Wortanfänge legen."""
    from faster_whisper import WhisperModel
    x = lade(os.path.join(BASIS, cfg['voice'])); f = int(SR * .02); e = np.array([np.sqrt(np.mean(x[i:i + f] ** 2)) for i in range(0, len(x) - f, f)]); laut = e > .012; mp = cfg.get('max_pause', .32); halt = np.ones(len(x), bool); i = 0
    while i < len(laut):
        if laut[i]: i += 1; continue
        j = i
        while j < len(laut) and not laut[j]: j += 1
        d = (j - i) * .02; lass = .06 if i == 0 else mp
        if d > lass: m = int((i * .02 + lass / 2) * SR); halt[m:m + int((d - lass) * SR)] = False
        i = j
    y = x[halt]; wav(os.path.join(TMP, 'schnitt.wav'), y)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(TMP, 'schnitt.wav'), '-af', f"atempo={cfg.get('tempo', 1.0)}", '-ar', str(SR), os.path.join(TMP, 'narration.wav')], check=True)
    y = lade(os.path.join(TMP, 'narration.wav')); segs, _ = WhisperModel('small', device='cpu', compute_type='int8').transcribe(lade(os.path.join(TMP, 'narration.wav'), 16000), language=cfg['lang'], word_timestamps=True)
    ist = [(norm(w.word), w.start, w.end) for s in segs for w in s.words if norm(w.word)]; soll = [w for b in cfg['beats'] for w in b['text'].split()]
    Z = [None] * len(soll); sm = difflib.SequenceMatcher(None, [norm(w) for w in soll], [w[0] for w in ist], autojunk=False)
    for op, a1, a2, b1, b2 in sm.get_opcodes():
        if op == 'equal':
            for q in range(a2 - a1): Z[a1 + q] = ist[b1 + q][1:]
        elif b2 > b1 and a2 > a1:
            s, t = ist[b1][1], ist[b2 - 1][2]
            for q in range(a1, a2): Z[q] = (s + (t - s) * (q - a1) / (a2 - a1), s + (t - s) * (q - a1 + 1) / (a2 - a1))
    for q in range(len(Z)):
        if Z[q] is None: v = Z[q - 1][1] if q else 0; n = next((z[0] for z in Z[q + 1:] if z), v + .2); Z[q] = (v, max(v + .05, n))
    dauer = math.ceil((len(y) / SR + cfg.get('ende', .5)) * FPS) / FPS; M = importlib.import_module(cfg['scene']); start = {}; n = 0
    for b in cfg['beats']: start[b['shot']] = n; n += len(b['text'].split())
    sh = [dict(name=f, wort=start[b] + k) for b, k, f in M.PLAN]
    for q, s in enumerate(sh): s['start'] = 0. if q == 0 else round((Z[s['wort']][0] - .05) * FPS) / FPS
    for q, s in enumerate(sh): nx = sh[q + 1] if q + 1 < len(sh) else None; s['dur'] = round((nx['start'] if nx else dauer) - s['start'], 4); s['w'] = [round(Z[k][0] - s['start'], 3) for k in range(s['wort'], nx['wort'] if nx else len(Z))]
    env = np.array([np.sqrt(np.mean(y[int(i / FPS * SR):int((i + 1) / FPS * SR)] ** 2)) if int(i / FPS * SR) < len(y) else 0 for i in range(int(dauer * FPS) + 1)]); env = np.clip(env / (np.percentile(env, 90) + 1e-6), 0, 1)
    hl = {norm(h) for h in cfg['highlight']}; W = [dict(txt=re.sub(r'[".,]|\.\.\.', '', w).upper(), key=norm(w) in hl, t0=Z[q][0], t1=min(Z[q + 1][0] if q + 1 < len(Z) else dauer - .1, Z[q][1] + .35)) for q, w in enumerate(soll)]
    json.dump(dict(dauer=dauer, shots=sh, woerter=W, env=[round(float(v), 3) for v in env]), open(os.path.join(TMP, 'plan.json'), 'w'), indent=1)
    zt = lambda t: f'{int(t // 3600)}:{int(t // 60) % 60:02d}:{t % 60:05.2f}'
    open(os.path.join(TMP, 'subs.ass'), 'w').write('[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n' + ''.join(f"Dialogue: 0,{zt(w['t0'])},{zt(w['t1'])},Wort,,0,0,0,,{w['txt']}\n" for w in W))
    k = [s['dur'] for s in sh]; print(f"{dauer:.1f} s, {len(sh)} Einstellungen, {min(k):.1f}–{max(k):.1f} s, Wortabgleich {sm.ratio():.0%}")

class Szene:
    """Zeit innerhalb einer Einstellung: t, d, T (gesamt), m (Mundöffnung), w(k) = Beginn von Wort k."""
    def __init__(s, sh, T, env): s.t = T - sh['start']; s.d = sh['dur']; s.T = T; s.m = env[min(int(T * FPS), len(env) - 1)]; s._w = sh['w']
    def w(s, k): return s._w[min(k, len(s._w) - 1)]

def bild(P, M, c, T, untertitel=True):
    import malen as z, skia
    sh = [s for s in P['shots'] if s['start'] <= T + 1e-6][-1]; f = getattr(M, sh['name']); S = Szene(sh, T, P['env']); bg, z0, z1, fx, fy = f.kamera; p = z.Stift(c)
    k = S.t / max(S.d, .1); zoom = z.zw(z0, z1, k * k * (3 - 2 * k)) * (1 + .07 * math.exp(-S.t * 11)); wx, wy = 5 * math.sin(T * 1.7), 4 * math.sin(T * 2.3)
    c.save(); zb = 1 + (zoom - 1) * .55; c.translate(540 + wx * .5, 860 + wy * .5); c.scale(zb, zb); c.translate(-540, -860); c.drawImage(z.hintergrund(bg), -160, -190, skia.SamplingOptions(skia.FilterMode.kLinear)); c.restore()
    c.save(); c.translate(fx + wx, fy + wy); c.scale(zoom, zoom); c.translate(-fx, -fy); f(p, S); c.restore()
    q = skia.Paint(); q.setShader(skia.GradientShader.MakeRadial(skia.Point(540, 860), 1250, [skia.Color(20, 8, 30, 0), skia.Color(20, 8, 30, 0), skia.Color(20, 8, 30, 120)], [0, .6, 1])); c.drawRect(skia.Rect.MakeWH(1080, 1920), q)
    if untertitel:
        for w in P['woerter']:
            if w['t0'] <= T < w['t1']:
                g = 158 if w['key'] else 138; br = skia.Font(z.ANTON, g).measureText(w['txt']); g *= min(1, 960 / br)
                with p.bei(540, 1450, 0, .8 + .2 * z.feder(T, w['t0'], .16)): p.text(0, 0, w['txt'], g, z.SENF if w['key'] else z.WEISS, rand=13)

def _teil(a):
    import skia
    i0, i1, nr = a; P = json.load(open(os.path.join(TMP, 'plan.json'))); M = importlib.import_module(cfg['scene']); ziel = os.path.join(TMP, f'teil{nr:02d}.mp4')
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', '1080x1920', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-threads', '1', '-crf', '17', '-pix_fmt', 'yuv420p', ziel], stdin=subprocess.PIPE)
    a = np.zeros((1920, 1080, 4), np.uint8); fl = skia.Surface(a)
    for i in range(i0, i1):
        with fl as c: bild(P, M, c, i / FPS)
        ff.stdin.write(a.tobytes())
    ff.stdin.close(); ff.wait(); return ziel

def ton(P, M):
    import geraeusche as g
    v = lade(os.path.join(TMP, 'narration.wav')); N = int(P['dauer'] * SR); s = np.zeros(N, np.float32); s[:len(v)] = v[:N]; fx = np.zeros(N, np.float32)
    for q, sh in enumerate(P['shots']):
        for name, wann, laut in ([('zisch', 0, .10)] if q and q % 2 else [('klack', 0, .08)] if q else []) + getattr(getattr(M, sh['name']), 'ton', []):
            t = sh['start'] + (sh['w'][min(int(wann[1:]), len(sh['w']) - 1)] if isinstance(wann, str) else wann); x = getattr(g, name)(); x = x / np.abs(x).max() * laut; i = int(max(t, 0) * SR); x = x[:N - i]; fx[i:i + len(x)] += x
    s *= .5 / (np.abs(s).max() + 1e-6); e = np.convolve(np.abs(s), np.ones(4800) / 4800, 'same'); m = s + fx * (1 - .35 * np.clip(e / .05, 0, 1)); wav(os.path.join(TMP, 'roh.wav'), m)
    lauf = lambda af: subprocess.run(['ffmpeg', '-hide_banner', '-y', '-i', os.path.join(TMP, 'roh.wav'), '-af', af, '-ar', str(SR), os.path.join(TMP, 'mix.wav')], capture_output=True, text=True).stderr
    j = json.loads(re.findall(r'\{[^{}]*\}', lauf('loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json'))[-1]); lauf(f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}")

def video():
    P = json.load(open(os.path.join(TMP, 'plan.json'))); M = importlib.import_module(cfg['scene']); ton(P, M); n = round(P['dauer'] * FPS); st = 12; gr = [round(n * i / st) for i in range(st + 1)]
    with ProcessPoolExecutor(4) as ex: teile = list(ex.map(_teil, [(gr[i], gr[i + 1], i) for i in range(st)]))
    open(os.path.join(TMP, 'liste.txt'), 'w').write(''.join(f"file '{t}'\n" for t in teile)); os.makedirs(os.path.dirname(AUS), exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', os.path.join(TMP, 'liste.txt'), '-i', os.path.join(TMP, 'mix.wav'), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', AUS], check=True); [os.remove(t) for t in teile]; print(AUS, round(os.path.getsize(AUS) / 1e6, 1), 'MB')

def _bogenbild(a):
    import skia
    q, sh, f = a; P = json.load(open(os.path.join(TMP, 'plan.json'))); M = importlib.import_module(cfg['scene']); fl = skia.Surface(360, 640); c = fl.getCanvas(); c.scale(1 / 3, 1 / 3); bild(P, M, c, sh['start'] + sh['dur'] * f); return np.array(fl.makeImageSnapshot().toarray(colorType=skia.kRGB_888x_ColorType))[..., :3]
def bogen():
    P = json.load(open(os.path.join(TMP, 'plan.json'))); nur = sys.argv[3].split(',') if len(sys.argv) > 3 else None; J = [(q, s, f) for q, s in enumerate(P['shots']) if not nur or s['name'] in nur for f in (.3, .92)]
    with ProcessPoolExecutor(4) as ex: b = list(ex.map(_bogenbild, J, chunksize=4))
    sp = 8; b += [np.zeros_like(b[0])] * (-len(b) % sp); g = np.vstack([np.hstack(b[i:i + sp]) for i in range(0, len(b), sp)])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{g.shape[1]}x{g.shape[0]}', '-i', '-', '-frames:v', '1', '-q:v', '3', '-update', '1', os.path.join(TMP, 'bogen.jpg')], input=g.tobytes(), check=True); print(os.path.join(TMP, 'bogen.jpg'), g.shape)

if __name__ == '__main__': {'plan': plan, 'bogen': bogen, 'video': video}[sys.argv[2]]()
