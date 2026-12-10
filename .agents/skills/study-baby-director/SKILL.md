---
name: study-baby-director
description: >-
  Personal "Learn Concepts like a Baby" textbook-to-explainer workflow for ANYMYN
  Study Mode. Strictly isolated from YouTube workflows: scans Stuff/<Subject>/
  chapter PDFs on "Next chapter", resolves explicit & hidden prerequisites against
  study/knowledge_state.json (middle-school baseline), splits chapters into modular
  ~20-30 min parts, publishes Part 1 immediately via episode_scenes.json while Part 2+
  generate, and serves live playback + Dependency X-Ray in Study Player (:4343).
metadata:
  version: "2.0"
  project: "ANYMYN-STUDY"
  tags: study, stuff-library, next-chapter, pdf, dependency-graph, remotion-player, sse, eli9
---

# ANYMYN Study Director — "Learn Concepts like a Baby" (`STUDY_DIRECTOR`)

Use this skill whenever the user says **"Next chapter"**, **"Time to learn next chapter"**, or wants to study a textbook chapter PDF for **personal self-study**.

---

## Core Isolation Invariants (NEVER Violate)

1. **Zero YouTube Cross-Talk:** NEVER register study episodes in `videos/`, `series/`, `studio/control-center/`, `anymyn_studio.db`, `src/Root.tsx`, or `src/index.ts`. All study artifacts live strictly in `Stuff/`, `study/`, `scripts/study/`, `src/kit/study/`, `src/study/`, `public/audio/study/`, `public/assets/study/`, and `out/study/`.
2. **Middle-School Baseline (`study/knowledge_state.json`):** Assume arithmetic, fractions, and basic ratios only. Everything from 8th-grade formulas and 9th-grade+ concepts onward starts `unseen` until marked `mastered`.
3. **Intuition First, Formal Notation Second — Without Dropping Exam Rigor:** Simplify the *mental model*, never strip away syllabus definitions, boundary conditions, units, or exam accuracy.
4. **Zero Black-Box Rule:** Every non-mastered concept, symbol, or unit used in a part MUST either be taught in an earlier `ep00_*` primer OR introduced intuition-first inline AND attached as a timestamped **ELI9 Cheat-Card** in `episode_meta.json`.

---

## "Next Chapter" Trigger Flow (Stuff/ Textbook Library)

Whenever the user says **"Next chapter"** or **"Time to learn next chapter"**:

1. **Scan `Stuff/` Library & Progress:**
   ```bash
   uv run --project scripts/study python scripts/study/library_cli.py scan --json
   ```
   - Auto-detects all subject folders under `Stuff/` (`Physics`, `Chemistry`, `Math`, `English`, `Computer_Science`, plus any custom folders added later) and sorts numbered PDFs naturally (`01`, `02`, ..., `10`).
2. **Ask Subject via `ask_question`:**
   - Pass the returned `askQuestion` payload showing current progress (`"Physics (2/11 chapters done — Next: Ch 3: Gauss's Law)"` or `"Resume Ch 3 · 1/3 parts ready"`).
3. **Handle Interrupted `in_progress` Chapters:**
   - If the chosen subject's active chapter has `status === "in_progress"` (e.g., Part 1 is `ready`, Part 2/3 are `queued` or `generating`), ask via `ask_question`:
     - `(Recommended) Resume Chapter <N> (generate remaining Part <K>..)`
     - `Re-plan Chapter <N> from scratch`
     - `Skip to Chapter <N+1>`
4. **Target Long-Form Lecture Parts (~20 min target, 30 min max):**
   - Split dense chapters naturally at textbook section boundaries into ~20-minute parts (max 30 min); short chapters stay 1 single part.

---

## Incremental Publishing Pipeline (Phases S1–S7)

### Phase S1 — Hybrid PDF Ingestion
```bash
uv run --project scripts/study python scripts/study/ingest_pdf.py \
  --pdf "<pdf-path>" \
  --out "study/courses/<subject>/chapters/<chKey>/" \
  --dpi 150 --json
```
Inspect `ingest_manifest.json` and open rendered `pages/page_NNN.png` via `read_file` to compile `chapter_outline.json` (verified LaTeX equations, symbol definitions, figure crops, and exam traps).

### Phase S2 — Pre-Flight Dependency Scan, Gate & Chapter Plan Registration
1. Author `study/courses/<subject>/dependency_graph.json` (explicit + hidden 8th-grade+ prerequisites).
2. Run `dep_graph.py scan --graph ... --json` and present `uncoveredPrerequisites` via `ask_question` (let user mark known ones `mastered`, pick any heavy foundations for 2-min `ep00_*` primers, and handle formulas via ELI9 Cheat-Cards).
3. Register the chapter's planned parts immediately (`Part 1: generating`, `Part 2..N: queued`) so the Study Player shows the full part roadmap live:
   ```bash
   uv run --project scripts/study python scripts/study/library_cli.py init-chapter \
     --subject "<subject>" \
     --chapter "<chKey>" \
     --parts-file "study/courses/<subject>/chapters/<chKey>/planned_parts.json"
   ```

### Phase S3–S6 — Incremental Part Loop (Publish Part 1 Immediately!)
Repeat for each planned part (`part_01`, `part_02`, ...), **making Part 1 watchable in Study Player (`:4343`) before starting Part 2**:

1. **Mark Current Part `generating`:**
   ```bash
   uv run --project scripts/study python scripts/study/library_cli.py set-part \
     --subject "<subject>" --chapter "<chKey>" --part <N> --status generating
   ```
2. **Script, Cheat-Cards & Verification Gates** (follow [`references/study_pedagogy_playbook.md`](references/study_pedagogy_playbook.md)):
   - Write `script.md`, clean `voiceover.txt`, `study_notes.md`, and `episode_meta.json`.
   - Run `audit_study_script.py` and `verify_zero_blackbox.py` (both must exit `0`).
3. **Calm Voiceover (`eli10_storyteller`), Whisper Alignment & Mix:**
   - `python3 scripts/generate_gemini_tts.py --voice-preset eli10_storyteller --script .../voiceover.txt --out .../audio/voiceover_raw.mp3`
   - `python3 scripts/extract_whisper_alignment.py --audio .../audio/voiceover_raw.mp3 --fps 30 --out-json .../audio/voiceover_alignment.json --out-score .../audio/vocal_score.md`
   - `python3 scripts/study/build_study_audio.py --voice .../audio/voiceover_raw.mp3 --meta .../episode_meta.json --out public/audio/study/<subject>/<chKey>_part_<NN>/master_audio.mp3`
   - Lock `episode_meta.json` `audioStaticPath` + `dependencies[].timestamps` to real Whisper seconds.
4. **Author Modular Scene Files & Compile (`scenes/*.json` -> `episode_scenes.json`):**
   - Break the part into 10–18 self-contained `scenes/s01_*.json` ... `scenes/sNN_*.json` modules mapping to `src/kit/study/` (`dependency_map`, `labeled_diagram`, `equation_build`, `split_comparison`, `quote_breakdown`, `typo_hero`).
   - Compile into `episode_scenes.json` (no TypeScript or Vite rebuild required!):
     ```bash
     uv run --project scripts/study python scripts/study/compile_scenes.py \
       "study/courses/<subject>/chapters/<chKey>/episodes/part_<NN>"
     ```
5. **Publish Part Live (`status = ready`):**
   ```bash
   uv run --project scripts/study python scripts/study/library_cli.py set-part \
     --subject "<subject>" --chapter "<chKey>" --part <N> \
     --status ready --duration-sec <durationSec>
   ```
   - `scripts/study/server.mjs` pushes an SSE `library_updated` event immediately to `http://127.0.0.1:4343`, unlocking the part pill in the Study Player without page reload.
   - Immediately advance to `part_(N+1)` and repeat until all planned parts are `ready`.

### Phase S7 — On-Demand MP4 Export & Chapter Completion
- Optional draft render (`1280×720 @ 24fps`):
  ```bash
  python3 scripts/study/render_study.py \
    --composition StudyJsonEpisode \
    --scenes "study/courses/<subject>/chapters/<chKey>/episodes/part_<NN>/episode_scenes.json" \
    --out "out/study/<subject>/<episodeId>.mp4" \
    --preset draft
  ```
- User marks parts `Watched ✓` and clicks `Complete Chapter ✓` in the Study Player (or `library_cli.py complete-chapter`), advancing the subject's progress for the next `"Next chapter"` run.
