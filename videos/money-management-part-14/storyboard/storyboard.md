# Creative Director Visual Editing Blueprint — Part 14: The Subscription Leak

## OUTPUT SECTION A: AUDIO ALIGNMENT TABLE & VOCAL SCORE
- **Source:** `videos/money-management-part-14/audio/voiceover_gemini_original.mp3` (`59.00s`, `3,540` frames @ 60 FPS; master padded to `61.00s` / `3,660` frames for final reverb & resolving fade)
- **Whisper Alignment:** `videos/money-management-part-14/audio/voiceover_alignment.json` (`182` words, `22` breath pauses `>=200ms`)
- **Vocal Score:** `videos/money-management-part-14/audio/vocal_score.md`

## OUTPUT SECTION B: NARRATIVE ARC & EMOTIONAL TIMELINE
1. **S01 (Hook, Dark `#080808`, f0000–f0292):** `$80/mo` guess vs "check your bank bill" shock.
2. **S02 (Bridge, Light `#EBEBEB`, f0292–f0648):** Guess `$80` vs Real `Over $200` (`$219` US avg).
3. **S03 (Metaphor Setup, Accent `#085B3A`, f0648–f0955):** Wallet as a big water bucket.
4. **S04 (Tension 1, Dark `#080808`, f0955–f1208):** One `$5` pinhole drip looks harmless.
5. **S05 (Blindfold, Light `#EBEBEB`, f1208–f1426):** Autopay drains cash while you sleep.
6. **S06 (Escalation, Dark `#080808`, f1426–f2000):** Music, forgotten free trial, cloud, games, delivery stack pinholes.
7. **S07 (Annual Shock, Light `#EBEBEB`, f2000–f2346):** `$1,600` per year pouring out (`$1,596` rounded).
8. **S08 (Friction, Dark `#080808`, f2346–f2590):** Companies hide the cancel button in a maze.
9. **S09 (Pivot / Step 1, Accent `#085B3A`, f2590–f3098):** Two-minute cheat code — scroll bank bill & cut unused apps.
10. **S10 (Resolution / Step 2, Dark `#080808`, f3098–f3660):** Cancel right after starting any free trial — keep the free week, stop the drip.

## OUTPUT SECTION C: CHRONOLOGICAL SHOT-BY-SHOT PRODUCTION STORYBOARD
- **Safe Zone:** `1080×1920` @ 60 FPS; Hero (`Y: 300–760px`), Typography (`Y: 820–1240px`), Top/Bottom dead-zones strictly clear.
- **Zero-Blank-Frame:** Every scene displays Hero + Line 1 at `localFrame = 0`.
- **Luminance Pendulum:** `dark -> light -> accent -> dark -> light -> dark -> light -> dark -> accent -> dark`.
- **Hybrid Media (`scripts/media/` + `src/kit/`):**
  - S01: `masked_card` (smartphone banking screen photo + `$80?` crimson slam).
  - S03: `hero_cutout` (metal water bucket cutout + SVG emerald water gauge).
  - S05: `masked_card` (person sleeping peacefully at night + autopay zap badge).
  - S09: `hero_cutout` (scissors cutting paper bill cutout + 2-minute checkmark).
  - S02, S04, S06, S07, S08, S10: precision kinetic SVG props (`$80 vs $200+`, pinhole drip bucket, 5 stacking leaks, `$1,600/yr` drain, cancel maze, free-trial toggle switch).

## OUTPUT SECTION D: TRANSITION SEQUENCE DIAGRAM
`S01(Dark) --diagonal_slice(12f)--> S02(Light) --whip_pan_right(10f)--> S03(Accent) --floor_dive(12f)--> S04(Dark) --diagonal_slice(12f)--> S05(Light) --whip_pan_left(10f)--> S06(Dark) --black_hole_iris(10f)--> S07(Light) --whip_pan_right(10f)--> S08(Dark) --epiphany_flash(10f)--> S09(Accent) --diagonal_slice(12f)--> S10(Dark) --resolving_fade(45f)--> END`

## OUTPUT SECTION E: PRODUCTION ASSET MANIFEST
- Real-world photos/cutouts resolved offline to `public/assets/money-management-part-14/` and registered in `src/money-management-part-14/assetManifest.ts`.
- Master stereo audio mixed at `-13.5 LUFS` (`<= -0.5 dBFS` True Peak) via `scripts/build_money_management_part_14_audio.py`.
