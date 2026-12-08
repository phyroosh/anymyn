# Research Notes — How Banks Actually Work (The Cookie-Jar Lending Trick) (`learn-money-part-2`)

**Channel:** ANYMYN Finance (`anymyn-finance`)  
**Series:** *Learn Money Like a Baby* — Part 2  
**Target Market:** United States (`en-US`, `USD`, `$`)

---

## 1. Phase 1 — Audience Modeling
1. **Intended Viewer:** A curious 10-year-old (and any adult starting personal finance from zero) who thinks a bank is just a giant locked safe where your paper bills sit quietly in a drawer with your name on them.
2. **Existing Intuition:** "When I hand the bank $100, they lock my $100 in a little box until I come back."
3. **Core Misconception:** Thinking banks make money by charging tiny locker fees—rather than lending out most of your money at high interest (`~11.9%`) while tossing you a tiny crumb (`~0.39%`) on standard savings.
4. **Kid-World Toy / Mini-Character:** **The Cookie-Jar Lending Machine** — dropping 100 cookies (`$100`) into the bank counter jar, watching `10` cookies (`$10`) stay on the shelf while `90` cookies (`$90`) sneak out the back door to a neighbor's lemonade stand, who brings back `~11–12` extra cookies while the bank hands you less than half a cookie (`~40 cents`)—plus what happens if every kid knocks on the jar at once (`bank run`) and the federal safety lock (`$250,000` FDIC shield).
5. **Playground Pocket Rule:** A bank isn't a dusty treasure chest—it's a cookie-sharing machine that rents your money out and keeps the giant slice unless you ask for a better deal.
6. **Swipe-Away Risks Eliminated:** Zero textbook openers (*"Fractional-reserve banking originated..."*), zero jargon (*"net interest margin"*, *"reserve ratio"*, *"liquidity crisis"*, *"depository institution"*), zero spreadsheet dumps (`<= 5–6` sticky numbers total).

---

## 2. Primary US Sources & Verified Facts
1. **Federal Deposit Insurance Corporation (FDIC) — National Rates & Deposit Insurance:**
   - **FDIC National Rate Average (Savings Accounts, 2026):** ~**0.39% APY** (`$0.39` earned per year on `$100.00`).
   - **FDIC Standard Maximum Deposit Insurance:** **$250,000** per depositor, per insured bank, per ownership category.
2. **Board of Governors of the Federal Reserve System — G.19 Consumer Credit / FRED (`TERMCBPER24NS`):**
   - **Commercial Bank 24-Month Personal Loan Rate (mid-2026):** **11.90% APR**.
   - On `$90.00` lent at `11.90% APR`: `$10.71` simple annualized interest in 1 year (`$11.58` total interest over 24 monthly payments of `$4.23`; `$11.90` annualized per `$100` lent).
   - **Bank vs. Saver Ratio:** `11.90% / 0.39% = 30.51x` rate spread (`$10.71 / $0.39 = 27.46x` dollar spread on `$90` lent for 1 year).
3. **Board of Governors of the Federal Reserve System — Reserve Requirements:**
   - Effective March 26, 2020, statutory reserve requirements were set to `0%`, while US commercial banks retain discretionary vault cash and liquid reserves (illustrative **10% shelf cash / 90% lent out** split: `$10` shelf / `$90` lent on a `$100` deposit).
4. **High-Yield Savings Contrast (US Online Banks):**
   - Typical online HYSA yield (`~4.00% APY`) pays `$4.00` per year on `$100.00`—**10.26x** the FDIC national savings average (`$0.39`).

---

## 3. Phase 2B — ELI10 Translation Table (Mandatory Pre-Script Bridge)

| Verified Research Fact (Primary Source + Decimal Math) | Kid-World Toy / Mini-Character | Spoken ELI10 Line (Draft) |
| :--- | :--- | :--- |
| Bank deposits don't sit idle in a locked box; illustrative `10%` (`$10`) shelf buffer + `90%` (`$90`) lent out | Dropping `$100` in the bank jar -> `$10` stays on shelf, `$90` sneaks out the back door to a lemonade stand | *"Nope! Most of it sneaks straight out the back door! The bank leaves about ten bucks on the shelf. Then it hands ninety bucks to a neighbor building a lemonade stand!"* |
| Fed G.19 (`11.90%` APR -> `$11.58` on `$90` over 24m / `$10.71` in 1yr) vs. FDIC Savings Avg (`0.39%` APY -> `$0.39`) | Neighbor brings back `~11` extra cookies (`$11`), and bank tosses you less than half a cookie (`40¢`) | *"Your neighbor pays the bank back, plus eleven extra bucks for borrowing it! Then the bank hands you... about forty cents as a thank-you."* |
| Bank run risk when only `$10` is on the shelf + FDIC `$250,000` federal deposit insurance shield | Everyone knocking on the bank door at once—saved by a giant government safety lock | *"What if everyone knocks and wants their hundred bucks right now? Uh-oh! Only ten bucks are on the shelf! Good thing real banks have a giant government safety shield watching your cash."* |
| HYSA (`~4.00%` APY = `$4.00` = `10.26x` more than `0.39%`) / Shopping for a better savings deal | Picking a jar that shares a way bigger cookie slice back with you | *"A bank isn't a treasure chest. It's a lending machine that keeps the big slice... unless you pick a bank that pays you more!"* |

---

## 4. Visual Physical Metaphors & Hybrid Assets (`src/kit/`)
1. **Locked Bank Vault vs. Sneaky Back Door (`hero_cutout` + `pure_svg`):** Crisp US `$100` bill / bank vault cutout opening to reveal a sneaky back exit door (`LocalFrame = 0` visible).
2. **Cookie-Jar / Cash Shelf Split (`pure_svg`):** `$10` stack sitting quietly on a steel vault shelf while `$90` sprints out toward a bright **Lemonade Stand** cutout (`hero_cutout`).
3. **The Unfair Cookie-Slice Scale (`split_compare` / `pure_svg`):** Towering `$11` profit stack going into the bank's pocket vs. a tiny `40¢` coin crumb handed to the saver.
4. **The Everybody-Knocks Alarm & Federal Shield (`pure_svg`):** Crowd of hands knocking on the vault door (`$10` left on shelf!) rescued by a glowing emerald **FDIC `$250K` Safety Shield**.
5. **Treasure Chest vs. Lending Machine Pocket Rule (`masked_card` + `pure_svg`):** Playful kitchen-table medallion seal contrasting a dusty lockbox against an active lending gear + bigger saver slice.
