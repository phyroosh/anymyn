import subprocess
from pathlib import Path
from PIL import Image, ImageDraw

VIDEO_PATH = "videos/money-management-part-5/renders/money_management_part_5_master.mp4"
QC_DIR = Path("videos/money-management-part-5/qc")
FRAMES_DIR = QC_DIR / "frames"
FRAMES_DIR.mkdir(parents=True, exist_ok=True)

timestamps = [
    (1.5, "01_safe_decay_vault"),
    (4.2, "02_vault_door_open_ice"),
    (7.5, "03_emergency_buffer_sunlight"),
    (11.5, "04_melting_ice_drips"),
    (15.0, "05_nine_lakh_real_loss"),
    (19.0, "06_stock_picking_roulette"),
    (24.0, "07_ninety_percent_underperform"),
    (29.5, "08_compound_engine_descends"),
    (35.0, "09_top_500_companies_gears"),
    (41.5, "10_dual_pedestals_rising"),
    (46.5, "11_fifty_one_lakh_golden_crown"),
    (53.5, "12_let_compounding_work_fortress")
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

sheet = Image.new("RGB", (sheet_w, sheet_h), color=(243, 239, 229))  # Ivory studio background
draw = ImageDraw.Draw(sheet)

# Draw Title
draw.text((padding, 12), "ANYMYN Visual QC Contact Sheet: Part 5 (The Compound Engine: Put Your Savings to Work)", fill=(36, 31, 25))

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

# Also copy frame 8 or 11 as the preferred UI thumbnail for Studio Control Center
thumb_target = Path("studio/control-center/data/thumb_money-management-part-5.png")
thumb_target.parent.mkdir(parents=True, exist_ok=True)
with Image.open(FRAMES_DIR / "frame_11_fifty_one_lakh_golden_crown.png") as im:
    im.save(thumb_target)
print(f"Saved Studio UI thumbnail to {thumb_target}")
