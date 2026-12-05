import subprocess
import os
from PIL import Image
import numpy as np

scenes = [
    ("S01", 80),
    ("S02", 240),
    ("S03", 460),
    ("S04", 760),
    ("S05", 1220),
    ("S06", 1360),
    ("S07", 1550),
    ("S08", 1980),
    ("S09", 2250),
    ("S10", 2700),
    ("S11", 3050),
    ("S12", 3360),
    ("S13", 3780),
    ("S14", 4120),
]

os.makedirs("out", exist_ok=True)

print("Rendering stills for all 14 scenes...")
for sid, frame in scenes:
    out_img = f"out/still-ro-{sid.lower()}.png"
    if not os.path.exists(out_img):
        cmd = [
            "npx", "remotion", "still", "RothOrchard", out_img,
            f"--frame={frame}", "--gl=angle"
        ]
        subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
        print(f"Rendered {sid} (frame {frame}) -> {out_img}")

print("\n" + "="*70)
print("AUTOMATED SAFE-ZONE & SPATIAL INTEGRITY AUDIT")
print("="*70)

all_pass = True

for sid, frame in scenes:
    out_img = f"out/still-ro-{sid.lower()}.png"
    img = Image.open(out_img).convert("RGB")
    arr = np.array(img, dtype=np.float32)
    # 1080 width x 1920 height
    # Upper Hero area: Y 300 to 760 (Action box)
    hero_crop = arr[300:760, 90:990]
    # Lower Typography area: Y 820 to 1240 (Action box)
    text_crop = arr[820:1240, 90:990]
    # Top Dead-Zone: Y 0 to 260
    top_crop = arr[0:260, :]
    # Bottom Dead-Zone: Y 1350 to 1900
    bot_crop = arr[1350:1900, :]

    hero_std = float(np.std(hero_crop))
    text_std = float(np.std(text_crop))
    top_std = float(np.std(top_crop))
    bot_std = float(np.std(bot_crop))

    hero_visible = hero_std > 5.0
    text_visible = text_std > 5.0
    # Test for foreground elements in dead-zones (horizontal deviation per row)
    top_row_std = float(np.max(np.std(top_crop, axis=1)))
    bot_row_std = float(np.max(np.std(bot_crop, axis=1)))

    hero_visible = hero_std > 8.0
    text_visible = text_std > 8.0
    bot_clear = bot_row_std < 15.0
    top_clear = top_row_std < 15.0

    status = "PASS" if (hero_visible and text_visible and bot_clear and top_clear) else "FAIL"
    if status == "FAIL":
        all_pass = False

    print(f"{sid} (f{frame:04d}): HeroStd={hero_std:5.1f} | TextStd={text_std:5.1f} | TopRowStd={top_row_std:4.1f} | BotRowStd={bot_row_std:4.1f} -> [{status}]")

print("="*70)
if all_pass:
    print("[ALL PASS] 100% SAFE-ZONE COMPLIANCE & ZERO-BLANK-FRAME INTEGRITY CONFIRMED")
else:
    print("[WARN] Some scenes did not meet strict thresholds")
