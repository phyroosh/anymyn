#!/usr/bin/env python3
"""
Verified financial math for learn-money-long-part-2:
"Where Every Paycheck Dollar Goes (4 Hidden Buckets)"
All calculations use exact Python Decimal arithmetic.
"""

from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

OUT_PATH = Path(__file__).resolve().parent / "verified_calculations.json"


def future_value_lump_sum(
    principal: Decimal, annual_rate_pct: Decimal, years: int
) -> Decimal:
    r = annual_rate_pct / Decimal("100")
    val = principal * ((Decimal("1") + r) ** years)
    return val.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def future_value_monthly_deposits(
    monthly_deposit: Decimal, annual_rate_pct: Decimal, months: int
) -> Decimal:
    r = (annual_rate_pct / Decimal("100")) / Decimal("12")
    balance = Decimal("0.00")
    for _ in range(months):
        balance = (balance + monthly_deposit) * (Decimal("1") + r)
    return balance.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def main() -> None:
    # Chapter 1: $1,000 Biweekly / Toy Paycheck Breakdown (US FICA + Federal Withholding)
    gross_paycheck = Decimal("1000.00")
    ss_rate = Decimal("6.20")
    medicare_rate = Decimal("1.45")
    fica_rate = ss_rate + medicare_rate  # 7.65%
    fica_tax = (gross_paycheck * fica_rate / Decimal("100")).quantize(
        Decimal("0.01"), rounding=ROUND_HALF_UP
    )  # $76.50
    est_fed_withholding = Decimal("143.50")  # ~14.35% illustrative fed+state slice
    total_taxes_withheld = fica_tax + est_fed_withholding  # $220.00
    take_home_pay = gross_paycheck - total_taxes_withheld  # $780.00

    # Chapter 2: Employer 401(k) Match (100% instant return, Vanguard avg promised match 4.7%)
    # Toy scale: $4,000/month salary ($48,000/yr), 4% match = $160/mo employee + $160/mo boss = $320/mo
    toy_monthly_employee = Decimal("160.00")
    toy_monthly_match = Decimal("160.00")
    toy_monthly_combined = toy_monthly_employee + toy_monthly_match  # $320/mo
    match_30yr_employee_only = future_value_monthly_deposits(
        toy_monthly_employee, Decimal("10.00"), 360
    )
    match_30yr_with_boss = future_value_monthly_deposits(
        toy_monthly_combined, Decimal("10.00"), 360
    )
    free_match_bonus_30yr = (match_30yr_with_boss - match_30yr_employee_only).quantize(
        Decimal("0.01"), rounding=ROUND_HALF_UP
    )

    # Chapter 3: Acorn vs Oak Tree Tax Lunchbox ($1,000 invested for 30 years @ 10% = $17,449.40)
    # Comparing 20% tax at start (Roth seed: $1,000 -> $800 after tax -> $13,959.52 tax-free)
    # vs 20% tax at end (Traditional: $1,000 grows to $17,449.40, minus 20% = $13,959.52 if same bracket;
    # or if tax rate rises to 25% later: $13,087.05 — showing Roth wins when future brackets rise,
    # AND showing $1,000 seed growing to $17,449 means you only paid $200 tax vs $3,489.88 on the harvest!)
    acorn_pretax = Decimal("1000.00")
    tax_rate_now = Decimal("20.00")
    acorn_tax_paid_now = (acorn_pretax * tax_rate_now / Decimal("100")).quantize(Decimal("0.01"))
    roth_after_tax_seed = acorn_pretax - acorn_tax_paid_now  # $800
    roth_harvest_30yr = future_value_lump_sum(roth_after_tax_seed, Decimal("10.00"), 30)  # $13,959.52
    trad_gross_harvest_30yr = future_value_lump_sum(acorn_pretax, Decimal("10.00"), 30)  # $17,449.40
    trad_tax_bill_20pct = (trad_gross_harvest_30yr * tax_rate_now / Decimal("100")).quantize(
        Decimal("0.01"), rounding=ROUND_HALF_UP
    )  # $3,489.88

    # Official 2026 IRS Contribution Limits (verified via IRS 2026 guidance)
    irs_2026_401k_limit = Decimal("24500.00")
    irs_2026_ira_limit = Decimal("7500.00")
    irs_2026_hsa_self_limit = Decimal("4400.00")
    irs_2026_hsa_family_limit = Decimal("8750.00")

    payload = {
        "episode": "learn-money-long-part-2",
        "title": "Where Every Paycheck Dollar Goes (4 Hidden Buckets)",
        "topic": "US Paycheck Breakdown, Payroll Taxes, 401(k) Employer Match, Roth vs Traditional IRA, and HSA",
        "currency": "USD",
        "sources": [
            "Internal Revenue Service (IRS) — 2026 Retirement Plan & HSA Contribution Limits ($24,500 401(k), $7,500 IRA, $4,400 self / $8,750 family HSA)",
            "Social Security Administration / IRS — FICA Payroll Tax Rate (6.2% Social Security + 1.45% Medicare = 7.65%)",
            "Vanguard — How America Saves Report (4.7% average promised employer match; 86% plan participation)",
            "S&P Dow Jones Indices — Long-Term S&P 500 Nominal Return Benchmark (~10% annualized)"
        ],
        "chapter_1_paycheck_slices": {
            "gross_paycheck_usd": float(gross_paycheck),
            "fica_tax_rate_pct": float(fica_rate),
            "fica_tax_usd": float(fica_tax),
            "est_income_withholding_usd": float(est_fed_withholding),
            "total_withheld_usd": float(total_taxes_withheld),
            "take_home_pay_usd": float(take_home_pay)
        },
        "chapter_2_employer_match": {
            "vanguard_avg_promised_match_pct": 4.7,
            "monthly_employee_deposit_usd": float(toy_monthly_employee),
            "monthly_boss_match_usd": float(toy_monthly_match),
            "thirty_yr_employee_only_usd": float(match_30yr_employee_only),
            "thirty_yr_with_match_usd": float(match_30yr_with_boss),
            "thirty_yr_free_match_value_usd": float(free_match_bonus_30yr)
        },
        "chapter_3_tax_lunchboxes": {
            "irs_2026_401k_limit_usd": float(irs_2026_401k_limit),
            "irs_2026_ira_limit_usd": float(irs_2026_ira_limit),
            "irs_2026_hsa_self_limit_usd": float(irs_2026_hsa_self_limit),
            "irs_2026_hsa_family_limit_usd": float(irs_2026_hsa_family_limit),
            "acorn_seed_usd": float(acorn_pretax),
            "roth_seed_tax_paid_now_usd": float(acorn_tax_paid_now),
            "roth_30yr_tax_free_harvest_usd": float(roth_harvest_30yr),
            "trad_30yr_gross_harvest_usd": float(trad_gross_harvest_30yr),
            "trad_30yr_tax_bill_20pct_usd": float(trad_tax_bill_20pct)
        }
    }

    OUT_PATH.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"Wrote verified calculations -> {OUT_PATH}")
    print(f"  Paycheck: $1,000 gross -> -$76.50 FICA -$143.50 Fed = ${take_home_pay} take-home")
    print(f"  Match 30yr ($160 + $160/mo @ 10%): ${match_30yr_with_boss} (free match share: ${free_match_bonus_30yr})")
    print(f"  Acorn->Oak ($1,000 @ 10% 30yr): ${trad_gross_harvest_30yr} (20% tax on oak = ${trad_tax_bill_20pct} vs $200 on seed)")


if __name__ == "__main__":
    main()
