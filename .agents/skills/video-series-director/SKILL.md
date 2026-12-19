---
name: video-series-director
description: >-
  End-to-end ANYMYN series memory, research, financial math verification,
  retention-first scriptwriting, USA localization audit, ElevenLabs Buster
  voiceover gate, Whisper-locked Remotion production bridge, QC contact sheet,
  Stage B YouTube metadata, and Localhost Studio UI handoff (127.0.0.1:4242).
metadata:
  version: "9.0"
  project: "ANYMYN"
  tags: series, script, research, elevenlabs, youtube, studio, localization, retention
---

# ANYMYN Unified Series Director & Production Orchestrator (V10 — Multi-Channel)

Use this skill whenever the user says `"Let's create next video"`, asks to continue a video series, requests a new explainer / YouTube Short for **any registered channel** (Finance, Self-Improvement, Health, Tech, etc.), provides a voiceover MP3 for a pending episode, or asks to prepare/onboard a video into the Localhost Control Center (`http://127.0.0.1:4242`).

## Core Non-Negotiable Principles

1. **Channel-First Context & Truth Before Drama.** Always check active channels (`node studio/control-center/series_cli.js channels --json`) first. Ground every claim in primary sources suited to the channel's niche:
   - **Finance:** Federal Reserve, BLS, CFPB, SEC, IRS, US Treasury, FRED + Python `Decimal` math (`videos/<slug>/research/verify_calculations.py`).
   - **Self-Improvement / Psychology:** Peer-reviewed behavioral science & psychology journals (e.g. APA, Nature, PNAS, NIH) — cite effect limits honestly, zero exaggerated self-help claims.
   - **Health & Wellness:** NIH, CDC, WHO, FDA, PubMed peer-reviewed clinical studies — verify units/dosages, state study caveats, zero medical diagnosis promises, include health educational disclaimer.
   - **Tech / Science / General:** Primary documentation, benchmarks, or peer-reviewed studies + Python verification for any quantitative claims.
2. **Explain-Like-I'm-10 (ELI10) Storytelling & Retention Engineering.** Follow [`references/eli10_storytelling_playbook.md`](references/eli10_storytelling_playbook.md) and [`references/retention_engine.md`](references/retention_engine.md): explain tough finance, brain, health, and tech topics as if explaining to a curious 10-year-old at a kitchen table—**toy-first/label-last**, **zero textbook/study attributions**, **3-Number Diet** (`<= 5–7` sticky numbers total), natural contractions, Flesch-Kincaid Grade **`<= 4.5`** (`<= 5.5` hard cap), 1–2 open loops closed cleanly, and micro-payoffs every 8–12s.
3. **USA-First Audience Localization.** Enforced by `studio/config/localization.json` and `studio/control-center/localization_manager.js` (`USD`, `$`, `en-US`, US conventions).
4. **Channel-Aware Automated Gemini 3.8 Flash TTS Voiceover (Default).** Voiceover generation runs automatically at Phase 9 using `python3 scripts/generate_gemini_tts.py --slug "<slug>" --channel "<channel-key>"`. It automatically loads the channel's configured voice, style prompt, and temperature from SQLite `channels` / `studio/config/localization.json` (including optional `eli10_storyteller` preset) — **no manual ElevenLabs stop** unless the user explicitly asks to provide their own external audio recording. (Manual upload and optional ElevenLabs API remain supported in ANYMYN Studio UI at `http://127.0.0.1:4242`.)
5. **Recorded Audio Is the Timing Master.** Visual editing blueprints, scene durations, and Remotion 60 FPS frames lock directly onto Whisper timestamps from the real voiceover recording.
6. **Remotion Motion Graphics & `-13.5 LUFS` Audio Standard.** All new videos render in Remotion 4.0.544 using `.agents/skills/remotion-motion-graphics/SKILL.md` (`src/theme.ts`, `src/components/motion-graphics/`), `scripts/media/`, and `scripts/audio_mixer.py` (**`-13.5 LUFS` ± 0.5 LUFS**, True Peak **`<= -0.5 dBFS`**).
7. **Inspect Artifacts, Not Just Commands.** Always audit `src/<topic>/assetManifest.ts`, `npm run lint`, `audit_<topic>_stills.py`, and visually inspect the 12-frame `videos/<slug>/qc/contact_sheet.png` before marking `produced`.

---

## Series Memory & Multi-Part Continuity System (Mandatory)

ANYMYN tracks recurring series in SQLite (`studio/control-center/data/anymyn_studio.db`) and synchronized manifests (`series/series_registry.json`, `series/<series-slug>/series_manifest.json`, `series/<series-slug>/episode_NN/episode.json`).

**Rule 0 — Never Rely on Chat Memory:** Always query the persistent registry via `series_cli.js` before responding.

### 1. Fresh-Chat Next-Video & Series Continuation Protocol (Channel + Format + Series Funnel)
Whenever a user asks `"Let's create next video"`, `"Let's create next episode"`, `"Continue my series"`, `"Make the next part"`, or similar:
1. **Step 1 — Channel & Format Selection First (MANDATORY INTERACTIVE `ask_question`):**
   - Run:
     ```bash
     node studio/control-center/series_cli.js channels --json
     ```
   - **Always ask which channel AND which video format (`Short-Form 9:16` vs `Long-Form 16:9`) via `ask_question`** using the returned `askQuestion` and `formatAskQuestion` payloads (skip only the question(s) the user already explicitly specified in their prompt):
     - `questions`: include `{ question: channelDiscovery.askQuestion.question, options: channelDiscovery.askQuestion.options, is_multi_select: false }` (if channel wasn't named) AND `{ question: channelDiscovery.formatAskQuestion.question, options: channelDiscovery.formatAskQuestion.options, is_multi_select: false }` (if Short-Form vs Long-Form wasn't named).
   - If the user picks `"Create a brand-new niche channel"`, guide/create the channel via `POST /api/channels` (or `ChannelsDAO`) with its niche, voice preset, and OAuth setup before proceeding.
   - Wait for the user's clicked channel & format selections before inspecting series.
2. **Step 2 — Channel-Scoped Series / Standalone Decision (`ask_question`):**
   - Run:
     ```bash
     node studio/control-center/series_cli.js list --channel "<selected-channel-key>" --json
     ```
   - **MANDATORY INTERACTIVE PROMPT (`ask_question` tool):** Do NOT ask the user to type a series name in plain text. Immediately call `ask_question` with the channel-scoped `askQuestion` payload returned by `series_cli.js list --channel "<selected-channel-key>" --json` (and include `discovery.formatAskQuestion` if format was not already chosen in Step 1):
     - `questions: [{ question: discovery.askQuestion.question, options: discovery.askQuestion.options, is_multi_select: false }]`
   - Wait for the user's clicked selection (resume/continue an existing series, start a new multi-part series, or create a one-off standalone video) before inspecting or registering anything.

### 2. Automatic Series, Format & Channel Detection (Specific Topic Request)
Whenever the user specifies a topic or title directly:
```bash
node studio/control-center/series_cli.js detect "<exact user request>" --json
```
- **Channel, Format & Series Disambiguation Gate (`ask_question`):**
  - If `detection.needsChannelSelection === true` (`channelAskQuestion`), `detection.needsFormatSelection === true` (`formatAskQuestion` — Short-Form 9:16 vs Long-Form 16:9), or `detection.needsSeriesSelection === true` (`seriesAskQuestion`), **immediately call `ask_question`** with the returned clickable payloads before starting research or scripting. Once channel is chosen, re-run `series_cli.js detect "<exact user request>" --channel "<selected-channel-key>" --json` if series matching was unscoped.
- Never auto-create a series for a clear one-off standalone video.
- If series membership is ambiguous (`detection.needsSeriesSelection === true` or `seriesAskQuestion`), call `ask_question` with clickable options (`seriesAskQuestion` or `["(Recommended) Add as Part <N> of \"<Series Title>\"", "Create as a standalone one-off video", "Start a new multi-part series"]`).
- **Format Branching & Public Title Rule:** Once resolved, pass `--format <short|longform>` to `series_cli.js start-episode`. Always edit video visuals using [`.agents/skills/remotion-motion-graphics/SKILL.md`](../remotion-motion-graphics/SKILL.md) (plus `references/motion-patterns.md`, `references/design-rules.md`, and `src/theme.ts`). If **Long-Form (`16:9`)** is chosen, execute the production workflow via [`.agents/skills/longform-video-director/SKILL.md`](../longform-video-director/SKILL.md) and [`.agents/skills/longform-thumbnail-director/SKILL.md`](../longform-thumbnail-director/SKILL.md); if **Short-Form (`9:16`)** is chosen, proceed with the Shorts workflow below. **Tier-1 US/UK/CA/AU Public Packaging Rule:** NEVER front-load a generic series label (`Series Title — Part N: ...`) or internal format labels (`Long-Form`, `Short-Form`, `16:9`, `#Shorts`) in YouTube titles; keep titles strictly `<= 60` characters with the strongest curiosity hook in the first `45–50` characters (and keep `SERIES:` continuity inside the description & playlist).

### 3. Continuity & Non-Repetitive Planning (After Series Selection)
1. Run:
   ```bash
   node studio/control-center/series_cli.js inspect <series-slug> --json
   ```
2. Read `series/<series-slug>/series_manifest.json` AND prior episodes' `videos/<slug>/script/script.md`, `retention_map.md`, and `research/verified_calculations.json`.
3. Never repeat hooks, core topics, or examples already covered.
4. Check for active/failed episode conflicts (`conflict === true`) and resolve via `ask_question` before modifying anything.
5. Optionally offer 2–3 non-repetitive episode angles via `ask_question` (first prefixed with `"(Recommended) "`).
6. Register the provisional episode BEFORE research/scripting:
   ```bash
   node studio/control-center/series_cli.js start-episode \
     --channel "<channel-key>" \
     --series "<series-slug>" \
     --format "<short|longform>" \
     --part <N> \
     --title "<Episode Title>" \
     --slug "<video-slug>" \
     --topic "<Central Topic>" \
     --angle "<Unique Angle>" \
     --hook "<Selected Hook>" \
     --takeaway "<Main Takeaway>"
   ```

---

## Unified Production Pipeline (Phases 1–15)

### STAGE 1 — Research, ELI10 Translation, Script & Voiceover Handoff (Phases 1–9)

1. **PHASE 1 — Audience & Viewer Modeling:** Curious 10-year-old & everyday US viewer (`en-US`, USD, zero assumed financial/science/psych knowledge).
2. **PHASE 2 — Research & Python `Decimal` Math:** Verify figures from US primary sources; write `videos/<slug>/research/verify_calculations.py`, execute it, and export `videos/<slug>/research/verified_calculations.json` + `research_notes.md`.
   - **PHASE 2B — ELI10 Analogy & Number-Diet Translation (Mandatory before Hooks/Script):** Inside `videos/<slug>/research/research_notes.md`, add an **ELI10 Translation Table** (`Verified Fact -> Kid-World Toy / Mini-Character -> Plain Spoken Line`) following [`references/eli10_storytelling_playbook.md`](references/eli10_storytelling_playbook.md). Strip ALL academic/textbook attributions and trim to the **3-Number Diet** (`<= 5–7` sticky numbers total).
3. **PHASE 3 — Hook Engineering:** Write 3 playful ELI10 hook candidates (*"Wait, What?!"* Contradiction, Relatable Brain Puzzle, or Toy Stakes), score across 7 criteria (1–5), select strongest. Zero *"Welcome back"*, zero professor openings, zero textbook definitions.
4. **PHASE 4 — ELI10 Story Scriptwriting (`videos/<slug>/script/script.md`):** Follow the 5-Beat Story Arc, **Toy-First / Label-Last**, kitchen-table contractions (`don't`, `it's`, `you're`), average `7–11` words per sentence, Flesch-Kincaid Grade `<= 4.5` (`<= 5.5` max), **numbers spelled out as spoken words** (`twenty bucks`, `four out of five`).
5. **PHASE 5 — Curiosity Architecture & Retention Map (`videos/<slug>/retention_map.md`):** Use [`references/retention_map_template.md`](references/retention_map_template.md) (9 columns + Open Loop Tracker + ELI10 Audit Scorecard).
6. **PHASE 6 (Preliminary) & PHASE 7 — ELI10 Script Gate + USA Localization Gate:**
   - Run mandatory deterministic ELI10 script audit (must exit `0` — zero professor attributions, zero unexplained jargon, Grade `<= 5.5`, low number density):
     ```bash
     python3 scripts/audit_script.py videos/<slug>/script/script.md
     ```
   - Score script across all 9 retention rubric categories (`>= 4/5`).
   - Run mandatory localization audit:
     ```bash
     node studio/control-center/localization_manager.js audit <slug>
     ```
     Must pass with `0` errors before voiceover generation.
7. **PHASE 8 — Voiceover Script & Direction Package (`videos/<slug>/voiceover/`):**
   - `elevenlabs_script.txt` (and optional `narration_script.txt`): Spoken words only, zero markdown/headers/timestamps/bracketed cues, natural contractions, numbers spelled out in natural US English (`twenty bucks`, `four out of five`). Validate TTS hygiene via `python3 scripts/audit_script.py videos/<slug>/voiceover/elevenlabs_script.txt --tts-only`.
   - `voiceover_direction.md`: Warm, curious, playful kitchen-table storyteller delivery notes paired with the channel's configured Gemini 3.8 Flash TTS speaker/preset.
   - `scene_narration_map.md`: Provisional beat map.
   - `pronunciation_notes.md`: US phonetic notes (`four-oh-one-k`, `I-R-A`, `A-P-R`) only if an acronym survives Toy-First translation.
8. **PHASE 9 — Automated Gemini 3.8 Flash TTS Generation (No Manual Stop):**
   - Generate the studio voiceover immediately without pausing (auto-uses channel's voice, style & temperature):
     ```bash
     python3 scripts/generate_gemini_tts.py --slug "<slug>" --channel "<channel-key>"
     ```
   - Saves raw WAV + `videos/<slug>/audio/voiceover_gemini_original.mp3`, updates `voiceover_metadata.json`, verifies streams via `ffprobe`, and sets status `voiceover_generated`.
   - *(Only stop for manual audio if the user explicitly requests manual ElevenLabs recording.)*

---

### STAGE 2 — Real Audio Alignment & Creative Director Blueprint (Phases 10–11)

Immediately after Phase 9 generates `voiceover_gemini_original.mp3` (or if the creator supplies a manual audio file):
1. **PHASE 10 — Verify Audio & Advance State:**
   - Locate `videos/<slug>/audio/voiceover_gemini_original.mp3` (or `voiceover_elevenlabs_original.<ext>` if manually supplied).
   - Verify with `ffprobe` (sample rate, duration, codec, zero clipping).
   - Update status: `node studio/control-center/series_cli.js update-episode --episode "<slug>" --status animating`.
2. **PHASE 11A — Real Speech Timestamp & Pause Extraction (Whisper):**
   - Run:
     ```bash
     python3 scripts/extract_whisper_alignment.py \
       --audio videos/<slug>/audio/voiceover_gemini_original.mp3 \
       --fps 60 \
       --out-json videos/<slug>/audio/voiceover_alignment.json \
       --out-score videos/<slug>/audio/vocal_score.md
     ```
3. **PHASE 11B — `remotion-motion-graphics` Scene Plan & Storyboard:**
   - Read and execute `.agents/skills/remotion-motion-graphics/SKILL.md` (`references/motion-patterns.md` + `references/design-rules.md`) using the real `voiceover_alignment.json` + `vocal_score.md` + `script.md` to plan `videos/<slug>/storyboard/storyboard.md` with the 5-layer stack, 60/30/10 single-hero-color theme (`src/theme.ts`), staggered `spring()`/bezier motion, faster exits, `KenBurns` / `<OffthreadVideo>`, and `HIT → hold → build` rhythm locked to real Whisper timestamps.

---

### STAGE 3 — Smart Audio, Real-World Assets & Remotion Production (Phases 12–13)

1. **PHASE 12A — Smart Audio Mixing (`-13.5 LUFS`):**
   - Author `scripts/build_<topic>_audio.py` using `scripts/audio_mixer.py` (`smart_mix_stems`, `print_telemetry_report`) and the curated studio SFX library `public/audio/sfx/` via `scripts/sfx_library.py` (`place_sfx`, `place_transition_sfx`) to produce `public/audio/<topic>/master_audio.mp3` & `.wav`.
   - Verify `Intelligibility: [PASS]`, `Loudness QA: [PASS]`, `-13.0 to -14.0 LUFS`, True Peak `<= -0.5 dBFS`, Voice-to-Music `>= +14 dB`, Voice-to-SFX `>= +10 dB`.
2. **PHASE 12B — Real-World Visual Assets & Cutouts:**
   - Follow `.agents/skills/real-world-visual-assets/SKILL.md`: write `scripts/<topic>_visual_brief.json` and run:
     ```bash
     uv run --project scripts/media python -m media.cli resolve \
       --brief scripts/<topic>_visual_brief.json \
       --topic <topic> \
       --out-manifest src/<topic>/assetManifest.ts
     ```
   - Audit manifest: `python3 scripts/audit_assets.py src/<topic>/assetManifest.ts` (must exit 0).
3. **PHASE 12C — Remotion 9:16 Composition (`remotion-motion-graphics`):**
   - Build `src/<topic>/` using `src/theme.ts` and `src/components/motion-graphics/` (`BgMesh`, `Grade`, `Grain`, `Vignette`, `Entrance`, `WordReveal`, `SceneExit`, `KenBurns`, `Counter`, `Spark`), keeping critical text/graphics inside the 9:16 safe zone (`Y: 280–1280px` / middle ~75% vertically). Do **not** use legacy `src/kit/` for new videos.
   - Register composition in `src/Root.tsx`.
   - Run `npm run lint` (`eslint src && tsc`, exit code 0).
   - Run the mandatory **render → inspect frames → fix → re-render** verification loop (`npx remotion still` or `ffmpeg` key frames, inspected via `read_file`).
   - Render master video:
     ```bash
     npx remotion render <CompositionId> out/<topic>-master.mp4 --codec h264 --crf 16 --gl=angle
     ```

---

### STAGE 4 — Unified Finalization, QC & Localhost Studio Readiness (Phases 14–15)

1. **PHASE 14 — Single-Command Onboarding & QC Finalization:**
   Run:
   ```bash
   python3 scripts/finalize_episode.py \
     --slug <video-slug> \
     --topic <topic> \
     --mp4 out/<topic>-master.mp4
   ```
   This script deterministically:
   - Copies `out/<topic>-master.mp4` to `videos/<slug>/renders/<slug_underscored>_master.mp4` and `studio/renders/<slug_underscored>_master.mp4`.
   - Runs `ffprobe` + `ffmpeg ebur128` verification (`-13.0 to -14.0 LUFS`, True Peak `<= -0.5 dBFS`).
   - Ensures `videos/<slug>/audio/master_audio.mp3`, `voiceover_alignment.json`, `scene_timing.json` (derived from `src/<topic>/constants.ts` + Whisper), and `voiceover_metadata.json` are synchronized.
   - Extracts 12 milestone frames (`videos/<slug>/qc/frames/`), generates 4×3 `videos/<slug>/qc/contact_sheet.png`, and saves `studio/control-center/data/thumb_<slug>.png`.
   - Writes `videos/<slug>/qc/qc_report.md` (with pending visual review flag until you inspect `contact_sheet.png`).
   - **MANDATORY VISUAL INSPECTION:** Open and inspect `videos/<slug>/qc/contact_sheet.png` via `read_file` for Safe-Zone compliance, contrast, USD localization, and zero visual clutter, then confirm `PASS` in `qc_report.md`.
   - **Long-Form Custom Thumbnail Gate:** For all `longform` (`16:9`) episodes, generate and audit a bespoke `1280×720` high-CTR thumbnail via [`.agents/skills/longform-thumbnail-director/SKILL.md`](../longform-thumbnail-director/SKILL.md) + `python3 scripts/audit_thumbnail.py videos/<slug>/qc/thumbnail.png --slug <slug> --register` before running finalization/upload.
   - Runs `node studio/control-center/metadata_generator.js <slug>` (refining Stage B `youtube_metadata.json` via Gemini 3.8 Flash + deterministic quality audit: hook-first `<= 60`-char title, 5 psychological title+thumbnail angles, `< 150`-char US/UK semantic hook, comment-velocity question, clean human chapters, primary research sources, and `<= 35`-char US/UK search tags) + `node studio/control-center/localization_manager.js audit <slug>` + `node studio/control-center/metadata_generator.js --audit <slug>`.
   - Updates series registry:
     ```bash
     node studio/control-center/series_cli.js update-episode --episode "<slug>" --status produced --qc-passed
     ```
   - Starts/verifies `./studio.sh` on `http://127.0.0.1:4242` and confirms `/api/projects` shows `isEligibleToUpload: true`, `publishStatus: "ready_to_upload"`.
2. **PHASE 15 — Creator Upload & Post-Publication Review:**
   - Hand off `http://127.0.0.1:4242` to the creator for review and 1-click YouTube upload/scheduling.
   - Track post-publication retention via Studio Analytics tab and [`references/retention_review_template.md`](references/retention_review_template.md).
   - Append the completed milestone chronologically to `workdone.md`.
