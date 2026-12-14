#!/usr/bin/env python3
"""
Verified financial math for money-management-part-17:
"The Fake-Sale Trick: Why '50% Off' Still Empties Your Wallet"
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
    # Toy-scale deceptive reference pricing example (FTC 16 CFR Part 233)
    fair_retail_price = Decimal("50.00")
    inflated_anchor_price = Decimal("100.00")
    advertised_discount_pct = Decimal("50.00")
    perceived_savings_illusion = (inflated_anchor_price - fair_retail_price).quantize(
        Decimal("0.01"), rounding=ROUND_HALF_UP
    )
    actual_wallet_outflow = -fair_retail_price

    # Skipping 2 unnecessary $50 impulse "half-off" buys per month = $100/month saved
    deals_skipped_per_month = 2
    monthly_reclaimed_usd = (fair_retail_price * Decimal(deals_skipped_per_month)).quantize(
        Decimal("0.01"), rounding=ROUND_HALF_UP
    )
    annual_reclaimed_usd = (monthly_reclaimed_usd * Decimal("12")).quantize(
        Decimal("0.01"), rounding=ROUND_HALF_UP
    )

    # Investing $100/month into a low-cost US S&P 500 index fund (~10% long-term nominal avg)
    sp500_nominal_pct = Decimal("10.00")
    invested_10yr = future_value_monthly_deposits(monthly_reclaimed_usd, sp500_nominal_pct, 120)
    invested_20yr = future_value_monthly_deposits(monthly_reclaimed_usd, sp500_nominal_pct, 240)
    invested_30yr = future_value_monthly_deposits(monthly_reclaimed_usd, sp500_nominal_pct, 360)

    principal_20yr = (monthly_reclaimed_usd * Decimal("240")).quantize(
        Decimal("0.01"), rounding=ROUND_HALF_UP
    )
    principal_30yr = (monthly_reclaimed_usd * Decimal("360")).quantize(
        Decimal("0.01"), rounding=ROUND_HALF_UP
    )

    payload = {
        "episode": "money-management-part-17",
        "title": "The Fake-Sale Trick: Why '50% Off' Still Empties Your Wallet",
        "topic": "Deceptive Retail Reference Pricing, Anchoring Bias, and Impulse Spending",
        "currency": "USD",
        "sources": [
            "Federal Trade Commission (FTC) — Guides Against Deceptive Pricing (16 CFR Part 233: Former Price Comparisons & Fictitious Pricing)",
            "Tversky & Kahneman (1974) / Ariely, Loewenstein & Prelec (2003, QJE) — Cognitive Anchoring & Arbitrary Valuation Coherence",
            "S&P Dow Jones Indices — Long-Term S&P 500 Nominal Total Return Benchmark (~10% annualized)"
        ],
        "fake_sale_anchor_example": {
            "actual_regular_value_usd": float(fair_retail_price),
            "inflated_anchor_sticker_usd": float(inflated_anchor_price),
            "advertised_discount_pct": float(advertised_discount_pct),
            "perceived_savings_illusion_usd": float(perceived_savings_illusion),
            "actual_wallet_change_usd": float(actual_wallet_outflow)
        },
        "impulse_leak_and_compounding": {
            "deals_skipped_per_month": deals_skipped_per_month,
            "monthly_reclaimed_usd": float(monthly_reclaimed_usd),
            "annual_reclaimed_usd": float(annual_reclaimed_usd),
            "assumed_annual_return_pct": float(sp500_nominal_pct),
            "ten_year_value_usd": float(invested_10yr),
            "twenty_year_principal_usd": float(principal_20yr),
            "twenty_year_value_usd": float(invested_20yr),
            "thirty_year_principal_usd": float(principal_30yr),
            "thirty_year_value_usd": float(invested_30yr)
        }
    }

    OUT_PATH.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"Wrote verified calculations -> {OUT_PATH}")
    print(f"  Monthly saved (2 x $50): ${monthly_reclaimed_usd}/mo = ${annual_reclaimed_usd}/yr")
    print(f"  20-year @ 10% APY: ${invested_20yr} (principal: ${principal_20yr})")
    print(f"  30-year @ 10% APY: ${invested_30yr} (principal: ${principal_30yr})")


if __name__ == "__main__":
    main()
