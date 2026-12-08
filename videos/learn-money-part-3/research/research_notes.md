# Research Notes — How Stocks Actually Work (The Ice-Cream-Slice Trick) (`learn-money-part-3`)

**Channel:** ANYMYN Finance (`anymyn-finance`)  
**Series:** *Learn Money Like a Baby* — Part 3  
**Target Market:** United States (`en-US`, `USD`, `$`)

---

## 1. Phase 1 — Audience Modeling
1. **Intended Viewer:** A curious 10-year-old (and any everyday US viewer starting from zero) who thinks the "stock market" is either flashing red/green gambling numbers on TV or buying shiny lottery tickets.
2. **Existing Intuition:** "Stocks are squiggly lines on a screen where grown-ups guess if a line goes up or down."
3. **Core Misconception:** Thinking stocks are lottery tickets rather than real tiny ownership slices of real businesses—and thinking you have to guess which single company wins instead of holding a huge basket.
4. **Kid-World Toy / Mini-Character:** **The Ice-Cream-Shop Slice & 500-Shop Picnic Basket** — cutting a busy neighborhood ice cream shop into **ten slices** (`$10` a slice) so your `$10` buys one real piece of the shop, earning cash in **two** playful ways (coins from the **profit jar** + selling your slice when **three new carts** roll out), then comparing **one** storm-hit shop against a **five-hundred-shop picnic basket**.
5. **Playground Pocket Rule:** A stock isn't a lottery ticket—it's a slice of a real business, and owning a giant basket beats betting everything on one shop.
6. **Swipe-Away Risks Eliminated:** Zero textbook openers (*"Equity markets originated..."*), zero unexplained jargon (*"market capitalization"*, *"capital appreciation"*, *"systemic risk"*, *"equities"*, *"equity financing"*), zero spreadsheet dumps (`<= 6` sticky numbers total).

---

## 2. Primary US Sources & Verified Facts
1. **U.S. Securities and Exchange Commission (SEC Investor.gov) — *What Are Stocks?*:**
   - A share of stock gives the stockholder fractional ownership in a real corporation and a proportional claim on its assets and profits.
   - Businesses sell shares to raise expansion cash (launching products, opening new locations) without taking bank loans.
   - Stockholders make money two main ways: **dividends** (slices of shared profits, e.g. `$1.00` per share when `$10.00` is split across `10` shares) and **higher share value** (selling your `$10.00` slice for `$30.00` if the business triples in value).
2. **U.S. SEC Investor.gov — *Index Funds & Diversification* (`S&P 500`):**
   - An S&P 500 index fund holds shares across roughly **500** large US corporations spanning **11** market sectors.
   - Putting `$100.00` into `1` business exposes `100%` (`-$80.00` in an `80%` crash); putting `$100.00` across `500` companies puts just **`$0.20` (`0.20%`)** in each, so one failing shop leaves **`$99.80`** untouched.
3. **Board of Governors of the Federal Reserve System — *Survey of Consumer Finances* (`2022` & `2025`):**
   - **58%** of US families owned stock in 2022 (**56%** in 2025), predominantly through diversified mutual/index funds and retirement accounts.

---

## 3. Phase 2B — ELI10 Translation Table (Mandatory Pre-Script Bridge)

| Verified Research Fact (Primary Source + Decimal Math) | Kid-World Toy / Mini-Character | Spoken ELI10 Line (Draft) |
| :--- | :--- | :--- |
| SEC Investor.gov: Stock = fractional ownership in a real business issuing shares to grow (`10` shares × `$10` = `$100`) | Cutting a busy ice cream shop into **ten** real slices (`$10` each) instead of borrowing from a bank | *"Nope! A stock is just a slice of a real business! Picture your friend's busy ice cream shop. They cut ownership into ten slices—for ten bucks a slice."* |
| SEC Investor.gov: Dividends (`$10 / 10 = $1` per slice) + Share Price Growth (`$10 -> $30` across 3 carts) | Two ways your slice pays: coins from the **profit jar** OR selling your slice for way more when new carts open | *"Your slice pays two ways. Every sunny week, your slice gets a piece of the profit jar. And if they open way more shops, kids pay way more for your slice!"* |
| SEC Diversification / S&P 500 (`500` companies: `1` failing = `$0.20` on `$100` vs `$80` drop on `1` shop) | One rainy day melting `1` shop vs. a giant **five hundred**-shop picnic basket (`index fund`) | *"Careful though! Rain can ruin ONE shop fast. So smart folks grab one big picnic basket holding tiny slices of five hundred shops—called an index fund."* |

---

## 4. Visual Physical Metaphors & Hybrid Assets (`src/kit/`)
1. **Casino Wheel vs. Real Ice Cream Cone (`hero_cutout` + `pure_svg`):** Playful red slot lever / casino myth X'd out at `localFrame=0` next to a sunny ice cream shop sign.
2. **The 10-Slice Ice Cream Pie (`pure_svg`):** Tactile circular ice-cream-pie diagram slicing cleanly into **10 equal wedges**, lifting `$10` slice #1 right toward the camera.
3. **Way 1 — The Sunny Profit Jar (`hero_cutout`):** Real waffle-cone / ice cream shop cutout paired with golden `$1` coins dropping into a glass profit tip jar.
4. **Way 2 — Three Rolling Ice Cream Carts (`pure_svg`):** One little cart multiplying into three bright carts as the `$10` slice tag climbs upward (`$10` -> `$30`).
5. **Rain Cloud Over One Shop vs. 500-Shop Picnic Basket (`masked_card` / `hero_cutout` + `pure_svg`):** Dark rainstorm knocking over one lone stand (`$100 -> $20` drop), contrasted against a giant emerald **500-Shop Picnic Basket** (`index fund`) glowing steady!
