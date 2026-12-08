#!/usr/bin/env python3
"""
Verified Behavioral Science Math & Ratios for lifethings-part-5:
"The Sticky-Bubblegum Brain Trap: Why One Mean Comment Ruins Ten Nice Ones"
Uses Python Decimal arithmetic for exact reproducibility.
"""

from __future__ import annotations

import json
from decimal import Decimal
from pathlib import Path


def main() -> None:
    # Gottman (1994) 5:1 positivity-to-negativity emotional balance ratio
    positives_needed_per_negative = Decimal("5")
    negative_events = Decimal("1")
    balance_ratio = positives_needed_per_negative / negative_events

    # Illustrative scenario: 10 compliments vs 1 harsh comment
    compliments_received = Decimal("10")
    harsh_comments_received = Decimal("1")
    net_positivity_surplus_over_5_to_1 = compliments_received - (harsh_comments_received * balance_ratio)

    # Savoring hold window (Hanson 2013 / Bryant & Veroff 2007 positive savoring ~10-20s)
    savoring_seconds_min = 10
    savoring_seconds_upper = 20

    payload = {
        "episode": "lifethings-part-5",
        "title": "The Sticky-Bubblegum Brain Trap: Why One Mean Comment Ruins Ten Nice Ones",
        "topic": "Negativity Bias, 5:1 Positivity Balance Ratio, and Positive Savoring",
        "sources": [
            {
                "citation": "Baumeister, R. F., Bratslavsky, E., Finkenauer, C., & Vohs, K. D. (2001). Bad Is Stronger Than Good. Review of General Psychology, 5(4), 323-370.",
                "finding": "Across attention, memory, feedback, and emotion, negative events trigger faster, stronger, and longer-lasting psychological impact than equally intense positive events."
            },
            {
                "citation": "Rozin, P., & Royzman, E. B. (2001). Negativity Bias, Negativity Dominance, and Contagion. Personality and Social Psychology Review, 5(4), 296-320.",
                "finding": "Negative entities carry greater psychological weight and resist dilution unless outweighed by multiple positive experiences."
            },
            {
                "citation": "Gottman, J. M. (1994). What Predicts Divorce? / Gottman Institute Conflict Interaction Studies.",
                "finding": "Stable, healthy interactions maintain at least a 5:1 ratio of positive to negative moments during conflict."
            },
            {
                "citation": "Bryant, F. B., & Veroff, J. (2007). Savoring: A New Model of Positive Experience; Hanson, R. (2013). Hardwiring Happiness.",
                "finding": "Sustaining mindful attention on a positive experience for ~10-20 seconds supports consolidation into implicit emotional memory."
            }
        ],
        "negativity_asymmetry": {
            "gottman_positive_to_negative_ratio": int(balance_ratio),
            "illustrative_compliments": int(compliments_received),
            "illustrative_harsh_comment": int(harsh_comments_received),
            "effective_surplus_after_5_to_1_weight": int(net_positivity_surplus_over_5_to_1),
            "caveat": "Exact emotional weight ratios vary by context and relationship closeness; 5:1 reflects Gottman's conflict interaction benchmark."
        },
        "savoring_antidote": {
            "hold_window_seconds_min": savoring_seconds_min,
            "hold_window_seconds_upper": savoring_seconds_upper
        }
    }

    out_path = Path(__file__).resolve().parent / "verified_calculations.json"
    out_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"Verified calculations written -> {out_path}")
    print(json.dumps(payload, indent=2))


if __name__ == "__main__":
    main()
