#!/usr/bin/env python3
"""Safe-Zone & Zero-Blank-Frame visual stills audit for LifethingsPart4."""

import os
import subprocess
import numpy as np
from PIL import Image

mid_scenes = [
    ("S01", 260),
    ("S02", 620),
    ("S03", 1085),
    ("S04", 1470),
    ("S05", 1740),
    ("S06", 2040),
    ("S07", 2520),
    ("S08", 2850),
    ("S09", 3410),
    ("S10", 3920),
]

entry_scenes = [
    ("S01_f0", 0),
    ("S02_f0", 325),
    ("S03_f0", 723),
    ("S04_f0", 1137),
    ("S05_f0", 1518),
    ("S06_f0", 1808),
    ("S07_f0", 2168),
    ("S08_f0", 2626),
    ("S09_f0", 2908),
    ("S10_f0", 3512),
]

os.makedirs("out", exist_ok=True)


def render_batch(batch, prefix):
    frames_arg = ",".join(str(f) for _, f in batch)
    out_dir = f"out/{prefix}"
    os.makedirs(out_dir, exist_ok=True)
    cmd = [
        "npx", "remotion", "render", "LifethingsPart4", out_dir,
        f"--frames={frames_arg}", "--image-format=png", "--gl=angle",
    ]
    subprocess.run(cmd, check=True)
    rendered = sorted(os.listdir(out_dir))
    paths = {}
    for sid, f in batch:
        matches = [
            fn for fn in rendered
            if fn.endswith(".png") and int(fn.replace("element-", "").replace(".png", "")) == f
        ]
        paths[sid] = os.path.join(out_dir, matches[0])
    return paths


mid_paths = render_batch(mid_scenes, "lt4-mid-stills")
entry_paths = render_batch(entry_scenes, "lt4-entry-stills")


def audit_batch(label, batch, paths):
    print("\n" + "=" * 74)
    print(label)
    print("=" * 74)
    all_pass = True
    for sid, frame in batch:
        img = Image.open(paths[sid]).convert("RGB")
        arr = np.array(img, dtype=np.float32)

        hero_crop = arr[300:760, 90:990]
        text_crop = arr[820:1240, 90:990]
        top_crop = arr[0:260, :]
        bot_crop = arr[1350:1900, :]

        hero_std = float(np.std(hero_crop))
        text_std = float(np.std(text_crop))
        top_row_std = float(np.max(np.std(top_crop, axis=1)))
        bot_row_std = float(np.max(np.std(bot_crop, axis=1)))

        ok = (hero_std > 6.5) and (text_std > 6.5) and (top_row_std < 15.0) and (bot_row_std < 15.0)
        if not ok:
            all_pass = False

        status = "PASS" if ok else "FAIL"
        print(
            f"{sid:7s} (f{frame:04d}): HeroStd={hero_std:5.1f} | TextStd={text_std:5.1f} "
            f"| TopRowStd={top_row_std:4.1f} | BotRowStd={bot_row_std:4.1f} -> [{status}]"
        )
    return all_pass


pass_mid = audit_batch("SAFE-ZONE & SPATIAL AUDIT (MID-SCENE PEAKS)", mid_scenes, mid_paths)
pass_entry = audit_batch("ZERO-BLANK-FRAME AUDIT (LOCAL FRAME = 0)", entry_scenes, entry_paths)

if pass_mid and pass_entry:
    print("[ALL PASS] 100% SAFE-ZONE COMPLIANCE & ZERO-BLANK-FRAME INTEGRITY CONFIRMED")
else:
    raise SystemExit(1)
