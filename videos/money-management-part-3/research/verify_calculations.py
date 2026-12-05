#!/usr/bin/env python3
"""
High-Precision Financial Math Verification for Part 3: The Emergency Buffer Vault
Series: Money Management Skills You Need to Know (Part 3)
Calculates monthly Needs, 3-month buffer target, funding runway, and debt-penalty contrast.
"""

from decimal import Decimal, ROUND_HALF_UP
import json
from pathlib import Path

def round_curr(val: Decimal) -> Decimal:
    return val.quantize(Decimal('1'), rounding=ROUND_HALF_UP)

def verify_all():
    income_monthly = Decimal('60000')
    needs_pct = Decimal('0.50')
    wants_pct = Decimal('0.30')
    future_pct = Decimal('0.20')
    
    needs_monthly = round_curr(income_monthly * needs_pct)     # 30,000
    wants_monthly = round_curr(income_monthly * wants_pct)     # 18,000
    future_monthly = round_curr(income_monthly * future_pct)   # 12,000
    
    # 3-Month and 6-Month Emergency Buffer targets based on Needs
    buffer_months_standard = Decimal('3')
    buffer_target_3mo = round_curr(needs_monthly * buffer_months_standard) # 90,000
    
    buffer_months_extended = Decimal('6')
    buffer_target_6mo = round_curr(needs_monthly * buffer_months_extended) # 180,000
    
    # Funding velocity using 20% Future You bucket (12,000/mo)
    months_to_fund_3mo = (buffer_target_3mo / future_monthly).quantize(Decimal('0.1'), rounding=ROUND_HALF_UP) # 7.5 months
    months_to_fund_6mo = (buffer_target_6mo / future_monthly).quantize(Decimal('0.1'), rounding=ROUND_HALF_UP) # 15.0 months
    
    # Emergency Shock Simulation: 45,000 sudden expense
    shock_amount = Decimal('45000')
    
    # Scenario A: No cash buffer -> Paid on credit card at 36% APR (3% per month)
    cc_apr = Decimal('0.36')
    cc_monthly_rate = cc_apr / Decimal('12') # 0.03 (3% per month)
    monthly_repayment = Decimal('3500')
    
    balance = shock_amount
    total_paid_cc = Decimal('0')
    total_interest_cc = Decimal('0')
    months_cc = 0
    
    while balance > Decimal('0'):
        months_cc += 1
        interest = round_curr(balance * cc_monthly_rate)
        total_interest_cc += interest
        balance += interest
        payment = min(balance, monthly_repayment)
        balance -= payment
        total_paid_cc += payment
        if months_cc > 60: # safety break
            break
            
    # Investment liquidation penalty (if forced to sell equity during a 20% market dip)
    dip_pct = Decimal('0.20')
    pre_dip_value = round_curr(shock_amount / (Decimal('1') - dip_pct)) # 56,250
    locked_in_loss = pre_dip_value - shock_amount # 11,250
    
    # 10-year compounding lost on 45,000 at 12% CAGR
    cagr = Decimal('0.12')
    future_10yr_lost = round_curr(shock_amount * ((Decimal('1') + cagr) ** 10)) # 139,764
    
    # Scenario B: With 3-Month Buffer Vault (90,000 cash buffer)
    remaining_buffer_after_shock = buffer_target_3mo - shock_amount # 45,000
    runway_months_remaining = (remaining_buffer_after_shock / needs_monthly).quantize(Decimal('0.1'), rounding=ROUND_HALF_UP) # 1.5 months
    interest_paid_buffer = Decimal('0')
    months_to_refill_shock = (shock_amount / future_monthly).quantize(Decimal('0.1'), rounding=ROUND_HALF_UP) # 3.8 months (3 months 23 days)
    
    output = {
        "monthly_income": int(income_monthly),
        "monthly_allocations": {
            "needs_50_pct": int(needs_monthly),
            "wants_30_pct": int(wants_monthly),
            "future_you_20_pct": int(future_monthly)
        },
        "emergency_buffer_benchmarks": {
            "standard_3_months_needs": int(buffer_target_3mo),
            "extended_6_months_needs": int(buffer_target_6mo),
            "months_to_fund_standard": float(months_to_fund_3mo),
            "months_to_fund_extended": float(months_to_fund_6mo)
        },
        "sudden_shock_comparison": {
            "shock_amount": int(shock_amount),
            "unbuffered_credit_card_penalty": {
                "annual_percentage_rate": float(cc_apr * 100),
                "monthly_payment": int(monthly_repayment),
                "months_to_clear": months_cc,
                "total_paid": int(total_paid_cc),
                "pure_interest_loss": int(total_interest_cc),
                "percentage_penalty": float(((total_interest_cc / shock_amount) * 100).quantize(Decimal('0.1'), rounding=ROUND_HALF_UP))
            },
            "unbuffered_forced_investment_sale": {
                "market_dip_assumed": float(dip_pct * 100),
                "pre_dip_portfolio_eroded": int(pre_dip_value),
                "locked_in_capital_loss": int(locked_in_loss),
                "opportunity_cost_10yr_at_12pct": int(future_10yr_lost)
            },
            "buffered_vault_solution": {
                "initial_buffer": int(buffer_target_3mo),
                "absorbed_cash_outflow": int(shock_amount),
                "remaining_safety_cushion": int(remaining_buffer_after_shock),
                "remaining_runway_months": float(runway_months_remaining),
                "interest_paid": int(interest_paid_buffer),
                "investment_disruption": 0,
                "months_to_fully_refill": float(months_to_refill_shock)
            }
        },
        "behavioral_and_economic_foundations": [
            "Carroll (1997), 'Buffer-Stock Saving and the Life Cycle/Permanent Income Hypothesis', Quarterly Journal of Economics: Households hold liquid buffers to prevent utility destruction from unforeseen income and expenditure shocks.",
            "Keynes (1936), 'The General Theory of Employment, Interest and Money': Precautionary demand for liquidity provides psychological certainty and protects against forced debt.",
            "Lusardi, Schneider, Tufano (2011), 'Financially Fragile Households': Lack of a liquid shock absorber forces immediate reliance on predatory credit or distress sales."
        ]
    }
    
    out_path = Path(__file__).parent / "verified_calculations.json"
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(output, f, indent=2)
        
    print(f"Calculations verified and exported to {out_path}")
    print(f"Buffer Target (3 Mo Needs): ₹{buffer_target_3mo:,} (Funded in {months_to_fund_3mo} months at ₹{future_monthly:,}/mo)")
    print(f"Emergency Shock (₹{shock_amount:,}): Credit Card penalty = ₹{total_interest_cc:,} ({months_cc} months) vs Buffer = ₹0 penalty (Refilled in {months_to_refill_shock} months)")

if __name__ == "__main__":
    verify_all()
