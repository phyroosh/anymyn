# Creative Director Visual Editing Blueprint — Part 4: The Open-Tab Brain Trap

## OUTPUT SECTION A: AUDIO ALIGNMENT TABLE & VOCAL SCORE
- **Source:** `videos/lifethings-part-4/audio/voiceover_gemini_original.mp3` (`65.85s`, `3,951` frames @ 60 FPS; master padded to `68.00s` / `4,080` frames)
- **Whisper Alignment:** `videos/lifethings-part-4/audio/voiceover_alignment.json` (`191` words, `22` breath pauses `>=200ms`)
- **Vocal Score:** `videos/lifethings-part-4/audio/vocal_score.md`

## OUTPUT SECTION B: NARRATIVE ARC & EMOTIONAL TIMELINE
1. **S01 (Hook, Dark `#080808`, f0000–f0325):** Lying awake in bed while one chore yells inside your head.
2. **S02 (Contrast, Light `#EBEBEB`, f0325–f0723):** 10 finished checkmarks vs 1 unfinished task screaming.
3. **S03 (Metaphor Setup, Accent `#1E4E79`, f0723–f1137):** Brain as a giant computer with open browser tabs.
4. **S04 (Contrast Calm, Light `#EBEBEB`, f1137–f1518):** Finished homework/room -> Tab gone -> Quiet.
5. **S05 (Tension Spike, Dark `#080808`, f1518–f1808):** Halfway done -> brain hits a glowing red alarm button.
6. **S06 (Science Proof, Light `#EBEBEB`, f1808–f2168):** Unfinished stuff sticks almost `2x` louder.
7. **S07 (Mechanism, Dark `#080808`, f2168–f2626):** Brain hates loose ends; keeps noisy tab flashing up front.
8. **S08 (Real-Life Friction, Light `#EBEBEB`, f2626–f2908):** Can't enjoy a movie when a messy desk/email waits.
9. **S09 (Pivot / Cheat Code, Accent `#1E4E79`, f2908–f3512):** Mute the alarm in 10 seconds with a sticky-note plan (when + where).
10. **S10 (Resolution, Dark `#080808`, f3512–f4080):** "Cool, that's handled." Brain closes the tab.

## OUTPUT SECTION C: CHRONOLOGICAL SHOT-BY-SHOT PRODUCTION STORYBOARD
- **Safe Zone:** `1080×1920` @ 60 FPS; Hero (`Y: 300–760px`), Typography (`Y: 820–1240px`).
- **Zero-Blank-Frame:** Hero + Line 1 visible at `localFrame = 0` in every scene.
- **Luminance Pendulum:** `dark -> light -> accent -> light -> dark -> light -> dark -> light -> accent -> dark`.
- **Hybrid Media (`scripts/media/` + `src/kit/`):**
  - S01: `masked_card` (person lying awake in bed at night + pulsing red alert badge).
  - S03: `masked_card` (laptop screen with many open tabs + cyan brain-tab frame).
  - S08: `masked_card` (messy desk / person distracted from movie night).
  - S09: `hero_cutout` (yellow sticky note & pen cutout + "10 SEC PLAN" mint badge).
  - S02, S04, S05, S06, S07, S10: kinetic SVG props (10 vs 1 checklist, tab closing quiet wave, glowing red alarm button, 2x soundwave meter, flashing front-of-mind tab, clean closed tab).

## OUTPUT SECTION D: TRANSITION SEQUENCE DIAGRAM
`S01(Dark) --diagonal_slice(12f)--> S02(Light) --whip_pan_right(10f)--> S03(Accent) --floor_dive(12f)--> S04(Light) --diagonal_slice(12f)--> S05(Dark) --whip_pan_left(10f)--> S06(Light) --black_hole_iris(10f)--> S07(Dark) --whip_pan_right(10f)--> S08(Light) --epiphany_flash(10f)--> S09(Accent) --diagonal_slice(12f)--> S10(Dark) --resolving_fade(45f)--> END`

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST
- Real-world photos/cutouts resolved offline to `public/assets/lifethings-part-4/` and registered in `src/lifethings-part-4/assetManifest.ts`.
- Master stereo audio mixed at `-13.5 LUFS` (`<= -0.5 dBFS` True Peak) via `scripts/build_lifethings_part_4_audio.py`.
