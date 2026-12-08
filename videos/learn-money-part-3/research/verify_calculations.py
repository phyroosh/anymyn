#!/usr/bin/env python3
"""
Verified Financial & Equity Ownership Math for ANYMYN:
"Learn Money Like a Baby — Part 3: How Stocks Actually Work (The Ice-Cream-Slice Trick)"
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


def main() -> None:
    # 1. Illustrative Ice Cream Shop Ownership Slices (SEC Investor.gov equity share mechanics)
    shop_starting_value_usd = d("100.00")
    total_shares = d("10")
    price_per_share_usd = shop_starting_value_usd / total_shares
    ownership_pct_per_share = (d("1") / total_shares) * d("100")

    # 2. Way 1: Profit Sharing (Dividends)
    profit_distributed_usd = d("10.00")
    dividend_per_share_usd = profit_distributed_usd / total_shares

    # 3. Way 2: Business Growth (Share Price Appreciation across 3 carts)
    grown_shop_value_usd = d("300.00")
    grown_price_per_share_usd = grown_shop_value_usd / total_shares
    gain_per_share_usd = grown_price_per_share_usd - price_per_share_usd
    value_multiplier = grown_price_per_share_usd / price_per_share_usd

    # 4. Single-Shop Risk vs. 500-Company Basket (SEC Diversification + S&P 500)
    basket_investment_usd = d("100.00")
    single_shop_crash_drop_pct = d("0.80")
    single_shop_after_crash_usd = basket_investment_usd * (d("1") - single_shop_crash_drop_pct)
    single_shop_loss_usd = basket_investment_usd - single_shop_after_crash_usd

    basket_company_count = d("500")
    per_company_exposure_usd = basket_investment_usd / basket_company_count
    per_company_weight_pct = (d("1") / basket_company_count) * d("100")
    basket_if_one_fails_usd = basket_investment_usd - per_company_exposure_usd

    payload = {
        "episode": "learn-money-part-3",
        "title": "How Stocks Actually Work (The Ice-Cream-Slice Trick)",
        "currency": "USD",
        "sources": [
            {
                "name": "U.S. Securities and Exchange Commission (SEC Investor.gov) — What Are Stocks?",
                "fact": "A share of stock represents fractional ownership in a corporation and a proportional claim on its assets and profits; companies issue shares to raise expansion capital, and investors earn through dividends and rising share value."
            },
            {
                "name": "U.S. SEC Investor.gov — Index Funds & Diversification",
                "fact": "An S&P 500 index fund tracks roughly 500 large U.S. companies across 11 sectors, lowering single-company failure risk compared with holding a single stock."
            },
            {
                "name": "Board of Governors of the Federal Reserve System — Survey of Consumer Finances (2022 & 2025)",
                "fact": "58% of U.S. families held stock in 2022 (56% in 2025), largely via diversified funds and retirement accounts."
            }
        ],
        "ice_cream_slice_demo": {
            "shop_starting_value_usd": q2(shop_starting_value_usd),
            "total_shares": int(total_shares),
            "price_per_share_usd": q2(price_per_share_usd),
            "ownership_pct_per_share": q2(ownership_pct_per_share)
        },
        "two_ways_to_earn": {
            "profit_distributed_usd": q2(profit_distributed_usd),
            "dividend_per_share_usd": q2(dividend_per_share_usd),
            "grown_shop_value_usd": q2(grown_shop_value_usd),
            "grown_price_per_share_usd": q2(grown_price_per_share_usd),
            "gain_per_share_usd": q2(gain_per_share_usd),
            "value_multiplier": q2(value_multiplier)
        },
        "diversification_basket_demo": {
            "investment_usd": q2(basket_investment_usd),
            "single_shop_after_80pct_drop_usd": q2(single_shop_after_crash_usd),
            "single_shop_loss_usd": q2(single_shop_loss_usd),
            "basket_company_count": int(basket_company_count),
            "per_company_exposure_usd": q2(per_company_exposure_usd),
            "per_company_weight_pct": q2(per_company_weight_pct),
            "basket_remaining_if_one_fails_usd": q2(basket_if_one_fails_usd)
        },
        "us_household_ownership": {
            "scf_2022_pct": "58.00",
            "scf_2025_pct": "56.00",
            "sp500_sector_count": 11
        }
    }

    out_path = Path(__file__).resolve().parent / "verified_calculations.json"
    out_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"Verified calculations written -> {out_path}")
    print(json.dumps(payload, indent=2))


if __name__ == "__main__":
    main()
