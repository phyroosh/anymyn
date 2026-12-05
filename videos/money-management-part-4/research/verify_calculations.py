#!/usr/bin/env python3
"""
ANYMYN Financial Verification Engine
Project: Money Management Skills You Need to Know: Part 4 — The Silent Thief: Lifestyle Creep
Authoritative math verification using Python Decimal for zero floating-point error.
"""

from decimal import Decimal, ROUND_HALF_UP
import json
from pathlib import Path

def money(val: Decimal) -> Decimal:
    return val.quantize(Decimal("1"), rounding=ROUND_HALF_UP)

def money_cents(val: Decimal) -> Decimal:
    return val.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

def calculate_sip_fv(monthly_p: Decimal, annual_rate_pct: Decimal, years: int) -> Decimal:
    """Computes Future Value of a monthly SIP annuity (end of period or beginning)."""
    r = (annual_rate_pct / Decimal("100")) / Decimal("12")
    n = Decimal(years * 12)
    # Standard beginning of month investment: FV = P * [((1+r)^n - 1) / r] * (1+r)
    compounded = ((Decimal("1") + r) ** n - Decimal("1")) / r
    fv = monthly_p * compounded * (Decimal("1") + r)
    return money(fv)

def main():
    # Base numbers from Part 2 & Part 3
    base_income = Decimal("60000")
    base_needs = Decimal("30000")      # 50%
    base_wants = Decimal("18000")      # 30%
    base_future = Decimal("12000")     # 20%
    base_buffer = Decimal("90000")     # 3 months Needs

    # The Raise Event
    raise_amount = Decimal("20000")    # +33.33% raise
    new_income = base_income + raise_amount  # ₹80,000

    # Scenario 1: Unconscious Lifestyle Creep (100% of raise absorbed into consumption)
    sc1_needs = base_needs + Decimal("12000")   # Upgraded rent, car EMI: ₹42,000
    sc1_wants = base_wants + Decimal("8000")    # Subscriptions, dining: ₹26,000
    sc1_future = base_future                    # Trapped at ₹12,000
    sc1_savings_rate = (sc1_future / new_income) * Decimal("100")  # 15.0%
    sc1_required_buffer = sc1_needs * Decimal("3")  # ₹126,000
    sc1_buffer_deficit = sc1_required_buffer - base_buffer  # ₹36,000 deficit!
    sc1_runway_months = money_cents(base_buffer / sc1_needs) # 2.14 months

    # Scenario 2: The 50% Raise Rule (Splitter Valve)
    # 50% of raise (₹10,000) to Future You, 50% (₹10,000) to lifestyle upgrades
    raise_to_future = raise_amount * Decimal("0.50")  # ₹10,000
    raise_to_lifestyle = raise_amount * Decimal("0.50") # ₹10,000

    sc2_future = base_future + raise_to_future  # ₹22,000/mo (+83.33% savings boost)
    sc2_needs = base_needs + Decimal("6000")    # ₹36,000 (45% of ₹80,000)
    sc2_wants = base_wants + Decimal("4000")    # ₹22,000 (27.5% of ₹80,000)
    sc2_savings_rate = money_cents((sc2_future / new_income) * Decimal("100"))  # 27.5%

    future_you_growth_pct = money_cents(((sc2_future - base_future) / base_future) * Decimal("100")) # +83.33%
    lifestyle_upgrade_pct = money_cents((raise_to_lifestyle / (base_needs + base_wants)) * Decimal("100")) # +20.83%

    # 5-Year Compounding Comparison at 11% Annual Market Return
    annual_market_cagr = Decimal("11.0")
    years = 5

    fv_sc1_lifestyle_creep = calculate_sip_fv(sc1_future, annual_market_cagr, years)
    fv_sc2_50pct_rule = calculate_sip_fv(sc2_future, annual_market_cagr, years)
    wealth_difference_5yr = fv_sc2_50pct_rule - fv_sc1_lifestyle_creep

    # 10-Year Compounding Comparison
    years_10 = 10
    fv_sc1_10yr = calculate_sip_fv(sc1_future, annual_market_cagr, years_10)
    fv_sc2_10yr = calculate_sip_fv(sc2_future, annual_market_cagr, years_10)
    wealth_difference_10yr = fv_sc2_10yr - fv_sc1_10yr

    results = {
        "series": "Money Management Skills You Need to Know",
        "episode_part": 4,
        "title": "The Silent Thief: Lifestyle Creep",
        "base_parameters": {
            "base_monthly_income": int(base_income),
            "base_needs_monthly": int(base_needs),
            "base_wants_monthly": int(base_wants),
            "base_future_monthly": int(base_future),
            "base_emergency_buffer": int(base_buffer),
            "base_savings_rate_pct": 20.0
        },
        "raise_event": {
            "raise_amount": int(raise_amount),
            "new_monthly_income": int(new_income),
            "income_increase_pct": 33.33
        },
        "scenario_1_lifestyle_creep_trap": {
            "description": "Entire ₹20,000 raise absorbed into upgraded consumption",
            "new_needs_monthly": int(sc1_needs),
            "new_wants_monthly": int(sc1_wants),
            "future_you_monthly": int(sc1_future),
            "savings_rate_pct": float(sc1_savings_rate),
            "new_required_3mo_buffer": int(sc1_required_buffer),
            "buffer_deficit": int(sc1_buffer_deficit),
            "buffer_runway_eroded_to_months": float(sc1_runway_months),
            "fragility_status": "Increased financial vulnerability despite higher salary"
        },
        "scenario_2_fifty_percent_raise_rule": {
            "description": "50% of raise (₹10,000) to Future You, 50% (₹10,000) to lifestyle upgrades",
            "allocated_to_future_you": int(raise_to_future),
            "allocated_to_lifestyle": int(raise_to_lifestyle),
            "new_future_you_monthly": int(sc2_future),
            "new_needs_monthly": int(sc2_needs),
            "new_wants_monthly": int(sc2_wants),
            "new_savings_rate_pct": float(sc2_savings_rate),
            "future_you_velocity_boost_pct": float(future_you_growth_pct),
            "lifestyle_upgrade_pct": float(lifestyle_upgrade_pct)
        },
        "compounding_5_years": {
            "assumed_annual_cagr_pct": float(annual_market_cagr),
            "duration_months": 60,
            "lifestyle_creep_corpus": int(fv_sc1_lifestyle_creep),
            "fifty_percent_rule_corpus": int(fv_sc2_50pct_rule),
            "wealth_bonus_earned": int(wealth_difference_5yr),
            "lifestyle_creep_corpus_lakhs": round(float(fv_sc1_lifestyle_creep) / 100000, 2),
            "fifty_percent_rule_corpus_lakhs": round(float(fv_sc2_50pct_rule) / 100000, 2),
            "wealth_bonus_lakhs": round(float(wealth_difference_5yr) / 100000, 2)
        },
        "compounding_10_years": {
            "duration_months": 120,
            "lifestyle_creep_corpus": int(fv_sc1_10yr),
            "fifty_percent_rule_corpus": int(fv_sc2_10yr),
            "wealth_bonus_earned": int(wealth_difference_10yr),
            "lifestyle_creep_corpus_lakhs": round(float(fv_sc1_10yr) / 100000, 2),
            "fifty_percent_rule_corpus_lakhs": round(float(fv_sc2_10yr) / 100000, 2),
            "wealth_bonus_lakhs": round(float(wealth_difference_10yr) / 100000, 2)
        },
        "behavioral_economic_theories": [
            "Duesenberry (1949), 'Income, Saving, and the Theory of Consumer Behavior': Ratchet Effect — Consumption habits resist downward adjustment once income rises.",
            "Brickman & Campbell (1971), 'Hedonic Relativism and Planning the Good Society': The Hedonic Treadmill — People rapidly adapt to luxury, treating luxuries as non-negotiable baselines.",
            "Thaler & Shefrin (1981), 'An Economic Theory of Self-Control': Pre-committing future wage increases into savings neutralizes loss aversion because the worker never lived on the raise."
        ]
    }

    out_path = Path("/home/phyroosh/anymyn/videos/money-management-part-4/research/verified_calculations.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(results, f, indent=2)

    print(f"Calculations verified and written to {out_path}")
    print(f"Base Income: ₹{base_income} -> New Income: ₹{new_income} (+₹{raise_amount})")
    print(f"Trap: Future You stays ₹{sc1_future}/mo -> 5-yr Corpus: ₹{fv_sc1_lifestyle_creep:,} ({round(float(fv_sc1_lifestyle_creep)/100000, 2)}L)")
    print(f"50% Rule: Future You surges to ₹{sc2_future}/mo (+83%) -> 5-yr Corpus: ₹{fv_sc2_50pct_rule:,} ({round(float(fv_sc2_50pct_rule)/100000, 2)}L)")
    print(f"Wealth Difference in 5 Years: +₹{wealth_difference_5yr:,} (+{round(float(wealth_difference_5yr)/100000, 2)} Lakhs)!")

if __name__ == "__main__":
    main()
