#!/usr/bin/env python3
"""
verify_zero_blackbox.py
=======================
Zero Black-Box Prerequisite & Intuition-First Verification Pass for ANYMYN Study Mode.

Ensures a study episode NEVER drops an undefined symbol, ungrounded leap, or
unexplained post-middle-school prerequisite:
  1. Flags banned leap phrases ("obviously", "as you remember", "trivially", etc.).
  2. Verifies every entry in `episode_meta.json`'s `dependencies[]` has valid
     timestamps and a complete ELI9 `cheatCard` (intuition + example).
  3. Verifies every required prerequisite concept is either:
       - `mastered` in `study/knowledge_state.json`, OR
       - taught earlier in `study_queue.json`, OR
       - documented in `episode_meta.json`'s `dependencies[]` with a complete `cheatCard`.
  4. Checks Intuition-First -> Formal-Notation ordering in `script.md` when
     `targetSymbols` / `formalTerms` are declared.
"""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path
from typing import Any

from knowledge_cli import DEFAULT_LEDGER_PATH, get_concept_status, load_ledger

LEAP_PATTERNS: list[tuple[str, str]] = [
    (r"\bobviously\b", "Never say 'obviously' — show the concrete step or toy picture instead."),
    (r"\btrivially\b", "Never say 'trivially' — make the step explicit for a learner."),
    (r"\bclearly\s+(?:from|as|this|it)\b", "Replace 'clearly...' with the exact visual or algebraic reason."),
    (r"\bas\s+you\s+(?:already\s+)?(?:know|remember|learned)\b", "Never assume prior recall — explain it briefly or attach a dependency cheatCard."),
    (r"\bit\s+(?:immediately\s+)?follows\s+that\b", "Spell out the intermediate bridge step instead of jumping."),
    (r"\bneedless\s+to\s+say\b", "Drop 'needless to say' and state the reason plainly."),
    (r"\bof\s+course,?\s+(?:we|you|this)\b", "Avoid 'of course' assumptions; state why it holds."),
]

INTUITION_CUES_RE = re.compile(
    r"\b(?:imagine|picture|think of|like a|like an|pretend|suppose|toy|bucket|arrow|pizza|box|marble|stairs|sponge|net)\b",
    re.IGNORECASE,
)


def strip_markdown_metadata(text: str) -> str:
    """Extract spoken/body prose from script.md."""
    lines = []
    for line in text.splitlines():
        s = line.strip()
        if not s or s.startswith("#") or s.startswith("<!--") or s.startswith("---"):
            continue
        lines.append(s)
    return "\n".join(lines)


def verify_episode(
    episode_dir: Path,
    *,
    ledger_path: Path = DEFAULT_LEDGER_PATH,
    queue_path: Path | None = None,
) -> dict[str, Any]:
    """Run all Zero Black-Box checks against an episode directory."""
    meta_path = episode_dir / "episode_meta.json"
    script_path = episode_dir / "script.md"

    errors: list[dict[str, str]] = []
    warnings: list[dict[str, str]] = []

    if not meta_path.exists():
        return {
            "passed": False,
            "errors": [{"code": "missing_meta", "message": f"Missing {meta_path}"}],
            "warnings": [],
        }
    if not script_path.exists():
        return {
            "passed": False,
            "errors": [{"code": "missing_script", "message": f"Missing {script_path}"}],
            "warnings": [],
        }

    meta = json.loads(meta_path.read_text(encoding="utf-8"))
    script_raw = script_path.read_text(encoding="utf-8")
    spoken = strip_markdown_metadata(script_raw)
    ledger = load_ledger(ledger_path)

    # 1. Check banned leap phrases
    for pat, suggestion in LEAP_PATTERNS:
        for m in re.finditer(pat, spoken, flags=re.IGNORECASE):
            errors.append({
                "code": "ungrounded_leap",
                "match": m.group(0),
                "message": suggestion,
            })

    # 2. Validate dependencies[] timestamps + ELI9 cheatCards
    deps = meta.get("dependencies", [])
    deps_by_id: dict[str, dict[str, Any]] = {}
    for dep in deps:
        cid = dep.get("id", "")
        if not cid:
            errors.append({"code": "invalid_dependency", "message": "Dependency entry missing 'id'."})
            continue
        deps_by_id[cid] = dep

        timestamps = dep.get("timestamps", [])
        if not timestamps:
            errors.append({
                "code": "missing_timestamps",
                "message": f"Dependency '{cid}' has no timestamp windows in episode_meta.json.",
            })
        else:
            for ts in timestamps:
                s_sec = ts.get("startSec")
                e_sec = ts.get("endSec")
                if s_sec is None or e_sec is None or float(s_sec) < 0 or float(e_sec) < float(s_sec):
                    errors.append({
                        "code": "invalid_timestamp_window",
                        "message": f"Dependency '{cid}' has invalid timestamp window: {ts}",
                    })

        card = dep.get("cheatCard") or {}
        if not str(card.get("intuition", "")).strip() or not str(card.get("example", "")).strip():
            errors.append({
                "code": "incomplete_cheat_card",
                "message": f"Dependency '{cid}' cheatCard must include non-empty 'intuition' and 'example'.",
            })

    # 3. Check required prerequisites against ledger + earlier queue + cheatCards
    earlier_taught: set[str] = set()
    if queue_path and queue_path.exists():
        q_data = json.loads(queue_path.read_text(encoding="utf-8"))
        ep_id = meta.get("episodeId")
        for item in q_data.get("queue", []):
            if item.get("episodeId") == ep_id:
                break
            for cid in item.get("conceptIds", []):
                earlier_taught.add(cid)

    for req_id in meta.get("requiredPrereqIds", []):
        st = get_concept_status(ledger, req_id)
        if st != "mastered" and req_id not in earlier_taught and req_id not in deps_by_id:
            errors.append({
                "code": "uncovered_prerequisite",
                "message": (
                    f"Required prerequisite '{req_id}' is '{st}', not taught earlier in study_queue.json, "
                    "and has no timestamped cheatCard in episode_meta.json."
                ),
            })

    # 4. Intuition-First -> Formal-Notation order check
    formal_terms = meta.get("formalTermsIntroduced", [])
    first_intuition_match = INTUITION_CUES_RE.search(spoken)
    first_intuition_pos = first_intuition_match.start() if first_intuition_match else None

    if formal_terms and first_intuition_pos is None:
        errors.append({
            "code": "missing_intuition_anchor",
            "message": "Episode introduces formal terms/notation without any concrete intuition or analogy cue in script.md.",
        })
    elif formal_terms and first_intuition_pos is not None:
        for term in formal_terms:
            term_str = str(term).strip()
            if not term_str:
                continue
            m = re.search(re.escape(term_str), spoken, flags=re.IGNORECASE)
            if m and m.start() < first_intuition_pos:
                errors.append({
                    "code": "notation_before_intuition",
                    "match": term_str,
                    "message": (
                        f"Formal term '{term_str}' appears at char {m.start()} before the first "
                        f"intuition/analogy cue at char {first_intuition_pos}. Build the baby mental model first."
                    ),
                })

    # 5. Soft warning if targetConcepts lack self-check / recall prompt
    if not meta.get("recallPrompts"):
        warnings.append({
            "code": "missing_recall_prompts",
            "message": "Consider adding 1-2 'recallPrompts' in episode_meta.json for active recall.",
        })

    return {
        "passed": len(errors) == 0,
        "episodeId": meta.get("episodeId"),
        "dependenciesChecked": len(deps),
        "errors": errors,
        "warnings": warnings,
    }


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Verify Zero Black-Box & Intuition-First rules for a study episode.")
    parser.add_argument("episode_dir", help="Path to episode directory containing episode_meta.json & script.md")
    parser.add_argument("--ledger", default=str(DEFAULT_LEDGER_PATH), help="Path to knowledge_state.json")
    parser.add_argument("--queue", help="Optional path to course study_queue.json")
    parser.add_argument("--json", action="store_true")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    res = verify_episode(
        Path(args.episode_dir),
        ledger_path=Path(args.ledger),
        queue_path=Path(args.queue) if args.queue else None,
    )
    if args.json:
        print(json.dumps(res, indent=2))
    else:
        tag = "PASS" if res["passed"] else "FAIL"
        print(f"[Zero Black-Box: {tag}] episode={res.get('episodeId')} | deps={res.get('dependenciesChecked', 0)} | errors={len(res['errors'])}")
        for err in res["errors"]:
            print(f"  ERROR [{err['code']}]: {err['message']}")
        for warn in res["warnings"]:
            print(f"  WARN  [{warn['code']}]: {warn['message']}")
    return 0 if res["passed"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
