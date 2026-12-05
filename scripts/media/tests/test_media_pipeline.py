"""Unit and integration tests for the real-world visual asset pipeline."""

from __future__ import annotations

from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

from media.pipeline import resolve_briefs
from media.planner import plan_scene_heuristic
from media.prepare import compute_color_stats, create_clean_cutout
from media.ranker import compute_laplacian_sharpness, rank_candidates
from media.schema import AssetCandidate, LayerBrief, SceneVisualBrief
from media.sources.base import AssetSource


def test_planner_contextual_scene_vs_abstract() -> None:
    brief = plan_scene_heuristic(
        scene_id=1,
        slug="coffee-woman",
        narration="A woman is looking at her smartphone while sitting in a coffee shop.",
    )
    assert brief.composition_mode == "parallax_composite"
    assert len(brief.layers) == 2
    roles = {layer.role for layer in brief.layers}
    assert roles == {"environment_plate", "subject_cutout"}

    abstract = plan_scene_heuristic(
        scene_id=2,
        slug="fee-math",
        narration="That tiny 1% fee compounds over forty years.",
    )
    assert abstract.composition_mode == "pure_svg"
    assert abstract.layers == []


def test_ranker_contextual_relevance_rejects_partial_keyword_match() -> None:
    layer = LayerBrief(
        role="subject_cutout",
        entity_type="person",
        query="woman looking at smartphone coffee shop",
        context_keywords=["woman", "smartphone", "coffee shop"],
        min_width=800,
        min_height=500,
        min_relevance=0.55,
    )
    bad_partial = AssetCandidate(
        candidate_id="bad_coffee",
        source="unsplash",
        title="Black coffee mug on wood table",
        description="Fresh espresso cup in morning light",
        tags=["coffee", "mug", "espresso"],
        image_url="https://example.com/coffee.jpg",
        thumb_url=None,
        width=1200,
        height=800,
        license_name="Unsplash",
        attribution="Test",
    )
    bad_vector = AssetCandidate(
        candidate_id="bad_vec",
        source="openverse",
        title="Vector illustration of woman holding smartphone in coffee shop",
        description="Flat vector cartoon art",
        tags=["illustration", "vector", "cartoon"],
        image_url="https://example.com/vec.png",
        thumb_url=None,
        width=1200,
        height=800,
        license_name="CC0",
        attribution="Test",
    )
    good_match = AssetCandidate(
        candidate_id="good_scene",
        source="unsplash",
        title="Woman using her mobile phone inside a warm cafe",
        description="Young woman smiling while checking smartphone at a coffee shop",
        tags=["woman", "smartphone", "cafe", "coffee"],
        image_url="https://example.com/good.jpg",
        thumb_url=None,
        width=1600,
        height=1067,
        license_name="Unsplash",
        attribution="Photo by Tester",
    )

    ranked = rank_candidates(
        [bad_partial, bad_vector, good_match],
        layer=layer,
        visual_intent="A woman looking at her smartphone while sitting in a coffee shop",
        check_sharpness=False,
    )
    passing = [r for r in ranked if r.rejected_reason is None]
    assert len(passing) == 1
    assert passing[0].candidate.candidate_id == "good_scene"


def test_ranker_rejects_unrelated_title_with_keyword_stuffed_description() -> None:
    layer = LayerBrief(
        role="subject_cutout",
        entity_type="person",
        query="woman smartphone coffee shop",
        context_keywords=["woman", "smartphone"],
        min_width=600,
        min_height=400,
        min_relevance=0.50,
    )
    spam_essay = AssetCandidate(
        candidate_id="pirna_bridge",
        source="wikimedia",
        title="Blick von Schaftreppe Pirna nach Dresden 2018",
        description="I take the train to Pirna while a woman drinks coffee looking at her smartphone.",
        tags=["CC-Zero", "Germany"],
        image_url="https://example.com/bridge.jpg",
        thumb_url=None,
        width=1600,
        height=1067,
        license_name="CC0",
        attribution="Test",
    )
    ranked = rank_candidates([spam_essay], layer=layer, visual_intent="woman smartphone", check_sharpness=False)
    assert ranked[0].rejected_reason is not None


def test_sharpness_distinguishes_crisp_from_blurry() -> None:
    crisp = Image.new("RGB", (256, 256), (240, 240, 240))
    draw = ImageDraw.Draw(crisp)
    for x in range(20, 236, 24):
        draw.rectangle([x, 40, x + 10, 216], fill=(20, 20, 20))
    blurry = crisp.filter(ImageFilter.GaussianBlur(radius=14))

    assert compute_laplacian_sharpness(crisp) > 0.5
    assert compute_laplacian_sharpness(blurry) < 0.08


def test_cutout_preserves_alpha_and_tight_crop(tmp_path: Path) -> None:
    # Synthetic object with clean alpha transparency to verify tight crop + feathering fast
    img = Image.new("RGBA", (600, 400), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    draw.rounded_rectangle([180, 90, 420, 310], radius=24, fill=(210, 45, 45, 255))

    out_png = tmp_path / "cutout.png"
    dims = create_clean_cutout(img, out_png)
    assert dims is not None
    w, h = dims
    assert w < 300 and h < 260  # tightly cropped around [180..420, 90..310]

    with Image.open(out_png) as res:
        assert res.mode == "RGBA"
        dom_hex, lum, fx, fy = compute_color_stats(res)
        assert dom_hex.startswith("#") and len(dom_hex) == 7
        assert 0.0 <= lum <= 1.0
        assert 0.2 <= fx <= 0.8
        assert 0.1 <= fy <= 0.8


class _EmptySource(AssetSource):
    name = "empty_mock"

    def is_available(self) -> bool:
        return True

    def search(self, layer: LayerBrief, visual_intent: str, limit: int = 8):
        return []


def test_pipeline_graceful_fallback_and_pending_ai(tmp_path: Path) -> None:
    (tmp_path / "package.json").write_text("{}", encoding="utf-8")
    (tmp_path / "src").mkdir()
    brief = SceneVisualBrief(
        scene_id=3,
        slug="missing-item",
        narration="A rare fictional gadget appears.",
        visual_intent="A rare fictional glowing cube gadget",
        composition_mode="hero_cutout",
        layers=[
            LayerBrief(
                role="subject_cutout",
                entity_type="object",
                query="rare glowing cube gadget",
                needs_cutout=True,
                allow_ai_fallback=True,
            )
        ],
    )
    out_manifest = tmp_path / "src" / "demo" / "assetManifest.ts"
    report = resolve_briefs(
        briefs=[brief],
        topic_slug="demo",
        repo_root=tmp_path,
        out_manifest_path=out_manifest,
        sources_override=[_EmptySource()],
    )
    assert report.fallback_scenes == [3]
    assert len(report.pending_ai_requests) == 1
    assert (tmp_path / "assets_inbox" / "_pending_ai_requests.json").is_file()
    assert out_manifest.is_file()
    ts_text = out_manifest.read_text(encoding="utf-8")
    assert "SCENE_ASSETS" in ts_text
