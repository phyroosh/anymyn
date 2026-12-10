#!/usr/bin/env python3
"""
ANYMYN Long-Form YouTube Thumbnail Validator, Mobile Previewer & Studio Registrar.

Verifies VidIQ & YouTube technical invariants:
  1. Exact 1280x720 (16:9 widescreen) resolution.
  2. File size strictly under YouTube's 2 MB limit (<= 2,000,000 bytes).
  3. Contrast / dynamic range check + bottom-right YouTube timestamp exclusion check.
  4. Generates a 160px mobile-feed squint preview (`thumbnail_mobile_preview.png`).
  5. Optional `--register --slug <slug>` writes `studio/control-center/data/thumb_<slug>.png`
     and sets `project_metadata.custom_thumbnail_path` in `studio/control-center/data/anymyn_studio.db`.
"""

from __future__ import annotations

import argparse
import shutil
import sqlite3
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

MAX_BYTES = 2_000_000
TARGET_W = 1280
TARGET_H = 720
ROOT_DIR = Path(__file__).resolve().parent.parent


def ensure_size_under_limit(img_path: Path, max_bytes: int = MAX_BYTES) -> Path:
    """Keep exact 1280x720 and optimize PNG or convert to high-quality JPG if > 2MB."""
    size = img_path.stat().st_size
    if size <= max_bytes:
        return img_path

    # First try lossless PNG optimize
    with Image.open(img_path) as im:
        rgb = im.convert("RGB")
        tmp_png = img_path.with_suffix(".opt.png")
        rgb.save(tmp_png, format="PNG", optimize=True, compress_level=9)
        if tmp_png.stat().st_size <= max_bytes:
            tmp_png.replace(img_path)
            return img_path
        tmp_png.unlink(missing_ok=True)

        # Fallback to crisp 94-quality JPG next to it (and replace path if target was .jpg)
        out_jpg = img_path.with_suffix(".jpg")
        for q in (94, 90, 85):
            rgb.save(out_jpg, format="JPEG", quality=q, optimize=True, subsampling=0)
            if out_jpg.stat().st_size <= max_bytes:
                return out_jpg
    return img_path


def make_mobile_preview(src_path: Path, out_path: Path) -> Path:
    """Build a visual squint-check sheet: desktop 640x360 card + mobile 160x90 card with YouTube clock overlay."""
    with Image.open(src_path) as im:
        rgb = im.convert("RGB")
        med = rgb.resize((640, 360), Image.Resampling.LANCZOS)
        mob = rgb.resize((160, 90), Image.Resampling.LANCZOS)

    # Simulate YouTube duration pill overlay in bottom-right corner on mobile preview
    mob_draw = ImageDraw.Draw(mob)
    mob_draw.rounded_rectangle([120, 72, 155, 86], radius=3, fill=(15, 15, 15))
    mob_draw.text((125, 73), "5:36", fill=(255, 255, 255))

    med_draw = ImageDraw.Draw(med)
    med_draw.rounded_rectangle([545, 326, 628, 350], radius=5, fill=(15, 15, 15))
    med_draw.text((565, 332), "05:36", fill=(255, 255, 255))

    sheet = Image.new("RGB", (880, 420), (24, 24, 28))
    draw = ImageDraw.Draw(sheet)
    sheet.paste(med, (24, 38))
    sheet.paste(mob, (690, 170))
    draw.text((24, 12), "Desktop Feed Preview (with timestamp clock overlay)", fill=(235, 235, 240))
    draw.text((690, 145), "Mobile Squint Test (160x90)", fill=(235, 235, 240))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path)
    return out_path


def audit_thumbnail(img_path: Path, slug: str | None = None, register: bool = False) -> int:
    if not img_path.exists():
        print(f"[FAIL] Thumbnail not found: {img_path}", file=sys.stderr)
        return 1

    final_path = ensure_size_under_limit(img_path)
    with Image.open(final_path) as im:
        w, h = im.size
        arr = np.asarray(im.convert("RGB"), dtype=np.float32)

    file_bytes = final_path.stat().st_size
    size_ok = file_bytes <= MAX_BYTES
    dims_ok = (w == TARGET_W and h == TARGET_H)

    # Whole canvas tonal contrast
    global_std = float(arr.std())
    p5 = float(np.percentile(arr, 5))
    p95 = float(np.percentile(arr, 95))
    dyn_range = p95 - p5

    # Bottom-right YouTube timestamp exclusion box (X >= 1020, Y >= 600 on 1280x720)
    corner_box = arr[int(h * 0.83) :, int(w * 0.80) :]
    corner_std = float(corner_box.std())

    preview_path = final_path.parent / "thumbnail_mobile_preview.png"
    make_mobile_preview(final_path, preview_path)

    if register and slug:
        data_dir = ROOT_DIR / "studio" / "control-center" / "data"
        data_dir.mkdir(parents=True, exist_ok=True)
        studio_thumb = data_dir / f"thumb_{slug}{final_path.suffix.lower()}"
        shutil.copy2(final_path, studio_thumb)
        if final_path.suffix.lower() != ".png":
            # Also save a .png mirror for thumb_<slug>.png consumers
            with Image.open(final_path) as im:
                im.save(data_dir / f"thumb_{slug}.png")

        db_path = data_dir / "anymyn_studio.db"
        if db_path.exists():
            rel_path = str(final_path.relative_to(ROOT_DIR)).replace("\\", "/")
            conn = sqlite3.connect(str(db_path))
            try:
                conn.execute(
                    """
                    INSERT INTO project_meta (slug, custom_thumbnail_path, updated_at)
                    VALUES (?, ?, datetime('now'))
                    ON CONFLICT(slug) DO UPDATE SET
                      custom_thumbnail_path = excluded.custom_thumbnail_path,
                      updated_at = datetime('now')
                    """,
                    (slug, rel_path),
                )
                conn.commit()
            finally:
                conn.close()

    print("=" * 72)
    print(f"YOUTUBE THUMBNAIL AUDIT: {final_path}")
    print("=" * 72)
    print(f"Dimensions   : {w}x{h} (Target {TARGET_W}x{TARGET_H}) -> {'PASS' if dims_ok else 'FAIL'}")
    print(f"File Size    : {file_bytes:,} bytes (< 2,000,000) -> {'PASS' if size_ok else 'FAIL'}")
    print(f"Contrast/Dyn : Std={global_std:.1f}, P95-P5={dyn_range:.1f} -> {'PASS' if dyn_range >= 110 else 'WARN'}")
    print(f"Clock Corner : Bottom-Right Std={corner_std:.1f} -> {'CLEAR' if corner_std < 38 else 'BUSY (avoid text here)'}")
    print(f"Mobile Check : {preview_path}")
    if register and slug:
        print(f"Studio Sync  : Registered custom_thumbnail_path for '{slug}'")
    print("=" * 72)

    if not dims_ok or not size_ok:
        return 1
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Audit 1280x720 YouTube thumbnail against VidIQ/YouTube invariants.")
    parser.add_argument("image", help="Path to 1280x720 thumbnail PNG/JPG")
    parser.add_argument("--slug", help="Episode slug for Studio thumbnail registration")
    parser.add_argument("--register", action="store_true", help="Sync thumbnail to Studio cache & SQLite custom_thumbnail_path")
    args = parser.parse_args(argv)
    return audit_thumbnail(Path(args.image).resolve(), slug=args.slug, register=args.register)


if __name__ == "__main__":
    raise SystemExit(main())
