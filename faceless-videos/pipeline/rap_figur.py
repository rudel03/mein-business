"""Mundformen einer Comic-Figur auf eine Grundpose ausrichten.
Aufruf: python3 -I pipeline/rap_figur.py <ordner mit figur.json>
Nur der Mundbereich wird aus den Varianten übernommen, damit Körper und Hände nicht zittern."""
import json, sys, cv2, numpy as np
O = sys.argv[1]; F = json.load(open(f'{O}/figur.json'))
def grau(m):
    a = m[..., 3:] / 255
    return cv2.cvtColor((m[..., :3] * a + 60 * (1 - a)).astype(np.uint8), cv2.COLOR_BGR2GRAY)
for name, p in F['posen'].items():
    g = cv2.imread(f"{O}/{p['basis']}.png", -1); h, w = g.shape[:2]
    mx, my, rx, ry = p['mund']
    yy, xx = np.mgrid[:h, :w]
    d = np.sqrt(((xx - mx) / rx) ** 2 + ((yy - my) / ry) ** 2)
    maske = np.clip((1.0 - d) / 0.18, 0, 1)[..., None]
    cv2.imwrite(f"{O}/fig_{name}_{p['basis_mund']}.png", g)
    # Ausrichten am Kopf ohne Mund
    kopf = ((np.abs(xx - mx) < 130) & (yy > my - 210) & (yy < my + 60) & (d > 1)).astype(np.uint8) * 255
    for mund, datei in p['varianten'].items():
        v = cv2.imread(f'{O}/{datei}.png', -1)
        M = np.eye(2, 3, dtype=np.float32)
        cc, M = cv2.findTransformECC(grau(g), grau(v), M, cv2.MOTION_AFFINE, (3, 200, 1e-6), kopf, 5)
        v = cv2.warpAffine(v, M, (w, h), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP)
        aus = (g * (1 - maske) + v * maske).astype(np.uint8)
        cv2.imwrite(f'{O}/fig_{name}_{mund}.png', aus)
        print(name, mund, 'Passung %.3f' % cc, 'Versatz', M[:, 2].round(1))
