"""Openverse Creative Commons photography adapter (zero API key required)."""

from __future__ import annotations

import requests

from ..schema import AssetCandidate, LayerBrief
from .base import AssetSource, create_http_session


class OpenverseSource(AssetSource):
    """Searches Openverse CC0/CC-BY/Public Domain images."""

    name = "openverse"

    def __init__(self, session: requests.Session | None = None) -> None:
        self.session = session or create_http_session()

    def is_available(self) -> bool:
        return True

    def search(
        self,
        layer: LayerBrief,
        visual_intent: str,
        limit: int = 8,
    ) -> list[AssetCandidate]:
        query = layer.specific_entity or layer.query
        params = {
            "q": query,
            "page_size": min(max(limit, 5), 20),
            "mature": "false",
            "category": "photograph",
        }
        try:
            resp = self.session.get(
                "https://api.openverse.org/v1/images/",
                params=params,
                timeout=12,
            )
            if resp.status_code != 200:
                return []
            data = resp.json()
        except Exception:
            return []

        candidates: list[AssetCandidate] = []
        for item in data.get("results", []):
            img_url = item.get("url")
            if not img_url or str(img_url).lower().endswith(".svg"):
                continue
            width = int(item.get("width") or 0)
            height = int(item.get("height") or 0)
            if width and height and (width < 500 or height < 350):
                continue
            tags = [str(t.get("name", "")) for t in item.get("tags", []) if t.get("name")]
            author = str(item.get("creator") or "Openverse Contributor")
            lic = str(item.get("license") or "CC").upper()
            candidates.append(
                AssetCandidate(
                    candidate_id=f"openverse_{item.get('id', '')}",
                    source=self.name,
                    title=str(item.get("title") or query),
                    description=str(item.get("title") or ""),
                    tags=tags,
                    image_url=img_url,
                    thumb_url=item.get("thumbnail"),
                    width=width,
                    height=height,
                    license_name=lic,
                    attribution=f"{author} ({lic})",
                    author=author,
                )
            )
        return candidates[:limit]
