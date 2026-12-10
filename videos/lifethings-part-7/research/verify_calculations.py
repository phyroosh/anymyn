#!/usr/bin/env python3
"""
Verified Behavioral Science Research & Decimal Calculations for lifethings-part-7:
"The Crooked-Frog Trick: Why Making Something Yourself Makes You Love It 5x More"
Uses Python Decimal arithmetic for exact reproducibility.
"""

from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

OUT_PATH = Path(__file__).resolve().parent / "verified_calculations.json"


def main() -> None:
    # Norton, Mochon & Ariely (2012) Experiment 2 (Origami frogs & cranes)
    origami_builder_wtp_usd = Decimal("0.27")
    origami_non_builder_wtp_usd = Decimal("0.05")
    origami_valuation_multiplier = (
        origami_builder_wtp_usd / origami_non_builder_wtp_usd
    ).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

    # Norton, Mochon & Ariely (2012) Experiment 1 (IKEA storage boxes)
    box_builder_premium_pct = Decimal("63.0")

    payload = {
        "episode": "lifethings-part-7",
        "title": "The Crooked-Frog Trick: Why Making Something Yourself Makes You Love It 5x More",
        "topic": "The IKEA Effect: Effort-Driven Valuation, Motivation, and Creator Blind Spots",
        "currency": "USD",
        "sources": [
            {
                "citation": "Norton, M. I., Mochon, D., & Ariely, D. (2012). The IKEA Effect: When Labor Leads to Love. Journal of Consumer Psychology, 22(3), 453-460.",
                "finding": "Builders who assembled plain IKEA boxes were willing to pay 63% more than non-builders; amateur origami builders valued their own crooked paper frogs/cranes at $0.27 vs $0.05 from non-builders (~5.4x), almost matching expert-folded origami."
            }
        ],
        "origami_experiment": {
            "builder_willingness_to_pay_usd": float(origami_builder_wtp_usd),
            "outsider_willingness_to_pay_usd": float(origami_non_builder_wtp_usd),
            "multiplier_builder_over_outsider": float(origami_valuation_multiplier),
            "rounded_spoken_multiplier": 5
        },
        "ikea_box_experiment": {
            "builder_premium_pct": float(box_builder_premium_pct),
            "caveat": "The IKEA effect vanishes when people fail to finish building or destroy their creation—completion of personal effort is required."
        }
    }

    OUT_PATH.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(json.dumps(payload, indent=2))


if __name__ == "__main__":
    main()
