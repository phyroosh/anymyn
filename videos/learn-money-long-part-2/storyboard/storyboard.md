# Remotion Visual Choreographer Blueprint — `learn-money-long-part-2`
**Title:** Where Every Paycheck Dollar Goes (4 Hidden Buckets)  
**Format:** `1920×1080` (`16:9` Widescreen) @ `60.000 fps` CFR, `48 kHz` Stereo  
**Total Duration:** `336.00s` (`20,160 frames`) — `328.48s` Koda VO + `7.52s` calm resolving tail  
**Directing Standard:** `remotion-visual-choreographer` (2–3.5s connected beats, `24–36f` smooth `Easing.out(cubic)` cross-morphs, critically damped `damping >= 24` springs, 3-layer focus: 1 hero cutout + 1 procedural glass/UI + 1 `HybridEditorialStack` headline, continuous camera drift).

---

## 1. 3-Layer Visual Philosophy & Continuity
- **Layer 1 (Environment):** `ChoreoScene` alternating **light-studio surfaces only** — `studio` (`#F4F6FA`), `sage` (`#EDF6F1`), `cream` (`#FAF7F0`), `sky` (`#EEF5FB`) — with subtle `1px` grid + continuous sub-pixel `translate3d` `driftIn` / `driftOut` / `floatPan` camera motion (zero dark themes, zero jarring shakes).
- **Layer 2 (Hero Cutout):** `GlideCutout` (`Easing.out(cubic)` over `26f`, full sub-pixel `translate3d`, soft ambient shadow, gentle hover).
- **Layer 3 (Procedural Motion UI + Typography):** Pure minimalist `TranslucentGlassCase` (crystal glass enclosure with zero extra top pills/text), `SmoothProgressGauge`, `SmoothYearRoll`, `SmoothGlassJar`, `SmoothGlassLock`, paired with ANYMYN's zero-jump `HybridEditorialStack` (`monument` / `prestige` italic / `authority` / `human`).
- **Overlapping Cross-Morphs (`SmoothMorphSlot`):** Consecutive visual moments overlap by `18–28f` with `Easing.out(Easing.cubic)` exit scaling (`1.0 -> 0.96`) so scenes flow seamlessly like one continuous camera.

---

## 2. Scene Choreography (2–3.5s Connected Beats @ 60 FPS)
1. **Scene 1 — `s01_paycheck_mystery` (`0–885f` | `void` | `driftIn`):**
   - `0–385f`: Crisp envelope inside `TranslucentGlassCase` (`$1,000.00 EARNED`) + `SmoothProgressGauge` (`$1,000`).
   - `360–575f`: Glass case softly dissolves (`dissolveStartFrame=375`) as `$220` lifts away feather-light and gauge glides `$1,000 -> $780`.
   - `550–715f`: Envelope glides into calm `ProofStrikeout` check (`NOT DROPPED / NOT ROBBED`).
   - `690–885f`: `$100` bills inside `TranslucentGlassCase` (`$780.00 KEPT`) + `78%` Blue `ArcSweep`.
2. **Scene 2 — `s02_four_simple_kitchen_jars` (`885–1779f` | `emerald` | `floatPan`):**
   - `0–345f`: Boss Desk `SmoothGlassJar` + strapped cash inside `TranslucentGlassCase` (`FREE BONUS`).
   - `320–550f`: Paycheck envelope gently scales inside Coral `ArcSweep` + `SmoothProgressGauge` (`$1,000 -> $780`).
   - `525–894f`: 4 translucent `SmoothGlassJar`s glide in smoothly one by one (`Taxes`, `Match`, `Tax-Free`, `Spend`).
3. **Scene 3 — `s03_bucket1_pizza_tax_jars` (`1779–2930f` | `studio` | `driftOut`):**
   - `0–265f`: 10-slice `InteractivePizzaWheel` inside `TranslucentGlassCase` (`$1,000 = 10 SLICES`).
   - `240–500f`: Glass case dissolves as 2 slices glide smoothly outward (`8 WARM SLICES LEFT`).
   - `475–860f`: 2 slices morph into 2 filling `SmoothGlassJar`s (`JAR 1: TOWN` & `JAR 2: HEALTH`).
   - `835–1151f`: Both frosted jars center smoothly (`PAYCHECK TAXES`).
4. **Scene 4 — `s04_bucket1_fire_truck_and_cold_pizza` (`2930–6530f` | `void` | `driftIn`):**
   - Smooth 2.5–3.5s cross-morphing beats: Jar 1 -> Highway `HybridMaskedCard` -> Fire Truck inside frosted rescue frame -> Worker slices converging -> Jar 2 (`8¢ / $1` gauge) -> Grandpa & Doctor Club (`50/50` split jars) -> Young-to-Gray `SmoothYearRoll` -> Over-withheld Jar -> `ProofStrikeout` on `SURPRISE PRIZE?` -> Cold frosted pizza inside icy `TranslucentGlassCase` (`NO EXTRA CHEESE`) -> Bucket 1 2-Jar Summary.
5. **Scene 5 — `s05_bucket2_401k_boss_match` (`6530–10854f` | `emerald` | `floatPan`):**
   - 8 warm slices -> Boss's `TranslucentGlassCase` Work Jar -> Your `$160` glides in -> Boss `+$160` glides on top -> `ProofStrikeout` on `WALK PAST FREE CASH?` -> `401(K) MATCH` glass lock -> `$320/MO` gauge -> `500 COMPANIES` picnic basket -> `SmoothYearRoll` (`2026 -> 2056`) -> Smooth dual-curve growth (`$364,692` vs `$729,384`) -> Bucket 2 Rule.
6. **Scene 6 — `s06_bucket3_acorn_oak_and_hsa` (`10854–16911f` | `studio` | `driftIn`):**
   - Shared + Boss jars -> Tax Wall `TranslucentGlassCase` -> 2 Magic Lunchboxes -> Acorn `$1,000` in sunny glass dome -> `SmoothYearRoll` (`2026 -> 2056`) morphing into `$17,449` Giant Oak -> Choice 1 (`$200` Acorn Glass Case) vs Choice 2 (`~$3,500` Struck Out) -> Roth IRA Lunchbox (`$7,500/YR` gauge) -> HSA Doctor Kit inside `TranslucentGlassCase` -> 3 `SmoothGlassLock`s gliding open -> `3× TAX-FREE` summary.
7. **Scene 7 — `s07_bucket4_payday_map_bookend` (`16911–20160f` | `void` | `driftOut`):**
   - 4-Step Payday Track -> Step 1 (`Boss Match` glass case) -> Step 2 (`Shield Umbrella` glass case) -> Step 3 (`HSA & Roth Lunchbox`) -> Step 4 (`Leftover Cash` gauge) -> Taco & Pizza celebration -> `ProofStrikeout` on `MESSY SPREADSHEET` -> Serene Pocket Rule bookend.
