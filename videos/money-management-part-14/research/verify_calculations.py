#!/usr/bin/env python3
"""
Verified financial math for money-management-part-14:
"The Subscription Leak: Why Tiny Monthly Charges Drain Your Wallet"
All calculations use exact Python Decimal arithmetic.
"""

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

OUT_PATH = Path(__file__).resolve().parent / "verified_calculations.json"

# C+R Research consumer subscription study (USD, monthly averages)
estimated_monthly_usd = Decimal("86.00")
actual_monthly_usd = Decimal("219.00")
monthly_blind_spot_usd = actual_monthly_usd - estimated_monthly_usd  # $133.00/mo
annual_blind_spot_usd = monthly_blind_spot_usd * Decimal("12")      # $1,596.00/yr
annual_actual_usd = actual_monthly_usd * Decimal("12")              # $2,628.00/yr
ratio_actual_to_guess = (actual_monthly_usd / estimated_monthly_usd).quantize(
    Decimal("0.01"), rounding=ROUND_HALF_UP
)

# Future value of redirecting the $133/mo blind spot into a 10% annual S&P 500 index fund
monthly_rate = Decimal("0.10") / Decimal("12")

def fv_monthly_sip(monthly_pmt: Decimal, years: int) -> Decimal:
    months = years * 12
    bal = Decimal("0")
    for _ in range(months):
        bal = (bal + monthly_pmt) * (Decimal("1") + monthly_rate)
    return bal.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

fv_10yr = fv_monthly_sip(monthly_blind_spot_usd, 10)
fv_20yr = fv_monthly_sip(monthly_blind_spot_usd, 20)
fv_30yr = fv_monthly_sip(monthly_blind_spot_usd, 30)

payload = {
    "topic": "Forgotten Monthly Subscriptions & Autopay Blind Spot",
    "currency": "USD",
    "sources": [
        "C+R Research Subscription Service Statistics Study (US consumers: $86 estimated vs $219 actual monthly spend, 42% forgotten subscriptions, 74% say recurring charges fly under the radar)",
        "Federal Trade Commission (FTC) Negative Option / Click-to-Cancel Rulemaking & Enforcement Records on dark-pattern subscription friction",
        "Historical S&P 500 Nominal Total Return Benchmark (~10% annualized pre-inflation)"
    ],
    "monthly_spend_usd": {
        "estimated_guess": float(estimated_monthly_usd),
        "actual_itemized": float(actual_monthly_usd),
        "hidden_blind_spot": float(monthly_blind_spot_usd),
        "actual_to_guess_ratio": float(ratio_actual_to_guess),
    },
    "annual_totals_usd": {
        "actual_annual_spend": float(annual_actual_usd),
        "hidden_annual_leak": float(annual_blind_spot_usd),
    },
    "survey_percentages": {
        "forgot_paid_unused_subscription_pct": 42,
        "easy_to_forget_recurring_charges_pct": 74,
    },
    "reinvested_blind_spot_10pct_annual": {
        "monthly_contribution_usd": float(monthly_blind_spot_usd),
        "10_year_value_usd": float(fv_10yr),
        "20_year_value_usd": float(fv_20yr),
        "30_year_value_usd": float(fv_30yr),
    },
}

OUT_PATH.write_text(json.dumps(payload, indent=2), encoding="utf-8")
print(json.dumps(payload, indent=2))
