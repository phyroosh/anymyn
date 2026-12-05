"""Wikipedia & Wikimedia Commons source adapter (zero API key, ideal for named entities)."""

from __future__ import annotations

from urllib.parse import quote
import requests

from ..schema import AssetCandidate, LayerBrief
from .base import AssetSource, create_http_session, strip_html

ALLOWED_MIMES = {"image/jpeg", "image/png", "image/webp"}
BLOCKED_TITLE_TERMS = ("icon", "flag_of", "map_of", "coat_of_arms", "locator", "diagram")


class WikimediaSource(AssetSource):
    """Resolves real-world photography from Wikipedia PageImages and Wikimedia Commons."""

    name = "wikimedia"

    def __init__(self, session: requests.Session | None = None) -> None:
        self.session = session or create_http_session()

    def is_available(self) -> bool:
        return True

    def _search_wikipedia_entity(self, entity: str) -> list[AssetCandidate]:
        candidates: list[AssetCandidate] = []
        # 1. Exact/near summary lookup
        try:
            url = f"https://en.wikipedia.org/api/rest_v1/page/summary/{quote(entity)}"
            resp = self.session.get(url, timeout=10)
            if resp.status_code == 200:
                data = resp.json()
                orig = data.get("originalimage") or {}
                thumb = data.get("thumbnail") or {}
                img_url = orig.get("source")
                width = int(orig.get("width") or 0)
                height = int(orig.get("height") or 0)
                if img_url and width >= 500 and height >= 350 and not img_url.lower().endswith(".svg"):
                    title = data.get("title", entity)
                    desc = data.get("description", "") or data.get("extract", "")
                    candidates.append(
                        AssetCandidate(
                            candidate_id=f"wiki_{data.get('pageid', entity)}",
                            source=self.name,
                            title=title,
                            description=strip_html(desc),
                            tags=[entity, title],
                            image_url=img_url,
                            thumb_url=thumb.get("source"),
                            width=width,
                            height=height,
                            license_name="Wikimedia / Wikipedia",
                            attribution=f"Wikipedia ({title})",
                            extra={"entity_match": True},
                        )
                    )
        except Exception:
            pass

        # 2. Search API fallback for alternate spellings / page titles
        if not candidates:
            try:
                params = {
                    "action": "query",
                    "generator": "search",
                    "gsrsearch": entity,
                    "gsrlimit": 4,
                    "prop": "pageimages|description",
                    "piprop": "original|thumbnail",
                    "pithumbsize": 800,
                    "format": "json",
                }
                resp = self.session.get(
                    "https://en.wikipedia.org/w/api.php",
                    params=params,
                    timeout=10,
                )
                if resp.status_code == 200:
                    pages = (resp.json().get("query") or {}).get("pages") or {}
                    for page in pages.values():
                        orig = page.get("original") or {}
                        thumb = page.get("thumbnail") or {}
                        img_url = orig.get("source")
                        width = int(orig.get("width") or 0)
                        height = int(orig.get("height") or 0)
                        if (
                            img_url
                            and width >= 500
                            and height >= 350
                            and not img_url.lower().endswith(".svg")
                        ):
                            title = page.get("title", entity)
                            candidates.append(
                                AssetCandidate(
                                    candidate_id=f"wiki_{page.get('pageid', title)}",
                                    source=self.name,
                                    title=title,
                                    description=str(page.get("description", "")),
                                    tags=[entity, title],
                                    image_url=img_url,
                                    thumb_url=thumb.get("source"),
                                    width=width,
                                    height=height,
                                    license_name="Wikimedia / Wikipedia",
                                    attribution=f"Wikipedia ({title})",
                                    extra={"entity_match": True},
                                )
                            )
            except Exception:
                pass
        return candidates

    def _search_commons(self, query: str, limit: int) -> list[AssetCandidate]:
        candidates: list[AssetCandidate] = []
        try:
            params = {
                "action": "query",
                "generator": "search",
                "gsrnamespace": 6,  # File: namespace
                "gsrsearch": f"{query} filetype:bitmap",
                "gsrlimit": max(limit, 8),
                "prop": "imageinfo",
                "iiprop": "url|size|mime|extmetadata",
                "iiurlwidth": 800,
                "format": "json",
            }
            resp = self.session.get(
                "https://commons.wikimedia.org/w/api.php",
                params=params,
                timeout=12,
            )
            if resp.status_code != 200:
                return candidates
            pages = (resp.json().get("query") or {}).get("pages") or {}
            for page in pages.values():
                infos = page.get("imageinfo") or []
                if not infos:
                    continue
                info = infos[0]
                mime = str(info.get("mime", "")).lower()
                if mime not in ALLOWED_MIMES:
                    continue
                raw_title = str(page.get("title", "")).replace("File:", "")
                lowered = raw_title.lower().replace(" ", "_")
                if any(term in lowered for term in BLOCKED_TITLE_TERMS):
                    continue
                width = int(info.get("width") or 0)
                height = int(info.get("height") or 0)
                if width < 600 or height < 400:
                    continue
                ext = info.get("extmetadata") or {}
                desc = strip_html((ext.get("ImageDescription") or {}).get("value"))
                obj_name = strip_html((ext.get("ObjectName") or {}).get("value"))
                lic = strip_html((ext.get("LicenseShortName") or {}).get("value")) or "Wikimedia Commons"
                artist = strip_html((ext.get("Artist") or {}).get("value")) or "Wikimedia Contributor"
                # Filter restrictive non-commercial/unknown licenses if clearly marked copyrighted
                if "fair use" in lic.lower() or "copyrighted" in lic.lower():
                    continue
                categories = strip_html((ext.get("Categories") or {}).get("value"))
                tags = [t.strip() for t in categories.split("|") if t.strip()]
                # Request a reasonably sized delivery URL if original is massive (>3000px)
                img_url = info.get("url")
                thumb_url = info.get("thumburl")
                if width > 2400 and thumb_url:
                    # Commons thumburl at 1200-1600px avoids giant 20MB downloads
                    img_url = thumb_url
                    thumb_w = int(info.get("thumbwidth") or width)
                    thumb_h = int(info.get("thumbheight") or height)
                    width, height = thumb_w, thumb_h
                candidates.append(
                    AssetCandidate(
                        candidate_id=f"commons_{page.get('pageid', raw_title)}",
                        source=self.name,
                        title=obj_name or raw_title,
                        description=desc,
                        tags=tags[:12],
                        image_url=str(img_url),
                        thumb_url=str(thumb_url) if thumb_url else None,
                        width=width,
                        height=height,
                        license_name=lic,
                        attribution=f"{artist} ({lic})",
                        author=artist,
                    )
                )
        except Exception:
            pass
        return candidates[:limit]

    def search(
        self,
        layer: LayerBrief,
        visual_intent: str,
        limit: int = 8,
    ) -> list[AssetCandidate]:
        results: list[AssetCandidate] = []
        if layer.specific_entity:
            results.extend(self._search_wikipedia_entity(layer.specific_entity))
        search_query = layer.specific_entity or layer.query
        results.extend(self._search_commons(search_query, limit=limit))
        # Deduplicate by URL
        seen: set[str] = set()
        unique: list[AssetCandidate] = []
        for c in results:
            if c.image_url not in seen:
                seen.add(c.image_url)
                unique.append(c)
        return unique[:limit]
