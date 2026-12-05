#!/usr/bin/env python3
"""Quantitative curve model for Yerkes-Dodson inverted-U arousal-performance demonstration."""
from decimal import Decimal, ROUND_HALF_UP
import json
from pathlib import Path


def performance_index(effort_pct: int) -> Decimal:
    """Normalized inverted-U curve peaking at 60% calibrated effort (100 index)."""
    x = Decimal(effort_pct)
    peak = Decimal("60")
    spread = Decimal("40")
    val = Decimal("100") * (Decimal("1") - ((x - peak) / spread) ** 2)
    if val < Decimal("10"):
        val = Decimal("10")
    return val.quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)


def main() -> None:
    points = [
        {"effort_pct": e, "zone": (
            "under_engaged" if e < 35 else ("calibrated_sweet_spot" if e <= 75 else "over_effort_redline")
        ), "performance_index": float(performance_index(e))}
        for e in (20, 40, 60, 80, 95)
    ]
    payload = {
        "topic": "The Effort Paradox (Yerkes-Dodson & Wegner Ironic Process Theory)",
        "sources": [
            "Yerkes & Dodson (1908), Journal of Comparative Neurology and Psychology, 18(5), 459-482",
            "Wegner (1994), Psychological Review, 101(1), 34-52"
        ],
        "optimal_effort_pct": 60,
        "peak_performance_index": 100.0,
        "redline_effort_pct": 95,
        "redline_performance_index": float(performance_index(95)),
        "curve_points": points,
    }
    out_path = Path(__file__).resolve().parent / "verified_calculations.json"
    out_path.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(payload, indent=2))


if __name__ == "__main__":
    main()
