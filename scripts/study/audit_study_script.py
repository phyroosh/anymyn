#!/usr/bin/env python3
"""
audit_study_script.py
=====================
Spoken clarity, intuition-first warmth, and TTS hygiene checker for ANYMYN Study Mode.

Unlike YouTube's scripts/audit_script.py (which restricts numeric density and bans
technical terms), Study Mode preserves full syllabus rigor while enforcing:
  1. Conversational spoken clarity (avg sentence <= 16 words, natural contractions)
  2. Grounded intuition cues (at least 1 concrete physical/toy picture)
  3. Clean TTS voiceover hygiene (zero markdown, zero brackets, zero raw LaTeX backslashes)
"""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path
from typing import Any

CONTRACTION_RE = re.compile(
    r"\b(?:don't|doesn't|didn't|isn't|aren't|wasn't|weren't|won't|wouldn't|"
    r"can't|couldn't|shouldn't|it's|that's|there's|here's|what's|you're|we're|they're|"
    r"you'll|we'll|i'm|let's)\b",
    re.IGNORECASE,
)

INTUITION_RE = re.compile(
    r"\b(?:imagine|picture|think of|like a|like an|pretend|suppose|bucket|arrow|pizza|box|marble|stairs|net)\b",
    re.IGNORECASE,
)

RAW_LATEX_RE = re.compile(r"\\(?:frac|int|sum|prod|sqrt|alpha|beta|gamma|theta|epsilon|partial|nabla|cdot|times)\b")


def extract_spoken_lines(text: str) -> str:
    lines = []
    for raw in text.splitlines():
        s = raw.strip()
        if not s or s.startswith("#") or s.startswith("<!--") or s.startswith("---"):
            continue
        lines.append(s)
    return " ".join(lines)


def audit_study_text(
    script_text: str,
    voiceover_text: str | None = None,
    meta_data: dict[str, Any] | None = None,
) -> dict[str, Any]:
    spoken = extract_spoken_lines(script_text)
    sentences = [s.strip() for s in re.split(r"(?<!\d)[.!?]+(?!\d)", spoken) if s.strip()]
    words = re.findall(r"[A-Za-z0-9'’-]+", spoken)
    avg_sentence_words = round(len(words) / max(1, len(sentences)), 2)

    errors: list[str] = []
    warnings: list[str] = []

    if len(words) < 20:
        errors.append(f"Script too short ({len(words)} words).")
    if avg_sentence_words > 18.0:
        errors.append(f"Average sentence length {avg_sentence_words} words exceeds 18.0 max for clear spoken study pacing.")
    elif avg_sentence_words > 14.5:
        warnings.append(f"Average sentence length {avg_sentence_words} words is slightly long; break long explanations into shorter steps.")

    if not INTUITION_RE.search(spoken):
        errors.append("Missing concrete toy/physical intuition cue ('imagine', 'picture', 'like a...', etc.).")

    if not CONTRACTION_RE.search(spoken) and len(words) >= 80:
        warnings.append("No natural contractions found; use 'it's', 'don't', 'you're' so the tutor sounds human.")

    tts_source = voiceover_text if voiceover_text is not None else spoken
    if RAW_LATEX_RE.search(tts_source):
        errors.append("Raw LaTeX backslash commands found in spoken/TTS text. Spell math aloud for TTS while showing symbols on screen.")
    if voiceover_text is not None:
        if re.search(r"^\s*#|\[[0-9:.]+\]|```|\*\*", voiceover_text, flags=re.MULTILINE):
            errors.append("Voiceover TTS file contains markdown headers, bold markers, code fences, or bracketed timestamps.")

    if meta_data is not None:
        nios = meta_data.get("niosExamNotes")
        if not isinstance(nios, dict) or len(str(nios.get("bookDefinition", "")).strip()) < 25:
            errors.append(
                "Missing NIOS 12th Board book definition in episode_meta.json (`niosExamNotes.bookDefinition`, >= 25 chars)."
            )
        elif not nios.get("mustWriteKeywords"):
            warnings.append("Add `niosExamNotes.mustWriteKeywords` so key exam scoring words are highlighted on screen.")

    return {
        "passed": len(errors) == 0,
        "wordCount": len(words),
        "sentenceCount": len(sentences),
        "avgSentenceWords": avg_sentence_words,
        "errors": errors,
        "warnings": warnings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Audit Study Mode script clarity & TTS hygiene.")
    parser.add_argument("script", help="Path to episode script.md")
    parser.add_argument("--voiceover", help="Optional path to clean voiceover.txt")
    parser.add_argument("--meta", help="Optional path to episode_meta.json (validates niosExamNotes)")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args(argv)

    script_text = Path(args.script).read_text(encoding="utf-8")
    vo_text = Path(args.voiceover).read_text(encoding="utf-8") if args.voiceover else None
    meta_data = json.loads(Path(args.meta).read_text(encoding="utf-8")) if args.meta else None
    res = audit_study_text(script_text, vo_text, meta_data=meta_data)

    if args.json:
        print(json.dumps(res, indent=2))
    else:
        tag = "PASS" if res["passed"] else "FAIL"
        print(
            f"[Study Script Audit: {tag}] words={res['wordCount']} | "
            f"avgSentence={res['avgSentenceWords']}w | errors={len(res['errors'])}"
        )
        for e in res["errors"]:
            print(f"  ERROR: {e}")
        for w in res["warnings"]:
            print(f"  WARN:  {w}")
    return 0 if res["passed"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
