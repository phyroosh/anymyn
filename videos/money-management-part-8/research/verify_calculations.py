#!/usr/bin/env python3
"""
ANYMYN Research & Verification Script: Part 8 — The Roth IRA Tax Shield
Calculates exact compound growth, tax savings, and seed vs orchard comparisons
using Python's standard library Decimal.
"""

from decimal import Decimal, ROUND_HALF_UP
import json

def round_cents(d: Decimal) -> Decimal:
    return d.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

# Parameters
monthly_contribution = Decimal('500.00')  # $500/month ($6,000/year, comfortably under $7,000 IRS limit)
annual_contribution = monthly_contribution * Decimal('12') # $6,000/year
annual_return = Decimal('0.08')  # 8.0% historical nominal annualized return (S&P 500 conservative)
monthly_rate = annual_return / Decimal('12')
years = 30
months = years * 12

# Ordinary annuity future value: PMT * [((1 + r)^n - 1) / r]
# Monthly compounding
fv_portfolio = monthly_contribution * (((Decimal('1') + monthly_rate) ** months - Decimal('1')) / monthly_rate)
fv_portfolio = round_cents(fv_portfolio)

total_principal_contributed = monthly_contribution * Decimal(months)
total_principal_contributed = round_cents(total_principal_contributed)

total_compound_growth = fv_portfolio - total_principal_contributed

# Tax impact: Assuming a 20% effective tax rate in retirement (Federal + State blend)
tax_rate = Decimal('0.20')
taxes_owed_traditional_taxable = round_cents(total_compound_growth * tax_rate)
taxes_owed_roth_ira = Decimal('0.00')
net_in_pocket_roth = fv_portfolio
net_in_pocket_taxable = fv_portfolio - taxes_owed_traditional_taxable

# Single Annual Contribution comparison ($7,000 full IRA limit seed)
single_seed = Decimal('7000.00')
single_orchard_30yr = round_cents(single_seed * ((Decimal('1') + annual_return) ** years))
single_growth_30yr = single_orchard_30yr - single_seed
single_tax_saved = round_cents(single_growth_30yr * tax_rate)

results = {
    "project": "money-management-part-8",
    "series": "Money Management Skills You Need to Know",
    "part_number": 8,
    "title": "The Roth IRA Tax Shield",
    "parameters": {
        "monthly_deposit_usd": float(monthly_contribution),
        "annual_deposit_usd": float(annual_contribution),
        "annual_return_cagr": float(annual_return),
        "time_horizon_years": years,
        "retirement_tax_rate": float(tax_rate),
        "single_year_max_contribution_limit_usd": float(single_seed)
    },
    "monthly_annuity_30_year_schedule": {
        "total_principal_invested_usd": float(total_principal_contributed),
        "final_portfolio_balance_usd": float(fv_portfolio),
        "pure_compound_growth_usd": float(total_compound_growth),
        "taxes_owed_in_taxable_account_usd": float(taxes_owed_traditional_taxable),
        "taxes_owed_in_roth_ira_usd": float(taxes_owed_roth_ira),
        "tax_free_wealth_shielded_usd": float(taxes_owed_traditional_taxable),
        "growth_ratio": float(round_cents(total_compound_growth / total_principal_contributed))
    },
    "single_deposit_seed_vs_orchard": {
        "seed_usd": float(single_seed),
        "orchard_30_year_value_usd": float(single_orchard_30yr),
        "pure_growth_usd": float(single_growth_30yr),
        "tax_saved_usd": float(single_tax_saved),
        "growth_multiple": float(round_cents(single_orchard_30yr / single_seed))
    },
    "milestones": {
        "year_10": {
            "balance_usd": float(round_cents(monthly_contribution * (((Decimal('1') + monthly_rate) ** 120 - Decimal('1')) / monthly_rate))),
            "invested_usd": float(monthly_contribution * 120)
        },
        "year_20": {
            "balance_usd": float(round_cents(monthly_contribution * (((Decimal('1') + monthly_rate) ** 240 - Decimal('1')) / monthly_rate))),
            "invested_usd": float(monthly_contribution * 240)
        },
        "year_30": {
            "balance_usd": float(fv_portfolio),
            "invested_usd": float(total_principal_contributed),
            "compound_growth_usd": float(total_compound_growth),
            "tax_saved_usd": float(taxes_owed_traditional_taxable)
        }
    }
}

print(json.dumps(results, indent=2))

with open("/home/phyroosh/anymyn/videos/money-management-part-8/research/verified_calculations.json", "w") as f:
    json.dump(results, f, indent=2)

print("\nSaved verified calculations to videos/money-management-part-8/research/verified_calculations.json")
