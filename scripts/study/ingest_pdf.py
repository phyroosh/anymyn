#!/usr/bin/env python3
"""
ingest_pdf.py
=============
Hybrid Textbook PDF Ingestion for ANYMYN Study Mode.

Extracts:
  1. PDF Table of Contents / bookmarks
  2. Clean per-page text blocks + math/symbol/figure density signals
  3. High-DPI rendered page PNGs (`pages/page_NNN.png`) for multimodal equation/diagram reading
  4. Embedded raster figures (`figures/fig_pNNN_NN.png`) above minimum size threshold
  5. `ingest_manifest.json` + skeleton `chapter_outline.json`
"""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path
from typing import Any

import fitz  # PyMuPDF

MATH_SIGNAL_RE = re.compile(
    r"[=±×÷∑∏∫∂∇√∞≈≠≤≥→←↔ΔλαβγδεθλμπρστωφψΩ]|"
    r"(?:\b(?:sin|cos|tan|log|ln|lim|dx|dy|dt|dA|mol|kg|m/s)\b)|"
    r"\^|\b\w+_\w+\b"
)


def parse_page_range(spec: str | None, total_pages: int) -> list[int]:
    """Parse 1-based page range spec like '1-12' or '3,5-8' into 0-based page indices."""
    if not spec:
        return list(range(total_pages))
    indices: set[int] = set()
    for part in spec.split(","):
        part = part.strip()
        if not part:
            continue
        if "-" in part:
            lo_s, hi_s = part.split("-", 1)
            lo = max(1, int(lo_s.strip()))
            hi = min(total_pages, int(hi_s.strip()))
            for p in range(lo, hi + 1):
                indices.add(p - 1)
        else:
            p = int(part)
            if 1 <= p <= total_pages:
                indices.add(p - 1)
    return sorted(indices)


def ingest_pdf(
    pdf_path: Path,
    out_dir: Path,
    *,
    dpi: int = 150,
    page_range: str | None = None,
    min_figure_px: int = 96,
) -> dict[str, Any]:
    """Ingest a textbook chapter PDF into pages/, figures/, and structured manifests."""
    if not pdf_path.exists():
        raise FileNotFoundError(f"PDF not found: {pdf_path}")

    out_dir.mkdir(parents=True, exist_ok=True)
    pages_dir = out_dir / "pages"
    figures_dir = out_dir / "figures"
    pages_dir.mkdir(parents=True, exist_ok=True)
    figures_dir.mkdir(parents=True, exist_ok=True)

    doc = fitz.open(str(pdf_path))
    try:
        total_pages = len(doc)
        selected_indices = parse_page_range(page_range, total_pages)
        toc_raw = doc.get_toc(simple=True) or []
        toc = [{"level": lvl, "title": title.strip(), "page": page} for lvl, title, page in toc_raw]

        page_records: list[dict[str, Any]] = []
        figure_records: list[dict[str, Any]] = []
        seen_xrefs: set[int] = set()
        zoom = dpi / 72.0
        matrix = fitz.Matrix(zoom, zoom)

        for idx in selected_indices:
            page = doc[idx]
            page_num = idx + 1
            text = page.get_text("text") or ""
            blocks_raw = page.get_text("blocks") or []
            text_blocks = [
                {
                    "bbox": [round(float(b[0]), 1), round(float(b[1]), 1), round(float(b[2]), 1), round(float(b[3]), 1)],
                    "text": str(b[4]).strip(),
                }
                for b in blocks_raw
                if len(b) >= 5 and str(b[4]).strip()
            ]

            math_hits = MATH_SIGNAL_RE.findall(text)
            drawings_count = len(page.get_drawings() or [])
            images_info = page.get_images(full=True) or []

            page_png_rel = f"pages/page_{page_num:03d}.png"
            pix = page.get_pixmap(matrix=matrix, alpha=False)
            pix.save(str(out_dir / page_png_rel))

            extracted_figs_on_page: list[str] = []
            fig_counter = 0
            for img_tuple in images_info:
                xref = int(img_tuple[0])
                if xref in seen_xrefs:
                    continue
                try:
                    img_dict = doc.extract_image(xref)
                except Exception:
                    continue
                if not img_dict:
                    continue
                w = int(img_dict.get("width", 0))
                h = int(img_dict.get("height", 0))
                if w < min_figure_px or h < min_figure_px:
                    continue
                seen_xrefs.add(xref)
                fig_counter += 1
                ext = str(img_dict.get("ext", "png")).lower()
                if ext not in ("png", "jpg", "jpeg", "webp"):
                    ext = "png"
                fig_rel = f"figures/fig_p{page_num:03d}_{fig_counter:02d}.{ext}"
                (out_dir / fig_rel).write_bytes(img_dict["image"])
                extracted_figs_on_page.append(fig_rel)
                figure_records.append({
                    "path": fig_rel,
                    "page": page_num,
                    "width": w,
                    "height": h,
                    "xref": xref,
                })

            page_records.append({
                "page": page_num,
                "pngPath": page_png_rel,
                "charCount": len(text.strip()),
                "mathSignals": len(math_hits),
                "hasMath": len(math_hits) >= 2,
                "vectorDrawings": drawings_count,
                "hasVectorDiagrams": drawings_count >= 12,
                "extractedFigures": extracted_figs_on_page,
                "text": text.strip(),
                "blocks": text_blocks,
            })

        manifest = {
            "version": "1.0",
            "sourcePdf": str(pdf_path.resolve()),
            "totalPages": total_pages,
            "ingestedPages": len(page_records),
            "dpi": dpi,
            "toc": toc,
            "figures": figure_records,
            "pages": page_records,
        }
        manifest_path = out_dir / "ingest_manifest.json"
        manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

        outline_path = out_dir / "chapter_outline.json"
        if not outline_path.exists():
            outline_skeleton = {
                "version": "1.0",
                "sourcePdf": str(pdf_path.resolve()),
                "title": toc[0]["title"] if toc else pdf_path.stem.replace("_", " ").replace("-", " ").title(),
                "toc": toc,
                "sections": [],
                "equations": [],
                "figures": figure_records,
                "examTraps": [],
                "status": "needs_vision_enrichment",
            }
            outline_path.write_text(json.dumps(outline_skeleton, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

        return {
            "success": True,
            "outDir": str(out_dir),
            "manifestPath": str(manifest_path),
            "outlinePath": str(outline_path),
            "totalPages": total_pages,
            "ingestedPages": len(page_records),
            "figuresExtracted": len(figure_records),
            "mathPages": [p["page"] for p in page_records if p["hasMath"]],
            "diagramPages": [p["page"] for p in page_records if p["hasVectorDiagrams"] or p["extractedFigures"]],
        }
    finally:
        doc.close()


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Hybrid textbook PDF ingestion for ANYMYN Study Mode.")
    parser.add_argument("--pdf", required=True, help="Path to textbook chapter PDF")
    parser.add_argument("--out", required=True, help="Chapter output directory under study/courses/<course>/chapters/<ch>/")
    parser.add_argument("--dpi", type=int, default=150, help="PNG render DPI (default: 150)")
    parser.add_argument("--pages", help="Optional 1-based page range (e.g. '1-10' or '2,4-6')")
    parser.add_argument("--json", action="store_true", help="Print JSON summary")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    res = ingest_pdf(
        Path(args.pdf),
        Path(args.out),
        dpi=args.dpi,
        page_range=args.pages,
    )
    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print(
            f"[PDF Ingest] {res['ingestedPages']}/{res['totalPages']} pages -> {res['outDir']} | "
            f"figures={res['figuresExtracted']} | mathPages={res['mathPages']}"
        )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
