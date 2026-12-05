# ANYMYN Research Notes — Part 12: The Car Payment Trap (The 20/3/8 Rule)
**Series:** Money Management Skills You Need to Know (`Part 12`)  
**Project Slug:** `money-management-part-12`  
**Target Market:** United States (`en-US`, `USD`, `$`)  

---

## 1. Phase 1 — Audience & Viewer Modeling
1. **Who is the intended viewer?**  
   Everyday American drivers scrolling mobile feeds who treat a `$750/month` car payment as a normal, permanent monthly utility bill like electricity or rent.
2. **What do they already understand?**  
   They know dealerships ask *"What monthly payment can you afford?"*, they know a 6-year or 7-year loan lowers the monthly payment, and they assume trading in every few years keeps them in a reliable car.
3. **What misconception do they hold?**  
   *"My car is worth fifty thousand dollars, and seven hundred seventy dollars a month is just what cars cost today."* They miss two compounding drains: (a) paying `$10,000+` in interest on an object shedding `55%` of its value, and (b) burning `$500+/month` that could compound into over `$1.14 million` for retirement.
4. **Why does this matter right now?**  
   With US auto payments hitting record highs (`$765–$787/month` average, and `21.2%` of new-car buyers paying `$1,000+/month`), a single car decision quietly determines whether an average household retires with a million-dollar cushion or works an extra decade.
5. **What specific skill will they walk away with?**  
   The **20/3/8 Car Buying Rule**: put at least **20% down**, finance for **3 years (36 months) or less**, keep total monthly car payments under **8% of gross income**, and invest the cashflow savings (`$500+/month`) instead of rolling into forever car loans.
6. **What would make them swipe away?**  
   Preaching *"just walk everywhere"* or *"buy a $1,500 beater that breaks down"*, academic amortization formulas, or channel intros.

---

## 2. Verified Primary US Sources (2025–2026)
- **Edmunds Q3 2026 Auto Finance Report:**
  - Record-high average new-vehicle monthly payment: **`$787/month`** (up from `$756` in Q3 2025 and `$777` in Q2 2026).
  - Share of new-car buyers paying **`$1,000+` per month**: **`21.2%`** (over 1 in 5 financed new-car buyers).
  - Average new-car APR: **`~7.0%`**.
  - Average amount financed: **`>$44,600`**.
  - Ultra-long loans: **`25.5%`** of new-car loans now stretch to **84 months (7 years)** or longer.
- **Experian State of the Automotive Finance Market (2026):**
  - Average monthly new-car payment: **`$765–$770/month`** across Q1–Q2 2026.
  - Average new-car loan term: **`~69.5 months`** (nearly 6 years; `35%+` exceed 72 months).
- **Kelley Blue Book (KBB) / Cox Automotive (2026):**
  - Average New-Vehicle Transaction Price (ATP): **`$50,562 – $51,109`** (Oct 2026 record `$51,109`).
  - **5-Year Depreciation:** New cars lose roughly **`55%` of original price** over the first 5 years (~`20%` in Year 1 alone).
  - Average Used-Vehicle Listing Price: **`$26,342 – $27,133`** (reliable 4–6 year old compact/midsize sedans commonly available around `$18,000–$22,000`).
- **The 20/3/8 Car Buying Rule (The Money Guy Show framework):**
  - **20%** minimum down payment (prevents being upside-down immediately from Year-1 depreciation).
  - **3** years (`36 months`) maximum loan term.
  - **8%** maximum of gross monthly income spent on car payment(s).

---

## 3. Verified Python `Decimal` Calculations (`verify_calculations.py`)
- **Single-Loan Trap (`$50,000` New Car, `$5,000` down, `$45,000` financed @ `7.0%` APR for `72 months`):**
  - Monthly Payment: **`$767.21/month`** (`~$770/mo`, matching Experian/Edmunds averages)
  - Total Interest Paid: **`$10,239.12`**
  - Total Cash Paid (incl. down payment): **`$60,239.12`** (over `$60,000`)
  - Year-5 Estimated Value (`-55%` KBB depreciation): **`$22,500.00`** (`-$27,500.00` value lost)
  - Combined Depreciation + Interest Drain: **`$37,739.12`** (`~$38,000`)
- **20/3/8 Rule Smart Used Car (`$20,000` car, `$4,000` / 20% down, `$16,000` @ `7.0%` APR for `36 months`):**
  - Monthly Payment: **`$494.03/month`** (fits 8% rule at `$6,175/mo` or `$74,105/yr` gross household income; by contrast, buying that `$50,000` new car under 20/3/8 requires **`$185,262/yr`** gross income!)
  - Total Interest Paid: **`$1,785.08`** (saves **`$8,454.04`** in interest on a single car)
  - Months 37–120 (Years 4–10): **`$0/month` car payment** while setting aside `$200/month` to pay **cash** for the next `$20,000` used car every 10 years.
- **35-Year & 40-Year Wealth Opportunity Cost (`8.00%` annual nominal S&P 500 benchmark, matching Parts 5, 8–11):**
  - Conservative `$500/month` spared & invested over **35 years**: **`$1,146,941.24`** (over **$1.1 million**, `$210,000` cash contributed + `$936,941` compound growth; `$1,138,531.40` net of `0.03%` index fee).
  - Conservative `$500/month` spared & invested over **40 years**: **`$1,745,503.92`** (`$1,730,420.19` net of `0.03%` index fee).
  - Exact apples-to-apples driver simulation (paying for every used car every 10 years with `$200/mo` cash sinking fund + initial 36m loan): Driver B builds **`$1,164,532.18`** invested wealth over 35 years (plus `$16,800` cash in car fund), or **`$1,776,650.08`** over 40 years.
