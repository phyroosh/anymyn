---
name: study-baby-director
description: >-
  Personal "Learn Concepts like a Baby" NIOS Class 12 textbook-to-explainer workflow
  for ANYMYN Study Mode. Strictly isolated from YouTube workflows: scans Stuff/<Subject>/
  chapter PDFs on "Next chapter" for 16:9 Lectures, builds 9:16 Key Concept Shorts
  on "Create an explanation video for X topic/concept", enforces NIOS 12th Board exam
  research + dual pedagogy (exact book definition -> 10-year-old intuition), and serves
  live playback + Dependency X-Ray + Key Concepts in Study Player (:4343).
metadata:
  version: "3.0"
  project: "ANYMYN-STUDY"
  tags: study, nios-12, stuff-library, next-chapter, key-concepts, shortform, dependency-graph, remotion-player, sse, eli9
---

# ANYMYN Study Director — NIOS Class 12 & "Learn Concepts like a Baby" (`STUDY_DIRECTOR`)

Use this skill whenever the user says:
- **"Next chapter"** or **"Time to learn next chapter"** -> builds **16:9 (`1920×1080`) Long-Form Lecture parts**.
- **"Create an explanation video for X topic/concept"** (or asks to explain a prerequisite/foundation topic) -> builds a **9:16 (`1080×1920`) Short-Form Key Concept explainer** stored under `study/key_concepts/<subject>/<conceptSlug>/` and surfaced inside the **Key Concepts** section of Study Player (`:4343`).

---

## Core Isolation & Pedagogical Invariants (NEVER Violate)

1. **Zero YouTube Cross-Talk:** NEVER register study episodes in `videos/`, `series/`, `studio/control-center/`, `anymyn_studio.db`, `src/Root.tsx`, or `src/index.ts`. All study artifacts live strictly in `Stuff/`, `study/`, `scripts/study/`, `src/kit/study/`, `src/study/`, `public/audio/study/`, `public/assets/study/`, and `out/study/`.
2. **Mandatory NIOS Class 12th Board Exam Research (`niosExamNotes`):**
   - Before scripting ANY Study video (16:9 Lecture OR 9:16 Key Concept), research the **exact NIOS Class 12 Senior Secondary** syllabus wording from `Stuff/<Subject>/` PDFs and verify via `search_web` against official NIOS textbooks/curriculum (`Physics 312`, `Chemistry 313`, `Mathematics 311`, `Computer Science 330`, `English 302`, etc.).
   - Populate `niosExamNotes` in `episode_meta.json`:
     ```json
     "niosExamNotes": {
       "board": "NIOS Class 12",
       "syllabusCode": "312",
       "markWeight": "2-3 Marks",
       "bookDefinition": "<exact exam-scoring textbook definition>",
       "mustWriteKeywords": ["<keyword1>", "<keyword2>"],
       "formula": "<formula>",
       "siUnit": "<SI unit>",
       "examTip": "<common board trap or diagram instruction>"
     }
     ```
   - Include a **`nios_definition`** scene (`NiosDefinitionStage`) in the episode showing the exact textbook phrasing with highlighted exam keywords right next to a 10-year-old intuitive explanation so the student scores full board marks *and* truly understands the concept.
3. **Middle-School Baseline (`study/knowledge_state.json`):** Assume arithmetic, fractions, and basic ratios only. Everything from 8th-grade formulas and 9th-grade+ concepts onward starts `unseen` until marked `mastered`.
4. **Intuition First, Formal Notation Second — Without Dropping Exam Rigor:** Keep the existing crisp Study visual style (`SafeZoneContainer`, `getStudyPalette`, `NiosDefinitionStage`, `LabeledDiagramStage`, `EquationBuildStage`, `SplitComparisonStage`, `QuoteBreakdownStage`); never switch Study Mode to external channel styles.
5. **Zero Black-Box Rule:** Every non-mastered concept, symbol, or unit used in a part MUST either be taught in an earlier Key Concept / `ep00_*` primer OR introduced intuition-first inline AND attached as a timestamped **ELI9 Cheat-Card** in `episode_meta.json`.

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
   - Research exact **NIOS Class 12** syllabus definition + keywords + formulas first (`Stuff/` PDF + `search_web` verification) and write `niosExamNotes` into `episode_meta.json`.
   - Write `script.md`, clean `voiceover.txt`, `study_notes.md`, and `episode_meta.json`.
   - Run `audit_study_script.py <script.md> --meta <episode_meta.json>` and `verify_zero_blackbox.py` (both must exit `0`).
3. **Calm Voiceover (`eli10_storyteller`), Whisper Alignment & Mix:**
   - `python3 scripts/generate_gemini_tts.py --voice-preset eli10_storyteller --script .../voiceover.txt --out .../audio/voiceover_raw.mp3`
   - `python3 scripts/extract_whisper_alignment.py --audio .../audio/voiceover_raw.mp3 --fps 30 --out-json .../audio/voiceover_alignment.json --out-score .../audio/vocal_score.md`
   - `python3 scripts/study/build_study_audio.py --voice .../audio/voiceover_raw.mp3 --meta .../episode_meta.json --out public/audio/study/<subject>/<chKey>_part_<NN>/master_audio.mp3`
   - Lock `episode_meta.json` `audioStaticPath` + `dependencies[].timestamps` to real Whisper seconds.
4. **Author Modular Scene Files & Compile (`scenes/*.json` -> `episode_scenes.json`):**
   - Break the part into 10–18 self-contained `scenes/s01_*.json` ... `scenes/sNN_*.json` modules mapping to `src/kit/study/` (`nios_definition`, `dependency_map`, `labeled_diagram`, `equation_build`, `split_comparison`, `quote_breakdown`, `typo_hero`).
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

---

## "Create an Explanation Video for X Topic/Concept" (9:16 Key Concepts Pipeline)

Whenever the user asks to explain a foundational prerequisite or standalone topic (e.g., `"Create an explanation video for Slope as Rate of Change"`), **do NOT build a 16:9 full lecture** — build a punchy **45–120s Short-Form (`9:16`, `1080×1920 @ 30fps`) Key Concept** stored in the **Key Concepts** section:

1. **Research NIOS 12th Board Definition + 10-Year-Old Intuition:**
   - Look up exact NIOS Class 12 textbook phrasing in `Stuff/<Subject>/` and via `search_web`, extract must-write keywords, formula, SI unit, and common exam trap (`niosExamNotes`), then craft an intuitive toy/everyday explanation.
2. **Initialize the Key Concept Folder:**
   ```bash
   uv run --project scripts/study python scripts/study/library_cli.py init-concept \
     --subject "<subject>" \
     --concept "<concept-slug>" \
     --title "<Display Title>" \
     --concept-id "<matching.dependency.id.if.any>" \
     --linked-chapter "<optional chapter ref>" \
     --subtitle "<short subtitle>"
   ```
   - Matching `--concept-id` (or matching dependency `id`) automatically surfaces a clickable **`Watch 9:16 Explainer ->`** button inside Long-Form Dependency X-Ray cards!
3. **Author Script, Voiceover & Modular Portrait Scenes (`scenes/s01..sNN.json`):**
   - Set `"format": "shortform"` in `episode_meta.json` alongside complete `"niosExamNotes"`.
   - Use portrait-ready scene kinds (`nios_definition`, `labeled_diagram`, `equation_build`, `split_comparison`, `quote_breakdown`, `dependency_map`).
   - Run `audit_study_script.py <script.md> --meta <episode_meta.json>`, generate `eli10_storyteller` TTS + Whisper alignment + `build_study_audio.py`, then compile:
     ```bash
     uv run --project scripts/study python scripts/study/compile_scenes.py \
       "study/key_concepts/<subject>/<concept-slug>"
     ```
4. **Publish Live (`status = ready`):**
   ```bash
   uv run --project scripts/study python scripts/study/library_cli.py set-concept \
     --subject "<subject>" --concept "<concept-slug>" \
     --status ready --duration-sec <durationSec>
   ```
   - Study Player (`:4343`) immediately updates its **`Key Concepts`** tab via SSE and renders the concept cleanly in `9:16` portrait alongside its **`NIOS 12th Exam Key`** sidebar card.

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
