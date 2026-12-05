"""Optional Pexels API source adapter (activated if PEXELS_API_KEY is configured)."""

from __future__ import annotations

import os
import requests

from ..env_loader import has_env_key
from ..schema import AssetCandidate, LayerBrief
from .base import AssetSource, create_http_session


class PexelsSource(AssetSource):
    """Searches Pexels stock photography when PEXELS_API_KEY is available."""

    name = "pexels"

    def __init__(self, session: requests.Session | None = None) -> None:
        self.session = session or create_http_session()

    def is_available(self) -> bool:
        return has_env_key("PEXELS_API_KEY")

    def search(
        self,
        layer: LayerBrief,
        visual_intent: str,
        limit: int = 8,
    ) -> list[AssetCandidate]:
        api_key = os.getenv("PEXELS_API_KEY", "").strip()
        if not api_key:
            return []

        orientation_map = {
            "landscape": "landscape",
            "portrait": "portrait",
            "square": "square",
            "any": "",
        }
        orientation = orientation_map.get(layer.preferred_aspect, "")
        query = layer.specific_entity or layer.query
        params: dict[str, str | int] = {"query": query, "per_page": min(max(limit, 5), 20)}
        if orientation:
            params["orientation"] = orientation

        try:
            resp = self.session.get(
                "https://api.pexels.com/v1/search",
                params=params,
                headers={"Authorization": api_key},
                timeout=12,
            )
            if resp.status_code != 200:
                return []
            data = resp.json()
        except Exception:
            return []

        candidates: list[AssetCandidate] = []
        for photo in data.get("photos", []):
            src = photo.get("src") or {}
            img_url = src.get("large2x") or src.get("large") or src.get("original")
            thumb_url = src.get("medium") or src.get("small")
            if not img_url:
                continue
            alt = str(photo.get("alt") or query)
            author = str(photo.get("photographer") or "Pexels Photographer")
            candidates.append(
                AssetCandidate(
                    candidate_id=f"pexels_{photo.get('id', '')}",
                    source=self.name,
                    title=alt,
                    description=alt,
                    tags=[w.strip(",.") for w in alt.split() if len(w) > 2],
                    image_url=img_url,
                    thumb_url=thumb_url,
                    width=int(photo.get("width") or 0),
                    height=int(photo.get("height") or 0),
                    license_name="Pexels License",
                    attribution=f"Photo by {author} on Pexels",
                    author=author,
                    extra={"html_url": photo.get("url")},
                )
            )
        return candidates[:limit]
