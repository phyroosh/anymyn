"""AI-generated photorealistic asset provider (Gemini Imagen / OpenAI / Deferred Agent Inbox)."""

from __future__ import annotations

import base64
from pathlib import Path
import os
import requests

from ..env_loader import has_env_key
from ..schema import AssetCandidate, LayerBrief, PendingAIRequest
from .base import AssetSource, create_http_session


class AIImageGeneratorSource(AssetSource):
    """Generates photorealistic fallback images via API keys or emits deferred inbox specs."""

    name = "ai_generated"

    def __init__(self, repo_root: Path, session: requests.Session | None = None) -> None:
        self.repo_root = repo_root
        self.session = session or create_http_session()
        self.inbox_dir = repo_root / "assets_inbox"

    def is_available(self) -> bool:
        return has_env_key("GEMINI_API_KEY") or has_env_key("OPENAI_API_KEY")

    def build_photoreal_prompt(self, layer: LayerBrief, visual_intent: str) -> str:
        """Construct a studio-grade photorealistic prompt suited for motion compositing."""
        if layer.ai_prompt:
            return layer.ai_prompt
        subject = layer.specific_entity or layer.query
        if layer.needs_cutout:
            return (
                f"Editorial studio photograph of {subject}, crisp sharp focus, "
                f"clean solid neutral studio backdrop for clean subject isolation, "
                f"natural lighting, photorealistic, high detail, no text or watermarks. "
                f"Context: {visual_intent}"
            )
        return (
            f"Cinematic editorial photograph depicting: {visual_intent}. "
            f"Primary subject: {subject}. Natural filmic lighting, sharp focus, "
            f"high resolution, realistic textures, no text or watermarks."
        )

    def _aspect_to_ratio(self, aspect: str) -> str:
        return {
            "landscape": "16:9",
            "portrait": "3:4",
            "square": "1:1",
            "any": "16:9",
        }.get(aspect, "16:9")

    def _generate_gemini_imagen(
        self,
        prompt: str,
        aspect: str,
        out_path: Path,
    ) -> bool:
        api_key = os.getenv("GEMINI_API_KEY", "").strip()
        if not api_key:
            return False
        url = (
            "https://generativelanguage.googleapis.com/v1beta/models/"
            f"imagen-3.0-generate-002:predict?key={api_key}"
        )
        payload = {
            "instances": [{"prompt": prompt}],
            "parameters": {
                "sampleCount": 1,
                "aspectRatio": self._aspect_to_ratio(aspect),
            },
        }
        try:
            resp = self.session.post(url, json=payload, timeout=45)
            if resp.status_code != 200:
                return False
            preds = resp.json().get("predictions") or []
            if not preds:
                return False
            b64 = preds[0].get("bytesBase64Encoded")
            if not b64:
                return False
            out_path.parent.mkdir(parents=True, exist_ok=True)
            out_path.write_bytes(base64.b64decode(b64))
            return True
        except Exception:
            return False

    def _generate_openai(
        self,
        prompt: str,
        aspect: str,
        out_path: Path,
    ) -> bool:
        api_key = os.getenv("OPENAI_API_KEY", "").strip()
        if not api_key:
            return False
        size_map = {
            "landscape": "1536x1024",
            "portrait": "1024x1536",
            "square": "1024x1024",
            "any": "1536x1024",
        }
        payload = {
            "model": "gpt-image-1",
            "prompt": prompt,
            "size": size_map.get(aspect, "1536x1024"),
        }
        try:
            resp = self.session.post(
                "https://api.openai.com/v1/images/generations",
                headers={"Authorization": f"Bearer {api_key}"},
                json=payload,
                timeout=60,
            )
            if resp.status_code != 200:
                return False
            data = resp.json().get("data") or []
            if not data:
                return False
            b64 = data[0].get("b64_json")
            if not b64:
                return False
            out_path.parent.mkdir(parents=True, exist_ok=True)
            out_path.write_bytes(base64.b64decode(b64))
            return True
        except Exception:
            return False

    def generate_or_defer(
        self,
        asset_id: str,
        scene_id: int,
        slug: str,
        layer: LayerBrief,
        visual_intent: str,
    ) -> tuple[AssetCandidate | None, PendingAIRequest | None]:
        """Generate an image immediately via API if configured, else return a deferred request."""
        prompt = self.build_photoreal_prompt(layer, visual_intent)
        self.inbox_dir.mkdir(parents=True, exist_ok=True)
        safe_name = f"ai_{asset_id}.png"
        target_path = self.inbox_dir / safe_name

        # Check if already present in inbox (e.g. fulfilled by Antigravity image-generator)
        if not target_path.is_file():
            generated = False
            if has_env_key("GEMINI_API_KEY"):
                generated = self._generate_gemini_imagen(prompt, layer.preferred_aspect, target_path)
            if not generated and has_env_key("OPENAI_API_KEY"):
                generated = self._generate_openai(prompt, layer.preferred_aspect, target_path)
            if not generated:
                pending = PendingAIRequest(
                    asset_id=asset_id,
                    scene_id=scene_id,
                    slug=slug,
                    role=layer.role,
                    prompt=prompt,
                    preferred_aspect=layer.preferred_aspect,
                    needs_cutout=layer.needs_cutout,
                    target_inbox_path=str(target_path.relative_to(self.repo_root)),
                )
                return None, pending

        from PIL import Image

        with Image.open(target_path) as img:
            width, height = img.size

        return (
            AssetCandidate(
                candidate_id=f"ai_{asset_id}",
                source=self.name,
                title=layer.specific_entity or layer.query,
                description=prompt,
                tags=[layer.query, *layer.context_keywords],
                image_url=target_path.resolve().as_uri(),
                thumb_url=None,
                width=width,
                height=height,
                license_name="AI Generated (Photorealistic Fallback)",
                attribution="AI Generated Asset",
                is_ai_generated=True,
                local_path=str(target_path.resolve()),
            ),
            None,
        )

    def search(
        self,
        layer: LayerBrief,
        visual_intent: str,
        limit: int = 8,
    ) -> list[AssetCandidate]:
        # AI generation is invoked explicitly via generate_or_defer when real-world search falls short
        return []
