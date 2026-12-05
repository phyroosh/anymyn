"""Contextual relevance scoring and technical quality gate for asset candidates."""

from __future__ import annotations

from io import BytesIO
import re
from typing import Iterable
import numpy as np
from PIL import Image
import requests

from .schema import AssetCandidate, LayerBrief, ScoredCandidate

STOP_WORDS = {
    "a", "an", "the", "in", "on", "at", "by", "to", "of", "for", "with", "and",
    "or", "while", "sitting", "looking", "holding", "using", "is", "are", "was",
    "her", "his", "their", "your", "this", "that", "from", "into", "over", "near",
    "photo", "image", "picture", "real", "world", "close", "up",
}

BLOCKED_WATERMARK_DOMAINS = (
    "shutterstock",
    "gettyimages",
    "istockphoto",
    "alamy",
    "123rf",
    "dreamstime",
    "depositphotos",
    "stockphoto",
)

SEMANTIC_SYNONYMS: dict[str, set[str]] = {
    "smartphone": {"phone", "mobile", "iphone", "cellphone", "cell", "handset"},
    "phone": {"smartphone", "mobile", "iphone", "cellphone", "cell"},
    "woman": {"women", "female", "lady", "girl", "person"},
    "women": {"woman", "female", "ladies", "girls", "people"},
    "man": {"men", "male", "guy", "gentleman", "person"},
    "men": {"man", "male", "guys", "people"},
    "person": {"people", "woman", "man", "customer", "human"},
    "coffee": {"cafe", "coffeehouse", "espresso", "latte", "coffeeshop", "barista"},
    "cafe": {"coffee", "coffeehouse", "coffeeshop", "bistro", "bakery", "barista"},
    "car": {"automobile", "vehicle", "sedan", "suv", "coupe", "sports"},
    "building": {"architecture", "skyscraper", "tower", "office", "facade", "house"},
    "house": {"home", "residence", "cottage", "villa", "building"},
    "city": {"urban", "skyline", "downtown", "street", "metropolis"},
    "money": {"cash", "dollar", "currency", "banknote", "bills"},
    "laptop": {"notebook", "macbook", "computer"},
    "watch": {"timepiece", "wristwatch", "chronograph"},
    "sleep": {"bed", "bedroom", "pillow", "alarm", "rest", "moon"},
    "brain": {"mind", "neuroscience", "head", "focus", "thinking"},
    "heart": {"cardiology", "pulse", "heartbeat", "cardio", "stethoscope"},
    "fitness": {"workout", "exercise", "gym", "running", "athlete", "dumbbell"},
    "nutrition": {"food", "diet", "healthy", "meal", "salad", "protein", "fruit"},
    "journal": {"notebook", "diary", "writing", "pen", "planner"},
    "doctor": {"physician", "clinician", "medical", "healthcare", "hospital"},
}


PHRASE_SYNONYMS: dict[str, set[str]] = {
    "coffee shop": {"cafe", "coffeehouse", "coffeeshop", "espresso", "latte", "barista"},
    "ice cream": {"gelato", "cone", "sundae"},
    "sports car": {"supercar", "coupe", "car", "automobile"},
    "credit card": {"card", "visa", "mastercard", "payment"},
    "office building": {"skyscraper", "tower", "office", "architecture"},
}


def tokenize(text: str) -> list[str]:
    """Lowercase alphanumeric tokenization excluding common stop words."""
    raw = re.findall(r"[a-z0-9]+", text.lower())
    return [tok for tok in raw if len(tok) > 1 and tok not in STOP_WORDS]


def expand_token(token: str) -> set[str]:
    """Return token plus light plural/singular and synonym equivalents."""
    forms = {token}
    if token.endswith("s") and len(token) > 3:
        forms.add(token[:-1])
    else:
        forms.add(token + "s")
    if token in SEMANTIC_SYNONYMS:
        forms |= SEMANTIC_SYNONYMS[token]
    return forms


def compute_laplacian_sharpness(image: Image.Image) -> float:
    """Compute normalized Laplacian variance (0.0-1.0) on a resized luminance grid."""
    gray = np.asarray(image.convert("L").resize((256, 256)), dtype=np.float32)
    # 4-neighbor discrete Laplacian kernel
    lap = (
        -4.0 * gray[1:-1, 1:-1]
        + gray[:-2, 1:-1]
        + gray[2:, 1:-1]
        + gray[1:-1, :-2]
        + gray[1:-1, 2:]
    )
    var = float(np.var(lap))
    # Sharp editorial photography typically exceeds 120; very blurry falls < 35
    return float(min(1.0, max(0.0, var / 450.0)))


def fetch_thumbnail_sharpness(
    candidate: AssetCandidate,
    session: requests.Session,
) -> float:
    """Download lightweight thumbnail (or local image) and evaluate visual sharpness."""
    try:
        if candidate.local_path:
            with Image.open(candidate.local_path) as img:
                return compute_laplacian_sharpness(img)
        url = candidate.thumb_url or candidate.image_url
        resp = session.get(url, timeout=8)
        if resp.status_code != 200:
            return 0.5
        with Image.open(BytesIO(resp.content)) as img:
            return compute_laplacian_sharpness(img)
    except Exception:
        return 0.5


def score_aspect_fit(width: int, height: int, preferred_aspect: str) -> tuple[float, str | None]:
    """Evaluate aspect compatibility with Hero Box (900x460) or cutouts."""
    if width <= 0 or height <= 0:
        return 0.0, "missing dimensions"
    ratio = width / height
    if ratio > 3.5 or ratio < 0.28:
        return 0.0, f"extreme aspect ratio ({ratio:.2f})"
    if preferred_aspect == "landscape":
        if ratio >= 1.15:
            return 1.0, None
        if ratio >= 0.85:
            return 0.72, None
        return 0.40, None
    if preferred_aspect == "portrait":
        if ratio <= 0.9:
            return 1.0, None
        if ratio <= 1.2:
            return 0.70, None
        return 0.42, None
    if preferred_aspect == "square":
        dist = abs(1.0 - ratio)
        return max(0.35, 1.0 - dist * 0.6), None
    return 0.90, None


def compute_contextual_relevance(
    candidate: AssetCandidate,
    layer: LayerBrief,
    visual_intent: str,
) -> tuple[float, list[str]]:
    """Score how well candidate metadata aligns with the full scene context."""
    reasons: list[str] = []
    title_text = candidate.title.lower()
    desc_text = candidate.description.lower()
    # Cap long rambling descriptions (e.g., Flickr blogs on Wikimedia Commons)
    capped_desc = desc_text[:220]
    haystack_text = f"{title_text} {capped_desc} {' '.join(candidate.tags)}".lower()
    title_tokens = set(tokenize(title_text))
    haystack_tokens = set(tokenize(haystack_text))

    # Reject obvious non-photographic / negative cues unless specifically requested
    neg_hits = [
        neg
        for neg in layer.negative_keywords
        if neg.lower() in haystack_text
        and neg.lower() not in layer.query.lower()
        and neg.lower() not in visual_intent.lower()
    ]
    if neg_hits:
        reasons.append(f"negative cue penalty: {','.join(neg_hits)}")

    # Build concept units from context_keywords (or fallback to query tokens)
    concept_phrases: list[str] = (
        list(layer.context_keywords) if layer.context_keywords else tokenize(layer.query)
    )
    if layer.specific_entity and layer.specific_entity not in concept_phrases:
        concept_phrases.insert(0, layer.specific_entity)

    matched_concepts = 0
    title_concept_hits = 0
    for phrase in concept_phrases:
        p_norm = phrase.lower().strip()
        if p_norm in PHRASE_SYNONYMS:
            syns = PHRASE_SYNONYMS[p_norm] | set(tokenize(p_norm))
            phrase_hit = bool(syns & haystack_tokens)
            title_hit = bool(syns & title_tokens)
        else:
            p_tokens = tokenize(phrase)
            if not p_tokens:
                continue
            phrase_hit = all(bool(expand_token(pt) & haystack_tokens) for pt in p_tokens)
            title_hit = any(bool(expand_token(pt) & title_tokens) for pt in p_tokens)
        if phrase_hit:
            matched_concepts += 1
        if title_hit:
            title_concept_hits += 1

    total_concepts = max(1, len([p for p in concept_phrases if tokenize(p)]))
    concept_coverage = matched_concepts / total_concepts
    title_coverage = title_concept_hits / total_concepts

    # Guard against off-topic titles whose long description happens to mention keywords
    if (
        title_concept_hits == 0
        and not candidate.extra.get("entity_match")
        and candidate.source not in ("custom_path", "ai_inbox")
    ):
        reasons.append("title lacks primary concept")
        concept_coverage *= 0.35

    # Also measure general intent token coverage
    intent_tokens = set(tokenize(f"{layer.query} {visual_intent}"))
    intent_hits = sum(
        1 for it in intent_tokens if bool(expand_token(it) & haystack_tokens)
    )
    intent_coverage = intent_hits / max(1, len(intent_tokens))

    # Specific named entity bonus (e.g. exact Wikipedia / Wikimedia match)
    entity_bonus = 0.0
    if layer.specific_entity:
        entity_norm = layer.specific_entity.lower()
        if entity_norm in title_text:
            entity_bonus = 0.25
            reasons.append("exact entity title match")
        elif candidate.extra.get("entity_match"):
            entity_bonus = 0.20
            reasons.append("canonical entity match")

    # Provider search-rank prior for modern semantic stock engines (Unsplash/Pexels)
    rank_bonus = 0.0
    if candidate.source in ("unsplash", "pexels") and "search_rank" in candidate.extra:
        rank_idx = int(candidate.extra["search_rank"])
        if matched_concepts > 0 or title_concept_hits > 0:
            rank_bonus = max(0.0, 0.14 * (1.0 - rank_idx / 8.0))

    source_bonus = (
        0.10
        if candidate.source in ("custom_path", "local_library", "local_inbox")
        else 0.08
        if candidate.source in ("unsplash", "pexels")
        else 0.0
    )

    penalty = min(0.45, 0.20 * len(neg_hits))

    score = (
        0.48 * concept_coverage
        + 0.18 * title_coverage
        + 0.22 * intent_coverage
        + entity_bonus
        + rank_bonus
        + source_bonus
        - penalty
    )
    score = max(0.0, min(1.0, score))
    reasons.append(
        f"concepts {matched_concepts}/{total_concepts}, title {title_concept_hits}/{total_concepts}, intent {intent_hits}/{max(1, len(intent_tokens))}"
    )
    return score, reasons


def rank_candidates(
    candidates: Iterable[AssetCandidate],
    layer: LayerBrief,
    visual_intent: str,
    session: requests.Session | None = None,
    check_sharpness: bool = True,
) -> list[ScoredCandidate]:
    """Filter and sort candidates from best contextual/technical match downward."""
    scored: list[ScoredCandidate] = []
    for cand in candidates:
        url_lower = cand.image_url.lower()
        if any(bad in url_lower for bad in BLOCKED_WATERMARK_DOMAINS):
            scored.append(
                ScoredCandidate(
                    candidate=cand,
                    relevance_score=0.0,
                    sharpness_score=0.0,
                    aspect_score=0.0,
                    total_score=0.0,
                    rejected_reason="blocked watermark stock domain",
                )
            )
            continue

        if cand.width < layer.min_width or cand.height < layer.min_height:
            scored.append(
                ScoredCandidate(
                    candidate=cand,
                    relevance_score=0.0,
                    sharpness_score=0.0,
                    aspect_score=0.0,
                    total_score=0.0,
                    rejected_reason=(
                        f"resolution {cand.width}x{cand.height} below "
                        f"{layer.min_width}x{layer.min_height}"
                    ),
                )
            )
            continue

        aspect_score, aspect_reject = score_aspect_fit(
            cand.width, cand.height, layer.preferred_aspect
        )
        if aspect_reject:
            scored.append(
                ScoredCandidate(
                    candidate=cand,
                    relevance_score=0.0,
                    sharpness_score=0.0,
                    aspect_score=0.0,
                    total_score=0.0,
                    rejected_reason=aspect_reject,
                )
            )
            continue

        relevance, reasons = compute_contextual_relevance(cand, layer, visual_intent)

        # Custom local files bypass strict metadata text requirement if explicitly provided
        if cand.source in ("custom_path", "ai_inbox") and relevance < 0.85:
            relevance = max(relevance, 0.90)
            reasons.append("explicit local/AI asset override")

        if relevance < layer.min_relevance:
            scored.append(
                ScoredCandidate(
                    candidate=cand,
                    relevance_score=relevance,
                    sharpness_score=0.0,
                    aspect_score=aspect_score,
                    total_score=0.0,
                    reasons=reasons,
                    rejected_reason=(
                        f"relevance {relevance:.2f} < min {layer.min_relevance:.2f}"
                    ),
                )
            )
            continue

        sharpness = 0.75
        if check_sharpness and session is not None:
            sharpness = fetch_thumbnail_sharpness(cand, session)
        if sharpness < 0.10:
            scored.append(
                ScoredCandidate(
                    candidate=cand,
                    relevance_score=relevance,
                    sharpness_score=sharpness,
                    aspect_score=aspect_score,
                    total_score=0.0,
                    reasons=reasons,
                    rejected_reason=f"blurry image (sharpness {sharpness:.2f})",
                )
            )
            continue

        total = 0.65 * relevance + 0.20 * aspect_score + 0.15 * sharpness
        scored.append(
            ScoredCandidate(
                candidate=cand,
                relevance_score=relevance,
                sharpness_score=sharpness,
                aspect_score=aspect_score,
                total_score=total,
                reasons=reasons,
            )
        )

    scored.sort(key=lambda item: (item.rejected_reason is None, item.total_score), reverse=True)
    return scored
