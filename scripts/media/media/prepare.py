"""Offline asset download, cutout extraction, defringing, and depth-plate preparation."""

from __future__ import annotations

import hashlib
from pathlib import Path
import shutil
from typing import Any
import numpy as np
from PIL import Image, ImageFilter
import requests

from .schema import AssetCandidate, LayerBrief, PreparedAsset, ScoredCandidate
from .sources.base import create_http_session

_REMBG_SESSIONS: dict[str, Any] = {}


def get_rembg_session(model_name: str = "isnet-general-use") -> Any:
    """Lazy-load and cache a rembg ONNX session across layers."""
    if model_name not in _REMBG_SESSIONS:
        from rembg import new_session

        _REMBG_SESSIONS[model_name] = new_session(model_name)
    return _REMBG_SESSIONS[model_name]


def download_or_copy_source(
    candidate: AssetCandidate,
    cache_dir: Path,
    dest_dir: Path,
    asset_id: str,
    session: requests.Session,
) -> Path:
    """Fetch remote candidate (with content-cache) or copy local file into topic folder."""
    cache_dir.mkdir(parents=True, exist_ok=True)
    dest_dir.mkdir(parents=True, exist_ok=True)

    if candidate.local_path:
        src_path = Path(candidate.local_path)
        ext = src_path.suffix.lower() or ".png"
        out_path = dest_dir / f"{asset_id}_orig{ext}"
        shutil.copy2(src_path, out_path)
        return out_path

    url_hash = hashlib.sha1(candidate.image_url.encode("utf-8")).hexdigest()[:16]
    cached_matches = list(cache_dir.glob(f"{url_hash}.*"))
    if cached_matches:
        cached = cached_matches[0]
        out_path = dest_dir / f"{asset_id}_orig{cached.suffix}"
        shutil.copy2(cached, out_path)
        return out_path

    resp = session.get(candidate.image_url, timeout=30)
    resp.raise_for_status()
    content_type = resp.headers.get("Content-Type", "").lower()
    ext = ".jpg"
    if "png" in content_type or candidate.image_url.lower().endswith(".png"):
        ext = ".png"
    elif "webp" in content_type or candidate.image_url.lower().endswith(".webp"):
        ext = ".webp"

    cached_path = cache_dir / f"{url_hash}{ext}"
    cached_path.write_bytes(resp.content)

    # Ping Unsplash download telemetry endpoint as required by Unsplash API terms
    if candidate.download_ping_url and candidate.source == "unsplash":
        try:
            import os

            ak = os.getenv("UNSPLASH_ACCESS_KEY", "").strip()
            if ak:
                session.get(
                    candidate.download_ping_url,
                    headers={"Authorization": f"Client-ID {ak}"},
                    timeout=5,
                )
        except Exception:
            pass

    out_path = dest_dir / f"{asset_id}_orig{ext}"
    shutil.copy2(cached_path, out_path)
    return out_path


def resize_max_edge(img: Image.Image, max_edge: int = 1600) -> Image.Image:
    """Downscale huge photos to crisp 1080p-ready dimensions while preserving aspect."""
    w, h = img.size
    if max(w, h) <= max_edge:
        return img
    scale = max_edge / float(max(w, h))
    return img.resize(
        (max(1, int(round(w * scale))), max(1, int(round(h * scale)))),
        Image.Resampling.LANCZOS,
    )


def compute_color_stats(img: Image.Image) -> tuple[str, float, float, float]:
    """Compute dominant hex, mean BT.709 luminance, and alpha-weighted focus center."""
    rgba = img.convert("RGBA")
    arr = np.asarray(rgba, dtype=np.float32)
    alpha = arr[:, :, 3] / 255.0
    mask = alpha > 0.25
    if not np.any(mask):
        mask = np.ones(alpha.shape, dtype=bool)

    rgb_fg = arr[:, :, :3][mask]
    median_rgb = np.median(rgb_fg, axis=0).astype(int)
    dom_hex = f"#{median_rgb[0]:02x}{median_rgb[1]:02x}{median_rgb[2]:02x}"

    lum = (
        0.2126 * rgb_fg[:, 0] + 0.7152 * rgb_fg[:, 1] + 0.0722 * rgb_fg[:, 2]
    ) / 255.0
    mean_lum = float(np.mean(lum))

    ys, xs = np.where(mask)
    h, w = alpha.shape
    focus_x = float(np.mean(xs) / max(1, w))
    # Bias slightly upward (upper-third) for subjects so callouts land near faces/tops
    focus_y = float(np.percentile(ys, 35) / max(1, h))
    return dom_hex, mean_lum, focus_x, focus_y


def create_clean_cutout(
    src_image: Image.Image,
    out_cutout_path: Path,
    model_name: str = "isnet-general-use",
) -> tuple[int, int] | None:
    """Run background removal, tight-crop alpha bounds, and feather edges to remove halos."""
    from rembg import remove

    work = resize_max_edge(src_image.convert("RGB"), max_edge=1400)
    # If source already has meaningful transparency, preserve it directly!
    if src_image.mode in ("RGBA", "LA") or (
        src_image.mode == "P" and "transparency" in src_image.info
    ):
        rgba_src = resize_max_edge(src_image.convert("RGBA"), max_edge=1400)
        alpha_arr = np.asarray(rgba_src)[:, :, 3]
        transparent_ratio = float(np.mean(alpha_arr < 32))
        if transparent_ratio > 0.08:
            cutout = rgba_src
        else:
            rembg_session = get_rembg_session(model_name)
            cutout = remove(work, session=rembg_session, post_process_mask=True)
    else:
        rembg_session = get_rembg_session(model_name)
        cutout = remove(work, session=rembg_session, post_process_mask=True)

    rgba = cutout.convert("RGBA")
    arr = np.asarray(rgba, dtype=np.uint8).copy()
    alpha = arr[:, :, 3]

    # Strip faint translucent background haze/ghosts (< 42 alpha) before tight crop
    alpha[alpha < 42] = 0
    arr[:, :, 3] = alpha
    rgba = Image.fromarray(arr, mode="RGBA")

    # Sanity check: ensure foreground occupies reasonable area (not empty or 100% solid)
    fg_ratio = float(np.mean(alpha > 40))
    if fg_ratio < 0.03:
        return None

    # Tightly crop to non-transparent subject bounding box + 10px margin
    ys, xs = np.where(alpha > 20)
    if len(xs) == 0 or len(ys) == 0:
        return None
    h, w = alpha.shape
    pad = 10
    x0 = max(0, int(xs.min()) - pad)
    y0 = max(0, int(ys.min()) - pad)
    x1 = min(w, int(xs.max()) + pad + 1)
    y1 = min(h, int(ys.max()) + pad + 1)

    cropped = rgba.crop((x0, y0, x1, y1))

    # Gentle 0.8px alpha feather + erode outer 1px white fringe for dark-canvas cleanliness
    r, g, b, a = cropped.split()
    eroded_a = a.filter(ImageFilter.MinFilter(3))
    blended_a = Image.blend(a, eroded_a, alpha=0.35).filter(
        ImageFilter.GaussianBlur(radius=0.7)
    )
    clean_rgba = Image.merge("RGBA", (r, g, b, blended_a))
    clean_rgba.save(out_cutout_path, format="PNG", optimize=True)
    return clean_rgba.size


def create_blurred_plate(
    src_image: Image.Image,
    out_plate_path: Path,
    blur_radius: float = 12.0,
) -> None:
    """Create a pre-softened background depth plate for fast parallax rendering."""
    plate = resize_max_edge(src_image.convert("RGB"), max_edge=1280)
    blurred = plate.filter(ImageFilter.GaussianBlur(radius=blur_radius))
    blurred.save(out_plate_path, format="JPEG", quality=86, optimize=True)


def prepare_asset(
    scored: ScoredCandidate,
    layer: LayerBrief,
    scene_id: int,
    asset_id: str,
    topic_slug: str,
    repo_root: Path,
    rembg_model: str = "isnet-general-use",
    session: requests.Session | None = None,
) -> PreparedAsset:
    """Download, optimize, extract cutout/depth-plate, and emit asset telemetry."""
    sess = session or create_http_session()
    public_dir = repo_root / "public"
    cache_dir = public_dir / "assets" / ".cache"
    dest_dir = public_dir / "assets" / topic_slug

    raw_path = download_or_copy_source(
        candidate=scored.candidate,
        cache_dir=cache_dir,
        dest_dir=dest_dir,
        asset_id=asset_id,
        session=sess,
    )

    with Image.open(raw_path) as img:
        optimized = resize_max_edge(img, max_edge=1600)
        # Save clean web-ready original (preserving alpha if PNG, JPEG otherwise)
        has_alpha = optimized.mode in ("RGBA", "LA")
        clean_ext = ".png" if has_alpha else ".jpg"
        clean_orig_path = dest_dir / f"{asset_id}{clean_ext}"
        if has_alpha:
            optimized.save(clean_orig_path, format="PNG", optimize=True)
        else:
            optimized.convert("RGB").save(clean_orig_path, format="JPEG", quality=90, optimize=True)
        orig_w, orig_h = optimized.size

        # Clean up temporary *_orig file if filename differs
        if raw_path != clean_orig_path and raw_path.exists():
            raw_path.unlink()

        cutout_rel: str | None = None
        cutout_w: int | None = None
        cutout_h: int | None = None
        stats_source_img = optimized

        if layer.needs_cutout:
            cutout_path = dest_dir / f"{asset_id}_cutout.png"
            dims = create_clean_cutout(optimized, cutout_path, model_name=rembg_model)
            if dims is not None:
                cutout_w, cutout_h = dims
                cutout_rel = str(cutout_path.relative_to(public_dir)).replace("\\", "/")
                with Image.open(cutout_path) as c_img:
                    stats_source_img = c_img.copy()

        blurred_rel: str | None = None
        if layer.role == "environment_plate":
            blur_path = dest_dir / f"{asset_id}_blur.jpg"
            create_blurred_plate(optimized, blur_path)
            blurred_rel = str(blur_path.relative_to(public_dir)).replace("\\", "/")

        dom_hex, mean_lum, focus_x, focus_y = compute_color_stats(stats_source_img)

    orig_rel = str(clean_orig_path.relative_to(public_dir)).replace("\\", "/")

    return PreparedAsset(
        asset_id=asset_id,
        scene_id=scene_id,
        role=layer.role,
        source=scored.candidate.source,
        license_name=scored.candidate.license_name,
        attribution=scored.candidate.attribution,
        original_path=orig_rel,
        cutout_path=cutout_rel,
        blurred_plate_path=blurred_rel,
        width=orig_w,
        height=orig_h,
        cutout_width=cutout_w,
        cutout_height=cutout_h,
        dominant_hex=dom_hex,
        mean_luminance=mean_lum,
        relevance_score=round(scored.relevance_score, 3),
        sharpness_score=round(scored.sharpness_score, 3),
        focus_x=round(focus_x, 3),
        focus_y=round(focus_y, 3),
        is_ai_generated=scored.candidate.is_ai_generated,
        callouts=layer.callouts,
    )
