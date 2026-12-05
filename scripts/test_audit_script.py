#!/usr/bin/env python3
"""Unit tests for scripts/audit_script.py ELI10 clarity & tone gate."""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPTS_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPTS_DIR))

from audit_script import audit_spoken_text, extract_spoken_text


class TestAuditScriptELI10(unittest.TestCase):
    def test_true_eli10_finance_bnpl_passes(self) -> None:
        script = (
            "Imagine buying a twenty-dollar pizza and feeling like you spent ZERO dollars. "
            "That's the sneaky magic behind Buy Now, Pay Later. "
            "Normally, handing over a whole twenty-dollar bill stings a tiny bit. "
            "That little sting is your brain's alarm bell yelling, Hey, slow down! "
            "But when a website says, Just give me five bucks today, five bucks feels like pocket change. "
            "Your brain's alarm stays fast asleep. "
            "So you buy the pizza. Then cool shoes. Then a new game. All for just five bucks. "
            "Until Friday hits, and four hungry five-dollar monsters all knock on your door at once. "
            "If your piggy bank is empty, the bank slaps you with a grumpy fine on top. "
            "Here's the cheat code: if you wouldn't gladly drop the full price today, don't slice it into pieces."
        )
        res = audit_spoken_text(script)
        self.assertTrue(res["passed"], f"Expected PASS, got {res['findings']}")
        self.assertGreaterEqual(res["eli10Score"], 90)
        self.assertLessEqual(res["metrics"]["fleschKincaidGrade"], 4.8)

    def test_true_eli10_brain_effort_passes(self) -> None:
        script = (
            "Ever try SO hard to fall asleep that your brain throws a midnight party instead? "
            "Same thing happens when you try way too hard on a test or a big game. "
            "You'd think trying harder makes you better, right? Nope. "
            "Think of your brain like playing a video game with two hands. "
            "When you're chill, both hands stay on the controller. You crush every level. "
            "But panic and squeeze too tight, and one hand drops the controller. "
            "It grabs a giant megaphone and screams at every tiny mistake! "
            "Now you're playing with one hand while someone yells in your ear. "
            "Next time you freeze up, stop squeezing. Take a breath. Give your brain both hands back."
        )
        res = audit_spoken_text(script)
        self.assertTrue(res["passed"], f"Expected PASS, got {res['findings']}")
        self.assertGreaterEqual(res["eli10Score"], 90)
        self.assertLessEqual(res["metrics"]["fleschKincaidGrade"], 4.5)

    def test_true_eli10_brain_spotlight_passes(self) -> None:
        script = (
            "Spilled juice on your shirt and feel like everyone's staring right at you? "
            "Good news. They didn't even look up. "
            "Scientists dared people to walk into a crowded room wearing a goofy bright yellow shirt. "
            "Afterward, those people were sure half the room stared at them. "
            "The real count? Almost four out of five missed it completely! "
            "Why does your brain trick you like that? "
            "Inside your skull sits a giant movie camera pointed straight at YOU. "
            "You think everyone's watching your movie. Nope! "
            "They're busy watching their own movie inside their own head. "
            "They're worrying about their hair, their text, or a weird joke from lunch. "
            "Relax. Nobody's watching your show."
        )
        res = audit_spoken_text(script)
        self.assertTrue(res["passed"], f"Expected PASS, got {res['findings']}")
        self.assertGreaterEqual(res["eli10Score"], 90)
        self.assertLessEqual(res["metrics"]["fleschKincaidGrade"], 4.8)

    def test_glossed_adult_term_passes(self) -> None:
        script = (
            "Imagine betting all your lunch money on one lemonade stand that might tip over. "
            "Pretty scary, right? Now picture owning one tiny sip from five hundred lemonade stands across town. "
            "If one stand has a rainy day, the rest keep pouring! "
            "Grown-ups call that big basket an index fund. "
            "You don't need to pick one lucky winner when you can own a tiny slice of the whole block."
        )
        res = audit_spoken_text(script)
        self.assertTrue(res["passed"], f"Glossed 'index fund' should pass, got {res['findings']}")

    def test_rejects_serious_yt_framing_and_unexplained_jargon(self) -> None:
        serious_script = (
            "Buy Now, Pay Later charges zero interest, so it is free. Do not ignore the hidden risk. "
            "Behavioral economists call this the pain of paying, while follow-up studies show shoppers spend twenty percent more. "
            "One mistimed paycheck triggers a thirty-five dollar overdraft fee, a seventy percent penalty. "
            "Redirect two hundred dollars into an index fund over thirty years at eight percent."
        )
        res = audit_spoken_text(serious_script)
        self.assertFalse(res["passed"])
        cats = {f["category"] for f in res["findings"]}
        self.assertIn("serious_yt_framing", cats)
        self.assertIn("jargon", cats)
        self.assertIn("unexplained_term", cats)
        self.assertIn("conversational_tone", cats)

    def test_rejects_stat_overload(self) -> None:
        dense_script = (
            "Imagine a jar with ten bucks. Next week add twenty bucks, then thirty bucks, then forty bucks. "
            "Wait fifty days and you get sixty percent more, or seventy bucks, then eighty bucks, then ninety bucks! "
            "That's a hundred bucks turning into two hundred bucks. We don't stop there."
        )
        res = audit_spoken_text(dense_script)
        self.assertFalse(res["passed"])
        cats = {f["category"] for f in res["findings"]}
        self.assertIn("number_overload", cats)

    def test_rejects_missing_story_toy_and_long_sentences(self) -> None:
        dry_script = (
            "Saving money every single month is very important because life can bring sudden bills that arrive without warning "
            "when people forget to plan ahead for tough weeks ahead of them. "
            "You should always keep extra cash ready in your account so you never stress out when emergencies happen suddenly."
        )
        res = audit_spoken_text(dry_script)
        self.assertFalse(res["passed"])
        cats = {f["category"] for f in res["findings"]}
        self.assertIn("missing_story_toy", cats)
        self.assertIn("sentence_length", cats)

    def test_tts_hygiene_rejects_digits_and_symbols(self) -> None:
        spoken = (
            "Imagine buying a $20 pizza today and paying 5 bucks later. "
            "That's why 4 out of 5 people fall for it, so don't get fooled!"
        )
        res = audit_spoken_text(spoken, tts_raw_text=spoken)
        self.assertFalse(res["passed"])
        cats = {f["category"] for f in res["findings"]}
        self.assertIn("tts_hygiene", cats)

    def test_markdown_extraction_and_cli_exit_codes(self) -> None:
        md = (
            "# Title\n**Metadata:** ignored\n\n---\n\n"
            "## 1. Full Spoken Script\n\n"
            "Imagine one tiny snowball at the top of a hill. "
            "At first it moves slow and looks super small. "
            "Then every bit of snow it picks up grabs more snow on its own. "
            "Soon it's huge while you're asleep! "
            "Don't kick your snowball while it's tiny.\n\n"
            "---\n\n## 2. Cadence Table\n| A | B |\n"
        )
        extracted = extract_spoken_text(md, is_markdown=True)
        self.assertNotIn("Metadata", extracted)
        self.assertNotIn("Cadence Table", extracted)
        self.assertIn("tiny snowball", extracted)

        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "script.md"
            p.write_text(md, encoding="utf-8")
            proc = subprocess.run(
                [sys.executable, str(SCRIPTS_DIR / "audit_script.py"), str(p), "--json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
            payload = json.loads(proc.stdout)
            self.assertTrue(payload["passed"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
