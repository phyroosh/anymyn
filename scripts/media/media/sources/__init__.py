"""Asset source adapters package."""

from .ai_generator import AIImageGeneratorSource
from .base import AssetSource, create_http_session
from .local_library import LocalLibrarySource
from .openverse import OpenverseSource
from .pexels import PexelsSource
from .unsplash import UnsplashSource
from .wikimedia import WikimediaSource

__all__ = [
    "AIImageGeneratorSource",
    "AssetSource",
    "LocalLibrarySource",
    "OpenverseSource",
    "PexelsSource",
    "UnsplashSource",
    "WikimediaSource",
    "create_http_session",
]
