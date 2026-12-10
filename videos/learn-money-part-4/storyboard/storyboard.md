# Phase 0–5 Creative Director Visual Editing Blueprint (`learn-money-part-4`)
## Episode: *Learn Money Like a Baby: Part 4 — How Insurance Actually Works (The Shared-Umbrella Jar Trick)*
**Compositor Engine:** **EffectCraft `0.26.0`** (`ai.storyteller.effectcraft`, Vulkan GPU Advanced 3D + 2D Hybrid)  
**Canvas & Frame Rate:** `1080 × 1920` (9:16 Vertical) @ **`60 FPS`** (`65.40s` / `3,924` frames)  
**Audio Master:** `public/audio/learn-money-part-4/master_audio.wav` (`-13.5 LUFS`, True Peak `<= -0.5 dBFS`, Koda `en-us-koda` + Warm Rhodes/Pad Groove + Whisper-Synced Foley)  
**Safe-Zone Contract:** Top Dead-Zone `Y: 0–260px` & Bottom Dead-Zone `Y: 1350–1920px` clear; all Hero Assets (`Y: 300–800px`) and Kinetic Typography (`Y: 830–1250px`) live strictly inside the Active Action Box (`X: 90–990px`, `Y: 280–1280px`).  
**Zero-Blank-Frame Contract:** Every scene renders Hero + Headline at `opacity > 0` from `localFrame = 0`.

---

## OUTPUT SECTION A: AUDIO ALIGNMENT & VOCAL SCORE REFERENCE
- Full word-by-word Whisper extraction (`178` words, `24` breath pauses `>= 200ms`, `speech_end_sec = 63.400s`) lives in [`videos/learn-money-part-4/audio/voiceover_alignment.json`](../audio/voiceover_alignment.json) and [`videos/learn-money-part-4/audio/vocal_score.md`](../audio/vocal_score.md).
- Key anchor beats locked to real Whisper timestamps:
  - `0.52s` (`f0031`): `"bucks"` `[!]` · `2.06s` (`f0124`): `"$0"` `[S]` · `4.44s` (`f0266`): `"terrible deal"`
  - `6.16s` (`f0370`): `"Nope,"` `[!]` · `8.24s–9.66s` (`f0494–f0580`): `"giant shared umbrella"`
  - `10.52s` (`f0631`): `"100 kids"` · `15.08s–16.64s` (`f0905–f0998`): `"crash costing a thousand bucks"`
  - `24.70s` (`f1482`): `"10 bucks"` -> `"giant glass jar"` · `27.48s` (`f1649`): `"Boom!"` `[!]` -> `"thousand bucks"`
  - `31.62s` (`f1897`): `"99 sunny rides?"` `[!]` · `36.94s–38.78s` (`f2216–f2327`): `"one Stormy Tuesday hits"` · `39.30s` (`f2358`): `"Crash!"` `[!]`
  - `44.26s–46.94s` (`f2656–f2816`): `"giant jar pays the whole bill in one shot"`
  - `51.98s–54.76s` (`f3119–f3286`): `"invest the waiting pile and keep the leftover coins"`
  - `56.26s–58.76s` (`f3376–f3526`): `"Insurance isn't a piggy bank"`
  - `59.16s–63.40s` (`f3550–f3804`): `"giant shared umbrella... can't wipe you out"`

---

## OUTPUT SECTION B: NARRATIVE ARC & LUMINANCE PENDULUM (9 SCENES)

| Scene | Time (s) | Frames (60fps) | Narrative Beat | Luminance | Accent Hex | Visual Paradigm (`EffectCraft`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **S01** | `0.00–5.84` | `0–350` | **THE HOOK** | `dark` `#080808` | `#D32F2F` Crimson | Cutout `$10` bill + 3D dark obsidian rings + Crimson `$0` void |
| **S02** | `5.84–9.94` | `350–596` | **THE FLIP** | `light` `#EBEBEB` | `#22A06B` Emerald | Cutout open umbrella + SVG Trim-Path dome shield |
| **S03** | `9.94–19.62` | `596–1177` | **THE STAKES** | `accent` `#085B3A` | `#FFF0BD` Warm Gold | Cutout bicycle + `100` Repeater nodes + `$1,000` danger tag |
| **S04** | `19.62–31.27` | `1177–1876` | **THE POOL** | `dark` `#080808` | `#00E5FF` Cyan | 3D PBR coin cylinders + Cutout glass jar + Particle streams + Shockwave |
| **S05** | `31.27–41.91` | `1876–2515` | **THE STORM** | `light` `#EBEBEB` | `#D32F2F` Crimson | Sunburst -> `ec.sim.ccrainfall` storm + Camera shake on `CRASH!` |
| **S06** | `41.91–47.28` | `2515–2837` | **THE RESCUE** | `accent` `#085B3A` | `#FFF0BD` Warm Gold | Shared Jar rescue beam (`cclightsweep`) + `$1,000 PAID` shield |
| **S07** | `47.28–55.08` | `2837–3305` | **THE FLOAT** | `dark` `#080808` | `#00E5FF` Cyan | 3D orbiting metallic coins + SVG rising float curve (`Trim Paths`) |
| **S08** | `55.08–58.96` | `3305–3538` | **THE CONTRAST** | `light` `#EBEBEB` | `#D32F2F` Crimson | Cutout pink piggy bank + Crimson X stamp (`NOT A PIGGY BANK`) |
| **S09** | `58.96–65.40` | `3538–3924` | **THE POCKET RULE** | `dark` `#080808` | `#38E1E5` Res Cyan | 3D-lit Shared Umbrella Shield + Safe bicycle + Monument pocket rule |

*(Strict Luminance Alternation Verified: `dark -> light -> accent -> dark -> light -> accent -> dark -> light -> dark` — zero back-to-back repeats.)*

---

## OUTPUT SECTION C: CHRONOLOGICAL SHOT-BY-SHOT PRODUCTION STORYBOARD

### Scene 1 (`s01_zero_return_puzzle`) — `0.00s – 5.84s` (`f0000 – f0350`)
- **NARRATIVE BEAT & LUMINANCE:** Hook (`dark` `#080808`, Accent `#D32F2F`)
- **TIMELINE & NARRATION:** *"Pay 10 bucks every month... and hope you get $0 back? Sounds like a terrible deal, right?"*
- **VISUAL ASSETS & EFFECTCRAFT LAYERS:**
  - `S01_BG`: Solid `#080808` + subtle radial vignette (`ec.generate.gradientramp` deep obsidian `#080808` -> `#111218`).
  - `S01_VoidRing`: 3D PBR Torus (`radius=190`, `tubeRadius=6`, `baseColor=#D32F2F`, `emissive=#420A0A`, `metallic=0.85`) centered at `[540, 560, 0]`, slowly rotating on X/Y axes from `t=0`.
  - `S01_DollarCutout`: Real US dollar cash cutout (`rembg`) at `[540, 540]`, immediately visible (`opacity 92 -> 100`, slight downward tilt at `2.06s` `"$0"`).
  - `S01_Badge`: Eyebrow `"PAY EVERY MONTH"` (`JetBrains Mono Bold`, `22px`, `#B8B8B8`, `Y: 830px`) + Headline `"$10 ➔ $0?"` (`Inter Display Black`, `108px`, `#FFFFFF` with `#D32F2F` accent underline sweep, `Y: 930px`) + Sub-anchor `"BAD DEAL?"` (`TeX Gyre Pagella Bold Italic`, `56px`, `#D32F2F`, snapping at `3.76s`).
- **ZERO-BLANK-FRAME CHECK (`0.00s`):** `S01_VoidRing` + `S01_DollarCutout` + `"$10 ➔ $0?"` all start at `opacity >= 90%` at `t=0.00s`.
- **TRANSITION OUT (`5.64s – 5.84s` in `[▮▮]` pause):** `ec.transition.linearwipe` (`angle: -90°`, `feather: 48`) sweeping cleanly into Scene 2.

### Scene 2 (`s02_shared_umbrella_flip`) — `5.84s – 9.94s` (`f0350 – f0596`)
- **NARRATIVE BEAT & LUMINANCE:** The Flip (`light` `#EBEBEB`, Accent `#22A06B`)
- **TIMELINE & NARRATION:** *"Nope! You're actually buying a spot under a giant shared umbrella!"*
- **VISUAL ASSETS & EFFECTCRAFT LAYERS:**
  - `S02_BG`: Clean studio `#EBEBEB` with subtle soft warm paper gradient (`#EBEBEB` -> `#E0E4DF`).
  - `S02_ShieldArc`: SVG vector dome arc (`stroke=#22A06B`, `strokeWidth=10`) drawing outward via `Trim Paths` (`end: 25% -> 100%` from `5.84s` to `6.60s`).
  - `S02_UmbrellaCutout`: Bright open umbrella studio cutout (`rembg`) at `[540, 540]`, floating gently (`Math.sin(time * 2.2) * 8`) inside `Y: 320–780px`.
  - `S02_Text`: `"NOPE."` (`Inter Display Black`, `112px`, `#22A06B`, `Y: 880px`) + `"ONE SHARED UMBRELLA"` (`Nimbus Sans Narrow Bold`, `64px`, `#191919`, `Y: 1000px`, tracking `140`).
- **TRANSITION OUT (`9.74s – 9.94s` in `[▮▮]` pause):** Diagonal wipe (`angle: 135°`, `feather: 36`) into Scene 3.

### Scene 3 (`s03_hundred_bikes_thousand_fear`) — `9.94s – 19.62s` (`f0596 – f1177`)
- **NARRATIVE BEAT & LUMINANCE:** The Stakes (`accent` `#085B3A`, Accent `#FFF0BD` / danger pill `#FF5A5F`)
- **TIMELINE & NARRATION:** *"Picture 100 kids riding shiny bikes across town. Everyone's scared of one huge crash costing a thousand bucks. Nobody keeps a thousand bucks stuffed in their shoe."*
- **VISUAL ASSETS & EFFECTCRAFT LAYERS:**
  - `S03_BG`: Emerald `#085B3A` studio plate (`ec.generate.fourcolor` deep forest variation `#085B3A` / `#06472D` / `#0C6E47`).
  - `S03_BikeGrid`: SVG tiny circle node ring (`Repeater`: `24` orbiting markers representing the `100` town riders, subtle rotation).
  - `S03_BikeCutout`: Glossy bicycle studio cutout (`rembg`) at `[540, 540]` with crisp Drop Shadow.
  - `S03_PriceTag`: Bold SVG rounded badge (`$1,000 CRASH`) snapping in at `14.68s` (`"one huge crash"`) with a gentle nervous micro-tremble (`Math.sin(time * 28) * 3`).
  - `S03_Text`: `"100 RIDERS"` (`JetBrains Mono Bold`, `26px`, `#C8E6D9`, `Y: 840px`) + `"ONE $1,000 CRASH?"` (`Inter Display Black`, `84px`, `#FFFFFF`, `Y: 940px`) + `"NOT IN YOUR SHOE"` (`TeX Gyre Pagella Bold Italic`, `48px`, `#FFF0BD`, entering at `17.14s`).
- **TRANSITION OUT (`19.42s – 19.62s` in `[▮▮]` pause):** `ec.transition.iriswipe` expanding outward into Scene 4.

### Scene 4 (`s04_giant_glass_jar_pool`) — `19.62s – 31.27s` (`f1177 – f1876`)
- **NARRATIVE BEAT & LUMINANCE:** The Pool (`dark` `#080808`, Accent `#00E5FF` Cyan)
- **TIMELINE & NARRATION:** *"So all 100 kids make one smart pact. Every month, each kid drops just 10 bucks into a giant glass jar. Boom! Now that shared jar holds a thousand bucks right on the table!"*
- **VISUAL ASSETS & EFFECTCRAFT LAYERS:**
  - `S04_3D_JarBase`: 3D PBR metallic cylinder (`radius=120`, `height=22`, `baseColor=#1C2836`, `metallic=0.92`, `roughness=0.18`) + glowing Cyan 3D Torus ring (`radius=175`, `emissive=#006B80`) rotating smoothly in 3D space.
  - `S04_JarCutout`: Clear glass mason jar cutout (`rembg`) at `[540, 545]` with `ec.generate.cclightsweep` glistening on glass rim.
  - `S04_CoinStream`: `ec.sim.ccparticleworld` golden/cyan glowing spheres (`birthColor=#00E5FF`, `deathColor=#FFF0BD`) cascading down into the jar from `23.00s` (`"Every month..."`).
  - `S04_BoomShockwave`: `ec.generate.radiowaves` hexagonal pulse triggering right at `27.48s` (`"Boom!"`).
  - `S04_Text`: `"100 × $10 / MO"` (`JetBrains Mono Bold`, `30px`, `#00E5FF`, `Y: 845px`) + `"= $1,000 JAR"` (`Inter Display Black`, `96px`, `#FFFFFF`, scaling up cleanly on `"Boom!"` `27.48s`, `Y: 950px`).
- **TRANSITION OUT (`31.07s – 31.27s` in `[▮▮]` pause):** `ec.transition.linearwipe` (`angle: 90°`, `feather: 42`) into Scene 5.

### Scene 5 (`s05_sunny_rides_then_crash`) — `31.27s – 41.91s` (`f1876 – f2515`)
- **NARRATIVE BEAT & LUMINANCE:** The Storm (`light` `#EBEBEB`, Accent `#D32F2F` Crimson)
- **TIMELINE & NARRATION:** *"99 sunny rides? Nobody touches a dime. Your 10 bucks feels wasted... until one stormy Tuesday hits. Crash! A pothole wrecks your friend's bike."*
- **VISUAL ASSETS & EFFECTCRAFT LAYERS:**
  - `S05_BG`: `#EBEBEB` warm daylight studio that darkens subtly (`ec.color.brightnesscontrast` keyframed from `0 -> -42` at `36.54s` `"Until one stormy Tuesday"`) while remaining clearly `light` at entry!
  - `S05_SunOrRain`: Golden SVG sun rays radiating cleanly behind the bike (`31.27s–36.54s`), then `ec.sim.ccrainfall` diagonal storm rain activates (`36.54s–41.91s`).
  - `S05_BikeCutout`: Bike cutout at `[540, 560]` with sharp camera impact jolt (`±14px` bounce decaying in `0.4s`) right at `39.30s` (`"Crash!"`).
  - `S05_Text`: `"99 SUNNY RIDES"` (`Inter Display Black`, `76px`, `#191919`, `Y: 880px`) transitioning to `"1 STORMY CRASH!"` (`#D32F2F`, `Y: 990px`) at `36.94s`.
- **TRANSITION OUT (`41.71s – 41.91s` in `[▮▮]` pause):** `ec.transition.ccglasswipe` flash into Scene 6 rescue.

### Scene 6 (`s06_one_shot_jar_rescue`) — `41.91s – 47.28s` (`f2515 – f2837`)
- **NARRATIVE BEAT & LUMINANCE:** The Rescue (`accent` `#085B3A`, Accent `#FFF0BD` Warm Gold)
- **TIMELINE & NARRATION:** *"Instead of a thousand-dollar nightmare, the giant jar pays the whole bill in one shot!"*
- **VISUAL ASSETS & EFFECTCRAFT LAYERS:**
  - `S06_JarCutout`: Glass jar cutout (`rembg`) at `[540, 520]` framed inside a glowing warm-gold SVG shield arch (`Trim Paths`, `stroke=#FFF0BD`).
  - `S06_PaidStamp`: Bold emerald/gold pill `"PAID IN ONE SHOT"` (`Inter Display Black`, `62px`) with `ec.generate.cclightsweep` sweeping across at `45.38s` (`"whole bill"`).
  - `S06_Text`: `"$1,000 BILL?"` (`JetBrains Mono Bold`, `32px`, `#C8E6D9`, `Y: 850px`) + `"COVERED."` (`Inter Display Black`, `108px`, `#FFF0BD`, `Y: 955px`).
- **TRANSITION OUT (`47.08s – 47.28s` in `[▮▮]` pause):** `ec.transition.linearwipe` (`angle: -90°`) into Scene 7.

### Scene 7 (`s07_waiting_pile_float`) — `47.28s – 55.08s` (`f2837 – f3305`)
- **NARRATIVE BEAT & LUMINANCE:** The Float (`dark` `#080808`, Accent `#00E5FF` Cyan)
- **TIMELINE & NARRATION:** *"Wait—how does the jar-keeper earn money? While sunny days roll by, they invest the waiting pile and keep the leftover coins."*
- **VISUAL ASSETS & EFFECTCRAFT LAYERS:**
  - `S07_3D_Coins`: Three stacked PBR 3D golden/cyan coin cylinders rotating smoothly (`radius=72`, `height=14`, `metallic=0.95`, `roughness=0.14`) under 3D Spot + CyanRim lighting!
  - `S07_GrowthCurve`: Crisp SVG rising chart arrow (`stroke=#00E5FF`, `strokeWidth=8`) drawing upward (`Trim Paths` `end: 15% -> 100%` from `51.88s` to `54.20s`).
  - `S07_Text`: `"WAIT—HOW DO THEY EARN?"` (`JetBrains Mono Bold`, `24px`, `#00E5FF`, `Y: 845px`) + `"GROW THE WAITING PILE"` (`Inter Display Black`, `68px`, `#FFFFFF`, `Y: 945px`) + `"KEEP LEFTOVER COINS"` (`Comfortaa Bold`, `38px`, `#B8B8B8`, `Y: 1045px`).
- **TRANSITION OUT (`54.88s – 55.08s` in `[▮▮]` pause):** `ec.transition.radialwipe` into Scene 8.

### Scene 8 (`s08_not_a_piggy_bank`) — `55.08s – 58.96s` (`f3305 – f3538`)
- **NARRATIVE BEAT & LUMINANCE:** The Contrast (`light` `#EBEBEB`, Accent `#D32F2F` Crimson)
- **TIMELINE & NARRATION:** *"Here's the pocket rule. Insurance isn't a piggy bank to make you rich."*
- **VISUAL ASSETS & EFFECTCRAFT LAYERS:**
  - `S08_PiggyCutout`: Real piggy bank cutout (`rembg`) at `[540, 535]`.
  - `S08_RedX`: Bold crimson SVG X-mark (`stroke=#D32F2F`, `strokeWidth=16`) drawing sharply across the piggy bank via `Trim Paths` at `56.88s` (`"isn't a piggy bank"`).
  - `S08_Text`: `"POCKET RULE"` (`JetBrains Mono Bold`, `24px`, `#525252`, `Y: 845px`) + `"NOT A PIGGY BANK"` (`Inter Display Black`, `82px`, `#D32F2F`, `Y: 950px`).
- **TRANSITION OUT (`58.76s – 58.96s` in `[▮]` pause):** `ec.transition.iriswipe` into Scene 9 Resolution.

### Scene 9 (`s09_shared_umbrella_resolution`) — `58.96s – 65.40s` (`f3538 – f3924`)
- **NARRATIVE BEAT & LUMINANCE:** The Pocket Rule (`dark` `#080808`, Resolution `#38E1E5` Cyan + `#FFF0BD` Warm Glow)
- **TIMELINE & NARRATION:** *"It's one giant shared umbrella—so one bad storm can't wipe you out."*
- **VISUAL ASSETS & EFFECTCRAFT LAYERS:**
  - `S09_3D_Glow`: Soft warm radial scrim glow behind umbrella (`#FFF0BD` low opacity + `#38E1E5` CyanRim 3D light).
  - `S09_UmbrellaCutout` + `S09_ShieldRing`: Umbrella cutout hovering protectively above bike silhouette + luminous `#38E1E5` SVG protective canopy arch (`ec.stylize.glow`).
  - `S09_LightRain`: Soft atmospheric rain (`ec.sim.ccrainfall`, low opacity `18%`) stopping outside the umbrella canopy.
  - `S09_Text`: `"ONE SHARED"` (`Nimbus Sans Narrow Bold`, `66px`, `#38E1E5`, tracking `180`, `Y: 855px`) + `"UMBRELLA"` (`Inter Display Black`, `102px`, `#FFFFFF`, `Y: 965px`) + `"NO STORM WIPES YOU OUT"` (`JetBrains Mono Bold`, `28px`, `#FFF0BD`, `Y: 1085px`) + tiny clean disclaimer `"Educational only · Not financial or insurance advice"` (`Inter Regular`, `20px`, `#94A3B8`, `Y: 1245px` — safely inside Golden Action Box above `1280px`!).

---

## OUTPUT SECTION D: TRANSITION SEQUENCE DIAGRAM
```text
[S01 dark #080808] --(Linear Wipe 5.64-5.84s)--> [S02 light #EBEBEB]
-- (Diag Wipe 9.74-9.94s)--> [S03 accent #085B3A] --(Iris Wipe 19.42-19.62s)-->
[S04 dark #080808] --(Linear Wipe 31.07-31.27s)--> [S05 light #EBEBEB]
-- (Glass Wipe 41.71-41.91s)--> [S06 accent #085B3A] --(Linear Wipe 47.08-47.28s)-->
[S07 dark #080808] --(Radial Wipe 54.88-55.08s)--> [S08 light #EBEBEB]
-- (Iris Wipe 58.76-58.96s)--> [S09 dark #080808]
```

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST
1. **Real-World Assets (`scripts/learn_money_part_4_visual_brief.json` via `scripts/media`):**
   - `s01_dollar_bill_cutout.png` (`needs_cutout: true` — US dollar cash / `$10` bill)
   - `s02_open_umbrella_cutout.png` (`needs_cutout: true` — bright open umbrella)
   - `s03_bicycle_cutout.png` (`needs_cutout: true` — glossy road/city bicycle)
   - `s04_glass_jar_cutout.png` (`needs_cutout: true` — clear glass jar with coins)
   - `s08_piggy_bank_cutout.png` (`needs_cutout: true` — classic pink/ceramic piggy bank)
2. **EffectCraft Native 3D Primitives, Effects & SVG Vectors (`scripts/build_learn_money_part_4_effectcraft.py`):**
   - 3D PBR Torus rings, 3D PBR Coin Cylinders, 3D Studio Lighting Rig (KeySpot + CyanRim + WarmRim + EnvLight), 3D Camera (`MainCam`), `ec.sim.ccparticleworld`, `ec.sim.ccrainfall`, `ec.generate.radiowaves`, `ec.generate.cclightsweep`, `ec.stylize.glow`, `edit.pasteSvg` custom vector iconography with `Trim Paths` and `Repeater`.
3. **Smart Audio (`scripts/build_learn_money_part_4_audio.py`):**
   - `public/audio/learn-money-part-4/master_audio.wav` & `.mp3` (`-13.5 LUFS` ± 0.5 LUFS, True Peak `<= -0.5 dBFS`).
