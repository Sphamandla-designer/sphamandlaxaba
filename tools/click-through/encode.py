"""Encode a click-through film from the frames record.js captured.

    python3 tools/click-through/encode.py wastemart /tmp/wm-frames
    python3 tools/click-through/encode.py gemis /tmp/gm-frames

Same settings as tools/managem-video/encode.py, so the three films match: the
slow-motion frames are retimed to TARGET seconds, then written as 60 fps H.264
(a large and a small file) with WebP posters, to assets/video/<flow>/.
"""
import json
import subprocess
import sys
from pathlib import Path

K = {"gemis-hero": 14}  # slow-motion factor per flow, default 8; must match record.js
ROOT = Path(__file__).resolve().parents[1].parent
FLOWS = {
    # name: (target seconds of motion, [(width, height, crf)], [(poster width, height, quality)])
    "wastemart": (10.6, [(720, 1558, 22), (360, 780, 24)], [(720, 1558, 82), (360, 780, 80)]),
    "gemis": (9.2, [(1920, 1200, 24), (1280, 800, 25)], [(1600, 1000, 82), (800, 500, 80)]),
    # The case-study hero: full resolution, lower CRF.
    "gemis-hero": (None, [(2560, 1600, 18), (1280, 800, 22)], [(2560, 1600, 88), (1280, 800, 84)]),
}
# Flows captured with a clip that follows the scroll position. While a page scrolls,
# the position read before a capture can be one step behind, which shifts that
# frame down under a light band. Those frames are dropped: the site header (dark)
# must start on the first row.
DROP_SHIFTED = {"gemis-hero"}
# Where each flow is written, and the file-name prefix.
OUT = {"gemis-hero": ("gemis", "hero")}


def main(flow, frames_dir):
    k = K.get(flow, 8)
    target, sizes, posters = FLOWS[flow]
    folder, name = OUT.get(flow, (flow, "click-through"))
    out = ROOT / "assets/video" / folder
    out.mkdir(parents=True, exist_ok=True)
    d = Path(frames_dir)
    fr = json.loads((d / "frames.json").read_text())
    if flow in DROP_SHIFTED:
        from PIL import Image
        def shifted(f):
            im = Image.open(f).convert("RGB")
            return any(sum(im.getpixel((im.width - 40, y))) > 200 for y in (0, 2, 6))
        n = len(fr)
        fr = [f for f in fr if not shifted(f[0])]
        print(f"dropped {n - len(fr)} shifted frames of {n}")
    virtual = (fr[-1][1] - fr[0][1]) / k
    target = target or virtual  # None keeps the recorded pace
    scale = target / virtual
    lst = d / "list.txt"
    with lst.open("w") as o:
        for (a, ta), (_, tb) in zip(fr, fr[1:]):
            o.write(f"file '{a}'\nduration {(tb - ta) / k * scale:.5f}\n")
        o.write(f"file '{fr[-1][0]}'\nduration 0.4\nfile '{fr[-1][0]}'\n")
    for w, h, crf in sizes:
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst),
                        "-vf", f"fps=60,scale={w}:{h}:flags=lanczos,format=yuv420p",
                        "-c:v", "libx264", "-preset", "slow", "-crf", str(crf), "-profile:v", "high", "-tune", "animation",
                        "-movflags", "+faststart", "-an", "-t", f"{target + 0.4:.2f}", str(out / f"{name}-{w}.mp4")], check=True)
    for w, h, q in posters:
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", fr[0][0], "-vf", f"scale={w}:{h}:flags=lanczos",
                        "-c:v", "libwebp", "-quality", str(q), str(out / f"{name}-poster-{w}.webp")], check=True)
    print("written to", out)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
