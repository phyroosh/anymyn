# ANYMYN Research Notes & Claim Ledger
## Project: Money Management Skills You Need to Know Part 2
**Topic:** The Second Skill of Money: The 3-Bucket Cashflow Split (50 / 30 / 20)  
**Slug:** `money-management-part-2`  
**Series Continuity:** Follows Part 1 (*Pay Yourself First*) using a fresh ₹60,000/month cashflow model and distinct behavioral mechanisms (Decision Fatigue & Earmarking Partitioning).  
**Standard:** ANYMYN Retention & Financial Precision Standard V8  

---

## 1. Phase 1 — Audience & Viewer Modeling

1. **Who is the intended viewer?**
   - A working earner or young professional (20–40 years old) who already knows *why* saving matters (Part 1), yet still struggles with day-to-day budgeting, spreadsheet fatigue, or feeling anxious whenever they spend on enjoyment.
2. **What do they already understand about the topic?**
   - They have downloaded expense-tracking apps or built spreadsheet categories, logged every coffee and auto ride for a few days, hated the friction, and quit—going back to checking a single bank balance before deciding what to buy.
3. **What misconception or unanswered question do they hold?**
   - *Misconception:* "Good budgeting means tracking every single rupee across twenty spreadsheets and feeling guilty whenever you buy something fun."
   - *The Reality:* Hyper-granular tracking fails because of **decision fatigue**, and holding rent, groceries, and fun inside one mixed account creates a **single-pot illusion**. Separating money at payday into **3 purpose-built buckets (50% Needs, 30% Wants, 20% Future You)** replaces daily tracking with clean physical walls.
4. **Why would this information matter to them right now?**
   - Mixing fixed bills and discretionary spending in one account causes silent leaks, guilt around normal fun purchases, and missed warning signs when fixed commitments quietly cross 50% of income.
5. **What specific thing will they understand after watching?**
   - Instead of tracking 300+ purchases a month in one messy account, split every paycheck into three isolated buckets—**50% Needs, 30% Wants, 20% Future You**—to protect bills, guarantee savings, monitor fixed-cost creep, and enjoy the middle 30% guilt-free.
6. **What would make them immediately swipe away?**
   - Preachy advice ("cut out coffee"), dry spreadsheet category tours, repeating Part 1's Parkinson's Law explanation, or intro greetings.

---

## 2. Phase 2 — Behavioral Economics & Academic Foundation

### Core Principles Cited:
1. **Decision Fatigue & Choice-Induced Depletion (Vohs, Baumeister et al., *Journal of Personality and Social Psychology*, 2008):**
   - Making continuous micro-choices depletes executive self-control. Requiring 10 daily categorization/spending judgements (~300/month) exhausts mental energy until earners abandon budgets altogether.
2. **Earmarking & Partitioning (Soman & Cheema, *Journal of Marketing Research*, 2011):**
   - Field experiments demonstrated that physically partitioning money into separately labeled containers ("earmarking") produces far higher compliance than leaving the same sum in one pooled container, because crossing a partition creates an unmistakable visual checkpoint.
3. **The Balanced Money Formula — 50 / 30 / 20 (Elizabeth Warren & Amelia Warren Tyagi, *All Your Worth*, 2005):**
   - Keeping essential Needs capped at $\le 50\%$ of net income preserves shock resilience while funding $30\%$ guilt-free Wants and $20\%$ Future Wealth/Debt Paydown. Whenever fixed Needs creep past $50\%$, the system immediately flashes a structural warning before high-interest debt accumulates.

---

## 3. High-Precision Mathematical Claim Ledger

All figures verified in `verified_calculations.json` via Python 3 standard library `Decimal` (`ROUND_HALF_UP`):

| # | Exact Claim | Python Exact Value | Spoken Word Format | Status | Source / Proof |
|---|---|---|---|---|---|
| **C1** | Baseline monthly take-home pay | `60000.00` | sixty thousand rupees | VERIFIED | `verify_calculations.py` |
| **C2** | Micro-tracking burden (~10 tx/day × 30 days) | `300` decisions/mo (`3,600`/yr) | three hundred tiny expenses a month | VERIFIED | `verify_calculations.py` |
| **C3** | Bucket 1 — Needs (`50%`) | `30000.00` / mo (`360000.00` / yr) | fifty percent / thirty thousand | VERIFIED | `50% × ₹60,000` |
| **C4** | Bucket 2 — Wants (`30%`) | `18000.00` / mo (`216000.00` / yr) | thirty percent / eighteen thousand | VERIFIED | `30% × ₹60,000` |
| **C5** | Bucket 3 — Future You (`20%`) | `12000.00` / mo (`144000.00` / yr) | twenty percent / twelve thousand | VERIFIED | `20% × ₹60,000` |
| **C6** | Sum invariant across 3 buckets | `100.0%` (`60000.00`) | — | VERIFIED | `30,000 + 18,000 + 12,000 = 60,000` |
| **C7** | Needs-creep diagnostic threshold | `> 50.0%` (e.g., `70.0%` = `42000.00` squeezes remaining to `18000.00`) | fifty percent | VERIFIED | `verify_calculations.py` |
| **C8** | Decision load reduction (300 ➔ 3 splits) | `99.0%` fewer monthly tracking decisions | — | VERIFIED | `(300 - 3) / 300` |

---

## 4. Educational & Regulatory Disclaimer
This content is produced solely for general educational and informational purposes. It does not constitute individualized financial, investment, legal, or tax advice. All figures represent illustrative mathematical models. Individual circumstances and allocations may vary.
