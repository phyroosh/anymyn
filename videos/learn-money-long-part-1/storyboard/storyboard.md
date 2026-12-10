# Creative Director Blueprint — `learn-money-long-part-1`
## Learn Money Like a Baby (Long-Form) — Episode 1
**Title:** The Whole Money Game From Zero (4 Rules Nobody Taught You)  
**Format:** `1920×1080` @ `60 FPS` (`16:9` Widescreen ANYMYN Motion & Storyboard)  
**Audio Master:** `333.48s` Whisper-aligned (`940` words, `136` breath pauses `[▮]`) + `2.52s` resolving tail = **`336.00s` (`20,160` frames)**  
**Channel Theme:** `FINANCE_THEME` (`#080808` Dark Void, `#EBEBEB` Light Studio, `#085B3A` Deep Emerald Accent)

---

## Visual Direction (Short-Form Engine Adapted to 16:9 Widescreen)
- **Luminance Pendulum:** Strictly alternates `dark -> light -> accent -> dark -> light -> accent` across all 18 scenes (zero back-to-back repeated luminances).
- **4-Typeface Engine (`src/kit/scene/fonts.ts`):** `authority` (Inter Bold lowercase), `prestige` (Bodoni Moda high-contrast serif), `human` (Dancing Script brush connectors), `monument` (Bebas Neue ALL-CAPS).
- **Single Accent Rule:** Max one non-neutral accent per scene (`#D32F2F` Crimson friction/debt, `#22A06B` Mint growth, `#00E5FF` Electric Cyan mastery, `#38E1E5` + `#FFF0BD` final resolution).
- **Whisper-Locked SubBeats & Kinetic Choreography:** Multi-beat `subBeats` driven by real 60 FPS word timestamps (`[P]` plosives, `[S]` sustained vowels, `[!]` vocal peaks), pairing `slam`, `shatter`, `hinge_3d`, `stretch`, `tremble`, and `heat_up` with `cameraImpulses` (`punch_in`, `impact_jolt`, `shake`).
- **16:9 Widescreen Safe Box (`LongformSceneRenderer`):** `X: 120–1800px`, `Y: 80–1000px` (`split_hero_left`, `split_hero_right`, `stacked_cinema`) with `SmartHeroSlot` real-world cutouts/photos + 2.5D sculptural SVG overlays and Zero-Blank-Frame at `localFrame = 0`.

---

## Whisper-Locked 18-Scene Production Timeline (60 FPS)

| # | Scene Slug | Chapter | Frames (`start–end`) | Luminance | Widescreen Layout | Hybrid Asset + 2.5D Prop | Kinetic Peak Beats | Transition Out |
|---|---|---|---|---|---|---|---|---|
| 1 | `s01_glass_box_hook` | Ch 1: Why Sitting Cash Melts | `0–1014` | `dark` | `split_hero_left` | `s01` `$100` bill cutout + Glass Box / 25y Overlay | `SMASH` / `WAY LIGHTER?` (`slam`, `punch_in`) | `diagonal_slice` (`12f`) |
| 2 | `s02_shrinking_cart` | Ch 1: Why Sitting Cash Melts | `1014–1620` | `light` | `split_hero_right` | `s02` Grocery cart cutout + Fill Gauge Overlay | `HALF GONE` (`slam` crimson, `impact_jolt`) | `whip_pan_right` (`10f`) |
| 3 | `s03_invisible_mouse` | Ch 1: Why Sitting Cash Melts | `1620–2658` | `accent` | `split_hero_left` | `pure_svg` Mouse + Melting Ice Cube + `$47.76` | `MOUSE` (`tremble`), `MOVING BACKWARD` (`slam`) | `diagonal_slice` (`12f`) |
| 4 | `s04_normal_bank_drip` | Ch 2: Sleepy Bank vs Shield Jar | `2658–3756` | `dark` | `split_hero_right` | `s04` Piggy bank cutout + `40¢` Drip Overlay | `NOPE.` (`slam`), `40 CENTS` (`shatter`) | `whip_pan_right` (`10f`) |
| 5 | `s05_shield_jar_fix` | Ch 2: Sleepy Bank vs Shield Jar | `3756–4410` | `light` | `split_hero_left` | `s05` Glass jar cutout + Emerald Shield Aura | `SHIELD JAR` (highlight), `$4.00` (`hinge_3d`) | `epiphany_flash` (`10f`) |
| 6 | `s06_ten_k_gap` | Ch 2: Sleepy Bank vs Shield Jar | `4410–5526` | `accent` | `stacked_cinema` | `pure_svg` `$407` vs `$4,802` (`12×`) Bars | `12× MORE` (`slam` cyan, `punch_in`) | `floor_dive` (`12f`) |
| 7 | `s07_bank_flip_question` | Ch 3: The Uphill Debt Snowball | `5526–6312` | `dark` | `split_hero_right` | `s07` Bank columns `masked_card` + Spread Overlay | `NASTIEST TRAP` (`slam` crimson, `impact_jolt`) | `whip_pan_left` (`10f`) |
| 8 | `s08_credit_card_spoon` | Ch 3: The Uphill Debt Snowball | `6312–7536` | `light` | `split_hero_left` | `s08` Gaming controller cutout + `$25` Spoon Overlay | `$25/MONTH` (`hinge_3d` crimson) | `diagonal_slice` (`12f`) |
| 9 | `s09_uphill_snowball` | Ch 3: The Uphill Debt Snowball | `7536–8340` | `dark` | `split_hero_right` | `pure_svg` Steep Hill + Growing Debt Snowball | `FRESH SNOW` (`heat_up`), `GROWS BACK` (`slam` + `shake`) | `whip_pan_right` (`10f`) |
| 10 | `s10_double_price_payoff` | Ch 3: The Uphill Debt Snowball | `8340–9504` | `light` | `split_hero_left` | `pure_svg` `$1,000` vs `$1,776` (`6 Years`) | `$1,800 BUCKS` (`slam`), `ROLLS UPHILL` (`tremble`) | `floor_dive` (`12f`) |
| 11 | `s11_flip_to_owner` | Ch 4: The 500-Company Snowball | `9504–10584` | `accent` | `split_hero_right` | `s11` Lemonade stand `masked_card` + Rain Risk | `WIPED OUT` (`slam` crimson), `REAL WEALTH` (`#FFF0BD`) | `whip_pan_right` (`10f`) |
| 12 | `s12_five_hundred_basket` | Ch 4: The 500-Company Snowball | `10584–12198` | `light` | `split_hero_left` | `s12` Picnic basket cutout + 500 Companies Orbit | `INDEX FUND` (`hinge_3d`), `BABY DOLLARS` (`stretch`) | `epiphany_flash` (`10f`) |
| 13 | `s13_thirty_year_snowball` | Ch 4: The 500-Company Snowball | `12198–13560` | `dark` | `split_hero_right` | `pure_svg` 30-Year Compounding Curve (`$227,933`) | `$220,000+` (`slam` cyan, `punch_in`) | `diagonal_slice` (`12f`) |
| 14 | `s14_six_times_reveal` | Ch 4: The 500-Company Snowball | `13560–14658` | `light` | `stacked_cinema` | `pure_svg` `$36K` In vs `$227.9K` Out (`6.33×`) | `6× YOUR MONEY` (`hinge_3d` mint) | `z_tumble` (`12f`) |
| 15 | `s15_three_forces_recap` | Ch 5: The Three Kitchen Jars | `14658–15564` | `dark` | `stacked_cinema` | `pure_svg` Three Forces Trio (Ice / Hill / Basket) | `MELTS` / `HITS BACK` (`slam`) / `YOUR FUTURE` (`stretch`) | `whip_pan_right` (`10f`) |
| 16 | `s16_three_jars_intro` | Ch 5: The Three Kitchen Jars | `15564–16722` | `light` | `split_hero_left` | `pure_svg` Three Kitchen Jars (`$50 Today` Lit) | `JAR 1: $50` (`slam` mint), `GUILT-FREE` (`hinge_3d`) | `diagonal_slice` (`12f`) |
| 17 | `s17_umbrella_and_snowball_jars` | Ch 5: The Three Kitchen Jars | `16722–19140` | `dark` | `split_hero_right` | `pure_svg` Jar 2 Shield + Flat Tire -> Jar 3 Auto-Slide | `GET LOST` (`slam`), `JAR 3: $20` (`hinge_3d`), `NEVER ANYTHING LEFT` (`slam`) | `epiphany_flash` (`10f`) |
| 18 | `s18_pocket_rule_finale` | Ch 5: The Three Kitchen Jars | `19140–20160` | `accent` | `stacked_cinema` | `pure_svg` Glowing `50 / 30 / 20` Trio + Heavy Lifting | `THREE JARS FIRST` (`stretch`), `HEAVY LIFTING` (`#FFF0BD`) | `resolving_fade` (`45f`) |
