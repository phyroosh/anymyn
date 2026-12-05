import subprocess
from pathlib import Path
from PIL import Image, ImageDraw

VIDEO_PATH = "videos/money-management-part-9/renders/money_management_part_9_master.mp4"
QC_DIR = Path("videos/money-management-part-9/qc")
FRAMES_DIR = QC_DIR / "frames"
FRAMES_DIR.mkdir(parents=True, exist_ok=True)

timestamps = [
    (2.0, "01_contradiction_hook"),
    (6.0, "02_quarter_gone_reveal"),
    (11.0, "03_401k_roth_ira_crests"),
    (15.0, "04_expense_ratio_1_percent"),
    (20.0, "05_compound_leak_valve"),
    (26.0, "06_stunted_growth_drain"),
    (32.0, "07_career_horizon_25_to_65"),
    (38.0, "08_twin_reservoirs_divergence"),
    (43.0, "09_1_73m_vs_1_31m"),
    (48.0, "10_418k_lost_verdict"),
    (53.5, "11_seal_the_valve"),
    (59.0, "12_keep_fees_near_zero"),
]

frame_paths = []
for t, label in timestamps:
    out_file = FRAMES_DIR / f"frame_{label}.png"
    subprocess.run([
        "ffmpeg", "-y", "-ss", str(t), "-i", VIDEO_PATH,
        "-vframes", "1", "-q:v", "2", str(out_file)
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    frame_paths.append((out_file, f"{t}s - {label}"))
    print(f"Extracted {out_file.name}")

# Create 4 columns x 3 rows Contact Sheet
cols = 4
rows = 3
thumb_w = 270
thumb_h = 480
padding = 16
header_h = 40

sheet_w = cols * thumb_w + (cols + 1) * padding
sheet_h = rows * thumb_h + (rows + 1) * padding + header_h

sheet = Image.new("RGB", (sheet_w, sheet_h), color=(243, 239, 229))
draw = ImageDraw.Draw(sheet)

draw.text((padding, 12), "ANYMYN Visual QC Contact Sheet: Part 9 (The Silent 1% Fee Leak)", fill=(36, 31, 25))

idx = 0
for r in range(rows):
    for c in range(cols):
        if idx >= len(frame_paths):
            break
        img_path, title = frame_paths[idx]
        with Image.open(img_path) as im:
            im_resized = im.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
            x = padding + c * (thumb_w + padding)
            y = header_h + padding + r * (thumb_h + padding)
            sheet.paste(im_resized, (x, y))
            draw.rectangle([x, y, x + thumb_w, y + thumb_h], outline=(117, 106, 91), width=1)
            draw.rectangle([x, y + thumb_h - 22, x + thumb_w, y + thumb_h], fill=(36, 31, 25))
            draw.text((x + 6, y + thumb_h - 18), title[:30], fill=(255, 255, 255))
        idx += 1

contact_sheet_path = QC_DIR / "contact_sheet.png"
sheet.save(contact_sheet_path)
print(f"Contact sheet saved to {contact_sheet_path}")

# Preferred UI thumbnail for Studio Control Center
thumb_target = Path("studio/control-center/data/thumb_money-management-part-9.png")
thumb_target.parent.mkdir(parents=True, exist_ok=True)
with Image.open(FRAMES_DIR / "frame_10_418k_lost_verdict.png") as im:
    im.save(thumb_target)
print(f"Saved Studio UI thumbnail to {thumb_target}")
