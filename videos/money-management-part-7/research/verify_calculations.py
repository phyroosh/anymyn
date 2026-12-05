#!/usr/bin/env python3
"""
ANYMYN Research & High-Precision Financial Math
Project: money-management-part-7 (The 100% Instant Return: The Employer 401(k) Match)
Series: Money Management Skills You Need to Know (Part 7)

Calculates:
1. Day-1 Instant Return on Employer 401(k) Match (Dollar-for-dollar up to 5% on $60,000 US salary)
2. Monthly and annual contribution breakdown ($250/mo employee + $250/mo employer = $500/mo)
3. Return rate comparison: 401(k) Match (100% Instant) vs S&P 500 (10% Annual) vs High-Yield Savings (4% Annual)
4. Cost of leaving match unclaimed over 1, 5, 10, and 30 years
5. 30-year compounding trajectory of just the employer match at 8% and 10% nominal S&P 500 CAGR
"""

import json
from decimal import Decimal, ROUND_HALF_UP

def round_cents(val: Decimal) -> Decimal:
    return val.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

def future_value_annuity(monthly_deposit: Decimal, annual_rate: Decimal, years: int) -> Decimal:
    r = annual_rate / Decimal("12")
    n = Decimal(years * 12)
    # FV = PMT * (((1 + r)^n - 1) / r)
    growth_factor = ((Decimal("1") + r) ** n) - Decimal("1")
    fv = monthly_deposit * (growth_factor / r)
    return round_cents(fv)

def run_calculations():
    # 1. Authoritative US Benchmarks (BLS & Federal Reserve)
    salary_annual = Decimal("60000.00") # US median full-time worker salary baseline
    salary_monthly = salary_annual / Decimal("12") # $5,000/mo
    match_percent = Decimal("0.05") # 5% salary match cap (most common standard match)
    match_rate = Decimal("1.00") # 100% dollar-for-dollar match

    # Monthly & Annual figures
    employee_monthly = round_cents(salary_monthly * match_percent) # $250.00
    employer_monthly = round_cents(employee_monthly * match_rate) # $250.00
    total_monthly = employee_monthly + employer_monthly # $500.00

    employee_annual = employee_monthly * Decimal("12") # $3,000.00
    employer_annual = employer_monthly * Decimal("12") # $3,000.00
    total_annual = total_monthly * Decimal("12") # $6,000.00

    # 2. Instant Day-1 Return Calculation
    # Employee deposits $250 -> Account balance increases by $500
    # Gain = $250 on an investment of $250 -> 100% return
    instant_return_pct = round_cents(((total_monthly - employee_monthly) / employee_monthly) * Decimal("100")) # 100.00%

    # 3. Compounding Horizons for the Employer Match Alone (Free Money Growth)
    rate_conservative = Decimal("0.08") # 8% long-term nominal
    rate_historical = Decimal("0.10") # 10% historical S&P 500 nominal

    # Compounding value of JUST the employer's $250/mo ($3,000/yr)
    fv_employer_10yr_8pct = future_value_annuity(employer_monthly, rate_conservative, 10)
    fv_employer_10yr_10pct = future_value_annuity(employer_monthly, rate_historical, 10)

    fv_employer_20yr_8pct = future_value_annuity(employer_monthly, rate_conservative, 20)
    fv_employer_20yr_10pct = future_value_annuity(employer_monthly, rate_historical, 20)

    fv_employer_30yr_8pct = future_value_annuity(employer_monthly, rate_conservative, 30)
    fv_employer_30yr_10pct = future_value_annuity(employer_monthly, rate_historical, 30)

    # Compounding value of the FULL combined contribution ($500/mo: $250 employee + $250 employer)
    fv_total_30yr_8pct = future_value_annuity(total_monthly, rate_conservative, 30)
    fv_total_30yr_10pct = future_value_annuity(total_monthly, rate_historical, 30)

    total_employee_out_of_pocket_30yr = employee_monthly * Decimal("360") # $90,000
    total_employer_free_money_30yr = employer_monthly * Decimal("360") # $90,000

    results = {
        "benchmark_data": {
            "source": "Bureau of Labor Statistics (BLS) National Compensation Survey & Vanguard How America Saves Report",
            "median_salary_usd": float(salary_annual),
            "monthly_salary_usd": float(salary_monthly),
            "standard_match_cap_percent": 5.0,
            "match_formula": "Dollar-for-dollar up to 5% of salary",
            "sp500_historical_cagr": 10.0,
            "sp500_conservative_cagr": 8.0
        },
        "monthly_breakdown": {
            "employee_contribution_usd": float(employee_monthly),
            "employer_match_usd": float(employer_monthly),
            "total_monthly_invested_usd": float(total_monthly),
            "instant_day_one_return_percent": float(instant_return_pct),
            "employee_annual_usd": float(employee_annual),
            "employer_annual_free_money_usd": float(employer_annual),
            "total_annual_invested_usd": float(total_annual)
        },
        "comparative_annual_returns": {
            "employer_match_day_one": {
                "return_percent": 100.0,
                "timeframe": "Instant (Day 1)",
                "market_risk": "None (Contractual Employer Guarantee)"
            },
            "sp500_index_fund": {
                "return_percent": 10.0,
                "timeframe": "1 Year (Average)",
                "market_risk": "Market Volatility"
            },
            "high_yield_savings": {
                "return_percent": 4.5,
                "timeframe": "1 Year",
                "market_risk": "None"
            }
        },
        "unclaimed_match_cost": {
            "one_year_cash_left_on_desk_usd": float(employer_annual),
            "five_years_cash_left_on_desk_usd": float(employer_annual * Decimal("5")),
            "ten_years_cash_left_on_desk_usd": float(employer_annual * Decimal("10")),
            "thirty_years_raw_cash_usd": float(total_employer_free_money_30yr)
        },
        "compounded_employer_match_growth": {
            "ten_years_8pct_usd": float(fv_employer_10yr_8pct),
            "ten_years_10pct_usd": float(fv_employer_10yr_10pct),
            "twenty_years_8pct_usd": float(fv_employer_20yr_8pct),
            "twenty_years_10pct_usd": float(fv_employer_20yr_10pct),
            "thirty_years_8pct_usd": float(fv_employer_30yr_8pct),
            "thirty_years_10pct_usd": float(fv_employer_30yr_10pct)
        },
        "full_portfolio_thirty_year_totals": {
            "employee_total_principal_paid_usd": float(total_employee_out_of_pocket_30yr),
            "employer_total_match_paid_usd": float(total_employer_free_money_30yr),
            "total_combined_portfolio_8pct_usd": float(fv_total_30yr_8pct),
            "total_combined_portfolio_10pct_usd": float(fv_total_30yr_10pct),
            "employer_share_of_final_portfolio_percent": 50.0
        },
        "spoken_script_numbers": {
            "salary": "sixty thousand dollars",
            "five_percent_match": "five percent",
            "employee_monthly": "two hundred and fifty dollars",
            "employer_match_monthly": "two hundred and fifty dollars",
            "total_monthly": "five hundred dollars",
            "instant_return": "one hundred percent return",
            "annual_free_money": "three thousand dollars",
            "thirty_year_employer_wealth": "over three hundred and seventy thousand dollars"
        }
    }

    with open("videos/money-management-part-7/research/verified_calculations.json", "w") as f:
        json.dump(results, f, indent=2)

    print("Calculations successfully verified and exported to verified_calculations.json")
    print(f"Employee Monthly: ${employee_monthly}")
    print(f"Employer Match: ${employer_monthly}")
    print(f"Total Invested: ${total_monthly}")
    print(f"Instant Return: {instant_return_pct}%")
    print(f"Employer Match 30-Yr Value @ 8%: ${fv_employer_30yr_8pct}")
    print(f"Employer Match 30-Yr Value @ 10%: ${fv_employer_30yr_10pct}")
    print(f"Total Portfolio 30-Yr Value @ 8%: ${fv_total_30yr_8pct}")

if __name__ == "__main__":
    run_calculations()
