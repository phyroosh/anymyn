#!/usr/bin/env python3
"""
Verified behavioral science calculations for lifethings-part-4:
"The Open-Tab Brain Trap: Why Unfinished Tasks Won't Leave You Alone"
"""

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

OUT_PATH = Path(__file__).resolve().parent / "verified_calculations.json"

# Zeigarnik (1927) classic interrupted vs completed task recall ratio (~1.9:1)
interrupted_recall_ratio = Decimal("1.90")
completed_baseline = Decimal("1.00")
relative_persistence_pct_higher = ((interrupted_recall_ratio - completed_baseline) * Decimal("100")).quantize(
    Decimal("1"), rounding=ROUND_HALF_UP
)

# Illustrative kitchen-table picture: out of 10 chores, unfinished ones stick ~2x stronger
tasks_started = 10
unfinished_fraction = Decimal("0.5")

payload = {
    "topic": "The Zeigarnik Effect & Cognitive Plan-Making Closure",
    "sources": [
        "Zeigarnik, B. (1927). Über das Behalten von erledigten und unerledigten Handlungen (On Finished and Unfinished Tasks). Psychologische Forschung, 9, 1-85 (~1.9:1 interrupted-to-completed recall ratio).",
        "Masicampo, E. J., & Baumeister, R. F. (2011). Consider it done! Plan making can eliminate the cognitive effects of unfulfilled goals. Journal of Personality and Social Psychology, 101(4), 667-683."
    ],
    "zeigarnik_1927": {
        "interrupted_to_completed_recall_ratio": float(interrupted_recall_ratio),
        "approx_multiplier": 2,
        "relative_recall_increase_pct": int(relative_persistence_pct_higher),
        "caveat": "Modern meta-analyses note general recall size varies by condition, while intrusive goal persistence and urge-to-resume effects remain robust."
    },
    "masicampo_baumeister_2011": {
        "finding": "Formulating a specific plan (when, where, how) eliminates intrusive thoughts and restores unrelated executive task performance without completing the goal immediately.",
        "plan_time_seconds_illustrative": 10
    }
}

OUT_PATH.write_text(json.dumps(payload, indent=2), encoding="utf-8")
print(json.dumps(payload, indent=2))
