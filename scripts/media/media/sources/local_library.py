"""Local asset library and inbox source adapter."""

from __future__ import annotations

import hashlib
import json
from pathlib import Path
from PIL import Image

from ..schema import AssetCandidate, LayerBrief
from .base import AssetSource

IMAGE_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp"}


class LocalLibrarySource(AssetSource):
    """Searches explicit custom paths, assets_inbox/, and public/assets/library/."""

    name = "local_library"

    def __init__(self, repo_root: Path) -> None:
        self.repo_root = repo_root
        self.inbox_dir = repo_root / "assets_inbox"
        self.library_index = repo_root / "public" / "assets" / "library" / "index.json"

    def is_available(self) -> bool:
        return True

    def _candidate_from_file(
        self,
        path: Path,
        title: str,
        tags: list[str],
        source_tag: str = "local_inbox",
        is_ai: bool = False,
        license_name: str = "Local / User Provided",
        attribution: str = "Local Project Asset",
    ) -> AssetCandidate | None:
        if not path.is_file() or path.suffix.lower() not in IMAGE_EXTENSIONS:
            return None
        try:
            with Image.open(path) as img:
                width, height = img.size
        except Exception:
            return None
        digest = hashlib.sha1(str(path.resolve()).encode("utf-8")).hexdigest()[:12]
        return AssetCandidate(
            candidate_id=f"{source_tag}_{digest}",
            source=source_tag,
            title=title,
            description=" ".join(tags),
            tags=tags,
            image_url=path.resolve().as_uri(),
            thumb_url=None,
            width=width,
            height=height,
            license_name=license_name,
            attribution=attribution,
            is_ai_generated=is_ai,
            local_path=str(path.resolve()),
        )

    def search(
        self,
        layer: LayerBrief,
        visual_intent: str,
        limit: int = 8,
    ) -> list[AssetCandidate]:
        results: list[AssetCandidate] = []

        # 1. Explicit custom asset path
        if layer.custom_asset_path:
            p = Path(layer.custom_asset_path)
            if not p.is_absolute():
                p = self.repo_root / p
            cand = self._candidate_from_file(
                p,
                title=layer.specific_entity or layer.query,
                tags=[layer.query, *layer.context_keywords],
                source_tag="custom_path",
            )
            if cand is not None:
                results.append(cand)
                return results[:limit]

        query_tokens = {
            tok.lower()
            for tok in (layer.query + " " + " ".join(layer.context_keywords)).split()
            if len(tok) > 2
        }

        # 2. Scan assets_inbox/ for general user-provided assets (scene-scoped ai_sXX_* handled directly by AI source)
        if self.inbox_dir.is_dir():
            for file_path in sorted(self.inbox_dir.iterdir()):
                if file_path.suffix.lower() not in IMAGE_EXTENSIONS:
                    continue
                if file_path.stem.lower().startswith("ai_s"):
                    continue
                stem_words = set(file_path.stem.lower().replace("-", "_").split("_"))
                overlap = query_tokens & stem_words
                if overlap or (
                    layer.specific_entity
                    and layer.specific_entity.lower().replace(" ", "_") in file_path.stem.lower()
                ):
                    is_ai = file_path.stem.lower().startswith("ai_")
                    cand = self._candidate_from_file(
                        file_path,
                        title=file_path.stem.replace("_", " "),
                        tags=list(stem_words),
                        source_tag="ai_inbox" if is_ai else "local_inbox",
                        is_ai=is_ai,
                        license_name="AI Generated (Local)" if is_ai else "Local Inbox",
                        attribution="Generated for Motion Graphics" if is_ai else "Local Inbox",
                    )
                    if cand is not None:
                        results.append(cand)

        # 3. Scan curated reusable library index
        if self.library_index.is_file():
            try:
                entries = json.loads(self.library_index.read_text(encoding="utf-8"))
            except Exception:
                entries = []
            for entry in entries if isinstance(entries, list) else []:
                rel_path = entry.get("original_path") or entry.get("path")
                if not rel_path:
                    continue
                tags = [str(t) for t in entry.get("tags", [])]
                title = str(entry.get("title", Path(rel_path).stem))
                entry_tokens = {
                    tok.lower()
                    for tok in (title + " " + " ".join(tags)).replace("-", " ").split()
                    if len(tok) > 2
                }
                if query_tokens and not (query_tokens & entry_tokens):
                    continue
                full_path = self.repo_root / "public" / rel_path
                cand = self._candidate_from_file(
                    full_path,
                    title=title,
                    tags=tags,
                    source_tag="local_library",
                    is_ai=bool(entry.get("is_ai_generated", False)),
                    license_name=str(entry.get("license_name", "Reusable Library")),
                    attribution=str(entry.get("attribution", "Local Library")),
                )
                if cand is not None:
                    results.append(cand)

        return results[:limit]
