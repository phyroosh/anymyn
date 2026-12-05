#!/usr/bin/env python3
"""
ANYMYN Research & Verification Script: Part 9 — The Silent 1% Fee Leak
Calculates exact long-term compound fee drag using Python's standard library Decimal,
comparing an ultra-low-cost S&P 500 index fund (0.03% expense ratio) against a
1.00% annual fee (actively managed mutual fund, high-fee 401(k) option, or 1% AUM fee).
"""

from decimal import Decimal, ROUND_HALF_UP
import json


def round_cents(d: Decimal) -> Decimal:
    return d.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def ordinary_annuity_fv(monthly_pmt: Decimal, annual_rate: Decimal, years: int) -> Decimal:
    monthly_rate = annual_rate / Decimal("12")
    months = years * 12
    fv = monthly_pmt * (((Decimal("1") + monthly_rate) ** months - Decimal("1")) / monthly_rate)
    return round_cents(fv)


def compute_schedule(monthly_pmt: Decimal, gross_rate: Decimal, fee_low: Decimal, fee_high: Decimal, years: int) -> dict:
    net_low = gross_rate - fee_low
    net_high = gross_rate - fee_high
    principal = round_cents(monthly_pmt * Decimal(years * 12))

    fv_gross = ordinary_annuity_fv(monthly_pmt, gross_rate, years)
    fv_low_fee = ordinary_annuity_fv(monthly_pmt, net_low, years)
    fv_high_fee = ordinary_annuity_fv(monthly_pmt, net_high, years)

    wealth_lost = round_cents(fv_low_fee - fv_high_fee)
    pct_of_low_fee_portfolio_lost = round_cents((wealth_lost / fv_low_fee) * Decimal("100"))
    pure_growth_low_fee = round_cents(fv_low_fee - principal)
    pct_of_growth_lost = round_cents((wealth_lost / pure_growth_low_fee) * Decimal("100"))
    fee_drag_low_only = round_cents(fv_gross - fv_low_fee)

    return {
        "years": years,
        "principal_invested_usd": float(principal),
        "gross_balance_0_fee_usd": float(fv_gross),
        "low_fee_0_03_pct_balance_usd": float(fv_low_fee),
        "high_fee_1_00_pct_balance_usd": float(fv_high_fee),
        "wealth_lost_to_1_pct_fee_usd": float(wealth_lost),
        "percent_of_ending_portfolio_lost": float(pct_of_low_fee_portfolio_lost),
        "percent_of_investment_growth_lost": float(pct_of_growth_lost),
        "low_fee_0_03_total_drag_usd": float(fee_drag_low_only),
    }


monthly_deposit = Decimal("500.00")
gross_annual_return = Decimal("0.08")      # 8.00% conservative nominal US equity benchmark
low_expense_ratio = Decimal("0.0003")      # 0.03% (e.g., Vanguard VOO S&P 500 ETF)
high_annual_fee = Decimal("0.0100")        # 1.00% (typical active fund / 1% advisor fee / high-fee 401k)

# Also verify SEC Investor Bulletin 20-year benchmark ($100,000 lump sum @ 4% gross)
sec_lump_sum = Decimal("100000.00")
sec_gross = Decimal("0.04")
sec_years = 20
sec_025 = round_cents(sec_lump_sum * ((Decimal("1") + sec_gross - Decimal("0.0025")) ** sec_years))
sec_050 = round_cents(sec_lump_sum * ((Decimal("1") + sec_gross - Decimal("0.0050")) ** sec_years))
sec_100 = round_cents(sec_lump_sum * ((Decimal("1") + sec_gross - Decimal("0.0100")) ** sec_years))

# Direct annual fee cost per $10,000 invested
per_10k_low = round_cents(Decimal("10000.00") * low_expense_ratio)
per_10k_high = round_cents(Decimal("10000.00") * high_annual_fee)

schedule_40yr = compute_schedule(monthly_deposit, gross_annual_return, low_expense_ratio, high_annual_fee, 40)
schedule_30yr = compute_schedule(monthly_deposit, gross_annual_return, low_expense_ratio, high_annual_fee, 30)
schedule_20yr = compute_schedule(monthly_deposit, gross_annual_return, low_expense_ratio, high_annual_fee, 20)
schedule_10yr = compute_schedule(monthly_deposit, gross_annual_return, low_expense_ratio, high_annual_fee, 10)

results = {
    "project": "money-management-part-9",
    "series": "Money Management Skills You Need to Know",
    "part_number": 9,
    "title": "The Silent 1% Fee Leak",
    "parameters": {
        "monthly_deposit_usd": float(monthly_deposit),
        "annual_deposit_usd": float(monthly_deposit * Decimal("12")),
        "gross_annual_return": float(gross_annual_return),
        "low_cost_expense_ratio": float(low_expense_ratio),
        "high_cost_annual_fee": float(high_annual_fee),
        "primary_career_horizon_years": 40,
        "age_window": "25 to 65",
    },
    "annual_cost_per_10000_usd": {
        "low_cost_0_03_pct_usd": float(per_10k_low),
        "high_cost_1_00_pct_usd": float(per_10k_high),
        "fee_multiple": float(round_cents(per_10k_high / per_10k_low)),
    },
    "career_40_year_comparison": schedule_40yr,
    "milestones": {
        "year_10": schedule_10yr,
        "year_20": schedule_20yr,
        "year_30": schedule_30yr,
        "year_40": schedule_40yr,
    },
    "sec_investor_bulletin_20yr_lump_sum_verification": {
        "initial_investment_usd": float(sec_lump_sum),
        "gross_return": float(sec_gross),
        "years": sec_years,
        "fee_0_25_pct_balance_usd": float(sec_025),
        "fee_0_50_pct_balance_usd": float(sec_050),
        "fee_1_00_pct_balance_usd": float(sec_100),
        "sec_gap_025_vs_100_usd": float(round_cents(sec_025 - sec_100)),
    },
}

output_path = "/home/phyroosh/anymyn/videos/money-management-part-9/research/verified_calculations.json"
with open(output_path, "w") as f:
    json.dump(results, f, indent=2)

print(json.dumps(results, indent=2))
print(f"\nSaved verified calculations to {output_path}")
