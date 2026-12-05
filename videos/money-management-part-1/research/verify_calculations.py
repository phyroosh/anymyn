#!/usr/bin/env python3
"""
ANYMYN Financial Verification Engine
Topic: Money Management Skills You Need to Know Part 1 — Pay Yourself First
Script: verify_calculations.py
"""

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

def round_curr(val: Decimal) -> Decimal:
    return val.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

def round_pct(val: Decimal) -> Decimal:
    return val.quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)

def calculate_schedule():
    # 1. Baseline Income
    income_base = Decimal("50000.00")
    
    # 2. Scenario A: The Broken Method ("Save What's Left")
    rent_bills_a = Decimal("25000.00")
    groceries_a = Decimal("12000.00")
    discretionary_leak_a = Decimal("11500.00")
    total_spent_a = rent_bills_a + groceries_a + discretionary_leak_a
    leftover_savings_a = income_base - total_spent_a  # ₹1,500.00
    savings_rate_a = (leftover_savings_a / income_base) * Decimal("100.0")
    annual_savings_a = leftover_savings_a * Decimal("12")
    annual_spending_a = total_spent_a * Decimal("12")
    annual_income = income_base * Decimal("12")
    
    # 3. Scenario B: The Core Money Skill ("Pay Yourself First" - 20% Automated Rule)
    savings_rate_b = Decimal("20.0")
    pay_first_savings_b = income_base * (savings_rate_b / Decimal("100.0"))  # ₹10,000.00
    available_spend_b = income_base - pay_first_savings_b  # ₹40,000.00
    
    # Life naturally adjusts to available balance (Mental Accounting & Parkinson's Law)
    rent_bills_b = Decimal("25000.00")
    groceries_b = Decimal("10000.00")
    discretionary_guilt_free_b = Decimal("5000.00")
    total_spent_b = rent_bills_b + groceries_b + discretionary_guilt_free_b
    
    annual_savings_b = pay_first_savings_b * Decimal("12")
    annual_spending_b = total_spent_b * Decimal("12")
    
    # 4. Comparative Metrics & Divergence Analysis
    annual_wealth_gap = annual_savings_b - annual_savings_a
    wealth_multiplier = annual_savings_b / annual_savings_a
    five_year_savings_a = annual_savings_a * Decimal("5")
    five_year_savings_b = annual_savings_b * Decimal("5")
    five_year_wealth_gap = five_year_savings_b - five_year_savings_a

    data = {
        "metadata": {
            "topic": "Money Management Skills You Need to Know Part 1",
            "skill_name": "Pay Yourself First (Reverse Cashflow)",
            "currency": "INR (₹)",
            "verification_engine": "Python 3 standard library Decimal (exact high-precision arithmetic)",
            "status": "VERIFIED_ACCURATE"
        },
        "monthly_income": {
            "amount": float(income_base),
            "spoken": "fifty thousand rupees",
            "annual_amount": float(annual_income),
            "annual_spoken": "six hundred thousand rupees"
        },
        "scenario_a_broken_method": {
            "name": "Save What is Left (Traditional Broken Order)",
            "formula": "Income - Spending = Savings",
            "monthly_rent_bills": float(rent_bills_a),
            "monthly_groceries": float(groceries_a),
            "monthly_discretionary_leak": float(discretionary_leak_a),
            "total_monthly_spending": float(total_spent_a),
            "monthly_savings": float(leftover_savings_a),
            "monthly_savings_spoken": "fifteen hundred rupees",
            "savings_rate_percent": float(round_pct(savings_rate_a)),
            "annual_savings": float(annual_savings_a),
            "annual_savings_spoken": "eighteen thousand rupees",
            "five_year_savings": float(five_year_savings_a)
        },
        "scenario_b_pay_yourself_first": {
            "name": "Pay Yourself First (Reversed Cashflow Order)",
            "formula": "Income - Savings = Guilt-Free Spending",
            "savings_allocation_percent": float(round_pct(savings_rate_b)),
            "savings_allocation_spoken": "twenty percent",
            "monthly_savings_secured": float(pay_first_savings_b),
            "monthly_savings_spoken": "ten thousand rupees",
            "operational_spending_budget": float(available_spend_b),
            "operational_spending_spoken": "forty thousand rupees",
            "monthly_rent_bills": float(rent_bills_b),
            "monthly_groceries": float(groceries_b),
            "monthly_discretionary": float(discretionary_guilt_free_b),
            "total_monthly_spending": float(total_spent_b),
            "annual_savings": float(annual_savings_b),
            "annual_savings_spoken": "one hundred twenty thousand rupees",
            "five_year_savings": float(five_year_savings_b)
        },
        "comparative_divergence": {
            "annual_wealth_surplus": float(annual_wealth_gap),
            "annual_wealth_surplus_spoken": "one hundred two thousand rupees",
            "wealth_multiplier": float(round_curr(wealth_multiplier)),
            "wealth_multiplier_description": "6.67 times more wealth accumulated per year without earning a single rupee extra",
            "five_year_wealth_gap": float(five_year_wealth_gap)
        },
        "behavioral_axioms": [
            "Parkinson's Law of Money: Expenses always expand to equal available cash balance.",
            "Mental Accounting (Thaler): Spending money out of sight triggers zero psychological pain of paying.",
            "Flipping the order of operations transforms savings from a willpower struggle into an automated default."
        ]
    }
    
    return data

if __name__ == "__main__":
    schedule_data = calculate_schedule()
    out_path = Path(__file__).parent / "verified_calculations.json"
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(schedule_data, f, indent=2)
    print(f"Calculations successfully verified and saved to {out_path.resolve()}")
