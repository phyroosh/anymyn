#!/usr/bin/env python3
"""Unit tests for Stuff/ library tracking, incremental multi-part publishing, and modular scene compiler."""

from __future__ import annotations

import json
import sys
import tempfile
import unittest
from pathlib import Path

STUDY_SCRIPTS_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(STUDY_SCRIPTS_DIR))

import audit_study_script  # noqa: E402
import compile_scenes  # noqa: E402
import library_cli  # noqa: E402


class LibraryAndScenesTests(unittest.TestCase):
    def test_stuff_natural_sorting_and_auto_subject_discovery(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            stuff = root / "Stuff"
            (stuff / "Physics").mkdir(parents=True)
            (stuff / "Biology").mkdir(parents=True)  # User-added custom subject
            (stuff / "Physics" / "10_magnetism.pdf").write_bytes(b"%PDF-1.4\n")
            (stuff / "Physics" / "02_kinematics.pdf").write_bytes(b"%PDF-1.4\n")
            (stuff / "Physics" / "01_vectors.pdf").write_bytes(b"%PDF-1.4\n")
            (stuff / "Biology" / "01_cells.pdf").write_bytes(b"%PDF-1.4\n")

            progress_path = root / "study" / "library_progress.json"
            res = library_cli.scan_library(stuff_dir=stuff, progress_path=progress_path, root_dir=root)
            subjects = {s["subjectSlug"]: s for s in res["subjects"]}
            self.assertIn("physics", subjects)
            self.assertIn("biology", subjects)

            phys_nums = [c["chapterNumber"] for c in subjects["physics"]["chapters"]]
            self.assertEqual(phys_nums, [1, 2, 10])
            self.assertEqual(subjects["physics"]["nextChapter"]["chapterNumber"], 1)

    def test_incremental_part_publishing_and_resume_detection(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            stuff = root / "Stuff"
            (stuff / "Physics").mkdir(parents=True)
            (stuff / "Physics" / "01_vectors.pdf").write_bytes(b"%PDF-1.4\n")
            (stuff / "Physics" / "02_flux.pdf").write_bytes(b"%PDF-1.4\n")

            progress_path = root / "study" / "library_progress.json"
            courses_dir = root / "study" / "courses"

            # Complete ch 1
            library_cli.scan_library(stuff_dir=stuff, progress_path=progress_path, root_dir=root)
            library_cli.init_chapter_parts(
                subject_slug="physics",
                chapter_key="ch01_vectors",
                parts=[{"partNumber": 1, "title": "Part 1: Vectors"}],
                progress_path=progress_path,
                courses_dir=courses_dir,
                stuff_dir=stuff,
                root_dir=root,
            )
            library_cli.complete_chapter(
                subject_slug="physics",
                chapter_key="ch01_vectors",
                progress_path=progress_path,
                courses_dir=courses_dir,
            )

            # Init ch 2 with 2 parts: Part 1 generating, Part 2 queued
            init_res = library_cli.init_chapter_parts(
                subject_slug="physics",
                chapter_key="ch02_flux",
                parts=[
                    {"partNumber": 1, "title": "Part 1: Flux Intuition"},
                    {"partNumber": 2, "title": "Part 2: Gauss's Law"},
                ],
                progress_path=progress_path,
                courses_dir=courses_dir,
                stuff_dir=stuff,
                root_dir=root,
            )
            self.assertEqual(init_res["chapter"]["parts"][0]["status"], "generating")
            self.assertEqual(init_res["chapter"]["parts"][1]["status"], "queued")

            # Publish Part 1 -> ready, flip Part 2 -> generating
            library_cli.set_part_status(
                subject_slug="physics",
                chapter_key="ch02_flux",
                part_number=1,
                status="ready",
                duration_sec=1200,
                progress_path=progress_path,
                courses_dir=courses_dir,
            )
            library_cli.set_part_status(
                subject_slug="physics",
                chapter_key="ch02_flux",
                part_number=2,
                status="generating",
                progress_path=progress_path,
                courses_dir=courses_dir,
            )

            scan2 = library_cli.scan_library(stuff_dir=stuff, progress_path=progress_path, root_dir=root)
            phys = scan2["subjects"][0]
            self.assertEqual(phys["completedChapters"], 1)
            self.assertEqual(phys["inProgressChapter"]["chapterNumber"], 2)
            self.assertIn("Resume Ch 2", phys["summaryLabel"])
            self.assertIn("1/2 parts ready", phys["summaryLabel"])

    def test_compile_modular_scenes_to_episode_bundle(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            ep_dir = Path(tmp) / "part_01"
            scenes_dir = ep_dir / "scenes"
            scenes_dir.mkdir(parents=True)
            (ep_dir / "episode_meta.json").write_text(
                json.dumps({"episodeId": "phys-ch02-part-01", "title": "Part 1", "fps": 30}),
                encoding="utf-8",
            )
            (scenes_dir / "s01_map.json").write_text(
                json.dumps({
                    "kind": "dependency_map",
                    "durationSec": 6,
                    "luminance": "dark",
                    "stageProps": {"nodes": [{"id": "a", "name": "Ratios", "state": "mastered"}]},
                }),
                encoding="utf-8",
            )
            (scenes_dir / "s02_eq.json").write_text(
                json.dumps({
                    "kind": "equation_build",
                    "durationSec": 10,
                    "luminance": "light",
                    "stageProps": {
                        "title": "Flux Formula",
                        "steps": [{"id": "step1", "revealAtSec": 6, "annotation": "Dot product", "tokens": []}],
                    },
                }),
                encoding="utf-8",
            )

            res = compile_scenes.compile_episode_scenes(ep_dir)
            self.assertTrue(res["success"])
            self.assertEqual(res["sceneCount"], 2)
            self.assertEqual(res["durationSec"], 16.0)

            bundle = json.loads((ep_dir / "episode_scenes.json").read_text(encoding="utf-8"))
            self.assertEqual(bundle["scenes"][0]["startSec"], 0.0)
            self.assertEqual(bundle["scenes"][1]["startSec"], 6.0)

    def test_key_concept_lifecycle_shortform_compile_and_nios_audit(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            kc_root = root / "study" / "key_concepts"

            init_res = library_cli.init_key_concept(
                subject_slug="physics",
                concept_slug="slope-as-rate-of-change",
                title="Slope as Rate of Change",
                concept_id="math.algebra.slope_as_rate",
                book_definition="The slope of a velocity-time graph represents acceleration.",
                key_concepts_dir=kc_root,
            )
            self.assertTrue(init_res["success"])
            kc_dir = Path(init_res["conceptDir"])
            self.assertEqual(init_res["concept"]["format"], "shortform")
            self.assertEqual(init_res["concept"]["compositionId"], "StudyJsonConceptShort")

            scenes_dir = kc_dir / "scenes"
            scenes_dir.mkdir(exist_ok=True)
            (scenes_dir / "s01_nios.json").write_text(
                json.dumps({
                    "kind": "nios_definition",
                    "durationSec": 12,
                    "luminance": "light",
                    "stageProps": {
                        "title": "NIOS 12th Definition",
                        "bookDefinition": "The slope of a velocity-time graph represents acceleration.",
                        "mustWriteKeywords": ["velocity-time graph", "acceleration"],
                        "kidIntuition": "Every second forward pushes speed upward.",
                    },
                }),
                encoding="utf-8",
            )
            comp = compile_scenes.compile_episode_scenes(kc_dir)
            self.assertTrue(comp["success"])
            bundle = json.loads((kc_dir / "episode_scenes.json").read_text(encoding="utf-8"))
            self.assertEqual(bundle["format"], "shortform")
            self.assertEqual(bundle["width"], 1080)
            self.assertEqual(bundle["height"], 1920)
            self.assertEqual(bundle["scenes"][0]["format"], "shortform")

            library_cli.set_key_concept_status(
                subject_slug="physics",
                concept_slug="slope-as-rate-of-change",
                status="ready",
                duration_sec=12.0,
                watched=True,
                key_concepts_dir=kc_root,
            )
            scanned = library_cli.scan_key_concepts(key_concepts_dir=kc_root)
            self.assertEqual(scanned["count"], 1)
            self.assertEqual(scanned["concepts"][0]["status"], "ready")
            self.assertTrue(scanned["concepts"][0]["watched"])

            meta = json.loads((kc_dir / "episode_meta.json").read_text(encoding="utf-8"))
            meta["niosExamNotes"]["mustWriteKeywords"] = ["velocity-time graph"]
            audit_res = audit_study_script.audit_study_text(
                "Picture climbing a playground ramp. Notice it's steeper every step forward! "
                "When we swap steps for seconds, steepness tells us how quickly speed climbs.",
                meta_data=meta,
            )
            self.assertTrue(audit_res["passed"])


if __name__ == "__main__":
    unittest.main()
