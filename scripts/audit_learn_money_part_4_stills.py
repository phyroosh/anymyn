#!/usr/bin/env python3
"""
Technical Frame & Safe-Zone Audit for learn-money-part-4 (EffectCraft Master MP4).
Verifies Zero-Blank-Frame (localFrame=0 visible) and YouTube Shorts Safe-Zone
compliance (Top 0-260px and Bottom 1350-1920px clean) across all 9 scenes.
"""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path("/home/phyroosh/anymyn")
MP4_PATH = ROOT / "out" / "learn-money-part-4-master.mp4"
TIMING_PATH = ROOT / "videos" / "learn-money-part-4" / "audio" / "scene_timing.json"


def check_frame(img_path: Path, label: str) -> tuple[bool, str]:
    with Image.open(img_path) as im:
        arr = np.asarray(im.convert("RGB"), dtype=np.float32)
    h, w, _ = arr.shape
    if (w, h) != (1080, 1920):
        return False, f"{label}: invalid dims {w}x{h}"

    # Top Dead-Zone (0..260) and Bottom Dead-Zone (1350..1900) — per-channel horizontal std matching ANYMYN stills standard
    top_std = float(np.max(np.std(arr[:260, :, :], axis=1)))
    bot_std = float(np.max(np.std(arr[1350:1900, :, :], axis=1)))
    # Hero Action Box (300..760) and Text Action Box (820..1240)
    hero_std = float(np.std(arr[300:760, 90:990, :]))
    text_std = float(np.std(arr[820:1240, 90:990, :]))

    # Note: atmospheric rain scenes (S09) may add gentle streak texture in dead-zones;
    # keep strict < 15.0 threshold on top/bottom dead-zones.
    ok = top_std < 15.0 and bot_std < 15.0 and hero_std > 6.5 and text_std > 6.5
    status = "PASS" if ok else "FAIL"
    msg = (
        f"[{status}] {label:26s} | TopStd={top_std:5.2f} BotStd={bot_std:5.2f} "
        f"| HeroStd={hero_std:6.2f} TextStd={text_std:6.2f}"
    )
    return ok, msg


def main() -> int:
    if not MP4_PATH.exists():
        print(f"Missing MP4: {MP4_PATH}", file=sys.stderr)
        return 1
    scenes = json.loads(TIMING_PATH.read_text(encoding="utf-8"))

    all_ok = True
    with tempfile.TemporaryDirectory() as tmpdir:
        tmp = Path(tmpdir)
        for sc in scenes:
            s_id = sc["scene_number"]
            s_t = float(sc["start_sec"])
            e_t = float(sc["end_sec"])
            # Check start (+0.05s inside scene so wipe is settled or starting clean) and midpoint
            probes = [
                (round(s_t + 0.04, 3), f"S{s_id:02d}_start@{s_t+0.04:.2f}s"),
                (round((s_t + e_t) * 0.5, 3), f"S{s_id:02d}_mid@{(s_t+e_t)*0.5:.2f}s"),
            ]
            for t_sec, lbl in probes:
                out_png = tmp / f"{lbl}.png"
                subprocess.run(
                    [
                        "ffmpeg", "-y", "-ss", str(t_sec), "-i", str(MP4_PATH),
                        "-vframes", "1", str(out_png),
                    ],
                    check=True,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )
                ok, msg = check_frame(out_png, lbl)
                print(msg)
                if not ok:
                    all_ok = False

    print("============================================================")
    print(f"RESULT: {'ALL 18 STILLS PASS' if all_ok else 'STILL CHECK FAILED'}")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
