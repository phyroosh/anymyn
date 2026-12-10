#!/usr/bin/env python3
"""
render_study.py
===============
Laptop-friendly on-demand Remotion MP4 renderer for ANYMYN Study Mode.
Uses the isolated src/study/index.ts entrypoint so YouTube src/Root.tsx is untouched.

Supports both registered TSX compositions and data-driven StudyJsonEpisode
bundles (--scenes episode_scenes.json passed via a temp props file to avoid
shell ARG_MAX limits on 20-30 minute parts).
"""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
from pathlib import Path
from typing import Any

DEFAULT_ROOT = Path(__file__).resolve().parents[2]

PRESETS = {
    "draft": {"scale": "0.6666666666666666", "crf": "24", "fps": 24},
    "crisp": {"scale": "1", "crf": "20", "fps": 30},
}


def render_study_episode(
    root: Path,
    composition_id: str,
    out_mp4: Path,
    *,
    preset: str = "draft",
    scenes_json: Path | None = None,
) -> dict[str, Any]:
    cfg = PRESETS[preset]
    out_mp4.parent.mkdir(parents=True, exist_ok=True)
    props_payload: dict[str, Any] = {"renderPreset": preset}
    if scenes_json is not None:
        props_payload["episodeData"] = json.loads(scenes_json.read_text(encoding="utf-8"))

    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, encoding="utf-8") as tf:
        json.dump(props_payload, tf)
        props_file = Path(tf.name)

    try:
        cmd = [
            "npx",
            "remotion",
            "render",
            "src/study/index.ts",
            composition_id,
            str(out_mp4),
            f"--scale={cfg['scale']}",
            f"--crf={cfg['crf']}",
            f"--props={props_file}",
            "--gl=angle",
        ]
        subprocess.run(cmd, cwd=str(root), check=True)
    finally:
        if props_file.exists():
            props_file.unlink()

    return {
        "success": True,
        "compositionId": composition_id,
        "preset": preset,
        "fps": cfg["fps"],
        "outMp4": str(out_mp4),
        "sizeBytes": out_mp4.stat().st_size if out_mp4.exists() else 0,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="On-demand laptop-friendly Study Mode renderer.")
    parser.add_argument("--composition", default="StudyJsonEpisode", help="Composition ID in src/study/StudyRoot.tsx")
    parser.add_argument("--scenes", help="Optional episode_scenes.json path for StudyJsonEpisode")
    parser.add_argument("--out", required=True, help="Output MP4 path under out/study/...")
    parser.add_argument("--preset", choices=list(PRESETS.keys()), default="draft")
    parser.add_argument("--root", default=str(DEFAULT_ROOT))
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args(argv)

    out_path = Path(args.out)
    root = Path(args.root).resolve()
    if not out_path.is_absolute():
        out_path = root / out_path

    scenes_path = Path(args.scenes) if args.scenes else None
    if scenes_path and not scenes_path.is_absolute():
        scenes_path = root / scenes_path

    res = render_study_episode(
        root,
        args.composition,
        out_path,
        preset=args.preset,
        scenes_json=scenes_path,
    )
    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print(f"[Study Render] {res['compositionId']} ({res['preset']}) -> {res['outMp4']} ({res['sizeBytes']} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
