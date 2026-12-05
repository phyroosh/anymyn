import os
import subprocess
import numpy as np
from PIL import Image

# Mid-scene peak frames across all 12 scenes (1080x1920 @ 60 FPS)
mid_scenes = [
    ("S01", 322),   # Roth IRA taxed at the start.
    ("S02", 640),   # safe dial + zero times + 0x TAX callout
    ("S03", 900),   # HSA Health Savings Account crest
    ("S04", 1404),  # debit card + 80%+ in cash + 82% IN CASH callout
    ("S05", 1518),  # what they miss.
    ("S06", 1875),  # 3x in a row + triple hurdle arc
    ("S07", 2255),  # bullion + 3 gates + ZERO TAX coming out medical bills
    ("S08", 2592),  # $4,400 a year for 30 years + callout
    ("S09", 3060),  # dual columns $340,702 vs $546,465 + +$205K
    ("S10", 3530),  # receipt folio + tax-free decades later + callout
    ("S11", 3800),  # unlocked padlock + AFTER 65 normal retirement account
    ("S12", 4345),  # bank vault door + STEALTH RETIREMENT VAULT
]

# Entry localFrame = 0 frames (verifies Zero-Blank-Frame invariant)
entry_scenes = [
    ("S01_f0", 0),
    ("S02_f0", 348),
    ("S03_f0", 696),
    ("S04_f0", 926),
    ("S05_f0", 1434),
    ("S06_f0", 1538),
    ("S07_f0", 1899),
    ("S08_f0", 2289),
    ("S09_f0", 2620),
    ("S10_f0", 3116),
    ("S11_f0", 3568),
    ("S12_f0", 3830),
]

os.makedirs("out", exist_ok=True)


def render_batch(batch, prefix):
    frames_arg = ",".join(str(f) for _, f in batch)
    out_dir = f"out/{prefix}"
    os.makedirs(out_dir, exist_ok=True)
    cmd = [
        "npx", "remotion", "render", "HsaVault", out_dir,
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


print("Rendering HsaVault mid-scene peaks and localFrame=0 entry stills...")
mid_paths = render_batch(mid_scenes, "hsa-mid-stills")
entry_paths = render_batch(entry_scenes, "hsa-entry-stills")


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
