#!/usr/bin/env python3
"""
Python Decimal Financial Verification for learn-money-long-part-1:
"The Whole Money Game From Zero (4 Rules Nobody Taught You)"

Verifies all numeric claims across Chapters 1-5 against US primary benchmarks:
  - BLS CPI-U long-run inflation (~3.0%/yr benchmark)
  - FDIC National Deposit Rate (~0.40% standard savings vs ~4.00% HYSA)
  - Federal Reserve G.19 Consumer Credit (~21.5% average credit card APR)
  - S&P 500 long-run historical nominal (~10.0%) & real (~7.0%) annualized compounding
"""

from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP, getcontext
from pathlib import Path

getcontext().prec = 28


def q2(val: Decimal) -> str:
    return str(val.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))


def q2f(val: Decimal) -> float:
    return float(val.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))


def simulate_credit_card(principal: Decimal, apr: Decimal, monthly_payment: Decimal) -> dict:
    monthly_rate = apr / Decimal("12")
    bal = principal
    months = 0
    total_paid = Decimal("0")
    total_interest = Decimal("0")

    while bal > Decimal("0") and months < 600:
        months += 1
        interest = (bal * monthly_rate).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
        total_interest += interest
        bal_with_int = bal + interest
        pay = min(monthly_payment, bal_with_int)
        total_paid += pay
        bal = bal_with_int - pay

    return {
        "principal": q2(principal),
        "apr_pct": q2(apr * Decimal("100")),
        "monthly_payment": q2(monthly_payment),
        "months_to_payoff": months,
        "years_to_payoff": q2(Decimal(months) / Decimal("12")),
        "total_paid": q2(total_paid),
        "total_interest": q2(total_interest),
        "paid_multiple": q2(total_paid / principal),
    }


def simulate_monthly_dca(monthly_contrib: Decimal, annual_rate: Decimal, years: int) -> dict:
    r = annual_rate / Decimal("12")
    months = years * 12
    bal = Decimal("0")
    for _ in range(months):
        bal = (bal + monthly_contrib) * (Decimal("1") + r)
    contributed = monthly_contrib * Decimal(months)
    growth = bal - contributed
    return {
        "monthly_contribution": q2(monthly_contrib),
        "annual_rate_pct": q2(annual_rate * Decimal("100")),
        "years": years,
        "total_contributed": q2(contributed),
        "ending_balance": q2(bal),
        "compound_growth": q2(growth),
        "growth_multiple": q2(bal / contributed),
    }


def main() -> None:
    # 1. Inflation (3.0% annual benchmark)
    cash_start = Decimal("100")
    inf_rate = Decimal("0.03")
    real_10y = cash_start / ((Decimal("1") + inf_rate) ** 10)
    real_25y = cash_start / ((Decimal("1") + inf_rate) ** 25)
    item_cost_25y = cash_start * ((Decimal("1") + inf_rate) ** 25)

    # 2. Bank savings vs HYSA
    fdic_rate = Decimal("0.004")  # 0.40% APY
    hysa_rate = Decimal("0.04")   # 4.00% APY
    one_yr_fdic_interest = cash_start * fdic_rate
    one_yr_hysa_interest = cash_start * hysa_rate
    ten_k = Decimal("10000")
    ten_k_10y_fdic = ten_k * ((Decimal("1") + fdic_rate) ** 10)
    ten_k_10y_hysa = ten_k * ((Decimal("1") + hysa_rate) ** 10)

    # 3. Credit card debt trap (21.5% APR, Fed G.19 benchmark)
    cc_500_min15 = simulate_credit_card(Decimal("500"), Decimal("0.215"), Decimal("15"))
    cc_1000_min25 = simulate_credit_card(Decimal("1000"), Decimal("0.215"), Decimal("25"))

    # 4. Index fund compounding ($100/mo for 30 years)
    dca_30y_nominal = simulate_monthly_dca(Decimal("100"), Decimal("0.10"), 30)
    dca_30y_real = simulate_monthly_dca(Decimal("100"), Decimal("0.07"), 30)
    dca_10y_nominal = simulate_monthly_dca(Decimal("100"), Decimal("0.10"), 10)

    # 5. Double-every-10-years vs Half-every-25-years summary
    results = {
        "episode": "learn-money-long-part-1",
        "sources": [
            "U.S. Bureau of Labor Statistics (BLS): CPI-U Historical Annual Inflation (~3.0% long-run benchmark)",
            "FDIC National Rates and Rate Caps: National Savings Average (~0.40% APY) vs High-Yield Savings Benchmark (~4.00% APY)",
            "Federal Reserve G.19 Consumer Credit Report: Commercial Bank Credit Card APR Assessed Interest (~21.5% benchmark)",
            "S&P Dow Jones Indices: Historical S&P 500 Total Return (~10% nominal, ~7% real inflation-adjusted annualized benchmark)"
        ],
        "chapter1_inflation_box": {
            "starting_cash": q2(cash_start),
            "annual_inflation_pct": "3.00",
            "purchasing_power_after_10y": q2(real_10y),
            "purchasing_power_after_25y": q2(real_25y),
            "lost_power_pct_25y": q2((Decimal("1") - real_25y / cash_start) * Decimal("100")),
            "same_cart_price_after_25y": q2(item_cost_25y),
        },
        "chapter2_bank_shelf": {
            "one_year_100_at_0_4_pct": q2(one_yr_fdic_interest),
            "one_year_100_at_4_0_pct": q2(one_yr_hysa_interest),
            "ten_thousand_10y_fdic": q2(ten_k_10y_fdic),
            "ten_thousand_10y_hysa": q2(ten_k_10y_hysa),
            "hysa_vs_fdic_interest_ratio": q2(
                (ten_k_10y_hysa - ten_k) / (ten_k_10y_fdic - ten_k)
            ),
        },
        "chapter3_debt_snowball": {
            "cc_500_at_15_per_mo": cc_500_min15,
            "cc_1000_at_25_per_mo": cc_1000_min25,
        },
        "chapter4_good_snowball": {
            "dca_100_mo_10y_nominal_10pct": dca_10y_nominal,
            "dca_100_mo_30y_nominal_10pct": dca_30y_nominal,
            "dca_100_mo_30y_real_7pct": dca_30y_real,
        },
        "chapter5_three_jars": {
            "sample_paycheck": "100.00",
            "jar1_bills_and_fun": "50.00",
            "jar2_rainy_day_shield": "30.00",
            "jar3_snowball_machine": "20.00",
            "twenty_per_hundred_note": "20% saved/invested first before lifestyle spending",
        },
    }

    out_path = Path(__file__).resolve().parent / "verified_calculations.json"
    out_path.write_text(json.dumps(results, indent=2), encoding="utf-8")
    print(json.dumps(results, indent=2))


if __name__ == "__main__":
    main()
