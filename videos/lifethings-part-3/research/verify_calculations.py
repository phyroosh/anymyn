#!/usr/bin/env python3
"""
Deterministic Decimal verification for lifethings-part-3:
Choice Overload & the Paradox of Choice (Iyengar & Lepper, 2000).
"""

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

OUT_PATH = Path(__file__).parent / "verified_calculations.json"

extensive_options = Decimal("24")
limited_options = Decimal("6")

extensive_stop_pct = Decimal("60")
limited_stop_pct = Decimal("40")

extensive_buy_pct = Decimal("3")
limited_buy_pct = Decimal("30")

option_reduction_factor = (extensive_options / limited_options).quantize(
    Decimal("0.01"), rounding=ROUND_HALF_UP
)
purchase_multiplier = (limited_buy_pct / extensive_buy_pct).quantize(
    Decimal("0.01"), rounding=ROUND_HALF_UP
)
overall_conversion_extensive_pct = (
    (extensive_stop_pct * extensive_buy_pct) / Decimal("100")
).quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)
overall_conversion_limited_pct = (
    (limited_stop_pct * limited_buy_pct) / Decimal("100")
).quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)
overall_conversion_ratio = (
    overall_conversion_limited_pct / overall_conversion_extensive_pct
).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

payload = {
    "topic": "Choice Overload & The Jam Study (Iyengar & Lepper 2000)",
    "sources": [
        "Iyengar, S. S., & Lepper, M. R. (2000). When choice is demotivating: Can one desire too much of a good thing? Journal of Personality and Social Psychology, 79(6), 995-1006.",
        "Experiment 1 Field Site: Draeger's Market, Menlo Park, California, USA."
    ],
    "extensive_display": {
        "flavors": int(extensive_options),
        "passersby_stopped_pct": int(extensive_stop_pct),
        "samplers_purchased_pct": int(extensive_buy_pct),
        "samplers_per_100_who_bought": int(extensive_buy_pct),
        "overall_passersby_purchased_pct": float(overall_conversion_extensive_pct),
    },
    "limited_display": {
        "flavors": int(limited_options),
        "passersby_stopped_pct": int(limited_stop_pct),
        "samplers_purchased_pct": int(limited_buy_pct),
        "samplers_per_100_who_bought": int(limited_buy_pct),
        "overall_passersby_purchased_pct": float(overall_conversion_limited_pct),
    },
    "option_reduction_ratio": float(option_reduction_factor),
    "sampler_purchase_multiplier": float(purchase_multiplier),
    "overall_passerby_purchase_multiplier": float(overall_conversion_ratio),
}

OUT_PATH.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
print(f"Verified calculations written to {OUT_PATH}")
print(json.dumps(payload, indent=2))
