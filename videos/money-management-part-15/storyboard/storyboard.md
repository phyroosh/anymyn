# Creative Director Visual Editing Blueprint (Phase 0–5)
## Money Management Skills You Need to Know — Part 15: The Trust Report Card (`money-management-part-15`)

**Channel:** ANYMYN Finance (`anymyn-finance`)  
**Voiceover Master:** `videos/money-management-part-15/audio/voiceover_gemini_original.mp3` (`56.780s`, `3,407f` @ 60 FPS, `en-us-koda`)  
**Total Composition:** `58.400s` (`3,504 frames` @ 60 FPS — includes `1.68s` resolving tail decay from speech end `56.720s`)  
**Design Engine:** Luminance Pendulum (`dark` / `light` / `accent` `#085B3A`) · 4-Typeface Engine · Optical Transitions · Hybrid `src/kit/` + `scripts/media/`

---

## OUTPUT SECTION A: AUDIO ALIGNMENT TABLE & VOCAL SCORE

- **Source:** `videos/money-management-part-15/audio/voiceover_alignment.json` & `vocal_score.md` (`openai-whisper-small`, `193` words, `29` breath pauses `>=200ms`, emphasis threshold `-20.94 dBFS`).
- **Perceptual Sync Rule:** Text spans lead vocal onset by `1–2 frames` (`16–33ms`). Transitions execute strictly inside `[▮]` breath pauses.

| Anchor Word | Start–End (s) | Frames @ 60fps | Markers | Weight (1–5) | On-Screen Treatment |
|:---|:---|:---|:---|:---:|:---|
| `Two neighbors` / `hundred thousand` | `0.00s – 5.56s` | `f0000 – f0334` | `[P][!][S]` | 5 | `SAME HOUSE` + `+$100,000` crimson `slam` (`f0256`) |
| `Wait` / `shiny new bike` | `8.46s – 13.62s` | `f0508 – f0817` | `[!][P]` | 5 | `ONE TINY NUMBER?` -> `SHINY BIKE` (`hero_cutout`) |
| `spotless` / `mud, no way` | `15.32s – 21.32s` | `f0919 – f1279` | `[P][!][S]` | 5 | `SURE, TAKE IT` -> `NO WAY!` crimson `slam` (`f1234`) |
| `trust score` / `credit score` | `22.62s – 26.26s` | `f1357 – f1576` | `[P][~]` | 5 | `TRUST SCORE` -> `CREDIT SCORE` (`hinge_3d` `f1539`) |
| `bill late` / `muddies` | `29.56s – 32.74s` | `f1774 – f1964` | `[P][!][S]` | 5 | `1. PAY LATE` -> `MUDDIES` (`slam` `f1875`) |
| `hundred dollar limit` / `edge` / `nervous` | `35.62s – 41.78s` | `f2137 – f2507` | `[P][!][S]` | 5 | `$100 LIMIT` -> `THE EDGE` (`stretch` `f2315`) -> `FOR CASH?` (`shatter` `f2478`) |
| `cheat code` / `two tiny habits` | `43.16s – 46.38s` | `f2590 – f2783` | `[!][P][S]` | 5 | `CHEAT CODE` (`slam` `f2588`) -> `2 HABITS` (`f2714`) |
| `phone reminder` / `under 10 bucks` | `47.96s – 52.66s` | `f2878 – f3160` | `[P][!]` | 5 | `PHONE REMINDER` (`f2876`) -> `UNDER $10` (`slam` `f3039`) |
| `glowing` / `cheap deals` | `54.06s – 56.72s` | `f3244 – f3403` | `[P][!][S]` | 5 | `GLOWING` (`stretch`) -> `CHEAP DEALS` (`slam` `f3344`) |

---

## OUTPUT SECTION B: NARRATIVE ARC & EMOTIONAL TIMELINE

1. **S01 (`0.00–8.07s`, `dark`) — THE HOOK:** Two identical neighbor houses, one costing `+$100,000` more for a 3-digit number.
2. **S02 (`8.07–13.85s`, `light`) — THE BRIDGE:** How can one number cost so much? Picture lending your friend your shiny new bike.
3. **S03 (`13.85–21.67s`, `accent`) — THE TOY TEST:** Spotless & on time (`Sure, take it!`) vs. late & muddy (`NO WAY!`).
4. **S04 (`21.67–26.58s`, `dark`) — LABEL-LAST REVEAL:** Banks keep a trust score the exact same way — grown-ups call it a credit score.
5. **S05 (`26.58–33.10s`, `light`) — MISTAKE #1 (35%):** Paying even one bill late muddies your trust card fast.
6. **S06 (`33.10–42.17s`, `accent`) — MISTAKE #2 (30%):** Spending almost all of a `$100` card limit right up to the edge makes banks nervous.
7. **S07 (`42.17–46.72s`, `dark`) — THE PIVOT:** Want the easy cheat code? Build just two tiny habits.
8. **S08 (`46.72–52.92s`, `light`) — THE TWO HABITS (65%):** Habit 1: Set a phone reminder. Habit 2: Spend under `$10` out of every `$100`.
9. **S09 (`52.92–58.40s`, `dark`) — THE RESOLUTION:** Keep your trust card glowing and banks throw cheap deals (`+$100K` saved) at you.

---

## OUTPUT SECTION C: CHRONOLOGICAL SHOT-BY-SHOT PRODUCTION STORYBOARD

### SCENE 01 — `s01_same_house_hook`
- **TIMELINE:** `f0000 – f0484` (`0.00s – 8.07s`, `484f`) | *"Two neighbors buy the exact same house on the same street. One pays an extra hundred thousand bucks, just for a tiny three-digit number."*
- **BEAT & LUMINANCE:** **THE HOOK** · `dark` (`#080808`)
- **COMPOSITION & CAMERA:** `slow_push` + `punch_in` at `localFrame 258` (`+$100K`). Hero `Y:300–760`, Type `Y:820–1240`.
- **KIT / MEDIA SPEC:** `pure_svg` — Two crisp identical US suburban house silhouettes side-by-side; left house holds a calm mint `$6.0%` key badge while the right house takes a heavy crimson `+$100,000` weight block slamming onto its roof beside a glowing `"???"` 3-digit tag!
- **TYPOGRAPHY STACK:** Sub-beat A (`0..185`): `2` (`monument`, `f0`, `#22A06B`) `neighbors,` (`authority`, `f11`, `#FFFFFF`) / `SAME HOUSE` (`monument`, `f80`, `#FFFFFF`); Sub-beat B (`195..345`): `One pays` (`authority`, `f201`, `#B8B8B8`) `+$100,000` (`monument`, `f256`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "slam"`, `emphasisTier: "peak"`); Sub-beat C (`350..484`): `For one` (`authority`, `f365`, `#B8B8B8`) `3-DIGIT` (`monument`, `f406`, `#00E5FF`) `number.` (`authority`, `f443`, `#FFFFFF`).
- **TRANSITION OUT:** `whip_pan_right` (`10f`) in pause `f0461 – f0508`.
- **SOUND DESIGN:** `f0002` wood house tap (`-19 dBFS`), `f0258` sub-bass impact (`-18 dBFS`), `f0478` whip whoosh (`-9 dBFS`).

### SCENE 02 — `s02_shiny_bike_lending`
- **TIMELINE:** `f0484 – f0831` (`8.07s – 13.85s`, `347f`) | *"Wait, how can one tiny number cost so much? Picture lending your friend your shiny new bike."*
- **BEAT & LUMINANCE:** **THE BRIDGE** · `light` (`#EBEBEB`)
- **COMPOSITION & CAMERA:** `pan_lr` + `impact_jolt` at `localFrame 24` (`Wait`).
- **KIT / MEDIA SPEC:** `hero_cutout` (shiny bicycle photo cutout `needs_cutout: true`) + SVG pedestal halo & callout `"TRUST TEST"` (`trigger_frame_offset: 210`, `#22A06B`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..185`): `WAIT —` (`monument`, `f0`, `#D32F2F`) `how can` (`authority`, `f35`, `#525252`) / `ONE NUMBER` (`monument`, `f60`, `#191919`) `cost so much?` (`authority`, `f100`, `#525252`); Sub-beat B (`195..347`): `Lend your` (`authority`, `f208`, `#525252`) / `SHINY BIKE` (`monument`, `f283`, `#FFFFFF`, `highlightBoxColor: #22A06B`, `kinetic: "slam"`, `emphasisTier: "peak"`).
- **TRANSITION OUT:** `diagonal_slice` (`12f`) in pause `f0817 – f0846`.
- **SOUND DESIGN:** `f0508` pop (`-18 dBFS`), `f0803` bright bicycle bell (`-18 dBFS`), `f0825` slice whoosh (`-9 dBFS`).

### SCENE 03 — `s03_spotless_vs_muddy`
- **TIMELINE:** `f0831 – f1300` (`13.85s – 21.67s`, `469f`) | *"If they bring it back on time and spotless, you trust them, next time, sure, take it. If they bring it back late and covered in mud, no way."*
- **BEAT & LUMINANCE:** **THE TOY TEST** · `accent` (`#085B3A`)
- **COMPOSITION & CAMERA:** `float_rise` + `impact_jolt` at `localFrame 405` (`no way`).
- **KIT / MEDIA SPEC:** `pure_svg` — Two-state bicycle wheel medallion: emerald sparkling wheel (`ON TIME` / `★`) flipping down into a bent mud-splattered wheel stamped with crimson `NO WAY!`.
- **TYPOGRAPHY STACK:** Sub-beat A (`0..250`): `On time &` (`authority`, `f0`, `#C8E6D9`) `SPOTLESS` (`monument`, `f86`, `#FFF0BD`) / `Sure,` (`human`, `f206`, `#FFFFFF`) `TAKE IT!` (`monument`, `f223`, `#085B3A`, `highlightBoxColor: #FFF0BD`); Sub-beat B (`260..469`): `Late &` (`authority`, `f307`, `#C8E6D9`) `MUDDY?` (`monument`, `f366`, `#D32F2F`) / `NO WAY.` (`monument`, `f403`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "slam"`, `emphasisTier: "peak"`).
- **TRANSITION OUT:** `floor_dive` (`12f`) in pause `f1279 – f1320`.
- **SOUND DESIGN:** `f0919` sparkle chime (`-18 dBFS`), `f1199` mud splat (`-18 dBFS`), `f1236` stamp slam (`-18 dBFS`), `f1294` floor dive (`-9 dBFS`).

### SCENE 04 — `s04_credit_score_reveal`
- **TIMELINE:** `f1300 – f1595` (`21.67s – 26.58s`, `295f`) | *"Banks keep a trust score on you the exact same way. Grownups call it a credit score."*
- **BEAT & LUMINANCE:** **LABEL-LAST REVEAL** · `dark` (`#080808`)
- **COMPOSITION & CAMERA:** `slow_push` + `punch_in` at `localFrame 241` (`credit`).
- **KIT / MEDIA SPEC:** `pure_svg` — Glowing 3-digit semicircle trust dial (`300` crimson -> `780` electric cyan `#00E5FF`) with animated sweeping needle!
- **TYPOGRAPHY STACK:** Sub-beat A (`0..175`): `Banks track` (`authority`, `f0`, `#B8B8B8`) `your` (`human`, `f48`, `#FFFFFF`) / `TRUST SCORE` (`monument`, `f55`, `#22A06B`); Sub-beat B (`185..295`): `Called a` (`authority`, `f193`, `#B8B8B8`) / `CREDIT SCORE` (`monument`, `f239`, `#080808`, `highlightBoxColor: #00E5FF`, `kinetic: "hinge_3d"`, `emphasisTier: "peak"`).
- **TRANSITION OUT:** `whip_pan_left` (`10f`) in pause `f1576 – f1613`.
- **SOUND DESIGN:** `f1357` gauge sweep tick (`-19 dBFS`), `f1541` reveal ping (`-18 dBFS`), `f1589` whip pan (`-9 dBFS`).

### SCENE 05 — `s05_late_bill_mistake`
- **TIMELINE:** `f1595 – f1986` (`26.58s – 33.10s`, `391f`) | *"Here's what messes folks up. First, they pay a bill late, even once. That muddies up your trust card fast."*
- **BEAT & LUMINANCE:** **MISTAKE #1 (35%)** · `light` (`#EBEBEB`)
- **COMPOSITION & CAMERA:** `pan_rl` + `shake` at `localFrame 185` (`late`).
- **KIT / MEDIA SPEC:** `masked_card` (desk calendar / paper reminder card photo `diagonal_wipe`) + SVG crimson `LATE! OVERDUE` stamp + mud drips hitting a trust report card!
- **TYPOGRAPHY STACK:** Sub-beat A (`0..105`): `What messes` (`authority`, `f0`, `#525252`) `FOLKS UP:` (`monument`, `f60`, `#191919`); Sub-beat B (`115..265`): `1.` (`monument`, `f117`, `#D32F2F`) `PAY LATE` (`monument`, `f155`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "slam"`, `emphasisTier: "peak"`) `even once.` (`authority`, `f210`, `#525252`); Sub-beat C (`275..391`): `MUDDIES` (`monument`, `f280`, `#D32F2F`, `kinetic: "tremble"`) `your card fast.` (`authority`, `f324`, `#191919`).
- **TRANSITION OUT:** `diagonal_slice` (`12f`) in pause `f1964 – f2008`.
- **SOUND DESIGN:** `f1780` red stamp thwack (`-18 dBFS`), `f1877` mud splat (`-18 dBFS`), `f1980` slice whoosh (`-9 dBFS`).

### SCENE 06 — `s06_hundred_dollar_edge`
- **TIMELINE:** `f1986 – f2530` (`33.10s – 42.17s`, `544f`) | *"Second, suppose the bank gives you a card with a hundred dollar limit. If you spend almost all of it right up to the edge, the bank gets nervous. They think you're desperate for cash."*
- **BEAT & LUMINANCE:** **MISTAKE #2 (30%)** · `accent` (`#085B3A`)
- **COMPOSITION & CAMERA:** `slow_push` + `tilt_kick` at `localFrame 331` (`edge`).
- **KIT / MEDIA SPEC:** `pure_svg` — Sleek `$100` limit card whose capacity bar fills aggressively from `$0` to `$95 / $100` redline warning with pulsing edge needle!
- **TYPOGRAPHY STACK:** Sub-beat A (`0..205`): `2.` (`monument`, `f0`, `#FFF0BD`) `$100 LIMIT` (`monument`, `f149`, `#FFF0BD`); Sub-beat B (`215..425`): `Right to` (`authority`, `f215`, `#C8E6D9`) `THE EDGE` (`monument`, `f302`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "stretch"`, `wordEndFrameOffset: 346`) / `Bank gets` `NERVOUS` (`monument`, `f393`, `#FFF0BD`, `kinetic: "tremble"`); Sub-beat C (`435..544`): `Desperate` (`authority`, `f468`, `#FFFFFF`) `FOR CASH?` (`monument`, `f495`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "shatter"`, `emphasisTier: "peak"`).
- **TRANSITION OUT:** `epiphany_flash` (`10f`) in pause `f2507 – f2554`.
- **SOUND DESIGN:** `f2137` card clink (`-19 dBFS`), `f2317` warning tick (`-18 dBFS`), `f2381` alarm pulse (`-18 dBFS`), `f2524` epiphany flash (`-9 dBFS`).

### SCENE 07 — `s07_two_tiny_habits`
- **TIMELINE:** `f2530 – f2803` (`42.17s – 46.72s`, `273f`) | *"Want the easy cheat code to boost your trust score? Just build two tiny habits."*
- **BEAT & LUMINANCE:** **THE PIVOT** · `dark` (`#080808`)
- **COMPOSITION & CAMERA:** `gentle_pullback` + `punch_in` at `localFrame 186` (`two`).
- **KIT / MEDIA SPEC:** `pure_svg` — Electric cyan trust arrow rising past `760+` unlocking `2` glowing emerald habit medallions!
- **TYPOGRAPHY STACK:** Sub-beat A (`0..145`): `Easy` (`authority`, `f0`, `#B8B8B8`) `CHEAT CODE` (`monument`, `f58`, `#080808`, `highlightBoxColor: #00E5FF`, `kinetic: "slam"`, `emphasisTier: "peak"`); Sub-beat B (`155..273`): `Just build` (`authority`, `f158`, `#B8B8B8`) `2 HABITS.` (`monument`, `f184`, `#22A06B`).
- **TRANSITION OUT:** `black_hole_iris` (`10f`) in pause `f2783 – f2824`.
- **SOUND DESIGN:** `f2600` cyan chime (`-18 dBFS`), `f2716` double tap (`-18 dBFS`), `f2797` iris thud (`-9 dBFS`).

### SCENE 08 — `s08_reminder_and_ten_bucks`
- **TIMELINE:** `f2803 – f3175` (`46.72s – 52.92s`, `372f`) | *"First, set a phone reminder so you never miss a bill. Second, spend under 10 bucks out of every hundred you're allowed."*
- **BEAT & LUMINANCE:** **THE TWO HABITS** · `light` (`#EBEBEB`)
- **COMPOSITION & CAMERA:** `float_rise` + `punch_in` at `localFrame 252` (`10`).
- **KIT / MEDIA SPEC:** `hero_cutout` (sleek modern smartphone cutout `needs_cutout: true`) + SVG green `$10 / $100` safe bar + callout `"< $10 OF $100"` (`trigger_frame_offset: 252`, `#22A06B`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..180`): `1.` (`monument`, `f0`, `#22A06B`) `PHONE REMINDER` (`monument`, `f61`, `#FFFFFF`, `highlightBoxColor: #22A06B`, `kinetic: "slam"`, `emphasisTier: "peak"`) / `Never miss!` (`authority`, `f121`, `#191919`); Sub-beat B (`190..372`): `2.` (`monument`, `f191`, `#22A06B`) `UNDER $10` (`monument`, `f236`, `#FFFFFF`, `highlightBoxColor: #22A06B`, `kinetic: "slam"`, `emphasisTier: "peak"`) / `per $100 limit.` (`authority`, `f309`, `#525252`).
- **TRANSITION OUT:** `z_tumble` (`12f`) in pause `f3160 – f3190`.
- **SOUND DESIGN:** `f2878` reminder ping (`-18 dBFS`), `f3055` mint chime (`-18 dBFS`), `f3169` z-tumble whoosh (`-9 dBFS`).

### SCENE 09 — `s09_glowing_cheap_deals`
- **TIMELINE:** `f3175 – f3504` (`52.92s – 58.40s`, `329f`) | *"Keep your trust card glowing and banks practically throw cheap deals at you."*
- **BEAT & LUMINANCE:** **THE RESOLUTION** · `dark` (`#080808`)
- **COMPOSITION & CAMERA:** `slow_push` + `punch_in` at `localFrame 171` (`cheap`).
- **KIT / MEDIA SPEC:** `pure_svg` — Glowing emerald/cyan `A+ TRUST CARD` shield radiating cheap loan key & `$100,000 SAVED` twin-house payoff medallion, with compliant `24px` educational disclaimer inside Action Box (`Y: 1180–1250`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..110`): `Keep it` (`authority`, `f0`, `#B8B8B8`) `GLOWING` (`monument`, `f67`, `#38E1E5`, `kinetic: "stretch"`, `wordEndFrameOffset: 102`); Sub-beat B (`115..329`): `Banks throw` (`authority`, `f113`, `#B8B8B8`) `CHEAP DEALS` (`monument`, `f169`, `#080808`, `highlightBoxColor: #FFF0BD`, `kinetic: "slam"`, `emphasisTier: "peak"`) `at you.` (`authority`, `f205`, `#FFFFFF`).
- **TRANSITION OUT:** `resolving_fade` (`45f`) at `f3459 – f3504`.
- **SOUND DESIGN:** `f3244` shimmer swell (`-18 dBFS`), `f3346` warm brass chime (`-18 dBFS`), reverb decay tail `56.40s – 58.25s`.

---

## OUTPUT SECTION D: TRANSITION SEQUENCE DIAGRAM

`S01 (dark)` ──[`whip_pan_right` @ `f0484`]──▶ `S02 (light)` ──[`diagonal_slice` @ `f0831`]──▶ `S03 (accent)` ──[`floor_dive` @ `f1300`]──▶ `S04 (dark)` ──[`whip_pan_left` @ `f1595`]──▶ `S05 (light)` ──[`diagonal_slice` @ `f1986`]──▶ `S06 (accent)` ──[`epiphany_flash` @ `f2530`]──▶ `S07 (dark)` ──[`black_hole_iris` @ `f2803`]──▶ `S08 (light)` ──[`z_tumble` @ `f3175`]──▶ `S09 (dark)` ──[`resolving_fade` @ `f3459–3504`]

---

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST
- **Real-World Photos/Cutouts (`scripts/media/`):**
  - `S02`: Shiny bicycle `rembg` cutout (`hero_cutout`) + `"TRUST TEST"` callout.
  - `S05`: Desk calendar / paper bill card (`masked_card`) + SVG crimson `LATE!` stamp.
  - `S08`: Modern smartphone `rembg` cutout (`hero_cutout`) + SVG `$10 / $100` safe gauge + `"< $10 OF $100"` callout.
- **Pure SVG Hero Props (`src/money-management-part-15/SceneProps.tsx`):**
  - `S01` Twin Houses (`+$100K`), `S03` Clean vs Muddy Bike Wheel, `S04` 3-Digit Credit Score Dial (`300..780`), `S06` `$100` Limit Card Redline Bar (`$95`), `S07` Cyan `2 HABITS` Boost Key, `S09` Glowing `A+` Trust Card Shield (`$100K SAVED`).
- **Audio (`scripts/build_money_management_part_15_audio.py`):** 94 BPM Felt-Rhodes groove (`Fmaj7 -> Dm9 -> Bbmaj7 -> C6`) + Whisper-locked foley + `-13.5 LUFS` EBU R128 master.
