"""python3 engine2d/render.py <plan.json> <out.mp4> [--stills t,t,..|mid]   Plan: {szene, dauer, woerter[], shots[], gruppen[]}"""
import sys, json, os, subprocess, importlib, math, numpy as np, cv2
from multiprocessing import Process
sys.path[:0] = [os.path.dirname(os.path.abspath(__file__)), os.path.join(os.path.dirname(os.path.abspath(__file__)), 'szenen')]
from leucht import *
FPS = 30

def bild(g, M, P, i, T, zug=0.):
    s = P['shots'][i]; t = T - s['t0']; ws = s['w']; d = s['t1'] - s['t0']
    g.begin(T); g.ruhig = s['name'] in M.RUHIG
    M.SZENEN[s['name']](g, t, d, lambda k: ws[k] if k < len(ws) else d + 9)
    return g

CY_T, CX_T, MAXW = 1405, 525, 870          # Untertitel: frei von TikTok-Leisten unten/rechts
FUSS = (1 - .86 * np.clip((np.arange(H) - 1205) / 95., 0, 1) ** 1.2)[:, None, None].astype(np.float32)   # Bild laeuft unter dem Text aus
def untertitel(g, P, T):
    g.c.resetMatrix(); g.al = 1; gs = P['gruppen']
    cur = None
    for q in gs:
        if q['t0'] <= T < q['t1']: cur = q
    if not cur: return
    q = cur; W_ = q['w']; big = q.get('gross', 1.)
    # Zeilen umbrechen
    rows, row, rw = [], [], 0; ges = sum(g.tw(k['txt'], (128 if k['key'] else 84) * big) + 28 * big for k in W_)
    if MAXW < ges <= MAXW * 1.3: big *= MAXW / ges * .99
    for k in W_:
        sz = (128 if k['key'] else 84) * big; wd = g.tw(k['txt'], sz); sp = 28 * big
        if row and rw + sp + wd > MAXW: rows.append((row, rw)); row, rw = [], 0
        if wd > MAXW: sz *= MAXW / wd; wd = MAXW
        rw += (sp if row else 0) + wd; row.append((k, sz, wd))
    rows.append((row, rw)); hs = [max(z for _, z, _ in r) * 1.0 + (34 * big if i and any(k['key'] for k, _, _ in rows[i - 1][0]) else 6 * bool(i)) for i, (r, _) in enumerate(rows)]; y = CY_T - sum(hs) / 2 + q.get('dy', 0)
    aus = c01((q['t1'] - T) / .07)
    for (r, rw), h in zip(rows, hs):
        y += h; x = CX_T - rw / 2
        for k, sz, wd in r:
            e = T - k['t'] + .03
            if e > 0:
                pop = lerp(.62, 1, back(c01(e / .16), 2.4)); g.push(x + wd / 2, y - sz * .36 + 26 * (1 - out3(e / .14)), 0, pop)
                g.text(k['txt'], 0, sz * .36, sz, a=c01(e / .06) * aus)
                if k['key']:
                    u = out3((e - .1) / .26)
                    if u > 0: g.line([(-wd / 2 + 4, sz * .53), (0, sz * .47, wd / 2 - 4, sz * .55)], sz * .085, 255, aus, k=u)
                g.pop()
            x += wd + 28 * big

_gx, _gy = np.meshgrid(np.arange(0, W, 8, dtype=np.float32), np.arange(0, H, 8, dtype=np.float32))
def faerben(o, Z):
    """optional: Szene liefert FARBE(T, P) -> [(x, y, rx, ry, (r, g, b), staerke)]; toent Weiss in weichen Zonen, Untertitel bleiben weiss"""
    k = np.ones(_gx.shape + (3,), np.float32)
    for x, y, rx, ry, c, a in Z: m = (a * np.exp(-((_gx - x) / rx) ** 2 - ((_gy - y) / ry) ** 2))[..., None]; k = k * (1 - m) + m * np.float32(c[::-1]) / 255
    u = np.clip((_gy - 1210) / 90, 0, 1)[..., None]; k = k * (1 - u) + u
    return o[..., None] * cv2.resize(k, (W, H), interpolation=cv2.INTER_LINEAR)
def frame(g, M, P, n):
    T = n / FPS; S = P['shots']; i = max(k for k, s in enumerate(S) if s['t0'] <= T + 1e-6); s = S[i]; t = T - s['t0']
    bild(g, M, P, i, T); nm = s['name']; F = M.WEICH.get(nm, 0)
    if i and t < F:
        a = g.arr.copy(); bild(g, M, P, i - 1, min(T, s['t0'] + F)); k = ss(t / F); g.arr[:] = (a * k + g.arr * (1 - k)).astype(np.uint8)
    elif i and nm in M.WISCH and t < .17:
        k = out3(t / .17); dx = int(W * .55 * (1 - k)); a = np.roll(g.arr, dx, 1); a[:, :dx] = 0; b = int(150 * (1 - k)) | 1
        g.arr[:] = cv2.blur(a, (b, 1)) if b > 2 else a
    elif i and not F and nm not in M.RUHIG and t < .2:
        z = 1 + .07 * (1 - out3(t / .2)); A = cv2.getRotationMatrix2D((CX, CY), 0, z); g.arr[:] = cv2.warpAffine(g.arr, A, (W, H))
    g.arr[:, :, :3] = (g.arr[:, :, :3] * FUSS).astype(np.uint8)
    untertitel(g, P, T); o = g.finish()
    r = np.random.RandomState(n % 24); gr = cv2.resize(r.normal(0, 1, (H // 2, W // 2)).astype(np.float32), (W, H)); o = o + gr * 1.0
    if hasattr(M, 'FARBE'): o = faerben(np.clip(o, 0, 255), M.FARBE(T, P))
    return np.clip(o, 0, 255).astype(np.uint8)

def teil(plan, a, b, out):
    cv2.setNumThreads(1); P = json.load(open(plan)); M = importlib.import_module(P['szene']); g = G()
    p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "bgr24" if hasattr(M, "FARBE") else "gray", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "fast", "-crf", os.environ.get("CRF", "20"), "-threads", "1", "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
    for n in range(a, b): p.stdin.write(frame(g, M, P, n).tobytes())
    p.stdin.close(); p.wait()

def bogen(plan, out, ts):
    P = json.load(open(plan)); M = importlib.import_module(P['szene']); g = G(); S = P['shots']
    if ts == 'mid': ts = [(s['t0'] + (s['t1'] - s['t0']) * .72, s['name']) for s in S]
    else: ts = [(float(x), x) for x in ts.split(',')]
    im = []
    for T, nm in ts:
        o = cv2.resize(frame(g, M, P, int(T * FPS)), (324, 576), interpolation=cv2.INTER_AREA); cv2.putText(o, f"{nm} {T:.1f}", (8, 18), 0, .5, 255, 1); im.append(o)
    k = 6
    while len(im) % k: im.append(np.zeros_like(im[0]))
    R = [np.hstack(im[i:i + k]) for i in range(0, len(im), k)]; pg = 3
    for i in range(0, len(R), pg): cv2.imwrite(f"{out}_{i // pg}.jpg", np.vstack(R[i:i + pg]))

if __name__ == '__main__':
    if '--stills' in sys.argv: bogen(sys.argv[1], sys.argv[2], sys.argv[sys.argv.index('--stills') + 1]); sys.exit()
    plan, out = sys.argv[1:3]; N = round(json.load(open(plan))['dauer'] * FPS); K = os.cpu_count(); tmp = out + ".teil"
    st = [N * i // (K * 1) for i in range(K + 1)]; ps = [Process(target=teil, args=(plan, st[i], st[i + 1], f"{tmp}{i}.mp4")) for i in range(K)]
    [p.start() for p in ps]; [p.join() for p in ps]
    if any(p.exitcode for p in ps): sys.exit("Render-Teil fehlgeschlagen")
    open(tmp + ".txt", "w").write("".join(f"file '{os.path.abspath(tmp)}{i}.mp4'\n" for i in range(K)))
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", tmp + ".txt", "-c", "copy", out], check=True)
    for i in range(K): os.remove(f"{tmp}{i}.mp4")
    os.remove(tmp + ".txt")
