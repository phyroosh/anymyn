#!/usr/bin/env python3
"""
Deterministic 16:9 Long-Form Stills Audit for ANYMYN (adapted from 9:16 audit_*_stills.py).
Verifies:
  1. 1920x1080 widescreen resolution
  2. Outer Safe Margins (X: 0-90px, X: 1830-1920px, Y: 0-60px, Y: 1020-1080px stay clean background)
  3. Active Action Box Visibility (Zero-Blank-Frame at f=0 and mid-scene peaks on dark/light/accent)
"""

from __future__ import annotations

import argparse
import subprocess
from pathlib import Path
import numpy as np
from PIL import Image


def render_stills(composition: str, frames: list[int], out_dir: Path) -> dict[int, Path]:
    out_dir.mkdir(parents=True, exist_ok=True)
    for old in out_dir.glob("*.png"):
        old.unlink()

    frames_arg = ",".join(str(f) for f in frames)
    cmd = [
        "npx",
        "remotion",
        "render",
        composition,
        str(out_dir),
        f"--frames={frames_arg}",
        "--image-format=png",
        "--gl=angle",
    ]
    subprocess.run(cmd, check=True)

    mapping: dict[int, Path] = {}
    for png in sorted(out_dir.glob("*.png")):
        digits = "".join(ch for ch in png.stem if ch.isdigit())
        if digits:
            mapping[int(digits)] = png
    return mapping


def audit_frame(
    frame_num: int,
    img_path: Path,
    essay_mode: bool = False,
    breather_frames: set[int] | None = None,
) -> bool:
    img = Image.open(img_path).convert("RGB")
    w, h = img.size
    arr = np.asarray(img, dtype=np.float32)

    if w != 1920 or h != 1080:
        print(f"f{frame_num:04d}: FAIL invalid resolution {w}x{h} (expected 1920x1080)")
        return False

    if essay_mode:
        # Strict #0B0E20 (11, 14, 32) Deep Midnight Navy canvas check at outer corners
        corner = arr[10:42, 1850:1900]
        mean_rgb = corner.mean(axis=(0, 1))
        expected = np.array([11.0, 14.0, 32.0], dtype=np.float32)
        navy_err = float(np.max(np.abs(mean_rgb - expected)))
        navy_ok = navy_err <= 5.0

        active_box = arr[80:1030, 100:1820]
        active_std = float(np.std(active_box))
        is_breather = bool(breather_frames and frame_num in breather_frames)
        visible_ok = (active_std < 6.0) if is_breather else (active_std > 4.5)

        ok = navy_ok and visible_ok
        status = "PASS" if ok else "FAIL"
        kind = "BREATHER" if is_breather else "ACTIVE"
        print(
            f"f{frame_num:04d} [{kind}]: ActiveStd={active_std:5.1f} | NavyRGB=({mean_rgb[0]:.0f},{mean_rgb[1]:.0f},{mean_rgb[2]:.0f}) err={navy_err:3.1f} -> [{status}]"
        )
        return ok

    # Legacy Luminance Pendulum check:
    # 1. Outer Safe Margins (mirrors TopRowStd / BotRowStd checks in Shorts stills audits)
    left_col_std = float(np.max(np.std(arr[:, :90], axis=0)))
    right_col_std = float(np.max(np.std(arr[:, 1830:], axis=0)))
    top_row_std = float(np.max(np.std(arr[:60, :], axis=1)))
    bot_row_std = float(np.max(np.std(arr[1020:, :], axis=1)))
    margin_std = max(left_col_std, right_col_std, top_row_std, bot_row_std)

    # 2. Active Action Box visibility (X: 120..1800, Y: 80..1000)
    active_box = arr[80:1000, 120:1800]
    active_std = float(np.std(active_box))

    margins_ok = margin_std < 16.0
    visible_ok = active_std > 6.5

    ok = margins_ok and visible_ok
    status = "PASS" if ok else "FAIL"
    print(
        f"f{frame_num:04d}: ActiveStd={active_std:5.1f} | MarginStd={margin_std:4.1f} -> [{status}]"
    )
    return ok


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Audit 1920x1080 Long-Form Remotion stills.")
    parser.add_argument("--composition", required=True, help="Remotion Composition ID")
    parser.add_argument(
        "--frames",
        default="0,45,120,165,240,285",
        help="Comma-separated frame numbers to render and inspect",
    )
    parser.add_argument(
        "--essay",
        action="store_true",
        help="Verify #0B0E20 Visual Essay canvas discipline and active/breather framing",
    )
    parser.add_argument(
        "--breather-frames",
        default="",
        help="Optional comma-separated frames expected to be pure #0B0E20 breathers",
    )
    args = parser.parse_args(argv)

    frames = [int(x.strip()) for x in args.frames.split(",") if x.strip()]
    breathers = {int(x.strip()) for x in args.breather_frames.split(",") if x.strip()}
    out_dir = Path("out") / f"{args.composition.lower()}-stills"
    paths = render_stills(args.composition, frames, out_dir)

    print("=" * 74)
    print(f"LONG-FORM 16:9 STILLS AUDIT: {args.composition}")
    print("=" * 74)
    all_ok = True
    for f in frames:
        if f not in paths:
            print(f"f{f:04d}: FAIL missing rendered PNG in {out_dir}")
            all_ok = False
            continue
        if not audit_frame(f, paths[f], essay_mode=args.essay, breather_frames=breathers):
            all_ok = False
    print("=" * 74)
    print("[ALL PASS] 16:9 Safe-Zone & Zero-Blank-Frame Integrity Confirmed" if all_ok else "[FAIL] Inspection flagged issues")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
