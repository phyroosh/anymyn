#!/usr/bin/env python3
"""
dep_graph.py
============
Topological Dependency Resolver & Study Queue Builder for ANYMYN Study Mode.

Builds and validates a Directed Acyclic Graph (DAG) of concepts from a chapter's
explicit and hidden prerequisites, diffs it against study/knowledge_state.json
(middle_school_only baseline), emits an interactive gate summary, and compiles
an ordered study_queue.json (2-min 'Episode 0' primers before main episodes).
"""

from __future__ import annotations

import argparse
import json
from collections import deque
from pathlib import Path
from typing import Any

from knowledge_cli import DEFAULT_LEDGER_PATH, get_concept_status, load_ledger, utc_now_iso


class CyclicDependencyError(ValueError):
    """Raised when a concept dependency graph contains a cycle."""


def topological_sort(nodes: list[dict[str, Any]]) -> list[str]:
    """
    Topologically order concept IDs using Kahn's algorithm.
    Each node dict must have 'id' and optional 'prereqs': list[str].
    External prereqs not in `nodes` are treated as satisfied leaves unless added.
    """
    node_ids = [n["id"] for n in nodes]
    id_set = set(node_ids)
    in_degree: dict[str, int] = {cid: 0 for cid in node_ids}
    dependents: dict[str, list[str]] = {cid: [] for cid in node_ids}

    for node in nodes:
        cid = node["id"]
        seen_prereqs: set[str] = set()
        for prereq in node.get("prereqs", []):
            if prereq == cid:
                raise CyclicDependencyError(f"Self-dependency detected on concept '{cid}'")
            if prereq in id_set and prereq not in seen_prereqs:
                seen_prereqs.add(prereq)
                in_degree[cid] += 1
                dependents[prereq].append(cid)

    # Deterministic tie-breaking preserving input order index
    order_index = {cid: idx for idx, cid in enumerate(node_ids)}
    queue = deque(sorted([cid for cid, deg in in_degree.items() if deg == 0], key=lambda c: order_index[c]))
    ordered: list[str] = []

    while queue:
        curr = queue.popleft()
        ordered.append(curr)
        newly_ready = []
        for dep in dependents[curr]:
            in_degree[dep] -= 1
            if in_degree[dep] == 0:
                newly_ready.append(dep)
        if newly_ready:
            for item in sorted(newly_ready, key=lambda c: order_index[c]):
                queue.append(item)

    if len(ordered) != len(node_ids):
        remaining = [cid for cid in node_ids if cid not in set(ordered)]
        raise CyclicDependencyError(
            f"Cycle detected involving concepts: {', '.join(remaining)}"
        )

    return ordered


def collect_transitive_prereqs(nodes_by_id: dict[str, dict[str, Any]], target_ids: list[str]) -> list[str]:
    """Return all transitive prerequisite IDs for target_ids in bottom-up order."""
    visited: set[str] = set()
    ordered: list[str] = []

    def dfs(cid: str, stack: set[str]) -> None:
        if cid in stack:
            raise CyclicDependencyError(f"Cycle detected at '{cid}'")
        if cid in visited:
            return
        stack.add(cid)
        node = nodes_by_id.get(cid, {})
        for pre in node.get("prereqs", []):
            dfs(pre, stack)
        stack.remove(cid)
        visited.add(cid)
        ordered.append(cid)

    for tid in target_ids:
        dfs(tid, set())

    return ordered


def diff_against_ledger(
    graph: dict[str, Any],
    ledger: dict[str, Any],
) -> dict[str, Any]:
    """
    Validate graph DAG and diff all concepts & prerequisites against knowledge_state.json.
    """
    nodes = graph.get("nodes", [])
    ordered_ids = topological_sort(nodes)
    nodes_by_id = {n["id"]: n for n in nodes}

    uncovered_prereqs: list[dict[str, Any]] = []
    mastered_prereqs: list[dict[str, Any]] = []
    chapter_targets: list[dict[str, Any]] = []

    for cid in ordered_ids:
        node = nodes_by_id[cid]
        status = get_concept_status(ledger, cid)
        role = node.get("role", "chapter_concept")
        info = {
            "id": cid,
            "name": node.get("name", cid),
            "domain": node.get("domain", cid.split(".")[0] if "." in cid else "general"),
            "role": role,
            "kind": node.get("kind", "explicit"),
            "gradeLevel": node.get("gradeLevel", "9+"),
            "status": status,
            "prereqs": node.get("prereqs", []),
            "symbols": node.get("symbols", []),
            "units": node.get("units", []),
            "cheatCard": node.get("cheatCard"),
        }
        if role == "prerequisite":
            if status == "mastered":
                mastered_prereqs.append(info)
            else:
                uncovered_prereqs.append(info)
        else:
            chapter_targets.append(info)

    return {
        "courseSlug": graph.get("courseSlug"),
        "chapterSlug": graph.get("chapterSlug"),
        "baselinePolicy": ledger.get("baselinePolicy", "middle_school_only"),
        "topologicalOrder": ordered_ids,
        "uncoveredPrerequisites": uncovered_prereqs,
        "masteredPrerequisites": mastered_prereqs,
        "chapterConcepts": chapter_targets,
        "needsGate": len(uncovered_prereqs) > 0,
    }


def _slugify_id(concept_id: str) -> str:
    return concept_id.split(".")[-1].replace("_", "-")


def build_study_queue(
    graph: dict[str, Any],
    ledger: dict[str, Any],
    *,
    primer_ids: list[str] | None = None,
    existing_queue: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """
    Build study_queue.json placing approved 2-min 'ep00_*' bridge primers first
    in strict topological order, followed by main chapter micro-episodes.
    """
    diff = diff_against_ledger(graph, ledger)
    nodes_by_id = {n["id"]: n for n in graph.get("nodes", [])}
    requested_primers = set(primer_ids or [])

    items: list[dict[str, Any]] = []
    primer_idx = 1
    main_idx = 1

    # Preserve any externally queued primers from earlier sessions not already listed
    seen_episode_ids: set[str] = set()

    for cid in diff["topologicalOrder"]:
        node = nodes_by_id[cid]
        role = node.get("role", "chapter_concept")
        status = get_concept_status(ledger, cid)

        if role == "prerequisite":
            should_queue = cid in requested_primers and status != "mastered"
            if should_queue:
                ep_id = f"ep00_{primer_idx:02d}_{_slugify_id(cid)}"
                primer_idx += 1
                seen_episode_ids.add(ep_id)
                items.append({
                    "episodeId": ep_id,
                    "kind": "primer_ep0",
                    "conceptIds": [cid],
                    "title": f"Bridge Primer: {node.get('name', cid)}",
                    "targetMinutes": "2-3",
                    "prereqs": node.get("prereqs", []),
                    "status": "queued",
                })
        else:
            ep_id = node.get("episodeId") or f"ep{main_idx:02d}_{_slugify_id(cid)}"
            # Group concepts sharing the same episodeId if chunked together
            existing_item = next((x for x in items if x["episodeId"] == ep_id), None)
            if existing_item:
                if cid not in existing_item["conceptIds"]:
                    existing_item["conceptIds"].append(cid)
                for pre in node.get("prereqs", []):
                    if pre not in existing_item["prereqs"]:
                        existing_item["prereqs"].append(pre)
            else:
                main_idx += 1
                seen_episode_ids.add(ep_id)
                items.append({
                    "episodeId": ep_id,
                    "kind": "chapter_episode",
                    "conceptIds": [cid],
                    "title": node.get("episodeTitle") or node.get("name", cid),
                    "targetMinutes": "3-6",
                    "prereqs": list(node.get("prereqs", [])),
                    "status": "queued",
                })

    # Keep previously queued ad-hoc primers (e.g., triggered from Study Player UI) at front
    if existing_queue:
        extra_primers = [
            it for it in existing_queue.get("queue", [])
            if it.get("kind") == "primer_ep0" and it.get("episodeId") not in seen_episode_ids
        ]
        items = extra_primers + items

    return {
        "version": "1.0",
        "courseSlug": graph.get("courseSlug"),
        "chapterSlug": graph.get("chapterSlug"),
        "updatedAt": utc_now_iso(),
        "queue": items,
    }


def queue_primer_in_file(
    queue_path: Path,
    concept_id: str,
    concept_name: str,
    *,
    cheat_card: dict[str, str] | None = None,
) -> dict[str, Any]:
    """
    Append an on-demand 2-min Episode 0 primer to study_queue.json (called by
    Study Player UI '+ Queue 2-min Primer' button). Idempotent on conceptId.
    """
    if queue_path.exists():
        data = json.loads(queue_path.read_text(encoding="utf-8"))
    else:
        data = {
            "version": "1.0",
            "courseSlug": queue_path.parent.name,
            "updatedAt": utc_now_iso(),
            "queue": [],
        }

    queue = data.setdefault("queue", [])
    for item in queue:
        if item.get("kind") == "primer_ep0" and concept_id in item.get("conceptIds", []):
            return {"queued": False, "alreadyQueued": True, "item": item, "queuePath": str(queue_path)}

    ep_id = f"ep00_{_slugify_id(concept_id)}"
    new_item: dict[str, Any] = {
        "episodeId": ep_id,
        "kind": "primer_ep0",
        "conceptIds": [concept_id],
        "title": f"Bridge Primer: {concept_name}",
        "targetMinutes": "2-3",
        "prereqs": [],
        "status": "queued",
        "requestedAt": utc_now_iso(),
    }
    if cheat_card:
        new_item["cheatCard"] = cheat_card

    # Place before pending chapter episodes so primers stay topologically first
    insert_at = 0
    while insert_at < len(queue) and queue[insert_at].get("kind") == "primer_ep0":
        insert_at += 1
    queue.insert(insert_at, new_item)
    data["updatedAt"] = utc_now_iso()

    queue_path.parent.mkdir(parents=True, exist_ok=True)
    queue_path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return {"queued": True, "alreadyQueued": False, "item": new_item, "queuePath": str(queue_path)}


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Validate dependency DAG and build study_queue.json.")
    parser.add_argument("--ledger", default=str(DEFAULT_LEDGER_PATH), help="Path to knowledge_state.json")
    parser.add_argument("--json", action="store_true", help="Print JSON output")

    sub = parser.add_subparsers(dest="cmd", required=True)

    p_scan = sub.add_parser("scan", help="Validate DAG and diff prerequisites against knowledge_state.json")
    p_scan.add_argument("--graph", required=True, help="Path to dependency_graph.json")

    p_queue = sub.add_parser("build-queue", help="Generate ordered study_queue.json")
    p_queue.add_argument("--graph", required=True, help="Path to dependency_graph.json")
    p_queue.add_argument("--out", required=True, help="Output study_queue.json path")
    p_queue.add_argument("--primers", nargs="*", default=[], help="Prerequisite concept IDs needing Episode 0 primers")

    p_qp = sub.add_parser("queue-primer", help="Queue an on-demand 2-min primer in study_queue.json")
    p_qp.add_argument("--queue", required=True, help="Path to study_queue.json")
    p_qp.add_argument("--concept-id", required=True)
    p_qp.add_argument("--name", required=True)

    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    ledger_path = Path(args.ledger)

    if args.cmd == "scan":
        graph = json.loads(Path(args.graph).read_text(encoding="utf-8"))
        ledger = load_ledger(ledger_path)
        res = diff_against_ledger(graph, ledger)
        if args.json:
            print(json.dumps(res, indent=2))
        else:
            print(f"Topological Order ({len(res['topologicalOrder'])} nodes): {' -> '.join(res['topologicalOrder'])}")
            print(f"Uncovered Prereqs: {len(res['uncoveredPrerequisites'])} | Mastered Prereqs: {len(res['masteredPrerequisites'])}")
            for p in res["uncoveredPrerequisites"]:
                print(f"  - [{p['status']}] {p['id']} ({p['kind']}): {p['name']}")
        return 0

    if args.cmd == "build-queue":
        graph = json.loads(Path(args.graph).read_text(encoding="utf-8"))
        ledger = load_ledger(ledger_path)
        out_path = Path(args.out)
        existing = json.loads(out_path.read_text(encoding="utf-8")) if out_path.exists() else None
        q = build_study_queue(graph, ledger, primer_ids=args.primers, existing_queue=existing)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(q, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        if args.json:
            print(json.dumps(q, indent=2))
        else:
            print(f"Wrote {len(q['queue'])} episode(s) to {out_path}")
        return 0

    if args.cmd == "queue-primer":
        res = queue_primer_in_file(Path(args.queue), args.concept_id, args.name)
        if args.json:
            print(json.dumps(res, indent=2))
        else:
            print(f"Primer queue result: {res}")
        return 0

    return 1


if __name__ == "__main__":
    raise SystemExit(main())
