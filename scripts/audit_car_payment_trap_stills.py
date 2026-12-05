import os
import subprocess
import numpy as np
from PIL import Image

# Mid-scene peak frames across all 13 scenes (1080x1920 @ 60 FPS)
mid_scenes = [
    ("S01", 310),   # SUV cutout + loses half + -55% VALUE callout
    ("S02", 595),   # driveway habit + steals $1M+ + $1M+ COST callout
    ("S03", 945),   # dealer monthly payment dial ($787 / MO)
    ("S04", 1205),  # key fob cutout + $50,000 car across 6 years + 72 MO @ 7%
    ("S05", 1515),  # $60,239 PAID vs $22,500 WORTH pillars
    ("S06", 1815),  # speedometer cutout + loan to loan burns growth + 6-YR CYCLE
    ("S07", 2305),  # sedan cutout + invest $500/mo INDEX FUND + $500 / MO callout
    ("S08", 2500),  # 35-year staircase + $1,146,941
    ("S09", 2868),  # 20 / 3 / 8 RULE + all 3 cyan tumblers lit
    ("S10", 3395),  # steel key cutout + under 8% GROSS INCOME + 3 Mint pills lit
    ("S11", 3558),  # breaks the rule walk away + Crimson barrier
    ("S12", 3720),  # buy reliable end forever + snapped chain links
    ("S13", 3910),  # open highway sunrise card + $1,146,941 IN YOUR FUTURE
]

# Entry localFrame = 0 frames (verifies Zero-Blank-Frame invariant)
entry_scenes = [
    ("S01_f0", 0),
    ("S02_f0", 368),
    ("S03_f0", 696),
    ("S04_f0", 1018),
    ("S05_f0", 1286),
    ("S06_f0", 1625),
    ("S07_f0", 1892),
    ("S08_f0", 2339),
    ("S09_f0", 2582),
    ("S10_f0", 2907),
    ("S11_f0", 3444),
    ("S12_f0", 3598),
    ("S13_f0", 3754),
]

os.makedirs("out", exist_ok=True)


def render_batch(batch, prefix):
    frames_arg = ",".join(str(f) for _, f in batch)
    out_dir = f"out/{prefix}"
    os.makedirs(out_dir, exist_ok=True)
    cmd = [
        "npx", "remotion", "render", "CarPaymentTrap", out_dir,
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


print("Rendering CarPaymentTrap mid-scene peaks and localFrame=0 entry stills...")
mid_paths = render_batch(mid_scenes, "cpt-mid-stills")
entry_paths = render_batch(entry_scenes, "cpt-entry-stills")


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
