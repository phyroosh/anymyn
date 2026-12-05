# ANYMYN Creative Director Blueprint — Part 13: The Buy-Now-Pay-Later Trap
**Series:** Money Management Skills You Need to Know (Part 13)  
**Project Slug:** `money-management-part-13` | **Composition:** `BnplTrap` (`src/bnpl-trap/`)  
**Canvas:** `1080×1920` (9:16 Vertical) @ **60 FPS** | **Duration:** `77.000s` (`4,620 frames`)  
**Audio Master:** `voiceover_gemini_original.mp3` (`75.150s` raw, speech ends `74.720s` / `f4483`) + `2.28s` resolving decay tail  
**Luminance Sequence:** `dark` → `light` → `accent` → `dark` → `light` → `dark` → `light` → `dark` → `light` → `accent` → `dark` (Zero consecutive repeats)

---

## OUTPUT SECTION A: AUDIO ALIGNMENT TABLE & VOCAL SCORE

- **Source:** `videos/money-management-part-13/audio/voiceover_alignment.json` (`openai-whisper-small-word-timestamps`)
- **Total Words:** `184` | **Breath Pauses (`>=200ms`):** `22` | **Emphasis Threshold:** `-20.42 dBFS`

```text
[S][!]Four [P][S][!]payments of [S]$50 [S][!]feels [S][!]harmless, [▮] [S]until [S]four [S][!]harmless [P][S]plans hit your [P][!]bank account in [P]the same [S]week.[~] [▮▮]
[P][!]Buy [!]Now [P][!]Pay [!]Later charges [S][!]zero [S]interest, [▮] so it [S]feels [S][!]free.[~] [▮▮]
[P]But [P]behavioral [S]economists call your [P][S][!]brain's [S]spending [P][S][!]brake [P][S]the [P][S]pain of [P][S]paying.[~] [▮▮]
[!]Handing over [S]$200 [P][S]today [S]hurts.[~] [▮▮] [P][S]Paying $50 [P][S]today [S]numbs [S]75% of [P][!]that [P][S]pain.[~] [▮▮]
Which is [!]why studies show split [S]checkouts [P][S]push shoppers [P]to spend [S]20% more.[~] [▮▮]
[P]Because [S]each [!]click [S]feels [P][S]tiny, [▮▮] [S]63% of [P][S][!]borrowers stack [S]multiple [P][S]plans at once.[~] [▮▮]
[P][!]Buy [S]four [S]$200 [S]items, [▮] [P][!]two weeks [!]apart, [▮] and [P]by week six, [▮] [S][!]four $50 [P][S][!]drafts collide into [S]$200 [S][!]every [P]two weeks, [▮▮] [S][!]$400 [!]a month.[~] [▮▮]
One [S]mistimed [P][S]paycheck [P][S]triggers a [S][!]$35 [P][S]bank [S]overdraft [S]fee, [▮] a 70% [P]penalty on a $50 [P][S][!]bill.[~] [▮▮]
[S][!]Redirect just [S]$200 [!]a month of impulse [S]stacking [S]into [!]an [!]index fund [S]instead.[~] [▮▮]
In over 30 [S]years at [S]8%, [P][S]that quiet habit [P][S]grows [P]to nearly [S]$300,000.[~] [▮▮▮]
[S]Zero [!]interest is not [S]free if it [P]tricks you into spending more.[~] [▮▮] [!]Follow [P][!]the full [P]price rule.[~] [▮▮]
If [!]you [!]would [!]not happily [P]pay [P]the full [P][!]price in cash [P][S]today, [▮▮] [!]never split it into [S]four.[~]
```

| Key Anchor Word | Start–End (s) | Frames @ 60fps | Marker | Semantic Weight | On-Screen? |
|:---|:---|:---|:---|:---:|:---|
| `Four` / `$50` / `harmless` | `0.00–3.38s` | `f0000–f0203` | `[S][!]` | 5 | `$50 × 4` / `feels harmless` |
| `four harmless plans` / `bank` | `4.16–7.32s` | `f0250–f0439` | `[P][!]` | 5 | `4 plans` / `collide` |
| `zero interest` / `free` | `9.50–11.78s` | `f0570–f0707` | `[S][!]` | 5 | `0% interest` / `feels free` |
| `spending brake` / `pain` | `14.48–16.92s` | `f0869–f1015` | `[P][!]` | 5 | `spending` `brake` |
| `$200` / `$50` / `75%` | `18.10–23.62s` | `f1086–f1417` | `[P][!]` | 5 | `$200 hurts` / `$50` `-75% pain` |
| `20% more` | `27.50–28.68s` | `f1650–f1721` | `[S]` | 5 | `+20%` `spending` |
| `63%` / `stack` | `31.60–34.68s` | `f1896–f2081` | `[P][!]` | 5 | `63%` `stack plans` |
| `week six` / `$400 a month` | `38.48–44.74s` | `f2309–f2684` | `[P][!]` | 5 | `$400` `/ month` |
| `$35` / `70% penalty` | `47.38–52.18s` | `f2843–f3131` | `[S][!]` | 5 | `$35` `overdraft` / `70%` `penalty` |
| `$200` / `$300,000` | `53.90–63.30s` | `f3234–f3798` | `[S][!]` | 5 | `$200 / mo` → `$298,072` |
| `full price rule` / `never split` | `68.52–74.72s` | `f4111–f4483` | `[P][!]` | 5 | `THE FULL-PRICE RULE` |

---

## OUTPUT SECTION B: NARRATIVE ARC & EMOTIONAL TIMELINE

1. **S01–S02 (`0.00s–7.70s` | Hook):** Lull of a single `$50` checkout pill shattered by four stacked drafts converging on one checking account week.
2. **S03–S04 (`7.70s–17.27s` | Bridge & Mechanism):** Expose "0% interest" anesthesia — introducing the brain's spending brake ("pain of paying").
3. **S05–S06 (`17.27s–29.05s` | Empirical Friction):** `$200` sting vs `$50` numbness (`-75%` pain) driving `+20%` higher checkout spending.
4. **S07–S09 (`29.05s–52.57s` | Escalation & Overdraft Shock):** `63%` loan stacking → Week 6 collision (`$400/mo`) → `$35` overdraft (`70%` penalty on a `$50` bill).
5. **S10 (`52.57s–63.80s` | Wealth Reversal):** Redirecting `$200/mo` into an index fund builds `$298,072` (`~$300,000`) over 30 years at 8%.
6. **S11 (`63.80s–77.00s` | Resolution):** **The Full-Price Rule** — crisp cash-in-hand standard ending in a 45-frame resolving fade.

---

## OUTPUT SECTION C: CHRONOLOGICAL SHOT-BY-SHOT PRODUCTION STORYBOARD

### Scene 01 — `split-harmless-hook` (`f0000 – f0214`, `214f`, `0.00s – 3.56s`)
- **NARRATIVE BEAT:** THE HOOK (Part 1) | **LUMINANCE:** `dark` (`#080808`) | **ACCENT:** `#22A06B`
- **COMPOSITION & CAMERA:** `slow_push` inside Action Box (`Y: 280–1280px`).
- **KIT / MEDIA SPEC:** `hero_cutout` — Cutout modern shopping smartphone / checkout item (`smartphone shopping app checkout`) with SVG `4 × $50` pill callout (`trigger_frame_offset: 83`).
- **TYPOGRAPHY:** Line 1: `$50` (`authority` 112px `#FFFFFF`, `sceneFrameOffset: 0` Zero-Blank-Frame) + `× 4` (`human` 72px `#B8B8B8`, `sceneFrameOffset: 85`); Line 2: `feels` (`authority` 82px) + `harmless` (`prestige` 92px with `#22A06B` highlight wipe at `f168`).
- **TRANSITION OUT:** `diagonal_slice` (`12f` at `[▮]` pause `f0203–f0224`).
- **SOUND DESIGN:** Soft crisp checkout chime at `f0085` (`$50`), slice transition SFX at `f0204`.

### Scene 02 — `four-plans-collide` (`f0214 – f0462`, `248f`, `3.56s – 7.70s`)
- **NARRATIVE BEAT:** THE HOOK (Collision) | **LUMINANCE:** `light` (`#EBEBEB`) | **ACCENT:** `#D32F2F`
- **COMPOSITION & CAMERA:** `pan_lr` | **KIT / MEDIA SPEC:** `pure_svg` — Four crisp `$50` draft blocks sliding on converging rails into a single 7-day calendar slot labeled `SAME WEEK` with crimson warning ring.
- **TYPOGRAPHY:** Line 1: `4` `plans` (`authority` 86px `#191919`, `sceneFrameOffset: 0`); Line 2: `collide` (`prestige` 96px, `#D32F2F` highlight wipe at `f115`).
- **TRANSITION OUT:** `black_hole_iris` (`10f` at `[▮▮]` pause `f0439–f0486`).
- **SOUND DESIGN:** 4 rapid rhythmic ticks (`f0036, f0060, f0084, f0108`), heavy bass impact at `f0115` (`hit`), iris whoosh at `f0238`.

### Scene 03 — `zero-interest-illusion` (`f0462 – f0728`, `266f`, `7.70s – 12.13s`)
- **NARRATIVE BEAT:** THE BRIDGE | **LUMINANCE:** `accent` (`#085B3A`) | **ACCENT:** `#22A06B`
- **COMPOSITION & CAMERA:** `slow_push` | **KIT / MEDIA SPEC:** `masked_card` (`diagonal_wipe`) — Real photo (`person holding credit card smartphone shopping online`) framed in clean editorial card + `0% APR` callout.
- **TYPOGRAPHY:** Line 1: `0%` (`authority` 108px `#FFFFFF`, `sceneFrameOffset: 0`) + `interest` (`prestige` 84px, `sceneFrameOffset: 134`); Line 2: `feels` (`human` 72px) + `free` (`authority` 90px, `#22A06B` highlight wipe at `f219`).
- **TRANSITION OUT:** `whip_pan_right` (`10f` at `[▮▮]` pause `f0707–f0748`).
- **SOUND DESIGN:** Smooth UI shimmer at `f0108` (`zero`), whip pan at `f0256`.

### Scene 04 — `pain-of-paying-brake` (`f0728 – f1036`, `308f`, `12.13s – 17.27s`)
- **NARRATIVE BEAT:** THE TENSION (Mechanism) | **LUMINANCE:** `dark` (`#080808`) | **ACCENT:** `#D32F2F`
- **COMPOSITION & CAMERA:** `pan_rl` | **KIT / MEDIA SPEC:** `pure_svg` — Precision brass & obsidian mechanical brake caliper clamping a spinning spend wheel, visualizing `PAIN OF PAYING`.
- **TYPOGRAPHY:** Line 1: `spending` (`authority` 86px `#FFFFFF`, `sceneFrameOffset: 0`); Line 2: `brake` (`prestige` 98px, `#D32F2F` highlight wipe at `f168`).
- **TRANSITION OUT:** `floor_dive` (`12f` at `[▮▮]` pause `f1015–f1056`).
- **SOUND DESIGN:** Metallic brake clamp at `f0170` (`brake`), floor dive whoosh at `f0296`.

### Scene 05 — `seventy-five-numbed` (`f1036 – f1434`, `398f`, `17.27s – 23.90s`)
- **NARRATIVE BEAT:** THE TENSION (Anesthesia) | **LUMINANCE:** `light` (`#EBEBEB`) | **ACCENT:** `#D32F2F`
- **COMPOSITION & CAMERA:** `slow_push` | **KIT / MEDIA SPEC:** `hero_cutout` (`tilt_settle`) — Cutout stack of US `$100` dollar bills (`hundred dollar bills cash stack`) paired with SVG pain gauge dropping from `100%` (`$200`) to `25%` (`$50` / `-75% PAIN`).
- **TYPOGRAPHY:** `exitFrameOffset: 164`. First: `$200` (`authority` 108px) + `hurts` (`prestige` 88px); Second (`f164+`): `$50` (`authority` 104px) + `-75%` `pain` (`#D32F2F` highlight wipe at `f293`).
- **TRANSITION OUT:** `diagonal_slice` (`12f` at `[▮▮]` pause `f1417–f1451`).
- **SOUND DESIGN:** Crisp bill snap at `f0050`, needle drop at `f0293`, slice at `f0386`.

### Scene 06 — `twenty-percent-overspend` (`f1434 – f1743`, `309f`, `23.90s – 29.05s`)
- **NARRATIVE BEAT:** THE TENSION (Empirical Proof) | **LUMINANCE:** `dark` (`#080808`) | **ACCENT:** `#D32F2F`
- **COMPOSITION & CAMERA:** `pan_lr` | **KIT / MEDIA SPEC:** `masked_card` (`split_curtain`) — Real retail shopping bags photo (`shopping bags boutique retail`) + `+20% SPEND` NBER/HBS callout (`trigger_frame_offset: 214`).
- **TYPOGRAPHY:** Line 1: `split` `checkouts` (`authority` 78px `#FFFFFF`, `sceneFrameOffset: 0`); Line 2: `+20%` (`prestige` 104px, `#D32F2F` highlight wipe at `f214`) + `more` (`human` 74px).
- **TRANSITION OUT:** `whip_pan_left` (`10f` at `[▮▮]` pause `f1721–f1765`).
- **SOUND DESIGN:** Register ding at `f0214`, whip pan at `f0299`.

### Scene 07 — `sixty-three-stacking` (`f1743 – f2099`, `356f`, `29.05s – 34.98s`)
- **NARRATIVE BEAT:** THE ESCALATION | **LUMINANCE:** `light` (`#EBEBEB`) | **ACCENT:** `#D32F2F`
- **COMPOSITION & CAMERA:** `slow_push` | **KIT / MEDIA SPEC:** `pure_svg` — Sculptural `63%` crimson ring gauge + 4 staggered glowing checkout cards stacking tightly (`CFPB`).
- **TYPOGRAPHY:** Line 1: `63%` (`prestige` 114px `#191919`, `sceneFrameOffset: 0`) + `of borrowers` (`human` 64px); Line 2: `stack` (`authority` 90px `#FFFFFF`, `#D32F2F` highlight wipe at `f237`) + `plans` (`authority` 82px).
- **TRANSITION OUT:** `floor_dive` (`12f` at `[▮▮]` pause `f2081–f2117`).
- **SOUND DESIGN:** Soft click at `f0066`, card stack snaps (`f0237`, `f0260`, `f0284`), dive at `f0344`.

### Scene 08 — `week-six-collision` (`f2099 – f2703`, `604f`, `34.98s – 45.05s`)
- **NARRATIVE BEAT:** THE COLLISION MATH | **LUMINANCE:** `dark` (`#080808`) | **ACCENT:** `#D32F2F`
- **COMPOSITION & CAMERA:** `slow_push` | **KIT / MEDIA SPEC:** `pure_svg` — 4-lane bi-weekly calendar timeline (`W0 $50` → `W2 $100` → `W4 $150` → `W6 $200` every 2 wks) converging into `$400 / MO` collision wall.
- **TYPOGRAPHY:** `exitFrameOffset: 240`. First: `4 × $200` / `2 weeks apart`; Second (`f240+`): `week six:` / `$400` `/ month` (`#D32F2F` highlight wipe at `f526`).
- **TRANSITION OUT:** `epiphany_flash` (`10f` at `[▮▮]` pause `f2684–f2722`).
- **SOUND DESIGN:** Rhythmic calendar ticks (`W0, W2, W4, W6`), heavy sub-impact at `f0526` (`$400 a month`), flash at `f0594`.

### Scene 09 — `overdraft-penalty-shock` (`f2703 – f3154`, `451f`, `45.05s – 52.57s`)
- **NARRATIVE BEAT:** THE OVERDRAFT SHOCK | **LUMINANCE:** `light` (`#EBEBEB`) | **ACCENT:** `#D32F2F`
- **COMPOSITION & CAMERA:** `pan_rl` | **KIT / MEDIA SPEC:** `hero_cutout` (`spring_pop`) — Cutout debit card (`black debit credit card studio`) + SVG checking balance dipping `<$0` with crimson `$35 FEE` (`70% PENALTY` on `$50` bill).
- **TYPOGRAPHY:** Line 1: `$35` (`authority` 108px `#191919`, `sceneFrameOffset: 0`) + `overdraft` (`prestige` 82px); Line 2: `70%` (`prestige` 100px, `#D32F2F` highlight wipe at `f284`) + `penalty` (`authority` 78px).
- **TRANSITION OUT:** `whip_pan_right` (`10f` at `[▮▮]` pause `f3131–f3178`).
- **SOUND DESIGN:** Alert chime + red stamp thud at `f0140` (`$35`), whip pan at `f0441`.

### Scene 10 — `index-fund-reversal` (`f3154 – f3828`, `674f`, `52.57s – 63.80s`)
- **NARRATIVE BEAT:** THE WEALTH REVERSAL (CLIMAX) | **LUMINANCE:** `accent` (`#085B3A`) | **ACCENT:** `#22A06B`
- **COMPOSITION & CAMERA:** `slow_push` | **KIT / MEDIA SPEC:** `pure_svg` — Deep Emerald compounding curve & milestone pillars (`Yr 5 $14.7K` → `Yr 15 $69.2K` → `Yr 30 $298,072`) powered by `$200 / mo`.
- **TYPOGRAPHY:** `exitFrameOffset: 300`. First: `redirect` / `$200` `/ mo` (`#22A06B` highlight); Second (`f300+`): `30 years @ 8%` / `~$300,000` (`$298,072` verified).
- **TRANSITION OUT:** `z_tumble` (`12f` at `[▮▮▮]` pause `f3798–f3858`).
- **SOUND DESIGN:** Warm ascending shimmer at `f0238` (`index fund`), triumphant chime at `f0546` (`$300,000`), tumble at `f0662`.

### Scene 11 — `full-price-rule` (`f3828 – f4620`, `792f`, `63.80s – 77.00s`)
- **NARRATIVE BEAT:** THE RESOLUTION | **LUMINANCE:** `dark` (`#080808`) | **ACCENT:** `#38E1E5`
- **COMPOSITION & CAMERA:** `slow_pull` | **KIT / MEDIA SPEC:** `masked_card` (`editorial_arch`) — Real photo of US cash in hand/wallet (`person holding cash wallet dollar bills`) + `#38E1E5` sculptural **FULL-PRICE RULE** seal + compliant `24px` educational disclaimer.
- **TYPOGRAPHY:** `exitFrameOffset: 250`. First: `0%` `is not free`; Second (`f250+`): `THE FULL-PRICE` (`monument` 72px `#38E1E5`) / `RULE` (`prestige` 102px `#FFFFFF`).
- **TRANSITION OUT:** `resolving_fade` (`45f` at `f4575–f4620`).
- **SOUND DESIGN:** Vault lock chime at `f0281` (`full price rule`), warm airy reverb tail (`f4465–f4600`) fading cleanly to silence.

---

## OUTPUT SECTION D: TRANSITION SEQUENCE DIAGRAM

```text
[S01: DARK]   --diagonal_slice (12f @ f0208)-->  [S02: LIGHT]
[S02: LIGHT]  --black_hole_iris (10f @ f0457)--> [S03: ACCENT]
[S03: ACCENT] --whip_pan_right (10f @ f0723)-->  [S04: DARK]
[S04: DARK]   --floor_dive (12f @ f1030)-->      [S05: LIGHT]
[S05: LIGHT]  --diagonal_slice (12f @ f1428)-->  [S06: DARK]
[S06: DARK]   --whip_pan_left (10f @ f1738)-->   [S07: LIGHT]
[S07: LIGHT]  --floor_dive (12f @ f2093)-->      [S08: DARK]
[S08: DARK]   --epiphany_flash (10f @ f2698)-->  [S09: LIGHT]
[S09: LIGHT]  --whip_pan_right (10f @ f3149)-->  [S10: ACCENT]
[S10: ACCENT] --z_tumble (12f @ f3822)-->        [S11: DARK]
[S11: DARK]   --resolving_fade (45f @ f4575)-->  [END: 4,620f]
```

---

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST
- **Real-World Cutouts & Photos (`scripts/bnpl_trap_visual_brief.json`):**
  - `S01`: Smartphone online shopping checkout cutout (`needs_cutout: true`, `allow_ai_fallback: true`)
  - `S03`: Person holding credit card / smartphone online shopping (`masked_card`, `allow_ai_fallback: true`)
  - `S05`: Stack of US `$100` dollar bills (`needs_cutout: true`, `allow_ai_fallback: true`)
  - `S06`: Retail shopping bags photo (`masked_card`, `allow_ai_fallback: true`)
  - `S09`: Matte black bank debit card cutout (`needs_cutout: true`, `allow_ai_fallback: true`)
  - `S11`: Person holding cash / US dollar bills in wallet (`masked_card`, `allow_ai_fallback: true`)
- **Pure SVG / Hybrid Midground Components:** `src/bnpl-trap/components/PureSceneProps.tsx` & `HybridAssetOverlays.tsx`
- **Audio Engine:** `scripts/build_bnpl_trap_audio.py` (`smart_mix_stems`, `-13.5 LUFS`, True Peak `<= -0.5 dBFS`)
