"""Typed schemas for scene visual briefs, asset candidates, and prepared assets."""

from __future__ import annotations

from dataclasses import asdict, dataclass, field
from typing import Any, Literal

EntityType = Literal[
    "person",
    "object",
    "product",
    "location",
    "brand",
    "scene",
    "abstract",
]

CompositionMode = Literal[
    "parallax_composite",
    "hero_cutout",
    "masked_card",
    "split_compare",
    "hybrid_photo_svg",
    "pure_svg",
]

LayerRole = Literal["subject_cutout", "environment_plate", "supporting_prop"]
LuminanceType = Literal["dark", "light", "accent"]
PreferredAspect = Literal["landscape", "square", "portrait", "any"]


@dataclass
class CalloutDraft:
    """Draft annotation targeting a region inside a scene visual."""

    id: str
    label: str
    sublabel: str | None = None
    trigger_word: str | None = None
    trigger_frame_offset: int = 12
    anchor_x: float = 0.5
    anchor_y: float = 0.45
    dx: int = 160
    dy: int = -70
    accent_color: str | None = None


@dataclass
class LayerBrief:
    """Visual requirement for one compositing layer inside a scene."""

    role: LayerRole
    entity_type: EntityType
    query: str
    specific_entity: str | None = None
    context_keywords: list[str] = field(default_factory=list)
    negative_keywords: list[str] = field(
        default_factory=lambda: [
            "illustration",
            "vector",
            "cartoon",
            "clipart",
            "3d render",
            "drawing",
            "sketch",
            "icon",
            "logo",
            "text overlay",
            "watermark",
        ]
    )
    needs_cutout: bool = False
    allow_ai_fallback: bool = True
    prefer_ai: bool = False
    ai_prompt: str | None = None
    preferred_aspect: PreferredAspect = "landscape"
    min_width: int = 800
    min_height: int = 450
    min_relevance: float = 0.52
    custom_asset_path: str | None = None
    callouts: list[CalloutDraft] = field(default_factory=list)

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> LayerBrief:
        callouts = [CalloutDraft(**c) for c in data.get("callouts", [])]
        kwargs = {k: v for k, v in data.items() if k != "callouts"}
        return cls(callouts=callouts, **kwargs)


@dataclass
class SceneVisualBrief:
    """Full contextual visual brief for one video scene."""

    scene_id: int
    slug: str
    narration: str
    visual_intent: str
    luminance: LuminanceType = "dark"
    composition_mode: CompositionMode = "hero_cutout"
    layers: list[LayerBrief] = field(default_factory=list)
    fallback_mode: Literal["pure_svg"] = "pure_svg"

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> SceneVisualBrief:
        layers = [LayerBrief.from_dict(l) for l in data.get("layers", [])]
        kwargs = {k: v for k, v in data.items() if k != "layers"}
        return cls(layers=layers, **kwargs)

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass
class AssetCandidate:
    """Raw search candidate returned by a source adapter prior to vetting."""

    candidate_id: str
    source: str
    title: str
    description: str
    tags: list[str]
    image_url: str
    thumb_url: str | None
    width: int
    height: int
    license_name: str
    attribution: str
    author: str = ""
    is_ai_generated: bool = False
    local_path: str | None = None
    download_ping_url: str | None = None
    extra: dict[str, Any] = field(default_factory=dict)


@dataclass
class ScoredCandidate:
    """Candidate paired with contextual relevance and technical quality metrics."""

    candidate: AssetCandidate
    relevance_score: float
    sharpness_score: float
    aspect_score: float
    total_score: float
    reasons: list[str] = field(default_factory=list)
    rejected_reason: str | None = None


@dataclass
class PreparedAsset:
    """Fully processed local asset ready for deterministic Remotion rendering."""

    asset_id: str
    scene_id: int
    role: LayerRole
    source: str
    license_name: str
    attribution: str
    original_path: str
    cutout_path: str | None
    blurred_plate_path: str | None
    width: int
    height: int
    cutout_width: int | None
    cutout_height: int | None
    dominant_hex: str
    mean_luminance: float
    relevance_score: float
    sharpness_score: float
    focus_x: float
    focus_y: float
    is_ai_generated: bool = False
    callouts: list[CalloutDraft] = field(default_factory=list)

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass
class PendingAIRequest:
    """Deferred AI image generation request when external image API keys are absent."""

    asset_id: str
    scene_id: int
    slug: str
    role: LayerRole
    prompt: str
    preferred_aspect: PreferredAspect
    needs_cutout: bool
    target_inbox_path: str
