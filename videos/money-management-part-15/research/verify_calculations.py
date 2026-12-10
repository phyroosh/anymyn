#!/usr/bin/env python3
"""
Verified financial math for money-management-part-15:
"The Trust Report Card: Why One Tiny Number Saves You $100,000"
All calculations use exact Python Decimal arithmetic.
"""

from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

OUT_PATH = Path(__file__).resolve().parent / "verified_calculations.json"


def monthly_mortgage_payment(principal: Decimal, annual_rate_pct: Decimal, years: int) -> Decimal:
    """Compute fixed monthly P&I mortgage payment using exact Decimal."""
    r = (annual_rate_pct / Decimal("100")) / Decimal("12")
    n = years * 12
    one_plus_r_n = (Decimal("1") + r) ** n
    pmt = principal * (r * one_plus_r_n) / (one_plus_r_n - Decimal("1"))
    return pmt.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def main() -> None:
    principal = Decimal("300000.00")
    years = 30
    months = years * 12

    # Representative US 30-year fixed mortgage APR spread (Prime 760+ vs Sub-640 tier, ~1.60% spread per myFICO / Freddie Mac)
    prime_apr = Decimal("6.00")
    low_score_apr = Decimal("7.60")

    prime_monthly = monthly_mortgage_payment(principal, prime_apr, years)
    low_monthly = monthly_mortgage_payment(principal, low_score_apr, years)

    prime_total_paid = (prime_monthly * Decimal(months)).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
    low_total_paid = (low_monthly * Decimal(months)).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

    prime_total_interest = prime_total_paid - principal
    low_total_interest = low_total_paid - principal

    extra_monthly_cost = low_monthly - prime_monthly
    extra_lifetime_cost = low_total_paid - prime_total_paid

    # FICO Score official factor breakdown (myFICO)
    fico_payment_history_pct = Decimal("35")
    fico_amounts_owed_pct = Decimal("30")
    fico_top_two_combined_pct = fico_payment_history_pct + fico_amounts_owed_pct  # 65%

    # Credit utilization toy scale ($100 card limit)
    card_limit_usd = Decimal("100.00")
    ideal_spend_usd = Decimal("10.00")
    maxed_spend_usd = Decimal("95.00")
    ideal_util_pct = (ideal_spend_usd / card_limit_usd * Decimal("100")).quantize(Decimal("1"))
    maxed_util_pct = (maxed_spend_usd / card_limit_usd * Decimal("100")).quantize(Decimal("1"))

    payload = {
        "episode": "money-management-part-15",
        "title": "The Trust Report Card: Why One Tiny Number Saves You $100,000",
        "topic": "FICO Credit Scores, On-Time Payment History (35%), Low Credit Utilization <10% (30%), and Lifetime Borrowing Savings",
        "currency": "USD",
        "sources": [
            "myFICO / Fair Isaac Corporation — What's in My FICO Scores (35% Payment History, 30% Amounts Owed, 15% Length, 10% New Credit, 10% Credit Mix)",
            "myFICO Loan Savings Calculator & Freddie Mac Primary Mortgage Market Survey — 30-Year Fixed APR spread across 760+ vs 620–639 FICO tiers (~1.5%–1.6% APR gap)",
            "Consumer Financial Protection Bureau (CFPB) — Credit Reports & Scores Consumer Guidance (paying on time & keeping revolving utilization low, ideally single digits / under 30%)"
        ],
        "mortgage_comparison_30yr_300k": {
            "loan_principal_usd": float(principal),
            "term_years": years,
            "high_score_760_plus_apr_pct": float(prime_apr),
            "low_score_620_tier_apr_pct": float(low_score_apr),
            "high_score_monthly_pi_usd": float(prime_monthly),
            "low_score_monthly_pi_usd": float(low_monthly),
            "extra_monthly_cost_usd": float(extra_monthly_cost),
            "high_score_total_interest_usd": float(prime_total_interest),
            "low_score_total_interest_usd": float(low_total_interest),
            "extra_30yr_lifetime_cost_usd": float(extra_lifetime_cost)
        },
        "fico_weights_pct": {
            "payment_history": int(fico_payment_history_pct),
            "amounts_owed_utilization": int(fico_amounts_owed_pct),
            "top_two_habits_combined": int(fico_top_two_combined_pct),
            "length_of_history": 15,
            "new_credit": 10,
            "credit_mix": 10
        },
        "card_utilization_scale": {
            "card_limit_usd": float(card_limit_usd),
            "ideal_spend_usd": float(ideal_spend_usd),
            "ideal_utilization_pct": int(ideal_util_pct),
            "edge_spend_usd": float(maxed_spend_usd),
            "edge_utilization_pct": int(maxed_util_pct)
        }
    }

    OUT_PATH.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(json.dumps(payload, indent=2))


if __name__ == "__main__":
    main()
