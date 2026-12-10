#!/usr/bin/env python3
"""
Safe-Zone & Zero-Blank-Frame visual stills audit for MoneyManagementPart15.
"""

import os
import subprocess
import numpy as np
from PIL import Image

mid_scenes = [
    ("S01", 285),   # Twin houses + +$100,000 slam
    ("S02", 785),   # Shiny bike cutout + SHINY BIKE slam
    ("S03", 1250),  # Spotless vs Muddy wheel + NO WAY slam
    ("S04", 1550),  # 3-digit credit score dial + CREDIT SCORE hinge_3d
    ("S05", 1805),  # Calendar masked card + 1 LATE BILL slam
    ("S06", 2495),  # $100 limit card redline + FOR CASH? shatter
    ("S07", 2625),  # Cyan 2-habit boost + CHEAT CODE slam
    ("S08", 3085),  # Phone cutout + < $10 safe gauge + UNDER $10 slam
    ("S09", 3365),  # Glowing A+ trust card + CHEAP DEALS slam
]

entry_scenes = [
    ("S01_f0", 0),
    ("S02_f0", 484),
    ("S03_f0", 831),
    ("S04_f0", 1300),
    ("S05_f0", 1595),
    ("S06_f0", 1986),
    ("S07_f0", 2530),
    ("S08_f0", 2803),
    ("S09_f0", 3175),
]

os.makedirs("out", exist_ok=True)


def render_batch(batch, prefix):
    frames_arg = ",".join(str(f) for _, f in batch)
    out_dir = f"out/{prefix}"
    os.makedirs(out_dir, exist_ok=True)
    cmd = [
        "npx", "remotion", "render", "MoneyManagementPart15", out_dir,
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


print("Rendering MoneyManagementPart15 mid-scene peaks and localFrame=0 entry stills...")
mid_paths = render_batch(mid_scenes, "mm15-mid-stills")
entry_paths = render_batch(entry_scenes, "mm15-entry-stills")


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

        hero_visible = hero_std > 6.5
        text_visible = text_std > 6.5
        top_clear = top_row_std < 15.0
        bot_clear = bot_row_std < 15.0

        ok = hero_visible and text_visible and top_clear and bot_clear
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

print("=" * 74)
if pass_mid and pass_entry:
    print("[ALL PASS] 100% SAFE-ZONE COMPLIANCE & ZERO-BLANK-FRAME INTEGRITY CONFIRMED")
else:
    print("[WARN] Audit flagged one or more frames for inspection")
    raise SystemExit(1)
