import os
import subprocess
import numpy as np
from PIL import Image

entry_scenes = [
    ("S01_f0", 0),
    ("S02_f0", 236),
    ("S03_f0", 474),
    ("S04_f0", 740),
]

kinetic_moments = [
    ("S01_heat", 46),      # "heats up" + "tension" tremble
    ("S01_cracks", 106),   # pre-shatter crimson glow & SVG hairline cracks
    ("S01_shatter", 112),  # triangular glass shards flying into "through"
    ("S02_collide", 284),  # "ideas" <-> "collide" impact sparks
    ("S02_slam", 386),     # "SLAMS" squash & shockwave landing
    ("S03_stretch", 514),  # "HOLD" elastic stretch
    ("S03_morph", 614),    # "shift." mask morph
    ("S03_hinge", 670),    # "FLIP" 3D perspective swing
    ("S04_strike", 789),   # "STRIKES." mechanical per-glyph stamp
    ("S04_scatter", 872),  # "scatters" ballistic glyph explosion
    ("S04_clarity", 978),  # "CLARITY." punch-in resolution
]

bnpl_regression = [
    ("BNPL_0", 0),
    ("BNPL_185", 185),
    ("BNPL_415", 415),
]

os.makedirs("out", exist_ok=True)


def render_batch(comp_id, batch, prefix):
    frames_arg = ",".join(str(f) for _, f in batch)
    out_dir = f"out/{prefix}"
    os.makedirs(out_dir, exist_ok=True)
    cmd = [
        "npx", "remotion", "render", comp_id, out_dir,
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


def audit_batch(label, batch, paths):
    print("\n" + "=" * 78)
    print(label)
    print("=" * 78)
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
            f"{sid:12s} (f{frame:04d}): HeroStd={hero_std:5.1f} | TextStd={text_std:5.1f} "
            f"| TopRowStd={top_row_std:4.1f} | BotRowStd={bot_row_std:4.1f} -> [{status}]"
        )
    return all_pass


print("Rendering KineticShowcase entry & peak kinetic stills + BnplTrap regression frames...")
entry_paths = render_batch("KineticShowcase", entry_scenes, "ks-entry-stills")
kinetic_paths = render_batch("KineticShowcase", kinetic_moments, "ks-peak-stills")
reg_paths = render_batch("BnplTrap", bnpl_regression, "ks-bnpl-regression")

p1 = audit_batch("ZERO-BLANK-FRAME AUDIT (LOCAL FRAME = 0)", entry_scenes, entry_paths)
p2 = audit_batch("KINETIC CHOREOGRAPHY SAFE-ZONE AUDIT (PEAKS)", kinetic_moments, kinetic_paths)
p3 = audit_batch("LEGACY REGRESSION AUDIT (BnplTrap)", bnpl_regression, reg_paths)

print("=" * 78)
if p1 and p2 and p3:
    print("[ALL PASS] 100% SAFE-ZONE, ZERO-BLANK-FRAME & REGRESSION CHECKS PASSED")
else:
    print("[FAIL] One or more frames failed safe-zone or visibility thresholds")
    raise SystemExit(1)
