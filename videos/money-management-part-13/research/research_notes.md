# ANYMYN Research Notes — Part 13: The Buy-Now-Pay-Later Trap (The Split-Payment Illusion)

**Project Slug:** `money-management-part-13`  
**Channel:** ANYMYN Finance (`anymyn-finance`, `en-US`, USD `$`)  
**Target Viewer:** Curious US general viewer with zero assumed finance background

---

## 1. Phase 1 — Audience & Viewer Modeling
1. **Intended Viewer:** Everyday American mobile shopper who regularly sees *"Pay in 4 interest-free payments of $50"* at online and in-store checkouts.
2. **Existing Mental Model:** *"It charges 0% interest, so it is basically free money that makes a $200 purchase easier on my budget."*
3. **Core Misconception:** Confusing **zero interest** with **zero cost**. Splitting a price tag cuts the brain's immediate *pain of paying* by 75%, causing shoppers to buy items they would never buy in cash and stack overlapping bi-weekly auto-drafts that collide in their checking account.
4. **Immediate Personal Stakes:** Hidden 20%+ overspending, stacked `$200` bi-weekly (`$400/month`) auto-drafts, `$35` bank overdraft fees triggered on a `$50` draft, and nearly `$300,000` in lost 30-year index fund compounding.
5. **One-Sentence Takeaway:** Zero percent interest is not free if it tricks you into spending more—follow the **Full-Price Rule**: if you would not happily pay the full price in cash today, never split it into four.
6. **Swipe-Away Risks Eliminated:** Zero moralizing lectures ("stop buying lattes"), zero academic psychology jargon ("hyperbolic discounting" -> "your brain forgets future bills"), zero cluttered tables.

---

## 2. Verified Primary US Sources
1. **Consumer Financial Protection Bureau (CFPB) BNPL Market Reports:**
   - **63% of BNPL borrowers** originated multiple simultaneous loans during the year (33% borrowed across multiple competing BNPL providers simultaneously).
   - Average BNPL borrower originates **~9.5 loans/year** at an average order size of **~$135**.
   - BNPL loans historically operated as **"phantom debt"** outside real-time traditional credit underwriting.
2. **Federal Reserve — Survey of Household Economics and Decisionmaking (SHED) & Fed Research:**
   - **15% of U.S. adults** used BNPL in the prior 12 months (up from 10% in 2021).
   - **11% of BNPL users** experienced a bank **overdraft or NSF fee** triggered by a BNPL auto-debit (**18%** among households with under `$100` in emergency savings vs `4%` with `$2,000+`).
   - **57% of late BNPL payers** reported being charged late fees.
3. **Behavioral Economics & NBER / Harvard Business School Research:**
   - **Prelec & Loewenstein (1998):** *"Pain of Paying"* theory — decoupling payment from consumption lowers psychological friction and weakens natural spending brakes.
   - **Berg, Burg, Keil, & Puri (NBER):** Merchants adding BNPL see an average **~20% lift in sales** driven by lowered perceived price barriers.
   - **Di Maggio, Katz, & Williams (Harvard Business School / NBER):** *"Liquidity Flypaper Effect"* — BNPL increases overall retail spending beyond standard liquidity predictions.

---

## 3. Verified Python `Decimal` Numbers (`verified_calculations.json`)
- **Single `$200` Split:** `$50.00` upfront = `25%` of price (`75%` upfront pain reduction).
- **4-Order Stacking Collision (`$200` every 2 weeks):**
  - Week 0: `$50` | Week 2: `$100` | Week 4: `$150` | **Week 6: `$200` due every 2 weeks (`$400` per 4-week month)** across `$800` total committed debt.
- **Overdraft Penalty Ratio:** A single `$35` US bank overdraft fee on a `$50` installment equals a **`70%` instant penalty** (`84%` if paired with a `$7` late fee = `$42`).
- **30-Year Opportunity Cost (`$200/mo` redirected at 8.00% S&P 500 benchmark):** **`$298,071.89`** (`$296,356.71` net of 0.03% index fee) — nearly **`$300,000`**.
