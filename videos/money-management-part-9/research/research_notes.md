# ANYMYN Research & Financial Claim Ledger
## Series: Money Management Skills You Need to Know (Part 9)
## Project: `money-management-part-9` — The Silent 1% Fee Leak

---

### 1. Phase 1 — Audience & Viewer Modeling (US Profile)
1. **Who is the intended viewer?** Curious American general viewer with zero assumed financial background who contributes to a workplace 401(k), Roth IRA, or brokerage account.
2. **What is their economic and geographic context?** US retirement and brokerage ecosystem: S&P 500 index ETFs/mutual funds (`0.015%–0.05%` expense ratios), traditional actively managed mutual funds (`0.50%–1.00%+`), employer 401(k) plan menus, and 1% AUM advisory fees. Currency is USD (`$`).
3. **What do they already understand about the topic?** They see small percentages like "1%" on an account summary and assume 1% means losing 1% of their money—tiny, harmless pocket change.
4. **What misconception or unanswered question do they hold?** *"If a fund only charges a 1% fee, I keep 99% of my money, right?"* They do not realize that an ongoing annual fee compounds *against* them every single year, removing money that would have multiplied over decades.
5. **Why would this information matter to them right now?** Once they capture their 401(k) match (Part 7) and open a Roth IRA (Part 8), picking a 1% fee fund instead of a 0.03% index fund inside those exact same accounts silently forfeits hundreds of thousands of dollars over a working career.
6. **What specific thing will they understand after watching?** A 1% annual fee does not take 1% of your wealth—over a 40-year career, it quietly drains nearly a quarter (`24.16%`, or `$418,013`) of everything you build. Always check and minimize your expense ratio.
7. **What would make them immediately swipe away?** Actuarial fee tables, regulatory jargon ("12b-1 distribution fees," "basis points," "net asset value deductions"), slow disclaimers, or repeating Part 5/7/8 lessons.

---

### 2. Authoritative US Data & Primary Benchmarks
1. **U.S. Securities and Exchange Commission (SEC) — Investor Bulletin: *"How Fees and Expenses Affect Your Investment Portfolio"*:**
   - Ongoing annual fees (expense ratios and advisory/AUM fees) reduce portfolio value directly each year *and* permanently eliminate all future compound returns those fee dollars would have earned.
   - In the SEC's canonical 20-year `$100,000` illustration (assuming a 4% annual return), a `0.25%` fee leaves `~$208,000` (`$208,815.20` exact), `0.50%` leaves `~$198,000` (`$198,978.89`), and `1.00%` leaves `~$179,000` (`$180,611.12`)—a gap of nearly `$29,000` even at a modest 4% return.
   - Under SEC disclosure rules (prospectus fee tables and Form CRS), funds must disclose their annual expense ratio clearly.
2. **Investment Company Institute (ICI) & Major US Index Benchmarks:**
   - Ultra-low-cost US S&P 500 index funds charge `0.03%` (e.g., Vanguard S&P 500 ETF `VOO`: `$3` per `$10,000` invested per year) or `0.015%` (Fidelity `FXAIX`).
   - ICI reports the asset-weighted average for pure index equity mutual funds at `~0.05%`, whereas overall equity mutual funds average `~0.40%` (driven higher by actively managed funds often charging `0.65%–1.00%+`, before counting 1% AUM advisor fees or higher-cost legacy 401(k) menu options).
3. **Pedagogical Continuity in Series:**
   - Part 5 established low-cost index compounding.
   - Part 7 established capturing the employer 401(k) match.
   - Part 8 established the Roth IRA Tax Shield (`$500/mo` @ `8%` gross).
   - **Part 9 (`The Silent 1% Fee Leak`)** protects the inside of those accounts from silent annual fee erosion.

---

### 3. Claim Ledger & Mathematical Proofs (`verify_calculations.py` via Python `Decimal`)
Baseline model: `$500/month` (`$6,000/year`) invested from age 25 to 65 (`40 years`, `480 months`) at an `8.00%` conservative nominal US equity gross return (monthly compounding ordinary annuity, matching Part 8's methodology).

| Claim | Spoken / Visual Figure | Exact Verified Calculation (`Decimal`) | Source / Proof |
| :--- | :--- | :--- | :--- |
| Monthly & career principal | `$500/mo` for `40 years` (`$240,000`) | `$500.00 × 480 months = $240,000.00` | `verify_calculations.py` |
| Ultra-low-cost index fund fee | `0.03%` (`$3` per `$10,000`/yr) | `$10,000 × 0.0003 = $3.00/year` | Vanguard `VOO` / SEC prospectus |
| High-fee fund / advisor fee | `1.00%` (`$100` per `$10,000`/yr) | `$10,000 × 0.0100 = $100.00/year` (`33.33×` higher) | SEC Investor Bulletin / 1% AUM benchmark |
| 40-year ending balance @ `0.03%` fee (`7.97%` net) | Over `$1.7 million` (`$1,730,420`) | `$1,730,420.19` | Python `Decimal` ordinary annuity |
| 40-year ending balance @ `1.00%` fee (`7.00%` net) | Just over `$1.3 million` (`$1,312,407`) | `$1,312,406.70` | Python `Decimal` ordinary annuity |
| Total wealth silently lost to `1%` fee | Over `$418,000` (`$418,013`) | `$1,730,420.19 - $1,312,406.70 = $418,013.49` | `verify_calculations.py` |
| Share of ending portfolio lost | Nearly a quarter (`24.16%`) | `$418,013.49 / $1,730,420.19 = 24.16%` | `verify_calculations.py` |
| Share of pure investment growth lost | `28.05%` of compound gains | `$418,013.49 / $1,490,420.19 = 28.05%` | `verify_calculations.py` |
| 30-year reference milestone (matching Part 8 horizon) | `$130,671.55` lost | `$740,657.05` (`0.03%`) vs `$609,985.50` (`1.00%`) | `verify_calculations.py` |

---

### 4. Physical Metaphor & Visual World (Ivory Grid Studio)
- **The Core Metaphor:** **The Brass Bleed Valve on Twin Golden Reservoirs**.
- Two identical crystal-and-brass vertical reservoirs sit side-by-side in the Unified Ivory Grid Studio (`#F3EFE5` / `#FAF7F0` / `#E9DFC9`), filling steadily with luminous golden liquid (`$500/mo`).
- The left reservoir has a microscopic sealed cap (`0.03%`), retaining virtually every drop as compound pressure pushes it skyward to `$1,730,420`.
- The right reservoir has a tiny, innocent-looking `1%` brass valve at its base. Early on, only thin drops escape—barely noticeable. But as the tower rises across decades, the continuous pressure forces a compounding torrent out through that tiny valve, draining `$418,013`—nearly a quarter of the entire column—into a Wall Street overflow basin below.
