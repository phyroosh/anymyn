#!/usr/bin/env python3
"""
Verified Financial & Monetary Math for ANYMYN:
"Learn Money Like a Baby — Part 1: What Money Actually Is (The Pizza-Ticket Trick)"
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
    # 1. Federal Reserve Variable Currency Print Cost vs. Purchasing Face Value
    twenty_bill_face = d("20.00")
    twenty_bill_print_cost = d("0.073")  # Federal Reserve Currency Budget ($0.073 / note = 7.3 cents)
    twenty_bill_ratio = twenty_bill_face / twenty_bill_print_cost

    one_bill_face = d("1.00")
    one_bill_print_cost = d("0.041")  # Federal Reserve Currency Budget ($0.041 / note = 4.1 cents)
    one_bill_ratio = one_bill_face / one_bill_print_cost

    # 2. Barter Search Friction vs. Universal Medium of Exchange (St. Louis Fed)
    goods_count = 10
    barter_price_pairs = (goods_count * (goods_count - 1)) // 2
    money_prices_needed = goods_count - 1
    complexity_reduction = d(barter_price_pairs) / d(money_prices_needed)

    # 3. Toy-Town Pizza-Ticket Supply & Purchasing Power (MV = PY)
    pizzas_baked = d("10")
    tickets_before = d("10")
    tickets_after_print = d("100")  # 10x tickets printed with zero extra pizzas baked
    pizza_price_usd = d("20.00")

    tickets_per_pizza_before = tickets_before / pizzas_baked
    tickets_per_pizza_after = tickets_after_print / pizzas_baked
    price_multiplier = tickets_per_pizza_after / tickets_per_pizza_before
    pizza_price_usd_after = pizza_price_usd * price_multiplier

    purchasing_power_before = pizzas_baked / tickets_before
    purchasing_power_after = pizzas_baked / tickets_after_print
    purchasing_power_drop_pct = ((purchasing_power_before - purchasing_power_after) / purchasing_power_before) * d("100")

    payload = {
        "episode": "learn-money-part-1",
        "title": "What Money Actually Is (The Pizza-Ticket Trick)",
        "currency": "USD",
        "sources": [
            {
                "name": "Board of Governors of the Federal Reserve System — Currency Operating Budget",
                "fact": "Variable printing costs: $0.041 per $1/$2 note, $0.073 per $20 note, $0.113 per $100 note."
            },
            {
                "name": "Federal Reserve Bank of St. Louis (FRED / Economic Education)",
                "fact": "Money as a medium of exchange solves barter's double coincidence of wants; quantity theory MV = PY."
            },
            {
                "name": "U.S. Bureau of Engraving and Printing (BEP)",
                "fact": "US Federal Reserve notes are printed on 75% cotton, 25% linen paper blend."
            }
        ],
        "bill_intrinsic_vs_face": {
            "twenty_bill_face_usd": q2(twenty_bill_face),
            "twenty_bill_variable_print_cost_usd": "0.073",
            "twenty_bill_print_cost_cents": "7.3",
            "twenty_bill_value_to_paper_cost_ratio": q2(twenty_bill_ratio),
            "one_bill_face_usd": q2(one_bill_face),
            "one_bill_variable_print_cost_usd": "0.041",
            "one_bill_value_to_paper_cost_ratio": q2(one_bill_ratio)
        },
        "barter_vs_money_prices": {
            "sample_goods_in_town": goods_count,
            "barter_exchange_pairs": barter_price_pairs,
            "money_prices_needed": money_prices_needed,
            "reduction_multiplier": q2(complexity_reduction)
        },
        "pizza_ticket_quantity_demo": {
            "pizzas_baked": int(pizzas_baked),
            "baseline_tickets": int(tickets_before),
            "baseline_tickets_per_pizza": int(tickets_per_pizza_before),
            "baseline_pizza_price_usd": q2(pizza_price_usd),
            "overprinted_tickets": int(tickets_after_print),
            "overprinted_tickets_per_pizza": int(tickets_per_pizza_after),
            "price_multiplier": int(price_multiplier),
            "inflated_pizza_price_usd": q2(pizza_price_usd_after),
            "ticket_purchasing_power_before_pizzas": q2(purchasing_power_before),
            "ticket_purchasing_power_after_pizzas": q2(purchasing_power_after),
            "purchasing_power_loss_pct": q2(purchasing_power_drop_pct)
        }
    }

    out_path = Path(__file__).resolve().parent / "verified_calculations.json"
    out_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"Verified calculations written -> {out_path}")
    print(json.dumps(payload, indent=2))


if __name__ == "__main__":
    main()
