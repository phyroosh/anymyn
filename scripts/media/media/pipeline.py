"""End-to-end orchestration pipeline from SceneVisualBrief list to prepared Remotion assets."""

from __future__ import annotations

from dataclasses import dataclass, field
import json
from pathlib import Path
import re

from .env_loader import load_project_env
from .manifest_gen import emit_ts_manifest, update_reusable_library
from .prepare import prepare_asset
from .ranker import rank_candidates
from .schema import (
    AssetCandidate,
    LayerBrief,
    PendingAIRequest,
    PreparedAsset,
    SceneVisualBrief,
    ScoredCandidate,
)
from .sources import (
    AIImageGeneratorSource,
    AssetSource,
    LocalLibrarySource,
    OpenverseSource,
    PexelsSource,
    UnsplashSource,
    WikimediaSource,
    create_http_session,
)


@dataclass
class ResolutionReport:
    """Summary returned after resolving a topic's visual brief."""

    prepared: list[PreparedAsset] = field(default_factory=list)
    fallback_scenes: list[int] = field(default_factory=list)
    pending_ai_requests: list[PendingAIRequest] = field(default_factory=list)
    logs: list[str] = field(default_factory=list)


def _slugify(value: str) -> str:
    return re.sub(r"[^a-z0-9]+", "_", value.lower()).strip("_")[:32] or "asset"


def build_default_sources(repo_root: Path, session) -> list[AssetSource]:
    """Instantiate all available asset providers in priority order."""
    return [
        LocalLibrarySource(repo_root),
        WikimediaSource(session),
        UnsplashSource(session),
        PexelsSource(session),
        OpenverseSource(session),
    ]


def _select_sources_for_layer(
    layer: LayerBrief,
    all_sources: list[AssetSource],
) -> list[AssetSource]:
    """Order source adapters intelligently based on entity type."""
    by_name = {s.name: s for s in all_sources if s.is_available()}
    ordered: list[AssetSource] = []

    if "local_library" in by_name:
        ordered.append(by_name["local_library"])

    if layer.specific_entity or layer.entity_type in ("location", "brand"):
        # Named entities & landmarks check Wikimedia/Wikipedia first, then Unsplash/Pexels/Openverse
        order = ("wikimedia", "unsplash", "pexels", "openverse")
    else:
        # General editorial photography uses stock providers first; Wikimedia only if stock is unavailable
        has_stock = "unsplash" in by_name or "pexels" in by_name
        order = (
            ("unsplash", "pexels", "openverse")
            if has_stock
            else ("openverse", "wikimedia")
        )

    for name in order:
        if name in by_name:
            ordered.append(by_name[name])
    return ordered


def resolve_briefs(
    briefs: list[SceneVisualBrief],
    topic_slug: str,
    repo_root: Path | None = None,
    out_manifest_path: Path | None = None,
    dry_run: bool = False,
    rembg_model: str = "isnet-general-use",
    sources_override: list[AssetSource] | None = None,
) -> ResolutionReport:
    """Discover, vet, prepare, and emit manifests for a list of SceneVisualBrief objects."""
    root = load_project_env(repo_root)
    session = create_http_session()
    sources = sources_override or build_default_sources(root, session)
    ai_source = AIImageGeneratorSource(root, session=session)

    report = ResolutionReport()
    briefs_by_id = {b.scene_id: b for b in briefs}

    for brief in briefs:
        if brief.composition_mode == "pure_svg" or not brief.layers:
            report.fallback_scenes.append(brief.scene_id)
            report.logs.append(f"S{brief.scene_id:02d} ({brief.slug}): pure_svg (intentional)")
            continue

        scene_had_real = False
        for layer_idx, layer in enumerate(brief.layers):
            asset_id = f"s{brief.scene_id:02d}_{_slugify(layer.specific_entity or layer.query)}_{layer_idx}"

            winning_scored: ScoredCandidate | None = None

            # Check if an explicit scene-scoped AI file was already fulfilled in assets_inbox/
            fulfilled_ai_path = root / "assets_inbox" / f"ai_{asset_id}.png"
            if fulfilled_ai_path.is_file():
                ai_cand, _ = ai_source.generate_or_defer(
                    asset_id=asset_id,
                    scene_id=brief.scene_id,
                    slug=brief.slug,
                    layer=layer,
                    visual_intent=brief.visual_intent,
                )
                if ai_cand is not None:
                    winning_scored = ScoredCandidate(
                        candidate=ai_cand,
                        relevance_score=0.95,
                        sharpness_score=0.92,
                        aspect_score=0.95,
                        total_score=0.94,
                        reasons=["fulfilled AI inbox asset"],
                    )

            if winning_scored is None and not layer.prefer_ai:
                ordered_sources = _select_sources_for_layer(layer, sources)
                candidates: list[AssetCandidate] = []
                for src in ordered_sources:
                    found = src.search(layer, brief.visual_intent, limit=6)
                    candidates.extend(found)
                    # Stop querying backup APIs if local custom path matched
                    if found and src.name == "local_library" and layer.custom_asset_path:
                        break

                scored_list = rank_candidates(
                    candidates,
                    layer=layer,
                    visual_intent=brief.visual_intent,
                    session=session,
                    check_sharpness=not dry_run,
                )
                passing = [s for s in scored_list if s.rejected_reason is None]
                if passing:
                    winning_scored = passing[0]
                elif scored_list:
                    top = scored_list[0]
                    report.logs.append(
                        f"S{brief.scene_id:02d}/{layer.role}: real candidates failed gate "
                        f"(top rejected: {top.rejected_reason})"
                    )

            # Optional AI photorealistic fallback if allowed and real search fell short
            if winning_scored is None and layer.allow_ai_fallback:
                ai_cand, pending = ai_source.generate_or_defer(
                    asset_id=asset_id,
                    scene_id=brief.scene_id,
                    slug=brief.slug,
                    layer=layer,
                    visual_intent=brief.visual_intent,
                )
                if ai_cand is not None:
                    winning_scored = ScoredCandidate(
                        candidate=ai_cand,
                        relevance_score=0.92,
                        sharpness_score=0.90,
                        aspect_score=0.95,
                        total_score=0.92,
                        reasons=["ai photorealistic fallback"],
                    )
                elif pending is not None:
                    report.pending_ai_requests.append(pending)
                    report.logs.append(
                        f"S{brief.scene_id:02d}/{layer.role}: queued AI request -> {pending.target_inbox_path}"
                    )

            if winning_scored is None:
                report.logs.append(
                    f"S{brief.scene_id:02d}/{layer.role}: falling back to SVG prop"
                )
                continue

            scene_had_real = True
            if dry_run:
                report.logs.append(
                    f"S{brief.scene_id:02d}/{layer.role} [DRY-RUN]: selected {winning_scored.candidate.source} "
                    f"({winning_scored.candidate.title[:45]}) score={winning_scored.total_score:.2f}"
                )
                continue

            prepared = prepare_asset(
                scored=winning_scored,
                layer=layer,
                scene_id=brief.scene_id,
                asset_id=asset_id,
                topic_slug=topic_slug,
                repo_root=root,
                rembg_model=rembg_model,
                session=session,
            )
            report.prepared.append(prepared)
            report.logs.append(
                f"S{brief.scene_id:02d}/{layer.role}: OK [{prepared.source}] "
                f"rel={prepared.relevance_score:.2f} cutout={bool(prepared.cutout_path)} "
                f"-> {prepared.cutout_path or prepared.original_path}"
            )

        if not scene_had_real:
            report.fallback_scenes.append(brief.scene_id)

    if not dry_run:
        if report.pending_ai_requests:
            pending_file = root / "assets_inbox" / "_pending_ai_requests.json"
            pending_file.parent.mkdir(parents=True, exist_ok=True)
            pending_file.write_text(
                json.dumps([p.__dict__ for p in report.pending_ai_requests], indent=2),
                encoding="utf-8",
            )
        if out_manifest_path is not None:
            emit_ts_manifest(briefs, report.prepared, out_manifest_path)
        if report.prepared:
            update_reusable_library(report.prepared, briefs_by_id, root)

    return report
