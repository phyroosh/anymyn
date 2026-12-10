---
name: longform-video-director
description: >-
  End-to-end ANYMYN Long-Form YouTube Video pipeline (16:9 Widescreen, 1920x1080
  @ 60 FPS, Remotion). Adapts ANYMYN's existing Short-Form pipeline (ELI10
  storytelling, chunked Gemini TTS voiceover, Whisper alignment, Vox/Apple
  Creative Director Blueprint with Luminance Pendulum, 4-Typeface Engine,
  Kinetic Choreography, SmartHeroSlot real-world compositing, -13.5 LUFS smart
  audio, 16:9 QC contact sheet, and Studio upload readiness) to widescreen.
metadata:
  version: "2.0"
  project: "ANYMYN"
  format: "longform-16x9"
  tags: longform, 16x9, youtube, remotion, creative-director, chapters, tts, whisper, studio
---

# ANYMYN Long-Form Video Director (16:9 Widescreen @ 60 FPS)

Use this skill whenever the user chooses **Long-Form (16:9 Widescreen)** or asks for a full-length YouTube video (`1920×1080` @ 60 FPS) in `anymyn`.

> **Visual Editing Direction:** Long-form uses the **exact same signature ANYMYN motion-graphics grammar** as Short-Form ([`creative-director-blueprint`](file:///home/phyroosh/anymyn/.agents/skills/creative-director-blueprint/SKILL.md)), adapted cleanly from `1080×1920` to `1920×1080` widescreen:
> - **Luminance Pendulum:** Alternate `dark` (`#080808`), `light` (`#EBEBEB`), and `accent` (`brandTheme.accentBg` / `#085B3A`) — never two consecutive scenes on the same luminance.
> - **4-Typeface Engine:** `authority` (Inter Bold lowercase), `prestige` (Bodoni Moda serif), `human` (Dancing Script), `monument` (Bebas Neue ALL-CAPS).
> - **Single Accent Rule & Highlight Wipes:** `#D32F2F`, `#22A06B`, `#00E5FF`, `#38E1E5` + `#FFF0BD`.
> - **Selective Kinetic Choreography & Camera Impulses:** `slam`, `shatter`, `collide`, `tremble`, `stretch`, `heat_up`, `scatter`, `morph`, `hinge_3d`, `type_strike` + `punch_in`, `shake`, `impact_jolt`, `tilt_kick`, `whip_snap` locked to Whisper `[P]`, `[S]`, `[▮]`, `[!]`, `[~]`.
> - **Optical Transition Grammar:** `diagonal_slice`, `black_hole_iris`, `whip_pan_right`, `whip_pan_left`, `floor_dive`, `epiphany_flash`, `z_tumble`, `resolving_fade`.
> - **Widescreen Layouts (`LongformSceneRenderer`):** `split_hero_left`, `split_hero_right`, `stacked_cinema`, and `typo_hero` inside the `1920×1080` Safe Box (`X: 120–1800px`, `Y: 80–1000px`), pairing `SmartHeroSlot` real-world photos/cutouts with 2.5D sculptural SVGs.

---

## Core Invariants & Pipeline Steps (Phases 1–15, Adapted for 16:9)

1. **Channel, Format & Series Registry Awareness:**
   - Query active channels and series first via `node studio/control-center/series_cli.js channels --json` and `series_cli.js detect "<request>" --json`. If channel, format (`Short-Form` vs `Long-Form`), or series is unresolved, ask via `ask_question` using `channelAskQuestion`, `formatAskQuestion`, and `seriesAskQuestion`.
   - Pass `--format longform` to `series_cli.js start-episode`, which writes `"format": "longform"` and `"aspectRatio": "16:9"` into `videos/<slug>/production_manifest.json` so `metadata_generator.js`, `finalize_episode.py`, and Studio UI treat the episode as 16:9 long-form (no `#Shorts` tag, `480×270` 16:9 contact-sheet tiles, timestamped YouTube chapters).
   - **Public Title Rule (MANDATORY):** NEVER put `"Long-Form"`, `"Long Form"`, `"Short-Form"`, `"16:9"`, or internal production labels in public YouTube titles, descriptions, tags, or hashtags. Use natural, human-sounding titles such as `Learn Money Like a Baby... Part 1`. Keep format distinction strictly in `--format longform`, `production_manifest.json`, and internal slugs.

2. **ELI10 Storytelling & Chapter Retention Architecture:**
   - Follow [`video-series-director`](file:///home/phyroosh/anymyn/.agents/skills/video-series-director/SKILL.md) and [`eli10_storytelling_playbook.md`](file:///home/phyroosh/anymyn/.agents/skills/video-series-director/references/eli10_storytelling_playbook.md): `Grade <= 5.5` (`<= 4.5` target), Toy-First / Label-Last metaphors, kitchen-table contractions, and zero professor/study attributions in spoken narration.
   - Structure long-form scripts into clear 45–90s **Chapters** (`Hook -> Chapter 1 -> Chapter 2 -> ... -> Resolution`), each opening a crisp curiosity loop, grounding it in a concrete toy/story + verified `Decimal` math, delivering a payoff, and bridging to the next chapter.
   - Run the long-form ELI10 script audit before generating audio (scales numeric budgets proportionally to script length while enforcing readability & jargon rules):
     ```bash
     python3 scripts/audit_script.py videos/<slug>/script/script.md --format longform
     ```
   - Run mandatory USA localization audit:
     ```bash
     node studio/control-center/localization_manager.js audit <slug>
     ```

3. **Chunked Gemini TTS & 60 FPS Whisper Alignment:**
   - `scripts/generate_gemini_tts.py` automatically splits scripts exceeding `--chunk-chars 1800` at paragraph/sentence boundaries and stitches seamless broadcast WAVs before encoding `voiceover_gemini_original.mp3`:
     ```bash
     python3 scripts/generate_gemini_tts.py --slug "<slug>" --channel "<channel-key>"
     ```
   - Extract real word-level timestamps & breath pauses `[▮]` at **60 FPS**:
     ```bash
     python3 scripts/extract_whisper_alignment.py \
       --audio videos/<slug>/audio/voiceover_gemini_original.mp3 \
       --fps 60 \
       --out-json videos/<slug>/audio/voiceover_alignment.json \
       --out-score videos/<slug>/audio/vocal_score.md
     ```

4. **16:9 Creative Director Blueprint & Real-World Assets:**
   - Execute `.agents/skills/creative-director-blueprint/SKILL.md` in **16:9 Widescreen mode**, assigning `chapterTitle` and `widescreenLayout` (`split_hero_left`, `split_hero_right`, `stacked_cinema`, `typo_hero`) for each scene in `videos/<slug>/storyboard/storyboard.md`.
   - Resolve real people, objects, products, and scenes offline via `.agents/skills/real-world-visual-assets/SKILL.md`:
     ```bash
     uv run --project scripts/media python -m media.cli resolve \
       --brief scripts/<topic>_visual_brief.json \
       --topic <topic> \
       --out-manifest src/<topic>/assetManifest.ts
     ```
   - Audit manifest: `python3 scripts/audit_assets.py src/<topic>/assetManifest.ts` (must exit `0`).

5. **Smart Audio Mixing (`-13.5 LUFS`) & Remotion 16:9 Composition:**
   - Build `scripts/build_<topic>_audio.py` using `scripts/audio_mixer.py` (`smart_mix_stems`) and curated SFX in `public/audio/sfx/` via `scripts/sfx_library.py` (`-13.5 LUFS` ± 0.5, True Peak `<= -0.5 dBFS`, Voice-to-Music `>= +14 dB`, Voice-to-SFX `>= +10 dB`).
   - Build `src/<topic>/` using [`LongformSceneRenderer`](file:///home/phyroosh/anymyn/src/kit/longform/LongformSceneRenderer.tsx) (`LongformSceneMeta`, `LONGFORM_SAFE_ZONE` `1920×1080` @ 60 FPS) with Zero-Blank-Frame (`localFrame = 0` visible) and register in `src/Root.tsx` (`width={1920}`, `height={1080}`, `fps={60}`).
   - Verify TypeScript & ESLint: `npm run lint` (exit `0`).
   - Verify 16:9 Safe-Zone & Zero-Blank-Frame stills:
     ```bash
     python3 scripts/audit_longform_stills.py --composition <CompositionId> --frames <f0,f1,...>
     ```
   - Render master video:
     ```bash
     npx remotion render <CompositionId> out/<topic>-master.mp4 --gl=angle
     ```

6. **Eye-Catching `1280×720` Thumbnail & Finalization (`longform-thumbnail-director`):**
   - **Mandatory Custom Thumbnail:** Execute [`.agents/skills/longform-thumbnail-director/SKILL.md`](../longform-thumbnail-director/SKILL.md) (VidIQ-backed: 3-Element Rule, clear human face/hero anchor, 3–5 word non-repeating curiosity hook, high contrast, 160 px mobile squint check, bottom-right timestamp safe zone) using [`ThumbnailStage`](file:///home/phyroosh/anymyn/src/kit/longform/ThumbnailStage.tsx) and `npx remotion still <CompositionId>Thumb videos/<slug>/qc/thumbnail.png --gl=angle`.
   - Validate, generate mobile preview, and register into Studio UI & SQLite:
     ```bash
     python3 scripts/audit_thumbnail.py videos/<slug>/qc/thumbnail.png --slug <slug> --register
     ```
   - Inspect both `videos/<slug>/qc/thumbnail.png` and `videos/<slug>/qc/thumbnail_mobile_preview.png` via `read_file`.
   - Run finalization & visual QC:
     ```bash
     python3 scripts/finalize_episode.py --slug <slug> --topic <topic> --mp4 out/<topic>-master.mp4 --format longform
     ```
   - Inspect the 16:9 `videos/<slug>/qc/contact_sheet.png` visually via `read_file`, then re-run with `--certify-qc`.
   - Append progress to `workdone.md` under `[Task #N]`.
