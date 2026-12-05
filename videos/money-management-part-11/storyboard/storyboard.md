# ANYMYN Creative Director Visual Editing Blueprint (Phase 0–5)
## Series: Money Management Skills You Need to Know (Part 11)
**Video Title:** Money Management Skills You Need to Know: Part 11 — The Triple-Tax-Free Vault: The HSA  
**Video Slug:** `money-management-part-11`  
**Composition ID:** `HsaVault` (`src/hsa-vault/`)  
**Timeline Spec:** `1080×1920` | **`60 FPS`** | **`4,470 frames`** (`74.500s`)  
**Audio Master:** `videos/money-management-part-11/audio/voiceover_elevenlabs_original.wav` (`72.860s`, speech ends `72.320s` / `f4339`, 1.00× natural Buster delivery)  
**Whisper Alignment:** `videos/money-management-part-11/audio/voiceover_alignment.json` (`185` spoken words, `26` breath pauses `>=200ms`)

---

## OUTPUT SECTION A: AUDIO ALIGNMENT TABLE & VOCAL SCORE

### Annotated Vocal Score (Measured via `openai-whisper-small` @ 60 FPS)
```text
A [S][!]401k [P]gets [P][S]taxed at [P]the end.[~] [▮▮]
[!]A [!]Roth [!]IRA [P][S][!]gets [P][S]taxed at [P]the [S][!]start, [▮] [P]but [P]there is one [S]hidden [S]account
in [S][!]America [P][S]that [P]gets [P][S]taxed [S]zero [P][S][!]times.[~] [▮▮]
It is [!]called an [S]HSA, [▮] or [S]Health [S]Savings [S]Account.[~] [▮▮]
If your [!]health [P]plan [S][!]qualifies, [▮] [!]you [!]can [!]open one, [▮] yet [!]most [P]people [S]swipe it
like a [P]debit card, [▮] [S][!]leaving over 80 % of [S]accounts in cash.[~] [▮▮]
[S][!]Here [!]is [!]what [P]they miss.[~] [▮▮]
If [!]you [S][!]invest [P][!]that [!]money [S][!]inside [!]an index fund, [S]it skips [P][S]taxes [P][S]three [P][S]times
[!]in [!]a [!]row.[~] [▮▮]
Zero [P]tax [P]going in, [▮▮] zero [P][S][!]tax while it [P][S][!]grows, [▮▮] and zero [P][S]tax coming [S]out
from medical [P]bills.[~] [▮▮]
Look at [P][!]the math.[~] [▮▮]
[P][!]Take [!]$4 [S],400 [S]a year from your [P][S]paycheck for 30 [S]years.[~] [▮▮]
In a [!]normal [P][S][!]brokerage, [P][S]taxes [S]leave around [S]$340 [S],000.[~] [▮▮]
In an [S]HSA, [▮▮] over [S]$546 [S],000.[~] [▮▮▮]
Even [P][!]better, [▮] [P]pay small [P][!]bills [S]out of [P]pocket and save [!]your [S]receipts.[~]
[S]You can cash [P]them [!]in [P][S]tax [S]-free [P][S]decades [S]later.[~] [▮▮]
And after [S]65, [▮▮] any extra works just like a normal [S]retirement [S]account.[~] [▮▮]
Stop [S]spending your [S]HSA like cash, [▮▮] [!]invest it, [▮] [P][!]guard [P]the [S]receipts, [▮] and [P]turn [S]medical
[S]savings [S]into a [S]stealth [S]retirement vault.[~]
```

### Key Word Alignment & Semantic Weight Selection (Full 185-word table in `videos/money-management-part-11/audio/vocal_score.md`)

| # | Word | Start–End (s) | Frames @ 60fps | Markers | Semantic Weight (1–5) | On-Screen? |
|---:|:---|:---|:---|:---|:---:|:---|
| 2 | `401k` | `0.080s – 1.080s` | `f0005 – f0065` | `[S] [!]` | 5 | YES (`401(k)`, `f0003`) |
| 4 | `taxed` | `1.420s – 2.040s` | `f0085 – f0122` | `[P] [S]` | 4 | YES (`taxed`, `f0083`) |
| 7 | `end.` | `2.260s – 2.640s` | `f0136 – f0158` | `[~] [▮▮]` | 5 | YES (`end.`, `#D32F2F`, `f0134`) |
| 9–10 | `Roth IRA` | `3.200s – 3.800s` | `f0192 – f0228` | `[!]` | 5 | YES (`Roth IRA`, `f0190`) |
| 15 | `start,` | `5.200s – 5.640s` | `f0312 – f0338` | `[S] [!] [▮]` | 5 | YES (`start.`, `#D32F2F`, `f0310`) |
| 20–21 | `hidden account` | `6.960s – 7.960s` | `f0418 – f0478` | `[S]` | 4 | YES (`hidden account`, `f0416`) |
| 27–28 | `zero times.` | `10.220s – 11.240s` | `f0613 – f0674` | `[P] [S] [!] [~] [▮▮]` | 5 | YES (`zero times.`, `#22A06B`, `f0611`) |
| 33 | `HSA,` | `12.880s – 13.560s` | `f0773 – f0814` | `[S] [▮]` | 5 | YES (`HSA`, `monument`, `f0771`) |
| 35–37 | `Health Savings Account.` | `14.060s – 15.160s` | `f0844 – f0910` | `[S] [~] [▮▮]` | 4 | YES (`Health Savings Account.`, `f0842`) |
| 42 | `qualifies,` | `16.380s – 16.980s` | `f0983 – f1019` | `[S] [!] [▮]` | 4 | YES (`qualifies`, `#22A06B`, `f0981`) |
| 54–55 | `debit card,` | `20.240s – 20.920s` | `f1214 – f1255` | `[P] [▮]` | 4 | YES (`debit card`, `f1212`) |
| 58–63 | `80% ... cash.` | `21.740s – 23.620s` | `f1304 – f1417` | `[~] [▮▮]` | 5 | YES (`80%+ in cash.`, `#D32F2F`, `f1302`) |
| 66–68 | `what they miss.` | `24.880s – 25.400s` | `f1493 – f1524` | `[!] [P] [~] [▮▮]` | 5 | YES (`what they miss.`, `#00E5FF`, `f1491`) |
| 71 | `invest` | `26.220s – 26.640s` | `f1573 – f1598` | `[S] [!]` | 5 | YES (`invest`, `f1571`) |
| 76–77 | `index fund,` | `27.900s – 28.580s` | `f1674 – f1715` | `-` | 4 | YES (`index fund`, `f1672`) |
| 81–85 | `three times in a row.` | `29.860s – 31.340s` | `f1792 – f1880` | `[P] [S] [!] [~] [▮▮]` | 5 | YES (`3x in a row.`, `f1790`) |
| 86–89 | `Zero tax going in,` | `31.960s – 33.160s` | `f1918 – f1990` | `[P] [▮▮]` | 5 | YES (`ZERO TAX / going in`, `f1916`) |
| 90–94 | `zero tax while it grows,` | `33.580s – 34.840s` | `f2015 – f2090` | `[P] [S] [!] [▮▮]` | 5 | YES (`ZERO TAX / while it grows`, `f2013`) |
| 96–102 | `zero tax coming out ... bills.` | `35.400s – 37.880s` | `f2124 – f2273` | `[P] [S] [~] [▮▮]` | 5 | YES (`ZERO TAX / coming out / medical bills.`, `f2122`) |
| 108–111 | `$4,400 a year` | `39.780s – 41.780s` | `f2387 – f2507` | `[!] [S]` | 5 | YES (`$4,400 a year`, `#00E5FF`, `f2385`) |
| 116–117 | `30 years.` | `42.740s – 43.420s` | `f2564 – f2605` | `[S] [~] [▮▮]` | 4 | YES (`for 30 years.`, `f2562`) |
| 121–126 | `brokerage ... $340,000.` | `44.420s – 47.480s` | `f2665 – f2849` | `[P] [S] [~] [▮▮]` | 5 | YES (`BROKERAGE / $340,000`, `#D32F2F`, `f2663`) |
| 129–132 | `HSA, over $546,000.` | `48.480s – 51.540s` | `f2909 – f3092` | `[S] [~] [▮▮▮]` | 5 | YES (`IN AN HSA / $546,000+`, `#22A06B`, `f2907`) |
| 142–144 | `save your receipts.` | `55.120s – 56.080s` | `f3307 – f3365` | `[!] [S] [~]` | 5 | YES (`save receipts.`, `#00E5FF`, `f3305`) |
| 150–153 | `tax-free decades later.` | `57.400s – 59.180s` | `f3444 – f3551` | `[P] [S] [~] [▮▮]` | 5 | YES (`tax-free decades later.`, `#00E5FF`, `f3442`) |
| 156–165 | `65 ... normal retirement account.` | `60.020s – 63.560s` | `f3601 – f3814` | `[S] [~] [▮▮]` | 5 | YES (`AFTER 65 / normal retirement account.`, `f3599`) |
| 166–176 | `Stop spending ... invest it, guard the receipts,` | `64.100s – 68.580s` | `f3846 – f4115` | `[!] [P] [S] [▮]` | 5 | YES (Sub-beats A & B) |
| 183–185 | `stealth retirement vault.` | `70.940s – 72.320s` | `f4256 – f4339` | `[S] [~]` | 5 | YES (`STEALTH RETIREMENT VAULT`, `#38E1E5`/`#FFF0BD`, `f4254`) |

---

## OUTPUT SECTION B: NARRATIVE ARC & EMOTIONAL TIMELINE

1. **THE HOOK (`S01`, `0.00s – 5.80s`):** Dark Void contrast between `401(k)` (taxed at the end) and `Roth IRA` (taxed at the start), creating immediate tax-timing curiosity.
2. **THE PIVOT (`S02`, `5.80s – 11.60s`):** Whip pan into Light Studio revealing the impossible third option: **zero times** taxed.
3. **THE REVEAL (`S03`, `11.60s – 15.43s`):** Deep Emerald crest names **HSA — Health Savings Account**.
4. **THE FRICTION (`S04`, `15.43s – 23.90s`):** Light Studio exposes why 82% fail—swiping an HSA like a cash debit card (`80%+ in cash`).
5. **THE TENSION INTERRUPT (`S05`, `23.90s – 25.63s`):** Snap back to Dark Void (`"Here is what they miss."`) with an Electric Cyan aperture target.
6. **THE ENGINE & TRIPLE PROOF (`S06–S07`, `25.63s – 38.15s`):** Deep Emerald breakthrough (`skips taxes 3× in a row`) flashing into Light Studio for the sequential three-gate proof (`IN 0%`, `GROW 0%`, `OUT 0%`).
7. **THE CLIMAX PROOF (`S08–S09`, `38.15s – 51.93s`):** Dark Void paycheck stack (`$4,400/yr × 30 yrs`) slicing into Light Studio dual monoliths (`$340,000` brokerage vs. `$546,000+` HSA).
8. **THE FLEXIBILITY UNLOCK (`S10–S11`, `51.93s – 63.83s`):** Dark Void receipt time-capsule (`decades later`) tumbling into Deep Emerald unlocked brass padlock (`AFTER 65`).
9. **THE RESOLUTION (`S12`, `63.83s – 74.50s`):** Return to Dark Void with the architectural bank vault door opening onto warm `#FFF0BD` light and `#38E1E5` `STEALTH RETIREMENT VAULT`.

---

## OUTPUT SECTION C: CHRONOLOGICAL SHOT-BY-SHOT PRODUCTION STORYBOARD

### Scene 01 — Tax Timing Paradox (`f0000 – f0348`, `348f` / `5.80s`)
- **TIMELINE:** `f0000 – f0348` (`0.000s – 5.800s`) | Narration: *"A 401(k) gets taxed at the end. A Roth IRA gets taxed at the start,"*
- **NARRATIVE BEAT & LUMINANCE:** **THE HOOK** | `dark` (`#080808`)
- **ENVIRONMENT & CAMERA:** Pure Dark Void (`#080808`), `slow_push` (`1.00 -> 1.12`), >=70% negative space, Hero `Y: 300–760px`, Type `Y: 820–1240px`.
- **KIT / MEDIA SPEC:** `pure_svg` — Twin parallel horizontal tax timelines (`401(k)` top rail, `Roth IRA` bottom rail). Crimson `#D32F2F` laser gate drops at the **right end** of `401(k)` at `f0134` and at the **left start** of `Roth IRA` at `f0310`.
- **TYPOGRAPHY STACK:**
  - Sub-beat A (`f0000–f0168`): `401(k)` (`authority`, `102px`, `#FFFFFF`, `f0003`) / `taxed` (`authority`, `78px`, `f0083`) `at the` (`human`, `68px`, `#B8B8B8`, `f0120`) `end.` (`prestige`, `96px`, highlight `#D32F2F`, `f0134`).
  - Sub-beat B (`f0174–f0348`): `Roth IRA` (`authority`, `96px`, `#FFFFFF`, `f0190`) / `taxed` (`authority`, `78px`, `f0264`) `at the` (`human`, `68px`, `#B8B8B8`, `f0298`) `start.` (`prestige`, `96px`, highlight `#D32F2F`, `f0310`).
- **MOTION & ZERO-BLANK-FRAME:** At `localFrame = 0`, `401(k)` renders at `opacity >= 0.80` and the dual timeline rails + tax nodes are immediately visible.
- **TRANSITION OUT:** `whip_pan_right` (`10f`, `f0338–f0348`) inside `[▮]` pause (`f0338–f0361`, `380ms`) — marks the rhetorical `"but..."` pivot.
- **SOUND DESIGN:** Deep sub-bass thud (`0.04s`), sharp metallic gate snaps at `end.` (`2.26s`) and `start.` (`5.20s`), right-pan whoosh at `5.63s`.

### Scene 02 — Taxed Zero Times (`f0348 – f0696`, `348f` / `5.80s`)
- **TIMELINE:** `f0348 – f0696` (`5.800s – 11.600s`) | Narration: *"but there is one hidden account in America that gets taxed zero times."*
- **NARRATIVE BEAT & LUMINANCE:** **THE PIVOT** | `light` (`#EBEBEB`)
- **ENVIRONMENT & CAMERA:** Light Studio (`#EBEBEB`), `pan_lr`, >=65% negative space.
- **KIT / MEDIA SPEC:** `hero_cutout` — Real **brushed stainless steel combination safe dial** (`ai_s02_stainless_steel_combination_safe_0`, `needs_cutout: true`) + midground Mint `#22A06B` 3-ring open portal halo + callout `0x TAX` (`triggerFrameOffset: 263`).
- **TYPOGRAPHY STACK:** `one` (`authority`, `82px`, `#191919`, `f0045`) `hidden` (`prestige`, `92px`, `f0068`) `account` (`authority`, `82px`, `f0099`) / `taxed` (`authority`, `76px`, `#525252`, `f0213`) `zero` (`prestige`, `112px`, highlight `#22A06B`, `#FFFFFF`, `f0263`) `times.` (`prestige`, `102px`, `#22A06B`, `f0288`).
- **TRANSITION OUT:** `diagonal_slice` (`12f`, `f0684–f0696`) inside `[▮▮]` pause (`f0674–f0718`, `720ms`).
- **SOUND DESIGN:** Glass/steel vault dial click at `6.96s`, crisp shimmer chord on `zero times.` (`10.22s`), diagonal whoosh at `11.40s`.

### Scene 03 — The HSA Reveal (`f0696 – f0926`, `230f` / `3.83s`)
- **TIMELINE:** `f0696 – f0926` (`11.600s – 15.433s`) | Narration: *"It is called an HSA, or Health Savings Account."*
- **NARRATIVE BEAT & LUMINANCE:** **THE REVEAL** | `accent` (`#085B3A`)
- **ENVIRONMENT & CAMERA:** Deep Emerald (`#085B3A`), `gentle_pullback`.
- **KIT / MEDIA SPEC:** `pure_svg` — Sculptural concentric 3-ring emerald-white architectural crest (`0% • 0% • 0%` outer rings expanding smoothly around a crisp medical-vault cross emblem).
- **TYPOGRAPHY STACK:** `HSA` (`monument`, `134px`, `#FFFFFF`, tracking `0.18em`, `f0075`) / `Health` (`authority`, `60px`, `#C8E6D9`, `f0146`) `Savings` (`authority`, `60px`, `#C8E6D9`, `f0166`) `Account.` (`authority`, `60px`, `#FFFFFF`, `f0192`).
- **TRANSITION OUT:** `black_hole_iris` (`10f`, `f0916–f0926`) inside `[▮▮]` pause (`f0910–f0942`, `540ms`).
- **SOUND DESIGN:** Sub-bass anchor drop on `HSA` (`12.88s`), harmonic chime triad (`14.06s`), iris thud (`15.26s`).

### Scene 04 — The 80% Cash Debit Card Trap (`f0926 – f1434`, `508f` / `8.47s`)
- **TIMELINE:** `f0926 – f1434` (`15.433s – 23.900s`) | Narration: *"If your health plan qualifies, you can open one, yet most people swipe it like a debit card, leaving over 80% of accounts in cash."*
- **NARRATIVE BEAT & LUMINANCE:** **THE FRICTION** | `light` (`#EBEBEB`)
- **ENVIRONMENT & CAMERA:** Light Studio (`#EBEBEB`), `pan_rl`.
- **KIT / MEDIA SPEC:** `hero_cutout` — Real **minimalist plastic debit payment card** (`ai_s04_minimalist_plastic_debit_payment_0`, `needs_cutout: true`) + midground flat stagnant Crimson `#D32F2F` `82%` horizontal cash bar + swipe arc + callout `82% IN CASH` (`triggerFrameOffset: 376`).
- **TYPOGRAPHY STACK:**
  - Sub-beat A (`f0000–f0215`): `health plan` (`authority`, `74px`, `f0027`) `qualifies` (`prestige`, `82px`, `#22A06B`, `f0055`) / `open` (`authority`, `74px`, `f0126`) `one.` (`authority`, `74px`, `f0141`).
  - Sub-beat B (`f0222–f0508`): `debit` (`authority`, `82px`, `f0286`) `card` (`authority`, `82px`, `f0304`) / `80%+` (`prestige`, `112px`, highlight `#D32F2F`, `#FFFFFF`, `f0376`) `in` (`human`, `72px`, `#525252`, `f0454`) `cash.` (`authority`, `86px`, `#D32F2F`, `f0470`).
- **TRANSITION OUT:** `whip_pan_left` (`10f`, `f1424–f1434`) inside `[▮▮]` pause (`f1417–f1451`, `560ms`).
- **SOUND DESIGN:** Plastic card swipe zip (`19.22s`), flat dull paper thump (`21.74s`), left whip whoosh (`23.73s`).

### Scene 05 — Here Is What They Miss (`f1434 – f1538`, `104f` / `1.73s`)
- **TIMELINE:** `f1434 – f1538` (`23.900s – 25.633s`) | Narration: *"Here is what they miss."*
- **NARRATIVE BEAT & LUMINANCE:** **THE INTERRUPT** | `dark` (`#080808`)
- **ENVIRONMENT & CAMERA:** Dark Void (`#080808`), `slow_push`.
- **KIT / MEDIA SPEC:** `pure_svg` — Precision Electric Cyan `#00E5FF` optical reticle locking tightly onto center stage.
- **TYPOGRAPHY STACK:** `what` (`authority`, `76px`, `#B8B8B8`, `f0057`) `they` (`authority`, `76px`, `#B8B8B8`, `f0066`) / `miss.` (`prestige`, `136px`, `#00E5FF`, `f0075`).
- **TRANSITION OUT:** `floor_dive` (`12f`, `f1526–f1538`) inside `[▮▮]` pause (`f1524–f1553`, `480ms`).
- **SOUND DESIGN:** Sharp optical focus tick (`24.88s`), sub-bass impact (`25.18s`), dive whoosh (`25.43s`).

### Scene 06 — Skips Taxes Three Times in a Row (`f1538 – f1899`, `361f` / `6.02s`)
- **TIMELINE:** `f1538 – f1899` (`25.633s – 31.650s`) | Narration: *"If you invest that money inside an index fund, it skips taxes three times in a row."*
- **NARRATIVE BEAT & LUMINANCE:** **THE ENGINE** | `accent` (`#085B3A`)
- **ENVIRONMENT & CAMERA:** Deep Emerald (`#085B3A`), `pan_lr`.
- **KIT / MEDIA SPEC:** `pure_svg` — Glowing pure-white exponential trajectory arc leaping smoothly over three horizontal tax toll barriers (`Gate 1`, `Gate 2`, `Gate 3`).
- **TYPOGRAPHY STACK:**
  - Sub-beat A (`f0000–f0192`): `invest` (`prestige`, `106px`, `#FFFFFF`, `f0033`) `inside` (`human`, `72px`, `#C8E6D9`, `f0088`) / `index` (`authority`, `86px`, `#FFFFFF`, `f0134`) `fund` (`authority`, `86px`, `#FFFFFF`, `f0152`).
  - Sub-beat B (`f0198–f0361`): `skips` (`authority`, `78px`, `#C8E6D9`, `f0204`) `taxes` (`authority`, `78px`, `#FFFFFF`, `f0223`) / `3x` (`prestige`, `118px`, highlight `#FFFFFF`, `#085B3A`, `f0252`) `in a` (`human`, `72px`, `#C8E6D9`, `f0312`) `row.` (`prestige`, `104px`, `#FFFFFF`, `f0328`).
- **TRANSITION OUT:** `epiphany_flash` (`10f`, `f1889–f1899`) inside `[▮▮]` pause (`f1880–f1918`, `620ms`).
- **SOUND DESIGN:** Three crisp ascending chime pops (`29.86s`, `30.44s`, `31.14s`), bright epiphany shimmer burst (`31.48s`).

### Scene 07 — The Triple-Gate Proof (`f1899 – f2289`, `390f` / `6.50s`)
- **TIMELINE:** `f1899 – f2289` (`31.650s – 38.150s`) | Narration: *"Zero tax going in, zero tax while it grows, and zero tax coming out from medical bills."*
- **NARRATIVE BEAT & LUMINANCE:** **THE CLIMB** | `light` (`#EBEBEB`)
- **ENVIRONMENT & CAMERA:** Light Studio (`#EBEBEB`), `float_rise`.
- **KIT / MEDIA SPEC:** `hero_cutout` — Real **solid brushed gold bullion ingot bar** (`ai_s07_brushed_gold_bullion_ingot_bar_0`, `needs_cutout: true`) + midground 3 Mint `#22A06B` concentric archway gates illuminating one by one (`Gate 1 IN` at `f0019`, `Gate 2 GROW` at `f0116`, `Gate 3 OUT` at `f0225`).
- **TYPOGRAPHY STACK:**
  - Sub-beat A (`f0000–f0098`): `ZERO TAX` (`monument`, `78px`, `#22A06B`, `f0017`) / `going` (`authority`, `86px`, `#191919`, `f0056`) `in.` (`prestige`, `96px`, `#191919`, `f0072`).
  - Sub-beat B (`f0105–f0204`): `ZERO TAX` (`monument`, `78px`, `#22A06B`, `f0114`) / `while it` (`human`, `70px`, `#525252`, `f0153`) `grows.` (`prestige`, `102px`, `#22A06B`, `f0171`).
  - Sub-beat C (`f0210–f0390`): `ZERO TAX` (`monument`, `78px`, `#22A06B`, `f0223`) / `coming` (`authority`, `78px`, `f0270`) `out` (`prestige`, `94px`, `f0291`) / `medical` (`authority`, `62px`, `#525252`, `f0324`) `bills.` (`authority`, `62px`, `#22A06B`, `f0348`).
- **TRANSITION OUT:** `black_hole_iris` (`10f`, `f2279–f2289`) inside `[▮▮]` pause (`f2273–f2305`, `540ms`).
- **SOUND DESIGN:** Three resonant Mint-gate bell chimes (`31.96s`, `33.58s`, `35.40s`), reverse cymbal + iris thud (`37.98s`).

### Scene 08 — The 30-Year Input ($4,400/yr) (`f2289 – f2620`, `331f` / `5.52s`)
- **TIMELINE:** `f2289 – f2620` (`38.150s – 43.667s`) | Narration: *"Look at the math. Take $4,400 a year from your paycheck for 30 years."*
- **NARRATIVE BEAT & LUMINANCE:** **THE SETUP** | `dark` (`#080808`)
- **ENVIRONMENT & CAMERA:** Dark Void (`#080808`), `slow_push`.
- **KIT / MEDIA SPEC:** `hero_cutout` — Real **strapped US $100 cash bundle** (`ai_s08_strapped_cash_bundle_0`, `needs_cutout: true`) + subtle cyan `30 YRS` orbital arc + callout `$4,400 / YR` (`2026 IRS Self-Only Limit`, `triggerFrameOffset: 98`).
- **TYPOGRAPHY STACK:** `$4,400` (`prestige`, `118px`, `#00E5FF`, `f0096`) `a` (`human`, `74px`, `#B8B8B8`, `f0174`) `year` (`authority`, `86px`, `#FFFFFF`, `f0201`) / `for` (`human`, `68px`, `#B8B8B8`, `f0255`) `30` (`authority`, `86px`, `#FFFFFF`, `f0273`) `years.` (`authority`, `86px`, `#FFFFFF`, `f0293`).
- **TRANSITION OUT:** `diagonal_slice` (`12f`, `f2608–f2620`) inside `[▮▮]` pause (`f2605–f2635`, `500ms`).
- **SOUND DESIGN:** Sub-bass impact (`38.18s`), crisp cash snap (`39.78s`), diagonal whoosh (`43.46s`).

### Scene 09 — The Half-Million-Dollar Gap ($340K vs $546K) (`f2620 – f3116`, `496f` / `8.27s`)
- **TIMELINE:** `f2620 – f3116` (`43.667s – 51.933s`) | Narration: *"In a normal brokerage, taxes leave around $340,000. In an HSA, over $546,000."*
- **NARRATIVE BEAT & LUMINANCE:** **THE CLIMAX** | `light` (`#EBEBEB`)
- **ENVIRONMENT & CAMERA:** Light Studio (`#EBEBEB`), `gentle_pullback`.
- **KIT / MEDIA SPEC:** `pure_svg` — Twin monumental 2.5D sculptural columns on an ivory baseline: Left Slate column capped by Crimson `#D32F2F` tax bite (`$340,702`); Right Mint-Emerald HSA vault spire surging higher (`$546,465`, highlighting `+$205,763` tax-free spread).
- **TYPOGRAPHY STACK:**
  - Sub-beat A (`f0000–f0235`): `BROKERAGE` (`monument`, `54px`, `#525252`, `f0043`) / `$340,000` (`authority`, `112px`, `#D32F2F`, `f0152`).
  - Sub-beat B (`f0245–f0496`): `IN AN HSA` (`monument`, `58px`, `#22A06B`, `f0287`) / `$546,000+` (`prestige`, `122px`, highlight `#22A06B`, `#FFFFFF`, `f0360`).
- **TRANSITION OUT:** `whip_pan_right` (`10f`, `f3106–f3116`) inside `[▮▮▮]` pause (`f3092–f3142`, `820ms`).
- **SOUND DESIGN:** Heavy slate thud (`46.24s`), soaring harmonic brass/pad swell + glass clink (`49.70s`), right whip whoosh (`51.77s`).

### Scene 10 — The Receipt Time Capsule (`f3116 – f3568`, `452f` / `7.53s`)
- **TIMELINE:** `f3116 – f3568` (`51.933s – 59.467s`) | Narration: *"Even better, pay small bills out of pocket and save your receipts. You can cash them in tax-free decades later."*
- **NARRATIVE BEAT & LUMINANCE:** **THE REVELATION** | `dark` (`#080808`)
- **ENVIRONMENT & CAMERA:** Dark Void (`#080808`), `pan_lr`.
- **KIT / MEDIA SPEC:** `hero_cutout` — Real **dark charcoal leather archival receipt clip holding crisp stacked medical receipts** (`ai_s10_dark_charcoal_leather_receipt_ho_0`, `needs_cutout: true`) + glowing Cyan `#00E5FF` scanner seal + callout `NO EXPIRATION` (`0% Tax Reimbursement`, `triggerFrameOffset: 326`).
- **TYPOGRAPHY STACK:**
  - Sub-beat A (`f0000–f0242`): `pay` (`authority`, `74px`, `#B8B8B8`, `f0079`) `out of` (`human`, `68px`, `#B8B8B8`, `f0127`) `pocket` (`authority`, `78px`, `#FFFFFF`, `f0152`) / `save` (`prestige`, `94px`, `#00E5FF`, `f0189`) `receipts.` (`prestige`, `94px`, `#FFFFFF`, `f0222`).
  - Sub-beat B (`f0248–f0452`): `cash in` (`authority`, `76px`, `#FFFFFF`, `f0286`) `tax-free` (`prestige`, `98px`, highlight `#00E5FF`, `#080808`, `f0326`) / `decades` (`authority`, `78px`, `#FFFFFF`, `f0373`) `later.` (`authority`, `78px`, `#00E5FF`, `f0405`).
- **TRANSITION OUT:** `z_tumble` (`12f`, `f3556–f3568`) inside `[▮▮]` pause (`f3551–f3584`, `560ms`).
- **SOUND DESIGN:** Crisp receipt paper snap (`55.12s`), cyan shimmer pop on `tax-free` (`57.40s`), z-tumble whoosh (`59.26s`).

### Scene 11 — The Age-65 Unlock (`f3568 – f3830`, `262f` / `4.37s`)
- **TIMELINE:** `f3568 – f3830` (`59.467s – 63.833s`) | Narration: *"And after 65, any extra works just like a normal retirement account."*
- **NARRATIVE BEAT & LUMINANCE:** **THE UNLOCK** | `accent` (`#085B3A`)
- **ENVIRONMENT & CAMERA:** Deep Emerald (`#085B3A`), `float_rise`.
- **KIT / MEDIA SPEC:** `hero_cutout` — Real **unlocked brushed brass security padlock** (`ai_s11_unlocked_brushed_brass_padlock_0`, `needs_cutout: true`) + glowing `#38E1E5` unlock ring + callout `AGE 65+` (`20% Penalty Waived`, `triggerFrameOffset: 30`).
- **TYPOGRAPHY STACK:** `AFTER 65` (`monument`, `92px`, `#38E1E5`, tracking `0.18em`, `f0019`) / `normal` (`human`, `70px`, `#C8E6D9`, `f0180`) `retirement` (`authority`, `74px`, `#FFFFFF`, `f0193`) `account.` (`authority`, `74px`, `#FFFFFF`, `f0221`).
- **TRANSITION OUT:** `black_hole_iris` (`10f`, `f3820–f3830`) inside `[▮▮]` pause (`f3814–f3846`, `540ms`).
- **SOUND DESIGN:** Heavy mechanical brass padlock spring click (`60.02s`), iris thud (`63.66s`).

### Scene 12 — Stealth Retirement Vault (`f3830 – f4470`, `640f` / `10.67s`)
- **TIMELINE:** `f3830 – f4470` (`63.833s – 74.500s`) | Narration: *"Stop spending your HSA like cash, invest it, guard the receipts, and turn medical savings into a stealth retirement vault."*
- **NARRATIVE BEAT & LUMINANCE:** **THE RESOLUTION** | `dark` (`#080808`)
- **ENVIRONMENT & CAMERA:** Dark Void (`#080808`), `gentle_pullback`.
- **KIT / MEDIA SPEC:** `masked_card` (`split_curtain` reveal) — Real **architectural steel bank vault door glowing with warm golden light** (`ai_s12_steel_bank_vault_door_safe_0`, `needs_cutout: false`) + `#FFF0BD` warm horizon rail + `#38E1E5` precision reticle.
- **TYPOGRAPHY STACK:**
  - Sub-beat A (`f0000–f0150`): `stop` (`authority`, `82px`, `#FFF0BD`, `f0014`) `spending` (`authority`, `82px`, `#FFFFFF`, `f0038`) / `like` (`human`, `72px`, `#B8B8B8`, `f0104`) `cash.` (`authority`, `88px`, strikethrough `#D32F2F`, `f0120`).
  - Sub-beat B (`f0156–f0292`): `invest it.` (`prestige`, `96px`, `#FFF0BD`, `f0168`) / `guard` (`authority`, `82px`, `#FFFFFF`, `f0228`) `the receipts.` (`authority`, `82px`, `#FFFFFF`, `f0252`).
  - Sub-beat C (`f0298–f0640`): `STEALTH` (`monument`, `96px`, `#38E1E5`, tracking `0.20em`, `f0424`) / `RETIREMENT` (`monument`, `86px`, `#FFFFFF`, tracking `0.18em`, `f0446`) / `VAULT` (`monument`, `106px`, `#FFF0BD`, tracking `0.22em`, `f0486`).
- **TRANSITION OUT:** `resolving_fade` (`45f`, `f4425–f4470`) after final word `"vault."` (`f4339`) + reverb tail.
- **SOUND DESIGN:** Sub-bass drop (`63.85s`), crisp ticks on `invest it.` (`66.66s`) & `guard` (`67.66s`), warm resolving chord + 1.5s reverb tail on `vault.` (`71.96s – 73.50s`).

---

## OUTPUT SECTION D: TRANSITION SEQUENCE DIAGRAM

```text
S01(dark) --[whip_pan_right @ f0338]--> S02(light) --[diagonal_slice @ f0684]--> S03(accent)
  --[black_hole_iris @ f0916]--> S04(light) --[whip_pan_left @ f1424]--> S05(dark)
  --[floor_dive @ f1526]--> S06(accent) --[epiphany_flash @ f1889]--> S07(light)
  --[black_hole_iris @ f2279]--> S08(dark) --[diagonal_slice @ f2608]--> S09(light)
  --[whip_pan_right @ f3106]--> S10(dark) --[z_tumble @ f3556]--> S11(accent)
  --[black_hole_iris @ f3820]--> S12(dark) --[resolving_fade @ f4425]--> END (f4470)
```

---

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST
- **Real-World Cutouts & Masked Cards (`scripts/hsa_vault_visual_brief.json` -> `src/hsa-vault/assetManifest.ts`):**
  1. `S02`: `s02_stainless_steel_combination_safe_0` (`hero_cutout`)
  2. `S04`: `s04_minimalist_plastic_debit_payment_0` (`hero_cutout`)
  3. `S07`: `s07_brushed_gold_bullion_ingot_bar_0` (`hero_cutout`)
  4. `S08`: `s08_strapped_cash_bundle_0` (`hero_cutout`)
  5. `S10`: `s10_dark_charcoal_leather_receipt_ho_0` (`hero_cutout`)
  6. `S11`: `s11_unlocked_brushed_brass_padlock_0` (`hero_cutout`)
  7. `S12`: `s12_steel_bank_vault_door_safe_0` (`masked_card`)
- **Pure SVG / Typographic Scenes:** `S01`, `S03`, `S05`, `S06`, `S09`.
- **Fonts:** `src/kit/scene/fonts.ts` (`Inter Display`, `Playfair Display`, `Dancing Script`, `Bebas Neue`).
- **Audio Mix (`scripts/build_hsa_vault_audio.py` -> `public/audio/hsa-vault/master_audio.mp3`):** `-13.5 LUFS` ± 0.5 LUFS, True Peak `<= -0.5 dBFS`, 90 BPM warm ambient lo-fi Rhodes bed in E Minor/Major + bespoke Foley transients.
