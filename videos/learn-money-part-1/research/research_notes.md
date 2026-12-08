# Research Notes — What Money Actually Is (The Pizza-Ticket Trick) (`learn-money-part-1`)

**Channel:** ANYMYN Finance (`anymyn-finance`)  
**Series:** *Learn Money Like a Baby* — Part 1  
**Target Market:** United States (`en-US`, `USD`, `$`)

---

## 1. Phase 1 — Audience Modeling
1. **Intended Viewer:** A curious 10-year-old (and any adult starting personal finance from square one) who spends dollars every day without knowing *why* green paper has value or *why* printing more money makes prices jump.
2. **Existing Intuition:** Money itself is "valuable treasure," or banks/governments could make everyone rich simply by printing more bills.
3. **Core Misconception:** Confusing **tickets** (currency) with **real stuff** (goods, food, services, and helpful work).
4. **Kid-World Toy / Mini-Character:** **The Pizza-Ticket Game** — trying to swap a live chicken for a hot cheesy pizza (barter freeze) versus passing around trusted **"I Helped Someone" Thank-You Tickets** (`$20` bill costing `~7.3 cents` of paper), and watching what happens when someone prints `10x` more tickets without baking one extra pizza.
5. **Playground Pocket Rule:** Money isn't the real treasure—it's just a thank-you ticket for helping people, and tickets only stay strong when real stuff backs them up.
6. **Swipe-Away Risks Eliminated:** Zero professor openers (*"In 1776, Adam Smith explained..."*), zero textbook terms (*"double coincidence of wants"*, *"medium of exchange"*, *"fiat currency"*, *"quantity theory of money"*), zero spreadsheet dumping.

---

## 2. Primary US Sources & Verified Facts
1. **Board of Governors of the Federal Reserve System — Currency Operating Budget:**
   - Verified variable printing cost per Federal Reserve note: **$0.073 (`7.3 cents`)** for a `$20` bill, `$0.041` (`4.1 cents`) for a `$1` bill, and `$0.113` (`11.3 cents`) for a `$100` bill.
   - Face-to-material ratio on a `$20` bill: `$20.00 / $0.073 = 273.97x` its physical print cost.
2. **U.S. Bureau of Engraving and Printing (BEP):**
   - US currency paper is a blend of **75% cotton and 25% linen**—physically non-edible, non-gold fabric that holds value because Americans accept it as legal tender and a universal **medium of exchange**.
3. **Federal Reserve Bank of St. Louis (Economic Education & FRED):**
   - **Barter's "Double Coincidence of Wants":** Direct swaps require two people to each want what the other holds at the exact same moment (`N*(N-1)/2 = 45` exchange pairs for 10 goods vs. `9` prices with money).
   - **Quantity Theory of Money (`M * V = P * Y`):** When money tickets (`M`) multiply `10x` (`10 -> 100` tickets) while real output (`Y = 10` pizzas) and spending speed (`V`) stay fixed, the ticket price per pizza (`P`) jumps **`10x`** (from `1` ticket / `$20` to `10` tickets / `$200`), cutting each ticket's buying power by **`90%`**.

---

## 3. Phase 2B — ELI10 Translation Table (Mandatory Pre-Script Bridge)

| Verified Research Fact (Primary Source + Decimal Math) | Kid-World Toy / Mini-Character | Spoken ELI10 Line (Draft) |
| :--- | :--- | :--- |
| Fed Currency Budget: `$20` bill costs `$0.073` (`7.3 cents`, `75%` cotton / `25%` linen) to buy `$20` of goods (`273.97x`) | Green paper you can't eat or wear buying a hot cheesy `$20` pizza | *"Why can a tiny piece of green paper... buy a whole hot cheesy pizza? You can't eat that paper. It only costs about seven cents to print!"* |
| St. Louis Fed: Barter's double coincidence of wants (`45` pairs for `10` goods) | Trying to buy pizza when you only have a chicken, and the baker wants shoes | *"Say you want pizza, and all you've got is a chicken. Tough luck if the pizza guy hates chickens! You'd need someone who wants a chicken, and owns extra shoes!"* |
| Medium of exchange breaks swap gridlock into universal trust tokens | A shared game using "Thank-You Tickets" for helping someone out | *"Help someone out, and earn a trusted ticket. Pass that ticket to anyone else, and grab what you need!"* |
| Quantity Theory (`M*V = P*Y`): `10x` tickets (`10 -> 100`) on fixed `10` pizzas raises price `10x` (`90%` loss per ticket) | Printing `10x` extra pizza tickets without baking extra pizzas on the table | *"Now watch what breaks if someone prints ten times more tickets... without baking extra pizza. So now one pizza costs ten times more tickets."* |

---

## 4. Visual Physical Metaphors & Hybrid Assets (`src/kit/`)
1. **Paper vs. Hot Pizza (`hero_cutout` / `split_compare`):** Real US `$20` bill cutout paired with a hot cheesy pepperoni pizza cutout (`~7¢` paper vs. `$20` pie).
2. **Chicken vs. Pizza Barter Freeze (`split_compare` / `pure_svg`):** Live chicken cutout vs. pizza chef rejecting swap + sneaker/shoe chain puzzle.
3. **Thank-You Ticket Loop (`pure_svg`):** Crisp 2.5D glowing emerald `"HELPED"` ticket gliding cleanly from helper -> baker -> pizza.
4. **Ticket Photocopier Flood (`pure_svg`):** One fixed stack of `10` pizzas on the table while green tickets flood `10x` upward—forcing the pizza price tag from `1x` to `10x`.
5. **Pocket Rule Seal (`masked_card` + `pure_svg`):** Warm sunlit pizza shop / crisp US dollar medallion with *"Tickets follow real stuff"* pocket rule.
