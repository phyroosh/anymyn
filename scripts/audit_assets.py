"""Automated verification script for generated TypeScript assetManifest files."""

from __future__ import annotations

import json
from pathlib import Path
import re
import sys
import numpy as np
from PIL import Image


def extract_manifest_json(ts_path: Path) -> dict:
    """Parse SCENE_ASSETS dictionary literal out of a generated assetManifest.ts."""
    content = ts_path.read_text(encoding="utf-8")
    match = re.search(
        r"export\s+const\s+SCENE_ASSETS[^=]*=\s*(\{.*\})\s*;",
        content,
        re.DOTALL,
    )
    if not match:
        raise ValueError(f"Could not locate SCENE_ASSETS object in {ts_path}")
    return json.loads(match.group(1))


def audit_manifest(manifest_path: Path, repo_root: Path) -> bool:
    """Verify every referenced asset in SCENE_ASSETS exists, loads, and has valid alpha if cutout."""
    data = extract_manifest_json(manifest_path)
    public_dir = repo_root / "public"
    if not data:
        print(f"[INFO] {manifest_path} contains 0 real-asset bundles (100% SVG fallback).")
        return True

    all_ok = True
    print("=" * 78)
    print(f"REAL-WORLD ASSET MANIFEST AUDIT: {manifest_path}")
    print("=" * 78)

    for scene_key, bundle in data.items():
        refs = [bundle["primary"]]
        if bundle.get("environmentPlate"):
            refs.append(bundle["environmentPlate"])
        refs.extend(bundle.get("supporting") or [])

        for ref in refs:
            rel_src = ref["src"]
            full_path = public_dir / rel_src
            if not full_path.is_file():
                print(f"[FAIL] Scene {scene_key} ({ref['id']}): missing file public/{rel_src}")
                all_ok = False
                continue

            try:
                with Image.open(full_path) as img:
                    w, h = img.size
                    mode = img.mode
                    if w <= 0 or h <= 0:
                        print(f"[FAIL] Scene {scene_key} ({ref['id']}): invalid size {w}x{h}")
                        all_ok = False
                        continue

                    alpha_info = "RGB"
                    if ref.get("isCutout"):
                        if "A" not in mode:
                            print(
                                f"[FAIL] Scene {scene_key} ({ref['id']}): isCutout=true but mode={mode} has no alpha"
                            )
                            all_ok = False
                            continue
                        alpha = np.asarray(img.convert("RGBA"))[:, :, 3]
                        trans_pct = float(np.mean(alpha < 32)) * 100.0
                        opaque_pct = float(np.mean(alpha > 200)) * 100.0
                        alpha_info = f"RGBA (bg={trans_pct:.1f}%, fg={opaque_pct:.1f}%)"
                        if trans_pct < 2.0 or opaque_pct < 3.0:
                            print(
                                f"[FAIL] Scene {scene_key} ({ref['id']}): invalid cutout alpha {alpha_info}"
                            )
                            all_ok = False
                            continue

                    plate_ok = True
                    if ref.get("plateSrc"):
                        plate_full = public_dir / ref["plateSrc"]
                        if not plate_full.is_file():
                            print(
                                f"[FAIL] Scene {scene_key} ({ref['id']}): missing plateSrc public/{ref['plateSrc']}"
                            )
                            all_ok = False
                            plate_ok = False

                    if plate_ok:
                        print(
                            f"[PASS] S{int(scene_key):02d} {ref['id']:28s} | {w}x{h} | "
                            f"{alpha_info:28s} | {rel_src}"
                        )
            except Exception as exc:
                print(f"[FAIL] Scene {scene_key} ({ref['id']}): failed to read ({exc})")
                all_ok = False

    print("=" * 78)
    print("[ALL PASS] Asset manifest verified." if all_ok else "[FAIL] One or more assets failed checks.")
    return all_ok


def main() -> int:
    if len(sys.argv) < 2:
        print("Usage: python3 scripts/audit_assets.py <path/to/assetManifest.ts>")
        return 2
    manifest_path = Path(sys.argv[1]).resolve()
    repo_root = Path(__file__).resolve().parent.parent
    ok = audit_manifest(manifest_path, repo_root)
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
