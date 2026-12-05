# Creative Director Visual Editing Blueprint (Phase 0–5)
## *The Choice Overload Trap: Why More Options Make You Freeze* (`lifethings-part-3`)

**Channel:** Lifethingsxd (`self_improvement`)  
**Series:** *The Hidden Rules of How Life Actually Works* — Part 3  
**Audio Master:** `videos/lifethings-part-3/audio/voiceover_gemini_original.mp3` (`69.670s`, `4180f` @ 60 FPS, `en-us-arlo`)  
**Render Target:** `1080×1920`, **60 FPS**, `4260` frames (`71.00s` incl. `1.94s` resolving tail)

---

## OUTPUT SECTION A — AUDIO ALIGNMENT TABLE & VOCAL SCORE

- **Whisper Model:** `openai-whisper-small-word-timestamps` (`videos/lifethings-part-3/audio/voiceover_alignment.json`)
- **Total Spoken Words:** `170` | **Speech End:** `69.060s` (`f4144`) | **Breath Pauses (`>=200ms`):** `29` | **Emphasis Threshold:** `-20.63 dBFS`

### Annotated Vocal Score (Temporal Skeleton)
```text
Ever stare [!]at a [P]giant [S]menu and walk out hungry?[~] [▮▮▮]
You'd [P]think [!]more [S]choices make [P]picking [S]easy, right?[~] [▮▮▮]
Nope.[~] [▮▮]
[S][!]Here's [P]this [S]sneaky [P][S]trap inside your head.[~] [▮▮▮]
Scientists set up a jam [P][S]table at a [P]grocery store.[~] [▮▮]
[!]First, [▮▮] [P]they [P][!]put [!]out [S]24 [S][!]yummy [S]flavors.[~] [▮▮]
[P][!]Tons of [P][!]people stopped [P]to [P]taste.[~] [▮▮]
[S]Wait, [▮▮] [S]how many [S]actually [P][S]bought a jar?[~] [▮▮▮]
Out [!]of [!]a [!]hundred [P][S]tasters, [▮▮] [!]only [P][S]three [P][S]bought one.[~] [▮▮]
[S]Next [P]day, [▮] [P]they shrank [P]the [P][!]table [P]down [P]to six flavors.[~] [▮▮]
Same [!]shoppers, [▮▮] same [!]jam.[~] [▮▮]
[S][!]Now, [▮] [!]30 out of a hundred [P][S]bought a jar.[~] [▮▮]
[P]That's [P]ten [P][S][!]times [!]more [P]people, [▮] just from cutting [S]choices [P][S]down.[~] [▮▮▮]
Why [P]does [!]your [P][!]brain [S]quit when a [P]table [P]gets [P]too [P]big?[~] [▮▮▮]
[P]Picture your [P][S]brain like a [P]tiny [S]juggler.[~] [▮▮]
[P]Give [!]him [P][!]three snacks [S]and he catches [!]every [!]one.[~] [▮▮]
[P]Toss [!]him [S]24 [S][!]jars at once [S]and he [P][S]panics and [P]drops [P]them [!]all.[~] [▮▮]
[S]Your [P][!]brain [S]hates [P]picking [S]wrong, [▮▮] so it [S]freezes [S]instead.[~] [▮▮▮]
[S]Stuck on [!]a [P][!]giant [!]menu [S]or a chore?[~] [▮▮]
[P]Try [P][!]this cheat code.[~] [▮▮]
[!]Hide [S]everything except your [P]top [P][S]three [S]favorites.[~] [▮▮]
[P][!]Pick [!]one [S]and [P][!]go.[~]
```

### Key Keyframe-Locked Words & Semantic Weights (1–5)
| Word / Phrase | Start–End (s) | Frames @ 60 FPS | Phonetic Marker | Weight | On-Screen? |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `giant` `menu` | `0.94s – 1.80s` | `f0056–f0108` | `[P]` `[S]` | 5 | Yes (`a giant` / `menu` stretch) |
| `hungry?` | `2.62s – 2.92s` | `f0157–f0175` | `[~]` | 5 | Yes (`hungry?` peak slam) |
| `Nope.` | `7.26s – 7.48s` | `f0436–f0449` | `[~]` | 5 | Yes (`NOPE.` peak slam) |
| `24` `yummy flavors` | `15.72s – 17.50s` | `f0943–f1050` | `[S]` `[!]` | 5 | Yes (`24` hinge_3d + `yummy flavors`) |
| `only three` | `25.46s – 26.34s` | `f1528–f1580` | `[!]` `[P]` `[S]` | 5 | Yes (`3` peak shatter) |
| `six flavors` | `30.22s – 30.88s` | `f1813–f1853` | `[P]` | 4 | Yes (`6` `flavors`) |
| `30` `out of a hundred` | `34.62s – 35.66s` | `f2077–f2140` | `[!]` | 5 | Yes (`30 of 100`) |
| `ten times more` | `37.30s – 38.36s` | `f2238–f2302` | `[P]` `[!]` | 5 | Yes (`10X` peak slam + `more`) |
| `tiny juggler` | `46.42s – 47.30s` | `f2785–f2838` | `[P]` `[S]` | 5 | Yes (`tiny` `juggler`) |
| `three snacks` | `48.40s – 48.94s` | `f2904–f2936` | `[P]` `[!]` | 4 | Yes (`3` `easy`) |
| `24 jars` / `drops them all` | `51.42s – 54.92s` | `f3085–f3295` | `[S]` `[!]` `[P]` | 5 | Yes (`24` collide + `drops all`) |
| `freezes instead` | `58.40s – 59.42s` | `f3504–f3565` | `[S]` `[~]` | 4 | Yes (`freezes`) |
| `cheat code` | `63.60s – 64.06s` | `f3816–f3844` | `[P]` `[~]` | 5 | Yes (`cheat` `code` hinge_3d) |
| `top three` / `Pick one and go` | `66.12s – 69.06s` | `f3967–f4144` | `[P]` `[!]` | 5 | Yes (`Top 3` + `Pick one, go.`) |

---

## OUTPUT SECTION B — NARRATIVE ARC & EMOTIONAL TIMELINE

1. **THE HOOK (S01, `f0000–f0200`, `dark` `#080808`):** Instant visceral freeze at a giant menu (`#D32F2F` Crimson).
2. **THE CONTRADICTION (S02, `f0200–f0645`, `light` `#EBEBEB`):** Flips the "more = easy" myth to `NOPE.` (`#D32F2F` Crimson).
3. **THE SETUP (S03, `f0645–f1194`, `accent` `#1E4E79`):** Grocery jam table dare with `24` tempting jars (`#FFF0BD` Warm Glow).
4. **THE TENSION (S04, `f1194–f1652`, `dark` `#080808`):** Shocking reveal—out of `100` tasters, only `3` bought (`#D32F2F` Crimson).
5. **THE PIVOT & CLIMB (S05, `f1652–f2458`, `light` `#EBEBEB`):** Shrinking to `6` flavors skyrockets buyers from `3` to `30` — **`10X` MORE!** (`#22A06B` Mint Emerald).
6. **THE REVELATION PART 1 (S06, `f2458–f3031`, `accent` `#1E4E79`):** Brain = Tiny Juggler easily catching `3` glowing snacks (`#00E5FF` Electric Cyan).
7. **THE REVELATION PART 2 (S07, `f3031–f3591`, `dark` `#080808`):** Toss `24` jars at once → juggler panics, drops them all, brain freezes (`#D32F2F` Crimson).
8. **THE CHEAT CODE SETUP (S08, `f3591–f3865`, `light` `#EBEBEB`):** Bridges giant menu & chores to the simple cheat code (`#22A06B` Mint).
9. **THE RESOLUTION (S09, `f3865–f4260`, `dark` `#080808`):** Playground Pocket Rule — hide all but your **Top 3**, pick one, and go (`#38E1E5` Cyan + `#FFF0BD` Glow).

---

## OUTPUT SECTION C — CHRONOLOGICAL SHOT-BY-SHOT PRODUCTION STORYBOARD

### SCENE 01 — THE HOOK: Giant Menu Freeze (`f0000 – f0200` | `0.00s – 3.33s` | `200f`)
- **LUMINANCE:** `dark` (`#080808`) | **ACCENT:** `#D32F2F` (Crimson)
- **CAMERA:** `slow_push` + `punch_in` impulse at `f155` (`"hungry?"`)
- **KIT / MEDIA SPEC:** `masked_card` (`editorial_arch`) — Real-world photo of person overwhelmed in front of a giant menu board + SVG `TOO MANY?` reticle + `Empty Plate` crimson ring.
- **TYPOGRAPHY STACK:**
  - Line 1: `Stare at` (`authority`, 48px, `#FFFFFF`, `f0`) + `a giant` (`prestige`, 54px, `#FFFFFF`, `f48`) + `menu` (`prestige`, 62px, `#D32F2F`, `f76`, `kinetic: "stretch"`)
  - Line 2: `walk out` (`authority`, 50px, `#B8B8B8`, `f130`) + `hungry?` (`prestige`, 62px, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `f155`, `kinetic: "slam"`, `emphasisTier: "peak"`)
- **ZERO-BLANK-FRAME:** Photo card (`opacity >= 0.90`) + `"Stare at"` visible at `localFrame = 0`.
- **TRANSITION OUT:** `diagonal_slice` (`12f`) inside `[▮▮▮]` pause (`f0175–f0226`).
- **SOUND DESIGN:** Paper menu rustle + subtle tick at `f078` (`"menu"`), directional whoosh at `f0192`.

### SCENE 02 — THE CONTRADICTION: More Choices != Easy (`f0200 – f0645` | `3.33s – 10.75s` | `445f`)
- **LUMINANCE:** `light` (`#EBEBEB`) | **ACCENT:** `#D32F2F` (Crimson)
- **CAMERA:** `gentle_pullback` + `whip_snap` at `f236` (`"Nope."`)
- **KIT / MEDIA SPEC:** `pure_svg` (`SceneProps`) — Floating choice pills (`A / B / C / D / E...`) snapping into crimson `X` lock around a clean geometric brain trapdoor.
- **TYPOGRAPHY STACK:**
  - Line 1: `More` (`prestige`, 56px, `#191919`, `f0`) + `choices` (`authority`, 52px, `#191919`, `f63`) + `=` (`human`, 56px, `#525252`, `f100`) + `easy?` (`authority`, 52px, `#525252`, `f127`)
  - Line 2: `NOPE.` (`monument`, 66px, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `f234`, `kinetic: "slam"`, `emphasisTier: "peak"`) + `Sneaky trap.` (`authority`, 50px, `#191919`, `f318`)
- **TRANSITION OUT:** `whip_pan_right` (`10f`) inside `[▮▮▮]` pause (`f0617–f0673`).
- **SOUND DESIGN:** UI click at `f0248` (`"more"`), heavy dry thud at `f0436` (`"Nope."`), whoosh at `f0636`.

### SCENE 03 — THE SETUP: Grocery Jam Table (`f0645 – f1194` | `10.75s – 19.90s` | `549f`)
- **LUMINANCE:** `accent` (`#1E4E79`) | **ACCENT:** `#FFF0BD` (Warm Glow)
- **CAMERA:** `pan_lr` + `punch_in` at `f298` (`"24"`)
- **KIT / MEDIA SPEC:** `masked_card` (`diagonal_wipe`) — Real photo of colorful gourmet jam jars on grocery display + SVG `24 FLAVORS` golden shelf badge + shopper footsteps ripple (`f445`).
- **TYPOGRAPHY STACK:**
  - Line 1: `Grocery` (`authority`, 52px, `#FFFFFF`, `f0`) + `jam` (`prestige`, 60px, `#FFF0BD`, `f81`) + `table` (`authority`, 52px, `#BFD7ED`, `f99`)
  - Line 2: `24` (`monument`, 66px, `#080808`, `highlightBoxColor: #FFF0BD`, `f296`, `kinetic: "hinge_3d"`, `emphasisTier: "peak"`) + `yummy flavors` (`authority`, 50px, `#FFFFFF`, `f341`)
- **TRANSITION OUT:** `floor_dive` (`12f`) inside `[▮▮]` pause (`f1171–f1217`).
- **SOUND DESIGN:** Glass jar clink at `f0728`, shimmer burst at `f0943` (`"24"`), footsteps tick at `f1117`, dive thud at `f1186`.

### SCENE 04 — THE TENSION: Only 3 Bought (`f1194 – f1652` | `19.90s – 27.53s` | `458f`)
- **LUMINANCE:** `dark` (`#080808`) | **ACCENT:** `#D32F2F` (Crimson)
- **CAMERA:** `slow_push` + `shake` impulse at `f355` (`"three"`)
- **KIT / MEDIA SPEC:** `pure_svg` (`SceneProps`) — `10×10` grid of `100` crisp circles; `97` dim down into shadows on `f332`, leaving just **3** glowing crimson `#D32F2F` circles pulsing inside the `100` grid.
- **TYPOGRAPHY STACK:**
  - Line 1: `How many` (`authority`, 52px, `#FFFFFF`, `f0`) + `bought` (`prestige`, 58px, `#B8B8B8`, `f122`) + `a jar?` (`authority`, 52px, `#B8B8B8`, `f140`)
  - Line 2: `Only` (`authority`, 52px, `#FFFFFF`, `f332`) + `3 of 100` (`monument`, 68px, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `f353`, `kinetic: "shatter"`, `emphasisTier: "peak"`)
- **TRANSITION OUT:** `epiphany_flash` (`10f`) inside `[▮▮]` pause (`f1632–f1672`).
- **SOUND DESIGN:** Soft tick at `f1440` (`"hundred"`), sharp drop thud at `f1549` (`"three"`), flash shimmer at `f1645`.

### SCENE 05 — THE PIVOT & CLIMB: Shrank to 6 Flavors ➔ 10X More (`f1652 – f2458` | `27.53s – 40.97s` | `806f`)
- **LUMINANCE:** `light` (`#EBEBEB`) | **ACCENT:** `#22A06B` (Mint/Emerald)
- **CAMERA:** `gentle_pullback` + `punch_in` at `f586` (`"ten times"`)
- **KIT / MEDIA SPEC:** `hero_cutout` (`CutoutSubject`) + `SceneProps` — Isolated studio glass jam jar cutout (`rembg`) + animated `6` vs `24` shelf shrink & `3` → `30` (`10X`) Mint Emerald bar surge!
- **TYPOGRAPHY STACK:**
  - Line 1: `Shrank to` (`authority`, 52px, `#191919`, `f0`) + `6` (`monument`, 64px, `#22A06B`, `f159`) + `flavors` (`authority`, 52px, `#525252`, `f178`)
  - Line 2: `30 of 100` (`prestige`, 58px, `#191919`, `f423`) + `10X` (`monument`, 68px, `#FFFFFF`, `highlightBoxColor: #22A06B`, `f584`, `kinetic: "slam"`, `emphasisTier: "peak"`) + `more` (`authority`, 52px, `#191919`, `f634`)
- **TRANSITION OUT:** `whip_pan_left` (`10f`) inside `[▮▮▮]` pause (`f2425–f2490`).
- **SOUND DESIGN:** Crisp snap at `f1813` (`"six"`), ascending shimmer at `f2077` (`"30"`), bright celebratory chord + impact at `f2257` (`"times"`), whip whoosh at `f2450`.

### SCENE 06 — THE REVELATION PART 1: Tiny Brain Juggler (`3` Snacks) (`f2458 – f3031` | `40.97s – 50.52s` | `573f`)
- **LUMINANCE:** `accent` (`#1E4E79`) | **ACCENT:** `#00E5FF` (Electric Cyan)
- **CAMERA:** `slow_push`
- **KIT / MEDIA SPEC:** `pure_svg` (`SceneProps`) — Playful stylized **Brain Juggler** character smoothly tossing and catching `3` glowing Electric Cyan `#00E5FF` snacks in a rhythmic figure-8 arc.
- **TYPOGRAPHY STACK:**
  - Line 1: `Brain =` (`authority`, 52px, `#FFFFFF`, `f0`) + `tiny` (`human`, 64px, `#00E5FF`, `f325`) + `juggler` (`prestige`, 58px, `#FFFFFF`, `f343`)
  - Line 2: `3 snacks` (`monument`, 60px, `#00E5FF`, `f444`) + `catches` (`authority`, 52px, `#FFFFFF`, `f510`) + `every one` (`prestige`, 56px, `#BFD7ED`, `f523`, `kinetic: "stretch"`)
- **TRANSITION OUT:** `diagonal_slice` (`12f`) inside `[▮▮]` pause (`f3012–f3050`).
- **SOUND DESIGN:** Playful marimba/pluck pops on each juggled catch (`f2904`, `f2940`, `f2983`), slice whoosh at `f3024`.

### SCENE 07 — THE REVELATION PART 2: 24 Jars Dropped & Brain Freeze (`f3031 – f3591` | `50.52s – 59.85s` | `560f`)
- **LUMINANCE:** `dark` (`#080808`) | **ACCENT:** `#D32F2F` (Crimson)
- **CAMERA:** `pan_rl` + `impact_jolt` at `f227` (`"drops"`) + `shake` at `f473` (`"freezes"`)
- **KIT / MEDIA SPEC:** `pure_svg` (`SceneProps`) — `24` crimson/amber jam jars rain down onto the Tiny Brain Juggler; he panics, drops all `24` jars clattering to the floor, and freezes inside a jagged crimson ice crystal!
- **TYPOGRAPHY STACK:**
  - Line 1: `24` (`monument`, 66px, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `f52`, `kinetic: "collide"`, `emphasisTier: "peak"`) + `jars` (`prestige`, 58px, `#D32F2F`, `f81`) + `dropped` (`authority`, 52px, `#B8B8B8`, `f225`)
  - Line 2: `Brain` (`authority`, 52px, `#FFFFFF`, `f326`) + `freezes` (`prestige`, 62px, `#D32F2F`, `f471`, `kinetic: "tremble"`, `emphasisTier: "peak"`)
  - *(Zero-Blank-Frame at `f0`: Line 1 `"24"` starts at `f0` (`sceneFrameOffset: 0`) so frame 0 is immediately populated!)*
- **TRANSITION OUT:** `z_tumble` (`12f`) inside `[▮▮▮]` pause (`f3565–f3617`).
- **SOUND DESIGN:** Rapid jar cascade ticks (`f3085–f3220`), heavy drop thud at `f3258` (`"drops"`), icy lock click at `f3504` (`"freezes"`), z-tumble whoosh at `f3582`.

### SCENE 08 — THE CHEAT CODE BRIDGE: Shrink The Menu (`f3591 – f3865` | `59.85s – 64.42s` | `274f`)
- **LUMINANCE:** `light` (`#EBEBEB`) | **ACCENT:** `#22A06B` (Mint/Emerald)
- **CAMERA:** `slow_push`
- **KIT / MEDIA SPEC:** `masked_card` (`iris_circle`) — Real photo of minimalist open notebook & pen on desk + glowing `CHEAT CODE` Mint Emerald callout badge.
- **TYPOGRAPHY STACK:**
  - Line 1: `Menu` (`authority`, 54px, `#191919`, `f0`) + `or` (`human`, 58px, `#525252`, `f110`) + `chore?` (`prestige`, 58px, `#191919`, `f143`)
  - Line 2: `Try this` (`authority`, 50px, `#525252`, `f198`) + `cheat code` (`monument`, 62px, `#FFFFFF`, `highlightBoxColor: #22A06B`, `f223`, `kinetic: "hinge_3d"`, `emphasisTier: "peak"`)
- **TRANSITION OUT:** `epiphany_flash` (`10f`) inside `[▮▮]` pause (`f3844–f3886`).
- **SOUND DESIGN:** Crisp pen click at `f3682`, bright epiphany chime at `f3858`.

### SCENE 09 — THE RESOLUTION: Top 3 Favorites ➔ Pick One & Go (`f3865 – f4260` | `64.42s – 71.00s` | `395f`)
- **LUMINANCE:** `dark` (`#080808`) | **ACCENT:** `#38E1E5` (Resolution Cyan) + `#FFF0BD` (Warm Monitor Glow)
- **CAMERA:** `gentle_pullback` + `punch_in` at `f211` (`"Pick one"`)
- **KIT / MEDIA SPEC:** `pure_svg` (`SceneProps`) — Cluttered grid of `12` greyed option tiles dissolves smoothly away, leaving **3 crisp glowing Top-3 cards**; card `#1` snaps bright Resolution Cyan `#38E1E5` with a warm `#FFF0BD` checkmark + compliant `24px` educational footer inside Safe-Zone.
- **TYPOGRAPHY STACK:**
  - Line 1: `Keep your` (`authority`, 50px, `#B8B8B8`, `f0`) + `TOP 3` (`monument`, 68px, `#080808`, `highlightBoxColor: #38E1E5`, `f100`, `kinetic: "slam"`, `emphasisTier: "peak"`)
  - Line 2: `Pick one` (`prestige`, 62px, `#FFF0BD`, `f209`) + `and` (`human`, 56px, `#B8B8B8`, `f232`) + `GO.` (`monument`, 68px, `#38E1E5`, `f267`, `kinetic: "hinge_3d"`, `emphasisTier: "peak"`)
- **TRANSITION OUT:** `resolving_fade` (`45f`, final `0.75s` tail only).
- **SOUND DESIGN:** Soft card-sweep whoosh at `f3904`, crisp lock chime at `f4076` (`"Pick one"`), warm sub-thud + resolving Rhodes tail at `f4134` (`"go"`).

---

## OUTPUT SECTION D — TRANSITION SEQUENCE DIAGRAM

```text
[S01 Dark #080808] ──diagonal_slice (f0200, 12f)──▶ [S02 Light #EBEBEB]
       ──whip_pan_right (f0645, 10f)──▶ [S03 Accent #1E4E79]
       ──floor_dive (f1194, 12f)──▶ [S04 Dark #080808]
       ──epiphany_flash (f1652, 10f)──▶ [S05 Light #EBEBEB]
       ──whip_pan_left (f2458, 10f)──▶ [S06 Accent #1E4E79]
       ──diagonal_slice (f3031, 12f)──▶ [S07 Dark #080808]
       ──z_tumble (f3591, 12f)──▶ [S08 Light #EBEBEB]
       ──epiphany_flash (f3865, 10f)──▶ [S09 Dark #080808]
       ──resolving_fade (45f)──▶ [END f4260]
```

---

## OUTPUT SECTION E — PRODUCTION ASSET MANIFEST

- **Real-World Photos / Cutouts (`scripts/lifethings_part_3_visual_brief.json` -> `src/lifethings-part-3/assetManifest.ts`):**
  1. `s01_giant_menu_hook`: `masked_card` (`editorial_arch`) — Person looking at giant restaurant/cafe menu board.
  2. `s03_jam_table_24`: `masked_card` (`diagonal_wipe`) — Colorful rows of glass jam jars at grocery store.
  3. `s05_six_flavors_10x`: `hero_cutout` (`rembg`) — Isolated glass strawberry jam jar cutout.
  4. `s08_cheat_code`: `masked_card` (`iris_circle`) — Minimalist open notebook & pen on desk.
- **Custom 2.5D SVG Props (`src/lifethings-part-3/SceneProps.tsx`):**
  - S02 Choice Pills + Brain Trapdoor, S04 `100` Tasters Grid (`3` vs `97`), S05 `10x` Mint Growth Tower (`3 -> 30`), S06 Brain Juggler (`3` Cyan Snacks), S07 Brain Juggler Overload (`24` Jars Dropped + Ice Freeze), S09 `Top 3` Card Selector (`#1` Locked).
- **Fonts:** `Inter` (`authority`), `Playfair Display` (`prestige`), `Dancing Script` (`human`), `Bebas Neue` (`monument`) via `src/kit/scene/fonts.ts`.
- **Audio Engine:** `scripts/build_lifethings_part_3_audio.py` using `scripts/audio_mixer.py` (`-13.5 LUFS` ± 0.5 LUFS, True Peak `<= -0.5 dBFS`, 84 BPM warm Rhodes bed in Dmaj7/Bm9/Gmaj7/A6).
