#!/usr/bin/env python3
"""
ANYMYN Research & Verification Script: Part 13 — The Buy-Now-Pay-Later Trap
Calculates exact Pay-in-4 split-payment psychology metrics, 4-plan stacking collision cashflows,
bank overdraft penalty impact, and 30-year / 35-year index fund opportunity cost using Python Decimal.
"""

from decimal import Decimal, ROUND_HALF_UP
import json
import os


def round_cents(d: Decimal) -> Decimal:
    return d.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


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


# 1. Split-Payment Illusion (Single $200 Pay-in-4 Order)
item_price = Decimal("200.00")
num_installments = 4
installment_amt = round_cents(item_price / Decimal(num_installments))  # $50.00
upfront_pct = round_cents((installment_amt / item_price) * Decimal("100"))  # 25.00%
pain_reduction_pct = Decimal("100.00") - upfront_pct  # 75.00%

# 2. Overlapping Loan-Stacking Collision (4 orders of $200 spaced 2 weeks apart)
# Each plan runs 4 bi-weekly payments (Weeks t, t+2, t+4, t+6).
plans = [
    {"name": "Plan A", "start_week": 0, "amount": item_price, "installment": installment_amt},
    {"name": "Plan B", "start_week": 2, "amount": item_price, "installment": installment_amt},
    {"name": "Plan C", "start_week": 4, "amount": item_price, "installment": installment_amt},
    {"name": "Plan D", "start_week": 6, "amount": item_price, "installment": installment_amt},
]

biweekly_schedule = []
for week in range(0, 14, 2):
    active = []
    for p in plans:
        offset = week - p["start_week"]
        if offset in (0, 2, 4, 6):
            active.append(f"{p['name']} (#{offset // 2 + 1})")
    due_usd = round_cents(Decimal(len(active)) * installment_amt)
    biweekly_schedule.append({
        "week": week,
        "active_installments": active,
        "count": len(active),
        "total_draft_usd": float(due_usd),
    })

peak_biweekly_draft = Decimal("200.00")  # Week 6: 4 simultaneous $50 drafts
monthly_4week_draft = round_cents(peak_biweekly_draft * Decimal("2"))  # $400.00 per 4 weeks

# 3. Overdraft + Late Fee Impact on a $50 Installment
typical_bank_overdraft_usd = Decimal("35.00")
typical_bnpl_late_fee_usd = Decimal("7.00")
combined_penalty_usd = typical_bank_overdraft_usd + typical_bnpl_late_fee_usd  # $42.00
overdraft_only_pct_of_installment = round_cents((typical_bank_overdraft_usd / installment_amt) * Decimal("100"))
combined_penalty_pct_of_installment = round_cents((combined_penalty_usd / installment_amt) * Decimal("100"))

# 4. Opportunity Cost of Stopping $200/month Impulse BNPL Overspending -> Index Fund
invest_200_30y = simulate_investment_monthly(Decimal("200.00"), Decimal("0.08"), 30)
invest_200_30y_net = simulate_investment_monthly(Decimal("200.00"), Decimal("0.0797"), 30)
invest_200_35y = simulate_investment_monthly(Decimal("200.00"), Decimal("0.08"), 35)
invest_200_35y_net = simulate_investment_monthly(Decimal("200.00"), Decimal("0.0797"), 35)

results = {
    "project": "money-management-part-13",
    "series": "Money Management Skills You Need to Know",
    "part_number": 13,
    "title": "The Buy-Now-Pay-Later Trap: The Split-Payment Illusion",
    "sources": {
        "cfpb_bnpl_report": "Consumer Financial Protection Bureau (CFPB) BNPL Market Report: 63% of BNPL borrowers originated multiple simultaneous loans during the year; 33% borrowed across multiple BNPL firms; ~9.5 loans/year average; ~$135 average order.",
        "federal_reserve_shed": "Federal Reserve Survey of Household Economics and Decisionmaking (SHED): ~15% of U.S. adults used BNPL in the prior 12 months; 11% had a BNPL payment trigger a bank overdraft/NSF fee (18% among <$100 emergency buffer households); 57% of late payers charged late fees.",
        "nber_hbs_research": "Berg, Burg, Keil, & Puri (NBER) ~20% checkout sales lift; Di Maggio, Katz, & Williams (HBS / NBER) liquidity flypaper effect increasing total retail spend; Prelec & Loewenstein (1998) Pain of Paying theory.",
        "second_measure_stackers": "Consumer transaction analytics (Bloomberg / Second Measure): multi-loan stackers spend $316-$406/mo on BNPL vs ~$88/mo for single-loan users.",
    },
    "split_payment_illusion": {
        "full_item_price_usd": float(item_price),
        "installments": num_installments,
        "upfront_payment_usd": float(installment_amt),
        "upfront_share_pct": float(upfront_pct),
        "upfront_pain_reduction_pct": float(pain_reduction_pct),
        "merchant_sales_lift_pct": 20.0,
    },
    "stacking_collision_simulation": {
        "orders_placed": 4,
        "order_price_usd": float(item_price),
        "total_committed_debt_usd": float(round_cents(item_price * Decimal("4"))),
        "spacing_weeks": 2,
        "biweekly_schedule": biweekly_schedule,
        "peak_biweekly_draft_usd": float(peak_biweekly_draft),
        "peak_four_week_cashflow_drain_usd": float(monthly_4week_draft),
    },
    "penalty_math_on_50_draft": {
        "installment_usd": float(installment_amt),
        "typical_bank_overdraft_usd": float(typical_bank_overdraft_usd),
        "typical_bnpl_late_fee_usd": float(typical_bnpl_late_fee_usd),
        "combined_penalty_usd": float(combined_penalty_usd),
        "overdraft_pct_of_installment": float(overdraft_only_pct_of_installment),
        "combined_penalty_pct_of_installment": float(combined_penalty_pct_of_installment),
    },
    "opportunity_cost_200_per_month_at_8_pct": {
        "30_years": invest_200_30y,
        "30_years_net_0_03_fee": invest_200_30y_net["ending_balance_usd"],
        "35_years": invest_200_35y,
        "35_years_net_0_03_fee": invest_200_35y_net["ending_balance_usd"],
    },
}

out_path = "/home/phyroosh/anymyn/videos/money-management-part-13/research/verified_calculations.json"
os.makedirs(os.path.dirname(out_path), exist_ok=True)
with open(out_path, "w") as f:
    json.dump(results, f, indent=2)

print(json.dumps(results, indent=2))
print(f"\nSaved verified calculations to {out_path}")
