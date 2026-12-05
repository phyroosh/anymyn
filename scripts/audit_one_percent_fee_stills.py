import subprocess
import os
from PIL import Image
import numpy as np

# Mid-scene peak frames (showing hero prop + peak typography)
mid_scenes = [
    ("S01", 160),
    ("S02", 460),
    ("S03", 815),
    ("S04", 985),
    ("S05", 1085),
    ("S06", 1385),
    ("S07", 1680),
    ("S08", 2060),
    ("S09", 2290),
    ("S10", 2680),
    ("S11", 2900),
    ("S12", 3175),
    ("S13", 3430),
    ("S14", 3620),
]

# Entry localFrame = 0 frames (verifies Zero-Blank-Frame invariant)
entry_scenes = [
    ("S01_f0", 0),
    ("S02_f0", 234),
    ("S03_f0", 495),
    ("S04_f0", 858),
    ("S05_f0", 1023),
    ("S06_f0", 1134),
    ("S07_f0", 1425),
    ("S08_f0", 1725),
    ("S09_f0", 2139),
    ("S10_f0", 2349),
    ("S11_f0", 2721),
    ("S12_f0", 2985),
    ("S13_f0", 3213),
    ("S14_f0", 3477),
]

os.makedirs("out", exist_ok=True)


def render_batch(batch, prefix):
    frames_arg = ",".join(str(f) for _, f in batch)
    out_dir = f"out/{prefix}"
    os.makedirs(out_dir, exist_ok=True)
    cmd = [
        "npx", "remotion", "render", "OnePercentFee", out_dir,
        f"--frames={frames_arg}", "--image-format=png", "--gl=angle"
    ]
    subprocess.run(cmd, check=True)
    # Map rendered element-[frame].png cleanly
    rendered = sorted(os.listdir(out_dir))
    paths = {}
    for sid, f in batch:
        matches = [fn for fn in rendered if fn.endswith(f"{f}.png") or fn == f"element-{f:04d}.png" or fn == f"element-{f:03d}.png" or fn == f"element-{f:02d}.png" or fn == f"element-{f}.png"]
        if not matches:
            # match numeric suffix
            matches = [fn for fn in rendered if int(fn.replace("element-", "").replace(".png", "")) == f]
        paths[sid] = os.path.join(out_dir, matches[0])
    return paths


print("Rendering mid-scene peak stills and localFrame=0 entry stills...")
mid_paths = render_batch(mid_scenes, "opf-mid-stills")
entry_paths = render_batch(entry_scenes, "opf-entry-stills")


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
