# Creative Director Visual Editing Blueprint (Phase 0–5)
## The Sticky-Bubblegum Brain Trap: Why One Mean Comment Ruins Ten Nice Ones (`lifethings-part-5`)

**Channel:** Lifethingsxd (`lifethingsxd`)  
**Voiceover Master:** `videos/lifethings-part-5/audio/voiceover_gemini_original.mp3` (`69.740s`, `4,184f` @ 60 FPS, `en-us-arlo`)  
**Total Composition:** `71.000s` (`4,260 frames` @ 60 FPS — includes `1.68s` resolving tail decay from speech end `69.32s`)  
**Design Engine:** Luminance Pendulum (`dark` / `light` / `accent` `#1E4E79`) · 4-Typeface Engine · Optical Transitions · Hybrid `src/kit/` + `scripts/media/`

---

## OUTPUT SECTION A: AUDIO ALIGNMENT TABLE & VOCAL SCORE

- **Source:** `videos/lifethings-part-5/audio/voiceover_alignment.json` & `vocal_score.md` (`openai-whisper-small`, `187` words, `25` breath pauses `>=200ms`, emphasis threshold `-19.81 dBFS`).
- **Perceptual Sync Rule:** Text spans lead vocal onset by `1–2 frames` (`16–33ms`). Transitions execute strictly inside `[▮]` pauses.

| Anchor Word | Start–End (s) | Frames @ 60fps | Markers | Weight (1–5) | On-Screen Treatment |
|:---|:---|:---|:---|:---:|:---|
| `10 compliments` / `1 grumpy` | `0.62s – 6.18s` | `f0037 – f0371` | `[S][P][~]` | 5 | `10 WINS` vs `1 GRUMPY` crimson `slam` (`f0302`) |
| `Yep` / `10 wins` | `9.50s – 13.74s` | `f0570 – f0824` | `[!][P][S]` | 5 | `YEP!` (`#D32F2F`) -> `1 TINY STING` (`slam` `f0918`) |
| `ice slide` / `Woosh` | `24.86s – 27.22s` | `f1492 – f1633` | `[S][!][~]` | 5 | `ICE SLIDE` (`stretch` `f1490`) -> `WHOOSH!` (`slam` `f1569`) |
| `purple bubblegum` | `29.70s – 32.64s` | `f1782 – f1958` | `[P][!][~]` | 5 | `STICKY` -> `BUBBLEGUM` (`slam` `f1804`) |
| `flower` / `hidden snake` | `37.90s – 40.92s` | `f2274 – f2455` | `[S][~]` | 5 | `FLOWER` (calm) vs `SNAKE!` (`tremble` / `slam` `f2385`) |
| `like glue` | `44.38s – 47.12s` | `f2663 – f2827` | `[P][S][~]` | 5 | `GRABS BAD` (`#FFF0BD`) -> `LIKE GLUE` (`slam` `f2661`) |
| `five good moments` | `48.56s – 52.22s` | `f2914 – f3133` | `[S][!][~]` | 5 | `5 GOOD` (`slam` `f2912`) vs `1 BAD` (`#D32F2F`) |
| `10 seconds` / `photo` | `58.68s – 63.88s` | `f3521 – f3833` | `[P][!][~]` | 5 | `PAUSE 10s` (`slam` `f3476`) -> `PHOTO` (`stretch` `f3814`) |
| `hit save` / `stick too` | `66.30s – 69.32s` | `f3978 – f4159` | `[S][P][~]` | 5 | `HIT SAVE` (`hinge_3d` `f3976`) -> `GOOD STICKS` |

---

## OUTPUT SECTION B: NARRATIVE ARC & EMOTIONAL TIMELINE

1. **S01 (`0.00–9.20s`, `dark`) — THE HOOK:** `10` awesome compliments vs `1` tiny grumpy comment keeping you awake.
2. **S02 (`9.20–19.27s`, `light`) — THE PUZZLE:** Yep, that grumpy one! Why does your brain hug `1` tiny sting over `10` wins?
3. **S03 (`19.27–27.60s`, `accent`) — TRAP #1 (ICE SLIDE):** Two brain traps: good news lands on a slippery ice slide (`WHOOSH!`).
4. **S04 (`27.60–32.93s`, `dark`) — TRAP #2 (BUBBLEGUM):** Bad news lands like sticky purple bubblegum on your shoe—can't shake it off.
5. **S05 (`32.93–41.20s`, `light`) — SURVIVAL REASON:** Built to save your life: missing a flower is fine, missing a snake isn't!
6. **S06 (`41.20–47.43s`, `accent`) — THE GUARD:** Survival guard grabs bad stuff like glue while nice wins slide right past.
7. **S07 (`47.43–55.70s`, `dark`) — THE 5:1 SCALE:** It takes `5` good moments just to balance out `1` bad moment.
8. **S08 (`55.70–64.25s`, `light`) — THE 10-SEC CHEAT CODE:** Hit pause for `10` seconds on every win—soak it in like taking a photo!
9. **S09 (`64.25–71.00s`, `dark`) — THE RESOLUTION:** Gives your brain time to hit `SAVE` so good wins finally stick too!

---

## OUTPUT SECTION C: CHRONOLOGICAL SHOT-BY-SHOT PRODUCTION STORYBOARD

### SCENE 01 — `s01_ten_vs_one_hook`
- **TIMELINE:** `f0000 – f0552` (`0.00s – 9.20s`, `552f`)
- **BEAT & LUMINANCE:** **THE HOOK** · `dark` (`#080808`)
- **KIT / MEDIA SPEC:** `masked_card` (person looking at phone screen at night) + pulsing crimson notification alert ring (`Scene01PhoneAlertOverlay`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..290`): `10` (`monument`, `f0`, `#22A06B`) `nice wins.` (`authority`, `f53`, `#FFFFFF`) / `1 GRUMPY` (`monument`, `f300`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "slam"`, `emphasisTier: "peak"`); Sub-beat B (`385..552`): `Stays` (`authority`, `f404`, `#B8B8B8`) `ALL NIGHT?` (`monument`, `f497`, `#D32F2F`).
- **TRANSITION OUT:** `diagonal_slice` (`12f`) in pause `f0533 – f0570`.

### SCENE 02 — `s02_grumpy_one_stays`
- **TIMELINE:** `f0552 – f1156` (`9.20s – 19.27s`, `604f`)
- **BEAT & LUMINANCE:** **THE PUZZLE** · `light` (`#EBEBEB`)
- **KIT / MEDIA SPEC:** `pure_svg` — Ten floating mint win stars (`10 ✓`) ignored while brain spotlight hugs `1` spiky crimson sting badge (`1 !`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..125`): `YEP —` (`monument`, `f0`, `#D32F2F`) `grumpy one.` (`authority`, `f60`, `#191919`); Sub-beat B (`130..604`): `Tosses 10 wins` (`authority`, `f184`, `#525252`) / `HUGS 1 STING.` (`monument`, `f342`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "slam"`, `emphasisTier: "peak"`).
- **TRANSITION OUT:** `whip_pan_right` (`10f`) in pause `f1132 – f1181`.

### SCENE 03 — `s03_two_traps_ice_slide`
- **TIMELINE:** `f1156 – f1656` (`19.27s – 27.60s`, `500f`)
- **BEAT & LUMINANCE:** **TRAP #1 (ICE SLIDE)** · `accent` (`#1E4E79`)
- **KIT / MEDIA SPEC:** `pure_svg` — Steep glossy cyan **ICE SLIDE** sending bright golden star wins zipping downward and off-screen (`WHOOSH!`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..225`): `2` (`monument`, `f0`, `#00E5FF`) `brain traps.` (`authority`, `f93`, `#FFFFFF`); Sub-beat B (`235..500`): `Good news =` (`authority`, `f242`, `#BFD7ED`) / `ICE SLIDE!` (`monument`, `f334`, `#080808`, `highlightBoxColor: #00E5FF`, `kinetic: "stretch"`, `wordEndFrameOffset: 380`) + `WHOOSH` (`f413`, `slam`, `peak`).
- **TRANSITION OUT:** `floor_dive` (`12f`) in pause `f1633 – f1680`.

### SCENE 04 — `s04_sticky_bubblegum_shoe`
- **TIMELINE:** `f1656 – f1976` (`27.60s – 32.93s`, `320f`)
- **BEAT & LUMINANCE:** **TRAP #2 (BUBBLEGUM)** · `dark` (`#080808`)
- **KIT / MEDIA SPEC:** `hero_cutout` (colorful sneaker cutout `needs_cutout: true`) + SVG gooey stretchy purple bubblegum splat stuck to sole + callout `"STUCK TIGHT"` (`trigger_frame_offset: 148`, `#C084FC`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..215`): `Bad news =` (`authority`, `f0`, `#B8B8B8`) / `BUBBLEGUM` (`monument`, `f148`, `#FFFFFF`, `highlightBoxColor: #9333EA`, `kinetic: "slam"`, `emphasisTier: "peak"`); Sub-beat B (`225..320`): `Can't` (`authority`, `f246`, `#D32F2F`) `shake it off.` (`authority`, `f268`, `#FFFFFF`).
- **TRANSITION OUT:** `whip_pan_left` (`10f`) in pause `f1958 – f1994`.

### SCENE 05 — `s05_flower_vs_snake`
- **TIMELINE:** `f1976 – f2472` (`32.93s – 41.20s`, `496f`)
- **BEAT & LUMINANCE:** **SURVIVAL REASON** · `light` (`#EBEBEB`)
- **KIT / MEDIA SPEC:** `pure_svg` — Calm green flower on left (`OK TO MISS`) vs. coiled crimson/dark snake inside warning triangle on right (`ALERT!`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..240`): `Built to` (`authority`, `f0`, `#525252`) `SAVE YOU.` (`monument`, `f165`, `#1E4E79`); Sub-beat B (`245..496`): `Miss flower = fine.` (`authority`, `f260`, `#22A06B`) / `MISS SNAKE = BAD!` (`monument`, `f409`, `#FFFFFF`, `highlightBoxColor: #D32F2F`, `kinetic: "slam"`, `emphasisTier: "peak"`).
- **TRANSITION OUT:** `black_hole_iris` (`10f`) in pause `f2455 – f2489`.

### SCENE 06 — `s06_survival_guard_glue`
- **TIMELINE:** `f2472 – f2846` (`41.20s – 47.43s`, `374f`)
- **BEAT & LUMINANCE:** **THE GUARD** · `accent` (`#1E4E79`)
- **KIT / MEDIA SPEC:** `pure_svg` — Brain survival shield clutching dark spiky badge (`GLUE`) while shining stars bounce off slippery side rail.
- **TYPOGRAPHY STACK:** Line 1 `Survival` (`authority`, `f0`, `#BFD7ED`) `guard` (`authority`, `f76`, `#FFFFFF`); Line 2 `BAD = GLUE` (`monument`, `f189`, `#080808`, `highlightBoxColor: #FFF0BD`, `kinetic: "slam"`, `emphasisTier: "peak"`).
- **TRANSITION OUT:** `epiphany_flash` (`10f`) in pause `f2827 – f2866`.

### SCENE 07 — `s07_five_to_one_scale`
- **TIMELINE:** `f2846 – f3342` (`47.43s – 55.70s`, `496f`)
- **BEAT & LUMINANCE:** **THE 5:1 SCALE** · `dark` (`#080808`)
- **KIT / MEDIA SPEC:** `pure_svg` — Brass balance scale: `5` mint positive stars stacking onto left pan to level `1` heavy crimson negative block on right pan!
- **TYPOGRAPHY STACK:** Sub-beat A (`0..295`): `Takes` (`authority`, `f0`, `#B8B8B8`) `5 GOOD` (`monument`, `f66`, `#22A06B`, `kinetic: "slam"`, `emphasisTier: "peak"`) / `to balance 1 bad.` (`authority`, `f175`, `#D32F2F`); Sub-beat B (`305..496`): `How do wins` (`authority`, `f319`, `#FFFFFF`) `STICK?` (`monument`, `f450`, `#00E5FF`).
- **TRANSITION OUT:** `whip_pan_right` (`10f`) in pause `f3319 – f3365`.

### SCENE 08 — `s08_ten_second_photo_pause`
- **TIMELINE:** `f3342 – f3855` (`55.70s – 64.25s`, `513f`)
- **BEAT & LUMINANCE:** **THE 10-SEC CHEAT CODE** · `light` (`#EBEBEB`)
- **KIT / MEDIA SPEC:** `hero_cutout` (retro camera cutout `needs_cutout: true`) + SVG `10s` circular timer ring + callout `"10 SEC PAUSE"` (`trigger_frame_offset: 134`, `#22A06B`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..235`): `Great win?` (`authority`, `f0`, `#191919`) / `PAUSE 10s` (`monument`, `f134`, `#FFFFFF`, `highlightBoxColor: #22A06B`, `kinetic: "slam"`, `emphasisTier: "peak"`); Sub-beat B (`245..513`): `Soak it in` (`authority`, `f335`, `#525252`) / `LIKE A PHOTO.` (`monument`, `f442`, `#1E4E79`, `kinetic: "stretch"`, `wordEndFrameOffset: 491`).
- **TRANSITION OUT:** `z_tumble` (`12f`) in pause `f3833 – f3877`.

### SCENE 09 — `s09_hit_save_resolution`
- **TIMELINE:** `f3855 – f4260` (`64.25s – 71.00s`, `405f`)
- **BEAT & LUMINANCE:** **THE RESOLUTION** · `dark` (`#080808`)
- **KIT / MEDIA SPEC:** `pure_svg` — Glowing cyan **`SAVED!`** shield locking golden win stars safely inside brain memory + compliant `24px` psychology disclaimer (`Baumeister 2001 & Gottman 1994`).
- **TYPOGRAPHY STACK:** Sub-beat A (`0..175`): `Gives your brain` (`authority`, `f0`, `#B8B8B8`) / `TIME TO SAVE.` (`monument`, `f96`, `#38E1E5`, `kinetic: "hinge_3d"`, `emphasisTier: "peak"`); Sub-beat B (`185..405`): `Good wins` (`authority`, `f203`, `#FFFFFF`) / `FINALLY STICK.` (`monument`, `f266`, `#080808`, `highlightBoxColor: #38E1E5`, `kinetic: "stretch"`, `wordEndFrameOffset: 304`).
- **TRANSITION OUT:** `resolving_fade` (`45f`) at end (`f4215 – f4260`).

---

## OUTPUT SECTION D: TRANSITION SEQUENCE DIAGRAM

`S01(dark) --[diagonal_slice 12f @ f0552]--> S02(light) --[whip_pan_right 10f @ f1156]--> S03(accent) --[floor_dive 12f @ f1656]--> S04(dark) --[whip_pan_left 10f @ f1976]--> S05(light) --[black_hole_iris 10f @ f2472]--> S06(accent) --[epiphany_flash 10f @ f2846]--> S07(dark) --[whip_pan_right 10f @ f3342]--> S08(light) --[z_tumble 12f @ f3855]--> S09(dark) --[resolving_fade 45f]--> END(f4260)`

---

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST
- **Real-World Assets (`scripts/lifethings_part_5_visual_brief.json` -> `src/lifethings-part-5/assetManifest.ts`):**
  - `S01`: Person looking at phone at night (`masked_card`)
  - `S04`: Sneaker cutout (`hero_cutout`, `needs_cutout: true`)
  - `S08`: Retro camera cutout (`hero_cutout`, `needs_cutout: true`)
- **Pure SVG Props (`src/lifethings-part-5/SceneProps.tsx`):** `10` vs `1` contrast (S02), slippery ice slide (S03), flower vs. snake radar (S05), survival guard glue (S06), `5:1` balance scale (S07), `SAVED!` shield medallion (S09).
- **Audio Master:** `scripts/build_lifethings_part_5_audio.py` (`-13.5 LUFS`, `<= -0.5 dBFS` True Peak).
