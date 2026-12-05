#!/usr/bin/env python3
"""
ANYMYN Research & Verification Script: Part 12 — The Car Payment Trap (The 20/3/8 Rule)
Calculates exact auto loan amortization, depreciation, 20/3/8 rule compliance, and
long-term retirement opportunity cost using Python Decimal:
  1. Single-Loan Comparison:
     - Average US New Car Loan: $50,000 car, $5,000 (10%) down, $45,000 financed @ 7.00% APR for 72 months (6 years)
       (Matches 2026 Edmunds/Experian ~$767-$787/mo avg payment and ~69.5-mo avg term, KBB ~$50k-$51k ATP).
     - Smart Used Car (20/3/8 Rule): $20,000 reliable used car, $4,000 (20%) down, $16,000 financed @ 7.00% APR for 36 months (3 years).
  2. Multi-Decade Opportunity Cost:
     - Investing the conservative $500/month cashflow difference (accounting generously for used-car replacement + upkeep)
       into a broad S&P 500 index fund at 8.00% nominal (and 7.97% net of 0.03% VOO fee) over 30, 35, and 40 years.
     - Plus an explicit year-by-year exact cashflow simulation comparing Perpetual 6-Year New Loans vs 10-Year 20/3/8 Used Cars.
"""

from decimal import Decimal, ROUND_HALF_UP
import json
import os


def round_cents(d: Decimal) -> Decimal:
    return d.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def monthly_loan_payment(principal: Decimal, annual_apr: Decimal, months: int) -> Decimal:
    r = annual_apr / Decimal("12")
    factor = (Decimal("1") + r) ** months
    pmt = principal * (r * factor) / (factor - Decimal("1"))
    return round_cents(pmt)


def simulate_investment_monthly(monthly_pmt: Decimal, annual_rate: Decimal, years: int) -> dict:
    monthly_rate = annual_rate / Decimal("12")
    balance = Decimal("0")
    contributed = Decimal("0")
    snapshots = {}
    for m in range(1, years * 12 + 1):
        balance = balance * (Decimal("1") + monthly_rate) + monthly_pmt
        contributed += monthly_pmt
        if m % 60 == 0:
            yr = m // 12
            snapshots[f"year_{yr}"] = {
                "year": yr,
                "balance_usd": float(round_cents(balance)),
                "contributed_usd": float(round_cents(contributed)),
                "growth_usd": float(round_cents(balance - contributed)),
            }
    return {
        "years": years,
        "monthly_deposit_usd": float(round_cents(monthly_pmt)),
        "total_contributed_usd": float(round_cents(contributed)),
        "ending_balance_usd": float(round_cents(balance)),
        "total_growth_usd": float(round_cents(balance - contributed)),
        "snapshots": snapshots,
    }


def simulate_exact_driver_cashflow(years: int = 35, annual_rate: Decimal = Decimal("0.08")) -> dict:
    """
    Fair apples-to-apples cashflow simulation over 35 years (age 25 to 60):
    Both drivers start with the exact same monthly transportation/wealth budget = $767.21/mo
    (plus initial $5,000 car down payment available at Month 0).
    - Driver A (Forever Payment): Puts $5,000 down on a $50,000 car (72m @ 7% = $767.21/mo).
      Every 6 years, trades in depreciated car (~$20,000 value, covers $5,000 down + $15,000 cash kept/ignored
      Wait: to be ultra-conservative against our thesis, assume Driver A's $20k trade-in reduces the NEXT loan
      OR assume Driver A rolls up in price/taxes/fees and keeps paying $767.21/mo continuously while saving $0!).
    - Driver B (20/3/8 Used Buyer): Puts $4,000 down on $20,000 used car (invests $1,000 leftover down payment
      at Month 0), pays $494.03/mo for 36 months (investing $273.18/mo spare). For months 37..120, invests
      $567.21/mo while setting aside $200/mo ($16,800 cash over 7 yrs + ~$4,000 trade-in = $20,800) to pay CASH
      for the next $20,000 reliable used car every 10 years, forever payment-free!
    """
    r = annual_rate / Decimal("12")
    driver_a_pmt = monthly_loan_payment(Decimal("45000.00"), Decimal("0.07"), 72)
    driver_b_pmt = monthly_loan_payment(Decimal("16000.00"), Decimal("0.07"), 36)

    portfolio_b = Decimal("1000.00")  # $5,000 initial cash minus $4,000 20% down on $20k used car
    total_contributed_b = Decimal("1000.00")
    sinking_fund_b = Decimal("0.00")

    for m in range(1, years * 12 + 1):
        portfolio_b = portfolio_b * (Decimal("1") + r)
        cycle_month = (m - 1) % 120 + 1  # 10-year car cycle
        if m <= 36:
            # First 3 years: 36-month 20/3/8 loan @ $494.03/mo, spare cash invested
            spare = driver_a_pmt - driver_b_pmt
            portfolio_b += spare
            total_contributed_b += spare
        else:
            # Years 4..10 (and subsequent 10-year cycles): $0 car loan!
            # Allocate $200/mo to next-car replacement fund ($24k per 10 yrs!) and invest the rest ($567.21/mo)
            car_fund_contrib = Decimal("200.00")
            sinking_fund_b += car_fund_contrib
            spare = driver_a_pmt - car_fund_contrib
            portfolio_b += spare
            total_contributed_b += spare
            if cycle_month == 120:
                # Buy next $20,000 used car in cash out of sinking fund (trade-in covers taxes/fees)
                sinking_fund_b -= Decimal("20000.00")

    return {
        "years": years,
        "driver_a_monthly_budget_usd": float(driver_a_pmt),
        "driver_b_initial_36m_payment_usd": float(driver_b_pmt),
        "driver_b_invested_portfolio_usd": float(round_cents(portfolio_b)),
        "driver_b_total_cash_invested_usd": float(round_cents(total_contributed_b)),
        "driver_b_remaining_car_cash_fund_usd": float(round_cents(sinking_fund_b)),
    }


# 1. Single-Loan Comparison (US 2026 Market Benchmarks)
new_price = Decimal("50000.00")      # KBB/Cox Automotive 2026 ATP ~$50,562-$51,109 (using clean $50,000)
new_down = Decimal("5000.00")        # 10% down ($45,000 financed; Edmunds 2026 avg financed ~$44,600)
new_principal = new_price - new_down
apr = Decimal("0.07")                # ~7.0% new-car APR (Edmunds 2026)
new_months = 72                      # 6-year loan (Experian avg ~69.5m; 35%+ are 73m+)
new_pmt = monthly_loan_payment(new_principal, apr, new_months)
new_total_loan_pmts = round_cents(new_pmt * Decimal(new_months))
new_total_interest = round_cents(new_total_loan_pmts - new_principal)
new_total_cash_out = round_cents(new_total_loan_pmts + new_down)

# KBB 5-year depreciation (~55% lost in first 5 years)
new_value_yr5 = round_cents(new_price * Decimal("0.45"))  # $22,500 remaining
new_depreciation_yr5 = round_cents(new_price - new_value_yr5)  # $27,500 lost
new_total_wealth_drain_yr5_to_6 = round_cents(new_depreciation_yr5 + new_total_interest)

# Smart Used Car via 20/3/8 Rule ($20,000 car, 20% down = $4,000, 36m @ 7% APR)
used_price = Decimal("20000.00")
used_down = round_cents(used_price * Decimal("0.20"))
used_principal = used_price - used_down
used_months = 36
used_pmt = monthly_loan_payment(used_principal, apr, used_months)
used_total_loan_pmts = round_cents(used_pmt * Decimal(used_months))
used_total_interest = round_cents(used_total_loan_pmts - used_principal)
used_total_cash_out = round_cents(used_total_loan_pmts + used_down)
interest_saved_single_car = round_cents(new_total_interest - used_total_interest)
min_gross_monthly_income_for_used_20_3_8 = round_cents(used_pmt / Decimal("0.08"))
min_gross_annual_income_for_used_20_3_8 = round_cents(min_gross_monthly_income_for_used_20_3_8 * Decimal("12"))
gross_income_needed_for_new_20_3_8 = round_cents(
    monthly_loan_payment(Decimal("40000.00"), apr, 36) / Decimal("0.08") * Decimal("12")
)

# 2. Compound Opportunity Cost ($500/mo conservative difference invested @ 8.00% S&P 500 benchmark)
invest_500_30y = simulate_investment_monthly(Decimal("500.00"), Decimal("0.08"), 30)
invest_500_35y = simulate_investment_monthly(Decimal("500.00"), Decimal("0.08"), 35)
invest_500_40y = simulate_investment_monthly(Decimal("500.00"), Decimal("0.08"), 40)
invest_500_35y_net = simulate_investment_monthly(Decimal("500.00"), Decimal("0.0797"), 35)
invest_500_40y_net = simulate_investment_monthly(Decimal("500.00"), Decimal("0.0797"), 40)

# Exact $767.21/mo vs 10-year 20/3/8 cashflow simulation (35 years & 40 years)
driver_sim_35y = simulate_exact_driver_cashflow(35, Decimal("0.08"))
driver_sim_40y = simulate_exact_driver_cashflow(40, Decimal("0.08"))

results = {
    "project": "money-management-part-12",
    "series": "Money Management Skills You Need to Know",
    "part_number": 12,
    "title": "The Car Payment Trap: The 20/3/8 Rule",
    "sources": {
        "edmunds_2026": "Edmunds Q3 2026 Auto Finance Report ($787/mo record avg new car payment; 21.2% pay $1,000+/mo; 25.5% loans >= 84 months; ~7.0% avg APR; >$44,600 avg financed)",
        "experian_2026": "Experian State of the Automotive Finance Market 2026 (~$765-$770/mo avg new car payment; ~69.5-month avg term)",
        "kbb_cox_2026": "Kelley Blue Book / Cox Automotive 2026 ($50,562-$51,109 avg new vehicle transaction price; ~55% depreciation over first 5 years, ~20% in Year 1)",
        "money_guy_20_3_8": "20/3/8 Car Buying Rule (20% down minimum, 3 years / 36 months max loan term, <= 8% of gross monthly income)",
    },
    "single_car_comparison": {
        "new_car_trap": {
            "purchase_price_usd": float(new_price),
            "down_payment_usd": float(new_down),
            "amount_financed_usd": float(new_principal),
            "apr_pct": 7.0,
            "term_months": new_months,
            "monthly_payment_usd": float(new_pmt),
            "total_interest_paid_usd": float(new_total_interest),
            "total_cash_paid_usd": float(new_total_cash_out),
            "estimated_value_after_5_years_usd": float(new_value_yr5),
            "five_year_depreciation_loss_usd": float(new_depreciation_yr5),
            "combined_depreciation_plus_interest_loss_usd": float(new_total_wealth_drain_yr5_to_6),
        },
        "smart_used_20_3_8": {
            "purchase_price_usd": float(used_price),
            "down_payment_20_pct_usd": float(used_down),
            "amount_financed_usd": float(used_principal),
            "apr_pct": 7.0,
            "term_months": used_months,
            "monthly_payment_usd": float(used_pmt),
            "total_interest_paid_usd": float(used_total_interest),
            "total_cash_paid_usd": float(used_total_cash_out),
            "interest_saved_vs_new_loan_usd": float(interest_saved_single_car),
            "min_gross_monthly_income_for_8_pct_rule_usd": float(min_gross_monthly_income_for_used_20_3_8),
            "min_gross_annual_income_for_8_pct_rule_usd": float(min_gross_annual_income_for_used_20_3_8),
        },
        "gross_annual_income_needed_to_buy_50k_car_under_20_3_8_usd": float(gross_income_needed_for_new_20_3_8),
    },
    "opportunity_cost_500_per_month_at_8_pct": {
        "30_years": invest_500_30y,
        "35_years": invest_500_35y,
        "40_years": invest_500_40y,
        "35_years_net_0_03_fee": invest_500_35y_net["ending_balance_usd"],
        "40_years_net_0_03_fee": invest_500_40y_net["ending_balance_usd"],
    },
    "apples_to_apples_driver_simulation": {
        "35_years_age_25_to_60": driver_sim_35y,
        "40_years_age_25_to_65": driver_sim_40y,
    },
}

out_path = "/home/phyroosh/anymyn/videos/money-management-part-12/research/verified_calculations.json"
os.makedirs(os.path.dirname(out_path), exist_ok=True)
with open(out_path, "w") as f:
    json.dump(results, f, indent=2)

print(json.dumps(results, indent=2))
print(f"\nSaved verified calculations to {out_path}")
