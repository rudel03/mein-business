"""Akzent-Messung englischer Sprecher: python -I accent.py <modell-ordner> <audio…>
Modell: huggingface.co/dima806/english_accents_classification, nur config.json, preprocessor_config.json, model.safetensors laden (kein .bin); braucht torch + transformers in eigener venv.
Fremd = England + Indien + Australien. Eichung 22.12.2026: Kevin 0.00, ElevenLabs Liam/Will/Chris/Adam 0.00–0.04, abgelehnter Dylan 0.22. Grenze: 0.05 über eine ganze Probe."""
import sys, subprocess, torch, numpy as np
from transformers import Wav2Vec2ForSequenceClassification as M, Wav2Vec2FeatureExtractor as F
d = sys.argv[1]; m = M.from_pretrained(d, use_safetensors=True).eval(); fe = F.from_pretrained(d); L = m.config.id2label
for f in sys.argv[2:]:
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-af', 'silenceremove=1:0:-45dB', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32); n = 48000; P = []
    for i in range(0, max(1, len(a) - n + 1), 12000):
        with torch.no_grad(): P.append(m(**fe(a[i:i + n], sampling_rate=16000, return_tensors='pt')).logits.softmax(-1)[0].numpy())
    p = {L[i]: float(x) for i, x in enumerate(np.mean(P, 0))}; x = p['england'] + p['indian'] + p['australia']; print(f"{f[-40:]:40s} fremd {x:.2f} {'  <<< AKZENT' if x > .05 else ''}")
