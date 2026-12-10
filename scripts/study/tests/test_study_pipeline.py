#!/usr/bin/env python3
"""Unit tests for ANYMYN Study Mode ('Learn Concepts like a Baby') Python engine."""

from __future__ import annotations

import json
import sys
import tempfile
import unittest
from pathlib import Path

import fitz

STUDY_SCRIPTS_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(STUDY_SCRIPTS_DIR))

import audit_study_script  # noqa: E402
import dep_graph  # noqa: E402
import ingest_pdf  # noqa: E402
import knowledge_cli  # noqa: E402
import verify_zero_blackbox  # noqa: E402


class StudyPipelineTests(unittest.TestCase):
    def test_knowledge_ledger_baseline_and_transitions(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            ledger_path = Path(tmp) / "knowledge_state.json"
            ledger = knowledge_cli.load_ledger(ledger_path)
            self.assertEqual(ledger["baselinePolicy"], "middle_school_only")
            self.assertEqual(
                knowledge_cli.get_concept_status(ledger, "math.trig.cosine"),
                "unseen",
            )

            knowledge_cli.set_statuses(
                ledger_path,
                ["math.trig.cosine"],
                "shaky",
                notes="Forgot unit circle signs",
            )
            reloaded = knowledge_cli.load_ledger(ledger_path)
            self.assertEqual(
                knowledge_cli.get_concept_status(reloaded, "math.trig.cosine"),
                "shaky",
            )

            knowledge_cli.set_statuses(
                ledger_path,
                ["math.trig.cosine"],
                "mastered",
                source_episode="physics-ch04/ep00_01",
            )
            reloaded2 = knowledge_cli.load_ledger(ledger_path)
            self.assertEqual(
                knowledge_cli.get_concept_status(reloaded2, "math.trig.cosine"),
                "mastered",
            )
            self.assertIsNotNone(reloaded2["concepts"]["math.trig.cosine"]["masteredAt"])

    def test_topological_sort_cycle_and_queue_order(self) -> None:
        graph = {
            "courseSlug": "physics-ch04",
            "chapterSlug": "ch04-flux",
            "nodes": [
                {
                    "id": "physics.flux",
                    "name": "Electric Flux",
                    "role": "chapter_concept",
                    "prereqs": ["math.dot_product"],
                    "episodeId": "ep01_electric_flux",
                },
                {
                    "id": "math.dot_product",
                    "name": "Vector Dot Product",
                    "role": "prerequisite",
                    "prereqs": ["math.cosine"],
                },
                {
                    "id": "math.cosine",
                    "name": "Cosine Projection",
                    "role": "prerequisite",
                    "prereqs": [],
                },
            ],
        }
        ledger = knowledge_cli.default_ledger()
        diff = dep_graph.diff_against_ledger(graph, ledger)
        self.assertEqual(
            diff["topologicalOrder"],
            ["math.cosine", "math.dot_product", "physics.flux"],
        )
        self.assertTrue(diff["needsGate"])
        self.assertEqual(len(diff["uncoveredPrerequisites"]), 2)

        q = dep_graph.build_study_queue(
            graph, ledger, primer_ids=["math.cosine", "math.dot_product"]
        )
        ep_ids = [item["episodeId"] for item in q["queue"]]
        self.assertEqual(
            ep_ids,
            ["ep00_01_cosine", "ep00_02_dot-product", "ep01_electric_flux"],
        )

        # Cycle detection
        cyclic = [
            {"id": "a", "prereqs": ["b"]},
            {"id": "b", "prereqs": ["a"]},
        ]
        with self.assertRaises(dep_graph.CyclicDependencyError):
            dep_graph.topological_sort(cyclic)

    def test_queue_primer_in_file_is_idempotent_and_front_loaded(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            q_path = Path(tmp) / "study_queue.json"
            q_path.write_text(
                json.dumps(
                    {
                        "version": "1.0",
                        "courseSlug": "physics",
                        "queue": [
                            {"episodeId": "ep01_kinematics", "kind": "chapter_episode", "conceptIds": ["physics.kin"]}
                        ],
                    }
                ),
                encoding="utf-8",
            )
            r1 = dep_graph.queue_primer_in_file(q_path, "math.slope", "Slope as Rate")
            self.assertTrue(r1["queued"])
            r2 = dep_graph.queue_primer_in_file(q_path, "math.slope", "Slope as Rate")
            self.assertFalse(r2["queued"])
            self.assertTrue(r2["alreadyQueued"])

            saved = json.loads(q_path.read_text(encoding="utf-8"))
            self.assertEqual(saved["queue"][0]["kind"], "primer_ep0")
            self.assertEqual(saved["queue"][1]["episodeId"], "ep01_kinematics")

    def test_zero_blackbox_catches_leaps_and_missing_cheatcards(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            ep_dir = Path(tmp) / "ep01"
            ep_dir.mkdir()
            ledger_path = Path(tmp) / "knowledge_state.json"

            # Bad script: leap phrase + formal notation before intuition + incomplete cheatCard
            (ep_dir / "script.md").write_text(
                "Formal term Delta v appears first. Obviously you remember slope.\n"
                "Imagine a tiny toy car rolling down a ramp.\n",
                encoding="utf-8",
            )
            (ep_dir / "episode_meta.json").write_text(
                json.dumps(
                    {
                        "episodeId": "ep01",
                        "formalTermsIntroduced": ["Delta v"],
                        "requiredPrereqIds": ["math.slope"],
                        "dependencies": [
                            {
                                "id": "math.slope",
                                "name": "Slope",
                                "timestamps": [{"startSec": 10.0, "endSec": 25.0}],
                                "cheatCard": {"intuition": "", "formula": "m = dy/dx", "example": ""},
                            }
                        ],
                    }
                ),
                encoding="utf-8",
            )

            fail_res = verify_zero_blackbox.verify_episode(ep_dir, ledger_path=ledger_path)
            self.assertFalse(fail_res["passed"])
            codes = {e["code"] for e in fail_res["errors"]}
            self.assertIn("ungrounded_leap", codes)
            self.assertIn("incomplete_cheat_card", codes)
            self.assertIn("notation_before_intuition", codes)

            # Good script: intuition first, complete cheatCard, zero leaps
            (ep_dir / "script.md").write_text(
                "Imagine a tiny toy car rolling down a ramp.\n"
                "Let's call that speed change Delta v so we can track every second.\n",
                encoding="utf-8",
            )
            (ep_dir / "episode_meta.json").write_text(
                json.dumps(
                    {
                        "episodeId": "ep01",
                        "formalTermsIntroduced": ["Delta v"],
                        "requiredPrereqIds": ["math.slope"],
                        "recallPrompts": ["What happens to Delta v if speed doesn't change?"],
                        "dependencies": [
                            {
                                "id": "math.slope",
                                "name": "Slope",
                                "timestamps": [{"startSec": 10.0, "endSec": 25.0}],
                                "cheatCard": {
                                    "intuition": "How steep a hill climbs for every step forward.",
                                    "formula": "rise / run",
                                    "example": "Climbing 6 ft over 2 ft forward gives slope 3.",
                                },
                            }
                        ],
                    }
                ),
                encoding="utf-8",
            )
            pass_res = verify_zero_blackbox.verify_episode(ep_dir, ledger_path=ledger_path)
            self.assertTrue(pass_res["passed"], f"Expected pass, got: {pass_res}")

    def test_audit_study_script_allows_math_and_blocks_raw_latex_in_tts(self) -> None:
        good = (
            "Imagine a toy rocket blasting off your desk. "
            "It gains 9.8 meters per second every single second! "
            "That's why acceleration uses seconds squared."
        )
        res = audit_study_script.audit_study_text(good, voiceover_text=good)
        self.assertTrue(res["passed"])

        bad_tts = good + r" Now compute \frac{1}{2} a t^2."
        res_bad = audit_study_script.audit_study_text(good, voiceover_text=bad_tts)
        self.assertFalse(res_bad["passed"])

    def test_hybrid_pdf_ingestion(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tmp_dir = Path(tmp)
            pdf_path = tmp_dir / "sample_chapter.pdf"
            out_dir = tmp_dir / "ingested"

            doc = fitz.open()
            page = doc.new_page()
            page.insert_text((72, 72), "Chapter 1: Motion & Equations\nF = m * a\nDelta v = a * t")
            doc.save(str(pdf_path))
            doc.close()

            res = ingest_pdf.ingest_pdf(pdf_path, out_dir, dpi=100)
            self.assertTrue(res["success"])
            self.assertEqual(res["totalPages"], 1)
            self.assertTrue((out_dir / "pages" / "page_001.png").exists())
            self.assertTrue((out_dir / "ingest_manifest.json").exists())
            self.assertTrue((out_dir / "chapter_outline.json").exists())
            self.assertIn(1, res["mathPages"])


if __name__ == "__main__":
    unittest.main()
