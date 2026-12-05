# ANYMYN Research & Financial Claim Ledger
## Series: Money Management Skills You Need to Know (Part 11)
## Project: `money-management-part-11` — The Triple-Tax-Free Vault: The HSA

---

### 1. Phase 1 — Audience & Viewer Modeling (US Profile)
1. **Who is the intended viewer?** Curious American general viewer with zero assumed financial background—especially employees enrolled in a High-Deductible Health Plan (HDHP) who either ignore their Health Savings Account (HSA), confuse it with a "use-it-or-lose-it" FSA, or swipe their HSA debit card for every pharmacy copay.
2. **What is their economic and geographic context?** United States workplace benefits and IRS tax code: 401(k) (covered in Part 7), Roth IRA (covered in Part 8), and the Health Savings Account (HSA) with 2026 IRS contribution limits (`$4,400` individual / `$8,750` family). Currency is USD (`$`).
3. **What do they already understand about the topic?** They know a 401(k) saves taxes now (taxed later) and a Roth IRA is taxed now (tax-free later), and they think an HSA is just a medical checking account for doctor visits.
4. **What misconception or unanswered question do they hold?** *"Isn't an HSA just a healthcare debit card—and don't you lose the money at the end of the year?"* (Confusing HSAs with FSAs, and failing to invest the HSA balance inside low-cost index funds.)
5. **Why would this information matter to them right now?** According to the Employee Benefit Research Institute (EBRI), only ~18% of HSA holders invest their balance beyond cash—meaning over 80% silently forfeit hundreds of thousands of dollars in triple-tax-free compound growth while facing an estimated `$185,500` in average individual retiree healthcare costs (Fidelity 2026).
6. **What specific thing will they understand after watching?** An HSA is the only account in America that skips taxes at all three gates—going in, growing inside, and coming out for medical bills. If you invest your HSA in an index fund (`$4,400/yr` -> over `$546,000` in 30 years) and pay small medical bills out of pocket while saving receipts, it becomes a stealth retirement vault that beats even a Roth IRA and 401(k).
7. **What would make them immediately swipe away?** Tax-code section numbers (`IRC §223`, `Section 125`), confusing HDHP actuarial formulas, or repeating Part 8's Roth IRA orchard metaphor.

---

### 2. Authoritative US Data & Primary Benchmarks
1. **IRS Rev. Proc. 2025-19 (2026 HSA Limits):**
   - Self-only HDHP coverage limit: **`$4,400`** (`$366.67/month`)
   - Family HDHP coverage limit: **`$8,750`**
   - Age 55+ statutory catch-up contribution: **`+$1,000`**
   - *(Note: Rev. Proc. 2026-24 raises 2027 limits to `$4,500` self-only / `$9,000` family.)*
2. **IRS Publication 969 (Health Savings Accounts):**
   - **Triple Tax Advantage:** Contributions reduce federal taxable income (and bypass the `7.65%` FICA payroll tax when made through an employer Section 125 payroll plan); investment growth inside the account is tax-free; distributions for qualified medical expenses are 100% tax-free at any age.
   - **Zero Expiration & Receipt Rule:** Unlike an FSA, HSA balances roll over forever. Qualified medical expenses paid out of pocket can be reimbursed tax-free years or decades later as long as the HSA was established before the expense occurred and receipts are saved.
   - **Age 65 Rule:** Once you turn 65, the `20%` non-medical penalty disappears completely—non-medical withdrawals are simply taxed as ordinary income (just like a Traditional 401(k)/IRA), while medical withdrawals remain `0%` tax forever.
3. **EBRI HSA Database (Employee Benefit Research Institute):**
   - Only **`18%`** of HSA account holders invest their HSA funds in assets other than cash (over `80%` leave it in low-interest cash).
4. **Fidelity 2026 Retiree Health Care Cost Estimate:**
   - Average 65-year-old single retiree retiring in 2026 is projected to spend **`$185,500`** out of pocket on healthcare in retirement (roughly double for couples).

---

### 3. Claim Ledger & Mathematical Proofs (`verify_calculations.py` via Python `Decimal`)
Baseline model: **`$4,400/year`** (`$366.67/month`) of gross paycheck allocated over **`30 years`** at **`8.00%`** nominal annual return (monthly compounding, consistent with Parts 8, 9, and 10). Federal marginal bracket assumed at **`22%`** + **`7.65%`** FICA payroll tax (`29.65%` combined at Entry Gate) and **`15%`** long-term capital gains tax at Exit Gate for taxable brokerage.

| Claim | Spoken / Visual Figure | Exact Verified Calculation (`Decimal`) | Source / Proof |
| :--- | :--- | :--- | :--- |
| 2026 IRS individual HSA contribution limit | `$4,400/year` (`$4,400`) | `$4,400.00/yr` (`$8,750` family) | IRS Rev. Proc. 2025-19 |
| Share of HSA holders who invest beyond cash | Under `1 in 5` (`~18%`) | `18%` invested; `82%` in cash | EBRI HSA Database |
| Upfront tax saved on `$4,400` payroll HSA (22% + 7.65% FICA) | `~$1,305/year` (`~30%` skipped) | `$1,304.60/yr` (`$39,138.00` over 30 yrs) | `verify_calculations.py` |
| Invested HSA ending balance after 30 years at 8% | Over `$546,000` (`$546,465`) | `$546,465.13` (`$132,000` put in) | `verify_calculations.py` |
| Invested HSA net-of-fee check (`0.03%` index fee = `7.97%`) | `$543,149` | `$543,148.50` | `verify_calculations.py` |
| Roth IRA ending balance on same `$4,400` gross paycheck | `$384,438` (`+$162,027` HSA win) | `$3,095.40/yr` after tax -> `$384,438.22` | `verify_calculations.py` |
| Traditional 401(k) net ending balance on same `$4,400` gross | `$393,635` (`+$152,830` HSA win) | `$4,063.40/yr` after FICA -> `$504,660.55` gross -> `$393,635.23` net | `verify_calculations.py` |
| Taxable brokerage net ending balance on same `$4,400` gross | `$340,702` (`+$205,763` HSA win) | `$384,438.22 - $43,736.43 LTCG = $340,701.79` | `verify_calculations.py` |
| Uninvested cash HSA (`0.45%` APY) after 30 years | `$141,297` (`$405,169` missed) | `$141,296.54` (`$546,465.13 - $141,296.54 = $405,168.59`) | `verify_calculations.py` |
| Average single retiree out-of-pocket medical need at 65 | `$185,500` | `$185,500` (single, Fidelity 2026) | Fidelity Investments |

---

### 4. Physical Metaphor & Visual World (Ivory Grid Studio)
- **The Core Metaphor:** **The Three Brass Tax Gates & The Triple-Tax-Free Glass Vault**.
- On the Unified Ivory Grid Studio stage (`#F3EFE5` / `#FAF7F0` / `#E9DFC9`), three architectural **Tax Toll Gates** stand in sequence: **Gate 1 (Paycheck Entry)**, **Gate 2 (30-Year Growth)**, and **Gate 3 (Retirement Exit)**.
- A `401(k)` gold coin stack glides past Gate 1 (income-tax free, though clipped by FICA), grows at Gate 2, and gets sliced by a heavy brass blade at **Gate 3**.
- A `Roth IRA` coin stack gets sliced up front at **Gate 1**, then passes Gate 2 and Gate 3 untouched.
- The **HSA Emerald-Gold Vault Sphere** glides through **ALL THREE GATES** with zero tax blades dropping—transforming from a misused plastic debit card (snapped into an investing flywheel!) into a `$546,465` triple-tax-free vault sitting above a `$340,702` taxable brokerage column (`+$205,763` ahead!).
