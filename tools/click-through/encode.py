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

K = 8  # must match record.js
ROOT = Path(__file__).resolve().parents[1].parent
FLOWS = {
    # name: (target seconds of motion, [(width, height, crf)], [(poster width, height, quality)])
    "wastemart": (10.6, [(720, 1558, 22), (360, 780, 24)], [(720, 1558, 82), (360, 780, 80)]),
    "gemis": (9.2, [(1920, 1200, 24), (1280, 800, 25)], [(1600, 1000, 82), (800, 500, 80)]),
}


def main(flow, frames_dir):
    target, sizes, posters = FLOWS[flow]
    out = ROOT / "assets/video" / flow
    out.mkdir(parents=True, exist_ok=True)
    d = Path(frames_dir)
    fr = json.loads((d / "frames.json").read_text())
    scale = target / ((fr[-1][1] - fr[0][1]) / K)
    lst = d / "list.txt"
    with lst.open("w") as o:
        for (a, ta), (_, tb) in zip(fr, fr[1:]):
            o.write(f"file '{a}'\nduration {(tb - ta) / K * scale:.5f}\n")
        o.write(f"file '{fr[-1][0]}'\nduration 0.4\nfile '{fr[-1][0]}'\n")
    for w, h, crf in sizes:
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst),
                        "-vf", f"fps=60,scale={w}:{h}:flags=lanczos,format=yuv420p",
                        "-c:v", "libx264", "-preset", "slow", "-crf", str(crf), "-profile:v", "high", "-tune", "animation",
                        "-movflags", "+faststart", "-an", "-t", f"{target + 0.4:.2f}", str(out / f"click-through-{w}.mp4")], check=True)
    for w, h, q in posters:
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", fr[0][0], "-vf", f"scale={w}:{h}:flags=lanczos",
                        "-c:v", "libwebp", "-quality", str(q), str(out / f"click-through-poster-{w}.webp")], check=True)
    print("written to", out)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
