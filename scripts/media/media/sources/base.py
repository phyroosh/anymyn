"""Base protocol and shared HTTP utilities for asset source adapters."""

from __future__ import annotations

from abc import ABC, abstractmethod
import re
import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

from ..schema import AssetCandidate, LayerBrief

DEFAULT_USER_AGENT = "MyMotionGraphics/0.1 (Remotion Asset Pipeline; contact=local-dev)"


def create_http_session(timeout_retries: int = 2) -> requests.Session:
    """Create a requests Session with clean retries and polite User-Agent."""
    session = requests.Session()
    retry = Retry(
        total=timeout_retries,
        backoff_factor=0.5,
        status_forcelist=(429, 500, 502, 503, 504),
        allowed_methods=("GET", "POST"),
    )
    adapter = HTTPAdapter(max_retries=retry)
    session.mount("https://", adapter)
    session.mount("http://", adapter)
    session.headers.update({"User-Agent": DEFAULT_USER_AGENT})
    return session


def strip_html(text: str | None) -> str:
    """Remove HTML tags and collapse whitespace from metadata strings."""
    if not text:
        return ""
    cleaned = re.sub(r"<[^>]+>", " ", text)
    return re.sub(r"\s+", " ", cleaned).strip()


class AssetSource(ABC):
    """Abstract interface for visual asset providers."""

    name: str = "base"

    @abstractmethod
    def is_available(self) -> bool:
        """Return True if credentials/requirements for this source are met."""

    @abstractmethod
    def search(
        self,
        layer: LayerBrief,
        visual_intent: str,
        limit: int = 8,
    ) -> list[AssetCandidate]:
        """Search and return raw candidates matching the contextual layer brief."""
