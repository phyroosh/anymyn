---
name: longform-video-director
description: >-
  End-to-end ANYMYN Long-Form YouTube Video pipeline (16:9 Widescreen, 1920x1080
  @ 60 FPS, Remotion) in the Editorial Hybrid Standard: real-world photo cutouts
  & masked scenes paired directly with Manim-smooth vector animations (ArcSweep,
  GrowArrow, GhostedLayer, LiveBarMeters, HighlightGlide, ProofStrikeout),
  Whisper-locked sub-beat pacing (2.0-3.5s), studio luminance theming
  (void/studio/emerald), warm Rhodes + subtle tactile audio (-13.5 LUFS), and
  high-CTR ThumbnailStage portrait/prop packaging.
metadata:
  version: "4.0"
  project: "ANYMYN"
  format: "longform-16x9"
  tags: longform, 16x9, youtube, remotion, hybrid, cutouts, manim, chapters, tts, whisper, studio
---

# ANYMYN Long-Form Video Director (16:9 Editorial Hybrid @ 60 FPS)

Use this skill whenever the user chooses **Long-Form (16:9 Widescreen)** or asks for a full-length YouTube video (`1920×1080` @ 60 FPS) in `anymyn`.

> **Visual Editing Direction (v4.1 — Minimalist Centered Hybrid Standard):** Combines **calm visual minimalism & centered storytelling** with **real-world images** and **Manim-smooth Whisper-locked animations** (`src/kit/longform/hybrid/` + `src/kit/longform/essay/`):
> - **Center-First Minimalism (`HybridCenteredStage`):** Keep the main visual metaphor/cutout **dead center** (`70%+` clean open space) with **one** crisp headline underneath. Avoid cramming sidebars, bar meters, math equations, or corner breadcrumbs onto the screen unless a scene explicitly needs a side-by-side comparison.
> - **Sequential One-After-Another Reveals:** Introduce elements **strictly one after another** in sync with the narrator (`object -> peel/arrow -> next object`), never dumping multiple simultaneous panels onto the viewer at once.
> - **Best-of-Both-Worlds Theming (`HybridSurface`):** Alternate clean studio surfaces — **Obsidian Void `#090C18`**, **Crisp Light Studio `#F2F4F8`**, and **Wealth Emerald `#073E29`** — with subtle `1px` architectural grid (`0%` muddy grain or screen shake).
> - **Real Images + Smooth Manim Motion:** Ground every metaphor in real cutouts/photos (`HybridCutout` / `HybridMaskedCard`) paired with smooth `ESSAY_EASING` animations (`ArcSweep`, `GrowArrow`, `GhostedLayer`, `HighlightWipe`) — zero bouncy cartoon springs.
> - **Audio:** Warm low-pass Lo-Fi Rhodes groove entering early (`~0.8–1.5s`) with subtle micro-tactile cues (`<= -20 dBFS`), mastered to `-13.5` to `-14.0 LUFS`.
> - **10/10 High-CTR Thumbnail (`ThumbnailStage`):** Expressive studio portrait cutout + bold 3–5 word `Bebas Neue` curiosity hook + two high-contrast real-cutout proof cards.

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

4. **16:9 Minimalist Centered Hybrid Blueprint & Real-World Assets:**
   - Execute `.agents/skills/creative-director-blueprint/SKILL.md` in **16:9 Minimalist Centered Hybrid Mode** (`videos/<slug>/storyboard/storyboard.md`), mapping each scene with:
     - Studio theme (`HybridSurface`: `void` `#090C18`, `studio` `#F2F4F8`, `emerald` `#073E29`), alternating themes cleanly across chapters.
     - Primary layout [`HybridCenteredStage`](file:///home/phyroosh/anymyn/src/kit/longform/hybrid/HybridSceneRenderer.tsx) (`70%+` open negative space, centered hero visual + single centered [`HybridEditorialStack`](file:///home/phyroosh/anymyn/src/kit/longform/hybrid/HybridSubBeatHeadline.tsx) headline underneath; reserve `HybridSplitPane` strictly for true 2-item comparisons, zero unasked bar meters/equations/breadcrumbs).
     - Strict **one-after-another sequential reveals** locked `8–12 f` ahead of Whisper word timestamps, pairing real cutouts/photos ([`HybridCutout`](file:///home/phyroosh/anymyn/src/kit/longform/hybrid/HybridCutoutStage.tsx), [`HybridMaskedCard`](file:///home/phyroosh/anymyn/src/kit/longform/hybrid/HybridCutoutStage.tsx)) with smooth Manim vector animations ([`ArcSweep`](file:///home/phyroosh/anymyn/src/kit/longform/essay/primitives/ArcSweep.tsx), [`GrowArrow`](file:///home/phyroosh/anymyn/src/kit/longform/essay/primitives/GrowArrow.tsx), [`GhostedLayer`](file:///home/phyroosh/anymyn/src/kit/longform/essay/primitives/GhostedLayer.tsx)).
   - Resolve real objects, products, and scenes offline via `.agents/skills/real-world-visual-assets/SKILL.md` (and `image-generator` + `rembg` for custom studio props):
     ```bash
     uv run --project scripts/media python -m media.cli resolve \
       --brief scripts/<topic>_visual_brief.json \
       --topic <topic> \
       --out-manifest src/<topic>/assetManifest.ts
     ```
   - Audit manifest (when `assetManifest.ts` is generated): `python3 scripts/audit_assets.py src/<topic>/assetManifest.ts` (must exit `0`).

5. **Minimalist Hybrid Audio (`-13.5 LUFS`) & Remotion 16:9 Composition:**
   - Build `scripts/build_<topic>_audio.py` using `scripts/audio_mixer.py` (`smart_mix_hybrid_longform`) and `scripts/essay_lofi_bed.py` (`build_lofi_chillhop_bed`):
     - Warm low-pass `68 BPM` Lo-Fi Rhodes bed entering smoothly at `0.80s`, RMS-calibrated (`+15–18 dB` Voice-to-Music), restrained tactile accents (`blip`/`pop`/`thock` at `-21 dBFS` on key reveals only), mastered to `-13.5 LUFS` / `-0.5 dBTP`.
   - Build `src/<topic>/` using `src/kit/longform/hybrid/` (`HybridSceneContainer`, `HybridCenteredStage`, `HybridCutout`, `HybridMaskedCard`, `HybridEditorialStack`, `ArcSweep`, `GrowArrow`, `GhostedLayer`) with `constants.ts` exporting `SCENES` (including `chapterTitle` for `finalize_episode.py` & `metadata_generator.js`) and register in `src/Root.tsx` (`width={1920}`, `height={1080}`, `fps={60}`).
   - Verify TypeScript & ESLint: `npm run lint` (exit `0`).
   - Verify 16:9 Safe-Zone & Zero-Blank-Frame stills (and visually inspect rendered PNGs via `read_file`):
     ```bash
     python3 scripts/audit_longform_stills.py --composition <CompositionId> --frames <f0,f1,...>
     ```
   - Render master video:
     ```bash
     npx remotion render <CompositionId> out/<topic>-master.mp4 --gl=angle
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
