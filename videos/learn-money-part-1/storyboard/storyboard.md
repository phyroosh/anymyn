# Creative Director Visual Editing Blueprint (Phase 0–5)
## Learn Money Like a Baby — Part 1: What Money Actually Is (`learn-money-part-1`)

**Channel:** ANYMYN Finance (`anymyn-finance`)  
**Voiceover Master:** `videos/learn-money-part-1/audio/voiceover_gemini_original.mp3` (`73.220s`, `4,393f` @ 60 FPS, `en-us-arlo` / `eli10_storyteller`)  
**Total Composition:** `74.400s` (`4,464 frames` @ 60 FPS — includes `1.18s` resolving tail decay)  
**Design Engine:** Luminance Pendulum (`dark` / `light` / `accent` `#085B3A`) · 4-Typeface Engine · Optical Transitions · Hybrid `src/kit/` + `scripts/media/`  

---

## OUTPUT SECTION A: AUDIO ALIGNMENT TABLE & VOCAL SCORE

- **Source:** `videos/learn-money-part-1/audio/voiceover_alignment.json` & `vocal_score.md` (`openai-whisper-small`, `183` words, `22` breath pauses `>=200ms`, emphasis threshold `-18.62 dBFS`).
- **Perceptual Sync Rule:** Text spans lead vocal onset by `1–2 frames` (`16–33ms`). Transitions execute strictly inside `[▮]` pauses.

```text
Why can a [P]tiny [P]piece of [P][S][!]green [P][S]paper [P][S]buy a [!]whole [S]hot [S]cheesy [P][S][!]pizza?[~] [▮▮] (f0337-f0374 -> S01->S02)
[S]You can't eat [P]that [P]paper.[~] [▮▮] It [!]won't [P]keep [!]you [S][!]warm.[~] [▮▮]
It [!]only costs [!]about [S]7 cents [P]to [P]print.[~] [▮▮] (f0722-f0749 -> S02->S03)
[S]Yet [P]the [P]pizza [P]guy [P][S]gladly [S][!]hands [!]over a [S]$20 [P][S]pie for it.[~] [▮▮]
[S]Why?[~] [▮▮] [P]Because [!]money [S]isn't [S]stuff.[~] [▮▮] It's a [P]thank [!]you [P]ticket.[~] [▮▮▮] (f1314-f1370 -> S03->S04)
[P]Picture [!]life [P]before [!]money.[~] [▮▮] [S]Say [!]you [!]want [P]pizza.[~] [▮▮]
[S]And all [!]you've [P][!]got is a chicken.[~] [▮▮] [P][S]Tough luck if [P]the [P]pizza [P]guy hates [S]chickens.[~] [▮▮] (f1837-f1884 -> S04->S05)
[S]You'd [!]need someone [!]who wants a chicken [S]and [S][!]owns [S]extra [S][!]shoes [S]just [P]to [!]make one [P]trade.[~] [▮▮] (f2218-f2254 -> S05->S06)
[S]So [S]everyone [!]made [!]up one smart [P]game.[~] [▮▮] Help someone [!]out and [S][!]earn [!]a [P]trusted [P][S]ticket.[~] [▮▮]
[P][S]Pass [P][!]that [P]ticket [P]to anyone [!]else [S]and [P]grab [!]what you [S][!]need.[~] [▮▮▮] (f2794-f2855 -> S06->S07)
Now watch [what/wood] [P]breaks if [!]someone [P]prints [S]10 [P][S]times more [P]tickets [S]without [S]making [S]extra [P]pizza.[~] [▮▮▮]
[P][S]There's still [P][!]the exact same [P]pile of [P]pizza on [P]the [P]table.[~] [▮▮] (f3407-f3448 -> S07->S08)
[S]So [S][!]now [S]one [P]pizza costs [S]10 [P][S]times [!]more [P]tickets.[~] [▮▮▮] (f3649-f3716 -> S08->S09)
Here's [P]the [P]pocket rule.[~] [▮▮▮] [!]Money [S]isn't [P]the [S]real [P][S]treasure.[~] [▮▮]
It's just [!]a [P][S]thank you [P]ticket for helping [P]people.[~] [▮▮▮] [!]And [P]tickets only stay [S][!]strong when [S]real [S]stuff [P]backs [P]them up.[~]
```

| Anchor Word | Start–End (s) | Frames @ 60fps | Markers | Weight (1–5) | On-Screen Treatment |
|:---|:---|:---|:---|:---:|:---|
| `green` / `paper` | `1.70s – 2.46s` | `f0102 – f0148` | `[P][S][!]` | 4 | `Green paper` (`#22A06B` mint) |
| `pizza?` | `5.16s – 5.62s` | `f0310 – f0337` | `[P][S][!][~]` | 5 | `pizza?` crimson highlight + `slam` (`f0308`) |
| `7 cents` | `10.62s – 11.40s` | `f0637 – f0684` | `[S]` | 5 | `7¢` crimson box + `hinge_3d` (`f0635`) |
| `thank you ticket` | `21.00s – 21.90s` | `f1260 – f1314` | `[P][!][~]` | 5 | `THANK-YOU TICKET` warm gold box + `slam` |
| `chicken` / `hates` | `27.30s – 30.16s` | `f1638 – f1810` | `[!][~]` | 4 | `chicken` (`tremble`) -> `BLOCKED` (`shatter`) |
| `shoes` / `one trade` | `34.64s – 36.96s` | `f2078 – f2218` | `[S][!][~]` | 4 | `Shoes` (`stretch`) -> `ONE` (`slam`) |
| `ticket` / `need` | `42.72s – 46.56s` | `f2563 – f2794` | `[P][S][!][~]` | 5 | `TICKET` (`slam`) -> `NEED` |
| `10 times` (prints) | `49.20s – 50.16s` | `f2952 – f3010` | `[S][P]` | 5 | `10×` thermal `heat_up` + printer flood |
| `10 times` (costs) | `59.38s – 60.24s` | `f3563 – f3614` | `[S][P]` | 5 | `10×` + `tickets` (`collide`) |
| `REAL STUFF` | `71.22s – 72.16s` | `f4273 – f4330` | `[S]` | 5 | `REAL STUFF` cyan box + `slam` |

---

## OUTPUT SECTION B: NARRATIVE ARC & EMOTIONAL TIMELINE

1. **S01 (`0.00–5.92s`, `dark`) — THE HOOK:** Paper vs. Pizza riddle (`$20` bill vs. hot cheesy pizza).
2. **S02 (`5.92–12.25s`, `light`) — THE SHOCK:** Paper has zero food/heat value and costs just `7¢` to print.
3. **S03 (`12.25–22.33s`, `accent`) — THE REVEAL:** Money isn't stuff—it's a trusted **Thank-You Ticket**.
4. **S04 (`22.33–31.00s`, `dark`) — THE PUZZLE:** Barter freeze—trying to trade a live chicken for pizza when the baker hates chickens.
5. **S05 (`31.00–37.27s`, `light`) — THE TENSION:** Tangled 3-way barter maze (`Chicken -> Shoes -> Pizza`) just for one trade.
6. **S06 (`37.27–47.07s`, `accent`) — THE PIVOT:** Everyone invents the Ticket Game (`Help -> Earn Ticket -> Grab Anything`).
7. **S07 (`47.07–57.13s`, `dark`) — THE CLIMB:** Printing `10x` extra tickets without baking extra pizza (`10` pizzas fixed).
8. **S08 (`57.13–61.37s`, `light`) — THE CLIMAX:** Same pizza now costs `10x` more tickets (`1 -> 10 tickets`).
9. **S09 (`61.37–74.40s`, `dark`) — THE RESOLUTION:** Pocket Rule: *"Money isn't treasure—tickets only stay strong when real stuff backs them up."*

---

## OUTPUT SECTION C: CHRONOLOGICAL SHOT-BY-SHOT PRODUCTION STORYBOARD

### SCENE 01 — `s01_green_paper_pizza_hook`
- **TIMELINE:** `f0000 – f0355` (`0.00s – 5.92s`, `355f`) | *"Why can a tiny piece of green paper... buy a whole hot cheesy pizza?"*
- **BEAT & LUMINANCE:** **THE HOOK** · `dark` (`#080808`)
- **COMPOSITION & CAMERA:** `slow_push` + `punch_in` impulse at `f0310`. Hero Zone `Y:300–760`, Type Zone `Y:820–1240`.
- **KIT / MEDIA SPEC:** `split_compare` (`leftAsset`: crisp US `$20` paper bill cutout `needs_cutout: true`, `rightAsset`: hot cheesy pepperoni pizza cutout `needs_cutout: true`).
- **TYPOGRAPHY STACK:** Line 1 `Green` (`authority`, `f0`, `#FFFFFF`) `paper` (`prestige`, `f118`, `#22A06B`) `=` (`human`, `f146`, `#B8B8B8`); Line 2 `hot` (`authority`, `f219`, `#FFFFFF`) `pizza?` (`prestige`, `f308`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "slam"`, `emphasisTier: "peak"`).
- **MOTION (Zero-Blank-Frame):** At `localFrame=0`, both `$20` bill and pizza cutouts (`opacity >= 0.84`) + `"Green"` (`opacity: 1`) are immediately visible.
- **TRANSITION OUT:** `diagonal_slice` (`12f`) in pause `f0337 – f0374`.
- **SOUND DESIGN:** `f0002` crisp bill rustle click (`-20 dBFS`), `f0310` pizza pop slam (`-18 dBFS`), `f0343` slice whoosh (`-9 dBFS`).

### SCENE 02 — `s02_seven_cents_paper`
- **TIMELINE:** `f0355 – f0735` (`5.92s – 12.25s`, `380f`) | *"You can't eat that paper. It won't keep you warm. It only costs about seven cents to print!"*
- **BEAT & LUMINANCE:** **THE BRIDGE** · `light` (`#EBEBEB`)
- **COMPOSITION & CAMERA:** `gentle_pullback` + `impact_jolt` at `localFrame 282`.
- **KIT / MEDIA SPEC:** `hero_cutout` (crisp US `$20` bill cutout `needs_cutout: true`) + SVG bite/flame-off icons + callout `"7.3¢ TO PRINT"` (`trigger_frame_offset: 282`, `#D32F2F`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..230`): `Can't` (`f0`, `#191919`) `eat it.` (`f52`, `#525252`) / `Not warm.` (`f146`, `#D32F2F`); Sub-beat B (`230..380`): `Costs just` (`f230`, `#525252`) / `7¢` (`f280`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "hinge_3d"`, `emphasisTier: "peak"`) `to print.` (`f344`, `#191919`).
- **MOTION (Zero-Blank-Frame):** `$20` bill + `"Can't"` visible at `localFrame=0`.
- **TRANSITION OUT:** `whip_pan_right` (`10f`) in pause `f0722 – f0749`.
- **SOUND DESIGN:** `f0637` (`local 282`) metallic print stamp (`-18 dBFS`), `f0725` whip whoosh (`-9 dBFS`).

### SCENE 03 — `s03_thank_you_ticket`
- **TIMELINE:** `f0735 – f1340` (`12.25s – 22.33s`, `605f`) | *"Yet the pizza guy gladly hands over a twenty-dollar pie for it. Why? Because money isn't stuff. It's a thank-you ticket!"*
- **BEAT & LUMINANCE:** **THE REVELATION** · `accent` (`#085B3A` ANYMYN Finance Emerald)
- **COMPOSITION & CAMERA:** `pan_lr` + `punch_in` at `localFrame 525`.
- **KIT / MEDIA SPEC:** `pure_svg` — Animated `$20` bill morphing across counter into a glowing perforated **Golden Emerald `THANK-YOU TICKET`**.
- **TYPOGRAPHY STACK:** Sub-beat A (`0..285`): `$20` (`f0`, `#FFF0BD`, `monument`) `pizza pie` (`f196`, `#FFFFFF`, `prestige`) / `for 7¢ paper?` (`f240`, `#C8E6D9`); Sub-beat B (`285..500`): `Money isn't` (`f285`, `#FFFFFF`) / `STUFF` (`f435`, `#FFFFFF`, `highlightBoxColor: #D32F2F`); Sub-beat C (`500..605`): `It's a` (`f500`, `#C8E6D9`) / `THANK-YOU TICKET` (`f524`, `#085B3A`, `highlightBoxColor: #FFF0BD`, `kinetic: "slam"`, `emphasisTier: "peak"`).
- **TRANSITION OUT:** `black_hole_iris` (`10f`) in `[▮▮▮]` pause `f1314 – f1370`.
- **SOUND DESIGN:** `f1260` (`local 525`) crisp ticket bell chime (`-18 dBFS`), `f1330` iris thud (`-9 dBFS`).

### SCENE 04 — `s04_barter_chicken_puzzle`
- **TIMELINE:** `f1340 – f1860` (`22.33s – 31.00s`, `520f`) | *"Picture life before money. Say you want pizza, and all you've got is a chicken. Tough luck if the pizza guy hates chickens!"*
- **BEAT & LUMINANCE:** **THE TENSION** · `dark` (`#080808`)
- **COMPOSITION & CAMERA:** `slow_push` + `shake` at `localFrame 447`.
- **KIT / MEDIA SPEC:** `hero_cutout` (**live farm chicken cutout** `needs_cutout: true`) + SVG pizza stall gate slamming down `"NO CHICKENS"` + callout (`trigger_frame_offset: 348`, `#D32F2F`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..175`): `Before` (`f0`, `#B8B8B8`) `money?` (`f82`, `#00E5FF`, `prestige`) / `Want pizza...` (`f134`, `#FFFFFF`); Sub-beat B (`175..520`): `Only got a` (`f175`, `#B8B8B8`) `chicken` (`f296`, `#FFF0BD`, `kinetic: "tremble"`) / `TRADE` (`f348`, `#FFFFFF`) `BLOCKED` (`f445`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "shatter"`, `emphasisTier: "peak"`).
- **TRANSITION OUT:** `floor_dive` (`12f`) in pause `f1837 – f1884`.
- **SOUND DESIGN:** `f1638` (`local 298`) funny rubber-pluck (`-19 dBFS`), `f1787` (`local 447`) gate slam (`-18 dBFS`), `f1848` dive whoosh (`-9 dBFS`).

### SCENE 05 — `s05_chicken_shoes_chain`
- **TIMELINE:** `f1860 – f2236` (`31.00s – 37.27s`, `376f`) | *"You'd need someone who wants a chicken, and owns extra shoes... just to make one trade!"*
- **BEAT & LUMINANCE:** **THE TENSION ESCALATION** · `light` (`#EBEBEB`)
- **COMPOSITION & CAMERA:** `pan_rl` + `tilt_kick` at `localFrame 334`.
- **KIT / MEDIA SPEC:** `pure_svg` — Tangled 3-node barter diagram (`Chicken ➔ Shoes ➔ Pizza`) knotted in red friction loops.
- **TYPOGRAPHY STACK:** Line 1 `Chicken` (`f0`, `#191919`) `→` (`f114`, `#D32F2F`, `human`) `Shoes` (`f162`, `#191919`, `prestige`, `kinetic: "stretch"`, `wordEndFrameOffset: 254`); Line 2 `Just for` (`f254`, `#525252`) `ONE` (`f312`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "slam"`, `emphasisTier: "peak"`) `trade!` (`f332`, `#191919`).
- **TRANSITION OUT:** `whip_pan_left` (`10f`) in pause `f2218 – f2254`.
- **SOUND DESIGN:** `f2078` (`local 218`) spring stretch (`-19 dBFS`), `f2226` whip pan (`-9 dBFS`).

### SCENE 06 — `s06_trusted_ticket_game`
- **TIMELINE:** `f2236 – f2824` (`37.27s – 47.07s`, `588f`) | *"So everyone made up one smart game. Help someone out, and earn a trusted ticket. Pass that ticket to anyone else, and grab what you need!"*
- **BEAT & LUMINANCE:** **THE PIVOT / CLIMB** · `accent` (`#085B3A` Jewel Emerald)
- **COMPOSITION & CAMERA:** `float_rise` + `punch_in` at `localFrame 327`.
- **KIT / MEDIA SPEC:** `masked_card` (warm friendly bakery/coffee shop counter photo `needs_cutout: false`) + SVG glowing ticket arc + callout `"1 TICKET = ANY TRADE"` (`trigger_frame_offset: 327`, `#FFF0BD`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..215`): `One smart` (`f0`, `#FFFFFF`) `game` (`f155`, `#085B3A`, `highlightBoxColor: #FFF0BD`); Sub-beat B (`215..380`): `Help` (`f215`, `#FFFFFF`, `prestige`) `someone` (`f237`, `#C8E6D9`) / `Earn a` (`f280`, `#FFFFFF`) `TICKET` (`f325`, `#FFFFFF`, `highlightBoxColor: #22A06B`, `kinetic: "slam"`, `emphasisTier: "peak"`); Sub-beat C (`380..588`): `Trade it` (`f380`, `#FFFFFF`) `anywhere` (`f446`, `#FFF0BD`, `prestige`) / `Grab what you` (`f505`, `#C8E6D9`) `NEED` (`f538`, `#085B3A`, `highlightBoxColor: #FFF0BD`).
- **TRANSITION OUT:** `epiphany_flash` (`10f`) in `[▮▮▮]` pause `f2794 – f2855`.
- **SOUND DESIGN:** `f2563` (`local 327`) warm emerald chime (`-18 dBFS`), `f2814` flash chime (`-9 dBFS`).

### SCENE 07 — `s07_print_10x_tickets`
- **TIMELINE:** `f2824 – f3428` (`47.07s – 57.13s`, `604f`) | *"Now watch what breaks if someone prints ten times more tickets... without making extra pizza. There's still the exact same pile of pizza on the table!"*
- **BEAT & LUMINANCE:** **THE TRAP** · `dark` (`#080808`)
- **COMPOSITION & CAMERA:** `slow_push` + `shake` at `localFrame 128`.
- **KIT / MEDIA SPEC:** `pure_svg` — Copy machine flooding `10 -> 100` paper tickets downward while a locked shelf below holds the **exact same `10` pizzas** untouched.
- **TYPOGRAPHY STACK:** Sub-beat A (`0..400`): `Print` (`f0`, `#FFFFFF`) `10×` (`f126`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "heat_up"`, `emphasisTier: "peak"`) `tickets` (`f196`, `#D32F2F`) / `Zero extra` (`f250`, `#B8B8B8`) `pizza` (`f336`, `#FFF0BD`, `prestige`); Sub-beat B (`400..604`): `EXACT SAME` (`f400`, `#00E5FF`, `monument`) / `pizza pile` (`f538`, `#FFFFFF`, `prestige`).
- **TRANSITION OUT:** `z_tumble` (`12f`) in pause `f3407 – f3448`.
- **SOUND DESIGN:** `f2952` (`local 128`) printer burst ticks (`-18 dBFS`), `f3416` tumble whoosh (`-9 dBFS`).

### SCENE 08 — `s08_pizza_costs_10x_tickets`
- **TIMELINE:** `f3428 – 3682` (`57.13s – 61.37s`, `254f`) | *"So now one pizza costs ten times more tickets."*
- **BEAT & LUMINANCE:** **THE CLIMAX** · `light` (`#EBEBEB`)
- **COMPOSITION & CAMERA:** `gentle_pullback` + `impact_jolt` at `localFrame 135`.
- **KIT / MEDIA SPEC:** `hero_cutout` (**whole hot cheesy pepperoni pizza cutout** `needs_cutout: true`) + SVG rising ticket stack beside it (`1 -> 10 TICKETS`) + callout `"10× TICKETS"` (`trigger_frame_offset: 135`, `#D32F2F`).
- **TYPOGRAPHY STACK:** Line 1 `1 pizza` (`f0`, `#191919`, `prestige`) `now costs` (`f114`, `#525252`); Line 2 `10×` (`f133`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "collide"`, `emphasisTier: "peak"`, `direction: "right"`) `tickets` (`f204`, `#D32F2F`, `kinetic: "collide"`, `direction: "left"`).
- **TRANSITION OUT:** `black_hole_iris` (`10f`) in `[▮▮▮]` pause `f3649 – f3716`.
- **SOUND DESIGN:** `f3563` (`local 135`) price flip thud (`-18 dBFS`), `f3672` iris transition (`-9 dBFS`).

### SCENE 09 — `s09_pocket_rule_resolution`
- **TIMELINE:** `f3682 – 4464` (`61.37s – 74.40s`, `782f`) | *"Here's the pocket rule: money isn't the real treasure. It's just a thank-you ticket for helping people. And tickets only stay strong when real stuff backs them up."*
- **BEAT & LUMINANCE:** **THE RESOLUTION** · `dark` (`#080808`)
- **COMPOSITION & CAMERA:** `float_rise` + `punch_in` at `localFrame 591`.
- **KIT / MEDIA SPEC:** `pure_svg` — Sculptural **Resolution Cyan & Warm Gold Seal**: Paper Ticket rests on the right pan while **Real Stuff** (glowing pizza, helpful work icons, US dollar anchor) grounds the heavy left foundation, plus `16px` educational source footer inside `Y <= 1280` (`Educational finance explainer · Source: Federal Reserve & BEP`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..150`): `POCKET RULE` (`f0`, `#38E1E5`, `monument`); Sub-beat B (`150..325`): `Money isn't` (`f150`, `#B8B8B8`) / `treasure` (`f230`, `#FFFFFF`, `strikethroughColor: #D32F2F`, `strikethroughFrameOffset: 235`); Sub-beat C (`325..490`): `Thank-you` (`f325`, `#FFF0BD`, `prestige`) `ticket` (`f371`, `#FFFFFF`) / `for helping` (`f402`, `#38E1E5`, `human`); Sub-beat D (`490..782`): `BACKED BY` (`f490`, `#B8B8B8`, `monument`) / `REAL STUFF` (`f589`, `#080808`, `highlightBoxColor: #38E1E5`, `highlightTextColor: #080808`, `kinetic: "slam"`, `emphasisTier: "peak"`).
- **TRANSITION OUT:** `resolving_fade` (`45f`) `f4419 – f4464` after speech end (`f4367`).
- **SOUND DESIGN:** `f4273` (`local 591`) warm chord lock (`-18 dBFS`), `f4367` plate reverb tail decaying cleanly into `f4464`.

---

## OUTPUT SECTION D: TRANSITION SEQUENCE DIAGRAM

`S01(dark) --[diagonal_slice @f343]--> S02(light) --[whip_pan_right @f725]--> S03(accent) --[black_hole_iris @f1330]--> S04(dark) --[floor_dive @f1848]--> S05(light) --[whip_pan_left @f2226]--> S06(accent) --[epiphany_flash @f2814]--> S07(dark) --[z_tumble @f3416]--> S08(light) --[black_hole_iris @f3672]--> S09(dark) --[resolving_fade @f4419]--> END`

---

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST

| Scene | Asset Mode | Subject / Entity | Needs Cutout? | SVG Overlay / Midground |
|:---:|:---|:---|:---:|:---|
| **01** | `split_compare` | US `$20` bill + Whole hot cheesy pizza | Yes (`rembg`) | Split divider glow + trade `?` arc |
| **02** | `hero_cutout` | US `$20` bill (`$0.073` print cost) | Yes (`rembg`) | `NO FOOD` / `NO HEAT` badges + `7.3¢` callout |
| **03** | `pure_svg` | `$20` Bill -> Golden `THANK-YOU TICKET` | — | Perforated emerald ticket + counter glide |
| **04** | `hero_cutout` | Live farm chicken (`barter freeze`) | Yes (`rembg`) | Pizza counter crimson `X` lock gate |
| **05** | `pure_svg` | Chicken ➔ Shoes ➔ Pizza barter maze | — | Tangled dashed red swap loops |
| **06** | `masked_card` | Local bakery / coffee counter exchange | No | Glowing mint `HELP -> TICKET` flow arc |
| **07** | `pure_svg` | Ticket photocopier (`10 -> 100` vs `10` pizzas) | — | Locked `10 PIZZAS` shelf + falling ticket storm |
| **08** | `hero_cutout` | Hot pepperoni pizza (`10x ticket` price) | Yes (`rembg`) | Rising `1 -> 10` ticket stack indicator |
| **09** | `pure_svg` | Real Stuff vs. Paper Ticket Balance Scale | — | Cyan/Gold seal + compliant Fed source footer |
