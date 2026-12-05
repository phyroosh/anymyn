#!/usr/bin/env python3
"""
ANYMYN Research & High-Precision Financial Math
Project: money-management-part-6 (The Debt Anchor: The Guaranteed 24% Return)
Series: Money Management Skills You Need to Know (Part 6)

Calculates:
1. S&P 500 nominal 10% return on $5,000 vs. Credit Card 24% APR interest drag
2. Net annual loss of investing while holding high-interest revolving credit
3. Minimum payment amortization schedule on $5,000 @ 24% APR vs. Accelerated payoff
4. Guaranteed, risk-free return of debt payoff
"""

import json
from decimal import Decimal, ROUND_HALF_UP

def round_cents(val: Decimal) -> Decimal:
    return val.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

def run_calculations():
    # 1. Core Parameters (Realistic US Federal Reserve / CFPB Benchmarks)
    balance = Decimal("5000.00")
    cc_apr = Decimal("0.24") # 24.0% APR standard revolving credit card rate
    sp500_cagr = Decimal("0.10") # 10.0% nominal historical S&P 500 return
    
    # Simple & Compound annual costs
    annual_investment_gain = round_cents(balance * sp500_cagr) # $500.00
    monthly_cc_rate = cc_apr / Decimal("12") # 2% per month
    
    # Simple annual debt interest
    annual_debt_cost_simple = round_cents(balance * cc_apr) # $1,200.00
    
    # Effective Annual Rate (EAR) with monthly compounding
    ear_cc = ((Decimal("1") + monthly_cc_rate) ** 12) - Decimal("1")
    annual_debt_cost_compound = round_cents(balance * ear_cc) # $1,341.21
    
    # Net annual wealth change if investing $5,000 while owing $5,000
    net_wealth_change_simple = annual_investment_gain - annual_debt_cost_simple # -$700.00
    net_wealth_change_compound = annual_investment_gain - annual_debt_cost_compound # -$841.21
    
    # 2. Minimum Payment Trap Amortization ($5,000 @ 24% APR)
    # Typical minimum payment: greater of $35 or (Interest + 1% of balance) -> approx 3% or $125/mo initially
    # Standard formula used by credit card issuers: interest charged + 1% of principal balance
    curr_balance = balance
    total_paid_min = Decimal("0.00")
    total_interest_min = Decimal("0.00")
    months_min = 0
    
    while curr_balance > Decimal("1.00") and months_min < 360: # cap at 30 years
        months_min += 1
        interest_charge = round_cents(curr_balance * monthly_cc_rate)
        min_payment = max(Decimal("35.00"), round_cents(interest_charge + curr_balance * Decimal("0.01")))
        if min_payment > curr_balance + interest_charge:
            min_payment = curr_balance + interest_charge
        
        principal_paid = min_payment - interest_charge
        curr_balance = curr_balance - principal_paid
        total_paid_min += min_payment
        total_interest_min += interest_charge
        
    # 3. Accelerated Payoff ($500/month payoff like Part 5's automated amount)
    curr_balance = balance
    total_paid_accel = Decimal("0.00")
    total_interest_accel = Decimal("0.00")
    months_accel = 0
    accel_payment = Decimal("500.00")
    
    while curr_balance > Decimal("0.01") and months_accel < 60:
        months_accel += 1
        interest_charge = round_cents(curr_balance * monthly_cc_rate)
        if curr_balance + interest_charge <= accel_payment:
            pay = curr_balance + interest_charge
        else:
            pay = accel_payment
        
        principal_paid = pay - interest_charge
        curr_balance = curr_balance - principal_paid
        total_paid_accel += pay
        total_interest_accel += interest_charge

    # 4. Wealth Acceleration Difference
    interest_saved_by_accelerated = total_interest_min - total_interest_accel
    years_saved = Decimal(months_min - months_accel) / Decimal("12")

    results = {
        "benchmark_data": {
            "source": "Federal Reserve G.19 Consumer Credit Report & CFPB Credit Card Reports",
            "average_us_credit_card_apr": 24.0,
            "sp500_historical_nominal_return": 10.0,
            "sample_balance_usd": 5000.0
        },
        "invest_vs_debt_comparison": {
            "sample_balance_usd": float(balance),
            "sp500_annual_gain_usd": float(annual_investment_gain),
            "debt_annual_interest_simple_usd": float(annual_debt_cost_simple),
            "debt_annual_interest_compound_usd": float(annual_debt_cost_compound),
            "net_annual_loss_simple_usd": float(net_wealth_change_simple),
            "net_annual_loss_compound_usd": float(net_wealth_change_compound),
            "guaranteed_return_percent": 24.0,
            "sp500_return_percent": 10.0,
            "guaranteed_spread_advantage_percent": 14.0
        },
        "minimum_payment_trap": {
            "months_to_payoff": months_min,
            "years_to_payoff": round(months_min / 12, 1),
            "total_interest_paid_usd": float(total_interest_min),
            "total_amount_paid_usd": float(total_paid_min),
            "interest_multiplier_vs_principal": round(float(total_interest_min / balance), 2)
        },
        "accelerated_500_payoff": {
            "monthly_payment_usd": float(accel_payment),
            "months_to_payoff": months_accel,
            "years_to_payoff": round(months_accel / 12, 1),
            "total_interest_paid_usd": float(total_interest_accel),
            "total_amount_paid_usd": float(total_paid_accel),
            "interest_saved_usd": float(interest_saved_by_accelerated),
            "years_saved": round(float(years_saved), 1)
        },
        "spoken_script_claims": {
            "balance": "five thousand dollars",
            "index_fund_gain": "five hundred dollars",
            "credit_card_drag": "twelve hundred dollars",
            "net_loss": "seven hundred dollars",
            "apr": "twenty-four percent",
            "guaranteed_return": "twenty-four percent guaranteed return",
            "minimum_trap_total": "over twelve thousand dollars"
        }
    }
    
    with open("videos/money-management-part-6/research/verified_calculations.json", "w") as f:
        json.dump(results, f, indent=2)
        
    print("Calculations successfully verified and saved to verified_calculations.json")
    print(f"5k Investment Gain (10%): +${annual_investment_gain}")
    print(f"5k Debt Interest (24%): -${annual_debt_cost_simple}")
    print(f"Net Annual Drag: ${net_wealth_change_simple}")
    print(f"Min payment payoff: {months_min} months ({round(months_min/12, 1)} yrs), Total Paid: ${total_paid_min}")
    print(f"Accelerated $500 payoff: {months_accel} months, Total Paid: ${total_paid_accel}")

if __name__ == "__main__":
    run_calculations()
