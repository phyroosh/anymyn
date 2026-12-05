#!/usr/bin/env python3
"""
ANYMYN Research & Verification Script: Part 10 — The 10-Year Head Start
Calculates exact long-term compound divergence using Python's standard library Decimal,
comparing an Early Starter ($500/mo from age 25 to 35, then $0/mo to age 65) against
a Late Starter ($500/mo from age 35 to 65), at an 8.00% annual nominal US equity benchmark
(monthly compounding, matching Parts 8 and 9 methodology), plus a 7.97% net (0.03% VOO fee) check.
"""

from decimal import Decimal, ROUND_HALF_UP
import json


def round_cents(d: Decimal) -> Decimal:
    return d.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def simulate_monthly(monthly_pmt: Decimal, annual_rate: Decimal, start_age: int, contrib_end_age: int, final_age: int) -> dict:
    """Month-by-month simulation (ordinary annuity: deposit at end of each month)."""
    monthly_rate = annual_rate / Decimal("12")
    balance = Decimal("0")
    total_contributed = Decimal("0")
    age_snapshots = {}

    total_months = (final_age - 25) * 12
    for m in range(1, total_months + 1):
        current_age = 25 + (m - 1) / 12
        # Interest accrues on existing balance, then contribution is added if within window
        balance = balance * (Decimal("1") + monthly_rate)
        if start_age <= current_age < contrib_end_age:
            balance += monthly_pmt
            total_contributed += monthly_pmt

        if m % 12 == 0:
            age_reached = 25 + (m // 12)
            if age_reached in (35, 45, 55, 65):
                age_snapshots[f"age_{age_reached}"] = {
                    "age": age_reached,
                    "balance_usd": float(round_cents(balance)),
                    "total_contributed_usd": float(round_cents(total_contributed)),
                    "total_growth_usd": float(round_cents(balance - total_contributed)),
                }

    return {
        "total_contributed_usd": float(round_cents(total_contributed)),
        "ending_balance_age_65_usd": float(round_cents(balance)),
        "total_compound_growth_usd": float(round_cents(balance - total_contributed)),
        "growth_multiple_on_principal": float(round_cents(balance / total_contributed)) if total_contributed > 0 else 0.0,
        "snapshots": age_snapshots,
    }


monthly_deposit = Decimal("500.00")
gross_rate = Decimal("0.08")          # 8.00% conservative nominal US equity benchmark
net_index_rate = Decimal("0.0797")    # 8.00% - 0.03% Vanguard VOO expense ratio

early_gross = simulate_monthly(monthly_deposit, gross_rate, start_age=25, contrib_end_age=35, final_age=65)
late_gross = simulate_monthly(monthly_deposit, gross_rate, start_age=35, contrib_end_age=65, final_age=65)
continuous_gross = simulate_monthly(monthly_deposit, gross_rate, start_age=25, contrib_end_age=65, final_age=65)

early_net = simulate_monthly(monthly_deposit, net_index_rate, start_age=25, contrib_end_age=35, final_age=65)
late_net = simulate_monthly(monthly_deposit, net_index_rate, start_age=35, contrib_end_age=65, final_age=65)

# Advantage metrics (8.00% benchmark)
early_end = Decimal(str(early_gross["ending_balance_age_65_usd"]))
late_end = Decimal(str(late_gross["ending_balance_age_65_usd"]))
continuous_end = Decimal(str(continuous_gross["ending_balance_age_65_usd"]))

lead_usd = round_cents(early_end - late_end)
cash_saved_usd = Decimal("180000.00") - Decimal("60000.00")
cost_of_waiting_10_yrs_if_continuing = round_cents(continuous_end - late_end)

# Monthly deposit required for Late Starter (35-65) to equal Early Starter's age-65 balance
monthly_r = gross_rate / Decimal("12")
fv_factor_30yr = ((Decimal("1") + monthly_r) ** 360 - Decimal("1")) / monthly_r
catchup_monthly_pmt = round_cents(early_end / fv_factor_30yr)
catchup_total_principal = round_cents(catchup_monthly_pmt * Decimal("360"))

results = {
    "project": "money-management-part-10",
    "series": "Money Management Skills You Need to Know",
    "part_number": 10,
    "title": "The 10-Year Head Start",
    "parameters": {
        "monthly_deposit_usd": float(monthly_deposit),
        "annual_deposit_usd": float(monthly_deposit * Decimal("12")),
        "annual_nominal_return": float(gross_rate),
        "compounding": "monthly (end-of-month ordinary annuity)",
        "age_window": "25 to 65",
    },
    "benchmark_8_pct": {
        "early_starter_25_to_35_then_stop": early_gross,
        "late_starter_35_to_65_continuous": late_gross,
        "continuous_25_to_65": continuous_gross,
        "comparison": {
            "early_principal_usd": 60000.0,
            "late_principal_usd": 180000.0,
            "late_put_in_more_cash_usd": float(cash_saved_usd),
            "late_cash_multiple": 3.0,
            "early_beats_late_by_usd": float(lead_usd),
            "early_beats_late_pct": float(round_cents((lead_usd / late_end) * Decimal("100"))),
            "cost_of_waiting_10_yrs_for_continuous_investor_usd": float(cost_of_waiting_10_yrs_if_continuing),
            "catchup_monthly_payment_needed_at_35_usd": float(catchup_monthly_pmt),
            "catchup_total_cash_needed_at_35_usd": float(catchup_total_principal),
        },
    },
    "net_0_03_pct_index_fee_check": {
        "early_ending_balance_usd": early_net["ending_balance_age_65_usd"],
        "late_ending_balance_usd": late_net["ending_balance_age_65_usd"],
        "early_beats_late_by_usd": float(
            round_cents(
                Decimal(str(early_net["ending_balance_age_65_usd"]))
                - Decimal(str(late_net["ending_balance_age_65_usd"]))
            )
        ),
    },
}

output_path = "/home/phyroosh/anymyn/videos/money-management-part-10/research/verified_calculations.json"
with open(output_path, "w") as f:
    json.dump(results, f, indent=2)

print(json.dumps(results, indent=2))
print(f"\nSaved verified calculations to {output_path}")
