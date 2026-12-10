#!/usr/bin/env python3
"""
Verified financial math for money-management-part-16:
"The Zero-Cookie Piggy Bank: Why a Big Tax Refund Means You Got Tricked"
All calculations use exact Python Decimal arithmetic.
"""

from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

OUT_PATH = Path(__file__).resolve().parent / "verified_calculations.json"


def future_value_monthly_deposits(
    monthly_deposit: Decimal, annual_rate_pct: Decimal, months: int
) -> Decimal:
    """Compute future value of end-of-month deposits compounded monthly."""
    r = (annual_rate_pct / Decimal("100")) / Decimal("12")
    balance = Decimal("0.00")
    for _ in range(months):
        balance = (balance + monthly_deposit) * (Decimal("1") + r)
    return balance.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def main() -> None:
    # IRS Filing Season Statistics (2026 cumulative through Oct 16, 2026 & 2025 full season)
    irs_2026_avg_refund = Decimal("3366.00")
    irs_2025_avg_refund = Decimal("3052.00")
    irs_2026_total_refunds_count = 110_802_000
    irs_2026_total_refunded_billions = Decimal("372.945")

    # Monthly and weekly over-withholding equivalent for the 2026 average refund
    monthly_over_withheld_2026 = (irs_2026_avg_refund / Decimal("12")).quantize(
        Decimal("0.01"), rounding=ROUND_HALF_UP
    )
    weekly_over_withheld_2026 = (irs_2026_avg_refund / Decimal("52")).quantize(
        Decimal("0.01"), rounding=ROUND_HALF_UP
    )

    # Toy-scale clean annual example: $60/week = $3,120/year (~average between 2025 & 2026)
    toy_weekly_usd = Decimal("60.00")
    toy_annual_52wk_usd = (toy_weekly_usd * Decimal("52")).quantize(
        Decimal("0.01"), rounding=ROUND_HALF_UP
    )
    toy_monthly_usd = (toy_annual_52wk_usd / Decimal("12")).quantize(
        Decimal("0.01"), rounding=ROUND_HALF_UP
    )

    # 1-year High-Yield Savings Account (4.00% APY) vs IRS 0% interest-free loan
    hysa_apy_pct = Decimal("4.00")
    irs_interest_earned = Decimal("0.00")
    hysa_1yr_2026_avg = future_value_monthly_deposits(monthly_over_withheld_2026, hysa_apy_pct, 12)
    hysa_1yr_interest_2026 = (hysa_1yr_2026_avg - irs_2026_avg_refund).quantize(
        Decimal("0.01"), rounding=ROUND_HALF_UP
    )

    # 30-year compounding comparison if $280.50/month is invested at 10.0% historical nominal S&P 500 avg
    sp500_nominal_pct = Decimal("10.00")
    total_principal_30yr = (monthly_over_withheld_2026 * Decimal("360")).quantize(
        Decimal("0.01"), rounding=ROUND_HALF_UP
    )
    invested_30yr_value = future_value_monthly_deposits(monthly_over_withheld_2026, sp500_nominal_pct, 360)

    payload = {
        "episode": "money-management-part-16",
        "title": "The Zero-Cookie Piggy Bank: Why a Big Tax Refund Means You Got Tricked",
        "topic": "IRS Tax Refund Over-Withholding, Form W-4 Paycheck Adjustment, and Cashflow Control",
        "currency": "USD",
        "sources": [
            "Internal Revenue Service (IRS) — 2026 Filing Season Statistics (cumulative through Oct 16, 2026: 110.802M refunds, $372.945B refunded, $3,366 average refund; 2025 comparison: $3,052 average refund)",
            "Internal Revenue Service (IRS) — Tax Withholding Estimator & Form W-4 (Employee's Withholding Certificate) Guidance",
            "S&P Dow Jones Indices / Historical S&P 500 Total Return Benchmark (~10% long-term nominal annualized return) & US High-Yield Savings (~4.00% APY)"
        ],
        "irs_refund_statistics": {
            "avg_refund_2026_usd": float(irs_2026_avg_refund),
            "avg_refund_2025_usd": float(irs_2025_avg_refund),
            "total_refunds_2026_count": irs_2026_total_refunds_count,
            "total_refunded_2026_billions_usd": float(irs_2026_total_refunded_billions),
            "monthly_over_withheld_2026_usd": float(monthly_over_withheld_2026),
            "weekly_over_withheld_2026_usd": float(weekly_over_withheld_2026)
        },
        "eli10_toy_scale": {
            "weekly_allowance_handed_over_usd": float(toy_weekly_usd),
            "annual_52_weeks_total_usd": float(toy_annual_52wk_usd),
            "monthly_equivalent_usd": float(toy_monthly_usd),
            "extra_cookies_earned_at_irs": 0
        },
        "one_year_hysa_comparison": {
            "hysa_apy_pct": float(hysa_apy_pct),
            "irs_interest_earned_usd": float(irs_interest_earned),
            "hysa_ending_balance_usd": float(hysa_1yr_2026_avg),
            "hysa_free_interest_earned_usd": float(hysa_1yr_interest_2026)
        },
        "thirty_year_investing_potential": {
            "monthly_redirect_usd": float(monthly_over_withheld_2026),
            "assumed_annual_return_pct": float(sp500_nominal_pct),
            "total_principal_30yr_usd": float(total_principal_30yr),
            "compounded_30yr_value_usd": float(invested_30yr_value)
        }
    }

    OUT_PATH.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(json.dumps(payload, indent=2))


if __name__ == "__main__":
    main()
