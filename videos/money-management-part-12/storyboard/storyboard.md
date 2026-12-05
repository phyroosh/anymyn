# CREATIVE DIRECTOR VISUAL EDITING BLUEPRINT (PHASE 0–5)
## Part 12 — The Car Payment Trap: The 20/3/8 Rule (`money-management-part-12`)

- **Format:** Vertical 9:16 (`1080 × 1920`) @ **`60 FPS`**
- **Duration:** **`67.00s`** (**`4,020 frames`** — locked 1:1 to unaltered Gemini 3.8 Flash TTS `Mako` audio ending at `64.960s` / `f3898` + `2.04s` reverb & resolving fade)
- **Luminance Pendulum (13 Scenes):** `dark → light → accent → light → dark → light → accent → light → dark → light → dark → accent → dark` (Zero consecutive luminance repeats)
- **Safe-Zone Action Box:** `X: 90–990px`, `Y: 280–1280px` (Top `0–260px` & Bottom `1350–1920px` kept completely clear)
- **Zero-Blank-Frame Invariant:** Every scene renders both its Hero asset/SVG and initial anchor typography span at `localFrame = 0`.

---

## OUTPUT SECTION A: AUDIO ALIGNMENT TABLE & VOCAL SCORE

- **Audio File:** `videos/money-management-part-12/audio/voiceover_gemini_original.mp3` (`65.530s`, `3,932 frames`)
- **Whisper Extraction:** `179 words`, `22 breath pauses >= 200ms`, speech ends at `64.960s` (`f3898`)
- **RMS Emphasis Threshold:** `-20.29 dBFS` (`[!]` peak triggers)
- **Waveform-Verified `20 / 3 / 8` Cadence:** `"twenty"` `46.29s` (`f2777`), `"three"` `47.07s` (`f2824`), `"eight"` `47.67s` (`f2860`), `"rule."` `47.91s` (`f2875`)

*(Full word-by-word timestamps & acoustic RMS table preserved in `videos/money-management-part-12/audio/vocal_score.md` and `voiceover_alignment.json`.)*

| Scene | Frame Window | Duration | Key Vocal Triggers (Whisper `[P]` / `[!]`) | Transition Pause Window |
| :---: | :---: | :---: | :--- | :--- |
| **S01** | `f0000 – f0368` | `368f` (`6.13s`) | `$800` (`f0109`), `month` (`f0202`), `loses` (`f0272`), `half` (`f0295`) | `value. → And` (`f0353–f0383`, 500ms `[▮▮]`) |
| **S02** | `f0368 – f0696` | `328f` (`5.47s`) | `driveway` (`f0409`), `steals` (`f0505`), `million` (`f0572`), `retirement` (`f0644`) | `retirement. → Dealers` (`f0671–f0720`, 820ms `[▮▮▮]`) |
| **S03** | `f0696 – f1018` | `322f` (`5.37s`) | `Dealers` (`f0720`), `not` (`f0766`), `monthly` (`f0907`), `payment` (`f0935`) | `afford. → Stretch` (`f1002–f1033`, 520ms `[▮▮]`) |
| **S04** | `f1018 – f1286` | `268f` (`4.47s`) | `$50,000` (`f1073`), `six years` (`f1180`), `interest` (`f1253`) | `interest, → you` (`f1277–f1294`, 280ms `[▮]`) |
| **S05** | `f1286 – f1625` | `339f` (`5.65s`) | `pay` (`f1303`), `$60,000` (`f1328`), `$22,000` (`f1495`), `year five` (`f1572`) | `five. → Worse,` (`f1602–f1648`, 760ms `[▮▮]`) |
| **S06** | `f1625 – f1892` | `267f` (`4.45s`) | `Worse` (`f1648`), `loan` (`f1733`), `burns` (`f1777`), `growth` (`f1855`) | `growth. → Buy` (`f1873–f1910`, 620ms `[▮▮]`) |
| **S07** | `f1892 – f2339` | `447f` (`7.45s`) | `Buy` (`f1910`), `$20,000` (`f1960`), `fast` (`f2112`), `$500` (`f2177`), `index fund` (`f2282`) | `fund. → Over` (`f2326–f2352`, 440ms `[▮▮]`) |
| **S08** | `f2339 – f2582` | `243f` (`4.05s`) | `35 years` (`f2363`), `grows` (`f2436`), `$1.1 million` (`f2472`) | `million. → So` (`f2557–f2606`, 820ms `[▮▮▮]`) |
| **S09** | `f2582 – f2907` | `325f` (`5.42s`) | `safely?` (`f2683`), `20` (`f2777`), `3` (`f2824`), `8` (`f2860`), `rule` (`f2875`) | `rule. → Put` (`f2893–f2920`, 440ms `[▮▮]`) |
| **S10** | `f2907 – f3444` | `537f` (`8.95s`) | `20%` (`f2930`), `owe more` (`f3026`), `3 years` (`f3173`), `8%` (`f3318`), `gross` (`f3373`) | `income. → If` (`f3427–f3460`, 540ms `[▮▮]`) |
| **S11** | `f3444 – f3598` | `154f` (`2.57s`) | `breaks` (`f3482`), `rule` (`f3511`), `walk away` (`f3547`) | `away. → Buy` (`f3582–f3613`, 520ms `[▮▮]`) |
| **S12** | `f3598 – f3754` | `156f` (`2.60s`) | `Buy reliable` (`f3613`), `end` (`f3677`), `forever payment` (`f3702`) | `payment, → and` (`f3742–f3760`, 300ms `[▮]`) |
| **S13** | `f3754 – f4020` | `266f` (`4.43s`) | `million dollars` (`f3787`), `back` (`f3838`), `future.` (`f3880–f3898`) | `resolving_fade` (`f3975–f4020`, 45f) |

---

## OUTPUT SECTION B: NARRATIVE ARC & EMOTIONAL TIMELINE

1. **THE HOOK (`S01–S02`, `0.00s–11.60s`):** Confront the viewer's normalized `$800/mo` payment with a visceral 50% metal value fracture and expose the `$1,000,000+` retirement cost hiding in American driveways.
2. **THE TENSION / DEALER BLEED (`S03–S06`, `11.60s–31.53s`):** Expose the monthly-payment illusion, show the `$60,239` paid vs `$22,500` value cliff on a 6-year `$50K` loan, and slam the loan-to-loan cycle before whipping cleanly into the Pivot.
3. **THE CLIMB / PAYOFF (`S07–S08`, `31.53s–43.03s`):** Shift into Emerald stability (`$20K` reliable used sedan paid off fast, freeing `$500/mo` into index compounding) and climb to the `$1,146,941` 35-year payoff.
4. **THE REVELATION (`S09–S10`, `43.03s–57.40s`):** Introduce the **20 / 3 / 8 Rule** vault lock and step sequentially through `20% Down`, `3 Years Max`, and `8% Gross Income`.
5. **THE RESOLUTION (`S11–S13`, `57.40s–67.00s`):** Crisp Crimson walk-away discipline (`S11`), snapping the forever-payment chain (`S12`), and opening onto an uncluttered American horizon with `#38E1E5` `$1.14M+` freedom (`S13`).

---

## OUTPUT SECTION C: CHRONOLOGICAL SHOT-BY-SHOT PRODUCTION STORYBOARD

- **Scene 01 (`0–368`, `dark`, `hero_cutout`):** SUV cutout (`rembg`) with SVG Crimson 50% laser fracture line + `-55% IN 5 YRS` callout (`f0270`). Anchor `$800` (`112px` `authority`) visible at `f0000`, `/ mo` (`f0200`), `loses` (`highlightBox: #D32F2F`, `f0270`), `half` (`f0293`). Exit: `whip_pan_right` (`10f`).
- **Scene 02 (`368–696`, `light`, `masked_card`):** Suburban driveway photo card (`diagonal_wipe`) + animated crimson siphon arc + `$1M+ COST` callout (`f0194` local). Type: `driveway habit` (`f0039` local) / `steals` + `$1M+` (`highlightBox: #D32F2F`, `f0194` local). Exit: `black_hole_iris` (`10f`).
- **Scene 03 (`696–1018`, `accent`, `pure_svg`):** Dealership price tag (`$50K` hidden) flipping to monthly payment slider dial (`$787/MO`). Sub-beat A: `not total` / `car cost`. Sub-beat B (`f0170` local): `monthly` / `payment` (`highlightBox: #D32F2F`). Exit: `diagonal_slice` (`12f`).
- **Scene 04 (`1018–1286`, `light`, `hero_cutout`):** Modern black car key fob cutout + expanding `72 MONTHS @ 7% APR` crimson stretch bar (`+$10,239 INT` callout). Type: `$50,000` / `across 6 years` (`highlightBox: #D32F2F`). Exit: `floor_dive` (`10f`).
- **Scene 05 (`1286–1625`, `dark`, `pure_svg`):** Sculptural 2.5D pillars: `$60,239 PAID` tall crimson monolith vs `$22,500 VALUE` shrunken drop (`-55%`). Sub-beat A: `pay $60,000+` (`highlightBox: #D32F2F`). Sub-beat B (`f0165` local): `worth $22,000` / `YEAR FIVE`. Exit: `whip_pan_left` (`10f`).
- **Scene 06 (`1625–1892`, `light`, `hero_cutout`):** Car dashboard speedometer cutout encircled by a crimson `LOAN → LOAN → LOAN` treadmill arc. Type: `loan to loan` / `burns growth` (`highlightBox: #D32F2F`). Exit: `epiphany_flash` (`10f`).
- **Scene 07 (`1892–2339`, `accent`, `hero_cutout`):** Reliable silver used sedan cutout (`rembg`) with rotating Mint `#22A06B` compound flywheel & `$500 / MO` callout (`f0283` local). Sub-beat A: `$20,000 used` / `paid off fast`. Sub-beat B (`f0255` local): `invest $500/mo` (`highlightBox: #22A06B`) / `INDEX FUND`. Exit: `diagonal_slice` (`12f`).
- **Scene 08 (`2339–2582`, `light`, `pure_svg`):** Rising 35-year exponential Emerald staircase bars (`$36.7K → $294.5K → $1,146,941`). Type: `35 years` / `$1.14M+` (`highlightBox: #22A06B`). Exit: `z_tumble` (`12f`).
- **Scene 09 (`2582–2907`, `dark`, `pure_svg`):** Precision 3-tumbler mechanical vault dial locking `20` (`f0193` local) → `3` (`f0240` local) → `8` (`f0276` local) in Electric Cyan `#00E5FF`. Sub-beat A: `buy safely?`. Sub-beat B (`f0165` local): `the 20 / 3 / 8` (`highlightBox: #00E5FF`) / `RULE`. Exit: `diagonal_slice` (`12f`).
- **Scene 10 (`2907–3444`, `light`, `hero_cutout`):** Brushed steel classic car key cutout surrounded by three Mint `#22A06B` dial arcs lighting sequentially (`20% DOWN`, `3 YRS MAX`, `<= 8% INCOME`). Sub-beats A (`f0000`), B (`f0192`), C (`f0350`). Exit: `black_hole_iris` (`10f`).
- **Scene 11 (`3444–3598`, `dark`, `pure_svg`):** Crimson `#D32F2F` threshold stop bar slamming shut with walk-away arrow. Type: `breaks the rule` / `walk away` (`highlightBox: #D32F2F`). Exit: `whip_pan_right` (`10f`).
- **Scene 12 (`3598–3754`, `accent`, `pure_svg`):** Heavy steel chain link snapping clean in Mint `#22A06B` light. Type: `buy reliable` / `end forever payment` (`highlightBox: #22A06B`). Exit: `epiphany_flash` (`10f`).
- **Scene 13 (`3754–4020`, `dark`, `masked_card`):** Scenic American open highway sunrise card (`split_curtain`) + `#38E1E5` `$1.14M+` horizon emblem & `#FFF0BD` warm glow. Type: `$1,146,941` (`authority`, `#FFFFFF`) / `YOUR FUTURE` (`monument`, `#38E1E5`). Exit: `resolving_fade` (`45f`).

---

## OUTPUT SECTION D: TRANSITION SEQUENCE DIAGRAM

`S01(dark) --[whip_pan_right 10f]--> S02(light) --[black_hole_iris 10f]--> S03(accent) --[diagonal_slice 12f]--> S04(light) --[floor_dive 10f]--> S05(dark) --[whip_pan_left 10f]--> S06(light) --[epiphany_flash 10f]--> S07(accent) --[diagonal_slice 12f]--> S08(light) --[z_tumble 12f]--> S09(dark) --[diagonal_slice 12f]--> S10(light) --[black_hole_iris 10f]--> S11(dark) --[whip_pan_right 10f]--> S12(accent) --[epiphany_flash 10f]--> S13(dark) --[resolving_fade 45f]--> END`

---

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST

- **Real-World Cutouts & Photos (`scripts/car_payment_trap_visual_brief.json` → `src/car-payment-trap/assetManifest.ts`):**
  1. `S01`: Modern silver/charcoal SUV (`rembg` RGBA cutout)
  2. `S02`: American residential driveway with parked cars (masked RGB photo card)
  3. `S04`: Modern black automotive key fob (`rembg` RGBA cutout)
  4. `S06`: Car dashboard speedometer cluster (`rembg` RGBA cutout)
  5. `S07`: Reliable everyday silver compact sedan (`rembg` RGBA cutout)
  6. `S10`: Classic brushed steel car key (`rembg` RGBA cutout)
  7. `S13`: Scenic American open highway sunrise photo (masked RGB photo card)
- **Pure Architectural SVG Scenes:** `S03`, `S05`, `S08`, `S09`, `S11`, `S12`
- **Fonts (`src/kit/scene/fonts.ts`):** `Inter`, `Bodoni Moda`, `Dancing Script`, `Bebas Neue`
- **Audio (`scripts/build_car_payment_trap_audio.py`):** 92 BPM minimal analog Rhodes pad (`Am9 → Fmaj7 → Cmaj7 → G6`) + sub-bass + key-fob/vault/ignition/whoosh Foley mastered to `-13.5 LUFS` (`<= -0.5 dBFS` True Peak).
