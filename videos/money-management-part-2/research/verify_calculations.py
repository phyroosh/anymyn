#!/usr/bin/env python3
"""
ANYMYN Financial Verification Engine
Topic: Money Management Skills You Need to Know Part 2 — The 3-Bucket Cashflow Split (50/30/20)
Script: verify_calculations.py
"""

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path


def round_curr(val: Decimal) -> Decimal:
    return val.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def round_pct(val: Decimal) -> Decimal:
    return val.quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)


def calculate_schedule():
    # 1. Baseline Monthly Take-Home Income (Distinct from Part 1's ₹50,000)
    monthly_income = Decimal("60000.00")
    annual_income = monthly_income * Decimal("12")

    # 2. The Micro-Tracking & Single-Pot Failure Model
    # ~10 tiny daily expense entries across 30 days = 300 monthly manual decisions
    daily_logged_transactions = 10
    days_per_month = 30
    monthly_tracking_decisions = daily_logged_transactions * days_per_month  # 300
    annual_tracking_decisions = monthly_tracking_decisions * 12              # 3,600

    # Mixed single-pot collision example
    mixed_needs = Decimal("30000.00")
    mixed_drifted_wants = Decimal("27000.00")  # Unwalled discretionary overspend
    mixed_remaining_savings = monthly_income - mixed_needs - mixed_drifted_wants  # ₹3,000.00
    mixed_savings_rate = (mixed_remaining_savings / monthly_income) * Decimal("100.0")
    mixed_annual_savings = mixed_remaining_savings * Decimal("12")

    # 3. The 3-Bucket Cashflow Split (Balanced 50 / 30 / 20 Formula)
    needs_pct = Decimal("50.0")
    wants_pct = Decimal("30.0")
    future_pct = Decimal("20.0")

    assert needs_pct + wants_pct + future_pct == Decimal("100.0"), "Split must total 100%"

    bucket_needs_monthly = monthly_income * (needs_pct / Decimal("100.0"))    # ₹30,000.00
    bucket_wants_monthly = monthly_income * (wants_pct / Decimal("100.0"))    # ₹18,000.00
    bucket_future_monthly = monthly_income * (future_pct / Decimal("100.0"))  # ₹12,000.00

    assert bucket_needs_monthly + bucket_wants_monthly + bucket_future_monthly == monthly_income

    bucket_needs_annual = bucket_needs_monthly * Decimal("12")     # ₹360,000.00
    bucket_wants_annual = bucket_wants_monthly * Decimal("12")     # ₹216,000.00
    bucket_future_annual = bucket_future_monthly * Decimal("12")   # ₹144,000.00
    five_year_future_principal = bucket_future_annual * Decimal("5")  # ₹720,000.00

    # 4. Diagnostic Stress Test (If Needs Creep to 70%)
    crept_needs_pct = Decimal("70.0")
    crept_needs_monthly = monthly_income * (crept_needs_pct / Decimal("100.0"))  # ₹42,000.00
    squeezed_remaining = monthly_income - crept_needs_monthly                    # ₹18,000.00
    # If 20% Future You is protected, Wants collapses from 30% to 10% (₹6,000)
    squeezed_wants_if_future_protected = squeezed_remaining - bucket_future_monthly  # ₹6,000.00

    # 5. Decision Reduction & Savings Improvement
    bucket_setup_splits_monthly = 3
    decision_reduction_pct = (
        (Decimal(monthly_tracking_decisions - bucket_setup_splits_monthly) / Decimal(monthly_tracking_decisions))
        * Decimal("100.0")
    )
    annual_savings_advantage = bucket_future_annual - mixed_annual_savings

    data = {
        "metadata": {
            "topic": "Money Management Skills You Need to Know Part 2",
            "skill_name": "The 3-Bucket Cashflow Split (50/30/20)",
            "currency": "INR (₹)",
            "verification_engine": "Python 3 standard library Decimal (exact high-precision arithmetic)",
            "status": "VERIFIED_ACCURATE"
        },
        "monthly_income": {
            "amount": float(monthly_income),
            "spoken": "sixty thousand rupees",
            "annual_amount": float(annual_income),
            "annual_spoken": "seven hundred twenty thousand rupees"
        },
        "single_pot_and_micro_tracking_failure": {
            "monthly_tracking_decisions": monthly_tracking_decisions,
            "monthly_tracking_decisions_spoken": "three hundred",
            "annual_tracking_decisions": annual_tracking_decisions,
            "mixed_needs_monthly": float(mixed_needs),
            "mixed_drifted_wants_monthly": float(mixed_drifted_wants),
            "mixed_remaining_savings_monthly": float(mixed_remaining_savings),
            "mixed_savings_rate_percent": float(round_pct(mixed_savings_rate)),
            "mixed_annual_savings": float(mixed_annual_savings)
        },
        "three_bucket_system": {
            "needs_bucket": {
                "label": "Needs",
                "percentage": float(round_pct(needs_pct)),
                "percentage_spoken": "fifty percent",
                "monthly_amount": float(bucket_needs_monthly),
                "monthly_spoken": "thirty thousand rupees",
                "annual_amount": float(bucket_needs_annual)
            },
            "wants_bucket": {
                "label": "Wants",
                "percentage": float(round_pct(wants_pct)),
                "percentage_spoken": "thirty percent",
                "monthly_amount": float(bucket_wants_monthly),
                "monthly_spoken": "eighteen thousand rupees",
                "annual_amount": float(bucket_wants_annual)
            },
            "future_you_bucket": {
                "label": "Future You",
                "percentage": float(round_pct(future_pct)),
                "percentage_spoken": "twenty percent",
                "monthly_amount": float(bucket_future_monthly),
                "monthly_spoken": "twelve thousand rupees",
                "annual_amount": float(bucket_future_annual),
                "annual_spoken": "one hundred forty-four thousand rupees",
                "five_year_principal": float(five_year_future_principal)
            }
        },
        "needs_cap_diagnostic": {
            "safe_ceiling_percent": float(round_pct(needs_pct)),
            "danger_creep_percent": float(round_pct(crept_needs_pct)),
            "danger_creep_monthly": float(crept_needs_monthly),
            "remaining_for_wants_and_future": float(squeezed_remaining),
            "squeezed_wants_if_future_protected": float(squeezed_wants_if_future_protected)
        },
        "system_efficiency": {
            "automated_splits_per_month": bucket_setup_splits_monthly,
            "decision_reduction_percent": float(round_pct(decision_reduction_pct)),
            "annual_savings_advantage": float(annual_savings_advantage)
        },
        "behavioral_axioms": [
            "Decision Fatigue & Choice-Induced Depletion (Vohs, Baumeister et al., Journal of Personality and Social Psychology, 2008): Making hundreds of tiny purchase-tracking choices depletes self-control until people abandon budgets.",
            "Earmarking & Partitioning (Soman & Cheema, Journal of Marketing Research, 2011): Dividing cash into labeled separate containers creates natural cognitive boundaries that curb unplanned spending.",
            "Balanced Money Formula (Warren & Tyagi, All Your Worth, 2005): Capping essential Needs at 50% preserves household resilience while guaranteeing 30% guilt-free wants and 20% future wealth."
        ]
    }
    return data


if __name__ == "__main__":
    schedule_data = calculate_schedule()
    out_path = Path(__file__).parent / "verified_calculations.json"
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(schedule_data, f, indent=2)
    print(f"Calculations successfully verified and saved to {out_path.resolve()}")
