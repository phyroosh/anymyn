#!/usr/bin/env python3
"""
compile_scenes.py
=================
Compiles modular scene JSON files (`episodes/<part>/scenes/*.json`) into a
validated `episode_scenes.json` bundle consumed by StudyJsonEpisode (@remotion/player
and headless render_study.py) without touching TypeScript or Vite builds.
"""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path
from typing import Any

VALID_SCENE_KINDS = (
    "dependency_map",
    "labeled_diagram",
    "equation_build",
    "split_comparison",
    "quote_breakdown",
    "nios_definition",
    "typo_hero",
)


def natural_key(name: str) -> list[Any]:
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", name)]


def compile_episode_scenes(episode_dir: Path) -> dict[str, Any]:
    scenes_dir = episode_dir / "scenes"
    if not scenes_dir.exists():
        raise FileNotFoundError(f"Scenes directory missing: {scenes_dir}")

    scene_files = sorted(
        [p for p in scenes_dir.iterdir() if p.is_file() and p.suffix == ".json" and p.name != "index.json"],
        key=lambda p: natural_key(p.name),
    )
    if not scene_files:
        raise ValueError(f"No scene JSON files found in {scenes_dir}")

    meta_path = episode_dir / "episode_meta.json"
    meta = json.loads(meta_path.read_text(encoding="utf-8")) if meta_path.exists() else {}
    ep_format = "shortform" if meta.get("format") == "shortform" or meta.get("aspectRatio") == "9:16" else "longform"
    ep_width = int(meta.get("width") or (1080 if ep_format == "shortform" else 1920))
    ep_height = int(meta.get("height") or (1920 if ep_format == "shortform" else 1080))

    compiled_scenes: list[dict[str, Any]] = []
    cursor_sec = 0.0

    for idx, sf in enumerate(scene_files, start=1):
        sc = json.loads(sf.read_text(encoding="utf-8"))
        kind = sc.get("kind")
        if kind not in VALID_SCENE_KINDS:
            raise ValueError(f"{sf.name}: invalid kind '{kind}'. Allowed: {VALID_SCENE_KINDS}")

        dur = float(sc.get("durationSec", 0))
        if dur <= 0:
            raise ValueError(f"{sf.name}: durationSec must be > 0")

        start_sec = float(sc["startSec"]) if "startSec" in sc else round(cursor_sec, 3)
        cursor_sec = max(cursor_sec, start_sec + dur)

        sc.setdefault("id", idx)
        sc.setdefault("slug", sf.stem)
        sc.setdefault("format", ep_format)
        sc["startSec"] = round(start_sec, 3)
        sc["durationSec"] = round(dur, 3)
        sc.setdefault("luminance", "dark" if idx % 2 == 1 else "light")
        sc.setdefault("transitionOut", "diagonal_slice")
        sc.setdefault("transitionDurationSec", 0.25)
        sc.setdefault("lines", {"spans1": [], "spans2": []})
        sc.setdefault("stageProps", {})
        compiled_scenes.append(sc)

    total_duration_sec = round(max(cursor_sec, float(meta.get("durationSec") or 0)), 3)
    bundle = {
        "version": "1.0",
        "episodeId": meta.get("episodeId", episode_dir.name),
        "title": meta.get("title", episode_dir.name),
        "format": ep_format,
        "width": ep_width,
        "height": ep_height,
        "audioSrc": meta.get("audioStaticPath"),
        "durationSec": total_duration_sec,
        "pauseCheckpoints": meta.get("pauseCheckpoints", []),
        "scenes": compiled_scenes,
    }

    out_path = episode_dir / "episode_scenes.json"
    out_path.write_text(json.dumps(bundle, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    if meta_path.exists():
        meta["format"] = ep_format
        meta["width"] = ep_width
        meta["height"] = ep_height
        if ep_format == "shortform" and not meta.get("compositionId"):
            meta["compositionId"] = "StudyJsonConceptShort"
        meta["durationSec"] = total_duration_sec
        meta["durationFrames"] = max(1, round(total_duration_sec * float(meta.get("fps", 30))))
        meta["sceneCount"] = len(compiled_scenes)
        meta_path.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    return {
        "success": True,
        "episodeId": bundle["episodeId"],
        "sceneCount": len(compiled_scenes),
        "durationSec": total_duration_sec,
        "outPath": str(out_path),
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Compile modular scenes/*.json into episode_scenes.json.")
    parser.add_argument("episode_dir", help="Episode directory containing scenes/*.json")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args(argv)

    res = compile_episode_scenes(Path(args.episode_dir))
    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print(f"[Compile Scenes] {res['episodeId']}: {res['sceneCount']} scenes ({res['durationSec']}s) -> {res['outPath']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
