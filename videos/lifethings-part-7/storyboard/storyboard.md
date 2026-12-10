# Creative Director Visual Editing Blueprint (Phase 0–5)
## `lifethings-part-7` — *The Crooked-Frog Trick: Why Making Something Yourself Makes You Love It 5x More*
- **Channel:** Lifethingsxd (`lifethingsxd`) | **Luminance Palette:** Dark `#080808` / Light `#EBEBEB` / Deep Cobalt `#1E4E79`
- **Master Audio:** `videos/lifethings-part-7/audio/voiceover_gemini_original.mp3` (`70.76s` VO -> `72.20s` / `4,332` frames @ `60 FPS` with `1.72s` resolving tail)
- **Whisper Alignment:** `197` words, `25` breath pauses (`>= 200ms`), speech end `70.48s` (`f4229`)

---

## OUTPUT SECTION A: AUDIO ALIGNMENT TABLE & VOCAL SCORE (HIGHLIGHT ANCHORS)

| Scene | Whisper Window | Frames (`60 FPS`) | Spoken Beat & Key Emphasis `[!]` / `[P]` / `[S]` | Breath Pause Out |
|:---:|:---|:---|:---|:---|
| **S01** | `0.00s – 6.80s` | `f0000 – f0408` (`408f`) | `Why [!]love lumpy paper frog ... five times [!]more than [!]neat store-bought toy?` | `f0385–f0430` (`740ms` `[▮▮]`) |
| **S02** | `6.80s – 13.88s` | `f0408 – f0833` (`425f`) | `Scientists dared [!]two groups ... fold goofy paper frogs ... every [!]frog pretty lumpy` | `f0817–f0850` (`540ms` `[▮▮]`) |
| **S03** | `13.88s – 27.62s` | `f0833 – f1657` (`824f`) | `outside [!]judges offered five cents ... [!]builders think ... Five times [!]more ... [!]pro artist's toy` | `f1631–f1684` (`880ms` `[▮▮▮]`) |
| **S04** | `27.62s – 36.18s` | `f1657 – f2171` (`514f`) | `sneaky secret ... [!]work [!]hard building ... [!]falls in love ... Even if [!]crooked` | `f2148–f2195` (`780ms` `[▮▮]`) |
| **S05** | `36.18s – 46.03s` | `f2171 – f2762` (`591f`) | `snapping wobbly block castle ... two hands ... [!]brain slaps giant [!]gold [!]star` | `f2738–f2785` (`780ms` `[▮▮]`) |
| **S06** | `46.03s – 48.98s` | `f2762 – f2939` (`177f`) | `Here's [!]how [!]to use superpower in real life` | `f2920–f2958` (`640ms` `[▮▮]`) |
| **S07** | `48.98s – 58.93s` | `f2939 – f3536` (`597f`) | `[!]First cooking, studying, tough habit ... Don't [!]buy ready-made ... Build [!]one tiny piece` | `f3517–f3554` (`620ms` `[▮▮]`) |
| **S08** | `58.93s – 65.08s` | `f3536 – f3905` (`369f`) | `Second, [!]watch [!]out trap ... worked hard idea [!]doesn't [!]mean it's great` | `f3880–f3930` (`840ms` `[▮▮▮]`) |
| **S09** | `65.08s – 72.20s` | `f3905 – f4332` (`427f`) | `[!]Build [!]little love good habit ... ask [!]friend before falling for lumpy frog` | Tail `f4229–f4332` (`1.72s`) |

---

## OUTPUT SECTION B: NARRATIVE ARC & EMOTIONAL TIMELINE
- **THE HOOK (S01, Dark):** Opens directly on the `5×` lumpy paper frog vs store toy paradox.
- **THE BRIDGE (S02, Light):** Grounds the dare in real green origami frog cutout (`LUMPY FROG`).
- **THE TENSION (S03, Cobalt):** Outside judges bid `$0.05`; builders value their own lumpy work `5×` higher (`$0.27`).
- **THE REVELATION (S04–S05, Dark -> Light):** Effort sparks brain pride -> real block castle cutout gets a giant `GOLD STAR`.
- **THE PIVOT (S06, Cobalt):** Unlocks `2 REAL RULES`.
- **THE CLIMB / SUPERPOWER (S07, Dark):** Build one tiny piece yourself (`masked_card` cooking/notes) to spark care.
- **THE WARNING (S08, Light):** Crimson `EFFORT ≠ GREAT` guard against creator blind spots.
- **THE RESOLUTION (S09, Dark):** Warm `BUILD A LITTLE + ASK A FRIEND` pocket rule (`resolving_fade` last 45f).

---

## OUTPUT SECTION C: CHRONOLOGICAL SHOT-BY-SHOT PRODUCTION STORYBOARD
- Alternating 9-scene Luminance Pendulum (`dark -> light -> accent -> dark -> light -> accent -> dark -> light -> dark`), max `<= 2` peak kinetic words per scene (`slam`, `hinge_3d`, `stretch`), every transition strictly inside `[▮▮]` Whisper breath pauses, all props/type inside `Y: 280–1280px`, `localFrame = 0` visible.

## OUTPUT SECTION D: TRANSITION SEQUENCE DIAGRAM
`S01(dark) -[whip_pan_right 10f @ f0398]-> S02(light) -[diagonal_slice 12f @ f0821]-> S03(accent) -[black_hole_iris 10f @ f1647]-> S04(dark) -[floor_dive 12f @ f2159]-> S05(light) -[whip_pan_left 10f @ f2752]-> S06(accent) -[epiphany_flash 10f @ f2929]-> S07(dark) -[diagonal_slice 12f @ f3524]-> S08(light) -[z_tumble 12f @ f3893]-> S09(dark) -[resolving_fade 45f @ f4287]`

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST
- **Real-World Assets (`scripts/lifethings_part_7_visual_brief.json`):** S02 folded green paper origami frog cutout (`needs_cutout: true`), S05 colorful toy building-block castle cutout (`needs_cutout: true`), S07 hands-on home cooking / desk study masked photo card (`needs_cutout: false`).
- **Curated Studio SFX (`public/audio/sfx/` via `scripts/sfx_library.py`):** `pop`, `whip`, `paper`, `rotary`, `split_flap`, `spark`, `sub_hit`, `confirm`, `whoosh`, `thock`, `stamp`, `shimmer_swipe`, `double_bubble`, `error_buzz`, `warm_chime`, `chord_swell`.
