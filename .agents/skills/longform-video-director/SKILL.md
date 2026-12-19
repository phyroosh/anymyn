---
name: longform-video-director
description: >-
  End-to-end ANYMYN Long-Form YouTube Video pipeline (16:9 Widescreen, 1920x1080,
  Remotion) powered by the remotion-motion-graphics skill (claude-remotion-skill):
  5-layer stack (BgMesh, assets with KenBurns/OffthreadVideo, graphics/type,
  Grade, Grain+Vignette), src/theme.ts single source of truth, springs/bezier
  with clamp, staggered choreography, faster exits, HIT->hold->build pacing,
  -13.5 LUFS audio, mandatory frame inspection loop, and high-CTR thumbnail packaging.
metadata:
  version: "5.0"
  project: "ANYMYN"
  format: "longform-16x9"
  tags: longform, 16x9, youtube, remotion, motion-graphics, chapters, tts, whisper, studio
---

# ANYMYN Long-Form Video Director (16:9 `remotion-motion-graphics`)

Use this skill whenever the user chooses **Long-Form (16:9 Widescreen)** or asks for a full-length YouTube video (`1920×1080`) in `anymyn`.

> **Visual Editing Direction (v5.0 — `remotion-motion-graphics` from `haidrrrry/claude-remotion-skill`):** Always read [`.agents/skills/remotion-motion-graphics/SKILL.md`](../remotion-motion-graphics/SKILL.md) (plus `references/motion-patterns.md` and `references/design-rules.md`) BEFORE writing any Remotion code:
> - **One `src/theme.ts`:** All colors, fonts, easings, and spring configs live in `src/theme.ts`. Follow 60/30/10 with AT MOST one hero-colored/glowing element per frame.
> - **5-Layer Stack in Every Scene:** `BgMesh` → assets (`KenBurns` on every still, `<OffthreadVideo>` on footage) → graphics/type (`Entrance`, `WordReveal`, `Counter`, `Spark`) → `Grade` → `Grain` + `Vignette`.
> - **Motion Craft:** Zero linear interpolation, clamped curves, 2–3 property staggered entrances (3–6 frame offsets), faster exits (`SceneExit`), idle breathing on elements `> 2s`, all timing derived from `fps`, `HIT → hold (15–20 still frames) → build` rhythm, something moving within the first 15 frames, never `> 90` frames without a new visual element.
> - **Mandatory Visual Verification:** Render → extract key frames with `npx remotion still` / `ffmpeg` → inspect every frame via `read_file` → fix → re-render.
> - **Audio (`-13.5 LUFS`):** SFX placed 2–3 frames BEFORE visual hits; mastered via `scripts/audio_mixer.py` + `scripts/sfx_library.py` (`Voice-to-Music >= +14 dB`, `Voice-to-SFX >= +10 dB`, True Peak `<= -0.5 dBFS`).
> - **High-CTR Thumbnail (`1280×720`):** VidIQ 3-Element Rule via `.agents/skills/longform-thumbnail-director/SKILL.md`.

---

## Core Invariants & Pipeline Steps (Phases 1–15, Adapted for 16:9)

1. **Channel, Format & Series Registry Awareness:**
   - Query active channels and series first via `node studio/control-center/series_cli.js channels --json` and `series_cli.js detect "<request>" --json`. If channel, format (`Short-Form` vs `Long-Form`), or series is unresolved, ask via `ask_question` using `channelAskQuestion`, `formatAskQuestion`, and `seriesAskQuestion`.
   - Pass `--format longform` to `series_cli.js start-episode`, which writes `"format": "longform"` and `"aspectRatio": "16:9"` into `videos/<slug>/production_manifest.json` so `metadata_generator.js`, `finalize_episode.py`, and Studio UI treat the episode as 16:9 long-form (no `#Shorts` tag, `480×270` 16:9 contact-sheet tiles, timestamped YouTube chapters).
   - **Public Title & Tier-1 Packaging Rule (MANDATORY):** NEVER put `"Long-Form"`, `"Long Form"`, `"Short-Form"`, `"16:9"`, `#Shorts`, or a generic series-prefix (`"Learn Money Like a Baby — Part 1:"`) at the start of public YouTube titles. Keep primary titles strictly **`<= 60` characters** (strongest curiosity hook front-loaded in the first `45–50` chars, US English only), pair them with 5 distinct psychological title+thumbnail angles (`Negativity Bias`, `Curiosity Gap`, `Extreme Specificity`, `Contrarian / Secret`, `High-Stakes Challenge`), and keep `SERIES:` continuity + chapters + comment-velocity question inside the description and playlist. Keep format distinction strictly in `--format longform`, `production_manifest.json`, and internal slugs.

2. **ELI10 Storytelling & Chapter Retention Architecture:**
   - Follow [`video-series-director`](file:///home/phyroosh/anymyn/.agents/skills/video-series-director/SKILL.md) and [`eli10_storytelling_playbook.md`](file:///home/phyroosh/anymyn/.agents/skills/video-series-director/references/eli10_storytelling_playbook.md): `Grade <= 5.5` (`<= 4.5` target), Toy-First / Label-Last metaphors, kitchen-table contractions, and zero professor/study attributions in spoken narration.
   - Structure long-form scripts into clear 45–90s **Chapters** (`Hook -> Chapter 1 -> Chapter 2 -> ... -> Verdict -> Outro`), each opening a crisp curiosity loop, grounding it in verified `Decimal` math and clean geometric diagrams, delivering a payoff, and bridging to the next chapter.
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

4. **16:9 `remotion-motion-graphics` Scene Plan & Real-World Assets:**
   - Read `.agents/skills/remotion-motion-graphics/SKILL.md`, `references/motion-patterns.md`, and `references/design-rules.md`. Author `videos/<slug>/storyboard/storyboard.md` mapping each scene to:
     - The 5-layer stack (`BgMesh` → assets with `KenBurns`/`<OffthreadVideo>` → graphics/type → `Grade` → `Grain` + `Vignette`).
     - `HIT → hold (15–20 still frames) → build` pacing synced to real Whisper word timestamps (movement in the first 15 frames, new visual element at least every 90 frames, one hero-colored/glowing element per frame).
     - Transitions (`TransitionSeries`, whip pan, scale-through, mask wipe) and SFX cues starting 2–3 frames ahead of visual hits.
   - Resolve real objects, products, and scenes offline via `.agents/skills/real-world-visual-assets/SKILL.md`:
     ```bash
     uv run --project scripts/media python -m media.cli resolve \
       --brief scripts/<topic>_visual_brief.json \
       --topic <topic> \
       --out-manifest src/<topic>/assetManifest.ts
     ```
   - Audit manifest (when `assetManifest.ts` is generated): `python3 scripts/audit_assets.py src/<topic>/assetManifest.ts` (must exit `0`).

5. **Audio (`-13.5 LUFS`) & Remotion 16:9 Composition:**
   - Build `scripts/build_<topic>_audio.py` using `scripts/audio_mixer.py` and `scripts/sfx_library.py`:
     - Music bed ducked deeply under voiceover (`Voice-to-Music >= +14 dB`, `Voice-to-SFX >= +10 dB`), SFX placed 2–3 frames BEFORE hits, mastered to `-13.5 LUFS` / `-0.5 dBTP`.
   - Build `src/<topic>/` using `src/theme.ts` and `src/components/motion-graphics/` (`BgMesh`, `Grade`, `Grain`, `Vignette`, `Entrance`, `WordReveal`, `SceneExit`, `KenBurns`, `Counter`, `Spark`) with `constants.ts` exporting `SCENES` (including `chapterTitle` for `finalize_episode.py` & `metadata_generator.js`) and register in `src/Root.tsx` (`width={1920}`, `height={1080}`).
   - Do **not** use legacy `src/kit/` for new compositions (it is read-only legacy for older archived episodes).
   - Verify TypeScript & ESLint: `npm run lint` (exit `0`).
   - Run the mandatory **render → inspect frames → fix → re-render** loop: extract key frames with `npx remotion still` (or `ffmpeg`) and visually inspect every PNG via `read_file`, fixing spacing, clamping, safe-zone, contrast, and layer-order issues before final render.
   - Render master video:
     ```bash
     npx remotion render <CompositionId> out/<topic>-master.mp4 --codec h264 --crf 16 --gl=angle
     ```

6. **10/10 `1280×720` High-CTR Thumbnail & Finalization (`longform-thumbnail-director`):**
   - Execute [`.agents/skills/longform-thumbnail-director/SKILL.md`](../longform-thumbnail-director/SKILL.md) using [`ThumbnailStage`](file:///home/phyroosh/anymyn/src/kit/longform/ThumbnailStage.tsx) (studio portrait cutout + bold 3–5 word `monument` hook + two high-contrast real-cutout proof cards) and `npx remotion still <CompositionId>Thumb videos/<slug>/qc/thumbnail.png --gl=angle`.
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
