"""Unsplash API source adapter for high-resolution contextual real-world photography."""

from __future__ import annotations

import os
import requests

from ..env_loader import has_env_key
from ..schema import AssetCandidate, LayerBrief
from .base import AssetSource, create_http_session


class UnsplashSource(AssetSource):
    """Searches Unsplash using UNSPLASH_ACCESS_KEY from environment / .env."""

    name = "unsplash"

    def __init__(self, session: requests.Session | None = None) -> None:
        self.session = session or create_http_session()

    def is_available(self) -> bool:
        return has_env_key("UNSPLASH_ACCESS_KEY")

    def search(
        self,
        layer: LayerBrief,
        visual_intent: str,
        limit: int = 8,
    ) -> list[AssetCandidate]:
        access_key = os.getenv("UNSPLASH_ACCESS_KEY", "").strip()
        if not access_key:
            return []

        orientation_map = {
            "landscape": "landscape",
            "portrait": "portrait",
            "square": "squarish",
            "any": None,
        }
        orientation = orientation_map.get(layer.preferred_aspect)

        query = layer.specific_entity or layer.query
        params: dict[str, str | int] = {
            "query": query,
            "per_page": min(max(limit, 5), 20),
            "content_filter": "high",
        }
        if orientation:
            params["orientation"] = orientation

        try:
            resp = self.session.get(
                "https://api.unsplash.com/search/photos",
                params=params,
                headers={
                    "Authorization": f"Client-ID {access_key}",
                    "Accept-Version": "v1",
                },
                timeout=12,
            )
            if resp.status_code != 200:
                return []
            data = resp.json()
        except Exception:
            return []

        candidates: list[AssetCandidate] = []
        for idx, item in enumerate(data.get("results", [])):
            urls = item.get("urls") or {}
            img_url = urls.get("regular") or urls.get("full")
            thumb_url = urls.get("small") or urls.get("thumb")
            if not img_url:
                continue
            width = int(item.get("width") or 0)
            height = int(item.get("height") or 0)
            user = item.get("user") or {}
            author = str(user.get("name") or "Unsplash Photographer")
            alt = str(item.get("alt_description") or "")
            desc = str(item.get("description") or alt)
            tags = [str(t.get("title", "")) for t in item.get("tags", []) if t.get("title")]
            if not tags and alt:
                tags = [w.strip(",.") for w in alt.split() if len(w) > 2]
            links = item.get("links") or {}
            candidates.append(
                AssetCandidate(
                    candidate_id=f"unsplash_{item.get('id', '')}",
                    source=self.name,
                    title=alt or desc or query,
                    description=desc,
                    tags=tags,
                    image_url=img_url,
                    thumb_url=thumb_url,
                    width=width,
                    height=height,
                    license_name="Unsplash License",
                    attribution=f"Photo by {author} on Unsplash",
                    author=author,
                    download_ping_url=links.get("download_location"),
                    extra={
                        "html_url": links.get("html"),
                        "color": item.get("color"),
                        "search_rank": idx,
                    },
                )
            )
        return candidates[:limit]
