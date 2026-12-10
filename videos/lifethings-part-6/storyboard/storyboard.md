# Creative Director Visual Editing Blueprint (Phase 0–5)
## The Hidden Rules of How Life Actually Works — Part 6: The Silent Phone Magnet (`lifethings-part-6`)

**Channel:** Lifethingsxd (`lifethingsxd`)  
**Voiceover Master:** `videos/lifethings-part-6/audio/voiceover_gemini_original.mp3` (`60.690s`, `3,641f` @ 60 FPS, `en-us-arlo`)  
**Total Composition:** `62.300s` (`3,738 frames` @ 60 FPS — includes `1.70s` resolving tail decay from speech end `60.600s`)  
**Design Engine:** Luminance Pendulum (`dark` / `light` / `accent` `#1E4E79`) · 4-Typeface Engine · Optical Transitions · Hybrid `src/kit/` + `scripts/media/`

---

## OUTPUT SECTION A: AUDIO ALIGNMENT TABLE & VOCAL SCORE

- **Source:** `videos/lifethings-part-6/audio/voiceover_alignment.json` & `vocal_score.md` (`openai-whisper-small`, `169` words, `24` breath pauses `>=200ms`, emphasis threshold `-20.21 dBFS`).
- **Perceptual Sync Rule:** Text spans lead vocal onset by `1–2 frames`. Transitions execute strictly inside `[▮]` breath pauses.

| Anchor Word | Start–End (s) | Frames @ 60fps | Markers | Weight (1–5) | On-Screen Treatment |
|:---|:---|:---|:---|:---:|:---|
| `phone face down` / `brain alone` | `0.00s – 4.10s` | `f0000 – f0246` | `[P][!][~]` | 5 | `FACE-DOWN` -> `ALONE?` crimson `slam` (`f0230`) |
| `Nope` / `smarts` / `two groups` | `4.62s – 10.82s` | `f0277 – f0649` | `[!][S][P]` | 5 | `YOUR SMARTS` (`slam` `f0387`) -> `2 GROUPS` |
| `desk` / `different room` | `11.42s – 17.50s` | `f0685 – f1050` | `[P][!][S]` | 5 | `ON THE DESK` -> `OTHER ROOM` |
| `Same people` / `crushed them` | `18.26s – 22.96s` | `f1096 – f1378` | `[S][!][~]` | 5 | `SAME PEOPLE` -> `CRUSHED THEM!` (`slam` `f1326`) |
| `quiet brick` / `brain down` | `23.84s – 27.28s` | `f1430 – f1637` | `[P][S][!]` | 5 | `QUIET BRICK` (`hinge_3d` `f1538`) -> `BRAIN DOWN?` |
| `block tower` / `puppy` / `half your brain` | `27.86s – 38.84s` | `f1672 – f2330` | `[P][S][!]` | 5 | `BLOCK TOWER` -> `YOUR CHAIR` -> `HALF YOUR BRAIN` (`stretch`) |
| `mystery box` / `guarding` / `text` | `39.72s – 49.30s` | `f2383 – f2958` | `[P][!][~]` | 5 | `MYSTERY BOX` -> `COOL TEXT?` (`shatter` `f2889`) |
| `upside down` / `doesn't save` | `50.16s – 53.38s` | `f3010 – f3203` | `[S][!][P]` | 5 | `UPSIDE DOWN` -> `DOESN'T SAVE` (`slam` `f3104`) |
| `cheat code` / `another room` | `53.92s – 60.60s` | `f3235 – f3636` | `[S][!][~]` | 5 | `CHEAT CODE` -> `ANOTHER ROOM!` (`slam` `f3605`) |

---

## OUTPUT SECTION B: NARRATIVE ARC & EMOTIONAL TIMELINE

1. **S01 (`0.00–4.35s`, `dark`) — THE HOOK:** Face-down and silent on your desk? Think it's leaving your brain alone?
2. **S02 (`4.35–11.12s`, `light`) — THE DARE:** Nope—still stealing your smarts. Two groups tested on tough brain puzzles.
3. **S03 (`11.12–17.88s`, `accent`) — THE SETUP:** Group 1 left silent phones on the desk; Group 2 left them in a different room.
4. **S04 (`17.88–23.40s`, `dark`) — THE SCORE SHOCK:** Same people, same puzzles—yet the no-phone room crushed them!
5. **S05 (`23.40–27.57s`, `light`) — THE MYSTERY:** Why is a totally quiet brick slowing your brain down?
6. **S06 (`27.57–39.27s`, `accent`) — THE TOY ANALOGY:** Building blocks while a puppy sits under your chair eyeing your snacks!
7. **S07 (`39.27–49.73s`, `dark`) — THE MECHANISM:** Phone = puppy / shiny mystery box—your brain stays busy guarding for a text.
8. **S08 (`49.73–53.65s`, `light`) — THE MYTH BUST:** Flipping your screen upside down doesn't save your focus at all.
9. **S09 (`53.65–62.30s`, `dark`) — THE RESOLUTION:** Pocket Rule: Don't just flip your phone over—leave it in another room!

---

## OUTPUT SECTION C: CHRONOLOGICAL SHOT-BY-SHOT PRODUCTION STORYBOARD

### SCENE 01 — `s01_face_down_hook` (`f0000 – f0261`, `261f`, `dark`)
- **KIT / MEDIA SPEC:** `masked_card` (wooden study desk with smartphone face-down photo `editorial_arch`) + SVG crimson magnetic pulse rings (`"STEALING FOCUS"`).
- **TRANSITION OUT:** `whip_pan_right` (`10f`) in pause `f0246 – f0277`.

### SCENE 02 — `s02_two_group_puzzle_dare` (`f0261 – f0667`, `406f`, `light`)
- **KIT / MEDIA SPEC:** `pure_svg` — Two side-by-side puzzle challenge tiles (`GROUP 1` vs `GROUP 2`) with rotating crisp puzzle pieces.
- **TRANSITION OUT:** `diagonal_slice` (`12f`) in pause `f0649 – f0685`.

### SCENE 03 — `s03_desk_vs_other_room` (`f0667 – f1073`, `406f`, `accent` `#1E4E79`)
- **KIT / MEDIA SPEC:** `pure_svg` — Split room map: phone pulsing crimson on Desk (`GROUP 1`) vs phone locked behind closed Door (`GROUP 2: OTHER ROOM`).
- **TRANSITION OUT:** `floor_dive` (`12f`) in pause `f1050 – f1096`.

### SCENE 04 — `s04_no_phone_crushed_them` (`f1073 – f1404`, `331f`, `dark`)
- **KIT / MEDIA SPEC:** `pure_svg` — Animated vertical score bars comparing Desk Group vs surging Electric Cyan `NO PHONE` bar.
- **TRANSITION OUT:** `whip_pan_left` (`10f`) in pause `f1378 – f1430`.

### SCENE 05 — `s05_quiet_brick_drain` (`f1404 – f1654`, `250f`, `light`)
- **KIT / MEDIA SPEC:** `pure_svg` — Minimal dark silent phone slab next to draining crimson focus meter (`"QUIET BRICK"`).
- **TRANSITION OUT:** `diagonal_slice` (`12f`) in pause `f1637 – f1672`.

### SCENE 06 — `s06_puppy_under_chair` (`f1654 – f2356`, `702f`, `accent` `#1E4E79`)
- **KIT / MEDIA SPEC:** `hero_cutout` (cute curious puppy photo cutout `needs_cutout: true`) + SVG colorful toy block tower & sandwich badge + callout `"HALF YOUR BRAIN"` (`trigger_frame_offset: 570`).
- **TRANSITION OUT:** `epiphany_flash` (`10f`) in pause `f2330 – f2383`.

### SCENE 07 — `s07_mystery_box_guard` (`f2356 – f2984`, `628f`, `dark`)
- **KIT / MEDIA SPEC:** `pure_svg` — Glowing mystery box morphing into radar pings (`"COOL TEXT?"`) draining half a glowing brain battery.
- **TRANSITION OUT:** `black_hole_iris` (`10f`) in pause `f2958 – f3010`.

### SCENE 08 — `s08_upside_down_fail` (`f2984 – f3219`, `235f`, `light`)
- **KIT / MEDIA SPEC:** `pure_svg` — Phone flipping 180° with bold crimson `X` strike proving magnetic waves still pierce through.
- **TRANSITION OUT:** `z_tumble` (`12f`) in pause `f3203 – f3235`.

### SCENE 09 — `s09_other_room_resolution` (`f3219 – f3738`, `519f`, `dark`)
- **KIT / MEDIA SPEC:** `pure_svg` — Closed doorway shield (`OTHER ROOM`) locking phone out while brain core hits radiant `100% FOCUS`, with compliant `24px` educational disclaimer.
- **TRANSITION OUT:** `resolving_fade` (`45f`) at `f3693 – f3738`.
