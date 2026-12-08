#!/usr/bin/env python3
"""
Verified Financial & Banking Math for ANYMYN:
"Learn Money Like a Baby — Part 2: How Banks Actually Work (The Cookie-Jar Lending Trick)"
Uses Python Decimal arithmetic for 100% precision.
"""

from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path


def d(val: str | int | float) -> Decimal:
    return Decimal(str(val))


def q2(val: Decimal) -> str:
    return str(val.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))


def monthly_payment(principal: Decimal, annual_rate: Decimal, months: int) -> Decimal:
    r = annual_rate / d("12")
    factor = (d("1") + r) ** months
    return principal * (r * factor) / (factor - d("1"))


def main() -> None:
    # 1. Illustrative $100 Deposit Split (Shelf Cash vs. Lent Out)
    # Note: Federal Reserve set statutory reserve requirement to 0% in March 2020;
    # banks maintain discretionary liquid cash/reserve buffers (illustrative 10% vault share).
    deposit_usd = d("100.00")
    shelf_ratio = d("0.10")
    lent_ratio = d("0.90")
    shelf_cash_usd = deposit_usd * shelf_ratio
    lent_cash_usd = deposit_usd * lent_ratio

    # 2. FDIC National Savings Rate Average (~0.39% APY, late 2026) vs. HYSA (~4.00% APY)
    fdic_avg_savings_apy = d("0.0039")
    saver_interest_1yr_usd = deposit_usd * fdic_avg_savings_apy
    saver_interest_1yr_cents = saver_interest_1yr_usd * d("100")

    hysa_apy = d("0.0400")
    hysa_interest_1yr_usd = deposit_usd * hysa_apy
    hysa_vs_avg_multiplier = hysa_interest_1yr_usd / saver_interest_1yr_usd

    # 3. Federal Reserve G.19 / FRED TERMCBPER24NS Commercial Bank 24-Month Personal Loan Rate (11.90%)
    fed_personal_loan_apr = d("0.1190")
    # Annualized interest on $100 lent vs $90 lent for 1 year
    loan_interest_1yr_on_100 = deposit_usd * fed_personal_loan_apr
    loan_interest_1yr_on_90 = lent_cash_usd * fed_personal_loan_apr
    bank_net_spread_on_90_1yr = loan_interest_1yr_on_90 - saver_interest_1yr_usd
    bank_vs_saver_ratio_100 = fed_personal_loan_apr / fdic_avg_savings_apy
    bank_vs_saver_ratio_90 = loan_interest_1yr_on_90 / saver_interest_1yr_usd

    # Exact 24-month amortized personal loan on $90 lent
    pmt_90 = monthly_payment(lent_cash_usd, fed_personal_loan_apr, 24)
    total_repaid_90_24m = pmt_90 * d("24")
    total_interest_90_24m = total_repaid_90_24m - lent_cash_usd

    # 4. FDIC Deposit Insurance Protection Limit
    fdic_limit_usd = d("250000.00")

    payload = {
        "episode": "learn-money-part-2",
        "title": "How Banks Actually Work (The Cookie-Jar Lending Trick)",
        "currency": "USD",
        "sources": [
            {
                "name": "Federal Deposit Insurance Corporation (FDIC) — National Rates & Deposit Insurance",
                "fact": "FDIC national average savings account rate ~0.39% APY (2026); standard maximum deposit insurance limit is $250,000 per depositor, per insured bank, per ownership category."
            },
            {
                "name": "Board of Governors of the Federal Reserve System — G.19 Consumer Credit / FRED TERMCBPER24NS",
                "fact": "Commercial bank 24-month personal loan finance rate reported at 11.90% APR (mid-2026)."
            },
            {
                "name": "Board of Governors of the Federal Reserve System — Reserve Requirements",
                "fact": "Statutory reserve requirement ratio reduced to 0% effective March 2020; banks still hold liquid reserves and vault cash (~10% illustrative shelf buffer) to meet daily withdrawals while lending deposits."
            }
        ],
        "deposit_split_demo": {
            "deposit_usd": q2(deposit_usd),
            "illustrative_shelf_share_pct": "10.00",
            "shelf_cash_usd": q2(shelf_cash_usd),
            "illustrative_lent_share_pct": "90.00",
            "lent_cash_usd": q2(lent_cash_usd)
        },
        "interest_spread_demo": {
            "fdic_avg_savings_apy_pct": "0.39",
            "saver_earned_1yr_usd": q2(saver_interest_1yr_usd),
            "saver_earned_1yr_cents": q2(saver_interest_1yr_cents),
            "fed_personal_loan_apr_pct": "11.90",
            "borrower_interest_1yr_on_100_usd": q2(loan_interest_1yr_on_100),
            "borrower_interest_1yr_on_90_usd": q2(loan_interest_1yr_on_90),
            "bank_net_spread_on_90_1yr_usd": q2(bank_net_spread_on_90_1yr),
            "bank_vs_saver_rate_multiplier": q2(bank_vs_saver_ratio_100),
            "bank_vs_saver_dollar_multiplier_on_90": q2(bank_vs_saver_ratio_90),
            "amortized_24m_monthly_payment_on_90_usd": q2(pmt_90),
            "amortized_24m_total_interest_on_90_usd": q2(total_interest_90_24m)
        },
        "hysa_comparison": {
            "hysa_apy_pct": "4.00",
            "hysa_earned_1yr_on_100_usd": q2(hysa_interest_1yr_usd),
            "hysa_vs_fdic_avg_multiplier": q2(hysa_vs_avg_multiplier)
        },
        "fdic_protection": {
            "insured_limit_usd": q2(fdic_limit_usd)
        }
    }

    out_path = Path(__file__).resolve().parent / "verified_calculations.json"
    out_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"Verified calculations written -> {out_path}")
    print(json.dumps(payload, indent=2))


if __name__ == "__main__":
    main()
