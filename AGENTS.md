# Motion Graphics Agent Guidelines & Invariants

These guidelines govern all automated video generation and motion graphics production in `anymyn`. All working agents must strictly adhere to these invariants.

---

## 1. SMART AUDIO MIXING & LEVELING INVARIANT (MANDATORY)

SFX and BGM must NEVER overpower or compete with the voiceover. The voiceover carries the thesis, retention, and clarity of the video.

### Audio Hierarchy & Target dBFS Standards:
| Stem | Role | Peak Level (dBFS) | RMS Level (dBFS) | Relative to Voice |
|---|---|---|---|---|
| **Voiceover** | The King / Centerpiece | **-1.0 dBFS** | **-16 to -18 dBFS** | **0 dB (Reference)** |
| **BGM (Speech Active)** | Subtle atmospheric bed | -26 to -30 dBFS | **-32 to -36 dBFS** | **-16 to -20 dB below voice** |
| **BGM (Speech Pauses)** | Atmospheric rhythm | -14 to -18 dBFS | **-20 to -24 dBFS** | -8 to -12 dB below voice |
| **SFX (During Speech)** | Subtle UI accents (clicks, pops) | **-18 to -20 dBFS** | -26 to -30 dBFS | **-12 to -18 dB below voice** |
| **SFX (In Pauses)** | Transitions (whooshes, thuds) | **-8 to -9 dBFS** | -16 to -20 dBFS | -6 to -8 dB below voice |
| **Master Bus** | Complete mixed output | **-0.35 to -0.5 dBFS** | -16 to -18 dBFS | **Intelligibility: PASS** |
| **Master Loudness** | EBU R128 Commercial Mobile Target | **-0.5 dBFS True Peak** | **-13.0 to -14.0 LUFS** (Nominal: **-13.5 LUFS**) | **Shorts Loudness: PASS** |

### Critical Rules for Working Agents:
1. **Always Pre-Normalize Voiceover First**:
   - Clean sub-audible DC rumble with a 80 Hz 2-pole Butterworth high-pass filter.
   - Scale raw voiceover to peak at exactly **-1.0 dBFS** (`TARGET_VOICE_PEAK_DBFS`).
2. **Carve Vocal Pocket EQ on Music Bed**:
   - Apply a biquad peaking notch filter (`center_hz=2200`, `q=1.2`, `cut_db=-4.5`) on the music track.
   - This leaves the 1.5–3 kHz frequency zone completely unmasked for speech consonants.
3. **Deep, Dynamic Sidechain Ducking**:
   - Music must dynamically duck by **-14 dB to -18 dB** during active speech (smooth 35ms attack, 350ms release).
   - Never use weak ducking (e.g. -6 dB is insufficient).
4. **Speech-Aware SFX Gain Staging**:
   - SFX occurring while a word is being spoken MUST be clamped to subtle accent level (`<= -18 dBFS`).
   - SFX transients must be soft-saturated (`tanh`) so no single hit ever peaks above -6 dBFS.
5. **Headroom Preservation (The Anti-Peak-Squash Rule)**:
   - **NEVER** do `master *= 0.96 / peak`! If an SFX hit spikes, dividing the entire master by peak squashes the voiceover down into a whisper.
   - **ALWAYS** use `soft_knee_limiter` from `scripts/audio_mixer.py` (C1 continuous soft saturation above 0.90 amplitude). Voiceover dynamics and volume remain 100% uncompromised.
6. **Implementation Requirement**:
   - **Curated Studio SFX Library (`public/audio/sfx/`)**: Prefer the 23 curated 48 kHz stereo `.wav` effects in `public/audio/sfx/` over raw synthesized beeps/whooshes (`c01_transitions`, `c02_tactile_clicks`, `c03_ui_pops`, `c04_data_ticks`, `c05_payoff_chimes`, `c06_subtle_impacts`).
   - In Python audio generation scripts (`scripts/build_<topic>_audio.py`):
     ```python
     from audio_mixer import smart_mix_stems, print_telemetry_report
     from sfx_library import place_sfx, place_transition_sfx
     place_sfx(sfx_left, sfx_right, "pop", t_sec=0.45, sr=sample_rate)
     place_transition_sfx(sfx_left, sfx_right, "whip_pan_right", t_sec=5.74, sr=sample_rate)
     master_stereo, telemetry = smart_mix_stems(
         voice=aligned_voice,
         music=music_stem,
         sfx=sfx_stem,
         sr=sample_rate,
         output_wav_path=master_wav_path,
         output_mp3_path=master_mp3_path
     )
     print_telemetry_report(telemetry)
     ```
   - In Remotion JSX `<Audio>` components:
     ```tsx
     import { SMART_VOLUMES } from "../../audio/volumeConfig";
     import { getSfxSrc, getSfxDefaultVolume } from "../../audio/sfxCatalog";
     <Audio src={staticFile("audio/voiceover.mp3")} volume={SMART_VOLUMES.VOICE} />
     <Audio src={staticFile("audio/ambient_bed.wav")} volume={SMART_VOLUMES.BGM_PAUSE} />
     <Audio src={getSfxSrc("keycapThock")} volume={getSfxDefaultVolume("keycapThock")} />
     <Audio src={getSfxSrc("whoosh")} volume={getSfxDefaultVolume("whoosh")} />
     ```
7. **Commercial YouTube Shorts Integrated Loudness & Vocal Leveling Invariant**:
   - Master audio volume in mobile vertical video must NEVER be too low or quiet (the "half volume" symptom caused by raw uncompressed speech peaks).
   - Voiceover must undergo vocal dynamic leveling (`level_vocal_dynamics`, ratio 2.5:1, threshold -15 dBFS) boosting vocal body to active speech RMS of `-14.0 to -16.0 dBFS`.
   - The master output must pass an EBU R128 loudness normalization filter (`loudnorm=I=-13.5:TP=-0.5:LRA=7.0`), achieving an integrated loudness of **`-13.5 LUFS` (±0.5 LUFS)** and True Peak of **`-0.5 dBFS`**.
   - This ensures full broadcast loudness parity with top-performing YouTube Shorts, TikTok, and Instagram Reels while preserving complete vocal clarity (+20 dB above BGM).

---

## 2. YOUTUBE SHORTS SAFE-ZONE INVARIANT

For 9:16 vertical video (1080×1920):
- **Top Dead-Zone (`Y: 0–260px`)**: Channel header, search bar, status icons.
- **Bottom Dead-Zone (`Y: 1350–1900px`)**: YouTube Shorts video title, sound icon, channel avatar, subscribe button, engagement stack (like, dislike, comment, share).
- **Active Action Box (`Y: 280–1280px`)**: All foreground hero objects, 3D props, and kinetic typography MUST live strictly within this box.

---

## 3. ZERO-BLANK-FRAME INVARIANT

- In every scene, from `localFrame = 0`:
  - Both the Hero visual prop and typography Line 1 must be immediately visible (`opacity > 0`).
  - Never allow blank or empty introductory frames in any scene.

---

## 4. PRE-COMPLETION VERIFICATION CHECKLIST

Before marking any video generation task complete:
1. `python3 scripts/build_<topic>_audio.py` must run and output:
   `Intelligibility: [PASS] OPTIMAL VOCAL CLARITY`
   `Loudness QA: [PASS] OPTIMAL YOUTUBE SHORTS LOUDNESS`
   `Integrated Loudness: -13.0 to -14.0 LUFS`
   `Master True Peak: <= -0.5 dBFS`
   `Voice-to-Music: >= +14 dB`
   `Voice-to-SFX: >= +10 dB`
2. `npm run lint` (`eslint src && tsc`) must exit with code 0 (zero errors, zero warnings).
3. If the composition uses real-world visual assets, `python3 scripts/audit_assets.py src/<topic>/assetManifest.ts` must exit with code 0.
4. For any new episode script, `python3 scripts/audit_script.py videos/<slug>/script/script.md` must exit with code 0 (`PASS`, ELI10 clarity verified).
5. Append progress to `workdone.md` under the next sequential task index `[Task #N]`.

---

## 5. REAL-WORLD VISUAL ASSETS & HYBRID COMPOSITING INVARIANT

When narration or scenes depict concrete real-world entities (people, objects, products, brands, locations, settings), incorporate choreographed real-world imagery alongside typography and SVG graphics rather than abstract shapes alone:

1. **Offline Asset Resolution (`scripts/media/`):**
   - Never fetch remote URLs inside Remotion JSX during render. Always plan a contextual `SceneVisualBrief` and resolve assets offline via:
     `uv run --project scripts/media python -m media.cli resolve --brief scripts/<topic>_visual_brief.json --topic <topic>`
   - Multi-source discovery prioritizes local library (`public/assets/library/`, `assets_inbox/`), Wikimedia/Wikipedia for named entities, Unsplash/Pexels/Openverse for contextual scenes, and optional AI-generated photorealistic fallback (`allow_ai_fallback: true` via API keys or `assets_inbox/`).
   - Subjects needing background removal (`needs_cutout: true`) are processed offline with `rembg` (`isnet-general-use`), tight-cropped, and edge-feathered into RGBA PNGs.
2. **Quality & Graceful Fallback:**
   - Reject low-resolution, blurry, watermarked, or single-keyword off-topic images. If no real candidate (or AI fallback) clears the relevance bar, fall back cleanly to traditional 2D/2.5D SVG graphics (`pure_svg`).
3. **Motion Compositing Kit (`src/kit/`):**
   - Use [`UnifiedSceneRenderer`](src/kit/scene/UnifiedSceneRenderer.tsx) and [`SmartHeroSlot`](src/kit/media/SmartHeroSlot.tsx) (`CutoutSubject`, `MaskedPhotoCard`, `ParallaxComposite`, `SplitCompareVisual`, `CalloutOverlay`) to integrate real imagery with spring entrances, clip-path reveals, depth layering, animated contour outlines, and word-synced callouts inside the Golden Action Box (`Y: 280–1280px`) while strictly obeying the Zero-Blank-Frame invariant (`localFrame = 0` visible).
   - Follow `.agents/skills/real-world-visual-assets/SKILL.md` for detailed procedures.

---

## 6. UNIFIED SERIES PIPELINE, CREATIVE DIRECTOR BLUEPRINT & LOCALHOST STUDIO INVARIANT

This repository hosts the complete end-to-end production pipeline:

1. **Series Memory & Next-Video Workflow (`.agents/skills/video-series-director/SKILL.md`):**
   - Never rely on chat memory for series history. Always inspect the SQLite registry (`studio/control-center/data/anymyn_studio.db`) via:
     `node studio/control-center/series_cli.js channels --json`, `list --json`, or `detect "<request>" --json`, and always ask unresolved **channel**, **format (`Short-Form 9:16` vs `Long-Form 16:9`)**, and **series** via `ask_question` before starting production.
   - Enforce USA-first localization (`studio/config/localization.json`, `node studio/control-center/localization_manager.js audit <slug>`).
   - **Automated Gemini 3.8 Flash TTS (Default at Phase 9):** Generate voiceovers automatically via `python3 scripts/generate_gemini_tts.py --slug <slug>` (`gemini-3.8-flash-tts`, speaker `en-us-mako` / **Mako**, style `Intense dramatic`, `en-US`, keyed via `.env` `GEMINI_API_KEY`) without stopping for manual ElevenLabs copy-paste unless explicitly requested.
2. **Real Whisper Alignment & Creative Director Blueprint (`.agents/skills/creative-director-blueprint/SKILL.md`):**
   - Once audio arrives, run `python3 scripts/extract_whisper_alignment.py --audio <path> --fps 60 --out-json videos/<slug>/audio/voiceover_alignment.json --out-score videos/<slug>/audio/vocal_score.md`.
   - Generate the Phase 0–5 Vox/Apple/Wieden+Kennedy/Huge editing blueprint to `videos/<slug>/storyboard/storyboard.md` directly from real Whisper timestamps (or honor an externally supplied Gemini Neon blueprint).
3. **Post-Render Finalization & Localhost Control Center (`127.0.0.1:4242`):**
   - After rendering `out/<topic>-master.mp4`, bridge it into `videos/<slug>/` + `studio/renders/`, build the 12-frame `qc/contact_sheet.png` + `qc/qc_report.md`, generate `youtube_metadata.json`, inspect `contact_sheet.png` visually, certify QC, and boot `./studio.sh` via:
     `python3 scripts/finalize_episode.py --slug <video-slug> --topic <topic> --mp4 out/<topic>-master.mp4`
   - Never modify the Localhost Control Center bind host/port (`127.0.0.1:4242`) required by Google OAuth (`http://127.0.0.1:4242/api/youtube/oauth/callback`).

---

## 7. EXPLAIN-LIKE-I'M-10 (ELI10) STORYTELLING & SCRIPT CLARITY INVARIANT

Scripts MUST NOT sound like a serious documentary, school textbook, or dry financial lecture. Tough topics (finance, brain science, psychology, tech, health) must be explained so playfully and clearly that **even a curious 10-year-old understands instantly**:

1. **Follow the ELI10 Playbook (`.agents/skills/video-series-director/references/eli10_storytelling_playbook.md`):**
   - **Toy-First, Label-Last:** Build a physical kid-world toy, snack, game, or mini-character (`pizza slices`, `five hundred lemonade stands`, `two hands on a game controller`, `giant movie camera in your head`) *before* ever dropping an adult term—or skip the adult term altogether.
   - **Zero Professor / Study Attribution in Spoken Audio:** Never say `"behavioral economists call..."`, `"in 1908, psychologists discovered..."`, or `"follow-up studies show..."` in the voiceover. Keep citations in `research/research_notes.md` and `youtube_metadata.json`.
   - **The 3-Number Diet:** Keep spoken scripts to `<= 5–7` unique sticky numbers total (`<= 2` percentage claims). Replace spreadsheet stats with vivid human pictures (`four out of five`, `half`, `almost nobody`).
   - **Kitchen-Table Voice:** Target Flesch-Kincaid Grade `<= 4.5` (`<= 5.5` hard cap), `7–11` words per sentence, natural contractions (`don't`, `it's`, `you're`), and zero stiff corporate vocabulary.
2. **Mandatory Pre-Voiceover Script Gate:**
   - Before running `generate_gemini_tts.py`, run `python3 scripts/audit_script.py videos/<slug>/script/script.md` and resolve every `ERROR` until it outputs `[PASS]` (exit code `0`).

---

## 8. LONG-FORM 16:9 VIDEO PIPELINE (REMOTION VISUAL CHOREOGRAPHER + EDITORIAL HYBRID)

When producing **16:9 Widescreen Long-Form** videos (`1920×1080` @ 60 FPS):

1. **Follow the Long-Form, Remotion Visual Choreographer, Creative Director & Thumbnail Skills (Short-Form 9:16 stays unchanged):**
   - Orchestration: `.agents/skills/longform-video-director/SKILL.md`
   - Smooth Visual Choreography: `.agents/skills/remotion-visual-choreographer/SKILL.md` (2–3.5s connected beats, `24–36f` smooth `Easing.out(Easing.cubic)` morphs, critically damped `damping >= 22` springs, 3-layer depth: 1 hero cutout + 1 procedural glass/UI + 1 headline, continuous camera drift)
   - Visual Blueprint & Typography: `.agents/skills/creative-director-blueprint/SKILL.md` (16:9 Override)
   - High-CTR YouTube Thumbnail (`1280×720`, VidIQ 3-Element Rule): `.agents/skills/longform-thumbnail-director/SKILL.md` using [`ThumbnailStage`](src/kit/longform/ThumbnailStage.tsx)
2. **Smooth Choreographed Staging + ANYMYN Editorial Typography (`src/kit/longform/choreographer/` + `src/kit/longform/hybrid/`):**
   - **Never** write `"Long-Form"`, `"Long Form"`, `"Short-Form"`, or `"16:9"` in public-facing YouTube video titles, series lines, tags, or hashtags; keep titles under `<= 60` chars.
   - Use [`ChoreoScene`](src/kit/longform/choreographer/ChoreoScene.tsx) alternating **light-theme surfaces only** (`studio` `#F4F6FA`, `sage` `#EDF6F1`, `cream` `#FAF7F0`, `sky` `#EEF5FB` + 1px architectural grid + sub-pixel `translate3d` camera drift) paired with `HybridCenteredStage`, `SmoothMorphSlot`, pure minimalist `TranslucentGlassCase` (zero extra header pills), and [`HybridEditorialStack`](src/kit/longform/hybrid/HybridSubBeatHeadline.tsx) (`monument`, `prestige` italic, `authority`, `human` with zero layout-jump stutter).
   - Keep every beat focused (1 hero cutout + 1 procedural visual + 1 short text anchor) with smooth critically damped entrances (`smoothGlide`/`softFloatIn`) and `24–36f` cubic exits.
3. **Silky Tactile Audio + Long-Form Pipeline Gates:**
   - Warm low-pass Lo-Fi Rhodes bed entering early (`~0.80s`) + silky glass/paper/chime foley cues triggered on beat transitions via `scripts/sfx_library.py`, mastered to `-13.5` to `-14.0 LUFS` (`Voice-to-Music >= +14 dB`, `Voice-to-SFX >= +10 dB`).
   - Script audit: `python3 scripts/audit_script.py videos/<slug>/script/script.md --format longform`
   - Chunked Gemini TTS: `python3 scripts/generate_gemini_tts.py --slug "<slug>" --channel "<channel-key>"`
   - Stills verification: `python3 scripts/audit_longform_stills.py --composition <CompositionId> --frames ...`
   - Custom Thumbnail (`1280×720` `< 2 MB`): render via `<Still>` / [`ThumbnailStage`](src/kit/longform/ThumbnailStage.tsx) and run `python3 scripts/audit_thumbnail.py videos/<slug>/qc/thumbnail.png --slug <slug> --register`
   - Finalization & 16:9 QC: `python3 scripts/finalize_episode.py --slug <slug> --topic <topic> --mp4 out/<topic>-master.mp4 --format longform`

