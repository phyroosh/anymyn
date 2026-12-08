# Creative Director Visual Editing Blueprint (Phase 0–5)
## Learn Money Like a Baby — Part 2: How Banks Actually Work (`learn-money-part-2`)

**Channel:** ANYMYN Finance (`anymyn-finance`)  
**Voiceover Master:** `videos/learn-money-part-2/audio/voiceover_gemini_original.mp3` (`49.300s`, `2,958f` @ 60 FPS, `en-us-koda`)  
**Total Composition:** `50.800s` (`3,048 frames` @ 60 FPS — includes `1.93s` resolving tail decay from speech end `48.86s`)  
**Design Engine:** Luminance Pendulum (`dark` / `light` / `accent` `#085B3A`) · 4-Typeface Engine · Optical Transitions · Hybrid `src/kit/` + `scripts/media/`

---

## OUTPUT SECTION A: AUDIO ALIGNMENT TABLE & VOCAL SCORE

- **Source:** `videos/learn-money-part-2/audio/voiceover_alignment.json` & `vocal_score.md` (`openai-whisper-small`, `156` words, `22` breath pauses `>=200ms`, emphasis threshold `-21.26 dBFS`).
- **Perceptual Sync Rule:** Text spans lead vocal onset by `1–2 frames` (`16–33ms`). Transitions execute strictly inside `[▮]` pauses.

```text
[P][!]Drop [!]100 [P][!]bucks into a [P]bank.[~] [▮]
[P][!]Think [!]it just sits in a locked [P]box?[~] [▮▮] (f0181-f0210 -> S01->S02 @ f0196)
[S]Nope, [▮▮] most [!]of [!]it [S]sneaks [S]straight out [P]the [P]back [P]door.[~] [▮▮] (f0384-f0426 -> S02->S03 @ f0405)
[P][!]The [P][!]bank [!]leaves just 10 [P][!]bucks on [P]the shelf.[~] [▮]
[P]Then it hands [S]90 [P]to a [!]neighbor for a lemonade stand.[~] [▮▮] (f0713-f0755 -> S03->S04 @ f0734)
Wait, [▮▮] isn't [P]that [S]your cash?[~] [▮▮]
Yep, [▮] and here's [!]how [P][!]the [P]bank [P]gets rich from it.[~] [▮▮] (f1042-f1080 -> S04->S05 @ f1061)
[!]Your [!]neighbor [P][S]pays [P][!]the [P]bank [P]back, [▮] [P]plus [S]11 extra [P]bucks just for [P][!]borrowing it.[~] [▮▮] (f1318-f1342 -> S05->S06 @ f1330)
[P][!]Then [P]the [P][!]bank [P]turns around and hands [S][!]you [▮▮] about [S]40 cents as a [P]thank you.[~] [▮▮] (f1612-f1645 -> S06->S07 @ f1628)
Wild, right?[~] Wait, [▮▮▮] what if [!]everybody [P]knocks at once and wants [P]their cash right now?[~] [▮▮]
[!]Uh-oh, [▮▮] [P]there's only 10 [P][!]bucks left on [P]the [!]shelf.[~] [▮▮] (f2123-f2167 -> S07->S08 @ f2145)
[P][!]Good [P][!]thing [S][!]real [P][!]banks have a [P]giant [P]government safety [S]shield watching your money.[~] [▮▮] (f2353-f2398 -> S08->S09 @ f2375)
[!]So [!]here's [P]the [P]pocket rule.[~] [▮▮] A [P][!]bank [S][!]isn't a [P]dusty [P]treasure chest.[~] [▮]
It's a lending machine [P]that [P][S]keeps [P]the [P]big slice, [▮▮] [!]unless [S][!]you [P]pick a [P]bank [P]that shares [S]way more.[~]
```

| Anchor Word | Start–End (s) | Frames @ 60fps | Markers | Weight (1–5) | On-Screen Treatment |
|:---|:---|:---|:---|:---:|:---|
| `$100` / `box?` | `0.14s – 3.02s` | `f0008 – f0181` | `[!][P][~]` | 5 | `$100` (`#22A06B`) -> `LOCKED BOX?` crimson `slam` (`f0160`) |
| `Nope` / `back door` | `3.50s – 6.40s` | `f0210 – f0384` | `[S][P][~]` | 5 | `NOPE!` crimson `slam` (`f0208`) -> `sneaks` (`stretch`) -> `BACK DOOR` |
| `10 bucks` / `lemonade stand` | `8.00s – 11.88s` | `f0480 – f0713` | `[P][!][S]` | 5 | `$10` shelf + `$90` (`f0594`) -> `LEMONADE STAND` (`slam` `f0677`) |
| `your cash?` / `gets rich` | `13.70s – 17.00s` | `f0822 – f1020` | `[S][!][P]` | 4 | `YOUR` (`stretch`) -> `GETS RICH` gold/mint `slam` (`f1008`) |
| `11 extra bucks` | `19.88s – 21.04s` | `f1193 – f1262` | `[S][P]` | 5 | `+$11` crimson/mint box + `hinge_3d` (`f1191`) |
| `40 cents` | `25.24s – 26.18s` | `f1514 – f1571` | `[S]` | 5 | `40¢` crimson highlight + `slam` (`f1512`) |
| `knocks` / `only 10` | `29.90s – 34.42s` | `f1794 – f2065` | `[P][!]` | 5 | `KNOCKS` (`tremble`) -> `ONLY $10` (`shatter` `f2039`) |
| `safety shield` | `37.88s – 38.58s` | `f2273 – f2315` | `[S]` | 5 | `SAFETY SHIELD` emerald box + `slam` (`f2271`) |
| `shares way more` | `47.88s – 48.86s` | `f2873 – f2932` | `[S][~]` | 5 | `SHARES MORE` cyan/gold glow + `stretch` (`f2871`) |

---

## OUTPUT SECTION B: NARRATIVE ARC & EMOTIONAL TIMELINE

1. **S01 (`0.00–3.27s`, `dark`) — THE HOOK:** Drop `$100` in a bank—does it sit in a locked box?
2. **S02 (`3.27–6.75s`, `light`) — THE BRIDGE:** Nope! Most of it sneaks straight out the back door.
3. **S03 (`6.75–12.23s`, `accent`) — THE REVEAL:** `$10` stays on the shelf while `$90` goes to a neighbor's lemonade stand.
4. **S04 (`12.23–17.68s`, `dark`) — THE PIVOT:** *"Isn't that YOUR cash?"* Yep—and here's how the bank gets rich from it.
5. **S05 (`17.68–22.17s`, `light`) — THE CLIMB:** Neighbor pays back `$90` PLUS `$11` extra just for borrowing it.
6. **S06 (`22.17–27.13s`, `accent`) — THE SCALE SHOCK:** Bank pockets the `$11` and hands YOU just `40¢` as a thank-you.
7. **S07 (`27.13–35.75s`, `dark`) — THE TENSION:** Everybody knocks at once—uh-oh, only `$10` is left on the shelf!
8. **S08 (`35.75–39.58s`, `light`) — THE SHIELD:** Government safety shield (`FDIC $250K`) protects real banks.
9. **S09 (`39.58–50.80s`, `dark`) — THE RESOLUTION:** Pocket Rule: *"A bank isn't a dusty treasure chest—it's a lending machine that keeps the big slice unless you pick one that shares way more."*

---

## OUTPUT SECTION C: CHRONOLOGICAL SHOT-BY-SHOT PRODUCTION STORYBOARD

### SCENE 01 — `s01_locked_box_hook`
- **TIMELINE:** `f0000 – f0196` (`0.00s – 3.27s`, `196f`) | *"Drop 100 bucks into a bank. Think it just sits in a locked box?"*
- **BEAT & LUMINANCE:** **THE HOOK** · `dark` (`#080808`)
- **COMPOSITION & CAMERA:** `slow_push` + `punch_in` impulse at `localFrame 162`. Hero Zone `Y:300–760`, Type Zone `Y:820–1240`.
- **KIT / MEDIA SPEC:** `hero_cutout` (crisp US `$100` bill cutout `needs_cutout: true`) + SVG gleaming steel vault lockbox underneath + callout `"$100 DEPOSIT"` (`trigger_frame_offset: 8`, `#22A06B`).
- **TYPOGRAPHY STACK:** Line 1 `Drop` (`authority`, `f0`, `#FFFFFF`) `$100` (`monument`, `f6`, `#22A06B`) `in a bank.` (`authority`, `f47`, `#B8B8B8`); Line 2 `Locked` (`authority`, `f149`, `#FFFFFF`) `box?` (`prestige`, `f160`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "slam"`, `emphasisTier: "peak"`).
- **MOTION (Zero-Blank-Frame):** At `localFrame=0`, `$100` bill + vault box (`opacity >= 0.85`) and `"Drop"` (`opacity: 1`) are immediately visible.
- **TRANSITION OUT:** `whip_pan_right` (`10f`) in pause `f0181 – f0210`.
- **SOUND DESIGN:** `f0002` crisp bill snap (`-19 dBFS`), `f0162` metallic lock clank (`-18 dBFS`), `f0191` whip whoosh (`-9 dBFS`).

### SCENE 02 — `s02_sneaks_back_door`
- **TIMELINE:** `f0196 – f0405` (`3.27s – 6.75s`, `209f`) | *"Nope, most of it sneaks straight out the back door."*
- **BEAT & LUMINANCE:** **THE BRIDGE** · `light` (`#EBEBEB`)
- **COMPOSITION & CAMERA:** `pan_lr` + `impact_jolt` at `localFrame 14` (`f0210`).
- **KIT / MEDIA SPEC:** `pure_svg` — Vault front closed on left while green sneaky **BACK DOOR** swings open on right with `$10` bills tiptoeing out on dotted emerald footsteps.
- **TYPOGRAPHY STACK:** Line 1 `NOPE!` (`monument`, `f0`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "slam"`, `emphasisTier: "peak"`) `It` (`authority`, `f82`, `#525252`) `sneaks` (`prestige`, `f95`, `#191919`, `kinetic: "stretch"`, `wordEndFrameOffset: 115`); Line 2 `out the` (`authority`, `f138`, `#525252`) `back door.` (`authority`, `f161`, `#D32F2F`).
- **MOTION (Zero-Blank-Frame):** Vault back door + `"NOPE!"` visible at `localFrame=0`.
- **TRANSITION OUT:** `diagonal_slice` (`12f`) in pause `f0384 – f0426`.
- **SOUND DESIGN:** `f0210` (`local 14`) door creak pop (`-18 dBFS`), `f0399` slice whoosh (`-9 dBFS`).

### SCENE 03 — `s03_shelf_and_lemonade_stand`
- **TIMELINE:** `f0405 – f0734` (`6.75s – 12.23s`, `329f`) | *"The bank leaves just 10 bucks on the shelf. Then it hands 90 to a neighbor for a lemonade stand."*
- **BEAT & LUMINANCE:** **THE REVEAL** · `accent` (`#085B3A`)
- **COMPOSITION & CAMERA:** `float_rise` + `punch_in` at `localFrame 274` (`f0679`).
- **KIT / MEDIA SPEC:** `hero_cutout` (**bright sunny wooden lemonade stand cutout** `needs_cutout: true`) + SVG vault shelf (`$10` small stack) + callout `"$90 LENT OUT"` (`trigger_frame_offset: 189`, `#FFF0BD`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..150`): `Only` (`f0`, `#C8E6D9`) `$10` (`f73`, `#FFF0BD`, `monument`) `on shelf.` (`f110`, `#FFFFFF`); Sub-beat B (`150..329`): `$90` (`f187`, `#FFF0BD`, `monument`) `goes to a` (`f215`, `#C8E6D9`) / `LEMONADE STAND` (`f272`, `#085B3A`, `highlightBoxColor: #FFF0BD`, `kinetic: "slam"`, `emphasisTier: "peak"`).
- **MOTION (Zero-Blank-Frame):** Lemonade stand + `$10` shelf + `"Only"` visible at `localFrame=0`.
- **TRANSITION OUT:** `floor_dive` (`12f`) in pause `f0713 – f0755`.
- **SOUND DESIGN:** `f0480` (`local 75`) coin clink (`-19 dBFS`), `f0594` (`local 189`) cash swoosh (`-18 dBFS`), `f0728` dive whoosh (`-9 dBFS`).

### SCENE 04 — `s04_gets_rich_from_it`
- **TIMELINE:** `f0734 – f1061` (`12.23s – 17.68s`, `327f`) | *"Wait, isn't that your cash? Yep, and here's how the bank gets rich from it."*
- **BEAT & LUMINANCE:** **THE PIVOT** · `dark` (`#080808`)
- **COMPOSITION & CAMERA:** `slow_push` + `punch_in` at `localFrame 276` (`f1010`).
- **KIT / MEDIA SPEC:** `pure_svg` — Glowing money-loop gear turning `"YOUR $100"` into a high-speed bank profit conveyor belt.
- **TYPOGRAPHY STACK:** Sub-beat A (`0..160`): `Isn't that` (`f0`, `#B8B8B8`) `YOUR` (`f86`, `#00E5FF`, `prestige`, `kinetic: "stretch"`, `wordEndFrameOffset: 112`) `cash?` (`f112`, `#FFFFFF`); Sub-beat B (`160..327`): `Yep —` (`f171`, `#22A06B`) `bank` (`f250`, `#FFFFFF`) / `GETS RICH` (`f274`, `#080808`, `highlightBoxColor: #22A06B`, `kinetic: "slam"`, `emphasisTier: "peak"`).
- **MOTION (Zero-Blank-Frame):** Rotating gear + `"Isn't that"` visible at `localFrame=0`.
- **TRANSITION OUT:** `whip_pan_left` (`10f`) in pause `f1042 – f1080`.
- **SOUND DESIGN:** `f0846` (`local 112`) question chime (`-19 dBFS`), `f1010` (`local 276`) cash-register pop (`-18 dBFS`), `f1056` whip pan (`-9 dBFS`).

### SCENE 05 — `s05_eleven_extra_bucks`
- **TIMELINE:** `f1061 – f1330` (`17.68s – 22.17s`, `269f`) | *"Your neighbor pays the bank back, plus 11 extra bucks just for borrowing it."*
- **BEAT & LUMINANCE:** **THE CLIMB** · `light` (`#EBEBEB`)
- **COMPOSITION & CAMERA:** `gentle_pullback` + `impact_jolt` at `localFrame 132` (`f1193`).
- **KIT / MEDIA SPEC:** `hero_cutout` (crisp stack of US dollar bills cutout `needs_cutout: true`) + SVG rising `+11` emerald profit bars + callout `"+$11 RENT FEE"` (`trigger_frame_offset: 132`, `#22A06B`).
- **TYPOGRAPHY STACK:** Line 1 `Pays back` (`f0`, `#525252`) `+` (`f114`, `#22A06B`, `human`); Line 2 `+$11` (`f130`, `#FFFFFF`, `highlightBoxColor: #22A06B`, `kinetic: "hinge_3d"`, `emphasisTier: "peak"`, `monument`) `extra.` (`f156`, `#191919`).
- **MOTION (Zero-Blank-Frame):** Dollar bill stack + `"Pays back"` visible at `localFrame=0`.
- **TRANSITION OUT:** `black_hole_iris` (`10f`) in pause `f1318 – f1342`.
- **SOUND DESIGN:** `f1193` (`local 132`) bright stack thud (`-18 dBFS`), `f1325` iris thud (`-9 dBFS`).

### SCENE 06 — `s06_forty_cents_crumb`
- **TIMELINE:** `f1330 – f1628` (`22.17s – 27.13s`, `298f`) | *"Then the bank turns around and hands you about 40 cents as a thank you."*
- **BEAT & LUMINANCE:** **THE SCALE SHOCK** · `accent` (`#085B3A`)
- **COMPOSITION & CAMERA:** `pan_rl` + `tilt_kick` at `localFrame 184` (`f1514`).
- **KIT / MEDIA SPEC:** `pure_svg` — Giant emerald `$11` profit tower towering on the left end of a brass beam scale vs. one tiny lonely `40¢` copper/silver coin on the right!
- **TYPOGRAPHY STACK:** Sub-beat A (`0..155`): `And hands` (`f0`, `#C8E6D9`) `YOU` (`f116`, `#FFF0BD`, `prestige`, `kinetic: "stretch"`, `wordEndFrameOffset: 141`) `back...` (`f141`, `#FFFFFF`); Sub-beat B (`155..298`): `Just` (`f169`, `#C8E6D9`) `40¢` (`f182`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "slam"`, `emphasisTier: "peak"`, `monument`).
- **MOTION (Zero-Blank-Frame):** Scale + `$11` stack + `"And hands"` visible at `localFrame=0`.
- **TRANSITION OUT:** `epiphany_flash` (`10f`) in pause `f1612 – f1645`.
- **SOUND DESIGN:** `f1514` (`local 184`) tiny coin plink (`-18 dBFS`), `f1623` flash whoosh (`-9 dBFS`).

### SCENE 07 — `s07_everybody_knocks_bank_run`
- **TIMELINE:** `f1628 – f2145` (`27.13s – 35.75s`, `517f`) | *"Wild, right? Wait, what if everybody knocks at once and wants their cash right now? Uh-oh, there's only 10 bucks left on the shelf."*
- **BEAT & LUMINANCE:** **THE TENSION** · `dark` (`#080808`)
- **COMPOSITION & CAMERA:** `slow_push` + `shake` (`localFrame 166` -> `f1794` `"knocks"`) + `impact_jolt` (`localFrame 413` -> `f2041` `"10"`).
- **KIT / MEDIA SPEC:** `pure_svg` — Bank vault door rattling under crimson shockwaves from multiple knocking silhouettes while a tiny `$10` bill flashes alone on an otherwise empty shelf.
- **TYPOGRAPHY STACK:** Sub-beat A (`0..115`): `Wild,` (`f0`, `#FFFFFF`) `right?` (`f48`, `#B8B8B8`); Sub-beat B (`115..335`): `Everybody` (`f145`, `#FFFFFF`) `KNOCKS` (`f164`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "tremble"`, `emphasisTier: "peak"`) / `at once?` (`f190`, `#B8B8B8`); Sub-beat C (`335..517`): `Uh-oh!` (`f345`, `#FFF0BD`, `prestige`) / `ONLY $10` (`f411`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "shatter"`, `emphasisTier: "peak"`, `monument`) `left!` (`f450`, `#B8B8B8`).
- **MOTION (Zero-Blank-Frame):** Vault door + `"Wild,"` visible at `localFrame=0`.
- **TRANSITION OUT:** `whip_pan_right` (`10f`) in pause `f2123 – f2167`.
- **SOUND DESIGN:** `f1794` (`local 166`) triple door knocks (`-18 dBFS`), `f1975` (`local 347`) alert tone (`-19 dBFS`), `f2041` (`local 413`) shelf rattle (`-18 dBFS`), `f2140` whip pan (`-9 dBFS`).

### SCENE 08 — `s08_government_safety_shield`
- **TIMELINE:** `f2145 – f2375` (`35.75s – 39.58s`, `230f`) | *"Good thing real banks have a giant government safety shield watching your money."*
- **BEAT & LUMINANCE:** **THE SHIELD** · `light` (`#EBEBEB`)
- **COMPOSITION & CAMERA:** `gentle_pullback` + `punch_in` at `localFrame 145` (`f2290`).
- **KIT / MEDIA SPEC:** `masked_card` (grand classic American bank building facade `needs_cutout: false`) + SVG glowing emerald **FDIC `$250K` SAFETY SHIELD** crest snapping over the entrance + callout `"FDIC $250K SHIELD"` (`trigger_frame_offset: 145`, `#085B3A`).
- **TYPOGRAPHY STACK:** Line 1 `Real banks` (`f0`, `#191919`) `have a` (`f75`, `#525252`); Line 2 `SAFETY` (`f126`, `#FFFFFF`, `highlightBoxColor: #085B3A`, `kinetic: "slam"`, `emphasisTier: "peak"`, `monument`) `SHIELD.` (`f143`, `#085B3A`, `monument`).
- **MOTION (Zero-Blank-Frame):** Bank building card (`iris_circle` partial-open at `f0`) + `"Real banks"` visible at `localFrame=0`.
- **TRANSITION OUT:** `z_tumble` (`12f`) in pause `f2353 – f2398`.
- **SOUND DESIGN:** `f2290` (`local 145`) heroic shield lock chime (`-18 dBFS`), `f2369` tumble whoosh (`-9 dBFS`).

### SCENE 09 — `s09_lending_machine_pocket_rule`
- **TIMELINE:** `f2375 – f3048` (`39.58s – 50.80s`, `673f`) | *"So here's the pocket rule. A bank isn't a dusty treasure chest. It's a lending machine that keeps the big slice, unless you pick a bank that shares way more."*
- **BEAT & LUMINANCE:** **THE RESOLUTION** · `dark` (`#080808`)
- **COMPOSITION & CAMERA:** `slow_push` + `punch_in` at `localFrame 498` (`f2873`).
- **KIT / MEDIA SPEC:** `pure_svg` — Dusty locked treasure chest dimming into a crisp glowing emerald/cyan **Lending Gear + Cookie Slice Split** (`0.4% vs 4.0%` visual bar comparison) + compliant `24px` educational disclaimer inside lower action box (`Y: 1210px`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..115`): `POCKET RULE` (`f21`, `#38E1E5`, `monument`); Sub-beat B (`115..240`): `Not a` (`f121`, `#B8B8B8`) `treasure chest.` (`f171`, `#FFF0BD`, `prestige`); Sub-beat C (`240..405`): `LENDING` (`f259`, `#FFFFFF`, `monument`) `MACHINE` (`f281`, `#080808`, `highlightBoxColor: #22A06B`, `kinetic: "slam"`, `emphasisTier: "peak"`); Sub-beat D (`405..673`): `Pick one that` (`f417`, `#B8B8B8`) / `SHARES MORE` (`f496`, `#080808`, `highlightBoxColor: #38E1E5`, `kinetic: "stretch"`, `wordEndFrameOffset: 540`, `monument`).
- **MOTION (Zero-Blank-Frame):** Treasure chest + `"Pocket"`/`"POCKET RULE"` visible at `localFrame=0`.
- **TRANSITION OUT:** `resolving_fade` (`45f`) at end of video (`f3003 – f3048`).
- **SOUND DESIGN:** `f2398` (`local 23`) soft pocket chime (`-19 dBFS`), `f2873` (`local 498`) warm resolving chord swell (`-18 dBFS`).

---

## OUTPUT SECTION D: TRANSITION SEQUENCE DIAGRAM

```text
S01 (dark, 0..196f) ──[whip_pan_right 10f @ f181-210]──▶ S02 (light, 196..405f)
──[diagonal_slice 12f @ f384-426]──▶ S03 (accent, 405..734f)
──[floor_dive 12f @ f713-755]──▶ S04 (dark, 734..1061f)
──[whip_pan_left 10f @ f1042-1080]──▶ S05 (light, 1061..1330f)
──[black_hole_iris 10f @ f1318-1342]──▶ S06 (accent, 1330..1628f)
──[epiphany_flash 10f @ f1612-1645]──▶ S07 (dark, 1628..2145f)
──[whip_pan_right 10f @ f2123-2167]──▶ S08 (light, 2145..2375f)
──[z_tumble 12f @ f2353-2398]──▶ S09 (dark, 2375..3048f) ──[resolving_fade 45f]──▶ END
```

---

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST

| Scene | Mode (`src/kit/`) | Asset / Visual Prop | Cutout? | Audio / SFX Highlights |
|:---|:---|:---|:---:|:---|
| **S01** | `hero_cutout` + SVG | Real US `$100` bill cutout + SVG steel vault box | Yes | Bill snap (`f2`), lock clank (`f162`), whip (`f191`) |
| **S02** | `pure_svg` | Vault front + sneaky open back door + dotted `$90` footsteps | N/A | Door creak pop (`f210`), slice (`f399`) |
| **S03** | `hero_cutout` + SVG | Real sunny wooden lemonade stand cutout + `$10` vault shelf | Yes | Coin clink (`f480`), swoosh (`f594`), dive (`f728`) |
| **S04** | `pure_svg` | Cash-flow gear turning deposit into bank profit belt | N/A | Question chime (`f846`), register pop (`f1010`), whip (`f1056`) |
| **S05** | `hero_cutout` + SVG | Real stack of US dollar bills cutout + `+$11` rent bars | Yes | Stack thud (`f1193`), iris thud (`f1325`) |
| **S06** | `pure_svg` | Brass scale balancing giant `$11` stack vs. tiny `40¢` coin | N/A | Tiny coin plink (`f1514`), flash (`f1623`) |
| **S07** | `pure_svg` | Shaking bank door + knocking pulses + lone `$10` shelf | N/A | Knocks (`f1794`), alert (`f1975`), rattle (`f2041`), whip (`f2140`) |
| **S08** | `masked_card` + SVG | Classic American bank building facade + FDIC `$250K` Shield | No | Shield chime (`f2290`), tumble (`f2369`) |
| **S09** | `pure_svg` | Dusty chest -> emerald lending gear (`0.4% vs 4%` slice) + disclaimer | N/A | Pocket chime (`f2398`), resolving chord (`f2873`) |
