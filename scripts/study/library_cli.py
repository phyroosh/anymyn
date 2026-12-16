#!/usr/bin/env python3
"""
library_cli.py
==============
Manages the Stuff/ textbook PDF library and study/library_progress.json
for ANYMYN Study Mode's "Next chapter" workflow & incremental multi-part
publishing.
"""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path
from typing import Any

from knowledge_cli import DEFAULT_ROOT, utc_now_iso

DEFAULT_STUFF_DIR = DEFAULT_ROOT / "Stuff"
DEFAULT_PROGRESS_PATH = DEFAULT_ROOT / "study" / "library_progress.json"
DEFAULT_COURSES_DIR = DEFAULT_ROOT / "study" / "courses"
DEFAULT_KEY_CONCEPTS_DIR = DEFAULT_ROOT / "study" / "key_concepts"

VALID_CHAPTER_STATUSES = ("not_started", "in_progress", "completed")
VALID_PART_STATUSES = ("queued", "generating", "ready")


def natural_sort_key(text: str) -> list[Any]:
    return [int(tok) if tok.isdigit() else tok.lower() for tok in re.split(r"(\d+)", text)]


def slugify(text: str) -> str:
    s = re.sub(r"[^a-zA-Z0-9]+", "-", text.strip().lower()).strip("-")
    return s or "untitled"


def parse_chapter_meta(pdf_path: Path, fallback_idx: int) -> tuple[int, str, str]:
    """Extract (chapterNumber, chapterKey, cleanTitle) from a PDF filename."""
    stem = pdf_path.stem
    m = re.match(r"^(?:ch(?:apter)?[\s_-]*)?0*(\d+)[\s_.-]*(.*)$", stem, flags=re.IGNORECASE)
    if m:
        ch_num = int(m.group(1))
        rest = m.group(2).strip() or f"Chapter {ch_num}"
    else:
        ch_num = fallback_idx
        rest = stem

    clean_title = re.sub(r"[_-]+", " ", rest).strip()
    clean_title = clean_title[:1].upper() + clean_title[1:] if clean_title else f"Chapter {ch_num}"
    ch_key = f"ch{ch_num:02d}_{slugify(rest).replace('-', '_')}"
    return ch_num, ch_key, clean_title


def load_progress(progress_path: Path = DEFAULT_PROGRESS_PATH) -> dict[str, Any]:
    if not progress_path.exists():
        return {
            "version": "1.0",
            "stuffRoot": "Stuff",
            "defaultTargetPartMinutes": 25,
            "updatedAt": utc_now_iso(),
            "subjects": {},
        }
    data = json.loads(progress_path.read_text(encoding="utf-8"))
    data.setdefault("version", "1.0")
    data.setdefault("stuffRoot", "Stuff")
    data.setdefault("defaultTargetPartMinutes", 25)
    data.setdefault("subjects", {})
    return data


def save_progress(data: dict[str, Any], progress_path: Path = DEFAULT_PROGRESS_PATH) -> Path:
    progress_path.parent.mkdir(parents=True, exist_ok=True)
    data["updatedAt"] = utc_now_iso()
    tmp = progress_path.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    tmp.replace(progress_path)
    return progress_path


def scan_library(
    *,
    stuff_dir: Path = DEFAULT_STUFF_DIR,
    progress_path: Path = DEFAULT_PROGRESS_PATH,
    root_dir: Path = DEFAULT_ROOT,
) -> dict[str, Any]:
    """
    Reconcile Stuff/<Subject>/*.pdf on disk with study/library_progress.json
    and compute per-subject "Next chapter" recommendations + ask_question payload.
    """
    progress = load_progress(progress_path)
    subjects_map: dict[str, Any] = progress.setdefault("subjects", {})

    if not stuff_dir.exists():
        stuff_dir.mkdir(parents=True, exist_ok=True)

    subject_dirs = sorted(
        [d for d in stuff_dir.iterdir() if d.is_dir() and not d.name.startswith(".")],
        key=lambda p: natural_sort_key(p.name),
    )

    reconciled_subjects: list[dict[str, Any]] = []
    ask_options: list[str] = []

    for sdir in subject_dirs:
        subject_slug = slugify(sdir.name).replace("-", "_")
        display_name = sdir.name.replace("_", " ").strip()
        existing_sub = subjects_map.get(subject_slug, {})
        existing_chapters = existing_sub.get("chapters", [])
        by_pdf = {ch.get("pdfFilename"): ch for ch in existing_chapters if ch.get("pdfFilename")}
        by_key = {ch.get("chapterKey"): ch for ch in existing_chapters if ch.get("chapterKey")}

        pdfs = sorted(
            [p for p in sdir.iterdir() if p.is_file() and p.suffix.lower() == ".pdf"],
            key=lambda p: natural_sort_key(p.name),
        )

        merged_chapters: list[dict[str, Any]] = []
        for idx, pdf in enumerate(pdfs, start=1):
            ch_num, ch_key, clean_title = parse_chapter_meta(pdf, idx)
            prev = by_pdf.get(pdf.name) or by_key.get(ch_key) or {}
            try:
                rel_pdf = str(pdf.resolve().relative_to(root_dir.resolve()))
            except ValueError:
                rel_pdf = str(pdf.resolve())

            merged_chapters.append({
                "chapterNumber": prev.get("chapterNumber", ch_num),
                "chapterKey": prev.get("chapterKey", ch_key),
                "pdfFilename": pdf.name,
                "pdfPath": rel_pdf,
                "title": prev.get("title") or clean_title,
                "status": prev.get("status", "not_started"),
                "completedAt": prev.get("completedAt"),
                "targetPartMinutes": prev.get("targetPartMinutes", progress.get("defaultTargetPartMinutes", 25)),
                "parts": prev.get("parts", []),
            })

        subjects_map[subject_slug] = {
            "folderName": sdir.name,
            "displayName": existing_sub.get("displayName", display_name),
            "chapters": merged_chapters,
        }

        total = len(merged_chapters)
        completed = sum(1 for c in merged_chapters if c["status"] == "completed")
        in_prog = next((c for c in merged_chapters if c["status"] == "in_progress"), None)
        next_ch = in_prog or next((c for c in merged_chapters if c["status"] == "not_started"), None)

        if total == 0:
            summary_label = f"{display_name} (0 PDFs yet — drop PDFs into Stuff/{sdir.name}/)"
        elif in_prog:
            ready_parts = sum(1 for p in in_prog.get("parts", []) if p.get("status") == "ready")
            total_parts = len(in_prog.get("parts", []))
            part_hint = f" · {ready_parts}/{total_parts} parts ready" if total_parts else ""
            summary_label = (
                f"{display_name} ({completed}/{total} chapters done — "
                f"Resume Ch {in_prog['chapterNumber']}: {in_prog['title']}{part_hint})"
            )
        elif next_ch:
            summary_label = (
                f"{display_name} ({completed}/{total} chapters done — "
                f"Next: Ch {next_ch['chapterNumber']}: {next_ch['title']})"
            )
        else:
            summary_label = f"{display_name} ({completed}/{total} chapters done — All complete ✓)"

        if total > 0 and next_ch:
            ask_options.append(summary_label)

        reconciled_subjects.append({
            "subjectSlug": subject_slug,
            "folderName": sdir.name,
            "displayName": display_name,
            "totalChapters": total,
            "completedChapters": completed,
            "inProgressChapter": in_prog,
            "nextChapter": next_ch,
            "summaryLabel": summary_label,
            "chapters": merged_chapters,
        })

    # Prioritize subjects that have an in_progress chapter or PDFs waiting
    ask_options.sort(
        key=lambda lbl: (0 if "Resume" in lbl else 1, lbl.lower())
    )
    if ask_options:
        ask_options[0] = f"(Recommended) {ask_options[0]}"

    save_progress(progress, progress_path)

    return {
        "success": True,
        "stuffDir": str(stuff_dir),
        "progressPath": str(progress_path),
        "subjects": reconciled_subjects,
        "askQuestion": {
            "question": "Which subject would you like to study next?",
            "is_multi_select": False,
            "options": ask_options or ["No chapter PDFs found in Stuff/ yet"],
        },
    }


def _sync_chapter_manifest(
    courses_dir: Path,
    subject_slug: str,
    chapter_entry: dict[str, Any],
) -> Path:
    course_dir = courses_dir / subject_slug
    course_dir.mkdir(parents=True, exist_ok=True)
    course_manifest_path = course_dir / "course_manifest.json"
    if not course_manifest_path.exists():
        display = subject_slug.replace("_", " ").title()
        course_manifest_path.write_text(
            json.dumps(
                {
                    "version": "1.0",
                    "courseSlug": subject_slug,
                    "shortLabel": display,
                    "title": f"{display} (Baby Mode)",
                    "subject": subject_slug,
                    "createdAt": utc_now_iso(),
                },
                indent=2,
            ) + "\n",
            encoding="utf-8",
        )

    ch_dir = course_dir / "chapters" / chapter_entry["chapterKey"]
    ch_dir.mkdir(parents=True, exist_ok=True)
    ch_manifest_path = ch_dir / "chapter_manifest.json"
    ch_manifest_path.write_text(
        json.dumps(
            {
                "version": "1.0",
                "courseSlug": subject_slug,
                "chapterKey": chapter_entry["chapterKey"],
                "chapterNumber": chapter_entry["chapterNumber"],
                "title": chapter_entry["title"],
                "pdfPath": chapter_entry.get("pdfPath"),
                "status": chapter_entry["status"],
                "completedAt": chapter_entry.get("completedAt"),
                "updatedAt": utc_now_iso(),
                "parts": chapter_entry.get("parts", []),
            },
            indent=2,
            ensure_ascii=False,
        ) + "\n",
        encoding="utf-8",
    )
    return ch_manifest_path


def init_chapter_parts(
    *,
    subject_slug: str,
    chapter_key: str,
    parts: list[dict[str, Any]],
    progress_path: Path = DEFAULT_PROGRESS_PATH,
    courses_dir: Path = DEFAULT_COURSES_DIR,
    stuff_dir: Path = DEFAULT_STUFF_DIR,
    root_dir: Path = DEFAULT_ROOT,
) -> dict[str, Any]:
    """
    Initialize a multi-part chapter plan with Part 1 = 'generating' and Part 2..N = 'queued',
    creating episode directories & chapter_manifest.json for live Study Player visibility.
    """
    scan_library(stuff_dir=stuff_dir, progress_path=progress_path, root_dir=root_dir)
    progress = load_progress(progress_path)
    subject = progress.get("subjects", {}).get(subject_slug)
    if not subject:
        raise KeyError(f"Subject '{subject_slug}' not found in {progress_path}")

    ch_entry = next((c for c in subject.get("chapters", []) if c["chapterKey"] == chapter_key), None)
    if not ch_entry:
        raise KeyError(f"Chapter '{chapter_key}' not found under subject '{subject_slug}'")

    normalized_parts: list[dict[str, Any]] = []
    for idx, p in enumerate(parts, start=1):
        p_num = int(p.get("partNumber", idx))
        ep_id = p.get("episodeId") or f"{subject_slug}-{chapter_key.replace('_', '-')}-part-{p_num:02d}"
        status = p.get("status") or ("generating" if idx == 1 else "queued")
        if status not in VALID_PART_STATUSES:
            raise ValueError(f"Invalid part status '{status}'")
        part_obj = {
            "partNumber": p_num,
            "episodeId": ep_id,
            "pillLabel": p.get("pillLabel") or f"Part {p_num}",
            "title": p.get("title") or f"Part {p_num}",
            "subtitle": p.get("subtitle", ""),
            "targetMinutes": int(p.get("targetMinutes", 20)),
            "status": status,
            "watched": bool(p.get("watched", False)),
            "watchedAt": p.get("watchedAt"),
            "durationSec": p.get("durationSec"),
        }
        normalized_parts.append(part_obj)

        ep_dir = courses_dir / subject_slug / "chapters" / chapter_key / "episodes" / f"part_{p_num:02d}"
        (ep_dir / "scenes").mkdir(parents=True, exist_ok=True)
        meta_path = ep_dir / "episode_meta.json"
        if not meta_path.exists():
            meta_path.write_text(
                json.dumps(
                    {
                        "episodeId": ep_id,
                        "courseSlug": subject_slug,
                        "chapterKey": chapter_key,
                        "partNumber": p_num,
                        "pillLabel": part_obj["pillLabel"],
                        "title": part_obj["title"],
                        "subtitle": part_obj["subtitle"],
                        "status": status,
                        "fps": 30,
                        "durationSec": part_obj["durationSec"] or 60,
                        "dependencies": [],
                        "recallPrompts": [],
                    },
                    indent=2,
                    ensure_ascii=False,
                ) + "\n",
                encoding="utf-8",
            )

    ch_entry["status"] = "in_progress"
    ch_entry["parts"] = normalized_parts
    save_progress(progress, progress_path)
    manifest_path = _sync_chapter_manifest(courses_dir, subject_slug, ch_entry)
    return {"success": True, "chapter": ch_entry, "chapterManifestPath": str(manifest_path)}


def set_part_status(
    *,
    subject_slug: str,
    chapter_key: str,
    part_number: int,
    status: str | None = None,
    watched: bool | None = None,
    duration_sec: float | None = None,
    title: str | None = None,
    progress_path: Path = DEFAULT_PROGRESS_PATH,
    courses_dir: Path = DEFAULT_COURSES_DIR,
) -> dict[str, Any]:
    progress = load_progress(progress_path)
    subject = progress.get("subjects", {}).get(subject_slug)
    if not subject:
        raise KeyError(f"Subject '{subject_slug}' not found")
    ch_entry = next((c for c in subject.get("chapters", []) if c["chapterKey"] == chapter_key), None)
    if not ch_entry:
        raise KeyError(f"Chapter '{chapter_key}' not found")
    part = next((p for p in ch_entry.get("parts", []) if int(p["partNumber"]) == int(part_number)), None)
    if not part:
        raise KeyError(f"Part {part_number} not found in {chapter_key}")

    if status is not None:
        if status not in VALID_PART_STATUSES:
            raise ValueError(f"Invalid status '{status}'")
        part["status"] = status
    if watched is not None:
        part["watched"] = bool(watched)
        part["watchedAt"] = utc_now_iso() if watched else None
    if duration_sec is not None:
        part["durationSec"] = round(float(duration_sec), 2)
    if title is not None:
        part["title"] = title

    ep_meta_path = (
        courses_dir / subject_slug / "chapters" / chapter_key / "episodes" / f"part_{part_number:02d}" / "episode_meta.json"
    )
    if ep_meta_path.exists():
        ep_meta = json.loads(ep_meta_path.read_text(encoding="utf-8"))
        if status is not None:
            ep_meta["status"] = status
        if watched is not None:
            ep_meta["watched"] = bool(watched)
        if duration_sec is not None:
            ep_meta["durationSec"] = round(float(duration_sec), 2)
            ep_meta["durationFrames"] = max(1, round(float(duration_sec) * float(ep_meta.get("fps", 30))))
        if title is not None:
            ep_meta["title"] = title
        ep_meta_path.write_text(json.dumps(ep_meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    save_progress(progress, progress_path)
    _sync_chapter_manifest(courses_dir, subject_slug, ch_entry)
    return {"success": True, "part": part, "chapter": ch_entry}


def complete_chapter(
    *,
    subject_slug: str,
    chapter_key: str,
    progress_path: Path = DEFAULT_PROGRESS_PATH,
    courses_dir: Path = DEFAULT_COURSES_DIR,
) -> dict[str, Any]:
    progress = load_progress(progress_path)
    subject = progress.get("subjects", {}).get(subject_slug)
    if not subject:
        raise KeyError(f"Subject '{subject_slug}' not found")
    ch_entry = next((c for c in subject.get("chapters", []) if c["chapterKey"] == chapter_key), None)
    if not ch_entry:
        raise KeyError(f"Chapter '{chapter_key}' not found")

    ch_entry["status"] = "completed"
    ch_entry["completedAt"] = utc_now_iso()
    save_progress(progress, progress_path)
    _sync_chapter_manifest(courses_dir, subject_slug, ch_entry)
    return {"success": True, "chapter": ch_entry}


def init_key_concept(
    *,
    subject_slug: str,
    concept_slug: str,
    title: str,
    concept_id: str | None = None,
    subtitle: str = "",
    linked_chapter: str | None = None,
    book_definition: str = "",
    key_concepts_dir: Path = DEFAULT_KEY_CONCEPTS_DIR,
) -> dict[str, Any]:
    """Initialize a 9:16 Short-Form Key Concept directory and metadata under study/key_concepts/."""
    clean_subj = slugify(subject_slug).replace("-", "_")
    clean_slug = slugify(concept_slug)
    ep_id = f"kc-{clean_subj}-{clean_slug}"
    concept_dir = key_concepts_dir / clean_subj / clean_slug
    (concept_dir / "scenes").mkdir(parents=True, exist_ok=True)
    (concept_dir / "audio").mkdir(parents=True, exist_ok=True)

    meta_path = concept_dir / "episode_meta.json"
    existing = json.loads(meta_path.read_text(encoding="utf-8")) if meta_path.exists() else {}
    linked = list(existing.get("linkedChapters") or [])
    if linked_chapter and linked_chapter not in linked:
        linked.append(linked_chapter)

    meta = {
        "episodeId": ep_id,
        "kind": "key_concept",
        "format": "shortform",
        "aspectRatio": "9:16",
        "width": 1080,
        "height": 1920,
        "fps": 30,
        "compositionId": "StudyJsonConceptShort",
        "subject": clean_subj,
        "conceptSlug": clean_slug,
        "conceptId": concept_id or existing.get("conceptId") or f"{clean_subj}.{clean_slug.replace('-', '_')}",
        "title": title,
        "subtitle": subtitle or existing.get("subtitle", ""),
        "status": existing.get("status", "generating"),
        "watched": bool(existing.get("watched", False)),
        "linkedChapters": linked,
        "durationSec": existing.get("durationSec", 60),
        "niosExamNotes": existing.get("niosExamNotes")
        or {
            "board": "NIOS Class 12",
            "bookDefinition": book_definition,
            "mustWriteKeywords": [],
            "examTip": "",
        },
        "dependencies": existing.get("dependencies", []),
        "updatedAt": utc_now_iso(),
    }
    meta_path.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return {"success": True, "concept": meta, "conceptDir": str(concept_dir)}


def set_key_concept_status(
    *,
    subject_slug: str,
    concept_slug: str,
    status: str | None = None,
    watched: bool | None = None,
    duration_sec: float | None = None,
    title: str | None = None,
    key_concepts_dir: Path = DEFAULT_KEY_CONCEPTS_DIR,
) -> dict[str, Any]:
    clean_subj = slugify(subject_slug).replace("-", "_")
    clean_slug = slugify(concept_slug)
    meta_path = key_concepts_dir / clean_subj / clean_slug / "episode_meta.json"
    if not meta_path.exists():
        raise FileNotFoundError(f"Key concept metadata not found: {meta_path}")
    meta = json.loads(meta_path.read_text(encoding="utf-8"))
    if status is not None:
        if status not in VALID_PART_STATUSES:
            raise ValueError(f"Invalid status '{status}'")
        meta["status"] = status
    if watched is not None:
        meta["watched"] = bool(watched)
        meta["watchedAt"] = utc_now_iso() if watched else None
    if duration_sec is not None:
        meta["durationSec"] = round(float(duration_sec), 2)
        meta["durationFrames"] = max(1, round(float(duration_sec) * float(meta.get("fps", 30))))
    if title is not None:
        meta["title"] = title
    meta["updatedAt"] = utc_now_iso()
    meta_path.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return {"success": True, "concept": meta}


def scan_key_concepts(key_concepts_dir: Path = DEFAULT_KEY_CONCEPTS_DIR) -> dict[str, Any]:
    items: list[dict[str, Any]] = []
    if key_concepts_dir.exists():
        for subj_dir in sorted(p for p in key_concepts_dir.iterdir() if p.is_dir() and not p.name.startswith(".")):
            for kc_dir in sorted(p for p in subj_dir.iterdir() if p.is_dir() and not p.name.startswith(".")):
                meta_path = kc_dir / "episode_meta.json"
                if not meta_path.exists():
                    continue
                meta = json.loads(meta_path.read_text(encoding="utf-8"))
                meta.setdefault("subject", subj_dir.name)
                meta.setdefault("conceptSlug", kc_dir.name)
                meta["hasScenesBundle"] = (kc_dir / "episode_scenes.json").exists()
                items.append(meta)
    return {"success": True, "concepts": items, "count": len(items)}


def build_parser() -> argparse.ArgumentParser:
    common = argparse.ArgumentParser(add_help=False)
    common.add_argument("--stuff", default=str(DEFAULT_STUFF_DIR))
    common.add_argument("--progress", default=str(DEFAULT_PROGRESS_PATH))
    common.add_argument("--courses", default=str(DEFAULT_COURSES_DIR))
    common.add_argument("--key-concepts", default=str(DEFAULT_KEY_CONCEPTS_DIR))
    common.add_argument("--json", action="store_true", default=argparse.SUPPRESS)

    parser = argparse.ArgumentParser(
        description="Manage Stuff/ textbook library, chapter progress, and 9:16 Key Concepts.",
        parents=[common],
    )
    parser.set_defaults(
        stuff=str(DEFAULT_STUFF_DIR),
        progress=str(DEFAULT_PROGRESS_PATH),
        courses=str(DEFAULT_COURSES_DIR),
        key_concepts=str(DEFAULT_KEY_CONCEPTS_DIR),
        json=False,
    )

    sub = parser.add_subparsers(dest="cmd", required=True)
    sub.add_parser("scan", parents=[common], help="Scan Stuff/ PDFs and reconcile library_progress.json")

    p_init = sub.add_parser("init-chapter", parents=[common], help="Initialize planned chapter parts")
    p_init.add_argument("--subject", required=True)
    p_init.add_argument("--chapter", required=True)
    p_init.add_argument("--parts-file", required=True, help="JSON file listing planned parts[]")

    p_part = sub.add_parser("set-part", parents=[common], help="Update part status / watched / duration")
    p_part.add_argument("--subject", required=True)
    p_part.add_argument("--chapter", required=True)
    p_part.add_argument("--part", type=int, required=True)
    p_part.add_argument("--status", choices=VALID_PART_STATUSES)
    p_part.add_argument("--watched", choices=["true", "false"])
    p_part.add_argument("--duration-sec", type=float)
    p_part.add_argument("--title")

    p_comp = sub.add_parser("complete-chapter", parents=[common], help="Mark a chapter completed")
    p_comp.add_argument("--subject", required=True)
    p_comp.add_argument("--chapter", required=True)

    p_kc_init = sub.add_parser("init-concept", parents=[common], help="Initialize a 9:16 Key Concept short")
    p_kc_init.add_argument("--subject", required=True)
    p_kc_init.add_argument("--concept", required=True)
    p_kc_init.add_argument("--title", required=True)
    p_kc_init.add_argument("--concept-id")
    p_kc_init.add_argument("--subtitle", default="")
    p_kc_init.add_argument("--linked-chapter")
    p_kc_init.add_argument("--book-definition", default="")

    p_kc_set = sub.add_parser("set-concept", parents=[common], help="Update Key Concept status / watched / duration")
    p_kc_set.add_argument("--subject", required=True)
    p_kc_set.add_argument("--concept", required=True)
    p_kc_set.add_argument("--status", choices=VALID_PART_STATUSES)
    p_kc_set.add_argument("--watched", choices=["true", "false"])
    p_kc_set.add_argument("--duration-sec", type=float)
    p_kc_set.add_argument("--title")

    sub.add_parser("scan-concepts", parents=[common], help="List all 9:16 Key Concept explainers")

    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    stuff_dir = Path(args.stuff)
    progress_path = Path(args.progress)
    courses_dir = Path(args.courses)
    key_concepts_dir = Path(args.key_concepts)

    if args.cmd == "scan":
        res = scan_library(stuff_dir=stuff_dir, progress_path=progress_path)
        if args.json:
            print(json.dumps(res, indent=2))
        else:
            for s in res["subjects"]:
                print(f"- {s['summaryLabel']}")
        return 0

    if args.cmd == "init-chapter":
        parts = json.loads(Path(args.parts_file).read_text(encoding="utf-8"))
        if isinstance(parts, dict):
            parts = parts.get("parts", [])
        res = init_chapter_parts(
            subject_slug=args.subject,
            chapter_key=args.chapter,
            parts=parts,
            progress_path=progress_path,
            courses_dir=courses_dir,
            stuff_dir=stuff_dir,
        )
        print(json.dumps(res, indent=2) if args.json else f"Initialized {len(parts)} part(s) for {args.subject}/{args.chapter}")
        return 0

    if args.cmd == "set-part":
        watched_val = None if args.watched is None else (args.watched == "true")
        res = set_part_status(
            subject_slug=args.subject,
            chapter_key=args.chapter,
            part_number=args.part,
            status=args.status,
            watched=watched_val,
            duration_sec=args.duration_sec,
            title=args.title,
            progress_path=progress_path,
            courses_dir=courses_dir,
        )
        print(json.dumps(res, indent=2) if args.json else f"Updated part {args.part} in {args.subject}/{args.chapter}")
        return 0

    if args.cmd == "complete-chapter":
        res = complete_chapter(
            subject_slug=args.subject,
            chapter_key=args.chapter,
            progress_path=progress_path,
            courses_dir=courses_dir,
        )
        print(json.dumps(res, indent=2) if args.json else f"Completed {args.subject}/{args.chapter}")
        return 0

    if args.cmd == "init-concept":
        res = init_key_concept(
            subject_slug=args.subject,
            concept_slug=args.concept,
            title=args.title,
            concept_id=args.concept_id,
            subtitle=args.subtitle,
            linked_chapter=args.linked_chapter,
            book_definition=args.book_definition,
            key_concepts_dir=key_concepts_dir,
        )
        print(json.dumps(res, indent=2) if args.json else f"Initialized Key Concept -> {res['conceptDir']}")
        return 0

    if args.cmd == "set-concept":
        watched_val = None if args.watched is None else (args.watched == "true")
        res = set_key_concept_status(
            subject_slug=args.subject,
            concept_slug=args.concept,
            status=args.status,
            watched=watched_val,
            duration_sec=args.duration_sec,
            title=args.title,
            key_concepts_dir=key_concepts_dir,
        )
        print(json.dumps(res, indent=2) if args.json else f"Updated Key Concept {args.subject}/{args.concept}")
        return 0

    if args.cmd == "scan-concepts":
        res = scan_key_concepts(key_concepts_dir=key_concepts_dir)
        print(json.dumps(res, indent=2) if args.json else f"Found {res['count']} Key Concept(s)")
        return 0

    return 1


if __name__ == "__main__":
    raise SystemExit(main())
