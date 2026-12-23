"""Makes the spoken clips in public/voice with Kokoro (voice af_heart).

Needs Python 3.10-3.12 with: pip install kokoro soundfile
(Intel Macs also need: "numpy<2" "torch==2.2.2" "transformers<4.50")

Run from the project root: python scripts/generate-voice.py
Only clips that are missing are made, so the existing voice stays as it is.
Add --force to make every clip again.
Keep PHRASES in step with the lines the game speaks.
"""
import re
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro import KPipeline

PHRASES = [
    "Find the matching pairs!", "Tap a card!", "You did it!",
    "That was fun! Time for a little break?",
    "You got a new sticker!", "A new scene!",
    "Yay!", "You found it!", "Great job!", "Hooray!", "Well done!",
]

art = Path("src/components/ui/cardArt.jsx").read_text()
names = re.findall(r"name: '([^']+)',\s+art:", art)
lines = PHRASES + [f"{n}." for n in names] + [f"Where is the other {n.lower()}?" for n in names]


def slug(text):
    """Must match clipName() in src/utils/voice.js."""
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


out = Path("public/voice")
out.mkdir(parents=True, exist_ok=True)
force = "--force" in sys.argv
todo = [line for line in lines if force or not (out / f"{slug(line)}.mp3").exists()]
if not todo:
    print("Every clip already exists. Use --force to make them again.")
    sys.exit(0)
pipe = KPipeline(lang_code="a", repo_id="hexgrad/Kokoro-82M")
for line in todo:
    audio = np.concatenate([np.asarray(a, dtype=np.float32)
                            for _, _, a in pipe(line, voice="af_heart", speed=0.9)])
    # Trim the silence at both ends so the clip starts as soon as a card is tapped
    loud = np.flatnonzero(np.abs(audio) > 0.01)
    audio = audio[max(loud[0] - 1200, 0): loud[-1] + 2400]
    sf.write(out / f"{slug(line)}.mp3", audio, 24000)
print(f"{len(todo)} clips written to {out}")
