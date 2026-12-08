#!/usr/bin/env python3
"""Safe-Zone & Zero-Blank-Frame visual stills audit for LifethingsPart5."""

import os
import subprocess
import numpy as np
from PIL import Image

mid_scenes = [
    ("S01", 320),   # Night alert + 10 nice wins / 1 GRUMPY slam
    ("S02", 915),   # 10 wins vs 1 sting + 1 TINY STING slam
    ("S03", 1580),  # Ice slide + WHOOSH slam
    ("S04", 1815),  # Sneaker + purple bubblegum + BUBBLEGUM slam
    ("S05", 2400),  # Flower vs Snake + MISS SNAKE = BAD slam
    ("S06", 2680),  # Survival guard glue + BAD = GLUE slam
    ("S07", 2930),  # 5-to-1 scale + 5 GOOD slam
    ("S08", 3500),  # Camera + 10s ring + PAUSE 10s slam
    ("S09", 4140),  # Saved shield + FINALLY STICK
]

entry_scenes = [
    ("S01_f0", 0),
    ("S02_f0", 552),
    ("S03_f0", 1156),
    ("S04_f0", 1656),
    ("S05_f0", 1976),
    ("S06_f0", 2472),
    ("S07_f0", 2846),
    ("S08_f0", 3342),
    ("S09_f0", 3855),
]

os.makedirs("out", exist_ok=True)


def render_batch(batch, prefix):
    frames_arg = ",".join(str(f) for _, f in batch)
    out_dir = f"out/{prefix}"
    os.makedirs(out_dir, exist_ok=True)
    cmd = [
        "npx", "remotion", "render", "LifethingsPart5", out_dir,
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


mid_paths = render_batch(mid_scenes, "lt5-mid-stills")
entry_paths = render_batch(entry_scenes, "lt5-entry-stills")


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
