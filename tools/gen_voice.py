"""Regenerate the tour narration (audio/<stop>-<n>.mp3) with the free Kokoro voice "bm_lewis".

Setup (once):  pip install kokoro-onnx soundfile   (+ ffmpeg and espeak-ng installed)
Model files:   from huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX — onnx/model.onnx and voices/bm_lewis.bin,
               then build voices.npz:  np.savez("voices.npz", bm_lewis=np.fromfile("bm_lewis.bin", np.float32).reshape(-1, 1, 256))
Lines:         node -e 'global.window={};require("./js/data.js");require("fs").writeFileSync("lines.json",JSON.stringify(window.PORTFOLIO.tour))'
Run:           python tools/gen_voice.py <model_dir> lines.json audio
"""
import json, os, re, sys, subprocess
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
d, lines_json, out = sys.argv[1], sys.argv[2], sys.argv[3]
k = Kokoro(os.path.join(d, "model.onnx"), os.path.join(d, "voices.npz"))
tour = json.load(open(lines_json))
# spoken text only: the bubbles keep the original wording
for sid, lines in tour.items():
    for i, t in enumerate(lines):
        spoken = re.sub(r"[\U0001F300-\U0001FAFF☀-➿️]", "", t).strip()
        spoken = spoken.replace("GenAI", "Gen A.I.").replace(" CS ", " C.S. ").replace("…", ",")
        samples, sr = k.create(spoken, voice="bm_lewis", speed=1.0, lang="en-gb")
        wav = os.path.join(out, f"{sid}-{i+1}.wav"); mp3 = wav[:-4] + ".mp3"
        sf.write(wav, samples, sr)
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-b:a", "80k", mp3], check=True)
        os.remove(wav)
        print(f"{sid}-{i+1}.mp3", round(len(samples) / sr, 1), "s |", spoken)
