# Creative Director Visual Editing Blueprint (Phase 0–5)
## Learn Money Like a Baby — Part 3: How Stocks Actually Work (`learn-money-part-3`)

**Channel:** ANYMYN Finance (`anymyn-finance`)  
**Voiceover Master:** `videos/learn-money-part-3/audio/voiceover_gemini_original.mp3` (`70.410s`, `4,225f` @ 60 FPS, `en-us-koda`)  
**Total Composition:** `71.800s` (`4,308 frames` @ 60 FPS — includes `1.74s` resolving tail decay from speech end `70.06s`)  
**Design Engine:** Luminance Pendulum (`dark` / `light` / `accent` `#085B3A`) · 4-Typeface Engine · Optical Transitions · Hybrid `src/kit/` + `scripts/media/`

---

## OUTPUT SECTION A: AUDIO ALIGNMENT TABLE & VOCAL SCORE

- **Source:** `videos/learn-money-part-3/audio/voiceover_alignment.json` & `vocal_score.md` (`openai-whisper-small`, `208` words, `29` breath pauses `>=200ms`, emphasis threshold `-21.24 dBFS`).
- **Perceptual Sync Rule:** Text spans lead vocal onset by `1–2 frames` (`16–33ms`). Transitions execute strictly inside `[▮]` pauses.

| Anchor Word | Start–End (s) | Frames @ 60fps | Markers | Weight (1–5) | On-Screen Treatment |
|:---|:---|:---|:---|:---:|:---|
| `Think` / `casino?` | `0.00s – 1.82s` | `f0000 – f0109` | `[P][!][~]` | 5 | `Not a` (`#FFFFFF`) + `CASINO?` crimson `slam` (`f0087`) |
| `Nope` / `ice cream shop` | `2.48s – 5.60s` | `f0149 – f0336` | `[!][P]` | 5 | `NOPE!` crimson `slam` (`f0147`) -> `ice cream` (`#22A06B`) `shop.` |
| `10` / `$10 a slice` | `14.84s – 17.44s` | `f0890 – f1046` | `[S][!][~]` | 5 | `10 SLICES` (`#FFF0BD`) -> `$10` (`slam` `f0996`) |
| `Boom` / `a stock` | `19.86s – 23.34s` | `f1192 – f1400` | `[P][!][~]` | 5 | `BOOM!` (`#00E5FF`) -> `A STOCK` (`hinge_3d` `f1383`) |
| `profit jar` / `cut` | `29.96s – 32.30s` | `f1798 – f1938` | `[P][!][~]` | 5 | `TWO WAYS` (`#22A06B`) -> `PROFIT JAR` (`slam` `f1796`) |
| `$30` / `your slice` | `38.36s – 40.28s` | `f2302 – f2417` | `[S][~]` | 5 | `SELLS OUT` -> `$30 SLICE` (`stretch` / `slam` `f2300`) |
| `shrink?` / `lose big` | `42.62s – 46.94s` | `f2557 – f2816` | `[~][!][P]` | 5 | `SHRINK?` -> `LOSE BIG` (`shatter` `f2787`) |
| `500 shops` / `index fund` | `54.56s – 57.20s` | `f3274 – f3432` | `[S][!][~]` | 5 | `500 SHOPS` -> `INDEX FUND` (`slam` `f3389`) |
| `lottery ticket` / `basket` | `64.16s – 68.50s` | `f3850 – f4110` | `[P][S]` | 5 | `NOT A TICKET` -> `GIANT BASKET` (`stretch` `f4053`) |

---

## OUTPUT SECTION B: NARRATIVE ARC & EMOTIONAL TIMELINE

1. **S01 (`0.00–2.15s`, `dark`) — THE HOOK:** Think the stock market is a giant casino?
2. **S02 (`2.15–9.15s`, `light`) — THE BRIDGE:** Nope! You're buying a real slice of a busy ice cream shop.
3. **S03 (`9.15–17.83s`, `accent`) — THE SLICE:** Wanting carts without a bank loan -> chop shop into `10` slices at `$10`.
4. **S04 (`17.83–23.80s`, `dark`) — THE LABEL-LAST REVEAL:** Hand over `$10` -> Boom, you own a slice. That's a stock.
5. **S05 (`23.80–32.65s`, `light`) — WAY ONE (DIVIDENDS):** Sunny days -> profit jar splits cash (`$1` coin cut per slice).
6. **S06 (`32.65–40.63s`, `accent`) — WAY TWO (GROWTH):** Carts sell out -> folks offer `$30` just to buy your `$10` slice.
7. **S07 (`40.63–47.30s`, `dark`) — THE TENSION:** Can your slice shrink? Yep! One storm can hurt a lone shop big.
8. **S08 (`47.30–61.17s`, `light`) — THE BASKET SOLUTION:** Smart savers grab a `500`-shop picnic basket (`index fund`).
9. **S09 (`61.17–71.80s`, `dark`) — THE RESOLUTION:** Pocket Rule: *"A stock isn't a lottery ticket. Own a slice of real shops—and pack a giant basket."*

---

## OUTPUT SECTION C: CHRONOLOGICAL SHOT-BY-SHOT PRODUCTION STORYBOARD

### SCENE 01 — `s01_casino_myth_hook`
- **TIMELINE:** `f0000 – f0129` (`0.00s – 2.15s`, `129f`) | *"Think the stock market is a giant casino?"*
- **BEAT & LUMINANCE:** **THE HOOK** · `dark` (`#080808`)
- **COMPOSITION & CAMERA:** `slow_push` + `punch_in` at `localFrame 89` (`casino?`). Hero `Y:300–760`, Type `Y:820–1240`.
- **KIT / MEDIA SPEC:** `pure_svg` — Red casino dice / spinning slot wheel crossed cleanly by a bold crimson `"?"` / prohibition arc, contrasted against a miniature glowing mint shop roof silhouette.
- **TYPOGRAPHY STACK:** Line 1 `Stock` (`authority`, `f0`, `#FFFFFF`) `market =` (`authority`, `f15`, `#B8B8B8`); Line 2 `Giant` (`authority`, `f70`, `#B8B8B8`) `CASINO?` (`monument`, `f87`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "slam"`, `emphasisTier: "peak"`).
- **MOTION (Zero-Blank-Frame):** Wheel + `"Stock"` immediately visible at `localFrame = 0`.
- **TRANSITION OUT:** `whip_pan_right` (`10f`) in pause `f0109 – f0149`.
- **SOUND DESIGN:** `f0002` wheel spin tick (`-19 dBFS`), `f0089` casino buzzer thud (`-18 dBFS`), `f0123` whip whoosh (`-9 dBFS`).

### SCENE 02 — `s02_ice_cream_slice_reveal`
- **TIMELINE:** `f0129 – f0549` (`2.15s – 9.15s`, `420f`) | *"Nope! You're buying a real slice of a busy ice cream shop! Picture your friend running the best ice cream shop on the block."*
- **BEAT & LUMINANCE:** **THE BRIDGE** · `light` (`#EBEBEB`)
- **COMPOSITION & CAMERA:** `pan_lr` + `impact_jolt` at `localFrame 20` (`f0149` `"Nope"`).
- **KIT / MEDIA SPEC:** `hero_cutout` (sunny artisan ice cream cone / sundae cup cutout `needs_cutout: true`) + SVG striped awning shop frame + callout `"REAL SHOP"` (`trigger_frame_offset: 163`, `#22A06B`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..225`): `NOPE!` (`monument`, `f0`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "slam"`, `emphasisTier: "peak"`) `A real` (`authority`, `f85`, `#191919`) / `ICE CREAM` (`monument`, `f161`, `#22A06B`, `kinetic: "stretch"`, `wordEndFrameOffset: 192`) `shop.` (`authority`, `f192`, `#191919`); Sub-beat B (`225..420`): `Best` (`prestige`, `f318`, `#191919`) `on the block.` (`authority`, `f340`, `#525252`).
- **TRANSITION OUT:** `diagonal_slice` (`12f`) in pause `f0536 – f0562`.
- **SOUND DESIGN:** `f0149` (`local 20`) bright chime pop (`-18 dBFS`), `f0292` (`local 163`) shimmer burst (`-18 dBFS`), `f0543` slice whoosh (`-9 dBFS`).

### SCENE 03 — `s03_chop_ten_slices`
- **TIMELINE:** `f0549 – f1070` (`9.15s – 17.83s`, `521f`) | *"They want more shiny carts across town, but they don't want a bank loan. So they chop the shop into 10 ownership slices, at $10 a slice."*
- **BEAT & LUMINANCE:** **THE SLICE** · `accent` (`#085B3A`)
- **COMPOSITION & CAMERA:** `float_rise` + `punch_in` at `localFrame 341` (`10`).
- **KIT / MEDIA SPEC:** `pure_svg` — Shop roof splits neatly into a 10-wedge circular ice-cream-pie dial (`10` equal wedges), with wedge #1 pulling forward displaying `$10`!
- **TYPOGRAPHY STACK:** Sub-beat A (`0..250`): `No` (`authority`, `f0`, `#C8E6D9`) `bank loan.` (`authority`, `f175`, `#FFFFFF`, `strikethroughColor: #D32F2F`, `strikethroughFrameOffset: 195`); Sub-beat B (`250..521`): `10` (`monument`, `f339`, `#FFF0BD`, `kinetic: "slam"`, `emphasisTier: "peak"`) `slices` (`authority`, `f386`, `#FFFFFF`) / `at $10 each.` (`authority`, `f447`, `#C8E6D9`).
- **TRANSITION OUT:** `floor_dive` (`12f`) in pause `f1046 – f1094`.
- **SOUND DESIGN:** `f0726` (`local 177`) loan-X tick (`-19 dBFS`), `f0890` (`local 341`) crisp slice chime (`-18 dBFS`), `f0998` (`local 449`) coin clink (`-18 dBFS`), `f1064` floor dive (`-9 dBFS`).

### SCENE 04 — `s04_boom_a_stock`
- **TIMELINE:** `f1070 – f1428` (`17.83s – 23.80s`, `358f`) | *"You hand over $10. Boom, you own a slice. That's what grown-ups call a stock."*
- **BEAT & LUMINANCE:** **THE LABEL-LAST REVEAL** · `dark` (`#080808`)
- **COMPOSITION & CAMERA:** `slow_push` + `impact_jolt` at `localFrame 122` (`Boom`).
- **KIT / MEDIA SPEC:** `pure_svg` — `$10` US dollar bill clicks into a golden ownership slice seal stamped **`1 SHARE = A STOCK`** (`#00E5FF` + `#22A06B`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..205`): `Hand over` (`authority`, `f0`, `#B8B8B8`) `$10.` (`monument`, `f61`, `#22A06B`) / `BOOM!` (`monument`, `f120`, `#00E5FF`, `kinetic: "slam"`, `emphasisTier: "peak"`); Sub-beat B (`205..358`): `That's a` (`human`, `f228`, `#B8B8B8`) `STOCK.` (`monument`, `f313`, `#080808`, `highlightBoxColor: #00E5FF`, `kinetic: "hinge_3d"`, `emphasisTier: "peak"`).
- **TRANSITION OUT:** `whip_pan_left` (`10f`) in pause `f1400 – f1457`.
- **SOUND DESIGN:** `f1133` (`local 63`) bill snap (`-19 dBFS`), `f1192` (`local 122`) boom sub-thud (`-18 dBFS`), `f1385` (`local 315`) shimmer (`-18 dBFS`), `f1422` whip pan (`-9 dBFS`).

### SCENE 05 — `s05_way_one_profit_jar`
- **TIMELINE:** `f1428 – f1959` (`23.80s – 32.65s`, `531f`) | *"Now, your slice can pay you two fun ways. First, on sunny days, the shop splits extra cash from the profit jar. Your slice grabs its cut."*
- **BEAT & LUMINANCE:** **WAY ONE (DIVIDENDS)** · `light` (`#EBEBEB`)
- **COMPOSITION & CAMERA:** `gentle_pullback` + `punch_in` at `localFrame 370` (`profit jar`).
- **KIT / MEDIA SPEC:** `hero_cutout` (glass tip/profit jar filled with cash & coins cutout `needs_cutout: true`) + SVG sunny rays & `$1` coin falling onto Slice #1 + callout `"+$1 CUT"` (`trigger_frame_offset: 485`, `#22A06B`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..150`): `Two` (`monument`, `f0`, `#22A06B`) `fun ways` (`authority`, `f101`, `#191919`); Sub-beat B (`150..531`): `1.` (`monument`, `f149`, `#22A06B`) `PROFIT JAR` (`monument`, `f368`, `#FFFFFF`, `highlightBoxColor: #22A06B`, `kinetic: "slam"`, `emphasisTier: "peak"`) / `grabs its cut.` (`authority`, `f458`, `#525252`).
- **TRANSITION OUT:** `black_hole_iris` (`10f`) in pause `f1938 – f1980`.
- **SOUND DESIGN:** `f1531` (`local 103`) double tick (`-19 dBFS`), `f1798` (`local 370`) jar clink (`-18 dBFS`), `f1926` (`local 498`) coin chime (`-18 dBFS`), `f1953` iris thud (`-9 dBFS`).

### SCENE 06 — `s06_way_two_thirty_bucks`
- **TIMELINE:** `f1959 – f2438` (`32.65s – 40.63s`, `479f`) | *"Second, if their carts sell out every week, everybody wants in. Now, folks might pay $30 just to buy your slice."*
- **BEAT & LUMINANCE:** **WAY TWO (GROWTH)** · `accent` (`#085B3A`)
- **COMPOSITION & CAMERA:** `pan_rl` + `punch_in` at `localFrame 343` (`$30`).
- **KIT / MEDIA SPEC:** `masked_card` (bright joyful ice cream truck / cart serving happy customers photo `iris_circle` / `diagonal_wipe`) + SVG upward price arrow `$10 -> $30` (`3x`)!
- **TYPOGRAPHY STACK:** Sub-beat A (`0..265`): `2.` (`monument`, `f0`, `#FFF0BD`) `SELL OUT!` (`monument`, `f102`, `#085B3A`, `highlightBoxColor: #FFF0BD`, `kinetic: "slam"`, `emphasisTier: "peak"`); Sub-beat B (`265..479`): `Slice jumps` (`authority`, `f282`, `#C8E6D9`) `to $30.` (`monument`, `f341`, `#FFF0BD`, `kinetic: "stretch"`, `wordEndFrameOffset: 380`).
- **TRANSITION OUT:** `epiphany_flash` (`10f`) in pause `f2417 – f2458`.
- **SOUND DESIGN:** `f2063` (`local 104`) upbeat pop (`-18 dBFS`), `f2302` (`local 343`) rising chord shimmer (`-18 dBFS`), `f2432` epiphany flash (`-9 dBFS`).

### SCENE 07 — `s07_storm_risk_shrink`
- **TIMELINE:** `f2438 – f2838` (`40.63s – 47.30s`, `400f`) | *"Wait, can your slice ever shrink? Yep, if a cold storm hits, a lone shop can lose big."*
- **BEAT & LUMINANCE:** **THE TENSION** · `dark` (`#080808`)
- **COMPOSITION & CAMERA:** `slow_push` + `shake` at `localFrame 240` (`storm`) + `impact_jolt` at `360`.
- **KIT / MEDIA SPEC:** `pure_svg` — Dark storm cloud & slanted lightning pouring rain on one tiny isolated shop as its `$100` badge drops sharply toward `$20`.
- **TYPOGRAPHY STACK:** Sub-beat A (`0..180`): `Can it` (`authority`, `f0`, `#B8B8B8`) `SHRINK?` (`monument`, `f117`, `#D32F2F`, `kinetic: "tremble"`, `emphasisTier: "anchor"`); Sub-beat B (`180..400`): `One storm` (`authority`, `f235`, `#FFFFFF`) `LOSE BIG.` (`monument`, `f349`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "shatter"`, `emphasisTier: "peak"`).
- **TRANSITION OUT:** `whip_pan_right` (`10f`) in pause `f2816 – f2861`.
- **SOUND DESIGN:** `f2557` (`local 119`) drop tick (`-19 dBFS`), `f2688` (`local 250`) thunder sub-thud (`-18 dBFS`), `f2832` whip pan (`-9 dBFS`).

### SCENE 08 — `s08_five_hundred_shop_basket`
- **TIMELINE:** `f2838 – f3670` (`47.30s – 61.17s`, `832f`) | *"That's why smart savers don't bet it all on just one shop. They grab one giant picnic basket holding tiny slices of 500 shops, called an index fund. If one shop gets rained out, hundreds more keep scooping."*
- **BEAT & LUMINANCE:** **THE BASKET SOLUTION** · `light` (`#EBEBEB`)
- **COMPOSITION & CAMERA:** `float_rise` + `punch_in` at `localFrame 436` (`500`).
- **KIT / MEDIA SPEC:** `hero_cutout` (woven picnic basket cutout `needs_cutout: true`) + SVG `500` mini mint shop badges glowing inside + callout `"INDEX FUND"` (`trigger_frame_offset: 553`, `#085B3A`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..225`): `Don't bet on` (`authority`, `f0`, `#525252`) `ONE SHOP.` (`monument`, `f160`, `#D32F2F`, `strikethroughColor: #D32F2F`, `strikethroughFrameOffset: 175`); Sub-beat B (`225..620`): `500 SHOPS` (`monument`, `f434`, `#22A06B`, `kinetic: "slam"`, `emphasisTier: "peak"`) `=` (`authority`, `f505`, `#191919`) / `INDEX FUND` (`monument`, `f551`, `#FFFFFF`, `highlightBoxColor: #085B3A`); Sub-beat C (`620..832`): `Hundreds` (`authority`, `f729`, `#191919`) `keep scooping.` (`prestige`, `f765`, `#22A06B`).
- **TRANSITION OUT:** `z_tumble` (`12f`) in pause `f3648 – f3691`.
- **SOUND DESIGN:** `f3000` (`local 162`) X-tick (`-19 dBFS`), `f3274` (`local 436`) basket shimmer (`-18 dBFS`), `f3391` (`local 553`) emerald pop (`-18 dBFS`), `f3664` z-tumble whoosh (`-9 dBFS`).

### SCENE 09 — `s09_pocket_rule_basket`
- **TIMELINE:** `f3670 – f4308` (`61.17s – 71.80s`, `638f`) | *"Here's the pocket rule. A stock isn't a shiny lottery ticket. Own a slice of real shops and pack a giant basket so one storm can't wipe you out."*
- **BEAT & LUMINANCE:** **THE RESOLUTION** · `dark` (`#080808`)
- **COMPOSITION & CAMERA:** `gentle_pullback` + `punch_in` at `localFrame 385` (`giant basket`).
- **KIT / MEDIA SPEC:** `pure_svg` — Lottery ticket torn/X'd cleanly into a glowing emerald/cyan **`OWN + DIVERSIFY`** medallion with `500`-dot ring + compliant `24px` educational disclaimer inside lower type margin (`Y <= 1255px`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..245`): `Pocket` (`human`, `f0`, `#B8B8B8`) `RULE` (`monument`, `f46`, `#38E1E5`) / `Not a ticket.` (`authority`, `f126`, `#D32F2F`); Sub-beat B (`245..638`): `Own` (`authority`, `f259`, `#FFFFFF`) `real shops` (`authority`, `f296`, `#FFF0BD`) / `+ GIANT BASKET.` (`monument`, `f383`, `#38E1E5`, `kinetic: "stretch"`, `wordEndFrameOffset: 440`, `emphasisTier: "peak"`).
- **TRANSITION OUT:** `resolving_fade` (`45f`) at end of composition (`f4263 – f4308`).
- **SOUND DESIGN:** `f3718` (`local 48`) lock chime (`-18 dBFS`), `f4055` (`local 385`) resolving warm chord swell (`-18 dBFS`), natural plate reverb tail `70.06s -> 71.50s`.

---

## OUTPUT SECTION D: TRANSITION SEQUENCE DIAGRAM

`S01(dark) --[whip_pan_right 10f @ f0129]--> S02(light) --[diagonal_slice 12f @ f0549]--> S03(accent) --[floor_dive 12f @ f1070]--> S04(dark) --[whip_pan_left 10f @ f1428]--> S05(light) --[black_hole_iris 10f @ f1959]--> S06(accent) --[epiphany_flash 10f @ f2438]--> S07(dark) --[whip_pan_right 10f @ f2838]--> S08(light) --[z_tumble 12f @ f3670]--> S09(dark) --[resolving_fade 45f]--> END(f4308)`

---

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST
- **Real-World Assets (`scripts/learn_money_part_3_visual_brief.json` -> `src/learn-money-part-3/assetManifest.ts`):**
  - `S02`: Sunny artisan ice cream shop cone cutout (`hero_cutout`, `needs_cutout: true`)
  - `S05`: Clear glass tip/profit jar with coins & dollar bills cutout (`hero_cutout`, `needs_cutout: true`)
  - `S06`: Bright vintage ice cream truck / cart serving cones (`masked_card`)
  - `S08`: Woven picnic basket cutout (`hero_cutout`, `needs_cutout: true`)
- **Pure SVG Props (`src/learn-money-part-3/SceneProps.tsx`):** Casino wheel vs. shop silhouette (S01), 10-slice pie wheel (S03), `$10` bill -> `1 STOCK` seal (S04), storm cloud & lone shop drop (S07), lottery ticket -> `500`-basket medallion (S09).
- **Audio Master:** `scripts/build_learn_money_part_3_audio.py` (`-13.5 LUFS`, `<= -0.5 dBFS` True Peak).
