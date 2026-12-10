# Creative Director Visual Editing Blueprint (Phase 0–5)
## `money-management-part-16` — *The Zero-Cookie Piggy Bank: Why a Big Tax Refund Means You Got Tricked*
- **Channel:** ANYMYN Finance (`anymyn-finance`) | **Luminance Palette:** Dark `#080808` / Light `#EBEBEB` / Jewel Emerald `#085B3A`
- **Master Audio:** `videos/money-management-part-16/audio/voiceover_gemini_original.mp3` (`58.48s` VO -> `60.00s` / `3,600` frames @ `60 FPS` with `1.66s` resolving tail)
- **Whisper Alignment:** `181` words, `17` breath pauses (`>= 200ms`), speech end `58.34s` (`f3500`)

---

## OUTPUT SECTION A: AUDIO ALIGNMENT TABLE & VOCAL SCORE (HIGHLIGHT ANCHORS)

| Scene | Whisper Window | Frames (`60 FPS`) | Spoken Beat & Key Emphasis `[!]` / `[P]` / `[S]` | Breath Pause Out |
|:---:|:---|:---|:---|:---|
| **S01** | `0.00s – 8.12s` | `f0000 – f0487` (`487f`) | `[!]Getting` `$3,000` `[P][S]tax refund check` ... `[!]winning` `[!]free` ... `didn't` `[!]win` ... `[!]You` got `[P]tricked` | `f0460–f0515` (`920ms` `[▮▮▮]`) |
| **S02** | `8.12s – 15.73s` | `f0487 – f0944` (`457f`) | `[P]Picture` `[!]handing` `$60` every Friday ... `[!]lock` inside `[P]piggy bank` `one` whole `[S]year` | `f0928–f0960` (`540ms` `[▮▮]`) |
| **S03** | `15.73s – 24.03s` | `f0944 – f1442` (`498f`) | `[!]Then` hand exact `$3,000` ... `zero` `[!]extra cookies` ... `Don't cheer` ... `[!]terrible [!]trade` | `f1426–f1458` (`540ms` `[▮▮]`) |
| **S04** | `24.03s – 29.87s` | `f1442 – f1792` (`350f`) | `giant tax refund` ... `[!]your` own `[P][S]paycheck` coming `[P]back late` | `f1764–f1819` (`920ms` `[▮▮▮]`) |
| **S05** | `29.87s – 35.63s` | `f1792 – f2138` (`346f`) | `[!]Every [!]payday` job `[P]guesses` ... `[!]jobs` take bit `[!]too much` | `f2123–f2154` (`520ms` `[▮▮]`) |
| **S06** | `35.63s – 44.30s` | `f2138 – f2658` (`520f`) | `extra cash` giant `[!]vault` making `$0` ... `[!]worse` wait `[!]all year` bills `[P]tight` right `[S]now` | `f2636–f2680` (`720ms` `[▮▮]`) |
| **S07** | `44.30s – 46.60s` | `f2658 – f2796` (`138f`) | `[S]Here's` `[P][!]the` super simple cheat code | `f2782–f2810` (`480ms` `[▮▮]`) |
| **S08** | `46.60s – 49.10s` | `f2796 – f2946` (`150f`) | `[P][!]Take [!]five` minutes update work `[P]tax form` | `f2933–f2959` (`440ms` `[▮▮]`) |
| **S09** | `49.10s – 60.00s` | `f2946 – f3600` (`654f`) | `Tell [!]job [!]hold back` ... `[!]you` keep extra bucks ... `Drop` `[P]piggy bank` baby `[!]dollars` `[!]all year` | Tail `f3500–f3600` (`1.66s`) |

---

## OUTPUT SECTION B: NARRATIVE ARC & EMOTIONAL TIMELINE
- **THE HOOK (S01, Dark):** Contradicts the joyful `$3,000` check celebration with an immediate `TRICKED` slam.
- **THE BRIDGE (S02, Light):** Grounds abstract tax over-withholding in a neighbor locking `$60` every Friday inside a real piggy bank.
- **THE TENSION (S03, Emerald):** Returns `$3,000` next to an empty `0 COOKIES` jar — `TERRIBLE TRADE`.
- **THE PIVOT (S04–S05, Dark -> Light):** Flips to real US paychecks (`$3,366 AVG`) showing how payroll guesses overshoot every check.
- **THE CLIMB / PAIN (S06, Emerald):** Exposes the `0%` government vault while tight monthly bills wait right now.
- **THE REVELATION (S07–S08, Dark -> Light):** Reveals the `5-minute` `Form W-4` cheat code.
- **THE RESOLUTION (S09, Dark):** Paycheck snaps to exact match -> `+280/MO` drops into YOUR glowing piggy bank making baby dollars all year (`resolving_fade` last 45f).

---

## OUTPUT SECTION C: CHRONOLOGICAL SHOT-BY-SHOT PRODUCTION STORYBOARD

### Scene 01 — `$3,000` Check Contradiction Hook (`f0000 – f0487`, `487f`)
- **NARRATIVE BEAT:** THE HOOK | **LUMINANCE:** `dark` (`#080808`) | **ACCENT:** `#D32F2F` (`darkCrimson`)
- **COMPOSITION & KIT:** `pure_svg` (`CheckVsTrickedProp`) inside Action Box `Y: 280–1280px`; `cameraMotion: "slow_push"`, `punch_in` impulse at `f0439`.
- **TYPOGRAPHY:** Sub-beat A (`0f`): `$3,000 CHECK` (`monument`, `#22A06B`, `0f`) / `WINNING FREE?` (`authority`, `#FFFFFF`, `164f`). Sub-beat B (`261f`): `Wait — you` (`authority`, `#B8B8B8`, `261f`) / `GOT TRICKED.` (`monument`, `#FFFFFF`, crimson highlight box + `slam` peak at `439f`).
- **ZERO-BLANK-FRAME:** Check + `$3,000 CHECK` visible at `localFrame = 0`.
- **TRANSITION OUT:** `whip_pan_right` (`10f`) inside `f0477–f0487` (`[▮▮▮]`).
- **SOUND DESIGN:** `thock` at `0.02s`, `stamp` at `7.32s`, `whip` transition at `7.95s`.

### Scene 02 — Neighbor's Piggy Bank (`f0487 – f0944`, `457f`)
- **NARRATIVE BEAT:** THE BRIDGE | **LUMINANCE:** `light` (`#EBEBEB`) | **ACCENT:** `#22A06B` (`lightMint`)
- **COMPOSITION & KIT:** `hero_cutout` (real ceramic piggy bank cutout via `rembg`) + `Scene02FridayCoinsOverlay` (`$60 / FRIDAY` coins feeding piggy bank, `1 YR LOCK` reticle). `cameraMotion: "pan_lr"`.
- **TYPOGRAPHY:** Sub-beat A (`0f`): `$60 FRIDAY` (`monument`, `#22A06B`, `0f`) / `every week` (`authority`, `#525252`, `160f`). Sub-beat B (`258f`): `Locked up` (`authority`, `#525252`, `258f`) / `1 WHOLE YEAR` (`monument`, `#FFFFFF`, `#22A06B` box + `slam` at `380f`).
- **TRANSITION OUT:** `diagonal_slice` (`12f`) inside `f0932–f0944` (`[▮▮]`).
- **SOUND DESIGN:** `pop` at `9.74s`, `rotary` at `12.60s`, `paper` transition at `15.54s`.

### Scene 03 — Zero Extra Cookies (`f0944 – f1442`, `498f`)
- **NARRATIVE BEAT:** THE TENSION | **LUMINANCE:** `accent` (`#085B3A`) | **ACCENT:** `#D32F2F` (`darkCrimson`)
- **COMPOSITION & KIT:** `pure_svg` (`ZeroCookiesTradeProp`: `$3,000` flat return + empty glass jar labeled `0 COOKIES` + `BAD DEAL` stamp). `cameraMotion: "drift"`.
- **TYPOGRAPHY:** Sub-beat A (`0f`): `$3,000 BACK` (`monument`, `#FFF0BD`, `0f`) / `0 COOKIES` (`monument`, `#FFFFFF`, crimson box + `slam` at `207f`). Sub-beat B (`318f`): `Don't cheer` (`authority`, `#C8E6D9`, `318f`) / `BAD TRADE` (`monument`, `#FFFFFF`, crimson box + `slam` at `460f`).
- **TRANSITION OUT:** `black_hole_iris` (`10f`) inside `f1432–f1442` (`[▮▮]`).
- **SOUND DESIGN:** `double_bubble` at `17.54s`, `error_buzz` at `19.18s`, `sub_hit` transition at `23.86s`.

### Scene 04 — Your Own Paycheck Coming Back Late (`f1442 – f1792`, `350f`)
- **NARRATIVE BEAT:** THE PIVOT | **LUMINANCE:** `dark` (`#080808`) | **ACCENT:** `#00E5FF` (`darkCyan`)
- **COMPOSITION & KIT:** `pure_svg` (`PaycheckLateProp`: IRS `$3,366 AVG` refund envelope snapping back to your own paycheck calendar). `cameraMotion: "slow_push"`.
- **TYPOGRAPHY:** Sub-beat A (`0f`): `TAX REFUND =` (`monument`, `#00E5FF`, `0f`) / `$3,366 AVG` (`authority`, `#B8B8B8`, `68f`). Sub-beat B (`180f`): `Your paycheck` (`authority`, `#B8B8B8`, `180f`) / `PAID LATE` (`monument`, `#FFFFFF`, `#085B3A` box + `hinge_3d` at `290f`).
- **TRANSITION OUT:** `floor_dive` (`12f`) inside `f1780–f1792` (`[▮▮▮]`).
- **SOUND DESIGN:** `confirm` at `25.26s`, `split_flap` at `28.18s`, `whoosh` transition at `29.66s`.

### Scene 05 — Payday Tax Overshoot (`f1792 – f2138`, `346f`)
- **NARRATIVE BEAT:** THE MECHANISM | **LUMINANCE:** `light` (`#EBEBEB`) | **ACCENT:** `#D32F2F` (`lightCrimson`)
- **COMPOSITION & KIT:** `masked_card` (real desk paycheck/calculator photo via `diagonal_wipe`) + `Scene05OvershootOverlay` (red overshoot bar slicing `+$280/MO` off check). `cameraMotion: "pan_rl"`.
- **TYPOGRAPHY:** Sub-beat A (`0f`): `PAYDAY GUESS` (`monument`, `#191919`, `0f`) / `Job estimates tax` (`authority`, `#525252`, `64f`). Sub-beat B (`190f`): `Takes a bit` (`authority`, `#525252`, `190f`) / `TOO MUCH` (`monument`, `#FFFFFF`, crimson box + `slam` at `274f`).
- **TRANSITION OUT:** `whip_pan_left` (`10f`) inside `f2128–f2138` (`[▮▮]`).
- **SOUND DESIGN:** `rotary` at `30.48s`, `error_buzz` at `34.44s`, `whip` transition at `35.46s`.

### Scene 06 — Giant `0%` Vault vs. Tight Bills (`f2138 – f2658`, `520f`)
- **NARRATIVE BEAT:** THE CLIMB / FRICTION | **LUMINANCE:** `accent` (`#085B3A`) | **ACCENT:** `#D32F2F` (`darkCrimson`)
- **COMPOSITION & KIT:** `pure_svg` (`VaultVsBillsProp`: steel vault reading `$0 EARNED` vs red stack of monthly bills pulsing `DUE NOW`). `cameraMotion: "drift"`.
- **TYPOGRAPHY:** Sub-beat A (`0f`): `GIANT VAULT` (`monument`, `#FFF0BD`, `0f`) / `$0 FOR YOU` (`monument`, `#FFFFFF`, crimson box + `stretch` at `165f`). Sub-beat B (`285f`): `While bills stay` (`authority`, `#C8E6D9`, `285f`) / `TIGHT NOW` (`monument`, `#FFFFFF`, crimson box + `slam` at `446f`).
- **TRANSITION OUT:** `epiphany_flash` (`10f`) inside `f2648–f2658` (`[▮▮]`).
- **SOUND DESIGN:** `thock` at `37.76s`, `error_buzz` at `40.80s`, `shimmer_swipe` transition at `44.13s`.

### Scene 07 — The Super Simple Cheat Code (`f2658 – f2796`, `138f`)
- **NARRATIVE BEAT:** THE REVELATION | **LUMINANCE:** `dark` (`#080808`) | **ACCENT:** `#00E5FF` (`darkCyan`)
- **COMPOSITION & KIT:** `pure_svg` (`CheatCodeKeyProp`: glowing electric cyan key & upward unlock arrow). `cameraMotion: "slow_push"`.
- **TYPOGRAPHY:** `THE FIX:` (`monument`, `#00E5FF`, `0f`) / `CHEAT CODE` (`monument`, `#FFFFFF`, `#00E5FF` accent + `slam` at `96f`).
- **TRANSITION OUT:** `diagonal_slice` (`12f`) inside `f2784–f2796` (`[▮▮]`).
- **SOUND DESIGN:** `confirm` at `45.30s`, `paper` transition at `46.40s`.

### Scene 08 — Five-Minute Form W-4 Update (`f2796 – f2946`, `150f`)
- **NARRATIVE BEAT:** THE ACTION | **LUMINANCE:** `light` (`#EBEBEB`) | **ACCENT:** `#22A06B` (`lightMint`)
- **COMPOSITION & KIT:** `hero_cutout` (real timer/stopwatch or desk pen-and-form asset) + `Scene08FormW4Overlay` (`5 MIN` clock + `FORM W-4` green check card). `cameraMotion: "pan_lr"`.
- **TYPOGRAPHY:** `5 MINUTES` (`monument`, `#22A06B`, `0f`) / `Update Form W-4` (`authority`, `#191919`, `42f`).
- **TRANSITION OUT:** `z_tumble` (`12f`) inside `f2934–f2946` (`[▮▮]`).
- **SOUND DESIGN:** `terminal` at `47.32s`, `whoosh` transition at `48.90s`.

### Scene 09 — Keep Your Extra Cash Growing All Year (`f2946 – f3600`, `654f`)
- **NARRATIVE BEAT:** THE RESOLUTION | **LUMINANCE:** `dark` (`#080808`) | **ACCENT:** `#38E1E5` (`darkResolutionCyan`) + `#FFF0BD`
- **COMPOSITION & KIT:** `pure_svg` (`YourGrowingBankProp`: exact-match gauge snapping green -> `+$280/MO` USD coins sprouting baby coins inside YOUR glowing piggy bank + compliant `22px` educational disclaimer inside Action Box `Y <= 1265`). `cameraMotion: "slow_pull"`.
- **TYPOGRAPHY:** Sub-beat A (`0f`): `EXACT TAX` (`monument`, `#38E1E5`, `0f`) / `Hold only owed` (`authority`, `#B8B8B8`, `45f`). Sub-beat B (`150f`): `KEEP EXTRA` (`monument`, `#FFFFFF`, `#085B3A` box, `150f`) / `In every check` (`authority`, `#FFF0BD`, `200f`). Sub-beat C (`264f`): `YOUR BANK` (`monument`, `#38E1E5`, `264f`) / `BABY DOLLARS` (`monument`, `#FFFFFF`, `#22A06B` box + `slam` at `464f`).
- **TRANSITION OUT:** `resolving_fade` (`45f`) at `f3555–f3600`.
- **SOUND DESIGN:** `spark` at `51.86s`, `odometer` at `54.32s`, `warm_chime` at `56.84s`, `chord_swell` at `58.15s`.

---

## OUTPUT SECTION D: TRANSITION SEQUENCE DIAGRAM
`S01(dark) -[whip_pan_right 10f @ f0477]-> S02(light) -[diagonal_slice 12f @ f0932]-> S03(accent) -[black_hole_iris 10f @ f1432]-> S04(dark) -[floor_dive 12f @ f1780]-> S05(light) -[whip_pan_left 10f @ f2128]-> S06(accent) -[epiphany_flash 10f @ f2648]-> S07(dark) -[diagonal_slice 12f @ f2784]-> S08(light) -[z_tumble 12f @ f2934]-> S09(dark) -[resolving_fade 45f @ f3555]`

---

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST
- **Real-World Assets (`scripts/money_management_part_16_visual_brief.json`):** S02 ceramic piggy bank cutout (`needs_cutout: true`), S05 paycheck/calculator desk masked photo card (`needs_cutout: false`), S08 stopwatch/timer cutout (`needs_cutout: true`) — falling back cleanly to dedicated SVGs if relevance misses.
- **Fonts:** `Inter`, `BodoniModa`, `BebasNeue`, `Yellowtail` (`src/kit/scene/fonts.ts`).
- **Curated Studio SFX (`public/audio/sfx/` via `scripts/sfx_library.py`):** `thock`, `stamp`, `whip`, `pop`, `rotary`, `paper`, `double_bubble`, `error_buzz`, `sub_hit`, `confirm`, `split_flap`, `whoosh`, `shimmer_swipe`, `terminal`, `spark`, `odometer`, `warm_chime`, `chord_swell`.
