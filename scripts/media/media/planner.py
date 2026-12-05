"""Contextual narration-to-SceneVisualBrief planner."""

from __future__ import annotations

import json
import os
import re
from typing import Any
import requests

from .env_loader import has_env_key
from .schema import (
    CalloutDraft,
    CompositionMode,
    EntityType,
    LayerBrief,
    LuminanceType,
    SceneVisualBrief,
)

# Concrete subject patterns (heuristic fallback when no LLM API key is active)
SETTING_PHRASES = (
    "coffee shop", "cafe", "office", "city street", "street", "highway",
    "airport", "hospital", "classroom", "kitchen", "living room", "park",
    "beach", "mountain", "supermarket", "grocery store", "bank", "studio",
)

SUBJECT_CATEGORIES: list[tuple[tuple[str, ...], EntityType, bool]] = [
    (("woman", "girl", "lady", "mother", "female"), "person", True),
    (("man", "guy", "father", "male", "doctor", "chef", "engineer"), "person", True),
    (("person", "people", "investor", "student", "worker"), "person", True),
    (("smartphone", "iphone", "phone", "laptop", "camera", "watch", "headphones"), "product", True),
    (("car", "sedan", "suv", "truck", "bicycle", "airplane", "train"), "object", True),
    (("coffee", "espresso", "mug", "wallet", "credit card", "cash", "house", "home"), "object", True),
    (("building", "skyscraper", "tower", "office building", "bridge", "museum"), "location", False),
]

ABSTRACT_CUES = (
    "percent", "1%", "0.03%", "compound", "math", "formula", "equation",
    "average", "statistics", "ratio", "rule", "theory", "trap", "secret",
    "here is", "look at the numbers", "on paper", "forever", "never grow",
)


def _detect_named_entities(text: str) -> list[str]:
    """Find capitalized multi-word or distinctive proper nouns mid-sentence."""
    # Strip sentence-initial word capitalization heuristics where ambiguous
    candidates = re.findall(r"\b([A-Z][a-zA-Z0-9.-]+(?:\s+[A-Z][a-zA-Z0-9.-]+){0,3})\b", text)
    stop_caps = {"The", "This", "That", "Here", "Look", "Same", "When", "While", "Inside", "Every", "Put", "Check", "Keep", "Over", "Your", "You"}
    cleaned: list[str] = []
    for cand in candidates:
        first = cand.split()[0]
        if first in stop_caps and len(cand.split()) == 1:
            continue
        if len(cand) >= 3 and cand not in cleaned:
            cleaned.append(cand)
    return cleaned


def plan_scene_heuristic(
    scene_id: int,
    slug: str,
    narration: str,
    luminance: LuminanceType = "dark",
) -> SceneVisualBrief:
    """Derive a contextual SceneVisualBrief from narration without external APIs."""
    lower = narration.lower()

    # Detect setting / environment if mentioned (e.g. "in a coffee shop")
    setting_found = next((s for s in SETTING_PHRASES if s in lower), None)

    # Detect concrete primary subjects
    subjects_found: list[tuple[str, EntityType, bool]] = []
    for keywords, ent_type, needs_cutout in SUBJECT_CATEGORIES:
        for kw in keywords:
            if re.search(rf"\b{re.escape(kw)}\b", lower):
                subjects_found.append((kw, ent_type, needs_cutout))
                break

    named_entities = _detect_named_entities(narration)

    # If sentence has concrete scene/setting + person/object -> contextual parallax composite
    if subjects_found and setting_found:
        subj_words = [s[0] for s in subjects_found[:2]]
        combined_query = " ".join([*subj_words, setting_found])
        primary_type = subjects_found[0][1]
        layers = [
            LayerBrief(
                role="environment_plate",
                entity_type="scene",
                query=f"{setting_found} interior",
                context_keywords=[setting_found],
                needs_cutout=False,
                preferred_aspect="landscape",
            ),
            LayerBrief(
                role="subject_cutout",
                entity_type=primary_type,
                query=combined_query,
                context_keywords=subj_words,
                needs_cutout=True,
                preferred_aspect="landscape",
                min_width=600,
                min_height=450,
                callouts=[
                    CalloutDraft(
                        id=f"s{scene_id}_focus",
                        label=subj_words[-1].upper(),
                        trigger_word=subj_words[-1],
                        trigger_frame_offset=18,
                    )
                ],
            ),
        ]
        return SceneVisualBrief(
            scene_id=scene_id,
            slug=slug,
            narration=narration,
            visual_intent=narration,
            luminance=luminance,
            composition_mode="parallax_composite",
            layers=layers,
        )

    # Named entity (landmark, brand, specific person, specific product)
    if named_entities:
        entity = named_entities[0]
        ent_type: EntityType = "location" if any(w in lower for w in ("tower", "city", "bridge", "building", "park")) else "product"
        needs_cutout = ent_type in ("product", "object", "person")
        mode: CompositionMode = "hero_cutout" if needs_cutout else "masked_card"
        return SceneVisualBrief(
            scene_id=scene_id,
            slug=slug,
            narration=narration,
            visual_intent=narration,
            luminance=luminance,
            composition_mode=mode,
            layers=[
                LayerBrief(
                    role="subject_cutout" if needs_cutout else "environment_plate",
                    entity_type=ent_type,
                    query=entity,
                    specific_entity=entity,
                    context_keywords=[entity],
                    needs_cutout=needs_cutout,
                    preferred_aspect="square" if needs_cutout else "landscape",
                    min_width=600 if needs_cutout else 800,
                    min_height=450,
                )
            ],
        )

    # Single concrete object / person
    if subjects_found:
        kw, ent_type, needs_cutout = subjects_found[0]
        extra_kws = [s[0] for s in subjects_found[:3]]
        query = " ".join(extra_kws)
        mode = "hero_cutout" if needs_cutout else "masked_card"
        return SceneVisualBrief(
            scene_id=scene_id,
            slug=slug,
            narration=narration,
            visual_intent=narration,
            luminance=luminance,
            composition_mode=mode,
            layers=[
                LayerBrief(
                    role="subject_cutout" if needs_cutout else "environment_plate",
                    entity_type=ent_type,
                    query=query,
                    context_keywords=extra_kws,
                    needs_cutout=needs_cutout,
                    preferred_aspect="square" if needs_cutout else "landscape",
                    min_width=600 if needs_cutout else 800,
                    min_height=450,
                )
            ],
        )

    # Abstract concept or transition -> pure SVG motion graphics
    return SceneVisualBrief(
        scene_id=scene_id,
        slug=slug,
        narration=narration,
        visual_intent=narration,
        luminance=luminance,
        composition_mode="pure_svg",
        layers=[],
    )


def plan_scenes_with_gemini(scenes: list[dict[str, Any]]) -> list[SceneVisualBrief] | None:
    """Optional LLM visual planner using GEMINI_API_KEY when configured."""
    if not has_env_key("GEMINI_API_KEY"):
        return None
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    prompt = (
        "You are a senior motion graphics director designing visual briefs for a 9:16 video. "
        "For each scene, decide whether it should use real-world photography/cutouts or stay pure_svg "
        "(use pure_svg for pure numbers, math formulas, abstract concepts, or fast rhetorical transitions). "
        "For concrete scenes, describe the holistic visual_intent and layers (environment_plate and/or subject_cutout). "
        "Return ONLY valid JSON array matching schema: "
        "[{scene_id, slug, narration, visual_intent, luminance, composition_mode, layers:[{role, entity_type, query, specific_entity, context_keywords, needs_cutout, preferred_aspect}]}].\n"
        f"Scenes: {json.dumps(scenes)}"
    )
    url = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        f"gemini-2.5-flash:generateContent?key={api_key}"
    )
    try:
        resp = requests.post(
            url,
            json={
                "contents": [{"parts": [{"text": prompt}]}],
                "generationConfig": {"responseMimeType": "application/json"},
            },
            timeout=30,
        )
        if resp.status_code != 200:
            return None
        text = resp.json()["candidates"][0]["content"]["parts"][0]["text"]
        parsed = json.loads(text)
        return [SceneVisualBrief.from_dict(item) for item in parsed]
    except Exception:
        return None


def plan_scenes(scenes: list[dict[str, Any]], use_llm: bool = True) -> list[SceneVisualBrief]:
    """Plan contextual visual briefs for a list of scene specs."""
    if use_llm:
        llm_result = plan_scenes_with_gemini(scenes)
        if llm_result:
            return llm_result

    briefs: list[SceneVisualBrief] = []
    for idx, scene in enumerate(scenes, start=1):
        briefs.append(
            plan_scene_heuristic(
                scene_id=int(scene.get("scene_id", idx)),
                slug=str(scene.get("slug", f"scene-{idx:02d}")),
                narration=str(scene.get("narration", "")),
                luminance=scene.get("luminance", "dark"),
            )
        )
    return briefs
