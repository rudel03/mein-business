"""s001 schneiden: python3 skripte/s001-lost-sock/schnitt.py <clip-ordner> <aus.mp4>
Clip-Ordner: a1, a4 (Landung), d5 (Dorf, Ecken gefüllt; Ton d4), b1, g4 (Abschied), c1 als .mp4 + getauschter Ton .wav (stimmtausch.py)."""
import subprocess, sys, json, re
K, aus = sys.argv[1:3]
#      Bild  Ton   von    bis
S = [("a1", "a1", 0.00, 8.75), ("a4", "a4", 0.00, 5.15), ("d5", "d4", 0.30, 4.45),
     ("b1", "b1", 4.80, 14.95), ("g4", "g4", 0.35, 5.10), ("c1", "c1", 4.90, 14.30)]
def ff(*a): return subprocess.run(["ffmpeg", "-hide_banner", "-y", *a], check=True, capture_output=True, text=True).stderr
SPIEGEL = {"a4", "d5"}   # sonst sitzt die Socke im Sockenland am anderen Fuß als im Waschsalon
E, G = [], []
for i, (b, t, v, z) in enumerate(S):
    E += ["-i", f"{K}/{b}.mp4", "-i", f"{K}/{t}.wav"]; d = z - v
    G.append(f"[{2*i}:v]trim={v}:{z},setpts=PTS-STARTPTS,fps=30,scale=1080:1920,setsar=1{',hflip' if b in SPIEGEL else ''}[v{i}]")
    G.append(f"[{2*i+1}:a]atrim={v}:{z},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={d-.04:.2f}:d=0.04[a{i}]")
G.append("".join(f"[v{i}][a{i}]" for i in range(len(S))) + f"concat=n={len(S)}:v=1:a=1[v][a]")
ff(*E, "-filter_complex", ";".join(G), "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-crf", "17", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "pcm_s16le", "/tmp/s001_roh.mkv")
N = "acompressor=threshold=-20dB:ratio=2.5:attack=8:release=160,loudnorm=I=-14:TP=-1.2:LRA=11"
m = json.loads(re.search(r"\{[^{}]*input_i[^{}]*\}", ff("-i", "/tmp/s001_roh.mkv", "-af", N + ":print_format=json", "-f", "null", "-"))[0])
ff("-i", "/tmp/s001_roh.mkv", "-c:v", "copy", "-af", N + f":measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", aus)
print("fertig", aus)
