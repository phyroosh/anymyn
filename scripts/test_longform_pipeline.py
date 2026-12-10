#!/usr/bin/env python3
"""Unit tests for ANYMYN Long-Form 16:9 pipeline utilities."""

from __future__ import annotations

import sys
import tempfile
import unittest
import wave
from pathlib import Path

SCRIPTS_DIR = Path(__file__).resolve().parent
ROOT_DIR = SCRIPTS_DIR.parent
sys.path.insert(0, str(SCRIPTS_DIR))

import audit_script
import finalize_episode
import generate_gemini_tts


def _write_dummy_wav(path: Path, frames: int = 4410, sample_rate: int = 24000) -> None:
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(b"\x10\x00" * frames)


class LongformPipelineTests(unittest.TestCase):
    def test_tts_chunking_and_wav_concat(self) -> None:
        para1 = "Imagine a single pizza sitting on your kitchen table. " * 15
        para2 = "Now picture five friends walking through the front door. " * 15
        long_text = f"{para1.strip()}\n\n{para2.strip()}"

        chunks = generate_gemini_tts.split_narration_chunks(long_text, max_chars=500)
        self.assertGreaterEqual(len(chunks), 3)
        for ch in chunks:
            self.assertLessEqual(len(ch), 500)

        with tempfile.TemporaryDirectory() as tmp:
            tmp_dir = Path(tmp)
            w1 = tmp_dir / "c1.wav"
            w2 = tmp_dir / "c2.wav"
            out = tmp_dir / "joined.wav"
            _write_dummy_wav(w1, frames=2400, sample_rate=24000)
            _write_dummy_wav(w2, frames=2400, sample_rate=24000)
            generate_gemini_tts.concatenate_wav_chunks([w1, w2], out, pause_ms=100)
            with wave.open(str(out), "rb") as wf:
                # 2400 + 2400 + 2400 (100ms @ 24kHz) = 7200 frames
                self.assertEqual(wf.getnframes(), 7200)

    def test_audit_script_longform_scales_number_budget(self) -> None:
        story_beat = (
            "Imagine a bright red piggy bank on your desk. "
            "You drop {n1} bucks inside every week. "
            "Your friend drops {n2} bucks in a glass jar. "
            "It's small at first. "
            "Then that jar turns into a huge snowball. "
            "Wait, how did that happen? "
            "Each coin makes baby coins. "
            "Soon those baby coins grow too. "
            "You don't need luck at all. "
            "You just let time do the heavy lifting. "
        )
        pairs = [
            ("two", "three"),
            ("four", "five"),
            ("six", "seven"),
            ("eight", "nine"),
            ("ten", "eleven"),
        ]
        # ~600 words with 10 distinct numbers (fails short budget <=6, passes longform scaled budget)
        spoken = " ".join(
            story_beat.format(n1=a, n2=b) for a, b in pairs * 2
        )

        short_res = audit_script.audit_spoken_text(spoken, format_kind="short")
        long_res = audit_script.audit_spoken_text(spoken, format_kind="longform")

        self.assertFalse(short_res["passed"])
        self.assertTrue(long_res["passed"], f"Expected longform pass, got: {long_res['findings']}")

    def test_finalize_parses_longform_constants_and_detects_format(self) -> None:
        constants_path = ROOT_DIR / "src" / "longform-showcase" / "constants.ts"
        scenes = finalize_episode.parse_scenes_from_constants(constants_path)
        self.assertEqual(len(scenes), 3)
        self.assertEqual(scenes[0]["chapterTitle"], "Why Quiet Money Multiplies")
        self.assertEqual(scenes[1]["startFrame"], 120)
        self.assertEqual(scenes[2]["durationFrames"], 120)

        with tempfile.TemporaryDirectory() as tmp:
            pdir = Path(tmp)
            fmt = finalize_episode.resolve_video_format(
                "auto", {"width": 1920, "height": 1080}, pdir
            )
            self.assertEqual(fmt, "longform")


if __name__ == "__main__":
    unittest.main()
