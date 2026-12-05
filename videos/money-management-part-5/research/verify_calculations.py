#!/usr/bin/env python3
"""
ANYMYN Financial Verification Engine: Part 5 (USA Localized)
Series: Money Management Skills You Need to Know — Part 5: The Compound Engine
Topic: Low-Cost S&P 500 Index Funds vs Cash Savings Account & Active Stock Picking
Target Market: United States (USD)

Calculations:
- Monthly Automated Investment: $500/month (standard US Roth IRA / 401(k) automated index contribution)
- Comparison:
    1. Cash in Standard U.S. Bank Savings Account (0.50% annual APY, FDIC national average)
    2. Low-Cost Broad S&P 500 Index Fund (10.0% nominal annualized CAGR - historical 100-year U.S. equity baseline)
    3. Long-run U.S. CPI Inflation: 3.0% annual inflation (purchasing power discount)
- Time Horizons: 5 Years (60 mo), 10 Years (120 mo), 15 Years (180 mo), 20 Years (240 mo), 30 Years (360 mo)
- SPIVA Evidence: 90%+ active fund managers underperform the S&P 500 over 15 years
"""

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

def round_cents(d: Decimal) -> Decimal:
    return d.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

def round_dollar(d: Decimal) -> Decimal:
    return d.quantize(Decimal("1"), rounding=ROUND_HALF_UP)

monthly_sip = Decimal("500")
bank_annual_rate = Decimal("0.005")  # 0.50% APY
bank_monthly_rate = bank_annual_rate / Decimal("12")

index_annual_rate = Decimal("0.10")  # 10.0% CAGR
index_monthly_rate = index_annual_rate / Decimal("12")

inflation_annual_rate = Decimal("0.03")  # 3.0% CPI

def calculate_sip_future_value(monthly_investment: Decimal, monthly_rate: Decimal, months: int, due: bool = True) -> Decimal:
    """
    Annuity Future Value formula:
    Ordinary: FV = P * [((1 + r)^n - 1) / r]
    Due (beginning of month): FV = P * [((1 + r)^n - 1) / r] * (1 + r)
    """
    one_plus_r = Decimal("1") + monthly_rate
    growth_factor = (one_plus_r ** months) - Decimal("1")
    fv = monthly_investment * (growth_factor / monthly_rate)
    if due:
        fv *= one_plus_r
    return fv

horizons = [
    {"label": "5_years", "months": 60, "years": 5},
    {"label": "10_years", "months": 120, "years": 10},
    {"label": "15_years", "months": 180, "years": 15},
    {"label": "20_years", "months": 240, "years": 20},
    {"label": "30_years", "months": 360, "years": 30},
]

results_by_horizon = {}
million_milestone_month = None

# Calculate monthly timeline up to 400 months to find exact $1,000,000 crossover
timeline = []
for m in range(1, 401):
    principal = monthly_sip * Decimal(m)
    bank_fv = calculate_sip_future_value(monthly_sip, bank_monthly_rate, m, due=True)
    index_fv = calculate_sip_future_value(monthly_sip, index_monthly_rate, m, due=True)
    
    # Check $1 Million ($1,000,000) crossover
    if index_fv >= Decimal("1000000") and million_milestone_month is None:
        million_milestone_month = m

for h in horizons:
    m = h["months"]
    yrs = h["years"]
    total_principal = monthly_sip * Decimal(m)
    
    bank_fv = calculate_sip_future_value(monthly_sip, bank_monthly_rate, m, due=True)
    index_fv = calculate_sip_future_value(monthly_sip, index_monthly_rate, m, due=True)
    
    # Inflation deflator: (1 + inflation_rate) ^ yrs
    inflation_deflator = (Decimal("1") + inflation_annual_rate) ** yrs
    
    bank_real_purchasing_power = bank_fv / inflation_deflator
    index_real_purchasing_power = index_fv / inflation_deflator
    
    nominal_advantage = index_fv - bank_fv
    compound_gain = index_fv - total_principal
    
    results_by_horizon[h["label"]] = {
        "months": m,
        "years": yrs,
        "total_principal_deposited": int(round_dollar(total_principal)),
        "bank_savings_nominal": int(round_dollar(bank_fv)),
        "bank_real_purchasing_power": int(round_dollar(bank_real_purchasing_power)),
        "bank_real_loss_vs_principal": int(round_dollar(total_principal - bank_real_purchasing_power)),
        "index_fund_nominal": int(round_dollar(index_fv)),
        "index_real_purchasing_power": int(round_dollar(index_real_purchasing_power)),
        "nominal_wealth_advantage": int(round_dollar(nominal_advantage)),
        "pure_compound_interest_earned": int(round_dollar(compound_gain)),
        "growth_multiplier_vs_principal": float(round_cents(index_fv / total_principal))
    }

verified_payload = {
    "version": "2.0-usa",
    "target_market": "United States",
    "currency": "USD",
    "currency_symbol": "$",
    "monthly_contribution_usd": int(monthly_sip),
    "assumptions": {
        "index_fund_cagr_annual": float(index_annual_rate),
        "bank_savings_apy_annual": float(bank_annual_rate),
        "long_run_us_inflation_annual": float(inflation_annual_rate),
        "compounding_frequency": "monthly",
        "spiva_active_manager_underperformance_pct": 90.0,
        "milestone_one_million_month": million_milestone_month,
        "milestone_one_million_years": round(million_milestone_month / 12, 1)
    },
    "key_10_year_milestone": {
        "total_contributed": results_by_horizon["10_years"]["total_principal_deposited"],
        "bank_cash_balance": results_by_horizon["10_years"]["bank_savings_nominal"],
        "bank_real_purchasing_loss": results_by_horizon["10_years"]["bank_real_loss_vs_principal"],
        "index_fund_balance": results_by_horizon["10_years"]["index_fund_nominal"],
        "pure_compound_growth": results_by_horizon["10_years"]["pure_compound_interest_earned"],
        "wealth_advantage_over_bank": results_by_horizon["10_years"]["nominal_wealth_advantage"],
        "spoken_script_anchor": "one hundred three thousand dollars"
    },
    "horizons": results_by_horizon
}

out_path = Path(__file__).parent / "verified_calculations.json"
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(verified_payload, f, indent=2)

print("=" * 60)
print("  ANYMYN VERIFIED FINANCIAL CALCULATIONS — PART 5 (USA)")
print("=" * 60)
print(f"Monthly Investment:       ${monthly_sip:,.0f} / month")
print(f"10-Year Principal:        ${results_by_horizon['10_years']['total_principal_deposited']:,}")
print(f"10-Year Bank Cash:        ${results_by_horizon['10_years']['bank_savings_nominal']:,}")
print(f"10-Year Bank Real Loss:  -${results_by_horizon['10_years']['bank_real_loss_vs_principal']:,}")
print(f"10-Year Index Engine:     ${results_by_horizon['10_years']['index_fund_nominal']:,}")
print(f"10-Year Pure Compound:   +${results_by_horizon['10_years']['pure_compound_interest_earned']:,}")
print(f"$1 Million Milestone:     Month {million_milestone_month} ({million_milestone_month / 12:.1f} years)")
print("=" * 60)
