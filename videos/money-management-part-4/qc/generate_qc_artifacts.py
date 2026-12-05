import subprocess
from pathlib import Path
from PIL import Image, ImageDraw

VIDEO_PATH = "videos/money-management-part-4/renders/money_management_part_4_master.mp4"
QC_DIR = Path("videos/money-management-part-4/qc")
FRAMES_DIR = QC_DIR / "frames"
FRAMES_DIR.mkdir(parents=True, exist_ok=True)

timestamps = [
    (1.5, "01_promotion_gold_coin"),
    (3.8, "02_medallion_landed_ratchet"),
    (6.5, "03_income_level_rising"),
    (10.5, "04_lifestyle_creep_fluid"),
    (14.5, "05_expenses_swallow_gain"),
    (18.5, "06_buffer_vault_3mo_gauge"),
    (23.5, "07_runway_eroded_2_1mo"),
    (28.5, "08_brass_splitter_valve"),
    (33.5, "09_50_50_bifurcated_streams"),
    (39.5, "10_dual_pedestals_rising"),
    (44.5, "11_eight_lakh_golden_crown"),
    (51.5, "12_interlocking_fortress_seal")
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
draw.text((padding, 12), "ANYMYN Visual QC Contact Sheet: Part 4 (The Silent Thief: Lifestyle Creep)", fill=(36, 31, 25))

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
