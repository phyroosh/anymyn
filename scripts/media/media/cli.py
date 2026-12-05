"""Command-line interface for planning and resolving real-world visual assets."""

from __future__ import annotations

import argparse
import json
from pathlib import Path
import sys

from .env_loader import load_project_env
from .pipeline import resolve_briefs
from .planner import plan_scenes
from .schema import SceneVisualBrief


def cmd_plan(args: argparse.Namespace) -> int:
    in_path = Path(args.input)
    raw = json.loads(in_path.read_text(encoding="utf-8"))
    if not isinstance(raw, list):
        raise ValueError("Input JSON must be a list of scene dictionaries.")
    briefs = plan_scenes(raw, use_llm=not args.no_llm)
    out_path = Path(args.output)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(
        json.dumps([b.to_dict() for b in briefs], indent=2),
        encoding="utf-8",
    )
    print(f"Wrote {len(briefs)} contextual scene visual briefs -> {out_path}")
    return 0


def cmd_resolve(args: argparse.Namespace) -> int:
    root = load_project_env()
    brief_path = Path(args.brief)
    raw = json.loads(brief_path.read_text(encoding="utf-8"))
    briefs = [SceneVisualBrief.from_dict(item) for item in raw]

    out_manifest = (
        Path(args.out_manifest)
        if args.out_manifest
        else root / "src" / args.topic / "assetManifest.ts"
    )
    if not out_manifest.is_absolute():
        out_manifest = root / out_manifest

    report = resolve_briefs(
        briefs=briefs,
        topic_slug=args.topic,
        repo_root=root,
        out_manifest_path=out_manifest,
        dry_run=args.dry_run,
        rembg_model=args.rembg_model,
    )

    for line in report.logs:
        print(line)
    print(
        f"\nSummary: {len(report.prepared)} assets prepared | "
        f"{len(report.fallback_scenes)} SVG-fallback scenes | "
        f"{len(report.pending_ai_requests)} pending AI requests"
    )
    if not args.dry_run:
        print(f"Manifest emitted: {out_manifest}")
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog="media.cli",
        description="Discover, vet, cut out, and package real-world visual assets for Remotion.",
    )
    sub = parser.add_subparsers(dest="command", required=True)

    p_plan = sub.add_parser("plan", help="Generate a contextual visual brief JSON from scene narration.")
    p_plan.add_argument("--input", required=True, help="Path to input scene narration JSON.")
    p_plan.add_argument("--output", required=True, help="Path to write SceneVisualBrief JSON.")
    p_plan.add_argument("--no-llm", action="store_true", help="Force offline heuristic planner.")
    p_plan.set_defaults(func=cmd_plan)

    p_res = sub.add_parser("resolve", help="Fetch, rank, cut out, and emit assetManifest.ts.")
    p_res.add_argument("--brief", required=True, help="Path to SceneVisualBrief JSON.")
    p_res.add_argument("--topic", required=True, help="Topic slug (e.g. real-world-showcase).")
    p_res.add_argument("--out-manifest", help="Output TypeScript manifest path.")
    p_res.add_argument("--dry-run", action="store_true", help="Score candidates without downloading.")
    p_res.add_argument(
        "--rembg-model",
        default="isnet-general-use",
        help="rembg ONNX model (default: isnet-general-use).",
    )
    p_res.set_defaults(func=cmd_resolve)

    return parser


def main(argv: list[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)
    return int(args.func(args))


if __name__ == "__main__":
    sys.exit(main())
