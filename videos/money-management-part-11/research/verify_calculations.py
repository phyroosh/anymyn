#!/usr/bin/env python3
"""
ANYMYN Research & Verification Script: Part 11 — The Triple-Tax-Free Vault (The HSA)
Calculates exact 30-year compounding & three-gate tax impact using Python Decimal:
Comparing $4,400/year of gross paycheck (2026 IRS self-only HSA limit, Rev. Proc. 2025-19)
across:
  1. Invested HSA (via payroll Section 125: 0% income tax, 0% FICA, 0% growth tax, 0% medical exit tax)
  2. Roth IRA (22% income + 7.65% FICA paid upfront at Gate 1, 0% growth/exit tax)
  3. Taxable Brokerage (22% income + 7.65% FICA paid upfront at Gate 1, 15% LTCG tax on growth at Gate 3)
  4. Uninvested Cash HSA (0.45% average cash interest / spent annually)
At 8.00% annual nominal US equity benchmark (monthly compounding, matching Parts 8, 9, 10)
plus a 7.97% net (0.03% VOO expense ratio) sanity check.
"""

from decimal import Decimal, ROUND_HALF_UP
import json
import os


def round_cents(d: Decimal) -> Decimal:
    return d.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def simulate_monthly(annual_contribution: Decimal, annual_rate: Decimal, years: int = 30) -> dict:
    """Ordinary annuity compounded monthly (contribution = annual / 12 each month)."""
    monthly_pmt = annual_contribution / Decimal("12")
    monthly_rate = annual_rate / Decimal("12")
    balance = Decimal("0")
    total_contributed = Decimal("0")
    snapshots = {}

    for m in range(1, years * 12 + 1):
        balance = balance * (Decimal("1") + monthly_rate) + monthly_pmt
        total_contributed += monthly_pmt
        if m % 120 == 0:  # Years 10, 20, 30
            yr = m // 12
            snapshots[f"year_{yr}"] = {
                "year": yr,
                "balance_usd": float(round_cents(balance)),
                "contributed_usd": float(round_cents(total_contributed)),
                "growth_usd": float(round_cents(balance - total_contributed)),
            }

    return {
        "annual_contribution_usd": float(round_cents(annual_contribution)),
        "monthly_contribution_usd": float(round_cents(monthly_pmt)),
        "total_contributed_usd": float(round_cents(total_contributed)),
        "ending_gross_balance_usd": float(round_cents(balance)),
        "total_compound_growth_usd": float(round_cents(balance - total_contributed)),
        "snapshots": snapshots,
    }


gross_paycheck_annual = Decimal("4400.00")  # 2026 IRS self-only HSA limit (Rev. Proc. 2025-19)
income_tax_rate = Decimal("0.22")           # 22% federal marginal bracket
fica_rate = Decimal("0.0765")               # 7.65% Social Security + Medicare payroll tax
combined_entry_tax = income_tax_rate + fica_rate  # 29.65%
ltcg_tax_rate = Decimal("0.15")             # 15% long-term capital gains tax

gross_equity_rate = Decimal("0.08")         # 8.00% benchmark (Parts 8, 9, 10)
net_index_rate = Decimal("0.0797")          # 7.97% net of 0.03% index fee
cash_hsa_rate = Decimal("0.0045")           # 0.45% typical cash HSA interest

# 1. Invested HSA (0% entry tax via payroll, 0% growth tax, 0% medical exit tax)
hsa_gross = simulate_monthly(gross_paycheck_annual, gross_equity_rate, years=30)
hsa_end = Decimal(str(hsa_gross["ending_gross_balance_usd"]))

# 2. Roth IRA (29.65% tax paid upfront at Gate 1 -> $3,095.40/yr net invested; 0% exit tax)
after_tax_annual = round_cents(gross_paycheck_annual * (Decimal("1") - combined_entry_tax))
roth_gross = simulate_monthly(after_tax_annual, gross_equity_rate, years=30)
roth_end = Decimal(str(roth_gross["ending_gross_balance_usd"]))

# 3. Taxable Brokerage (29.65% tax upfront -> $3,095.40/yr invested; 15% LTCG on growth at exit)
brokerage_gross = simulate_monthly(after_tax_annual, gross_equity_rate, years=30)
brokerage_growth = Decimal(str(brokerage_gross["total_compound_growth_usd"]))
brokerage_exit_tax = round_cents(brokerage_growth * ltcg_tax_rate)
brokerage_net_end = round_cents(Decimal(str(brokerage_gross["ending_gross_balance_usd"])) - brokerage_exit_tax)

# 4. Traditional 401(k) on same $4,400 gross paycheck (pays 7.65% FICA upfront -> $4,063.40/yr; 22% tax at exit)
trad_401k_annual = round_cents(gross_paycheck_annual * (Decimal("1") - fica_rate))
trad_401k_gross = simulate_monthly(trad_401k_annual, gross_equity_rate, years=30)
trad_401k_exit_tax = round_cents(Decimal(str(trad_401k_gross["ending_gross_balance_usd"])) * income_tax_rate)
trad_401k_net_end = round_cents(Decimal(str(trad_401k_gross["ending_gross_balance_usd"])) - trad_401k_exit_tax)

# 5. Uninvested Cash HSA (if left sitting in 0.45% cash instead of index fund)
cash_hsa = simulate_monthly(gross_paycheck_annual, cash_hsa_rate, years=30)
cash_hsa_end = Decimal(str(cash_hsa["ending_gross_balance_usd"]))

# 6. Net-of-fee (0.03% expense ratio) check for HSA
hsa_net_fee = simulate_monthly(gross_paycheck_annual, net_index_rate, years=30)

# Tax & Lead Calculations
upfront_tax_saved_per_year = round_cents(gross_paycheck_annual * combined_entry_tax)
upfront_tax_saved_30_yrs = round_cents(upfront_tax_saved_per_year * Decimal("30"))
hsa_lead_over_brokerage = round_cents(hsa_end - brokerage_net_end)
hsa_lead_over_roth = round_cents(hsa_end - roth_end)
hsa_lead_over_trad_401k = round_cents(hsa_end - trad_401k_net_end)
hsa_lead_over_cash_hsa = round_cents(hsa_end - cash_hsa_end)

results = {
    "project": "money-management-part-11",
    "series": "Money Management Skills You Need to Know",
    "part_number": 11,
    "title": "The Triple-Tax-Free Vault: The HSA",
    "sources": {
        "irs_2026_limits": "IRS Rev. Proc. 2025-19 ($4,400 self-only / $8,750 family; +$1,000 catch-up age 55+)",
        "irs_hsa_rules": "IRS Publication 969 (triple tax advantage, Section 125 FICA exemption, age 65 20% penalty waiver)",
        "ebri_hsa_investing_rate": "EBRI HSA Database (only ~18% of HSA holders invest beyond cash)",
        "fidelity_retiree_healthcare_2026": "Fidelity 2026 Retiree Health Care Cost Estimate ($185,500 average single retiree out-of-pocket medical cost)",
    },
    "parameters": {
        "gross_paycheck_allocation_annual_usd": float(gross_paycheck_annual),
        "hsa_2026_family_limit_usd": 8750.0,
        "income_tax_bracket": float(income_tax_rate),
        "fica_payroll_tax": float(fica_rate),
        "combined_entry_tax_rate": float(combined_entry_tax),
        "ltcg_exit_tax_rate": float(ltcg_tax_rate),
        "annual_nominal_return": float(gross_equity_rate),
        "time_horizon_years": 30,
        "compounding": "monthly (ordinary annuity)",
    },
    "accounts_30_year_comparison": {
        "invested_hsa": {
            **hsa_gross,
            "entry_tax_paid_usd": 0.0,
            "exit_tax_paid_medical_usd": 0.0,
            "net_after_tax_wealth_usd": float(hsa_end),
        },
        "roth_ira_same_gross_paycheck": {
            **roth_gross,
            "entry_tax_lost_30_yrs_usd": float(upfront_tax_saved_30_yrs),
            "exit_tax_paid_usd": 0.0,
            "net_after_tax_wealth_usd": float(roth_end),
        },
        "trad_401k_same_gross_paycheck": {
            **trad_401k_gross,
            "entry_fica_lost_30_yrs_usd": float(round_cents(gross_paycheck_annual * fica_rate * Decimal("30"))),
            "exit_income_tax_paid_usd": float(trad_401k_exit_tax),
            "net_after_tax_wealth_usd": float(trad_401k_net_end),
        },
        "taxable_brokerage_same_gross_paycheck": {
            **brokerage_gross,
            "entry_tax_lost_30_yrs_usd": float(upfront_tax_saved_30_yrs),
            "exit_ltcg_tax_paid_usd": float(brokerage_exit_tax),
            "net_after_tax_wealth_usd": float(brokerage_net_end),
        },
        "cash_hsa_uninvested_0_45_pct": {
            **cash_hsa,
            "net_after_tax_wealth_usd": float(cash_hsa_end),
        },
    },
    "key_advantages": {
        "upfront_tax_saved_per_year_usd": float(upfront_tax_saved_per_year),
        "upfront_tax_saved_30_yrs_usd": float(upfront_tax_saved_30_yrs),
        "hsa_beats_taxable_brokerage_by_usd": float(hsa_lead_over_brokerage),
        "hsa_beats_roth_ira_by_usd": float(hsa_lead_over_roth),
        "hsa_beats_trad_401k_by_usd": float(hsa_lead_over_trad_401k),
        "hsa_beats_cash_hsa_by_usd": float(hsa_lead_over_cash_hsa),
        "hsa_net_of_0_03_pct_fee_usd": hsa_net_fee["ending_gross_balance_usd"],
        "hsa_growth_multiple_on_principal": float(round_cents(hsa_end / Decimal(str(hsa_gross["total_contributed_usd"])))),
    },
}

out_path = "/home/phyroosh/anymyn/videos/money-management-part-11/research/verified_calculations.json"
os.makedirs(os.path.dirname(out_path), exist_ok=True)
with open(out_path, "w") as f:
    json.dump(results, f, indent=2)

print(json.dumps(results, indent=2))
print(f"\nSaved verified calculations to {out_path}")
