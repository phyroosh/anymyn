# Programmatic Visual Essay Blueprint — `learn-money-long-part-2`
**Title:** Where Every Paycheck Dollar Goes (4 Hidden Buckets)  
**Format:** `1920×1080` (`16:9`, `1.5×` scaled from `1280×720` baseline) @ `60.000 fps` CFR, `48 kHz` Stereo  
**Total Duration:** `365.00s` (`21,900 frames`) — `328.48s` Koda VO + `2× 6.00s` Silent Visual Showcases + `24.52s` Calm Outro  
**Aesthetic Lineage:** 3Blue1Brown / Manim Programmatic Visual Essay (`src/kit/longform/essay/`)

---

## 1. Canvas & Tri-Color Semantic Lock
- **Base Canvas:** Deep Midnight Navy `#0B0E20` (`rgb(11, 14, 32)`) + `1px` `#1D2038` Cartesian grid (`0%` grain, vignette, bloom, shadows, camera shake, or spring bounce).
- **Typography:** `CMU Serif` Regular (`500` optical weight, never bold) + MathJax SVG `WriteLaTeX` (`CMMI` italic variables) + `tabular-nums` live counters/bars.
- **Tri-Color Semantic Lock (Locked Across Every Diagram, Equation, Table, Bar & Caption):**
  - **Gold `#EFC565` (Concept A / Free Wealth & Growth):** Boss Match (`+$160`), `$729,384` Matched Snowball, Acorn->Oak (`$17,449`), `$200` Upfront Seed Tax, 3-Lock Tax-Free HSA (`$4,400/yr`), Steps 1 & 3.
  - **Sky Blue `#59C0DF` (Concept B / Your Effort & Shield):** `$780` Take-Home Pay, `$160` Employee Deposit, `$364,692` Solo Snowball, Rainy-Day Shield (`Step 2`).
  - **Coral `#E07890` (Concept C / Taxes & Shrinkage):** `-$220` Missing Paycheck, `$143.50` Town/Country Tax, `$76.50` (`8¢/$1`) FICA Health & Grandpa Club, `$3,490` Deferred Oak Tax Bill.

---

## 2. Audio Mixing & Silent Visual Showcases (`smart_mix_essay_stems`)
- **Strict Zero-SFX Policy:** `0` whooshes, clicks, pops, chimes, or risers.
- **`00:00.00 – 00:10.00` (`f00000 – f00600`):** 100% dry baritone voiceover (zero music).
- **`00:10.00 – 00:11.00` (`f00600 – f00660`):** `68 BPM` low-pass Lo-Fi Chillhop Rhodes bed fades in (`60f` cosine ramp), sitting `-13.5 dB` under active speech.
- **Silent Visual Showcase #1 (`02:49.53 – 02:55.53` | `f10172 – f10532`, `6.00s`):** Inserted cleanly at Whisper `[▮▮]` pause after *"past $720,000."* Lo-fi bed rises `+5.0 dB` while the 30-year compounding curves and `LiveBarMeters` sweep smoothly to `$729,384` vs `$364,692`.
- **Silent Visual Showcase #2 (`03:56.38 – 04:02.38` | `f14183 – f14543`, `6.00s`):** Inserted cleanly at Whisper `[▮▮]` pause after *"nearly 3,500 bucks later?"* Lo-fi bed rises `+5.0 dB` while the Acorn->Oak growth curve displays the `$200` Gold vs `$3,490` Coral tax gap.
- **`06:04.50 – 06:05.00` (`f21870 – f21900`):** `30f` clean music fade-out (`-14.2 LUFS`, `-1.0 dBTP`).

---

## 3. Continuous-Canvas Chapter Map & Transitions

| # | Scene / Chapter | Timeline (`60 FPS`) | Transition / Continuity | Left Pane (Geometric) | Right Pane / Center (Algebra, Tables, Cards) |
|:-:|:---|:---|:---|:---|:---|
| **0** | `hook` | `0.00s–29.65s` (`f0–f1779`) | `12f` `#0B0E20` blank -> 2-line premise -> `36f` breather -> Origin Circle -> `ChapterReset` | Centered `$1,000` vector ring morphs into `$780` Blue + `-$220` Coral + `+$160` Gold | 2-line premise card (`"A $1,000 paycheck hits your desk."` / `"Only $780 arrives."`), closing on Thesis Card `"Where does every dollar go?"` |
| **1** | `1 Bucket one: the two tax jars` | `29.65s–108.83s` (`f1779–f6530`) | `ChapterResetEnvelope` (`30f` fade out -> breather) | 10-slice circular vector ring + **Ghosted `28%` full ring**; 2 Coral sectors peel into Town & FICA arcs | `WriteLaTeX` deduction (`$1000 - $143.50 - $76.50 = $780`), `LiveBarMeters` (`tabular-nums`), `ProofStrikeout` on Spring Check myth |
| **2** | `2 Bucket two: the employer match` | `108.83s–186.90s` (`f6530–f11214`) | `ChapterResetEnvelope` (hosts **Silent Showcase #1**) | `$160` Blue + `$160` Gold vectors feed 30-year compounding plot with **Ghosted solo curve** | `WriteLaTeX` `$160 + $160 = $320/mo`, continuous `LiveBarMeters` sweep (`$364,692` vs `$729,384`) |
| **3** | `3 Bucket three: seed vs. tree` | `186.90s–259.25s` (`f11214–f15555`) | `ChapterReset` in; **NO clear out** (hosts **Silent Showcase #2**) | Acorn `$1,000` -> Oak `$17,449` exponential growth curve & node pulse | Roth vs. Traditional table + `HighlightGlide` (`$200` Gold vs `$3,490` Coral) + `ProofStrikeout` on Choice 2 |
| **4** | `4 The three-lock doctor vault` | `259.25s–293.85s` (`f15555–f17631`) | **In-Place Spatial Continuity** (`24f` `ChapterHeader` crossfade only) | Same left-pane tax curve transforms **in-place** with 3 concentric shield rings (`HSA`) | Right table morphs **in-place** into 3-Lock Matrix (`Normal` / `Roth` / `HSA`), `HighlightGlide` across 3 `"$0 Tax"` rows |
| **5** | `5 The four-step payday map` | `293.85s–327.70s` (`f17631–f19662`) | `ChapterResetEnvelope` | 4 vertical bucket nodes connected by sequential `GrowArrow` flow vectors | `HighlightGlide` + `WriteLaTeX` stepping `1 Match -> 2 Shield -> 3 Seed & HSA -> 4 Free Spend` |
| **6** | `verdict-bookend` | `327.70s–340.50s` (`f19662–f20430`) | Rapid centered compression (`12f` breathers) | Bookend `$1,000` circle cleanly partitioned into the 4 semantic buckets | Refuted spreadsheet (`ProofStrikeout`) -> `"Four buckets. One order."` -> **Gold `#EFC565` Punchline Card** -> Bookend |
| **7** | `outro-sequence` | `340.50s–365.00s` (`f20430–f21900`) | `ChapterResetEnvelope` + `30f` music fade-out | `EssayEmblemCTA`: `45°/s` linear CCW spinning triad logo | 4-line calm takeaway (`10.0s`) -> 4-item sequel teaser list (`9px` Gold/Blue/Coral/White bars, `8.5s`) -> 2-line CTA (`6.0s`) |

---

## 4. Visual Lead-In Discipline (`8–16 frames` @ 60 FPS)
Every `WriteLaTeX`, `GrowArrow`, `ArcSweep`, `HighlightGlide`, and `ProofStrikeout` initiates **`10–14 frames` (`0.17–0.23s`) ahead** of the narrator's corresponding Whisper onset so the motion lands right as the phrase completes. All bottom captions remain strictly 1 line (`7–13 words`), anchored `51px` above the bottom edge, swapping with `16f` (`8f` @ 30fps) linear opacity fades and `0px` vertical drift.
