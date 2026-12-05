"""Environment and project root resolution helpers for the media pipeline."""

from __future__ import annotations

import os
from pathlib import Path
from dotenv import load_dotenv


def find_repo_root(start: Path | None = None) -> Path:
    """Walk upward from `start` (or this file) to locate the Remotion project root."""
    cur = (start or Path(__file__)).resolve()
    if cur.is_file():
        cur = cur.parent
    for candidate in (cur, *cur.parents):
        if (candidate / "package.json").is_file() and (candidate / "src").is_dir():
            return candidate
    return Path.cwd().resolve()


def load_project_env(repo_root: Path | None = None) -> Path:
    """Load `.env` from the repository root without overwriting existing variables."""
    root = find_repo_root(repo_root)
    env_path = root / ".env"
    if env_path.is_file():
        load_dotenv(dotenv_path=env_path, override=False)
    return root


def has_env_key(name: str) -> bool:
    """Return True if an env var is populated and not a placeholder value."""
    val = os.getenv(name, "").strip()
    if not val:
        return False
    lowered = val.lower()
    return not (lowered.startswith("your_") or lowered.endswith("_here"))
