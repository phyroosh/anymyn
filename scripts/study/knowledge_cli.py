#!/usr/bin/env python3
"""
knowledge_cli.py
================
Lightweight local knowledge ledger manager for ANYMYN Study Mode
('Learn Concepts like a Baby').

Tracks every concept as 'mastered', 'shaky', or 'unseen' in
study/knowledge_state.json with a default 'middle_school_only' baseline
(post-7th/8th-grade formulas start unseen until verified).
"""

from __future__ import annotations

import argparse
import json
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

DEFAULT_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_LEDGER_PATH = DEFAULT_ROOT / "study" / "knowledge_state.json"

VALID_STATUSES = ("mastered", "shaky", "unseen")


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def default_ledger() -> dict[str, Any]:
    return {
        "version": "1.0",
        "baselinePolicy": "middle_school_only",
        "baselineDescription": (
            "Assumes arithmetic, fractions, ratios, and basic percentages only. "
            "Everything from 8th-grade formulas and 9th-grade+ math, physics, "
            "chemistry, English rhetoric, and CS starts unseen until mastered."
        ),
        "updatedAt": utc_now_iso(),
        "concepts": {},
    }


def load_ledger(ledger_path: Path = DEFAULT_LEDGER_PATH) -> dict[str, Any]:
    """Load knowledge_state.json or initialize a clean middle_school_only ledger."""
    if not ledger_path.exists():
        return default_ledger()
    data = json.loads(ledger_path.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        raise ValueError(f"Invalid knowledge ledger JSON in {ledger_path}")
    data.setdefault("version", "1.0")
    data.setdefault("baselinePolicy", "middle_school_only")
    data.setdefault("concepts", {})
    return data


def save_ledger(data: dict[str, Any], ledger_path: Path = DEFAULT_LEDGER_PATH) -> Path:
    """Persist knowledge_state.json atomically."""
    ledger_path.parent.mkdir(parents=True, exist_ok=True)
    data["updatedAt"] = utc_now_iso()
    tmp = ledger_path.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    tmp.replace(ledger_path)
    return ledger_path


def get_concept_status(ledger: dict[str, Any], concept_id: str) -> str:
    """Return 'mastered', 'shaky', or 'unseen' (default for unknown concepts)."""
    entry = ledger.get("concepts", {}).get(concept_id)
    if not isinstance(entry, dict):
        return "unseen"
    status = str(entry.get("status", "unseen")).lower()
    return status if status in VALID_STATUSES else "unseen"


def upsert_concept(
    ledger: dict[str, Any],
    concept_id: str,
    *,
    name: str | None = None,
    domain: str | None = None,
    status: str | None = None,
    symbols: list[str] | None = None,
    units: list[str] | None = None,
    cheat_card: dict[str, str] | None = None,
    source_episode: str | None = None,
    notes: str | None = None,
) -> dict[str, Any]:
    """Insert or update a concept entry in the in-memory ledger."""
    concepts = ledger.setdefault("concepts", {})
    existing = dict(concepts.get(concept_id, {}))

    if name is not None:
        existing["name"] = name
    elif "name" not in existing:
        existing["name"] = concept_id.split(".")[-1].replace("_", " ").title()

    if domain is not None:
        existing["domain"] = domain
    elif "domain" not in existing:
        existing["domain"] = concept_id.split(".")[0] if "." in concept_id else "general"

    if status is not None:
        if status not in VALID_STATUSES:
            raise ValueError(f"Invalid status '{status}'. Must be one of {VALID_STATUSES}")
        existing["status"] = status
        if status == "mastered":
            existing["masteredAt"] = utc_now_iso()
        else:
            existing["masteredAt"] = None
    elif "status" not in existing:
        existing["status"] = "unseen"
        existing.setdefault("masteredAt", None)

    if symbols is not None:
        existing["symbols"] = list(dict.fromkeys(symbols))
    else:
        existing.setdefault("symbols", [])

    if units is not None:
        existing["units"] = list(dict.fromkeys(units))
    else:
        existing.setdefault("units", [])

    if cheat_card is not None:
        existing["cheatCard"] = {
            "intuition": str(cheat_card.get("intuition", "")).strip(),
            "formula": str(cheat_card.get("formula", "")).strip(),
            "example": str(cheat_card.get("example", "")).strip(),
        }

    if source_episode is not None:
        existing["sourceEpisode"] = source_episode
    if notes is not None:
        existing["notes"] = notes

    concepts[concept_id] = existing
    return existing


def set_statuses(
    ledger_path: Path,
    concept_ids: list[str],
    status: str,
    *,
    source_episode: str | None = None,
    notes: str | None = None,
) -> dict[str, Any]:
    """Set status for one or more concept IDs and persist."""
    if status not in VALID_STATUSES:
        raise ValueError(f"Invalid status '{status}'. Must be one of {VALID_STATUSES}")
    ledger = load_ledger(ledger_path)
    updated: dict[str, Any] = {}
    for cid in concept_ids:
        updated[cid] = upsert_concept(
            ledger,
            cid,
            status=status,
            source_episode=source_episode,
            notes=notes,
        )
    save_ledger(ledger, ledger_path)
    return {"updated": updated, "ledgerPath": str(ledger_path)}


def summarize_ledger(ledger: dict[str, Any]) -> dict[str, Any]:
    """Compute summary counts by status and domain."""
    concepts = ledger.get("concepts", {})
    counts = {s: 0 for s in VALID_STATUSES}
    by_domain: dict[str, dict[str, int]] = {}
    for entry in concepts.values():
        st = entry.get("status", "unseen")
        if st not in counts:
            st = "unseen"
        counts[st] += 1
        dom = str(entry.get("domain", "general"))
        dom_counts = by_domain.setdefault(dom, {s: 0 for s in VALID_STATUSES})
        dom_counts[st] += 1
    return {
        "baselinePolicy": ledger.get("baselinePolicy", "middle_school_only"),
        "totalConcepts": len(concepts),
        "counts": counts,
        "byDomain": by_domain,
        "updatedAt": ledger.get("updatedAt"),
    }


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Manage ANYMYN Study Mode knowledge_state.json ledger.")
    parser.add_argument("--ledger", default=str(DEFAULT_LEDGER_PATH), help="Path to knowledge_state.json")
    parser.add_argument("--json", action="store_true", help="Emit structured JSON output")

    sub = parser.add_subparsers(dest="cmd", required=True)

    sub.add_parser("status", help="Show ledger summary counts")

    p_list = sub.add_parser("list", help="List concepts filtered by status or domain")
    p_list.add_argument("--status", choices=VALID_STATUSES)
    p_list.add_argument("--domain")

    for verb in ("master", "shaky", "unseen"):
        p_verb = sub.add_parser(verb, help=f"Mark concept(s) as '{verb}'")
        p_verb.add_argument("concepts", nargs="+", help="Canonical concept ID(s)")
        p_verb.add_argument("--episode", help="Source episode ID")
        p_verb.add_argument("--notes", help="Optional study note")

    p_upsert = sub.add_parser("upsert", help="Register or update a concept with metadata/cheat-card")
    p_upsert.add_argument("concept_id")
    p_upsert.add_argument("--name", required=True)
    p_upsert.add_argument("--domain", required=True)
    p_upsert.add_argument("--status", choices=VALID_STATUSES, default="unseen")
    p_upsert.add_argument("--symbols", nargs="*", default=[])
    p_upsert.add_argument("--units", nargs="*", default=[])
    p_upsert.add_argument("--intuition", default="")
    p_upsert.add_argument("--formula", default="")
    p_upsert.add_argument("--example", default="")

    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    ledger_path = Path(args.ledger)

    if args.cmd == "status":
        ledger = load_ledger(ledger_path)
        summary = summarize_ledger(ledger)
        if args.json:
            print(json.dumps(summary, indent=2))
        else:
            print(
                f"Baseline: {summary['baselinePolicy']} | Total: {summary['totalConcepts']} | "
                f"mastered={summary['counts']['mastered']} shaky={summary['counts']['shaky']} unseen={summary['counts']['unseen']}"
            )
        return 0

    if args.cmd == "list":
        ledger = load_ledger(ledger_path)
        items = []
        for cid, entry in sorted(ledger.get("concepts", {}).items()):
            if args.status and entry.get("status") != args.status:
                continue
            if args.domain and entry.get("domain") != args.domain:
                continue
            items.append({"id": cid, **entry})
        if args.json:
            print(json.dumps({"concepts": items}, indent=2))
        else:
            for item in items:
                print(f"[{item.get('status', 'unseen'):8s}] {item['id']} — {item.get('name', '')}")
        return 0

    if args.cmd in ("master", "shaky", "unseen"):
        res = set_statuses(
            ledger_path,
            args.concepts,
            args.cmd,
            source_episode=args.episode,
            notes=args.notes,
        )
        if args.json:
            print(json.dumps(res, indent=2))
        else:
            print(f"Marked {len(args.concepts)} concept(s) as '{args.cmd}' in {ledger_path}")
        return 0

    if args.cmd == "upsert":
        ledger = load_ledger(ledger_path)
        cheat_card = None
        if args.intuition or args.formula or args.example:
            cheat_card = {"intuition": args.intuition, "formula": args.formula, "example": args.example}
        entry = upsert_concept(
            ledger,
            args.concept_id,
            name=args.name,
            domain=args.domain,
            status=args.status,
            symbols=args.symbols,
            units=args.units,
            cheat_card=cheat_card,
        )
        save_ledger(ledger, ledger_path)
        if args.json:
            print(json.dumps({"id": args.concept_id, **entry}, indent=2))
        else:
            print(f"Upserted {args.concept_id} ({entry['status']})")
        return 0

    return 1


if __name__ == "__main__":
    raise SystemExit(main())
