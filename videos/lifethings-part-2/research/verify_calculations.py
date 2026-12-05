#!/usr/bin/env python3
"""
Deterministic Decimal verification for lifethings-part-2:
The Spotlight Effect (Gilovich, Medvec, & Savitsky 2000; Savitsky, Epley, & Gilovich 2001).
"""

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

OUT_PATH = Path(__file__).parent / "verified_calculations.json"

estimated_noticed_pct = Decimal("50")
actual_noticed_pct = Decimal("23")

unnoticed_pct = Decimal("100") - actual_noticed_pct
overestimation_gap_pct = estimated_noticed_pct - actual_noticed_pct
overestimation_ratio = (estimated_noticed_pct / actual_noticed_pct).quantize(
    Decimal("0.01"), rounding=ROUND_HALF_UP
)
four_in_five_pct = Decimal("80")

payload = {
    "topic": "The Spotlight Effect (Gilovich, Medvec & Savitsky 2000; Savitsky, Epley & Gilovich 2001)",
    "sources": [
        "Gilovich, T., Medvec, V. H., & Savitsky, K. (2000). The spotlight effect in social judgment: An egocentric bias in estimates of the salience of one's own actions and appearance. Journal of Personality and Social Psychology, 78(2), 211-222.",
        "Savitsky, K., Epley, N., & Gilovich, T. (2001). Do others judge us as harshly as we think? Overestimating the impact of our failures, shortcomings, and mishaps. Journal of Personality and Social Psychology, 81(1), 44-56."
    ],
    "estimated_noticed_pct": int(estimated_noticed_pct),
    "actual_noticed_pct": int(actual_noticed_pct),
    "unnoticed_pct": int(unnoticed_pct),
    "overestimation_gap_pct_points": int(overestimation_gap_pct),
    "overestimation_multiplier": float(overestimation_ratio),
    "more_than_double": bool(overestimation_ratio > Decimal("2.0")),
    "almost_four_out_of_five": {
        "unnoticed_pct": int(unnoticed_pct),
        "four_out_of_five_pct": int(four_in_five_pct),
        "difference_pct_points": int(four_in_five_pct - unnoticed_pct),
    },
}

OUT_PATH.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
print(f"Verified calculations written to {OUT_PATH}")
print(json.dumps(payload, indent=2))
